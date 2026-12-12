import { NewsArticle } from "@/types/news";

export default function NewsJsonLd({ article }: { article: NewsArticle }) {
  const url = `https://protidinerchitro.site/news/${article.slug}`;
  const published = article.isoDate || new Date().toISOString();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: article.title,
    description: article.excerpt,
    image: [article.image],
    datePublished: published,
    dateModified: published,
    inLanguage: "bn-BD",
    articleSection: article.category,
    author: {
      "@type": "Person",
      name: article.reporter || "নিজস্ব প্রতিবেদক, প্রতিদিনের চিত্র",
    },
    publisher: {
      "@type": "NewsMediaOrganization",
      name: "প্রতিদিনের চিত্র",
      url: "https://protidinerchitro.site",
      logo: {
        "@type": "ImageObject",
        url: "https://protidinerchitro.site/api/pwa-icon?size=512",
        width: 512,
        height: 512,
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}