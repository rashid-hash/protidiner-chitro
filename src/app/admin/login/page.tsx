import Link from "next/link";
import { Lock } from "lucide-react";
import { loginAction } from "@/app/admin/actions";

interface LoginPageProps {
  searchParams: Promise<{ error?: string }>;
}

export default async function AdminLoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="bg-brand-primary p-6 text-center text-white">
          <div className="w-12 h-12 rounded-full bg-white/15 mx-auto flex items-center justify-center mb-3">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-2xl font-extrabold">
            প্রতিদিনের চিত্র CMS
          </h1>
          <p className="text-xs text-sky-200 mt-1">
            এডিটর ও অ্যাডমিন প্যানেল লগইন
          </p>
        </div>

        <form action={loginAction} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
              ইমেইল বা পাসওয়ার্ড সঠিক নয়। আবার চেষ্টা করুন।
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              অ্যাডমিন ইমেইল
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="admin@protidinerchitro.com"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              পাসওয়ার্ড
            </label>
            <input
              type="password"
              name="password"
              required
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-brand-primary text-white font-bold rounded-lg hover:bg-brand-secondary transition-colors cursor-pointer"
          >
            লগইন করুন
          </button>

          <div className="text-center pt-2">
            <Link
              href="/"
              className="text-xs text-slate-500 hover:text-brand-primary"
            >
              ← মূল ওয়েবসাইটে ফিরে যান
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}