import Image from "next/image";
import Link from "next/link";
import { Clock, Play, Video } from "lucide-react";
import { NewsArticle } from "@/types/news";

interface HeroSectionProps {
  leadNews: NewsArticle;
  sideNews: NewsArticle[];
  multimediaNews: NewsArticle[];
}

export default function HeroSection({
  leadNews,
  sideNews,
  multimediaNews,
}: HeroSectionProps) {
  const [featuredMedia, ...otherMedia] = multimediaNews;

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 pt-5 pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* বাম কলাম (২৫%): ৫টি সাম্প্রতিক খবর (মোবাইলে লিড নিউজের নিচে দেখাবে) */}
        <div className="lg:col-span-3 order-2 lg:order-1 bg-white rounded-lg border border-slate-200/90 shadow-xs p-3 divide-y divide-slate-200">
          {sideNews.map((item) => (
            <article key={item.id} className="py-2.5 first:pt-0 last:pb-0">
              <Link
                href={`/news/${item.slug}`}
                className="group flex gap-3 items-start"
              >
                <div className="relative w-24 h-17 rounded overflow-hidden shrink-0 bg-slate-200">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="96px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif text-[14px] font-bold leading-snug text-slate-900 group-hover:text-brand-primary line-clamp-3 transition-colors">
                    {item.title}
                  </h3>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-500">
                    <Clock className="w-3 h-3" />
                    {item.publishedAt}
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* মাঝের কলাম (৫০%): প্রধান লিড নিউজ (মোবাইলে সবার উপরে) */}
        <article className="lg:col-span-6 order-1 lg:order-2 bg-white rounded-lg border border-slate-200/90 shadow-xs overflow-hidden group">
          <Link href={`/news/${leadNews.slug}`} className="block">
            <div className="relative aspect-[16/10] w-full bg-slate-200 overflow-hidden">
              <Image
                src={leadNews.image}
                alt={leadNews.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 bg-brand-red text-white text-xs font-bold px-2.5 py-1 rounded shadow">
                শীর্ষ সংবাদ
              </span>
            </div>

            <div className="p-4 sm:p-5 bg-gradient-to-b from-sky-50/70 to-white border-t-4 border-brand-primary">
              <h1 className="font-serif text-xl sm:text-2xl md:text-[26px] font-extrabold text-slate-900 leading-snug group-hover:text-brand-primary transition-colors">
                {leadNews.title}
              </h1>
              <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed line-clamp-3">
                {leadNews.excerpt}
              </p>
              <div className="mt-3 flex items-center gap-3 text-xs text-slate-500 font-medium">
                <span className="text-brand-primary font-bold">
                  {leadNews.category}
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {leadNews.publishedAt}
                </span>
              </div>
            </div>
          </Link>
        </article>

        {/* ডান কলাম (২৫%): মাল্টিমিডিয়া ও বিশেষ কর্নার */}
        <aside className="lg:col-span-3 order-3 rounded-lg overflow-hidden shadow-md border border-slate-800 bg-slate-900 text-white">
          {/* লাল হেডার */}
          <div className="bg-brand-red px-4 py-2.5 flex items-center justify-center gap-2">
            <Video className="w-4 h-4" />
            <h2 className="font-serif text-base font-bold tracking-wide">
              মাল্টিমিডিয়া কর্নার
            </h2>
          </div>

          <div className="p-3.5">
            {/* ফিচার্ড ভিডিও/মিডিয়া কার্ড */}
            {featuredMedia && (
              <Link
                href={`/news/${featuredMedia.slug}`}
                className="group block mb-3"
              >
                <div className="relative aspect-video rounded-md overflow-hidden bg-slate-800">
                  <Image
                    src={featuredMedia.image}
                    alt={featuredMedia.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                  />
                  <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                    <span className="w-11 h-11 rounded-full bg-brand-red/95 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </span>
                  </div>
                  {featuredMedia.videoDuration && (
                    <span className="absolute bottom-2 right-2 bg-black/80 text-[11px] font-semibold px-1.5 py-0.5 rounded">
                      {featuredMedia.videoDuration}
                    </span>
                  )}
                </div>
                <h3 className="mt-2.5 font-serif text-[15px] font-bold leading-snug text-white group-hover:text-sky-300 transition-colors">
                  {featuredMedia.title}
                </h3>
              </Link>
            )}

            {/* নিচের শিরোনামের তালিকা */}
            <ul className="divide-y divide-slate-700/80 border-t border-slate-700/80">
              {otherMedia.map((item) => (
                <li key={item.id} className="py-2.5 last:pb-0">
                  <Link
                    href={`/news/${item.slug}`}
                    className="group flex items-start gap-2"
                  >
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-brand-red shrink-0" />
                    <span className="text-[13.5px] leading-snug text-slate-200 group-hover:text-white transition-colors font-medium">
                      {item.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}