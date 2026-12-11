import Link from "next/link";
import { Flame } from "lucide-react";
import { TRENDING_TOPICS } from "@/data/mockNews";

export default function TrendingBar() {
  return (
    <div className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-2 flex items-center gap-2.5 overflow-x-auto no-scrollbar">
        <span className="inline-flex items-center gap-1 text-brand-red font-bold text-xs sm:text-sm shrink-0">
          <Flame className="w-4 h-4 fill-brand-red/15" />
          ট্রেন্ডিং:
        </span>

        <div className="flex items-center gap-2">
          {TRENDING_TOPICS.map((topic) => (
            <Link
              key={topic}
              href={`/category/trending?tag=${encodeURIComponent(topic)}`}
              className="px-3 py-1 rounded text-xs sm:text-[13px] font-medium bg-brand-secondary/90 text-white hover:bg-brand-primary transition-colors whitespace-nowrap"
            >
              {topic}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}