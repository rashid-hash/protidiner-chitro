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
      "https://www.prothomalo.com/feed/",
      "https://feeds.bbci.co.uk/bengali/rss.xml",
      "https://news.google.com/rss/search?q=%E0%A6%B0%E0%A6%BE%E0%A6%9C%E0%A6%A8%E0%A7%80%E0%A6%A4%E0%A6%BF+%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6&hl=bn&gl=BD&ceid=BD:bn",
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
        const contentEncoded = extractTag(block, "content:encoded");
        const desc = extractTag(block, "description");
        const summary =
          contentEncoded.length > desc.length ? contentEncoded : desc || cleanTitle;

        return {
          title: cleanTitle,
          link: extractTag(block, "link"),
          summary,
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
        const contentText = extractTag(block, "content");
        const summaryText = extractTag(block, "summary");
        const summary =
          contentText.length > summaryText.length
            ? contentText
            : summaryText || title;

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

// মূল নিউজ লিংক থেকে পূর্ণাঙ্গ সংবাদের টেক্সট সংগ্রহ করে
export async function fetchFullArticleText(url: string): Promise<string> {
  if (!url || !url.startsWith("http")) return "";

  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "bn-BD,bn;q=0.9,en;q=0.8",
      },
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) return "";

    // Google News রিডাইরেক্ট পেজে আটকে থাকলে স্কিপ করবে
    if (
      res.url.includes("news.google.com") ||
      res.url.includes("consent.google.com")
    ) {
      return "";
    }

    const html = await res.text();
    const cleaned = html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<header[\s\S]*?<\/header>/gi, " ")
      .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
      .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
      .replace(/<aside[\s\S]*?<\/aside>/gi, " ");

    const articleMatch =
      cleaned.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i) ||
      cleaned.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);

    const scope = articleMatch ? articleMatch[1] : cleaned;
    const pMatches = scope.match(/<p\b[^>]*>[\s\S]*?<\/p>/gi) || [];

    const paragraphs = pMatches
      .map((p) => decodeAndStripHtml(p))
      .filter(
        (text) =>
          text.length >= 45 &&
          !text.toLowerCase().includes("cookie") &&
          !text.toLowerCase().includes("javascript") &&
          !text.toLowerCase().includes("all rights reserved")
      );

    // ডুপ্লিকেট প্যারাগ্রাফ বাদ দিয়ে সর্বোচ্চ ৪৫০০ ক্যারেক্টার নেবে
    const unique = Array.from(new Set(paragraphs));
    const joined = unique.join("\n\n").slice(0, 4500).trim();
    return joined.length >= 120 ? joined : "";
  } catch {
    return "";
  }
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
            temperature: 0.65,
            maxOutputTokens: 2500,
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
  fullText?: string;
  category: string;
}): Promise<AiRewriteResult> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return { error: "সার্ভারে GEMINI_API_KEY পাওয়া যায়নি।" };
  }

  const hasFullText = Boolean(input.fullText && input.fullText.length >= 120);
  const sourceBody = hasFullText ? input.fullText : input.summary;

  const prompt = `তুমি বাংলাদেশের জনপ্রিয় অনলাইন নিউজ পোর্টাল 'প্রতিদিনের চিত্র'-এর একজন অভিজ্ঞ সিনিয়র নিউজ এডিটর। নিচের সূত্রের তথ্য অবলম্বনে সম্পূর্ণ মৌলিক, বিস্তারিত ও প্রমিত সাংবাদিক বাংলায় একটি পূর্ণাঙ্গ সংবাদ প্রতিবেদন তৈরি করো।

কঠোর নির্দেশনা:
১. নতুন শিরোনাম (title): মূল শিরোনাম কোনোভাবেই হুবহু রাখা যাবে না। সম্পূর্ণ ভিন্ন শব্দচয়ন ও নতুন অ্যাঙ্গেলে আকর্ষণীয়, স্পষ্ট ও SEO-বান্ধব বাংলা শিরোনাম তৈরি করো।
২. সারসংক্ষেপ (excerpt): ২টি পূর্ণাঙ্গ বাক্যে মূল সংবাদের আকর্ষণীয় সারাংশ লেখো।
৩. বিস্তারিত সংবাদ (paragraphs): ${
    hasFullText
      ? "অন্তত ৫ থেকে ৭টি সমৃদ্ধ ও বিস্তারিত প্যারাগ্রাফে (প্রায় ৩৫০ থেকে ৫০০ শব্দ) পূর্ণাঙ্গ প্রতিবেদন লেখো। প্রথম প্যারাগ্রাফে ঘটনার মূল সারাংশ (কে, কী, কোথায়, কখন), মাঝের প্যারাগ্রাফগুলোতে বিস্তারিত বিবরণ, তথ্য-উপাত্ত ও বক্তব্য এবং শেষ প্যারাগ্রাফে ঘটনার প্রেক্ষাপট ও প্রভাব তুলে ধরো।"
      : "অন্তত ৪ থেকে ৫টি সুগঠিত প্যারাগ্রাফে (প্রায় ২৫০ থেকে ৩৫০ শব্দ) সংবাদটি স্পষ্টভাবে সাজিয়ে লেখো। মূল ঘটনার পাশাপাশি প্রাসঙ্গিক পটভূমি ও পাঠকের বোঝার জন্য গুরুত্বপূর্ণ দিকগুলো সহজ ভাষায় ব্যাখ্যা করো।"
  }
৪. মৌলিকতা ও সততা: মূল সূত্রের কোনো বাক্য হুবহু কপি করা যাবে না; সব বাক্য নিজের ভাষায় নতুন করে সাজাও। তবে মূল তথ্যে নেই এমন কোনো মনগড়া তারিখ, কাল্পনিক নাম বা ভুয়া উদ্ধৃতি তৈরি করবে না।

ক্যাটাগরি: ${input.category}
মূল শিরোনাম (এটি হুবহু রাখবে না): ${input.title}
সংগৃহীত তথ্য:
${sourceBody}`;

  const preferred = process.env.GEMINI_MODEL?.trim();
  const candidates = Array.from(
    new Set(
      [preferred, "gemini-3.5-flash-lite", "gemini-3.8-flash"].filter(Boolean)
    )
  ) as string[];

  const errors: string[] = [];

  for (const model of candidates) {
    const timeoutMs = model.includes("lite") ? 25000 : 30000;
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
    const retry = await callGeminiModel(discovered, apiKey, prompt, 28000);
    if (retry.data) return retry;
    if (retry.error) errors.push(retry.error);
  }

  return { error: errors.join(" | ") || "Gemini API রেসপন্স দেয়নি।" };
}