"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Home,
  Search,
  Menu,
  X,
  ChevronDown,
  Smartphone,
  CalendarDays,
} from "lucide-react";
import { DIVISIONS, NAV_CATEGORIES } from "@/data/mockNews";

interface HeaderProps {
  formattedDate: string;
}

export default function Header({ formattedDate }: HeaderProps) {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // PWA অ্যাপ ইনস্টল ট্রিগার ফাংশন
  const handlePwaInstall = () => {
    window.dispatchEvent(new Event("trigger-pwa-install"));
  };

  return (
    <>
      {/* ১. টপ মাস্টহেড (লোগো, তারিখ ও সোশ্যাল বার) */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* বাম পাশ: লোগো ও ট্যাগলাইন */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                aria-label="মেনু খুলুন"
                className="lg:hidden p-2 rounded-md text-slate-700 hover:bg-slate-100"
              >
                <Menu className="w-6 h-6" />
              </button>

              <Link href="/" className="group block">
                <div className="font-serif text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 leading-none">
                  <span className="text-brand-primary">প্রতিদিনের</span>{" "}
                  <span className="text-brand-red">চিত্র</span>
                </div>
                <p className="text-[11px] sm:text-xs font-medium text-slate-600 mt-1 tracking-wide">
                  সংবাদ ও সমসাময়িক বাস্তবতা
                </p>
              </Link>
            </div>

            {/* মাঝখান: বাংলা ও ইংরেজি তারিখ (ডেস্কটপে দৃশ্যমান) */}
            <div className="hidden xl:flex items-center gap-2 text-sm text-slate-600 bg-slate-50 px-3.5 py-1.5 rounded-full border border-slate-200/80">
              <CalendarDays className="w-4 h-4 text-brand-primary shrink-0" />
              <span>{formattedDate}</span>
            </div>

            {/* ডান পাশ: লাইভ, সার্চ, সোশ্যাল আইকন ও ইউটিলিটি মেনু */}
            <div className="flex flex-col items-end gap-1.5">
              <div className="flex items-center gap-2 sm:gap-2.5">
                {/* লাইভ বাটন */}
                <Link
                  href="/category/multimedia"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 border border-red-200 text-brand-red text-xs sm:text-sm font-bold hover:bg-red-100 transition-colors"
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-red"></span>
                  </span>
                  লাইভ
                </Link>

                {/* সার্চ টগল */}
                <button
                  onClick={() => setSearchOpen((prev) => !prev)}
                  aria-label="খবর খুঁজুন"
                  className="p-1.5 rounded-md text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
                >
                  {searchOpen ? (
                    <X className="w-4 h-4" />
                  ) : (
                    <Search className="w-4 h-4" />
                  )}
                </button>

                {/* সোশ্যাল আইকন (ডেস্কটপ ও ট্যাবলেট) */}
                <div className="hidden sm:flex items-center gap-1.5">
                  <a
                    href="#facebook"
                    aria-label="Facebook"
                    className="w-7 h-7 rounded bg-[#1877F2] text-white flex items-center justify-center text-xs font-bold hover:opacity-90"
                  >
                    f
                  </a>
                  <a
                    href="#youtube"
                    aria-label="YouTube"
                    className="w-7 h-7 rounded bg-[#FF0000] text-white flex items-center justify-center hover:opacity-90"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                    </svg>
                  </a>
                  <a
                    href="#x"
                    aria-label="X"
                    className="w-7 h-7 rounded bg-slate-900 text-white flex items-center justify-center text-xs font-bold hover:opacity-90"
                  >
                    𝕏
                  </a>
                  <a
                    href="#instagram"
                    aria-label="Instagram"
                    className="w-7 h-7 rounded bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white flex items-center justify-center text-xs font-bold hover:opacity-90"
                  >
                    IG
                  </a>
                </div>
              </div>

              {/* ইউটিলিটি মেনু (ডেস্কটপ) */}
              <div className="hidden md:flex items-center gap-3 text-xs text-slate-600 font-medium">
                <Link href="/about" className="hover:text-brand-primary">
                  আমাদের সম্পর্কে
                </Link>
                <span className="text-slate-300">|</span>
                <Link href="/contact" className="hover:text-brand-primary">
                  যোগাযোগ
                </Link>
                <span className="text-slate-300">|</span>
                <Link href="/archive" className="hover:text-brand-primary">
                  আর্কাইভ
                </Link>
                <span className="text-slate-300">|</span>
                {/* বাটন ১: ডেস্কটপ মোবাইল অ্যাপ বাটন */}
                <button
                  type="button"
                  id="pwa-install-btn"
                  onClick={handlePwaInstall}
                  className="inline-flex items-center gap-1 text-brand-primary font-semibold hover:underline cursor-pointer"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  মোবাইল অ্যাপ
                </button>
              </div>
            </div>
          </div>

          {/* মোবাইলে তারিখ স্ট্রিপ */}
          <div className="xl:hidden mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="w-3.5 h-3.5 text-brand-primary" />
              {formattedDate}
            </span>
            {/* বাটন ২: মোবাইল অ্যাপ ইনস্টল বাটন */}
            <button
              type="button"
              onClick={handlePwaInstall}
              className="md:hidden inline-flex items-center gap-1 text-brand-primary font-semibold cursor-pointer"
            >
              <Smartphone className="w-3.5 h-3.5" />
              অ্যাপ ইনস্টল
            </button>
          </div>
        </div>

        {/* ড্রপডাউন সার্চ বার */}
        {searchOpen && (
          <div className="border-t border-slate-200 bg-slate-50 py-3 px-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!searchQuery.trim()) return;
                router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
                setSearchOpen(false);
              }}
              className="max-w-2xl mx-auto flex gap-2"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="যেকোনো সংবাদ, বিষয় বা জেলার নাম লিখুন..."
                className="flex-1 px-4 py-2 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary"
                autoFocus
              />
              <button
                type="submit"
                className="px-5 py-2 bg-brand-primary text-white text-sm font-semibold rounded-md hover:bg-brand-secondary transition-colors cursor-pointer"
              >
                খুঁজুন
              </button>
            </form>
          </div>
        )}
      </header>

      {/* ২. স্টিকি মেইন নেভিগেশন বার */}
      <nav className="sticky top-0 z-40 bg-brand-primary text-white shadow-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between h-11">
            {/* স্ক্রলযোগ্য ক্যাটাগরি লিস্ট */}
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar h-full">
              <Link
                href="/"
                aria-label="হোম"
                className="px-2.5 h-full flex items-center hover:bg-white/10 transition-colors shrink-0"
              >
                <Home className="w-4 h-4" />
              </Link>

              {NAV_CATEGORIES.map((cat) => (
                <div
                  key={cat.slug}
                  className="relative group h-full flex items-center shrink-0"
                >
                  <Link
                    href={`/category/${cat.slug}`}
                    className="px-3 h-full flex items-center gap-1 text-sm font-medium whitespace-nowrap hover:bg-white/15 transition-colors"
                  >
                    {cat.name}
                    {cat.hasDropdown && (
                      <ChevronDown className="w-3.5 h-3.5 opacity-80" />
                    )}
                  </Link>

                  {/* সারাদেশ বিভাগীয় ড্রপডাউন (ডেস্কটপ হোভার) */}
                  {cat.hasDropdown && (
                    <div className="hidden lg:group-hover:grid grid-cols-2 gap-1 absolute left-0 top-full w-64 bg-white text-slate-800 shadow-xl rounded-b-md border border-slate-200 p-2 z-50">
                      {DIVISIONS.map((div) => (
                        <Link
                          key={div}
                          href={`/category/country?division=${encodeURIComponent(div)}`}
                          className="px-3 py-1.5 text-sm rounded hover:bg-slate-100 hover:text-brand-primary font-medium"
                        >
                          {div} বিভাগ
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* ডান পাশে 'অন্যান্য' বাটন */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="hidden sm:flex items-center gap-1.5 pl-3 ml-2 border-l border-white/20 text-sm font-medium hover:text-sky-200 shrink-0 cursor-pointer"
            >
              <Menu className="w-4 h-4" />
              অন্যান্য
            </button>
          </div>
        </div>
      </nav>

      {/* ৩. মোবাইল ও 'অন্যান্য' স্লাইড-ওভার ড্রয়ার */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col z-10 overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-brand-primary text-white">
              <div>
                <div className="font-serif text-xl font-bold">প্রতিদিনের চিত্র</div>
                <div className="text-[11px] text-sky-100">
                  সংবাদ ও সমসাময়িক বাস্তবতা
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="বন্ধ করুন"
                className="p-1.5 rounded hover:bg-white/15"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 flex-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                সকল বিভাগ
              </p>
              <div className="grid grid-cols-2 gap-1.5 mb-5">
                {NAV_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/category/${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2 text-sm font-medium text-slate-700 bg-slate-50 rounded hover:bg-sky-50 hover:text-brand-primary"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>

              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                সারাদেশ (বিভাগসমূহ)
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {DIVISIONS.map((div) => (
                  <Link
                    key={div}
                    href={`/category/country?division=${encodeURIComponent(div)}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-2.5 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 rounded hover:border-brand-primary hover:text-brand-primary"
                  >
                    {div}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}