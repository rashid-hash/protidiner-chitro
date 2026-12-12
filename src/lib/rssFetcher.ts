export interface RssFeedSource {
  id: string;
  label: string;
  categorySlug: string;
  url: string;
}

export interface RssItem {
  title: string;
  link: string;
  summary: string;
  source: string;
  pubDate: string;
}

export const RSS_FEEDS: RssFeedSource[] = [
  {
    id: "bd-top",
    label: "বাংলাদেশ (সর্বশেষ)",
    categorySlug: "national",
    url: "https://news.google.com/rss?hl=bn&gl=BD&ceid=BD:bn",
  },
  {
    id: "politics",
    label: "জাতীয় ও রাজনীতি",
    categorySlug: "politics",
    url: "https://news.google.com/rss/search?q=%E0%A6%B0%E0%A6%BE%E0%A6%9C%E0%A6%A8%E0%A7%80%E0%A6%A4%E0%A6%BF+%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6&hl=bn&gl=BD&ceid=BD:bn",
  },
  {
    id: "economy",
    label: "অর্থনীতি ও বাজার",
    categorySlug: "economy",
    url: "https://news.google.com/rss/search?q=%E0%A6%85%E0%A6%B0%E0%A7%8D%E0%A6%A5%E0%A6%A8%E0%A7%80%E0%A6%A4%E0%A6%BF+%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6&hl=bn&gl=BD&ceid=BD:bn",
  },
  {
    id: "sports",
    label: "খেলাধুলা ও ক্রিকেট",
    categorySlug: "sports",
    url: "https://news.google.com/rss/search?q=%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6+%E0%A6%95%E0%A7%8D%E0%A6%B0%E0%A6%BF%E0%A6%95%E0%A7%87%E0%A6%9F+%E0%A6%96%E0%A7%87%E0%A6%B2%E0%A6%BE&hl=bn&gl=BD&ceid=BD:bn",
  },
  {
    id: "international",
    label: "আন্তর্জাতিক",
    categorySlug: "international",
    url: "https://news.google.com/rss/search?q=%E0%A6%86%E0%A6%A8%E0%A7%8D%E0%A6%A4%E0%A6%B0%E0%A7%8D%E0%A6%9C%E0%A6%BE%E0%A6%A4%E0%A6%BF%E0%A6%95+%E0%A6%B8%E0%A6%82%E0%A6%AC%E0%A6%BE%E0%A6%A6&hl=bn&gl=BD&ceid=BD:bn",
  },
  {
    id: "entertainment",
    label: "বিনোদন",
    categorySlug: "entertainment",
    url: "https://news.google.com/rss/search?q=%E0%A6%AC%E0%A6%BF%E0%A6%A8%E0%A7%8B%E0%A6%A6%E0%A6%A8+%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6&hl=bn&gl=BD&ceid=BD:bn",
  },
];

function decodeAndStripHtml(raw: string): string {
  return raw
    .replace(/^<!\[CDATA\[/, "")
    .replace(/\]\]>$/, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block: string, tag: string): string {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i");
  const match = block.match(regex);
  return match ? decodeAndStripHtml(match[1]) : "";
}

export async function fetchRssFeed(feedUrl: string): Promise<RssItem[]> {
  const res = await fetch(feedUrl, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; ProtidinerChitroBot/1.0)",
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("RSS ফিড লোড করা যায়নি।");
  }

  const xml = await res.text();
  const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/gi) || [];

  return itemMatches.slice(0, 12).map((block) => {
    const rawTitle = extractTag(block, "title");
    const source = extractTag(block, "source") || "সংবাদ সূত্র";
    const cleanTitle = rawTitle.replace(/\s*-\s*[^-]+$/, "").trim() || rawTitle;

    return {
      title: cleanTitle,
      link: extractTag(block, "link"),
      summary: extractTag(block, "description") || cleanTitle,
      source,
      pubDate: extractTag(block, "pubDate"),
    };
  });
}

export async function rewriteNewsWithAI(input: {
  title: string;
  summary: string;
  category: string;
}): Promise<{ title: string; excerpt: string; content: string } | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const prompt = `তুমি বাংলাদেশের 'প্রতিদিনের চিত্র' নিউজ পোর্টালের একজন সিনিয়র সাব-এডিটর। নিচের সংবাদের সূত্র থেকে সম্পূর্ণ মৌলিক, নিরপেক্ষ ও প্রমিত বাংলায় একটি সংবাদ ড্রাফট তৈরি করো। কোনো কপি-পেস্ট করবে না এবং কোনো কাল্পনিক তথ্য বা অসত্য উদ্ধৃতি বানাবে না।

ক্যাটাগরি: ${input.category}
মূল শিরোনাম: ${input.title}
সংক্ষিপ্ত তথ্য: ${input.summary}

শুধু নিচের JSON ফরম্যাটে উত্তর দাও (কোনো বাড়তি টেক্সট বা মার্কডাউন ছাড়া):
{
  "title": "আকর্ষণীয় ও বস্তুনিষ্ঠ বাংলা শিরোনাম",
  "excerpt": "২ লাইনের সংক্ষিপ্ত সারসংক্ষেপ",
  "content": "৩ থেকে ৪টি প্যারাগ্রাফে বিস্তারিত সংবাদ (প্যারাগ্রাফের মাঝে দুইবার newline \\n\\n থাকবে)"
}`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.4,
          },
        }),
      }
    );

    if (!res.ok) {
      const errText = await res.text();
      console.error("Gemini API Error:", res.status, errText);
      return null;
    }

    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return null;

    const parsed = JSON.parse(rawText);
    if (parsed?.title && parsed?.excerpt && parsed?.content) {
      return {
        title: String(parsed.title).trim(),
        excerpt: String(parsed.excerpt).trim(),
        content: String(parsed.content).trim(),
      };
    }
    return null;
  } catch (err) {
    console.error("Gemini Rewrite Exception:", err);
    return null;
  }
}