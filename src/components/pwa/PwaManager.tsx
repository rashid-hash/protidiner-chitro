"use client";

import { useEffect, useState } from "react";
import { Download, Smartphone, X, Share } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function PwaManager() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // ১. Service Worker রেজিস্টার
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    // ২. ইনস্টল স্ট্যাটাস ও iOS চেক
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone ===
        true;
    setIsInstalled(standalone);

    const iosDevice = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    setIsIos(iosDevice);

    // ৩. Android / Chrome ইনস্টল ইভেন্ট ধরা
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      const dismissed = localStorage.getItem("pc_pwa_dismissed");
      if (!dismissed && !standalone) {
        setTimeout(() => setShowBanner(true), 3000);
      }
    };

    const handleInstalled = () => {
      setIsInstalled(true);
      setShowBanner(false);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  // হেডারের "মোবাইল অ্যাপ" বাটনের ইভেন্ট লিসেনার
  useEffect(() => {
    const triggerInstall = async () => {
      if (isInstalled) {
        alert("প্রতিদিনের চিত্র অ্যাপটি ইতিমধ্যেই আপনার ডিভাইসে ইনস্টল করা আছে!");
        return;
      }
      if (deferredPrompt) {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === "accepted") {
          setShowBanner(false);
        }
        setDeferredPrompt(null);
      } else {
        setShowGuideModal(true);
      }
    };

    window.addEventListener("trigger-pwa-install", triggerInstall);
    return () =>
      window.removeEventListener("trigger-pwa-install", triggerInstall);
  }, [deferredPrompt, isInstalled]);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      setShowGuideModal(true);
      return;
    }
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === "accepted") {
      setShowBanner(false);
    }
    setDeferredPrompt(null);
  };

  const dismissBanner = () => {
    setShowBanner(false);
    localStorage.setItem("pc_pwa_dismissed", "1");
  };

  return (
    <>
      {/* ফ্লোটিং ইনস্টল ব্যানার (ব্রেকিং টিকারের ঠিক উপরে) */}
      {showBanner && !isInstalled && (
        <div className="fixed bottom-12 left-3 right-3 sm:left-auto sm:right-4 sm:w-96 z-50 bg-slate-900 text-white rounded-xl shadow-2xl border border-slate-700 p-3.5 flex items-center gap-3 print:hidden">
          <div className="w-11 h-11 rounded-lg bg-brand-primary border border-sky-400/30 flex items-center justify-center font-extrabold text-sm shrink-0">
            <span>P</span>
            <span className="text-red-500">C</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-serif font-bold text-sm leading-tight">
              প্রতিদিনের চিত্র অ্যাপ ইনস্টল করুন
            </p>
            <p className="text-[11px] text-slate-300 mt-0.5">
              সুপার-ফাস্ট লোডিং ও অফলাইনে খবর পড়ার সুবিধা
            </p>
          </div>
          <button
            onClick={handleInstallClick}
            className="px-3 py-1.5 rounded-md bg-brand-red hover:bg-red-700 text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            ইনস্টল
          </button>
          <button
            onClick={dismissBanner}
            aria-label="বন্ধ করুন"
            className="p-1 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* iOS বা ম্যানুয়াল ইনস্টল গাইড মডাল */}
      {showGuideModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-xl max-w-sm w-full p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-3">
              <h3 className="font-serif font-bold text-slate-900 flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-brand-primary" />
                মোবাইল অ্যাপ ইনস্টল গাইড
              </h3>
              <button
                onClick={() => setShowGuideModal(false)}
                className="p-1 rounded hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4 text-slate-600" />
              </button>
            </div>

            {isIos ? (
              <ol className="space-y-2.5 text-sm text-slate-700 list-decimal pl-5">
                <li>
                  Safari ব্রাউজারের নিচে থাকা{" "}
                  <span className="inline-flex items-center gap-1 font-bold text-brand-primary">
                    <Share className="w-3.5 h-3.5" /> Share
                  </span>{" "}
                  আইকনে ট্যাপ করুন।
                </li>
                <li>
                  নিচে স্ক্রল করে <strong>“Add to Home Screen”</strong> সিলেক্ট
                  করে <strong>Add</strong> চাপুন।
                </li>
              </ol>
            ) : (
              <ol className="space-y-2.5 text-sm text-slate-700 list-decimal pl-5">
                <li>
                  আপনার ব্রাউজারের উপরে ডান কোণায় থাকা <strong>(⋮) মেনু</strong>{" "}
                  অথবা অ্যাড্রেস বারের ইনস্টল আইকনে ক্লিক করুন।
                </li>
                <li>
                  <strong>“Install app”</strong> অথবা{" "}
                  <strong>“Add to Home screen”</strong> সিলেক্ট করুন।
                </li>
              </ol>
            )}

            <button
              onClick={() => setShowGuideModal(false)}
              className="mt-5 w-full py-2 rounded-lg bg-brand-primary text-white text-sm font-bold hover:bg-brand-secondary cursor-pointer"
            >
              বুঝেছি
            </button>
          </div>
        </div>
      )}
    </>
  );
}