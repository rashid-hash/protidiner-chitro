"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronUp } from "lucide-react";
import { BREAKING_NEWS } from "@/data/mockNews";

export default function BreakingTicker({ items = BREAKING_NEWS }: { items?: string[] }) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // নিরবচ্ছিন্ন লুপের জন্য লিস্ট ডাবল করা হয়েছে
  const tickerItems = [...items, ...items];

  return (
    <>
      {/* ফ্লোটিং স্ক্রল-টু-টপ বাটন */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="উপরে যান"
          className="fixed bottom-12 right-4 z-50 w-10 h-10 rounded-full bg-brand-primary text-white shadow-lg flex items-center justify-center hover:bg-brand-secondary transition-all cursor-pointer border-2 border-white"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* ফিক্সড বটম ব্রেকিং নিউজ টিকার */}
      <div className="fixed bottom-0 left-0 right-0 z-40 h-10 bg-brand-ticker text-white shadow-[0_-2px_10px_rgba(0,0,0,0.15)] flex items-center overflow-hidden">
        <div className="bg-brand-red h-full px-3 sm:px-4 flex items-center gap-1.5 font-bold text-xs sm:text-sm shrink-0 z-10 shadow">
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          ব্রেকিং
        </div>

        <div className="flex-1 overflow-hidden relative h-full flex items-center">
          <div className="animate-ticker items-center gap-8 text-xs sm:text-sm font-medium">
            {tickerItems.map((headline, idx) => (
              <Link
                key={idx}
                href="/category/national"
                className="inline-flex items-center gap-3 hover:underline whitespace-nowrap"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-300 shrink-0" />
                <span>{headline}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}