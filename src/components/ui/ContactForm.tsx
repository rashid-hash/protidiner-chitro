"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("সংবাদ ও মতামত");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
        <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
        <h3 className="font-serif text-lg font-bold text-emerald-900">
          আপনার বার্তা গৃহীত হয়েছে
        </h3>
        <p className="text-sm text-emerald-800">
          ধন্যবাদ {name}! প্রতিদিনের চিত্র টিম শীঘ্রই{" "}
          <span className="font-semibold">{email}</span> ঠিকানায় যোগাযোগ করবে।
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setMessage("");
          }}
          className="mt-3 px-4 py-1.5 text-xs font-bold bg-emerald-700 text-white rounded-md hover:bg-emerald-800 cursor-pointer"
        >
          আরেকটি বার্তা পাঠান
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            আপনার নাম *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="আপনার পূর্ণ নাম"
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            ইমেইল ঠিকানা *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@email.com"
            className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">
          বিষয়
        </label>
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
        >
          <option value="সংবাদ ও মতামত">সংবাদ ও মতামত</option>
          <option value="বিজ্ঞাপন ও স্পনসরশিপ">বিজ্ঞাপন ও স্পনসরশিপ</option>
          <option value="তথ্য সংশোধনী">তথ্য সংশোধনী</option>
          <option value="প্রতিনিধি হতে চাই">জেলা/উপজেলা প্রতিনিধি আবেদন</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">
          আপনার বার্তা *
        </label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="বিস্তারিত এখানে লিখুন..."
          className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-primary text-white text-sm font-bold rounded-lg hover:bg-brand-secondary transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4" />
        বার্তা পাঠান
      </button>
    </form>
  );
}