import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { NAV_CATEGORIES } from "@/data/mockNews";
import { fetchRssFeed, rewriteNewsWithAI } from "@/lib/rssFetcher";
import { autoPostArticleToFacebook } from "@/lib/facebookPublisher";

const FALLBACK_NEWS_IMAGE =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80";

function createSlug(title: string): string {
  const base = title
    .trim()
    .toLowerCase()
    .replace(/[^\u0980-\u09FFa-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 55);
  const suffix =
    Date.now().toString(36).slice(-4) +
    Math.random().toString(36).slice(2, 5);
  return `${base || "news"}-${suffix}`;
}

function decodeHtml(raw: string): string {
  return raw
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractMetaImage(html: string): string {
  const patterns = [
    /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i,
    /<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']twitter:image["']/i,
  ];

  for (const regex of patterns) {
    const match = html.match(regex);
    const candidate = match?.[1]?.trim();
    if (candidate && candidate.startsWith("https://")) {
      return candidate.replace(/&amp;/g, "&");
    }
  }
  return "";
}

async function extractArticleDetails(url: string): Promise<{
  fullText: string;
  imageUrl: string;
}> {
  if (!url || !url.startsWith("http")) {
    return { fullText: "", imageUrl: "" };
  }

  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "bn-BD,bn;q=0.9,en;q=0.8",
      },
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) return { fullText: "", imageUrl: "" };
    if (
      res.url.includes("news.google.com") ||
      res.url.includes("consent.google.com")
    ) {
      return { fullText: "", imageUrl: "" };
    }

    const html = await res.text();
    const imageUrl = extractMetaImage(html);

    const cleaned = html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<header[\s\S]*?<\/header>/gi, " ")
      .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
      .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
      .replace(/<aside[\s\S]*?<\/aside>/gi, " ");

    const scopeMatch =
      cleaned.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i) ||
      cleaned.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);

    const scope = scopeMatch ? scopeMatch[1] : cleaned;
    const pMatches = scope.match(/<p\b[^>]*>[\s\S]*?<\/p>/gi) || [];

    const paragraphs = Array.from(
      new Set(
        pMatches
          .map((p) => decodeHtml(p))
          .filter(
            (text) =>
              text.length >= 45 &&
              !text.toLowerCase().includes("cookie") &&
              !text.toLowerCase().includes("javascript") &&
              !text.toLowerCase().includes("all rights reserved")
          )
      )
    );

    const joined = paragraphs.join("\n\n").slice(0, 4500).trim();
    return {
      fullText: joined.length >= 120 ? joined : "",
      imageUrl,
    };
  } catch {
    return { fullText: "", imageUrl: "" };
  }
}

export interface PipelineSummary {
  totalSources: number;
  totalCreated: number;
  totalSkipped: number;
  stoppedEarly: boolean;
  details: Array<{
    sourceName: string;
    status: string;
    createdCount: number;
    skippedCount: number;
    message: string;
  }>;
}

export async function runAutomationPipeline(options?: {
  sourceId?: string;
}): Promise<PipelineSummary> {
  const startedAt = Date.now();
  // Vercel 60s লিমিট যেন ক্রস না করে, ৪৫ সেকেন্ডে নিরাপদভাবে থামবে
  const MAX_RUNTIME_MS = 45000;

  const sources = await prisma.automationSource.findMany({
    where: options?.sourceId
      ? { id: options.sourceId }
      : { isActive: true },
    orderBy: { createdAt: "asc" },
  });

  const details: PipelineSummary["details"] = [];
  let totalCreated = 0;
  let totalSkipped = 0;
  let stoppedEarly = false;

  for (const source of sources) {
    if (Date.now() - startedAt > MAX_RUNTIME_MS) {
      stoppedEarly = true;
      break;
    }

    let createdCount = 0;
    let skippedCount = 0;
    let draftFallbackCount = 0;
    let status: "SUCCESS" | "PARTIAL" | "ERROR" = "SUCCESS";
    let message = "";

    try {
      const feedItems = await fetchRssFeed(source.feedUrl);
      const catObj = NAV_CATEGORIES.find(
        (c) => c.slug === source.categorySlug
      );
      const categoryName = catObj?.name || "জাতীয়";
      const limit = Math.max(1, Math.min(source.maxPerRun, 5));

      for (const item of feedItems) {
        if (createdCount >= limit) break;
        if (Date.now() - startedAt > MAX_RUNTIME_MS) {
          stoppedEarly = true;
          break;
        }

        // ডুপ্লিকেট চেক (আগেই নেওয়া হয়ে থাকলে স্কিপ করবে)
        const existing = await prisma.article.findFirst({
          where: {
            OR: [
              ...(item.link ? [{ sourceUrl: item.link }] : []),
              { title: item.title },
            ],
          },
          select: { id: true },
        });

        if (existing) {
          skippedCount++;
          continue;
        }

        const { fullText, imageUrl } = await extractArticleDetails(item.link);

        let finalTitle = item.title;
        let finalExcerpt = item.summary.slice(0, 220) || item.title;
        let finalContent =
          fullText ||
          `${item.summary}\n\n[সূত্র: ${source.name}]`;
        let aiSucceeded = false;

        if (source.useAI) {
          const aiRes = await rewriteNewsWithAI({
            title: item.title,
            summary: item.summary,
            fullText,
            category: categoryName,
          });

          if (aiRes.data) {
            finalTitle = aiRes.data.title;
            finalExcerpt = aiRes.data.excerpt;
            finalContent = aiRes.data.content;
            aiSucceeded = true;
          }
        }

        // AI চালু থাকলে কিন্তু ব্যর্থ হলে সরাসরি পাবলিশ না করে DRAFT রাখবে (কপিরাইট সুরক্ষা)
        const shouldPublish =
          source.autoPublish && (!source.useAI || aiSucceeded);

        if (source.autoPublish && !shouldPublish) {
          draftFallbackCount++;
        }

        const created = await prisma.article.create({
          data: {
            title: finalTitle,
            slug: createSlug(finalTitle),
            excerpt: finalExcerpt,
            content: finalContent,
            category: categoryName,
            categorySlug: source.categorySlug,
            reporter: "অনলাইন ডেস্ক, প্রতিদিনের চিত্র",
            image: imageUrl || FALLBACK_NEWS_IMAGE,
            type: "TEXT",
            status: shouldPublish ? "PUBLISHED" : "DRAFT",
            sourceUrl: item.link || null,
            isLead: false,
            isBreaking: false,
          },
        });
        
        if (shouldPublish) {
  await autoPostArticleToFacebook(created, "AUTO");
}

        createdCount++;
      }

      await prisma.automationSource.update({
        where: { id: source.id },
        data: { lastRunAt: new Date() },
      });

      if (draftFallbackCount > 0) {
        status = "PARTIAL";
        message = `${createdCount}টি যুক্ত (${draftFallbackCount}টি AI ব্যর্থ হওয়ায় ড্রাফট), ${skippedCount}টি পুরোনো স্কিপড।`;
      } else if (createdCount === 0) {
        message = `নতুন কোনো খবর পাওয়া যায়নি (${skippedCount}টি আগেই প্রকাশিত)।`;
      } else {
        message = `${createdCount}টি নতুন সংবাদ ${
          source.autoPublish ? "অটো পাবলিশ" : "ড্রাফট"
        } হয়েছে (${skippedCount}টি স্কিপড)।`;
      }
    } catch (err) {
      status = "ERROR";
      message =
        err instanceof Error
          ? err.message
          : "সোর্স থেকে সংবাদ আনতে সমস্যা হয়েছে।";
    }

    totalCreated += createdCount;
    totalSkipped += skippedCount;

    await prisma.automationLog.create({
      data: {
        sourceName: source.name,
        status,
        createdCount,
        skippedCount,
        message,
      },
    });

    details.push({
      sourceName: source.name,
      status,
      createdCount,
      skippedCount,
      message,
    });
  }

  try {
    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/archive");
  } catch {
    // Cron context-এ revalidate warning ইগনোর করবে
  }

  return {
    totalSources: sources.length,
    totalCreated,
    totalSkipped,
    stoppedEarly,
    details,
  };
}