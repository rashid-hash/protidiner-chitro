"use client";

import { useRef, useState, useTransition } from "react";
import Link from "next/link";
import {
  PlusCircle,
  Pencil,
  Trash2,
  Star,
  Radio,
  ExternalLink,
  LogOut,
  Database,
  Upload,
  CheckCircle2,
  Rss,
  Sparkles,
  Eye,
  FileEdit,
  X,
  RefreshCw,
} from "lucide-react";
import { DIVISIONS, NAV_CATEGORIES } from "@/data/mockNews";
import { RSS_FEEDS, RssItem } from "@/lib/rssFetcher";
import {
  createArticleAction,
  deleteArticleAction,
  fetchRssAction,
  importRssDraftAction,
  logoutAction,
  seedDemoDataAction,
  toggleBreakingAction,
  toggleLeadAction,
  toggleStatusAction,
  updateArticleAction,
} from "@/app/admin/actions";

export interface AdminArticleItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  categorySlug: string;
  division: string;
  reporter: string;
  image: string;
  videoUrl: string;
  videoDuration: string;
  type: string;
  status: string;
  sourceUrl: string;
  isLead: boolean;
  isBreaking: boolean;
  views: number;
  createdAt: string;
}

export default function AdminDashboardClient({
  articles,
  hasAiKey,
}: {
  articles: AdminArticleItem[];
  hasAiKey: boolean;
}) {
  const formSectionRef = useRef<HTMLElement | null>(null);
  const [isPending, startTransition] = useTransition();

  // এডিট মোড স্টেট
  const [editingArticle, setEditingArticle] = useState<AdminArticleItem | null>(
    null
  );
  const [formKey, setFormKey] = useState(0);
  const [newsType, setNewsType] = useState("TEXT");
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [filterTab, setFilterTab] = useState<"ALL" | "PUBLISHED" | "DRAFT">(
    "ALL"
  );

  // অটো নিউজ কালেক্টর (RSS) স্টেট
  const [selectedFeed, setSelectedFeed] = useState(RSS_FEEDS[0].id);
  const [rssItems, setRssItems] = useState<RssItem[]>([]);
  const [rssCategorySlug, setRssCategorySlug] = useState("national");
  const [rssLoading, setRssLoading] = useState(false);
  const [importingIdx, setImportingIdx] = useState<number | null>(null);
  const [useAI, setUseAI] = useState(hasAiKey);

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

  const startEdit = (article: AdminArticleItem) => {
    setEditingArticle(article);
    setNewsType(article.type || "TEXT");
    setImageUrl(article.image || "");
    setStatusMsg(null);
    setFormKey((k) => k + 1);
    formSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditingArticle(null);
    setNewsType("TEXT");
    setImageUrl("");
    setFormKey((k) => k + 1);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!cloudName || !uploadPreset) {
      alert(
        "সরাসরি ফাইল আপলোড করতে .env ফাইলে Cloudinary Cloud Name ও Upload Preset দিন, অথবা নিচের বক্সে সরাসরি ছবির লিংক পেস্ট করুন।"
      );
      return;
    }

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("upload_preset", uploadPreset);
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        { method: "POST", body: fd }
      );
      const data = await res.json();
      if (data.secure_url) setImageUrl(data.secure_url);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setStatusMsg(null);

    startTransition(async () => {
      const result = editingArticle
        ? await updateArticleAction(editingArticle.id, formData)
        : await createArticleAction(formData);

      if (result?.error) {
        alert(result.error);
      } else {
        const wasEditing = Boolean(editingArticle);
        cancelEdit();
        setStatusMsg(
          wasEditing
            ? "সংবাদটি সফলভাবে আপডেট করা হয়েছে!"
            : "সংবাদটি সফলভাবে সংরক্ষণ করা হয়েছে!"
        );
      }
    });
  };

  const handleFetchRss = async () => {
    setRssLoading(true);
    try {
      const res = await fetchRssAction(selectedFeed);
      if (res.error) {
        alert(res.error);
      } else {
        setRssItems(res.items || []);
        setRssCategorySlug(res.categorySlug || "national");
      }
    } finally {
      setRssLoading(false);
    }
  };

  const handleImportDraft = async (item: RssItem, idx: number) => {
    setImportingIdx(idx);
    try {
      const res = await importRssDraftAction({
        title: item.title,
        summary: item.summary,
        link: item.link,
        source: item.source,
        categorySlug: rssCategorySlug,
        useAI,
      });
      if (res.error) {
        alert(res.error);
      } else {
        setFilterTab("DRAFT");
        setStatusMsg(
          res.aiUsed
            ? "AI দিয়ে রিরাইট করে নতুন ড্রাফট তৈরি করা হয়েছে! নিচের 'ড্রাফট' ট্যাব থেকে এডিট ও পাবলিশ করুন।"
            : res.aiError
            ? `AI রিরাইট ব্যর্থ হয়েছে (${res.aiError}) — তাই সাধারণ ড্রাফট সেভ করা হয়েছে।`
            : "নতুন ড্রাফট সেভ হয়েছে! নিচের 'ড্রাফট' ট্যাব থেকে এডিট করে ছবি বদলে পাবলিশ করুন।"
        );
      }
    } finally {
      setImportingIdx(null);
    }
  };

  const totalViews = articles.reduce((sum, a) => sum + a.views, 0);
  const breakingCount = articles.filter((a) => a.isBreaking).length;
  const draftCount = articles.filter((a) => a.status === "DRAFT").length;

  const filteredArticles = articles.filter((a) => {
    if (filterTab === "ALL") return true;
    return a.status === filterTab;
  });

  return (
    <div className="min-h-screen bg-slate-100">
      {/* টপ অ্যাডমিন বার */}
      <header className="bg-brand-primary text-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-serif text-xl font-extrabold">
              প্রতিদিনের চিত্র — অ্যাডমিন ড্যাশবোর্ড
            </h1>
            <p className="text-xs text-sky-200">
              সংবাদ, এডিট, অটো ড্রাফট ও মাল্টিমিডিয়া CMS
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/15 hover:bg-white/25 text-xs font-semibold"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              লাইভ সাইট
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-red-600 hover:bg-red-700 text-xs font-semibold cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                লগআউট
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* স্ট্যাটস কার্ড */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
            <p className="text-xs text-slate-500 font-medium">মোট সংবাদ</p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">
              {articles.length}
            </p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
            <p className="text-xs text-slate-500 font-medium">
              ড্রাফট (অপ্রকাশিত)
            </p>
            <p className="text-2xl font-extrabold text-amber-600 mt-1">
              {draftCount}
            </p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
            <p className="text-xs text-slate-500 font-medium">ব্রেকিং টিকার</p>
            <p className="text-2xl font-extrabold text-brand-red mt-1">
              {breakingCount}
            </p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 font-medium">
                মোট পাঠক (ভিউ)
              </p>
              <p className="text-2xl font-extrabold text-emerald-700 mt-1">
                {totalViews}
              </p>
            </div>
            {articles.length === 0 && (
              <button
                onClick={() => startTransition(() => seedDemoDataAction())}
                disabled={isPending}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-brand-primary text-white text-xs font-semibold hover:bg-brand-secondary cursor-pointer"
              >
                <Database className="w-3.5 h-3.5" />
                ডেমো ইমপোর্ট
              </button>
            )}
          </div>
        </div>

        {/* স্ট্যাটাস মেসেজ */}
        {statusMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {statusMsg}
            </span>
            <button
              onClick={() => setStatusMsg(null)}
              className="p-1 hover:bg-emerald-100 rounded cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* অটো নিউজ কালেক্টর (RSS -> ড্রাফট) */}
        <section className="bg-white rounded-xl border border-slate-200 shadow-xs p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-200">
            <div>
              <h2 className="font-serif text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <Rss className="w-5 h-5 text-brand-red" />
                অটো নিউজ কালেক্টর (RSS → ড্রাফট)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                সর্বশেষ খবর খুঁজে এক ক্লিকে ড্রাফট হিসেবে সেভ করুন, তারপর এডিট করে
                পাবলিশ করুন।
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedFeed}
                onChange={(e) => setSelectedFeed(e.target.value)}
                className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs sm:text-sm bg-white"
              >
                {RSS_FEEDS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>

              <label
                title={
                  hasAiKey
                    ? "Gemini AI দিয়ে বাংলায় রিরাইট করে ড্রাফট বানাবে"
                    : ".env-এ GEMINI_API_KEY যোগ করলে চালু হবে"
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold ${
                  hasAiKey
                    ? "bg-purple-50 border-purple-200 text-purple-800 cursor-pointer"
                    : "bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                <input
                  type="checkbox"
                  checked={useAI}
                  disabled={!hasAiKey}
                  onChange={(e) => setUseAI(e.target.checked)}
                  className="accent-purple-700"
                />
                <Sparkles className="w-3.5 h-3.5" />
                AI রিরাইট {hasAiKey ? "(চালু)" : "(API Key নেই)"}
              </label>

              <button
                type="button"
                onClick={handleFetchRss}
                disabled={rssLoading}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-slate-900 text-white text-xs sm:text-sm font-bold hover:bg-slate-800 disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${rssLoading ? "animate-spin" : ""}`}
                />
                {rssLoading ? "আনা হচ্ছে..." : "নতুন খবর আনুন"}
              </button>
            </div>
          </div>

          {rssItems.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
              {rssItems.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex flex-col justify-between gap-2"
                >
                  <div>
                    <span className="text-[11px] font-bold text-brand-primary">
                      {item.source}
                    </span>
                    <h3 className="font-serif text-sm font-bold text-slate-900 leading-snug mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-slate-500 hover:text-brand-primary hover:underline"
                      >
                        মূল সূত্র দেখুন ↗
                      </a>
                    )}
                    <button
                      type="button"
                      disabled={importingIdx === idx}
                      onClick={() => handleImportDraft(item, idx)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded bg-brand-primary text-white text-xs font-bold hover:bg-brand-secondary disabled:opacity-50 cursor-pointer"
                    >
                      <FileEdit className="w-3.5 h-3.5" />
                      {importingIdx === idx
                        ? "ড্রাফট হচ্ছে..."
                        : useAI
                        ? "AI ড্রাফট করুন"
                        : "ড্রাফট করুন"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* নতুন সংবাদ পাবলিশ / এডিট ফর্ম */}
        <section
          ref={formSectionRef}
          className={`bg-white rounded-xl border shadow-xs p-5 ${
            editingArticle
              ? "border-amber-400 ring-2 ring-amber-200"
              : "border-slate-200"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-slate-200">
            <h2 className="font-serif text-lg font-extrabold text-slate-900 flex items-center gap-2">
              {editingArticle ? (
                <>
                  <Pencil className="w-5 h-5 text-amber-600" />
                  সংবাদ এডিট করছেন
                </>
              ) : (
                <>
                  <PlusCircle className="w-5 h-5 text-brand-primary" />
                  নতুন সংবাদ / ভিডিও পাবলিশ করুন
                </>
              )}
            </h2>

            {editingArticle && (
              <button
                type="button"
                onClick={cancelEdit}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-300 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                এডিট বাতিল করুন
              </button>
            )}
          </div>

          <form
            key={formKey}
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                সংবাদের শিরোনাম *
              </label>
              <input
                name="title"
                required
                defaultValue={editingArticle?.title || ""}
                placeholder="যেমন: উত্তরাঞ্চলে আধুনিক কৃষি প্রযুক্তি সম্প্রসারণে নতুন প্রকল্প..."
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                ক্যাটাগরি *
              </label>
              <select
                name="categorySlug"
                defaultValue={editingArticle?.categorySlug || "national"}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
              >
                {NAV_CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                বিভাগ (সারাদেশের জন্য)
              </label>
              <select
                name="division"
                defaultValue={editingArticle?.division || ""}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
              >
                <option value="">নির্বাচন করুন (ঐচ্ছিক)</option>
                {DIVISIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                কনটেন্ট ধরন
              </label>
              <select
                name="type"
                value={newsType}
                onChange={(e) => setNewsType(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
              >
                <option value="TEXT">টেক্সট সংবাদ</option>
                <option value="VIDEO">ভিডিও প্রতিবেদন (মাল্টিমিডিয়া)</option>
                <option value="PHOTO">ফটো স্টোরি</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                প্রকাশের অবস্থা (Status)
              </label>
              <select
                name="status"
                defaultValue={editingArticle?.status || "PUBLISHED"}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white font-semibold"
              >
                <option value="PUBLISHED">সরাসরি পাবলিশ (Live)</option>
                <option value="DRAFT">ড্রাফট হিসেবে রাখুন (Draft)</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                প্রতিবেদকের নাম
              </label>
              <input
                name="reporter"
                defaultValue={
                  editingArticle?.reporter || "নিজস্ব প্রতিবেদক, প্রতিদিনের চিত্র"
                }
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
              />
            </div>

            {/* ছবি URL ও আপলোড */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                থাম্বনেইল ছবির URL * (অথবা আপলোড করুন)
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  name="image"
                  required
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="flex-1 px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
                />
                <label className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-slate-800 text-white text-xs font-semibold hover:bg-slate-700 cursor-pointer shrink-0">
                  <Upload className="w-4 h-4" />
                  {uploading ? "আপলোড হচ্ছে..." : "ছবি আপলোড"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {newsType === "VIDEO" && (
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    YouTube ভিডিও লিংক
                  </label>
                  <input
                    name="videoUrl"
                    defaultValue={editingArticle?.videoUrl || ""}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    ভিডিওর দৈর্ঘ্য (যেমন: ০৩:২০)
                  </label>
                  <input
                    name="videoDuration"
                    defaultValue={editingArticle?.videoDuration || ""}
                    placeholder="০৩:২০"
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
                  />
                </div>
              </>
            )}

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                সংক্ষিপ্তসার (Excerpt / SEO Description) *
              </label>
              <textarea
                name="excerpt"
                required
                rows={2}
                defaultValue={editingArticle?.excerpt || ""}
                placeholder="সংবাদের মূল ২-৩ লাইনের সারসংক্ষেপ..."
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                বিস্তারিত সংবাদ * (নতুন প্যারাগ্রাফের জন্য দুইবার Enter দিন)
              </label>
              <textarea
                name="content"
                required
                rows={6}
                defaultValue={editingArticle?.content || ""}
                placeholder="বিস্তারিত প্রতিবেদন এখানে লিখুন..."
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm leading-relaxed"
              />
            </div>

            {/* লিড, ব্রেকিং ও পুশ টগল */}
            <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap items-center gap-5">
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    name="isLead"
                    defaultChecked={editingArticle?.isLead || false}
                    className="w-4 h-4 accent-brand-primary"
                  />
                  প্রধান লিড নিউজ
                </label>
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-brand-red cursor-pointer">
                  <input
                    type="checkbox"
                    name="isBreaking"
                    defaultChecked={editingArticle?.isBreaking || false}
                    className="w-4 h-4 accent-brand-red"
                  />
                  ব্রেকিং টিকার
                </label>
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 cursor-pointer">
                  <input
                    type="checkbox"
                    name="sendPush"
                    className="w-4 h-4 accent-emerald-700"
                  />
                  পুশ নোটিফিকেশন পাঠান
                </label>
              </div>

              <button
                type="submit"
                disabled={isPending}
                className={`px-6 py-2.5 text-white text-sm font-bold rounded-lg disabled:opacity-50 cursor-pointer ${
                  editingArticle
                    ? "bg-amber-600 hover:bg-amber-700"
                    : "bg-brand-primary hover:bg-brand-secondary"
                }`}
              >
                {isPending
                  ? "সংরক্ষণ হচ্ছে..."
                  : editingArticle
                  ? "আপডেট সেভ করুন"
                  : "সংবাদ সেভ করুন"}
              </button>
            </div>
          </form>
        </section>

        {/* সংবাদের তালিকা (অল / প্রকাশিত / ড্রাফট ট্যাবসহ) */}
        <section className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-lg font-extrabold text-slate-900">
              সকল সংবাদ ({filteredArticles.length})
            </h2>

            <div className="inline-flex rounded-lg bg-slate-100 p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setFilterTab("ALL")}
                className={`px-3 py-1.5 rounded-md cursor-pointer ${
                  filterTab === "ALL"
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600"
                }`}
              >
                সব ({articles.length})
              </button>
              <button
                type="button"
                onClick={() => setFilterTab("PUBLISHED")}
                className={`px-3 py-1.5 rounded-md cursor-pointer ${
                  filterTab === "PUBLISHED"
                    ? "bg-white text-emerald-700 shadow-xs"
                    : "text-slate-600"
                }`}
              >
                প্রকাশিত ({articles.length - draftCount})
              </button>
              <button
                type="button"
                onClick={() => setFilterTab("DRAFT")}
                className={`px-3 py-1.5 rounded-md cursor-pointer ${
                  filterTab === "DRAFT"
                    ? "bg-white text-amber-700 shadow-xs"
                    : "text-slate-600"
                }`}
              >
                ড্রাফট ({draftCount})
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">শিরোনাম ও অবস্থা</th>
                  <th className="px-4 py-3">ক্যাটাগরি</th>
                  <th className="px-4 py-3">ভিউ</th>
                  <th className="px-4 py-3 text-right">কন্ট্রোল</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredArticles.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-8 text-center text-slate-500"
                    >
                      এই ট্যাবে এখনো কোনো সংবাদ নেই।
                    </td>
                  </tr>
                ) : (
                  filteredArticles.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 max-w-md">
                        <Link
                          href={`/news/${item.slug}`}
                          target="_blank"
                          className="font-semibold text-slate-900 hover:text-brand-primary line-clamp-1"
                        >
                          {item.title}
                        </Link>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {item.status === "DRAFT" ? (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-amber-100 text-amber-800 rounded">
                              ড্রাফট
                            </span>
                          ) : (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 rounded">
                              লাইভ
                            </span>
                          )}
                          {item.isLead && (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-sky-100 text-sky-800 rounded">
                              লিড
                            </span>
                          )}
                          {item.isBreaking && (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-red-100 text-red-700 rounded">
                              ব্রেকিং
                            </span>
                          )}
                          {item.type === "VIDEO" && (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-purple-100 text-purple-800 rounded">
                              ভিডিও
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {item.category}
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-700">
                        {item.views}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => startEdit(item)}
                            title="সংবাদ এডিট করুন"
                            className="p-1.5 rounded border border-slate-200 text-amber-700 hover:bg-amber-50 cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              startTransition(() =>
                                toggleStatusAction(item.id, item.status)
                              )
                            }
                            title={
                              item.status === "PUBLISHED"
                                ? "ড্রাফটে সরান"
                                : "এখনই পাবলিশ করুন"
                            }
                            className={`p-1.5 rounded border cursor-pointer ${
                              item.status === "PUBLISHED"
                                ? "bg-emerald-600 text-white border-emerald-600"
                                : "border-slate-200 text-slate-500 hover:bg-emerald-50"
                            }`}
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              startTransition(() => toggleLeadAction(item.id))
                            }
                            title="লিড নিউজ বানান"
                            className={`p-1.5 rounded border cursor-pointer ${
                              item.isLead
                                ? "bg-amber-500 text-white border-amber-500"
                                : "border-slate-200 text-slate-500 hover:bg-amber-50"
                            }`}
                          >
                            <Star className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              startTransition(() =>
                                toggleBreakingAction(item.id, item.isBreaking)
                              )
                            }
                            title="ব্রেকিং টিকার অন/অফ"
                            className={`p-1.5 rounded border cursor-pointer ${
                              item.isBreaking
                                ? "bg-brand-red text-white border-brand-red"
                                : "border-slate-200 text-slate-500 hover:bg-red-50"
                            }`}
                          >
                            <Radio className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              if (confirm("সংবাদটি স্থায়ীভাবে মুছে ফেলবেন?")) {
                                startTransition(() =>
                                  deleteArticleAction(item.id)
                                );
                              }
                            }}
                            title="মুছে ফেলুন"
                            className="p-1.5 rounded border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}