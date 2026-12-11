import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Clock, Play } from "lucide-react";
import { DIVISIONS, NAV_CATEGORIES } from "@/data/mockNews";
import { getBreakingHeadlines, getCategoryNewsDb } from "@/lib/newsService";
import { getFormattedHeaderDate, toBanglaDigits } from "@/lib/banglaDate";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BreakingTicker from "@/components/layout/BreakingTicker";

export const revalidate = 60;

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ division?: string; tag?: string }>;
}

export async function generateMetadata({
  params,
  searchParams,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { division, tag } = await searchParams;
  const categoryObj = NAV_CATEGORIES.find((c) => c.slug === slug);

  const pageTitle = tag
    ? `ট্রেন্ডিং: ${tag}`
    : division
    ? `${division} বিভাগ`
    : categoryObj?.name || "সর্বশেষ সংবাদ";

  return {
    title: pageTitle,
    description: `প্রতিদিনের চিত্র - ${pageTitle} সম্পর্কিত সর্বশেষ সংবাদ, ভিডিও ও বিশেষ প্রতিবেদন।`,
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const { slug } = await params;
  const { division, tag } = await searchParams;

  const formattedDate = getFormattedHeaderDate();
  const categoryObj = NAV_CATEGORIES.find((c) => c.slug === slug);
  const pageTitle = tag
    ? `ট্রেন্ডিং: ${tag}`
    : division
    ? `${division} বিভাগ`
    : categoryObj?.name || "সর্বশেষ সংবাদ";

  const [articles, breakingNews] = await Promise.all([
    getCategoryNewsDb(slug, division),
    getBreakingHeadlines(),
  ]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header formattedDate={formattedDate} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-4 lg:px-6 py-6">
        {/* পেজ হেডার */}
        <div className="border-b-2 border-brand-primary pb-3 mb-5 flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2.5">
            <span className="w-2 h-7 bg-brand-red rounded-full" />
            {pageTitle}
          </h1>
          <span className="text-xs sm:text-sm text-slate-500">
            মোট {toBanglaDigits(articles.length)}টি প্রতিবেদন
          </span>
        </div>

        {/* সারাদেশ ক্যাটাগরিতে বিভাগ ফিল্টার */}
        {slug === "country" && (
          <div className="mb-6 flex flex-wrap items-center gap-2 bg-white p-3 rounded-lg border border-slate-200">
            <Link
              href="/category/country"
              className={`px-3 py-1.5 rounded text-xs sm:text-sm font-semibold transition-colors ${
                !division
                  ? "bg-brand-primary text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              সব বিভাগ
            </Link>
            {DIVISIONS.map((div) => (
              <Link
                key={div}
                href={`/category/country?division=${encodeURIComponent(div)}`}
                className={`px-3 py-1.5 rounded text-xs sm:text-sm font-semibold transition-colors ${
                  division === div
                    ? "bg-brand-red text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {div}
              </Link>
            ))}
          </div>
        )}

        {/* নিউজ কার্ড গ্রিড */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.map((news) => (
            <article
              key={news.id}
              className="bg-white rounded-lg border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-md transition-shadow group flex flex-col"
            >
              <Link href={`/news/${news.slug}`} className="block flex-1">
                <div className="relative aspect-[16/10] bg-slate-200 overflow-hidden">
                  <Image
                    src={news.image}
                    alt={news.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {news.type === "VIDEO" && (
                    <span className="absolute inset-0 bg-black/25 flex items-center justify-center">
                      <span className="w-11 h-11 rounded-full bg-brand-red text-white flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 fill-white ml-0.5" />
                      </span>
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <span className="text-xs font-bold text-brand-primary">
                    {news.category}
                  </span>
                  <h2 className="mt-1 font-serif text-lg font-bold text-slate-900 group-hover:text-brand-primary leading-snug line-clamp-2">
                    {news.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                    {news.excerpt}
                  </p>
                </div>
              </Link>
              <div className="px-4 pb-3.5 text-xs text-slate-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {news.publishedAt}
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
      <BreakingTicker items={breakingNews} />
    </div>
  );
}