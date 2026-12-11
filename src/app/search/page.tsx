import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Search, Clock } from "lucide-react";
import { getBreakingHeadlines, searchNewsDb } from "@/lib/newsService";
import { getFormattedHeaderDate, toBanglaDigits } from "@/lib/banglaDate";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BreakingTicker from "@/components/layout/BreakingTicker";

export const dynamic = "force-dynamic";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({
  searchParams,
}: SearchPageProps): Promise<Metadata> {
  const { q = "" } = await searchParams;
  return {
    title: q ? `অনুসন্ধান: ${q}` : "সংবাদ অনুসন্ধান",
    robots: { index: false, follow: true },
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = "" } = await searchParams;
  const formattedDate = getFormattedHeaderDate();

  const [results, breakingNews] = await Promise.all([
    searchNewsDb(q),
    getBreakingHeadlines(),
  ]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header formattedDate={formattedDate} />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6">
        <form action="/search" method="GET" className="flex gap-2 mb-6">
          <input
            type="text"
            name="q"
            defaultValue={q}
            placeholder="যেকোনো সংবাদ, বিষয় বা জেলার নাম লিখুন..."
            className="flex-1 px-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-secondary cursor-pointer"
          >
            <Search className="w-4 h-4" />
            খুঁজুন
          </button>
        </form>

        {q ? (
          <>
            <h1 className="font-serif text-xl font-bold text-slate-900 mb-4">
              “{q}” এর জন্য ফলাফল ({toBanglaDigits(results.length)}টি)
            </h1>

            {results.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-500">
                দুঃখিত, এই নামে কোনো সংবাদ পাওয়া যায়নি। অন্য শব্দ দিয়ে চেষ্টা করুন।
              </div>
            ) : (
              <div className="space-y-4">
                {results.map((item) => (
                  <Link
                    key={item.id}
                    href={`/news/${item.slug}`}
                    className="group flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-xl border border-slate-200 hover:border-brand-primary transition-colors"
                  >
                    <div className="relative w-full sm:w-48 aspect-video rounded-lg overflow-hidden shrink-0 bg-slate-200">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 192px"
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="flex-1">
                      <span className="text-xs font-bold text-brand-primary">
                        {item.category}
                      </span>
                      <h2 className="mt-1 font-serif text-lg font-bold text-slate-900 group-hover:text-brand-primary">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">
                        {item.excerpt}
                      </p>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs text-slate-500">
                        <Clock className="w-3.5 h-3.5" />
                        {item.publishedAt}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </>
        ) : (
          <p className="text-slate-500 text-center py-10">
            সংবাদ খুঁজতে উপরের বক্সে আপনার পছন্দের শব্দ লিখুন।
          </p>
        )}
      </main>

      <Footer />
      <BreakingTicker items={breakingNews} />
    </div>
  );
}