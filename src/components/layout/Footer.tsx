import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t-4 border-brand-primary pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="font-serif text-2xl font-extrabold text-white">
            প্রতিদিনের <span className="text-red-500">চিত্র</span>
          </div>
          <p className="text-xs text-sky-300 mt-1">সংবাদ ও সমসাময়িক বাস্তবতা</p>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed">
            সত্য ও বস্তুনিষ্ঠ সাংবাদিকতায় প্রতিশ্রুতিবদ্ধ বাংলাদেশের আধুনিক মাল্টিমিডিয়া নিউজ পোর্টাল।
          </p>
        </div>

        <div>
          <h3 className="text-white font-bold text-sm mb-3 uppercase tracking-wide">
            গুরুত্বপূর্ণ লিংক
          </h3>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            <li><Link href="/about" className="hover:text-white">আমাদের সম্পর্কে</Link></li>
            <li><Link href="/contact" className="hover:text-white">যোগাযোগ</Link></li>
            <li><Link href="/privacy" className="hover:text-white">গোপনীয়তা নীতি</Link></li>
            <li><Link href="/advertise" className="hover:text-white">বিজ্ঞাপন</Link></li>
            <li><Link href="/category/multimedia" className="hover:text-white">মাল্টিমিডিয়া</Link></li>
            <li><Link href="/archive" className="hover:text-white">আর্কাইভ</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold text-sm mb-3 uppercase tracking-wide">
            সম্পাদকীয় ও কার্যালয়
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            সম্পাদক ও প্রকাশক: প্রতিদিনের চিত্র মিডিয়া লিমিটেড<br />
            ইমেইল: news@protidinerchitro.site<br />
            মোবাইল অ্যাপ (PWA) হিসেবে ইনস্টল করে অফলাইনেও পড়ুন।
          </p>
        </div>
      </div>

      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © {year} প্রতিদিনের চিত্র | সর্বস্বত্ব সংরক্ষিত।
      </div>
    </footer>
  );
}