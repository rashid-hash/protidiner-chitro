"use client";

import { useEffect, useRef, useState } from "react";
import { Download, X, Loader2 } from "lucide-react";
import { NewsArticle } from "@/types/news";

interface PhotocardModalProps {
  article: NewsArticle;
  formattedDate: string;
  onClose: () => void;
}

export default function PhotocardModal({
  article,
  formattedDate,
  onClose,
}: PhotocardModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const SIZE = 1080;
    canvas.width = SIZE;
    canvas.height = SIZE;

    const drawCard = (img?: HTMLImageElement) => {
      // ১. ব্যাকগ্রাউন্ড (ডার্ক নেভি গ্রেডিয়েন্ট)
      const bgGrad = ctx.createLinearGradient(0, 0, 0, SIZE);
      bgGrad.addColorStop(0, "#0c4a6e");
      bgGrad.addColorStop(1, "#082f49");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, SIZE, SIZE);

      // ২. উপরের সাদা ব্র্যান্ডিং বার
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, SIZE, 120);

      // লোগো টেক্সট
      ctx.font = "800 50px 'Noto Serif Bengali', serif";
      ctx.fillStyle = "#0c4a6e";
      ctx.fillText("প্রতিদিনের", 50, 68);
      const w1 = ctx.measureText("প্রতিদিনের ").width;
      ctx.fillStyle = "#dc2626";
      ctx.fillText("চিত্র", 50 + w1, 68);

      // ট্যাগলাইন
      ctx.font = "500 20px 'Hind Siliguri', sans-serif";
      ctx.fillStyle = "#475569";
      ctx.fillText("সংবাদ ও সমসাময়িক বাস্তবতা", 52, 100);

      // ডান পাশে তারিখ
      ctx.font = "600 21px 'Hind Siliguri', sans-serif";
      ctx.fillStyle = "#0f172a";
      ctx.textAlign = "right";
      ctx.fillText(formattedDate.split("|")[1]?.trim() || formattedDate, SIZE - 50, 72);
      ctx.textAlign = "left";

      // লাল অ্যাকসেন্ট বর্ডার
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(0, 120, SIZE, 8);

      // ৩. খবরের ছবি (সেন্টার ক্রপ)
      const imgX = 48;
      const imgY = 160;
      const imgW = SIZE - 96;
      const imgH = 540;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(imgX, imgY, imgW, imgH, 16);
      ctx.clip();

      if (img) {
        const scale = Math.max(imgW / img.width, imgH / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const dx = imgX + (imgW - drawW) / 2;
        const dy = imgY + (imgH - drawH) / 2;
        ctx.drawImage(img, dx, dy, drawW, drawH);
      } else {
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(imgX, imgY, imgW, imgH);
      }

      // ছবির কোণায় ক্যাটাগরি ব্যাজ
      ctx.fillStyle = "#dc2626";
      ctx.fillRect(imgX + 20, imgY + 20, 170, 44);
      ctx.font = "700 22px 'Hind Siliguri', sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.fillText(article.category, imgX + 40, imgY + 50);
      ctx.restore();

      // ৪. খবরের শিরোনাম (অটো ওয়ার্ড-র‍্যাপ)
      ctx.font = "700 44px 'Noto Serif Bengali', serif";
      ctx.fillStyle = "#ffffff";
      const words = article.title.split(" ");
      let line = "";
      let y = 770;
      const maxWidth = SIZE - 110;
      const lineHeight = 60;
      let lineCount = 0;

      for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + " ";
        if (ctx.measureText(testLine).width > maxWidth && i > 0) {
          ctx.fillText(line.trim(), 55, y);
          line = words[i] + " ";
          y += lineHeight;
          lineCount++;
          if (lineCount >= 3) break;
        } else {
          line = testLine;
        }
      }
      if (lineCount < 3) {
        ctx.fillText(line.trim(), 55, y);
      }

      // ৫. নিচের ফুটার স্ট্রিপ
      ctx.fillStyle = "#047857";
      ctx.fillRect(0, SIZE - 74, SIZE, 74);
      ctx.font = "600 24px 'Hind Siliguri', sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.fillText("বিস্তারিত পড়ুন কমেন্টের লিংকে • protidinerchitro.site", 55, SIZE - 28);

      setReady(true);
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => drawCard(img);
    img.onerror = () => drawCard(undefined);
    img.src = article.image;
  }, [article, formattedDate]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `protidiner-chitro-${article.slug}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
      <div className="bg-white rounded-xl max-w-lg w-full overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-slate-50">
          <h3 className="font-serif font-bold text-slate-900">
            ফেসবুক ফটোকার্ড প্রিভিউ (১০৮০×১০৮০)
          </h3>
          <button
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="p-1 rounded hover:bg-slate-200 cursor-pointer"
          >
            <X className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        <div className="p-4 flex flex-col items-center bg-slate-100">
          {!ready && (
            <div className="py-12 flex items-center gap-2 text-sm text-slate-600">
              <Loader2 className="w-5 h-5 animate-spin text-brand-primary" />
              ফটোকার্ড তৈরি হচ্ছে...
            </div>
          )}
          <canvas
            ref={canvasRef}
            className={`w-full max-w-[380px] aspect-square rounded-lg shadow-md border border-slate-300 ${
              ready ? "block" : "hidden"
            }`}
          />
        </div>

        <div className="px-4 py-3 border-t border-slate-200 flex justify-end gap-2 bg-white">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-md hover:bg-slate-200 cursor-pointer"
          >
            বাতিল
          </button>
          <button
            onClick={handleDownload}
            disabled={!ready}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-brand-primary rounded-md hover:bg-brand-secondary disabled:opacity-50 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            PNG ডাউনলোড করুন
          </button>
        </div>
      </div>
    </div>
  );
}