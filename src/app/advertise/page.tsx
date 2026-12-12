import type { Metadata } from "next";
import Link from "next/link";
import { Megaphone, LayoutTemplate, Video, Share2, ArrowRight } from "lucide-react";
import PageShell from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "বিজ্ঞাপন",
  description:
    "প্রতিদিনের চিত্র মাল্টিমিডিয়া নিউজ পোর্টালে আপনার ব্র্যান্ড, ব্যবসা বা পণ্যের বিজ্ঞাপন দিন।",
};

const AD_SLOTS = [
  {
    icon: LayoutTemplate,
    title: "হোমপেজ টপ ও সাইডবার ব্যানার",
    desc: "ডেস্কটপ ও মোবাইল উভয় সংস্করণেই হাই-ভিজিবিলিটি প্রিমিয়াম ব্যানার স্লট।",
  },
  {
    icon: Megaphone,
    title: "ইন-আর্টিকেল ও স্পনসরড প্রতিবেদন",
    desc: "সংবাদের ভেতরে প্রাসঙ্গিক ডিসপ্লে বিজ্ঞাপন অথবা আপনার ব্র্যান্ড নিয়ে বিশেষ ফিচার প্রতিবেদন।",
  },
  {
    icon: Video,
    title: "মাল্টিমিডিয়া ও ভিডিও প্রমোশন",
    desc: "ভিডিও প্রতিবেদন ও লাইভ স্ট্রিমের শুরুতে প্রি-রোল ও ব্র্যান্ড স্পনসরশিপ।",
  },
  {
    icon: Share2,
    title: "সোশ্যাল মিডিয়া ফটোকার্ড ব্র্যান্ডিং",
    desc: "প্রতিদিনের চিত্র-এর ফেসবুক ও সোশ্যাল মিডিয়া ফটোকার্ডে আপনার ব্র্যান্ডের লোগো ও ক্যাম্পেইন।",
  },
];

export default function AdvertisePage() {
  return (
    <PageShell>
      <section className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 sm:p-8">
          <div className="border-b-2 border-brand-primary pb-3 mb-6">
            <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2.5">
              <span className="w-2 h-7 bg-brand-red rounded-full" />
              বিজ্ঞাপন দিন
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              সঠিক পাঠকের কাছে আপনার ব্র্যান্ড ও পণ্যের বার্তা পৌঁছে দিন
              প্রতিদিনের চিত্র-এর মাধ্যমে।
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {AD_SLOTS.map((slot) => {
              const Icon = slot.icon;
              return (
                <div
                  key={slot.title}
                  className="p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-brand-primary transition-colors"
                >
                  <Icon className="w-7 h-7 text-brand-primary mb-3" />
                  <h2 className="font-serif text-lg font-bold text-slate-900">
                    {slot.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {slot.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="p-6 rounded-xl bg-brand-primary text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-xl font-bold">
                বিজ্ঞাপন প্যাকেজ ও রেট-কার্ড জানতে চান?
              </h2>
              <p className="text-sm text-sky-100 mt-1">
                ইমেইল করুন: <strong>ads@protidinerchitro.site</strong> অথবা
                সরাসরি আমাদের যোগাযোগ ফর্মে বার্তা পাঠান।
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-red hover:bg-red-700 text-white text-sm font-bold shrink-0 transition-colors"
            >
              যোগাযোগ করুন
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}