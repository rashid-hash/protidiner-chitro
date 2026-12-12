"use client";

import { WifiOff, RefreshCw } from "lucide-react";

export default function OfflinePage() {
  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-full bg-sky-100 text-brand-primary flex items-center justify-center mb-4">
        <WifiOff className="w-8 h-8" />
      </div>
      <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-900">
        ইন্টারনেট সংযোগ বিচ্ছিন্ন
      </h1>
      <p className="mt-2 max-w-md text-sm sm:text-base text-slate-600 leading-relaxed">
        প্রতিদিনের চিত্র-এর সর্বশেষ সংবাদ লোড করতে আপনার ইন্টারনেট সংযোগ চালু করে পুনরায় চেষ্টা করুন। আগে পড়া খবরগুলো অফলাইনেও খোলা যাবে।
      </p>
      <button
        onClick={() => window.location.reload()}
        className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-primary text-white text-sm font-bold hover:bg-brand-secondary transition-colors cursor-pointer"
      >
        <RefreshCw className="w-4 h-4" />
        আবার চেষ্টা করুন
      </button>
    </main>
  );
}