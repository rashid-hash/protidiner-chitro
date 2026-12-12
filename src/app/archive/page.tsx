import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Prisma } from "@prisma/client";
import { Calendar, Clock, Filter, Play } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { NAV_CATEGORIES } from "@/data/mockNews";
import { formatRelativeBanglaTime, toBanglaDigits } from "@/lib/banglaDate";
import PageShell from "@/components/layout/PageShell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "সংবাদ আর্কাইভ",
  description:
    "তারিখ ও বিভাগ অনুযায়ী প্রতিদিনের চিত্র-এর পুরোনো সকল সংবাদ ও ভিডিও প্রতিবেদন খুঁজুন।",
};

interface ArchivePageProps {
  searchParams: Promise<{ date?: string; category?: string }>;
}

export default async function ArchivePage({ searchParams }: ArchivePageProps) {
  const { date = "", category = "" } = await searchParams;

  const where: Prisma.ArticleWhereInput = { status: "PUBLISHED" };

  if (category) {
    where.categorySlug = category;
  }

  if (date) {
    const start = new Date(`${date}T00:00:00+06:00`);
    const end = new Date(`${date}T23:59:59.999+06:00`);
    if (!Number.isNaN(start.getTime())) {
      where.createdAt = { gte: start, lte: end };
    }
  }

  const articles = await prisma.article.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 36,
  });

  return (
    <PageShell>
      <section className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-6">
        {/* পেজ হেডার */}
        <div className="border-b-2 border-brand-primary pb-3 mb-5 flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2.5">
            <span className="w-2 h-7 bg-brand-red rounded-full" />
            সংবাদ আর্কাইভ
          </h1>
          <span className="text-xs sm:text-sm text-slate-600 font-medium">
            মোট {toBanglaDigits(articles.length)}টি সংবাদ পাওয়া গেছে
          </span>
        </div>

        {/* তারিখ ও ক্যাটাগরি ফিল্টার ফর্ম */}
        <form
          action="/archive"
          method="GET"
          className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs mb-6 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
        >
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              <Calendar className="w-3.5 h-3.5 inline mr-1 text-brand-primary" />
              তারিখ নির্বাচন করুন
            </label>
            <input
              type="date"
              name="date"
              defaultValue={date}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              বিভাগ / ক্যাটাগরি
            </label>
            <select
              name="category"
              defaultValue={category}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              <option value="">সকল বিভাগ</option>
              {NAV_CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-brand-primary text-white text-sm font-bold rounded-lg hover:bg-brand-secondary cursor-pointer"
            >
              <Filter className="w-4 h-4" />
              খুঁজুন
            </button>
            {(date || category) && (
              <Link
                href="/archive"
                className="px-3.5 py-2 bg-slate-100 text-slate-700 text-sm font-semibold rounded-lg hover:bg-slate-200"
              >
                রিসেট
              </Link>
            )}
          </div>
        </form>

        {/* আর্কাইভ ফলাফল */}
        {articles.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-10 text-center text-slate-500">
            নির্বাচিত তারিখ বা বিভাগে কোনো সংবাদ পাওয়া যায়নি। অন্য তারিখ দিয়ে
            চেষ্টা করুন।
          </div>
        ) : (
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
                        <span className="w-10 h-10 rounded-full bg-brand-red text-white flex items-center justify-center shadow">
                          <Play className="w-4 h-4 fill-white ml-0.5" />
                        </span>
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-bold text-brand-primary">
                      {news.category}
                    </span>
                    <h2 className="mt-1 font-serif text-base sm:text-lg font-bold text-slate-900 group-hover:text-brand-primary line-clamp-2 leading-snug">
                      {news.title}
                    </h2>
                  </div>
                </Link>
                <div className="px-4 pb-3.5 text-xs text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {formatRelativeBanglaTime(news.createdAt)}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}