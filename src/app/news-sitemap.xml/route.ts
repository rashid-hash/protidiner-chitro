import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const BASE_URL = "https://protidinerchitro.site";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const fortyEightHoursAgo = new Date(Date.now() - 48 * 60 * 60 * 1000);

  let articles = await prisma.article.findMany({
    where: {
      status: "PUBLISHED",
      createdAt: { gte: fortyEightHoursAgo },
    },
    orderBy: { createdAt: "desc" },
    select: { slug: true, title: true, createdAt: true },
    take: 100,
  });

  if (articles.length === 0) {
    articles = await prisma.article.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { createdAt: "desc" },
      select: { slug: true, title: true, createdAt: true },
      take: 10,
    });
  }

  const urls = articles
    .map(
      (a) => `
  <url>
    <loc>${BASE_URL}/news/${escapeXml(a.slug)}</loc>
    <news:news>
      <news:publication>
        <news:name>প্রতিদিনের চিত্র</news:name>
        <news:language>bn</news:language>
      </news:publication>
      <news:publication_date>${a.createdAt.toISOString()}</news:publication_date>
      <news:title>${escapeXml(a.title)}</news:title>
    </news:news>
  </url>`
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">${urls}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}