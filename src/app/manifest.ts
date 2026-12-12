import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "প্রতিদিনের চিত্র | সংবাদ ও সমসাময়িক বাস্তবতা",
    short_name: "প্রতিদিনের চিত্র",
    description:
      "বাংলাদেশের সর্বশেষ জাতীয়, রাজনীতি, অর্থনীতি, খেলাধুলা, বিনোদন ও মাল্টিমিডিয়া সংবাদ।",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f8fafc",
    theme_color: "#0c4a6e",
    lang: "bn",
    categories: ["news", "magazines"],
    icons: [
      {
        src: "/api/pwa-icon?size=192",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/api/pwa-icon?size=512",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}