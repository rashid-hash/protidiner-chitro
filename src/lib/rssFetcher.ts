export interface RssFeedSource {
  id: string;
  label: string;
  categorySlug: string;
  urls: string[];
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
    urls: [
      "https://feeds.bbci.co.uk/bengali/rss.xml",
      "https://www.prothomalo.com/feed/",
      "https://news.google.com/rss?hl=bn&gl=BD&ceid=BD:bn",
    ],
  },
  {
    id: "politics",
    label: "জাতীয় ও রাজনীতি",
    categorySlug: "politics",
    urls: [
      "https://news.google.com/rss/search?q=%E0%A6%B0%E0%A6%BE%E0%A6%9C%E0%A6%A8%E0%A7%80%E0%A6%A4%E0%A6%BF+%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6&hl=bn&gl=BD&ceid=BD:bn",
      "https://www.bing.com/news/search?q=%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6+%E0%A6%B0%E0%A6%BE%E0%A6%9C%E0%A6%A8%E0%A7%80%E0%A6%A4%E0%A6%BF&format=rss",
      "https://feeds.bbci.co.uk/bengali/rss.xml",
    ],
  },
  {
    id: "economy",
    label: "অর্থনীতি ও বাজার",
    categorySlug: "economy",
    urls: [
      "https://news.google.com/rss/search?q=%E0%A6%85%E0%A6%B0%E0%A7%8D%E0%A6%A5%E0%A6%A8%E0%A7%80%E0%A6%A4%E0%A6%BF+%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6&hl=bn&gl=BD&ceid=BD:bn",
      "https://www.bing.com/news/search?q=%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6+%E0%A6%85%E0%A6%B0%E0%A7%8D%E0%A6%A5%E0%A6%A8%E0%A7%80%E0%A6%A4%E0%A6%BF&format=rss",
      "https://www.prothomalo.com/feed/",
    ],
  },
  {
    id: "sports",
    label: "খেলাধুলা ও ক্রিকেট",
    categorySlug: "sports",
    urls: [
      "https://news.google.com/rss/search?q=%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6+%E0%A6%95%E0%A7%8D%E0%A6%B0%E0%A6%BF%E0%A6%95%E0%A7%87%E0%A6%9F+%E0%A6%96%E0%A7%87%E0%A6%B2%E0%A6%BE&hl=bn&gl=BD&ceid=BD:bn",
      "https://www.bing.com/news/search?q=%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6+%E0%A6%95%E0%A7%8D%E0%A6%B0%E0%A6%BF%E0%A6%95%E0%A7%87%E0%A6%9F&format=rss",
      "https://feeds.bbci.co.uk/bengali/rss.xml",
    ],
  },
  {
    id: "international",
    label: "আন্তর্জাতিক",
    categorySlug: "international",
    urls: [
      "https://feeds.bbci.co.uk/bengali/rss.xml",
      "https://news.google.com/rss/search?q=%E0%A6%86%E0%A6%A8%E0%A7%8D%E0%A6%A4%E0%A6%B0%E0%A7%8D%E0%A6%9C%E0%A6%BE%E0%A6%A4%E0%A6%BF%E0%A6%95+%E0%A6%B8%E0%A6%82%E0%A6%AC%E0%A6%BE%E0%A6%A6&hl=bn&gl=BD&ceid=BD:bn",
      "https://www.bing.com/news/search?q=%E0%A6%86%E0%A6%A8%E0%A7%8D%E0%A6%A4%E0%A6%B0%E0%A7%8D%E0%A6%9C%E0%A6%BE%E0%A6%A4%E0%A6%BF%E0%A6%95+%E0%A6%B8%E0%A6%82%E0%A6%AC%E0%A6%BE%E0%A6%A6&format=rss",
    ],
  },
  {
    id: "entertainment",
    label: "বিনোদন",
    categorySlug: "entertainment",
    urls: [
      "https://news.google.com/rss/search?q=%E0%A6%AC%E0%A6%BF%E0%A6%A8%E0%A7%8B%E0%A6%A6%E0%A6%A8+%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6&hl=bn&gl=BD&ceid=BD:bn",
      "https://www.bing.com/news/search?q=%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6+%E0%A6%AC%E0%A6%BF%E0%A6%A8%E0%A7%8B%E0%A6%A6%E0%A6%A8&format=rss",
      "https://www.prothomalo.com/feed/",
    ],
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

function extractAtomLink(block: string): string {
  const match = block.match(/<link[^>]*href=["']([^"']+)["'][^>]*\/?>/i);
  return match ? match[1].trim() : extractTag(block, "link");
}

function detectSourceName(url: string, extractedSource: string): string {
  if (extractedSource) return extractedSource;
  if (url.includes("bbci.co.uk")) return "বিবিসি বাংলা";
  if (url.includes("prothomalo.com")) return "প্রথম আলো";
  if (url.includes("bing.com")) return "বিং নিউজ";
  return "সংবাদ সূত্র";
}

function parseFeedXml(xml: string, feedUrl: string): RssItem[] {
  const itemMatches = xml.match(/<item\b[^>]*>[\s\S]*?<\/item>/gi) || [];
  if (itemMatches.length > 0) {
    return itemMatches
      .slice(0, 12)
      .map((block) => {
        const rawTitle = extractTag(block, "title");
        const rawSource = extractTag(block, "source");
        const cleanTitle =
          rawTitle.replace(/\s*-\s*[^-]+$/, "").trim() || rawTitle;

        return {
          title: cleanTitle,
          link: extractTag(block, "link"),
          summary: extractTag(block, "description") || cleanTitle,
          source: detectSourceName(feedUrl, rawSource),
          pubDate: extractTag(block, "pubDate"),
        };
      })
      .filter((item) => Boolean(item.title));
  }

  const entryMatches = xml.match(/<entry\b[^>]*>[\s\S]*?<\/entry>/gi) || [];
  if (entryMatches.length > 0) {
    return entryMatches
      .slice(0, 12)
      .map((block) => {
        const title = extractTag(block, "title");
        const summary =
          extractTag(block, "summary") ||
          extractTag(block, "content") ||
          title;

        return {
          title,
          link: extractAtomLink(block),
          summary,
          source: detectSourceName(feedUrl, extractTag(block, "name")),
          pubDate:
            extractTag(block, "updated") || extractTag(block, "published"),
        };
      })
      .filter((item) => Boolean(item.title));
  }

  return [];
}

export async function fetchRssFeed(
  feedUrls: string | string[]
): Promise<RssItem[]> {
  const urls = Array.isArray(feedUrls) ? feedUrls : [feedUrls];
  let lastError = "কোনো ফিড পাওয়া যায়নি";

  for (const url of urls) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          Accept:
            "application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
          "Accept-Language": "bn-BD,bn;q=0.9,en;q=0.8",
        },
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      });

      if (!res.ok) {
        lastError = `HTTP ${res.status}`;
        continue;
      }

      const xml = await res.text();
      const items = parseFeedXml(xml, url);
      if (items.length > 0) {
        return items;
      }

      lastError = "ফিডে কোনো সংবাদ আইটেম পাওয়া যায়নি";
    } catch (err) {
      lastError = err instanceof Error ? err.message : "নেটওয়ার্ক টাইমআউট";
    }
  }

  throw new Error(`RSS ফিড লোড করা যায়নি (${lastError})`);
}

function cleanJsonString(raw: string): string {
  return raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

async function callGeminiModel(
  model: string,
  apiKey: string,
  prompt: string,
  timeoutMs: number
): Promise<AiRewriteResult> {
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.4,
            maxOutputTokens: 1024,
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
          },
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(timeoutMs),
      }
    );

    if (!res.ok) {
      const errJson = await res.json().catch(() => null);
      const msg = errJson?.error?.message || `HTTP ${res.status}`;
      return { error: `${model}: ${msg}` };
    }

    const data = await res.json();
    const parts: Array<{ text?: string; thought?: boolean }> =
      data?.candidates?.[0]?.content?.parts || [];

    // থিংকিং মডেল হলে মূল আউটপুট অংশটি (non-thought) আলাদাভাবে নেবে
    const rawText =
      parts.find((p) => !p.thought && typeof p.text === "string")?.text ||
      parts[parts.length - 1]?.text;

    if (!rawText) {
      return { error: `${model}: খালি উত্তর এসেছে` };
    }

    const parsed = JSON.parse(cleanJsonString(rawText));
    const paragraphs: string[] = Array.isArray(parsed?.paragraphs)
      ? parsed.paragraphs
          .map((p: unknown) => String(p).trim())
          .filter(Boolean)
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

    return { error: `${model}: JSON ফরম্যাট অসম্পূর্ণ` };
  } catch (err) {
    return {
      error:
        err instanceof Error
          ? `${model}: ${err.message}`
          : `${model}: অজানা এরর`,
    };
  }
}

async function discoverAvailableFlashModel(
  apiKey: string
): Promise<string | null> {
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(
        apiKey
      )}`,
      { cache: "no-store", signal: AbortSignal.timeout(6000) }
    );
    if (!res.ok) return null;

    const data = await res.json();
    const list: Array<{
      name?: string;
      supportedGenerationMethods?: string[];
    }> = Array.isArray(data?.models) ? data.models : [];

    const validModels = list.filter((m) => {
      const name = (m.name || "").toLowerCase();
      return (
        name.includes("flash") &&
        !name.includes("image") &&
        !name.includes("audio") &&
        !name.includes("tts") &&
        !name.includes("live") &&
        !name.includes("2.0") &&
        !name.includes("2.5") &&
        Array.isArray(m.supportedGenerationMethods) &&
        m.supportedGenerationMethods.includes("generateContent")
      );
    });

    // দ্রুত রেসপন্সের জন্য আগে flash-lite মডেলকে প্রাধান্য দেবে
    const match =
      validModels.find((m) => (m.name || "").toLowerCase().includes("lite")) ||
      validModels[0];

    return match?.name ? match.name.replace(/^models\//, "") : null;
  } catch {
    return null;
  }
}

export async function rewriteNewsWithAI(input: {
  title: string;
  summary: string;
  category: string;
}): Promise<AiRewriteResult> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return { error: "সার্ভারে GEMINI_API_KEY পাওয়া যায়নি।" };
  }

  const prompt = `তুমি বাংলাদেশের 'প্রতিদিনের চিত্র' নিউজ পোর্টালের একজন সাব-এডিটর। নিচের সূত্র থেকে মৌলিক, নিরপেক্ষ ও প্রমিত বাংলায় একটি সংক্ষিপ্ত সংবাদ ড্রাফট লেখো (কপি-পেস্ট বা কাল্পনিক তথ্য ছাড়া)। ৩টি ছোট প্যারাগ্রাফে সাজাও।

ক্যাটাগরি: ${input.category}
শিরোনাম: ${input.title}
তথ্য: ${input.summary}`;

  const preferred = process.env.GEMINI_MODEL?.trim();
  const candidates = Array.from(
    new Set(
      [preferred, "gemini-3.5-flash-lite", "gemini-3.8-flash"].filter(Boolean)
    )
  ) as string[];

  const errors: string[] = [];

  for (const model of candidates) {
    const timeoutMs = model.includes("lite") ? 20000 : 28000;
    const result = await callGeminiModel(model, apiKey, prompt, timeoutMs);
    if (result.data) return result;
    if (result.error) {
      errors.push(result.error);
      if (result.error.toLowerCase().includes("api key not valid")) {
        return { error: result.error };
      }
    }
  }

  const discovered = await discoverAvailableFlashModel(apiKey);
  if (discovered && !candidates.includes(discovered)) {
    const retry = await callGeminiModel(discovered, apiKey, prompt, 25000);
    if (retry.data) return retry;
    if (retry.error) errors.push(retry.error);
  }

  return { error: errors.join(" | ") || "Gemini API রেসপন্স দেয়নি।" };
}