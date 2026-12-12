import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Globe, Video, Newspaper } from "lucide-react";
import PageShell from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "আমাদের সম্পর্কে",
  description:
    "প্রতিদিনের চিত্র (সংবাদ ও সমসাময়িক বাস্তবতা) - বাংলাদেশের আধুনিক মাল্টিমিডিয়া নিউজ পোর্টালের লক্ষ্য, আদর্শ ও সম্পাদকীয় নীতিমালা।",
};

export default function AboutPage() {
  return (
    <PageShell>
      <section className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 sm:p-8">
          <div className="border-b-2 border-brand-primary pb-3 mb-5">
            <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2.5">
              <span className="w-2 h-7 bg-brand-red rounded-full" />
              আমাদের সম্পর্কে
            </h1>
            <p className="text-sm text-brand-primary font-semibold mt-1">
              প্রতিদিনের চিত্র — সংবাদ ও সমসাময়িক বাস্তবতা
            </p>
          </div>

          <div className="space-y-4 text-slate-700 leading-relaxed text-[15px] sm:text-base">
            <p>
              <strong>প্রতিদিনের চিত্র</strong> বাংলাদেশের একটি আধুনিক, নিরপেক্ষ ও
              প্রযুক্তিনির্ভর মাল্টিমিডিয়া নিউজ পোর্টাল।{" "}
              <em>“সংবাদ ও সমসাময়িক বাস্তবতা”</em> স্লোগানকে সামনে রেখে আমরা
              দেশের প্রতিটি জেলা-উপজেলা থেকে শুরু করে আন্তর্জাতিক অঙ্গনের
              সর্বশেষ, যাচাইকৃত ও বস্তুনিষ্ঠ সংবাদ দ্রুততম সময়ে পাঠকের কাছে
              পৌঁছে দিতে প্রতিশ্রুতিবদ্ধ।
            </p>
            <p>
              কেবল প্রচলিত টেক্সট সংবাদ নয়—সরেজমিন ভিডিও প্রতিবেদন, ফটো স্টোরি,
              ডেটা বিশ্লেষণ এবং মোবাইল-ফ্রেন্ডলি প্রগ্রেসিভ ওয়েব অ্যাপ (PWA)
              অভিজ্ঞতার মাধ্যমে আমরা নতুন প্রজন্মের পাঠকদের জন্য সংবাদ পাঠকে
              আরও সহজ ও সমৃদ্ধ করছি।
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-7">
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex gap-3">
              <ShieldCheck className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
              <div>
                <h2 className="font-serif font-bold text-slate-900">
                  বস্তুনিষ্ঠতা ও সত্যতা যাচাই
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  প্রতিটি সংবাদ প্রকাশের আগে একাধিক নির্ভরযোগ্য সূত্র থেকে
                  তথ্য যাচাই করা আমাদের সম্পাদকীয় নীতির মূল ভিত্তি।
                </p>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex gap-3">
              <Video className="w-6 h-6 text-brand-red shrink-0 mt-0.5" />
              <div>
                <h2 className="font-serif font-bold text-slate-900">
                  মাল্টিমিডিয়া সাংবাদিকতা
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  সমসাময়িক ঘটনার গভীর বিশ্লেষণ, ভিডিও প্রতিবেদন ও ভিজ্যুয়াল
                  স্টোরিটেলিংয়ে আমরা বিশেষ গুরুত্ব দিই।
                </p>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex gap-3">
              <Globe className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <h2 className="font-serif font-bold text-slate-900">
                  সারাদেশ ও বিশ্ব সংবাদ
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  আট বিভাগের স্থানীয় খবর থেকে শুরু করে আন্তর্জাতিক রাজনীতি,
                  অর্থনীতি ও প্রযুক্তি সবই এক প্ল্যাটফর্মে।
                </p>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex gap-3">
              <Newspaper className="w-6 h-6 text-brand-secondary shrink-0 mt-0.5" />
              <div>
                <h2 className="font-serif font-bold text-slate-900">
                  সম্পাদকীয় ও প্রকাশনা
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  প্রকাশক: প্রতিদিনের চিত্র মিডিয়া লিমিটেড। যেকোনো মতামত বা
                  সংশোধনীর জন্য আমাদের{" "}
                  <Link
                    href="/contact"
                    className="text-brand-primary font-semibold hover:underline"
                  >
                    যোগাযোগ
                  </Link>{" "}
                  পেজে বার্তা পাঠান।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}