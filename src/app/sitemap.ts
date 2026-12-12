import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { NAV_CATEGORIES } from "@/data/mockNews";

export const dynamic = "force-dynamic";

const BASE_URL = "https://protidinerchitro.site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "always",
      priority: 1,
    },
    {
      url: `${BASE_URL}/archive`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/advertise`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    ...NAV_CATEGORIES.map((cat) => ({
      url: `${BASE_URL}/category/${cat.slug}`,
      lastModified: now,
      changeFrequency: "hourly" as const,
      priority: 0.8,
    })),
  ];

  try {
    const articles = await prisma.article.findMany({
      orderBy: { createdAt: "desc" },
      select: { slug: true, updatedAt: true },
      take: 500,
      where: { status: "PUBLISHED" },
    });

    const articleUrls: MetadataRoute.Sitemap = articles.map((a) => ({
      url: `${BASE_URL}/news/${a.slug}`,
      lastModified: a.updatedAt,
      changeFrequency: "daily",
      priority: 0.9,
    }));

    return [...staticPages, ...articleUrls];
  } catch {
    return staticPages;
  }
}