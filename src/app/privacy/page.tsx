import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";

export const metadata: Metadata = {
  title: "গোপনীয়তা নীতি",
  description:
    "প্রতিদিনের চিত্র (protidinerchitro.site) এর পাঠকদের তথ্য সুরক্ষা, কুকি ও গোপনীয়তা নীতিমালা।",
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <section className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6">
          <div className="border-b-2 border-brand-primary pb-3">
            <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2.5">
              <span className="w-2 h-7 bg-brand-red rounded-full" />
              গোপনীয়তা নীতি (Privacy Policy)
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              কার্যকর: protidinerchitro.site
            </p>
          </div>

          <div className="space-y-5 text-slate-700 text-[15px] leading-relaxed">
            <div>
              <h2 className="font-serif text-lg font-bold text-slate-900 mb-1.5">
                ১. তথ্য সংগ্রহ ও ব্যবহার
              </h2>
              <p>
                <strong>প্রতিদিনের চিত্র</strong> পাঠকদের ব্যক্তিগত গোপনীয়তার
                প্রতি সর্বোচ্চ শ্রদ্ধাশীল। সাধারণ সংবাদ পাঠের জন্য কোনো
                ব্যক্তিগত তথ্য বা অ্যাকাউন্টের প্রয়োজন হয় না। আপনি স্বেচ্ছায়
                যোগাযোগ ফর্মে তথ্য দিলে কেবল আপনার প্রশ্নের উত্তর দেওয়ার
                জন্যই তা ব্যবহার করা হয়।
              </p>
            </div>

            <div>
              <h2 className="font-serif text-lg font-bold text-slate-900 mb-1.5">
                ২. কুকি ও বিজ্ঞাপন (Cookies & Advertising)
              </h2>
              <p>
                ওয়েবসাইটের গতি বাড়াতে এবং প্রাসঙ্গিক সংবাদ ও বিজ্ঞাপন প্রদর্শনের
                জন্য কুকি এবং থার্ড-পার্টি অ্যানালিটিক্স বা বিজ্ঞাপন নেটওয়ার্ক
                (যেমন Google AdSense) ব্যবহৃত হতে পারে। আপনি চাইলে যেকোনো সময়
                আপনার ব্রাউজারের সেটিংস থেকে কুকি নিষ্ক্রিয় করতে পারেন।
              </p>
            </div>

            <div>
              <h2 className="font-serif text-lg font-bold text-slate-900 mb-1.5">
                ৩. পুশ নোটিফিকেশন ও অফলাইন ক্যাশ (PWA)
              </h2>
              <p>
                আপনি যদি ব্রেকিং নিউজ অ্যালার্ট (Push Notification) চালু করেন,
                তবে কেবল একটি অ্যানোনিমাস ব্রাউজার টোকেন সংরক্ষণ করা হয়। এতে
                আপনার নাম, ফোন নম্বর বা ইমেইল থাকে না। যেকোনো সময় ব্রাউজার
                সেটিংস থেকে নোটিফিকেশন বন্ধ করা যাবে।
              </p>
            </div>

            <div>
              <h2 className="font-serif text-lg font-bold text-slate-900 mb-1.5">
                ৪. তৃতীয় পক্ষের লিংক ও কপিরাইট
              </h2>
              <p>
                আমাদের প্রতিবেদনে ইউটিউব ভিডিও বা বাইরের কোনো সূত্রের লিংক
                থাকতে পারে। সেই সব বাহ্যিক ওয়েবসাইটের গোপনীয়তা নীতির জন্য
                প্রতিদিনের চিত্র দায়ী নয়। প্রতিদিনের চিত্র-এ প্রকাশিত সকল
                মৌলিক সংবাদ, ছবি ও ভিডিওর স্বত্ব সংরক্ষিত।
              </p>
            </div>

            <div>
              <h2 className="font-serif text-lg font-bold text-slate-900 mb-1.5">
                ৫. যোগাযোগ
              </h2>
              <p>
                এই গোপনীয়তা নীতি সম্পর্কে কোনো প্রশ্ন থাকলে{" "}
                <strong>news@protidinerchitro.site</strong> ইমেইলে যোগাযোগ
                করুন।
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}