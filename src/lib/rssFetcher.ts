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

export interface AiRewriteResult {
  data?: {
    title: string;
    excerpt: string;
    content: string;
  };
  error?: string;
}

export const RSS_FEEDS: RssFeedSource[] = [
  {
    id: "bd-top",
    label: "বাংলাদেশ (সর্বশেষ)",
    categorySlug: "national",
    url: "[https://news.google.com/rss?hl=bn&gl=BD&ceid=BD:bn](https://news.google.com/rss?hl=bn&gl=BD&ceid=BD:bn)",
  },
  {
    id: "politics",
    label: "জাতীয় ও রাজনীতি",
    categorySlug: "politics",
    url: "[https://news.google.com/rss/search?q=%E0%A6%B0%E0%A6%BE%E0%A6%9C%E0%A6%A8%E0%A7%80%E0%A6%A4%E0%A6%BF+%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6&hl=bn&gl=BD&ceid=BD:bn](https://news.google.com/rss/search?q=%E0%A6%B0%E0%A6%BE%E0%A6%9C%E0%A6%A8%E0%A7%80%E0%A6%A4%E0%A6%BF+%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6&hl=bn&gl=BD&ceid=BD:bn)",
  },
  {
    id: "economy",
    label: "অর্থনীতি ও বাজার",
    categorySlug: "economy",
    url: "[https://news.google.com/rss/search?q=%E0%A6%85%E0%A6%B0%E0%A7%8D%E0%A6%A5%E0%A6%A8%E0%A7%80%E0%A6%A4%E0%A6%BF+%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6&hl=bn&gl=BD&ceid=BD:bn](https://news.google.com/rss/search?q=%E0%A6%85%E0%A6%B0%E0%A7%8D%E0%A6%A5%E0%A6%A8%E0%A7%80%E0%A6%A4%E0%A6%BF+%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6&hl=bn&gl=BD&ceid=BD:bn)",
  },
  {
    id: "sports",
    label: "খেলাধুলা ও ক্রিকেট",
    categorySlug: "sports",
    url: "[https://news.google.com/rss/search?q=%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6+%E0%A6%95%E0%A7%8D%E0%A6%B0%E0%A6%BF%E0%A6%95%E0%A7%87%E0%A6%9F+%E0%A6%96%E0%A7%87%E0%A6%B2%E0%A6%BE&hl=bn&gl=BD&ceid=BD:bn](https://news.google.com/rss/search?q=%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6+%E0%A6%95%E0%A7%8D%E0%A6%B0%E0%A6%BF%E0%A6%95%E0%A7%87%E0%A6%9F+%E0%A6%96%E0%A7%87%E0%A6%B2%E0%A6%BE&hl=bn&gl=BD&ceid=BD:bn)",
  },
  {
    id: "international",
    label: "আন্তর্জাতিক",
    categorySlug: "international",
    url: "[https://news.google.com/rss/search?q=%E0%A6%86%E0%A6%A8%E0%A7%8D%E0%A6%A4%E0%A6%B0%E0%A7%8D%E0%A6%9C%E0%A6%BE%E0%A6%A4%E0%A6%BF%E0%A6%95+%E0%A6%B8%E0%A6%82%E0%A6%AC%E0%A6%BE%E0%A6%A6&hl=bn&gl=BD&ceid=BD:bn](https://news.google.com/rss/search?q=%E0%A6%86%E0%A6%A8%E0%A7%8D%E0%A6%A4%E0%A6%B0%E0%A7%8D%E0%A6%9C%E0%A6%BE%E0%A6%A4%E0%A6%BF%E0%A6%95+%E0%A6%B8%E0%A6%82%E0%A6%AC%E0%A6%BE%E0%A6%A6&hl=bn&gl=BD&ceid=BD:bn)",
  },
  {
    id: "entertainment",
    label: "বিনোদন",
    categorySlug: "entertainment",
    url: "[https://news.google.com/rss/search?q=%E0%A6%AC%E0%A6%BF%E0%A6%A8%E0%A7%8B%E0%A6%A6%E0%A6%A8+%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6&hl=bn&gl=BD&ceid=BD:bn](https://news.google.com/rss/search?q=%E0%A6%AC%E0%A6%BF%E0%A6%A8%E0%A7%8B%E0%A6%A6%E0%A6%A8+%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6&hl=bn&gl=BD&ceid=BD:bn)",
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
    throw new Error("RSS ফিড লোড করা যায়নি।");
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

function cleanJsonString(raw: string): string {
  return raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

export async function rewriteNewsWithAI(input: {
  title: string;
  summary: string;
  category: string;
}): Promise<AiRewriteResult> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return { error: "সার্ভারে GEMINI_API_KEY পাওয়া যায়নি।" };
  }

  const prompt = `তুমি বাংলাদেশের 'প্রতিদিনের চিত্র' নিউজ পোর্টালের একজন সিনিয়র সাব-এডিটর। নিচের সংবাদের সূত্র থেকে সম্পূর্ণ মৌলিক, নিরপেক্ষ ও প্রমিত বাংলায় একটি সংবাদ ড্রাফট তৈরি করো। কোনো কপি-পেস্ট করবে না এবং কোনো কাল্পনিক তথ্য বানাবে না।

ক্যাটাগরি: ${input.category}
মূল শিরোনাম: ${input.title}
সংক্ষিপ্ত তথ্য: ${input.summary}`;

  // প্রথমে দ্রুততম মডেল চেষ্টা করবে, না পারলে ফলব্যাক মডেল ব্যবহার করবে
  const models = [
    "gemini-2.5-flash",
    "gemini-2.5-flash-lite",
    "gemini-2.0-flash",
  ];

  let lastError = "Gemini API রেসপন্স দেয়নি।";

  for (const model of models) {
    try {
      const generationConfig: Record<string, unknown> = {
        responseMimeType: "application/json",
        temperature: 0.4,
        responseSchema: {
          type: "OBJECT",
          properties: {
            title: { type: "STRING" },
            excerpt: { type: "STRING" },
            paragraphs: {
              type: "ARRAY",
              items: { type: "STRING" },
            },
          },
          required: ["title", "excerpt", "paragraphs"],
        },
      };

      // 2.5-flash-এ thinking বন্ধ রাখলে ১-২ সেকেন্ডেই উত্তর আসে (Vercel টাইমআউট এড়াতে)
      if (model === "gemini-2.5-flash") {
        generationConfig.thinkingConfig = { thinkingBudget: 0 };
      }

      const res = await fetch(
        `[https://generativelanguage.googleapis.com/v1beta/models/$](https://generativelanguage.googleapis.com/v1beta/models/$){model}:generateContent?key=${encodeURIComponent(
          apiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig,
          }),
          cache: "no-store",
        }
      );

      if (!res.ok) {
        const errJson = await res.json().catch(() => null);
        const msg = errJson?.error?.message || `HTTP ${res.status}`;
        lastError = `${model}: ${msg}`;
        console.error("Gemini API Error:", lastError);
        // API Key ভুল হলে অন্য মডেল চেষ্টা করে লাভ নেই
        if (res.status === 400 && msg.toLowerCase().includes("api key")) {
          return { error: `API Key সঠিক নয় (${msg})` };
        }
        continue;
      }

      const data = await res.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        lastError = `${model}: খালি উত্তর এসেছে`;
        continue;
      }

      const parsed = JSON.parse(cleanJsonString(rawText));
      const paragraphs: string[] = Array.isArray(parsed?.paragraphs)
        ? parsed.paragraphs.map((p: unknown) => String(p).trim()).filter(Boolean)
        : [];

      if (parsed?.title && parsed?.excerpt && paragraphs.length > 0) {
        return {
          data: {
            title: String(parsed.title).trim(),
            excerpt: String(parsed.excerpt).trim(),
            content: paragraphs.join("\n\n"),
          },
        };
      }

      lastError = `${model}: JSON ফরম্যাট অসম্পূর্ণ`;
    } catch (err) {
      lastError =
        err instanceof Error ? `${model}: ${err.message}` : `${model}: অজানা এরর`;
      console.error("Gemini Rewrite Exception:", lastError);
    }
  }

  return { error: lastError };
}