import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api/"],
      },
    ],
    sitemap: [
      "https://protidinerchitro.site/sitemap.xml",
      "https://protidinerchitro.site/news-sitemap.xml",
    ],
  };
}