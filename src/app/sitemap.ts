import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { NAV_CATEGORIES } from "@/data/mockNews";

export const dynamic = "force-dynamic";

const BASE_URL = "https://protidinerchitro.site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "always",
      priority: 1,
    },
    ...NAV_CATEGORIES.map((cat) => ({
      url: `${BASE_URL}/category/${cat.slug}`,
      lastModified: new Date(),
      changeFrequency: "hourly" as const,
      priority: 0.8,
    })),
  ];

  try {
    const articles = await prisma.article.findMany({
      orderBy: { createdAt: "desc" },
      select: { slug: true, updatedAt: true },
      take: 500,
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