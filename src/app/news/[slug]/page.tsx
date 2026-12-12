import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Clock } from "lucide-react";
import {
  getArticleBySlugDb,
  getBreakingHeadlines,
  getRelatedNewsDb,
} from "@/lib/newsService";
import { getFormattedHeaderDate } from "@/lib/banglaDate";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BreakingTicker from "@/components/layout/BreakingTicker";
import ArticleReader from "@/components/news/ArticleReader";
import NewsJsonLd from "@/components/seo/NewsJsonLd";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlugDb(slug);
  if (!article) return { title: "সংবাদ পাওয়া যায়নি" };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      images: [{ url: article.image, width: 1200, height: 630 }],
    },
  };
}

export default async function NewsDetailPage({ params }: PageProps) {
  const { slug } = await params;

  const [article, relatedNews, breakingNews] = await Promise.all([
    getArticleBySlugDb(slug),
    getRelatedNewsDb(slug),
    getBreakingHeadlines(),
  ]);

  if (!article) notFound();

  const formattedDate = getFormattedHeaderDate();

  return (
    <div className="min-h-screen flex flex-col">
      <NewsJsonLd article="{article}"/>
      <div className="print:hidden">
        <Header formattedDate={formattedDate} />
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-4 lg:px-6 py-5">
        {/* ব্রেডক্রাম্ব */}
        <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 mb-4 print:hidden">
          <Link href="/" className="hover:text-brand-primary">
            হোম
          </Link>
          <ChevronRight className="w-4 h-4" />
          <Link
            href={`/category/${article.categorySlug}`}
            className="hover:text-brand-primary font-medium text-slate-700"
          >
            {article.category}
          </Link>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* মূল নিউজ কনটেন্ট (৮ কলাম) */}
          <div className="lg:col-span-8">
            <ArticleReader article={article} formattedDate={formattedDate} />
          </div>

          {/* ডান পাশের সাইডবার: আরও সংবাদ (৪ কলাম) */}
          <aside className="lg:col-span-4 space-y-5 print:hidden">
            <div className="bg-white rounded-xl border border-slate-200/90 shadow-xs p-4">
              <h2 className="font-serif text-lg font-extrabold text-slate-900 border-b-2 border-brand-primary pb-2 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-5 bg-brand-red rounded-full" />
                আরও পড়ুন
              </h2>

              <div className="divide-y divide-slate-200">
                {relatedNews.map((item) => (
                  <Link
                    key={item.id}
                    href={`/news/${item.slug}`}
                    className="group flex gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="relative w-24 h-16 rounded overflow-hidden shrink-0 bg-slate-200">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="96px"
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-sm font-bold text-slate-900 group-hover:text-brand-primary line-clamp-2 leading-snug">
                        {item.title}
                      </h3>
                      <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-500">
                        <Clock className="w-3 h-3" />
                        {item.publishedAt}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <div className="print:hidden">
        <Footer />
        <BreakingTicker items={breakingNews} />
      </div>
    </div>
  );
}