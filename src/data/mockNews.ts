import { NavCategory, NewsArticle } from "@/types/news";

export const NAV_CATEGORIES: NavCategory[] = [
  { name: "জাতীয়", slug: "national" },
  { name: "রাজনীতি", slug: "politics" },
  { name: "রাজধানী", slug: "capital" },
  { name: "আন্তর্জাতিক", slug: "international" },
  { name: "অর্থনীতি", slug: "economy" },
  { name: "সারাদেশ", slug: "country", hasDropdown: true },
  { name: "মতামত ও বিশ্লেষণ", slug: "opinion" },
  { name: "খেলাধুলা", slug: "sports" },
  { name: "বিনোদন", slug: "entertainment" },
  { name: "আইন", slug: "law" },
  { name: "মাল্টিমিডিয়া", slug: "multimedia" },
];

export const DIVISIONS = [
  "ঢাকা", "চট্টগ্রাম", "রাজশাহী", "খুলনা",
  "বরিশাল", "সিলেট", "রংপুর", "ময়মনসিংহ",
];

export const TRENDING_TOPICS = [
  "জাতীয় বাজেট",
  "নির্বাচন কমিশন",
  "বাংলাদেশ ক্রিকেট",
  "মেট্রোরেল আপডেট",
  "বাজারদর",
  "স্মার্ট কৃষি",
  "প্রযুক্তি ও এআই",
  "আবহাওয়ার খবর",
  "শিক্ষাঙ্গন",
  "প্রবাস বার্তা",
];

export const BREAKING_NEWS = [
  "প্রথম ধাপে দেশের বিভিন্ন জেলায় উন্নয়ন প্রকল্পের নতুন সময়সূচি ঘোষণা",
  "রাজধানীর যানজট নিরসনে চালু হচ্ছে আধুনিক স্মার্ট ট্রাফিক সিগন্যাল ও এক্সপ্রেস লেন",
  "বাংলাদেশ ক্রিকেট দলের আসন্ন সিরিজের চূড়ান্ত স্কোয়াড প্রকাশ",
  "শীতকালীন সবজির সরবরাহ বাড়ায় কাঁচাবাজারে কমতে শুরু করেছে নিত্যপণ্যের দাম",
  "কুড়িগ্রামসহ উত্তরাঞ্চলে আধুনিক কৃষি যান্ত্রিকীকরণে বিশেষ ভর্তুকি ঘোষণা",
];

export const LEAD_NEWS: NewsArticle = {
  id: "lead-1",
  title: "ডিজিটাল অবকাঠামো ও স্থানীয় সরকার উন্নয়নে নতুন মহাপরিকল্পনা: প্রথম ধাপে ১ হাজার ৫০ ইউনিয়নে বিশেষ প্রকল্প",
  slug: "local-govt-development-masterplan",
  excerpt:
    "প্রান্তিক পর্যায়ে নাগরিক সেবা দ্রুততর করতে এবং যোগাযোগ ব্যবস্থার আধুনিকায়নে দেশব্যাপী সমন্বিত উন্নয়ন কর্মসূচি হাতে নেওয়া হয়েছে। চলতি মাসেই শুরু হচ্ছে মাঠ পর্যায়ের কাজ।",
  category: "জাতীয়",
  categorySlug: "national",
  image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80",
  publishedAt: "১৫ মিনিট আগে",
  type: "TEXT",
  isLead: true,
};

export const SIDE_NEWS: NewsArticle[] = [
  {
    id: "side-1",
    title: "অনবদ্য পারফরম্যান্সে ঘরের মাঠে সিরিজ জয় নিশ্চিত করল বাংলাদেশ",
    slug: "bd-cricket-series-win",
    excerpt: "বোলারদের দুর্দান্ত নৈপুণ্যে সহজ জয়।",
    category: "খেলাধুলা",
    categorySlug: "sports",
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=400&q=80",
    publishedAt: "৩০ মিনিট আগে",
    type: "TEXT",
  },
  {
    id: "side-2",
    title: "আন্তর্জাতিক চলচ্চিত্র উৎসবে প্রশংসিত হলো দেশের নতুন সিনেমা",
    slug: "international-film-festival-bd",
    excerpt: "দর্শক ও সমালোচকদের মন জয় করেছে গল্প।",
    category: "বিনোদন",
    categorySlug: "entertainment",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=400&q=80",
    publishedAt: "১ ঘণ্টা আগে",
    type: "TEXT",
  },
  {
    id: "side-3",
    title: "রাজধানীর যানজট নিরসনে চালু হচ্ছে আধুনিক এআই ট্রাফিক ব্যবস্থা",
    slug: "dhaka-modern-traffic-system",
    excerpt: "প্রাথমিকভাবে প্রধান ২০টি মোড়ে বসছে স্মার্ট সেন্সর।",
    category: "রাজধানী",
    categorySlug: "capital",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=400&q=80",
    publishedAt: "২ ঘণ্টা আগে",
    type: "TEXT",
  },
  {
    id: "side-4",
    title: "কৃষি যান্ত্রিকীকরণে সরকারি সহায়তায় লাভবান হচ্ছেন প্রান্তিক কৃষকরা",
    slug: "modern-agriculture-support",
    excerpt: "কম খরচে ফসল কাটা ও মাড়াইয়ে আসছে নতুন গতি।",
    category: "সারাদেশ",
    categorySlug: "country",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80",
    publishedAt: "৩ ঘণ্টা আগে",
    type: "TEXT",
  },
  {
    id: "side-5",
    title: "বিশ্ববিদ্যালয়গুলোতে গবেষণায় বিশেষ বরাদ্দ ও আন্তর্জাতিক স্কলারশিপ ঘোষণা",
    slug: "university-research-grant",
    excerpt: "বিজ্ঞান ও প্রযুক্তি খাতে তরুণ গবেষকদের অগ্রাধিকার।",
    category: "জাতীয়",
    categorySlug: "national",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80",
    publishedAt: "৪ ঘণ্টা আগে",
    type: "TEXT",
  },
];

export const MULTIMEDIA_CORNER_NEWS: NewsArticle[] = [
  {
    id: "mm-1",
    title: "রাজধানীর যানজট নিরসনে চালু হচ্ছে আধুনিক ট্রাফিক সিগন্যাল ও এক্সপ্রেস লেন (ভিডিও প্রতিবেদন)",
    slug: "video-modern-traffic-report",
    excerpt: "সরেজমিন ভিডিও প্রতিবেদন।",
    category: "মাল্টিমিডিয়া",
    categorySlug: "multimedia",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=600&q=80",
    publishedAt: "৪৫ মিনিট আগে",
    type: "VIDEO",
    videoDuration: "০৩:৪৫",
  },
  {
    id: "mm-2",
    title: "বুড়িগঙ্গা ও তুরাগ নদী দখলমুক্ত করতে বিশেষ উচ্ছেদ অভিযান ও নাব্যতা ফেরানোর উদ্যোগ",
    slug: "river-recovery-drive",
    excerpt: "",
    category: "মাল্টিমিডিয়া",
    categorySlug: "multimedia",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    publishedAt: "২ ঘণ্টা আগে",
    type: "VIDEO",
    videoDuration: "০২:২০",
  },
  {
    id: "mm-3",
    title: "ডিজিটাল উদ্যোক্তাদের সাফল্য: মফস্বল থেকেই বিশ্ববাজারে বাংলাদেশের তরুণরা",
    slug: "young-entrepreneurs-global-market",
    excerpt: "",
    category: "মাল্টিমিডিয়া",
    categorySlug: "multimedia",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
    publishedAt: "৩ ঘণ্টা আগে",
    type: "VIDEO",
    videoDuration: "০৫:১০",
  },
  {
    id: "mm-4",
    title: "কুয়াশাচ্ছন্ন সকালে উত্তরাঞ্চলের গ্রামীণ জনপদের চিরচেনা রূপ ও শীতের প্রস্তুতি",
    slug: "winter-morning-north-bengal",
    excerpt: "",
    category: "মাল্টিমিডিয়া",
    categorySlug: "multimedia",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=600&q=80",
    publishedAt: "৫ ঘণ্টা আগে",
    type: "PHOTO",
  },
];

export const CATEGORY_SHOWCASE_NEWS: NewsArticle[] = [
  {
    id: "cat-1",
    title: "রপ্তানি আয়ে নতুন মাইলফলক: তৈরি পোশাকের পাশাপাশি বাড়ছে আইটি ও কৃষি প্রক্রিয়াজাত পণ্যের চাহিদা",
    slug: "export-earnings-milestone",
    excerpt: "চলতি অর্থবছরের প্রথম প্রান্তিকে বৈদেশিক মুদ্রা আয়ে ইতিবাচক ধারা অব্যাহত রয়েছে।",
    category: "অর্থনীতি",
    categorySlug: "economy",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80",
    publishedAt: "১ ঘণ্টা আগে",
    type: "TEXT",
  },
  {
    id: "cat-2",
    title: "বিশ্ববাজারে জ্বালানি তেলের দামে স্থিতিশীলতা, এশিয়ার শেয়ারবাজারে ঊর্ধ্বমুখী প্রবণতা",
    slug: "global-oil-price-asia-market",
    excerpt: "আন্তর্জাতিক অর্থনৈতিক সূচকগুলোতে স্বস্তির আভাস দেখছেন বিশ্লেষকরা।",
    category: "আন্তর্জাতিক",
    categorySlug: "international",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=600&q=80",
    publishedAt: "২ ঘণ্টা আগে",
    type: "TEXT",
  },
  {
    id: "cat-3",
    title: "তথ্যপ্রযুক্তি খাতে নতুন স্টার্টআপ ফান্ড: তরুণ ডেভেলপারদের জন্য বিশেষ অনুদান",
    slug: "tech-startup-fund-developers",
    excerpt: "কৃত্রিম বুদ্ধিমত্তা ও সাইবার নিরাপত্তায় কাজ করা টিমগুলো অগ্রাধিকার পাবে।",
    category: "অর্থনীতি",
    categorySlug: "economy",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    publishedAt: "৩ ঘণ্টা আগে",
    type: "TEXT",
  },
  {
    id: "cat-4",
    title: "দুর্যোগ মোকাবিলায় উপকূলীয় অঞ্চলে নির্মিত হচ্ছে পরিবেশবান্ধব বহুমুখী আশ্রয়কেন্দ্র",
    slug: "coastal-eco-shelters",
    excerpt: "সৌরবিদ্যুৎ ও বিশুদ্ধ পানির সুব্যবস্থাসহ আধুনিক সুযোগ-সুবিধা থাকবে প্রতিটি কেন্দ্রে।",
    category: "সারাদেশ",
    categorySlug: "country",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    publishedAt: "৪ ঘণ্টা আগে",
    type: "TEXT",
  },
];

  // --- Phase 3 Helper Functions (ফাইলের একদম নিচে যোগ করুন) ---

export function getAllNews(): NewsArticle[] {
  return [
    LEAD_NEWS,
    ...SIDE_NEWS,
    ...MULTIMEDIA_CORNER_NEWS,
    ...CATEGORY_SHOWCASE_NEWS,
  ].map((item) => ({
    ...item,
    reporter: item.reporter || "নিজস্ব প্রতিবেদক, প্রতিদিনের চিত্র",
    division:
      item.division ||
      (item.categorySlug === "country" ? "রংপুর" : "ঢাকা"),
    videoUrl:
      item.type === "VIDEO"
        ? item.videoUrl || "https://www.youtube.com/embed/dQw4w9WgXcQ"
        : undefined,
    content: item.content || [
      item.excerpt ||
        "দেশের সমসাময়িক প্রেক্ষাপটে এই ঘটনাটি জনমনে ব্যাপক আগ্রহের সৃষ্টি করেছে। সংশ্লিষ্ট দপ্তর ও বিশেষজ্ঞরা বিষয়টিকে অত্যন্ত ইতিবাচক ও সময়োপযোগী হিসেবে দেখছেন।",
      "সংশ্লিষ্ট কর্মকর্তারা জানিয়েছেন, প্রথম ধাপের কাজ সফলভাবে শেষ হলে পর্যায়ক্রমে দেশের সব জেলা ও উপজেলায় এই কার্যক্রমের পরিধি বাড়ানো হবে। এর ফলে সাধারণ মানুষের দীর্ঘদিনের ভোগান্তি কমবে এবং সেবার মান আন্তর্জাতিক পর্যায়ে উন্নীত হবে।",
      "মাঠ পর্যায়ের প্রতিনিধিদের সঙ্গে কথা বলে জানা গেছে, স্থানীয় জনগণ এই উদ্যোগকে স্বাগত জানিয়েছেন। তবে প্রকল্পের স্বচ্ছতা ও নির্ধারিত সময়ের মধ্যে বাস্তবায়ন নিশ্চিত করতে নিয়মিত মনিটরিংয়ের ওপর জোর দিয়েছেন বিশ্লেষকরা।",
      "আগামী সপ্তাহেই এই বিষয়ে বিস্তারিত কর্মপরিকল্পনা ও সময়সূচি আনুষ্ঠানিকভাবে প্রকাশ করা হবে বলে ‘প্রতিদিনের চিত্র’-কে নিশ্চিত করেছে সংশ্লিষ্ট সূত্র।",
    ],
  }));
}

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return getAllNews().find((item) => item.slug === slug);
}

export function getNewsByCategory(
  categorySlug: string,
  division?: string
): NewsArticle[] {
  const all = getAllNews();
  if (categorySlug === "trending" || categorySlug === "all") return all;

  const filtered = all.filter((item) => {
    const matchCat = item.categorySlug === categorySlug;
    if (division) {
      return item.division === division || item.title.includes(division);
    }
    return matchCat;
  });

  // ডেমো অবস্থায় কোনো ক্যাটাগরি খালি না দেখাতে ফলব্যাক
  return filtered.length > 0 ? filtered : all.slice(0, 6);
}

export function searchNews(query: string): NewsArticle[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return getAllNews().filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.excerpt.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.division && item.division.toLowerCase().includes(q))
  );
}