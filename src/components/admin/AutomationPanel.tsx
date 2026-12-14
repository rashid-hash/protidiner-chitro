"use client";

import { useState, useTransition } from "react";
import {
  Bot,
  Play,
  Plus,
  Trash2,
  Power,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Clock,
  Globe,
  RefreshCw,
} from "lucide-react";
import { NAV_CATEGORIES } from "@/data/mockNews";
import {
  addAutomationSourceAction,
  deleteAutomationSourceAction,
  runAutomationNowAction,
  toggleAutomationSourceAction,
  toggleSourceAutoPublishAction,
} from "@/app/admin/automationActions";

export interface AutomationSourceItem {
  id: string;
  name: string;
  feedUrl: string;
  categorySlug: string;
  autoPublish: boolean;
  useAI: boolean;
  maxPerRun: number;
  isActive: boolean;
  lastRunAt: string | null;
}

export interface AutomationLogItem {
  id: string;
  sourceName: string;
  status: string;
  createdCount: number;
  skippedCount: number;
  message: string | null;
  createdAt: string;
}

const PRESET_SOURCES = [
  {
    name: "বিবিসি বাংলা",
    feedUrl: "https://feeds.bbci.co.uk/bengali/rss.xml",
    categorySlug: "national",
  },
  {
    name: "প্রথম আলো",
    feedUrl: "https://www.prothomalo.com/feed/",
    categorySlug: "national",
  },
  {
    name: "গুগল নিউজ (খেলাধুলা)",
    feedUrl:
      "https://news.google.com/rss/search?q=%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6+%E0%A6%95%E0%A7%8D%E0%A6%B0%E0%A6%BF%E0%A6%95%E0%A7%87%E0%A6%9F+%E0%A6%96%E0%A7%87%E0%A6%B2%E0%A6%BE&hl=bn&gl=BD&ceid=BD:bn",
    categorySlug: "sports",
  },
  {
    name: "গুগল নিউজ (অর্থনীতি)",
    feedUrl:
      "https://news.google.com/rss/search?q=%E0%A6%85%E0%A6%B0%E0%A7%8D%E0%A6%A5%E0%A6%A8%E0%A7%80%E0%A6%A4%E0%A6%BF+%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6&hl=bn&gl=BD&ceid=BD:bn",
    categorySlug: "economy",
  },
];

function formatDateTime(iso: string | null): string {
  if (!iso) return "এখনো চলেনি";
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

export default function AutomationPanel({
  sources,
  logs,
  hasCronSecret,
}: {
  sources: AutomationSourceItem[];
  logs: AutomationLogItem[];
  hasCronSecret: boolean;
}) {
  const [isPending, startTransition] = useTransition();
  const [runningId, setRunningId] = useState<string | null>(null);
  const [notice, setNotice] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const [name, setName] = useState("");
  const [feedUrl, setFeedUrl] = useState("");
  const [categorySlug, setCategorySlug] = useState("national");
  const [maxPerRun, setMaxPerRun] = useState(2);

  const handleAddSource = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setNotice(null);

    startTransition(async () => {
      const res = await addAutomationSourceAction(formData);
      if (res?.error) {
        setNotice({ type: "err", text: res.error });
      } else {
        setName("");
        setFeedUrl("");
        setNotice({
          type: "ok",
          text: "নতুন টার্গেট ওয়েবসাইট অটোমেশনে যুক্ত হয়েছে!",
        });
      }
    });
  };

  const handleRunNow = (sourceId?: string) => {
    setRunningId(sourceId || "ALL");
    setNotice(null);

    startTransition(async () => {
      const res = await runAutomationNowAction(sourceId);
      setRunningId(null);

      if (res?.error) {
        setNotice({ type: "err", text: res.error });
      } else if (res?.summary) {
        setNotice({
          type: "ok",
          text: `অটোমেশন সম্পন্ন! নতুন তৈরি: ${res.summary.totalCreated}টি, পুরোনো স্কিপড: ${res.summary.totalSkipped}টি।${
            res.summary.stoppedEarly
              ? " (সময়সীমার কারণে বাকি সোর্স পরের রানে চলবে)"
              : ""
          }`,
        });
      }
    });
  };

  const getCategoryName = (slug: string) =>
    NAV_CATEGORIES.find((c) => c.slug === slug)?.name || slug;

  return (
    <section className="max-w-7xl mx-auto px-4 pb-12 space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5">
        {/* হেডার */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200">
          <div>
            <h2 className="font-serif text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <Bot className="w-6 h-6 text-brand-primary" />
              দৈনিক অটো নিউজ পাবলিশার (AI Automation)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              টার্গেট ওয়েবসাইটের RSS ফিড যুক্ত রাখুন — প্রতিদিন স্বয়ংক্রিয়ভাবে
              খবর সংগ্রহ করে Gemini AI দিয়ে রিরাইট ও পাবলিশ হবে।
            </p>
          </div>

          <button
            type="button"
            disabled={isPending || sources.length === 0}
            onClick={() => handleRunNow()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold disabled:opacity-50 cursor-pointer"
          >
            {runningId === "ALL" ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Play className="w-4 h-4" />
            )}
            {runningId === "ALL"
              ? "অটোমেশন চলছে..."
              : "সব সক্রিয় সোর্স এখনই চালান"}
          </button>
        </div>

        {/* নোটিস বার */}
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

        {/* কুইক প্রিসেট বাটন */}
        <div className="mb-4">
          <p className="text-xs font-bold text-slate-600 mb-2">
            জনপ্রিয় সোর্স ১-ক্লিকে বসান (অথবা নিচে যেকোনো সাইটের RSS দিন):
          </p>
          <div className="flex flex-wrap gap-2">
            {PRESET_SOURCES.map((preset) => (
              <button
                key={preset.name}
                type="button"
                onClick={() => {
                  setName(preset.name);
                  setFeedUrl(preset.feedUrl);
                  setCategorySlug(preset.categorySlug);
                }}
                className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-sky-100 text-slate-700 hover:text-brand-primary text-xs font-semibold border border-slate-200 cursor-pointer"
              >
                + {preset.name}
              </button>
            ))}
          </div>
        </div>

        {/* নতুন টার্গেট ওয়েবসাইট যোগ করার ফর্ম */}
        <form
          onSubmit={handleAddSource}
          className="p-4 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-3 mb-6"
        >
          <div className="md:col-span-3">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              ওয়েবসাইট / সোর্সের নাম *
            </label>
            <input
              name="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="যেমন: বিবিসি বাংলা"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
            />
          </div>

          <div className="md:col-span-5">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              টার্গেট ওয়েবসাইটের RSS / Feed URL *
            </label>
            <input
              name="feedUrl"
              required
              type="url"
              value={feedUrl}
              onChange={(e) => setFeedUrl(e.target.value)}
              placeholder="https://example.com/rss.xml"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              ক্যাটাগরি
            </label>
            <select
              name="categorySlug"
              value={categorySlug}
              onChange={(e) => setCategorySlug(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
            >
              {NAV_CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              প্রতিবার সর্বোচ্চ পোস্ট
            </label>
            <select
              name="maxPerRun"
              value={maxPerRun}
              onChange={(e) => setMaxPerRun(Number(e.target.value))}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
            >
              <option value={1}>১টি সংবাদ</option>
              <option value={2}>২টি সংবাদ</option>
              <option value={3}>৩টি সংবাদ</option>
              <option value={4}>৪টি সংবাদ</option>
              <option value={5}>৫টি সংবাদ</option>
            </select>
          </div>

          <div className="md:col-span-12 flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-5">
              <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-purple-800 cursor-pointer">
                <input
                  type="checkbox"
                  name="useAI"
                  defaultChecked
                  className="w-4 h-4 accent-purple-700"
                />
                <Sparkles className="w-3.5 h-3.5" />
                Gemini AI রিরাইট চালু রাখুন
              </label>
              <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-800 cursor-pointer">
                <input
                  type="checkbox"
                  name="autoPublish"
                  defaultChecked
                  className="w-4 h-4 accent-emerald-700"
                />
                সরাসরি অটো পাবলিশ (টিক না দিলে ড্রাফট হবে)
              </label>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brand-primary hover:bg-brand-secondary text-white text-xs sm:text-sm font-bold disabled:opacity-50 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              সোর্স যুক্ত করুন
            </button>
          </div>
        </form>

        {/* যুক্ত করা টার্গেট ওয়েবসাইটগুলোর তালিকা */}
        <div className="space-y-2.5 mb-6">
          <h3 className="text-sm font-extrabold text-slate-800 flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-brand-primary" />
            যুক্ত করা টার্গেট সোর্স ({sources.length})
          </h3>

          {sources.length === 0 ? (
            <div className="p-6 text-center rounded-lg border border-dashed border-slate-300 text-sm text-slate-500">
              এখনো কোনো টার্গেট ওয়েবসাইট যুক্ত করা হয়নি। উপরের প্রিসেট বা ফর্ম
              থেকে অন্তত একটি RSS সোর্স যুক্ত করুন।
            </div>
          ) : (
            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
              {sources.map((src) => (
                <div
                  key={src.id}
                  className="p-3.5 bg-white hover:bg-slate-50 flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-sm text-slate-900">
                        {src.name}
                      </span>
                      <span className="px-2 py-0.5 text-[11px] font-semibold rounded bg-sky-50 text-brand-primary">
                        {getCategoryName(src.categorySlug)}
                      </span>
                      <span className="px-2 py-0.5 text-[11px] font-semibold rounded bg-slate-100 text-slate-600">
                        সর্বোচ্চ {src.maxPerRun}টি/রান
                      </span>
                      {src.isActive ? (
                        <span className="px-2 py-0.5 text-[11px] font-bold rounded bg-emerald-100 text-emerald-800">
                          সক্রিয়
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 text-[11px] font-bold rounded bg-slate-200 text-slate-600">
                          বন্ধ
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-1">
                      {src.feedUrl}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      সর্বশেষ রান: {formatDateTime(src.lastRunAt)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => handleRunNow(src.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold disabled:opacity-50 cursor-pointer"
                    >
                      {runningId === src.id ? (
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Play className="w-3.5 h-3.5" />
                      )}
                      চালান
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        startTransition(() =>
                          toggleSourceAutoPublishAction(src.id, src.autoPublish)
                        )
                      }
                      className={`px-2.5 py-1.5 rounded-md text-xs font-bold border cursor-pointer ${
                        src.autoPublish
                          ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                          : "bg-amber-50 border-amber-200 text-amber-800"
                      }`}
                    >
                      {src.autoPublish ? "অটো পাবলিশ" : "শুধু ড্রাফট"}
                    </button>

                    <button
                      type="button"
                      title={src.isActive ? "বন্ধ করুন" : "চালু করুন"}
                      onClick={() =>
                        startTransition(() =>
                          toggleAutomationSourceAction(src.id, src.isActive)
                        )
                      }
                      className={`p-1.5 rounded-md border cursor-pointer ${
                        src.isActive
                          ? "bg-emerald-600 text-white border-emerald-600"
                          : "bg-white text-slate-500 border-slate-300"
                      }`}
                    >
                      <Power className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      title="মুছে ফেলুন"
                      onClick={() => {
                        if (confirm(`"${src.name}" সোর্সটি মুছে ফেলবেন?`)) {
                          startTransition(() =>
                            deleteAutomationSourceAction(src.id)
                          );
                        }
                      }}
                      className="p-1.5 rounded-md border border-slate-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* সিডিউলার ও Cron তথ্য */}
        <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-900 mb-6 space-y-1">
          <p className="font-bold">
            দৈনিক সিডিউল স্ট্যাটাস:{" "}
            {hasCronSecret ? (
              <span className="text-emerald-700">
                CRON_SECRET সেট করা আছে (প্রতিদিন সকাল ৯:০০টায় অটো চলবে)
              </span>
            ) : (
              <span className="text-red-600">
                Vercel-এ CRON_SECRET যোগ করা হয়নি!
              </span>
            )}
          </p>
          <p className="text-sky-800">
            দিনে একাধিকবার (যেমন প্রতি ৩–৪ ঘণ্টা পরপর) চালাতে ফ্রি{" "}
            <strong>cron-job.org</strong>-এ এই URL যোগ করুন:{" "}
            <code className="px-1.5 py-0.5 rounded bg-white border border-sky-200">
              https://protidinerchitro.site/api/cron/auto-news?secret=YOUR_CRON_SECRET
            </code>
          </p>
        </div>

        {/* সাম্প্রতিক অটোমেশন লগ */}
        <div>
          <h3 className="text-sm font-extrabold text-slate-800 mb-2">
            সর্বশেষ অটোমেশন লগ
          </h3>
          {logs.length === 0 ? (
            <p className="text-xs text-slate-500">
              এখনো কোনো অটোমেশন রান হয়নি।
            </p>
          ) : (
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="px-3 py-2">সময়</th>
                    <th className="px-3 py-2">সোর্স</th>
                    <th className="px-3 py-2">অবস্থা</th>
                    <th className="px-3 py-2">বিবরণ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {logs.map((log) => (
                    <tr key={log.id} className="bg-white">
                      <td className="px-3 py-2 text-slate-500 whitespace-nowrap">
                        {formatDateTime(log.createdAt)}
                      </td>
                      <td className="px-3 py-2 font-bold text-slate-800 whitespace-nowrap">
                        {log.sourceName}
                      </td>
                      <td className="px-3 py-2 whitespace-nowrap">
                        <span
                          className={`px-1.5 py-0.5 rounded font-bold text-[10px] ${
                            log.status === "SUCCESS"
                              ? "bg-emerald-100 text-emerald-800"
                              : log.status === "PARTIAL"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {log.status}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-slate-600">
                        {log.message || "-"}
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