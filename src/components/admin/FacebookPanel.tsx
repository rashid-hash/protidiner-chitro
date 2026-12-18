"use client";

import { useState, useTransition } from "react";
import {
  Share2,
  CheckCircle2,
  AlertCircle,
  Power,
  Save,
  Zap,
  ExternalLink,
  Clock,
  ShieldCheck,
  Image as ImageIcon,
  Eye,
} from "lucide-react";
import {
  saveFacebookConfigAction,
  testFacebookConnectionAction,
  toggleFacebookActiveAction,
  toggleFacebookPhotocardAction,
} from "@/app/admin/facebookActions";

export interface FacebookConfigView {
  pageName: string;
  pageId: string;
  hasToken: boolean;
  postMode: string;
  usePhotocard: boolean;
  autoPostManual: boolean;
  autoPostCron: boolean;
  isActive: boolean;
  lastPostedAt: string | null;
}

export interface FacebookLogItem {
  id: string;
  articleTitle: string;
  status: string;
  fbPostId: string | null;
  message: string | null;
  createdAt: string;
}

function formatDateTime(iso: string | null): string {
  if (!iso) return "এখনো পোস্ট হয়নি";
  try {
    return new Intl.DateTimeFormat("bn-BD", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Dhaka",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function FacebookPanel({
  config,
  logs,
}: {
  config: FacebookConfigView;
  logs: FacebookLogItem[];
}) {
  const [isPending, startTransition] = useTransition();
  const [tokenInput, setTokenInput] = useState("");
  const [notice, setNotice] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setNotice(null);

    startTransition(async () => {
      const res = await saveFacebookConfigAction(formData);
      if (res?.error) {
        setNotice({ type: "err", text: res.error });
      } else {
        setTokenInput("");
        setNotice({
          type: "ok",
          text: res?.pageName
            ? `ফেসবুক পেজ "${res.pageName}" সফলভাবে কানেক্ট ও সেভ হয়েছে!`
            : "ফেসবুক অটো-পোস্ট সেটিংস সেভ হয়েছে!",
        });
      }
    });
  };

  const handleTest = () => {
    setNotice(null);
    startTransition(async () => {
      const res = await testFacebookConnectionAction();
      if (res?.error) {
        setNotice({ type: "err", text: res.error });
      } else {
        setNotice({
          type: "ok",
          text: `কানেকশন ১০০% সচল আছে! সংযুক্ত পেজ: "${res.pageName}"`,
        });
      }
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 pb-12">
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5">
        {/* হেডার */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200">
          <div>
            <h2 className="font-serif text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <Share2 className="w-6 h-6 text-[#1877F2]" />
              ফেসবুক পেজ অটো-পোস্ট সিস্টেম (Meta Graph API)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              খবর পাবলিশ হওয়ার সাথে সাথেই স্বয়ংক্রিয়ভাবে আপনার ফেসবুক পেজে
              ফটোকার্ড বা ছবি ও প্রথম কমেন্টে লিংকসহ পোস্ট হবে।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/api/photocard/preview"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-200 text-xs font-bold"
            >
              <Eye className="w-3.5 h-3.5" />
              ফটোকার্ড প্রিভিউ
            </a>

            {config.hasToken && (
              <>
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() =>
                    startTransition(() =>
                      toggleFacebookPhotocardAction(config.usePhotocard)
                    )
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                    config.usePhotocard
                      ? "bg-red-600 text-white border-red-600"
                      : "bg-slate-100 text-slate-700 border-slate-300"
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  {config.usePhotocard ? "ফটোকার্ড চালু" : "ফটোকার্ড বন্ধ"}
                </button>

                <button
                  type="button"
                  disabled={isPending}
                  onClick={handleTest}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold disabled:opacity-50 cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  কানেকশন টেস্ট
                </button>

                <button
                  type="button"
                  disabled={isPending}
                  onClick={() =>
                    startTransition(() =>
                      toggleFacebookActiveAction(config.isActive)
                    )
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                    config.isActive
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-slate-100 text-slate-700 border-slate-300"
                  }`}
                >
                  <Power className="w-3.5 h-3.5" />
                  {config.isActive ? "অটো-পোস্ট চালু" : "অটো-পোস্ট বন্ধ"}
                </button>
              </>
            )}
          </div>
        </div>

        {/* কানেকশন স্ট্যাটাস ব্যাজ */}
        {config.pageName && (
          <div className="mb-4 p-3 rounded-lg bg-blue-50 border border-blue-200 flex flex-wrap items-center justify-between gap-2 text-xs text-blue-900">
            <span className="font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#1877F2]" />
              সংযুক্ত পেজ: {config.pageName} (ID: {config.pageId})
            </span>
            <span className="text-blue-700 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              সর্বশেষ পোস্ট: {formatDateTime(config.lastPostedAt)}
            </span>
          </div>
        )}

        {/* নোটিস */}
        {notice && (
          <div
            className={`mb-4 p-3 rounded-lg border text-sm font-semibold flex items-center gap-2 ${
              notice.type === "ok"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-red-50 border-red-200 text-red-700"
            }`}
          >
            {notice.type === "ok" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{notice.text}</span>
          </div>
        )}

        {/* সেটিংস ফর্ম */}
        <form
          onSubmit={handleSave}
          className="p-4 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-4 mb-6"
        >
          <div className="md:col-span-4">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Facebook Page ID *
            </label>
            <input
              name="pageId"
              required
              defaultValue={config.pageId}
              placeholder="যেমন: 109876543210987"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
            />
          </div>

          <div className="md:col-span-5">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Page Access Token *{" "}
              {config.hasToken && (
                <span className="text-emerald-700 font-semibold">
                  (আগে থেকে সেভ আছে)
                </span>
              )}
            </label>
            <input
              name="accessToken"
              type="password"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              placeholder={
                config.hasToken
                  ? "বদলাতে চাইলে নতুন টোকেন দিন, না হলে খালি রাখুন"
                  : "EAAGm0PX4ZCps..."
              }
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
            />
          </div>

          <div className="md:col-span-3">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              পোস্ট করার ধরন
            </label>
            <select
              name="postMode"
              defaultValue={config.postMode}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
            >
              <option value="PHOTO_COMMENT">
                ছবি/ফটোকার্ড + ১ম কমেন্টে লিংক (সেরা রিচ)
              </option>
              <option value="LINK_FEED">সরাসরি লিংক পোস্ট</option>
            </select>
          </div>

          <div className="md:col-span-12 flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex flex-wrap items-center gap-5">
              <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  name="isActive"
                  defaultChecked={config.isActive}
                  className="w-4 h-4 accent-[#1877F2]"
                />
                অটো-পোস্ট সক্রিয় রাখুন
              </label>

              <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-red-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="usePhotocard"
                  defaultChecked={config.usePhotocard}
                  className="w-4 h-4 accent-red-600"
                />
                অটো ব্র্যান্ডেড ফটোকার্ড পোস্ট করুন
              </label>

              <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="autoPostManual"
                  defaultChecked={config.autoPostManual}
                  className="w-4 h-4 accent-brand-primary"
                />
                ম্যানুয়াল পাবলিশে পোস্ট হবে
              </label>

              <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  name="autoPostCron"
                  defaultChecked={config.autoPostCron}
                  className="w-4 h-4 accent-emerald-700"
                />
                অটো নিউজ (Cron) পাবলিশে পোস্ট হবে
              </label>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#1877F2] hover:bg-blue-700 text-white text-xs sm:text-sm font-bold disabled:opacity-50 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              {isPending ? "যাচাই ও সেভ হচ্ছে..." : "সেটিংস সেভ করুন"}
            </button>
          </div>
        </form>

        {/* ফেসবুক পোস্ট লগ */}
        <div>
          <h3 className="text-sm font-extrabold text-slate-800 mb-2">
            সর্বশেষ ফেসবুক অটো-পোস্ট লগ
          </h3>
          {logs.length === 0 ? (
            <p className="text-xs text-slate-500">
              এখনো কোনো ফেসবুক অটো-পোস্ট লগ তৈরি হয়নি।
            </p>
          ) : (
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="px-3 py-2">সময়</th>
                    <th className="px-3 py-2">সংবাদের শিরোনাম</th>
                    <th className="px-3 py-2">অবস্থা</th>
                    <th className="px-3 py-2">বিবরণ / লিংক</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {logs.map((log) => (
                    <tr key={log.id} className="bg-white">
                      <td className="px-3 py-2 text-slate-500 whitespace-nowrap">
                        {formatDateTime(log.createdAt)}
                      </td>
                      <td className="px-3 py-2 font-semibold text-slate-800 max-w-xs truncate">
                        {log.articleTitle}
                      </td>
                      <td className="px-3 py-2 whitespace-nowrap">
                        <span
                          className={`px-1.5 py-0.5 rounded font-bold text-[10px] ${
                            log.status === "SUCCESS"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {log.status}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-slate-600">
                        <span>{log.message || "-"}</span>
                        {log.fbPostId && (
                          <a
                            href={`https://www.facebook.com/${log.fbPostId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-2 inline-flex items-center gap-0.5 text-[#1877F2] font-bold hover:underline"
                          >
                            পোস্ট দেখুন
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}