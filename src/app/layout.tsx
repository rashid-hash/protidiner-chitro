import type { Metadata, Viewport } from "next";
import { Hind_Siliguri, Noto_Serif_Bengali } from "next/font/google";
import PwaManager from "@/components/pwa/PwaManager";
import PushSubscribeButton from "@/components/pwa/PushSubscribeButton";
import "./globals.css";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["600", "700", "800"],
  variable: "--font-noto-serif-bengali",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0c4a6e",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://protidinerchitro.site"),
  title: {
    default: "প্রতিদিনের চিত্র | সংবাদ ও সমসাময়িক বাস্তবতা",
    template: "%s | প্রতিদিনের চিত্র",
  },
  description:
    "প্রতিদিনের চিত্র - বাংলাদেশের সর্বশেষ জাতীয়, রাজনীতি, অর্থনীতি, খেলাধুলা, বিনোদন ও মাল্টিমিডিয়া সংবাদ ও সমসাময়িক বাস্তবতা।",
  keywords: [
    "প্রতিদিনের চিত্র",
    "বাংলা সংবাদ",
    "সর্বশেষ খবর",
    "মাল্টিমিডিয়া নিউজ পোর্টাল",
    "Bangla News",
  ],
  authors: [{ name: "প্রতিদিনের চিত্র" }],
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "প্রতিদিনের চিত্র",
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "bn_BD",
    url: "https://protidinerchitro.site",
    siteName: "প্রতিদিনের চিত্র",
    title: "প্রতিদিনের চিত্র | সংবাদ ও সমসাময়িক বাস্তবতা",
    description: "সর্বশেষ সংবাদ ও সমসাময়িক বাস্তবতা সবার আগে।",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`${hindSiliguri.variable} ${notoSerifBengali.variable}`}
    >
      <body className="font-sans bg-[#f8fafc] text-slate-900 antialiased selection:bg-[#0c4a6e] selection:text-white">
        {children}
        <PwaManager />
        <PushSubscribeButton/>
        <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "প্রতিদিনের চিত্র",
      alternateName: "Protidiner Chitro",
      url: "https://www.protidinerchitro.site/",
    }),
  }}
/>
      </body>
    </html>
  );
}