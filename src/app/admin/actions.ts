"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  clearAdminSession,
  createAdminSession,
  isAdminAuthenticated,
} from "@/lib/auth";
import { NAV_CATEGORIES, getAllNews } from "@/data/mockNews";
import { sendPushToAll } from "@/lib/webPush";
import {
  RSS_FEEDS,
  RssItem,
  fetchFullArticleText,
  fetchRssFeed,
  rewriteNewsWithAI,
} from "@/lib/rssFetcher";
import { autoPostArticleToFacebook } from "@/lib/facebookPublisher";

const DEFAULT_DRAFT_IMAGE =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80";

function toYouTubeEmbedUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.includes("youtube.com/embed/")) return trimmed;

  const watchMatch = trimmed.match(/[?&]v=([^&#]+)/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;

  const shortMatch = trimmed.match(/youtu\.be\/([^?&#]+)/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;

  return trimmed;
}

function createSlug(title: string): string {
  const base = title
    .trim()
    .toLowerCase()
    .replace(/[^\u0980-\u09FFa-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 55);
  const suffix = Date.now().toString(36).slice(-5);
  return `${base || "news"}-${suffix}`;
}

function safeRevalidate(categorySlug?: string, slug?: string) {
  try {
    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/archive");
    if (categorySlug) {
      revalidatePath(`/category/${encodeURIComponent(categorySlug)}`);
    }
    if (slug) {
      revalidatePath(`/news/${encodeURIComponent(slug)}`);
    }
  } catch (err) {
    console.error("Revalidate warning:", err);
  }
}

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "").trim();

  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {
    await createAdminSession(email);
    redirect("/admin");
  }

  redirect("/admin/login?error=1");
}

export async function logoutAction() {
  await clearAdminSession();
  redirect("/admin/login");
}

export async function createArticleAction(formData: FormData) {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");

  const title = String(formData.get("title") || "").trim();
  const excerpt = String(formData.get("excerpt") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const categorySlug = String(formData.get("categorySlug") || "national");
  const division = String(formData.get("division") || "").trim() || null;
  const reporter =
    String(formData.get("reporter") || "").trim() ||
    "নিজস্ব প্রতিবেদক, প্রতিদিনের চিত্র";
  const image = String(formData.get("image") || "").trim();
  const type = String(formData.get("type") || "TEXT");
  const status = String(formData.get("status") || "PUBLISHED");
  const rawVideoUrl = String(formData.get("videoUrl") || "");
  const videoDuration =
    String(formData.get("videoDuration") || "").trim() || null;
  const isLead = formData.get("isLead") === "on";
  const isBreaking = formData.get("isBreaking") === "on";
  const sendPush = formData.get("sendPush") === "on";

  if (!title || !excerpt || !content || !image) {
    return { error: "শিরোনাম, সংক্ষিপ্তসার, মূল খবর ও ছবি আবশ্যক।" };
  }

  const catObj = NAV_CATEGORIES.find((c) => c.slug === categorySlug);
  const category = catObj?.name || "জাতীয়";

  try {
    if (isLead && status === "PUBLISHED") {
      await prisma.article.updateMany({
        where: { isLead: true },
        data: { isLead: false },
      });
    }

    const created = await prisma.article.create({
      data: {
        title,
        slug: createSlug(title),
        excerpt,
        content,
        category,
        categorySlug,
        division,
        reporter,
        image,
        type,
        status,
        videoUrl: toYouTubeEmbedUrl(rawVideoUrl),
        videoDuration,
        isLead,
        isBreaking,
      },
    });

    if (status === "PUBLISHED") {
  await autoPostArticleToFacebook(created, "MANUAL");
}

    if (sendPush && status === "PUBLISHED") {
      await sendPushToAll({
        title: `প্রতিদিনের চিত্র | ${category}`,
        body: title,
        url: `/news/${encodeURIComponent(created.slug)}`,
      });
    }

    safeRevalidate(categorySlug, created.slug);
    return { success: true };
  } catch (err) {
    console.error("Create article error:", err);
    return { error: "সংবাদ সেভ করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।" };
  }
}

export async function updateArticleAction(id: string, formData: FormData) {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");

  const title = String(formData.get("title") || "").trim();
  const excerpt = String(formData.get("excerpt") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const categorySlug = String(formData.get("categorySlug") || "national");
  const division = String(formData.get("division") || "").trim() || null;
  const reporter =
    String(formData.get("reporter") || "").trim() ||
    "নিজস্ব প্রতিবেদক, প্রতিদিনের চিত্র";
  const image = String(formData.get("image") || "").trim();
  const type = String(formData.get("type") || "TEXT");
  const status = String(formData.get("status") || "PUBLISHED");
  const rawVideoUrl = String(formData.get("videoUrl") || "");
  const videoDuration =
    String(formData.get("videoDuration") || "").trim() || null;
  const isLead = formData.get("isLead") === "on";
  const isBreaking = formData.get("isBreaking") === "on";
  const sendPush = formData.get("sendPush") === "on";

  if (!title || !excerpt || !content || !image) {
    return { error: "শিরোনাম, সংক্ষিপ্তসার, মূল খবর ও ছবি আবশ্যক।" };
  }

  const catObj = NAV_CATEGORIES.find((c) => c.slug === categorySlug);
  const category = catObj?.name || "জাতীয়";

  try {
    if (isLead && status === "PUBLISHED") {
      await prisma.article.updateMany({
        where: { isLead: true, id: { not: id } },
        data: { isLead: false },
      });
    }

    const updated = await prisma.article.update({
      where: { id },
      data: {
        title,
        excerpt,
        content,
        category,
        categorySlug,
        division,
        reporter,
        image,
        type,
        status,
        videoUrl: toYouTubeEmbedUrl(rawVideoUrl),
        videoDuration,
        isLead,
        isBreaking,
      },
    });

    if (status === "PUBLISHED" && !updated.fbPostId) {
  await autoPostArticleToFacebook(updated, "MANUAL");
}

    if (sendPush && status === "PUBLISHED") {
      await sendPushToAll({
        title: `প্রতিদিনের চিত্র | ${category}`,
        body: title,
        url: `/news/${encodeURIComponent(updated.slug)}`,
      });
    }

    safeRevalidate(categorySlug, updated.slug);
    return { success: true };
  } catch (err) {
    console.error("Update article error:", err);
    return { error: "সংবাদ আপডেট করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।" };
  }
}

export async function toggleStatusAction(id: string, currentStatus: string) {
  if (!(await isAdminAuthenticated())) return;
  try {
    const nextStatus = currentStatus === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    const updated = await prisma.article.update({
      where: { id },
      data: { status: nextStatus },
    });
    
    if (nextStatus === "PUBLISHED" && !updated.fbPostId) {
  await autoPostArticleToFacebook(updated, "MANUAL");
}
    safeRevalidate(updated.categorySlug, updated.slug);
  } catch (err) {
    console.error("Toggle status error:", err);
  }
}

export async function toggleLeadAction(id: string) {
  if (!(await isAdminAuthenticated())) return;
  try {
    await prisma.article.updateMany({
      where: { isLead: true },
      data: { isLead: false },
    });
    const updated = await prisma.article.update({
      where: { id },
      data: { isLead: true, status: "PUBLISHED" },
    });
    safeRevalidate(updated.categorySlug, updated.slug);
  } catch (err) {
    console.error("Toggle lead error:", err);
  }
}

export async function toggleBreakingAction(id: string, current: boolean) {
  if (!(await isAdminAuthenticated())) return;
  try {
    const updated = await prisma.article.update({
      where: { id },
      data: { isBreaking: !current },
    });
    safeRevalidate(updated.categorySlug, updated.slug);
  } catch (err) {
    console.error("Toggle breaking error:", err);
  }
}

export async function deleteArticleAction(id: string) {
  if (!(await isAdminAuthenticated())) return;
  try {
    const deleted = await prisma.article.delete({ where: { id } });
    safeRevalidate(deleted.categorySlug, deleted.slug);
  } catch (err) {
    console.error("Delete article error:", err);
  }
}

export async function fetchRssAction(feedId: string): Promise<{
  items?: RssItem[];
  categorySlug?: string;
  error?: string;
}> {
  if (!(await isAdminAuthenticated())) return { error: "অনুমোদিত নয়।" };

  const feed = RSS_FEEDS.find((f) => f.id === feedId) || RSS_FEEDS[0];
  try {
    const items = await fetchRssFeed(feed.urls);
    return { items, categorySlug: feed.categorySlug };
  } catch (err) {
    const msg =
      err instanceof Error
        ? err.message
        : "সংবাদ ফিড লোড করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।";
    return { error: msg };
  }
}

export async function importRssDraftAction(input: {
  title: string;
  summary: string;
  link: string;
  source: string;
  categorySlug: string;
  useAI: boolean;
}) {
  if (!(await isAdminAuthenticated())) return { error: "অনুমোদিত নয়।" };

  const catObj = NAV_CATEGORIES.find((c) => c.slug === input.categorySlug);
  const category = catObj?.name || "জাতীয়";

  const fullText = input.link ? await fetchFullArticleText(input.link) : "";

  let finalTitle = input.title;
  let finalExcerpt = input.summary.slice(0, 220) || input.title;
  let finalContent = `${fullText || input.summary}\n\n[সম্পাদকীয় নোট: মূল সূত্র (${input.source}) থেকে সংগৃহীত প্রাথমিক তথ্য। প্রকাশের আগে নিজস্ব ভাষায় তথ্য যাচাই ও সম্পাদনা করুন।]`;
  let aiUsed = false;
  let aiError: string | undefined;

  if (input.useAI) {
    const aiResult = await rewriteNewsWithAI({
      title: input.title,
      summary: input.summary,
      fullText,
      category,
    });
    if (aiResult.data) {
      finalTitle = aiResult.data.title;
      finalExcerpt = aiResult.data.excerpt;
      finalContent = aiResult.data.content;
      aiUsed = true;
    } else {
      aiError = aiResult.error;
    }
  }

  try {
    await prisma.article.create({
      data: {
        title: finalTitle,
        slug: createSlug(finalTitle),
        excerpt: finalExcerpt,
        content: finalContent,
        category,
        categorySlug: input.categorySlug,
        reporter: "অনলাইন ডেস্ক, প্রতিদিনের চিত্র",
        image: DEFAULT_DRAFT_IMAGE,
        type: "TEXT",
        status: "DRAFT",
        sourceUrl: input.link || null,
        isLead: false,
        isBreaking: false,
      },
    });

    safeRevalidate();
    return { success: true, aiUsed, aiError };
  } catch (err) {
    console.error("Import RSS draft error:", err);
    return { error: "ড্রাফট সেভ করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।" };
  }
}

export async function seedDemoDataAction() {
  if (!(await isAdminAuthenticated())) return;
  try {
    const count = await prisma.article.count();
    if (count > 0) return;

    const demos = getAllNews();
    for (const item of demos) {
      await prisma.article.create({
        data: {
          title: item.title,
          slug: item.slug,
          excerpt: item.excerpt || item.title,
          content: (item.content || [item.excerpt]).join("\n\n"),
          category: item.category,
          categorySlug: item.categorySlug,
          division: item.division || "ঢাকা",
          reporter: item.reporter || "নিজস্ব প্রতিবেদক, প্রতিদিনের চিত্র",
          image: item.image,
          videoUrl: item.videoUrl || null,
          type: item.type,
          videoDuration: item.videoDuration || null,
          status: "PUBLISHED",
          isLead: Boolean(item.isLead),
          isBreaking:
            item.id === "lead-1" ||
            item.id === "side-1" ||
            item.id === "side-3",
        },
      });
    }

    safeRevalidate();
  } catch (err) {
    console.error("Seed demo data error:", err);
  }
}