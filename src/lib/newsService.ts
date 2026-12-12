import { Article } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { NewsArticle, NewsType } from "@/types/news";
import { formatRelativeBanglaTime } from "@/lib/banglaDate";
import {
  BREAKING_NEWS,
  CATEGORY_SHOWCASE_NEWS,
  LEAD_NEWS,
  MULTIMEDIA_CORNER_NEWS,
  SIDE_NEWS,
  getAllNews as getMockAll,
} from "@/data/mockNews";

function mapDbToNews(item: Article): NewsArticle {
  return {
    id: item.id,
    title: item.title,
    slug: item.slug,
    excerpt: item.excerpt,
    content: item.content
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean),
    category: item.category,
    categorySlug: item.categorySlug,
    division: item.division || undefined,
    reporter: item.reporter,
    image: item.image,
    videoUrl: item.videoUrl || undefined,
    publishedAt: formatRelativeBanglaTime(item.createdAt),
    isoDate: item.createdAt.toISOString(),
    type: (item.type as NewsType) || "TEXT",
    videoDuration: item.videoDuration || undefined,
    isLead: item.isLead,
    isBreaking: item.isBreaking,
  };
}

export async function getHomePageData() {
  const articles = await prisma.article.findMany({
    orderBy: { createdAt: "desc" },
    take: 30,
  });

  if (articles.length === 0) {
    return {
      leadNews: LEAD_NEWS,
      sideNews: SIDE_NEWS,
      multimediaNews: MULTIMEDIA_CORNER_NEWS,
      showcaseNews: CATEGORY_SHOWCASE_NEWS,
      breakingNews: BREAKING_NEWS,
    };
  }

  const mapped = articles.map(mapDbToNews);
  const leadNews = mapped.find((a) => a.isLead) || mapped[0];

  const multimediaNews = mapped
    .filter((a) => a.type === "VIDEO" || a.categorySlug === "multimedia")
    .slice(0, 4);

  const nonLeadNonMedia = mapped.filter(
    (a) => a.id !== leadNews.id && !multimediaNews.some((m) => m.id === a.id)
  );

  const sideNews = nonLeadNonMedia.slice(0, 5);
  const showcaseNews =
    nonLeadNonMedia.slice(5, 13).length > 0
      ? nonLeadNonMedia.slice(5, 13)
      : mapped.filter((a) => a.id !== leadNews.id).slice(0, 8);

  const breakingRows = mapped
    .filter((a) => a.isBreaking)
    .map((a) => a.title);

  return {
    leadNews,
    sideNews: sideNews.length > 0 ? sideNews : SIDE_NEWS,
    multimediaNews:
      multimediaNews.length > 0 ? multimediaNews : MULTIMEDIA_CORNER_NEWS,
    showcaseNews:
      showcaseNews.length > 0 ? showcaseNews : CATEGORY_SHOWCASE_NEWS,
    breakingNews: breakingRows.length > 0 ? breakingRows : BREAKING_NEWS,
  };
}

export async function getBreakingHeadlines(): Promise<string[]> {
  const rows = await prisma.article.findMany({
    where: { isBreaking: true },
    orderBy: { createdAt: "desc" },
    select: { title: true },
    take: 10,
  });
  return rows.length > 0 ? rows.map((r) => r.title) : BREAKING_NEWS;
}

export async function getArticleBySlugDb(
  rawSlug: string
): Promise<NewsArticle | undefined> {
  const slug = decodeURIComponent(rawSlug);
  const dbArticle = await prisma.article.findUnique({ where: { slug } });
  if (dbArticle) {
    // ভিউ কাউন্ট ১ বাড়ানো (ব্যাকগ্রাউন্ডে)
    await prisma.article
      .update({
        where: { id: dbArticle.id },
        data: { views: { increment: 1 } },
      })
      .catch(() => {});
    return mapDbToNews(dbArticle);
  }
  return getMockAll().find((item) => item.slug === slug);
}

export async function getRelatedNewsDb(
  excludeSlug: string
): Promise<NewsArticle[]> {
  const rows = await prisma.article.findMany({
    where: { slug: { not: decodeURIComponent(excludeSlug) } },
    orderBy: { createdAt: "desc" },
    take: 6,
  });
  if (rows.length > 0) return rows.map(mapDbToNews);
  return getMockAll()
    .filter((item) => item.slug !== excludeSlug)
    .slice(0, 6);
}

export async function getCategoryNewsDb(
  categorySlug: string,
  division?: string
): Promise<NewsArticle[]> {
  const where: Record<string, unknown> = {};

  if (categorySlug !== "trending" && categorySlug !== "all") {
    if (division) {
      where.division = division;
    } else {
      where.categorySlug = categorySlug;
    }
  }

  const rows = await prisma.article.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 24,
  });

  if (rows.length > 0) return rows.map(mapDbToNews);

  // ডেটাবেসে ওই ক্যাটাগরির খবর না থাকলে সর্বশেষ খবর দেখানো
  const fallback = await prisma.article.findMany({
    orderBy: { createdAt: "desc" },
    take: 12,
  });
  return fallback.length > 0 ? fallback.map(mapDbToNews) : getMockAll().slice(0, 6);
}

export async function searchNewsDb(query: string): Promise<NewsArticle[]> {
  const q = query.trim();
  if (!q) return [];

  const rows = await prisma.article.findMany({
    where: {
      OR: [
        { title: { contains: q, mode: "insensitive" } },
        { excerpt: { contains: q, mode: "insensitive" } },
        { content: { contains: q, mode: "insensitive" } },
        { category: { contains: q, mode: "insensitive" } },
        { division: { contains: q, mode: "insensitive" } },
      ],
    },
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  if (rows.length > 0) return rows.map(mapDbToNews);
  return getMockAll().filter(
    (item) =>
      item.title.toLowerCase().includes(q.toLowerCase()) ||
      item.category.toLowerCase().includes(q.toLowerCase())
  );
}