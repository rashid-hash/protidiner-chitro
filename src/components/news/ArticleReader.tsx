"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Share2,
  Printer,
  Check,
  ImageDown,
  Clock,
  User,
  Minus,
  Plus,
} from "lucide-react";
import { NewsArticle } from "@/types/news";
import PhotocardModal from "./PhotocardModal";

interface ArticleReaderProps {
  article: NewsArticle;
  formattedDate: string;
}

export default function ArticleReader({
  article,
  formattedDate,
}: ArticleReaderProps) {
  const [fontSize, setFontSize] = useState(18);
  const [copied, setCopied] = useState(false);
  const [showPhotocard, setShowPhotocard] = useState(false);

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = (platform: "facebook" | "whatsapp") => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(article.title);
    const shareUrl =
      platform === "facebook"
        ? `https://www.facebook.com/sharer/sharer.php?u=${url}`
        : `https://api.whatsapp.com/send?text=${text}%20${url}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer,width=600,height=500");
  };

  return (
    <article className="bg-white rounded-xl border border-slate-200/90 shadow-xs p-4 sm:p-6 md:p-8">
      {/* ক্যাটাগরি ও শিরোনাম */}
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-bold">
        <span className="px-2.5 py-1 rounded bg-brand-primary text-white">
          {article.category}
        </span>
        {article.division && (
          <span className="px-2.5 py-1 rounded bg-slate-100 text-slate-700 border border-slate-200">
            {article.division}
          </span>
        )}
      </div>

      <h1 className="font-serif text-2xl sm:text-3xl md:text-[34px] font-extrabold text-slate-900 leading-snug">
        {article.title}
      </h1>

      {/* রিপোর্টার, সময় ও রিডিং টুলবার */}
      <div className="mt-4 pb-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-600">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
            <User className="w-4 h-4 text-brand-primary" />
            {article.reporter}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-4 h-4 text-slate-400" />
            প্রকাশ: {article.publishedAt}
          </span>
        </div>

        {/* টুলবার: ফন্ট জুম, শেয়ার, প্রিন্ট, ফটোকার্ড */}
        <div className="flex flex-wrap items-center gap-1.5 print:hidden">
          <div className="inline-flex items-center border border-slate-200 rounded-md overflow-hidden bg-slate-50">
            <button
              onClick={() => setFontSize((s) => Math.max(14, s - 2))}
              title="ফন্ট ছোট করুন"
              className="px-2 py-1.5 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center cursor-pointer"
            >
              অ<Minus className="w-3 h-3" />
            </button>
            <button
              onClick={() => setFontSize((s) => Math.min(26, s + 2))}
              title="ফন্ট বড় করুন"
              className="px-2 py-1.5 hover:bg-slate-200 text-slate-700 text-xs font-bold border-l border-slate-200 flex items-center cursor-pointer"
            >
              অ<Plus className="w-3 h-3" />
            </button>
          </div>

          <button
            onClick={() => handleShare("facebook")}
            className="px-2.5 py-1.5 rounded-md bg-[#1877F2] text-white text-xs font-bold hover:opacity-90 cursor-pointer"
          >
            Facebook
          </button>
          <button
            onClick={() => handleShare("whatsapp")}
            className="px-2.5 py-1.5 rounded-md bg-[#25D366] text-white text-xs font-bold hover:opacity-90 cursor-pointer"
          >
            WhatsApp
          </button>

          <button
            onClick={handleCopyLink}
            title="লিংক কপি করুন"
            className="p-1.5 rounded-md border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-600" />
            ) : (
              <Share2 className="w-4 h-4" />
            )}
          </button>

          <button
            onClick={() => window.print()}
            title="প্রিন্ট করুন"
            className="p-1.5 rounded-md border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            onClick={() => setShowPhotocard(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-brand-red text-white text-xs font-bold hover:bg-red-700 transition-colors cursor-pointer"
          >
            <ImageDown className="w-4 h-4" />
            ফটোকার্ড
          </button>
        </div>
      </div>

      {/* ফিচার্ড মিডিয়া (ভিডিও অথবা ছবি) */}
      <div className="my-6">
        {article.type === "VIDEO" && article.videoUrl ? (
          <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-black shadow">
            <iframe
              src={article.videoUrl}
              title={article.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <figure>
            <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden bg-slate-200">
              <Image
                src={article.image}
                alt={article.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 70vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 text-xs text-slate-500 text-center">
              ফাইল ছবি: প্রতিদিনের চিত্র
            </figcaption>
          </figure>
        )}
      </div>

      {/* মূল সংবাদ বডি */}
      <div
        style={{ fontSize: `${fontSize}px` }}
        className="space-y-5 text-slate-800 leading-[1.85] font-normal"
      >
        {article.content?.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      {/* ফটোকার্ড মডাল */}
      {showPhotocard && (
        <PhotocardModal
          article={article}
          formattedDate={formattedDate}
          onClose={() => setShowPhotocard(false)}
        />
      )}
    </article>
  );
}