import type { Metadata } from "next";
import { Mail, MapPin, Clock } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import ContactForm from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "যোগাযোগ",
  description:
    "সংবাদ, মতামত, প্রেস রিলিজ বা বিজ্ঞাপনের জন্য প্রতিদিনের চিত্র নিউজ ডেস্কের সাথে যোগাযোগ করুন।",
};

export default function ContactPage() {
  return (
    <PageShell>
      <section className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 sm:p-8">
          <div className="border-b-2 border-brand-primary pb-3 mb-6">
            <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2.5">
              <span className="w-2 h-7 bg-brand-red rounded-full" />
              যোগাযোগ করুন
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              যেকোনো সংবাদ, প্রেস রিলিজ, অভিযোগ বা বিজ্ঞাপনের জন্য আমাদের লিখুন।
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* বাম পাশে যোগাযোগের তথ্য */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-3">
                <Mail className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    বার্তা ও বিজ্ঞাপন ইমেইল
                  </h2>
                  <p className="text-sm text-slate-600 mt-0.5">
                    news@protidinerchitro.site
                  </p>
                  <p className="text-xs text-slate-500">
                    ads@protidinerchitro.site
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    বার্তা ও বাণিজ্যিক কার্যালয়
                  </h2>
                  <p className="text-sm text-slate-600 mt-0.5">
                    প্রতিদিনের চিত্র মিডিয়া লিমিটেড, ঢাকা, বাংলাদেশ।
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-3">
                <Clock className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    নিউজ ডেস্ক সময়সূচি
                  </h2>
                  <p className="text-sm text-slate-600 mt-0.5">
                    সপ্তাহে ৭ দিন, ২৪ ঘণ্টা অনলাইন আপডেট।
                  </p>
                </div>
              </div>
            </div>

            {/* ডান পাশে মেসেজ ফর্ম */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}