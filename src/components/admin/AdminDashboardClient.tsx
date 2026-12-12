"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  PlusCircle,
  Trash2,
  Star,
  Radio,
  ExternalLink,
  LogOut,
  Database,
  Upload,
  CheckCircle2,
} from "lucide-react";
import { DIVISIONS, NAV_CATEGORIES } from "@/data/mockNews";
import {
  createArticleAction,
  deleteArticleAction,
  logoutAction,
  seedDemoDataAction,
  toggleBreakingAction,
  toggleLeadAction,
} from "@/app/admin/actions";

interface AdminArticleItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  type: string;
  isLead: boolean;
  isBreaking: boolean;
  views: number;
  createdAt: string;
}

export default function AdminDashboardClient({
  articles,
}: {
  articles: AdminArticleItem[];
}) {
  const [isPending, startTransition] = useTransition();
  const [newsType, setNewsType] = useState("TEXT");
  const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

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
    const form = e.currentTarget;
    const formData = new FormData(form);
    setStatusMsg(null);

    startTransition(async () => {
      const result = await createArticleAction(formData);
      if (result?.error) {
        alert(result.error);
      } else {
        form.reset();
        setImageUrl("");
        setNewsType("TEXT");
        setStatusMsg("সংবাদটি সফলভাবে লাইভ পাবলিশ হয়েছে!");
      }
    });
  };

  const totalViews = articles.reduce((sum, a) => sum + a.views, 0);
  const breakingCount = articles.filter((a) => a.isBreaking).length;

  return (
    <div className="min-h-screen bg-slate-100">
      {/* টপ অ্যাডমিন বার */}
      <header className="bg-brand-primary text-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-serif text-xl font-extrabold">
              প্রতিদিনের চিত্র — অ্যাডমিন ড্যাশবোর্ড
            </h1>
            <p className="text-xs text-sky-200">সংবাদ ও মাল্টিমিডিয়া CMS</p>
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
            <p className="text-xs text-slate-500 font-medium">ব্রেকিং টিকার</p>
            <p className="text-2xl font-extrabold text-brand-red mt-1">
              {breakingCount}
            </p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
            <p className="text-xs text-slate-500 font-medium">মোট পাঠক (ভিউ)</p>
            <p className="text-2xl font-extrabold text-emerald-700 mt-1">
              {totalViews}
            </p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 font-medium">ডেটাবেস স্ট্যাটাস</p>
              <p className="text-sm font-bold text-emerald-600 mt-1">
                Neon PostgreSQL কানেক্টেড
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

        {/* নতুন সংবাদ পাবলিশ ফর্ম */}
        <section className="bg-white rounded-xl border border-slate-200 shadow-xs p-5">
          <h2 className="font-serif text-lg font-extrabold text-slate-900 flex items-center gap-2 mb-4 pb-2 border-b border-slate-200">
            <PlusCircle className="w-5 h-5 text-brand-primary" />
            নতুন সংবাদ / ভিডিও পাবলিশ করুন
          </h2>

          {statusMsg && (
            <div className="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              {statusMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                সংবাদের শিরোনাম *
              </label>
              <input
                name="title"
                required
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
                প্রতিবেদকের নাম
              </label>
              <input
                name="reporter"
                defaultValue="নিজস্ব প্রতিবেদক, প্রতিদিনের চিত্র"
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
                placeholder="বিস্তারিত প্রতিবেদন এখানে লিখুন..."
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm leading-relaxed"
              />
            </div>

            {/* লিড ও ব্রেকিং টগল */}
            <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap items-center gap-5">
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 cursor-pointer">
                  <input type="checkbox" name="isLead" className="w-4 h-4 accent-brand-primary" />
                  প্রধান লিড নিউজ হিসেবে পিন করুন
                </label>
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-brand-red cursor-pointer">
                  <input type="checkbox" name="isBreaking" className="w-4 h-4 accent-brand-red" />
                  ব্রেকিং নিউজ টিকারে দেখান
                  <label className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 cursor-pointer">
  <input type="checkbox" name="sendPush" className="w-4 h-4 accent-emerald-700" />
  সাবস্ক্রাইবারদের পুশ নোটিফিকেশন পাঠান
</label>
                </label>
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="px-6 py-2.5 bg-brand-primary text-white text-sm font-bold rounded-lg hover:bg-brand-secondary disabled:opacity-50 cursor-pointer"
              >
                {isPending ? "পাবলিশ হচ্ছে..." : "সংবাদ পাবলিশ করুন"}
              </button>
            </div>
          </form>
        </section>

        {/* প্রকাশিত সংবাদের তালিকা */}
        <section className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-serif text-lg font-extrabold text-slate-900">
              সকল প্রকাশিত সংবাদ ({articles.length})
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">শিরোনাম</th>
                  <th className="px-4 py-3">ক্যাটাগরি</th>
                  <th className="px-4 py-3">ভিউ</th>
                  <th className="px-4 py-3 text-right">কন্ট্রোল</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {articles.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-slate-500">
                      ডেটাবেসে এখনো কোনো খবর নেই। উপরে “ডেমো ইমপোর্ট” চাপুন অথবা নতুন খবর পাবলিশ করুন।
                    </td>
                  </tr>
                ) : (
                  articles.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 max-w-md">
                        <Link
                          href={`/news/${item.slug}`}
                          target="_blank"
                          className="font-semibold text-slate-900 hover:text-brand-primary line-clamp-1"
                        >
                          {item.title}
                        </Link>
                        <div className="flex gap-1.5 mt-1">
                          {item.isLead && (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-amber-100 text-amber-800 rounded">
                              লিড
                            </span>
                          )}
                          {item.isBreaking && (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-red-100 text-red-700 rounded">
                              ব্রেকিং
                            </span>
                          )}
                          {item.type === "VIDEO" && (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-sky-100 text-sky-800 rounded">
                              ভিডিও
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{item.category}</td>
                      <td className="px-4 py-3 font-medium text-slate-700">
                        {item.views}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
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