"use client";

import { useEffect, useState } from "react";
import { Bell, BellRing, Loader2 } from "lucide-react";

function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding)
    .replace(/-/g, "+")
    .replace(/_/g, "/");
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; i++) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export default function PushSubscribeButton() {
  const [supported, setSupported] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;

  useEffect(() => {
    if (
      !publicKey ||
      typeof window === "undefined" ||
      !("Notification" in window) ||
      !("serviceWorker" in navigator) ||
      !("PushManager" in window)
    ) {
      return;
    }

    setSupported(true);

    navigator.serviceWorker.ready
      .then((reg) => reg.pushManager.getSubscription())
      .then((sub) => {
        if (sub) setSubscribed(true);
      })
      .catch(() => {});
  }, [publicKey]);

  if (!supported || subscribed) return null;

  const handleSubscribe = async () => {
    if (!publicKey) return;
    setLoading(true);
    try {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        alert("ব্রেকিং নিউজ অ্যালার্ট পেতে ব্রাউজারে Notification Allow করুন।");
        return;
      }

      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(
          publicKey
        ) as unknown as BufferSource,
      });

      const res = await fetch("/api/push/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(subscription.toJSON()),
      });

      if (res.ok) {
        setSubscribed(true);
        alert("ধন্যবাদ! এখন থেকে ব্রেকিং নিউজ সবার আগে আপনার মোবাইলে পৌঁছাবে।");
      }
    } catch {
      alert("নোটিফিকেশন চালু করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleSubscribe}
      disabled={loading}
      title="ব্রেকিং নিউজ অ্যালার্ট চালু করুন"
      className="fixed bottom-12 left-3 z-40 inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-brand-red text-white text-xs font-bold shadow-lg border-2 border-white hover:bg-red-700 transition-all cursor-pointer print:hidden"
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <BellRing className="w-4 h-4" />
      )}
      <span className="hidden sm:inline">ব্রেকিং অ্যালার্ট</span>
      <Bell className="w-3.5 h-3.5 sm:hidden hidden" />
    </button>
  );
}