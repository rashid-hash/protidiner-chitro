import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { NewsArticle } from "@/types/news";

interface CategoryShowcaseProps {
  newsList: NewsArticle[];
}

export default function CategoryShowcase({ newsList }: CategoryShowcaseProps) {
  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 pb-12">
      {/* সেকশন হেডার */}
      <div className="flex items-center justify-between border-b-2 border-brand-primary pb-2 mb-5">
        <h2 className="font-serif text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <span className="w-1.5 h-6 bg-brand-red rounded-full inline-block" />
          সমসাময়িক ও বিশেষ প্রতিবেদন
        </h2>
        <Link
          href="/category/national"
          className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-brand-primary hover:text-brand-red transition-colors"
        >
          সব খবর
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* ৪-কলাম রেসপনসিভ কার্ড গ্রিড */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {newsList.map((news) => (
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
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-2 left-2 bg-brand-primary/90 text-white text-[11px] font-semibold px-2 py-0.5 rounded">
                  {news.category}
                </span>
              </div>
              <div className="p-3.5">
                <h3 className="font-serif text-[16px] font-bold text-slate-900 leading-snug group-hover:text-brand-primary line-clamp-2 transition-colors">
                  {news.title}
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] text-slate-600 line-clamp-2 leading-relaxed">
                  {news.excerpt}
                </p>
              </div>
            </Link>
            <div className="px-3.5 pb-3 pt-1 flex items-center gap-1 text-[11px] text-slate-500">
              <Clock className="w-3 h-3" />
              {news.publishedAt}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}