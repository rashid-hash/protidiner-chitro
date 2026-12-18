import { prisma } from "@/lib/prisma";
import { generatePhotocardBuffer } from "@/lib/photocardGenerator";

const GRAPH_BASE = "https://graph.facebook.com";
const SITE_URL = "https://protidinerchitro.site";

export interface PublishableArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  image: string;
  fbPostId?: string | null;
}

interface GraphResult {
  ok: boolean;
  postId?: string;
  usedPhotocard?: boolean;
  commentOk?: boolean;
  commentError?: string;
  error?: string;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function postToGraph(
  path: string,
  params: Record<string, string>
): Promise<{ ok: boolean; data?: Record<string, unknown>; error?: string }> {
  try {
    const body = new URLSearchParams(params);
    const res = await fetch(`${GRAPH_BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
    });

    const json = (await res.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;

    if (!res.ok) {
      const fbErr = json?.error as { message?: string; code?: number } | undefined;
      return {
        ok: false,
        error: fbErr?.message
          ? `FB Error (${fbErr.code ?? res.status}): ${fbErr.message}`
          : `HTTP ${res.status}`,
      };
    }

    return { ok: true, data: json || {} };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Facebook API নেটওয়ার্ক এরর",
    };
  }
}

async function uploadPhotoBufferToGraph(
  pageId: string,
  accessToken: string,
  caption: string,
  buffer: Buffer
): Promise<{ ok: boolean; data?: Record<string, unknown>; error?: string }> {
  try {
    const form = new FormData();
    form.append(
      "source",
      new Blob([new Uint8Array(buffer)], { type: "image/jpeg" }),
      "photocard.jpg"
    );
    form.append("caption", caption);
    form.append("published", "true");
    form.append("access_token", accessToken);

    const res = await fetch(
      `${GRAPH_BASE}/${encodeURIComponent(pageId)}/photos`,
      {
        method: "POST",
        body: form,
        cache: "no-store",
        signal: AbortSignal.timeout(18000),
      }
    );

    const json = (await res.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;

    if (!res.ok) {
      const fbErr = json?.error as { message?: string; code?: number } | undefined;
      return {
        ok: false,
        error: fbErr?.message
          ? `FB Error (${fbErr.code ?? res.status}): ${fbErr.message}`
          : `HTTP ${res.status}`,
      };
    }

    return { ok: true, data: json || {} };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "ফটোকার্ড আপলোড নেটওয়ার্ক এরর",
    };
  }
}

async function postLinkFeed(
  pageId: string,
  accessToken: string,
  message: string,
  articleUrl: string
): Promise<GraphResult> {
  const res = await postToGraph(`/${encodeURIComponent(pageId)}/feed`, {
    message,
    link: articleUrl,
    access_token: accessToken,
  });

  if (!res.ok) return { ok: false, error: res.error };
  const postId = String(res.data?.id || "");
  return { ok: true, postId };
}

async function postPhotoWithFirstComment(opts: {
  pageId: string;
  accessToken: string;
  caption: string;
  imageUrl: string;
  articleUrl: string;
  usePhotocard: boolean;
  title: string;
  category: string;
}): Promise<GraphResult> {
  let photoRes: { ok: boolean; data?: Record<string, unknown>; error?: string } =
    { ok: false };
  let usedPhotocard = false;

  // ১. ফটোকার্ড অন থাকলে আগে ফটোকার্ড বানিয়ে সরাসরি আপলোড করবে
  if (opts.usePhotocard) {
    try {
      const cardBuffer = await generatePhotocardBuffer({
        title: opts.title,
        category: opts.category,
        image: opts.imageUrl,
        date: new Date(),
      });
      photoRes = await uploadPhotoBufferToGraph(
        opts.pageId,
        opts.accessToken,
        opts.caption,
        cardBuffer
      );
      if (photoRes.ok) usedPhotocard = true;
    } catch (err) {
      console.error("Photocard generation fallback:", err);
    }
  }

  // ২. ফটোকার্ড অফ থাকলে বা ব্যর্থ হলে সাধারণ ছবি পোস্ট করবে
  if (!photoRes.ok && opts.imageUrl.startsWith("https://")) {
    photoRes = await postToGraph(`/${encodeURIComponent(opts.pageId)}/photos`, {
      url: opts.imageUrl,
      caption: opts.caption,
      published: "true",
      access_token: opts.accessToken,
    });
  }

  // ৩. তাও ব্যর্থ হলে লিংক পোস্টে ফলব্যাক করবে
  if (!photoRes.ok) {
    const fallback = await postLinkFeed(
      opts.pageId,
      opts.accessToken,
      opts.caption,
      opts.articleUrl
    );
    if (fallback.ok) return fallback;
    return { ok: false, error: photoRes.error || fallback.error };
  }

  const postId = String(photoRes.data?.post_id || "");
  const photoId = String(photoRes.data?.id || "");
  const targetPostId = postId || photoId;

  // ৪. ১.৫ সেকেন্ড অপেক্ষা করে প্রথম কমেন্টে বিস্তারিত খবরের লিংক বসানো
  let commentOk = false;
  let commentError: string | undefined;
  const commentMessage = `বিস্তারিত পড়ুন 👉 ${opts.articleUrl}`;

  if (targetPostId) {
    await sleep(1500);

    const commentRes = await postToGraph(
      `/${encodeURIComponent(targetPostId)}/comments`,
      {
        message: commentMessage,
        access_token: opts.accessToken,
      }
    );

    if (commentRes.ok) {
      commentOk = true;
    } else if (photoId && photoId !== targetPostId) {
      const retryRes = await postToGraph(
        `/${encodeURIComponent(photoId)}/comments`,
        {
          message: commentMessage,
          access_token: opts.accessToken,
        }
      );
      if (retryRes.ok) {
        commentOk = true;
      } else {
        commentError = retryRes.error || commentRes.error;
      }
    } else {
      commentError = commentRes.error;
    }
  }

  return {
    ok: true,
    postId: targetPostId,
    usedPhotocard,
    commentOk,
    commentError,
  };
}

export async function verifyFacebookCredentials(
  pageId: string,
  accessToken: string
): Promise<{ ok: boolean; pageName?: string; error?: string }> {
  try {
    const url = `${GRAPH_BASE}/${encodeURIComponent(
      pageId
    )}?fields=id,name&access_token=${encodeURIComponent(accessToken)}`;

    const res = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    const json = (await res.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;

    if (!res.ok) {
      const fbErr = json?.error as { message?: string; code?: number } | undefined;
      return {
        ok: false,
        error: fbErr?.message || `HTTP ${res.status}`,
      };
    }

    return { ok: true, pageName: String(json?.name || "") };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "কানেকশন যাচাই করা যায়নি।",
    };
  }
}

export async function autoPostArticleToFacebook(
  article: PublishableArticle,
  trigger: "MANUAL" | "AUTO"
): Promise<{ posted: boolean; skipped?: boolean; error?: string }> {
  try {
    if (article.fbPostId) {
      return { posted: false, skipped: true };
    }

    const config = await prisma.facebookConfig.findUnique({
      where: { id: "default" },
    });

    if (!config || !config.isActive || !config.pageId || !config.accessToken) {
      return { posted: false, skipped: true };
    }

    if (trigger === "MANUAL" && !config.autoPostManual) {
      return { posted: false, skipped: true };
    }

    if (trigger === "AUTO" && !config.autoPostCron) {
      return { posted: false, skipped: true };
    }

    const articleUrl = `${SITE_URL}/news/${encodeURIComponent(article.slug)}`;
    const tag = article.category.replace(/\s+/g, "_");

    const caption =
      config.postMode === "PHOTO_COMMENT"
        ? `${article.title}\n\n${article.excerpt}\n\nবিস্তারিত কমেন্টে 👇\n#প্রতিদিনের_চিত্র #${tag} #বাংলাদেশ`
        : `${article.title}\n\n${article.excerpt}\n\n#প্রতিদিনের_চিত্র #${tag}`;

    const usePhotoMode =
      config.postMode === "PHOTO_COMMENT" &&
      (config.usePhotocard ||
        Boolean(article.image && article.image.startsWith("https://")));

    const result = usePhotoMode
      ? await postPhotoWithFirstComment({
          pageId: config.pageId.trim(),
          accessToken: config.accessToken.trim(),
          caption,
          imageUrl: (article.image || "").trim(),
          articleUrl,
          usePhotocard: config.usePhotocard,
          title: article.title,
          category: article.category,
        })
      : await postLinkFeed(
          config.pageId.trim(),
          config.accessToken.trim(),
          caption,
          articleUrl
        );

    if (result.ok) {
      let logMessage = "লিংক প্রিভিউসহ ফেসবুকে পোস্ট হয়েছে।";
      if (usePhotoMode) {
        const label = result.usedPhotocard ? "ফটোকার্ড" : "ছবি";
        logMessage = result.commentOk
          ? `${label} ও প্রথম কমেন্টে লিংকসহ পোস্ট হয়েছে।`
          : `${label} পোস্ট হয়েছে, তবে প্রথম কমেন্ট ব্যর্থ (${result.commentError || "পারমিশন চেক করুন"})।`;
      }

      await Promise.all([
        prisma.article.update({
          where: { id: article.id },
          data: { fbPostId: result.postId || "posted" },
        }),
        prisma.facebookConfig.update({
          where: { id: "default" },
          data: { lastPostedAt: new Date() },
        }),
        prisma.facebookPostLog.create({
          data: {
            articleTitle: article.title,
            status: "SUCCESS",
            fbPostId: result.postId || null,
            message: logMessage,
          },
        }),
      ]);
      return { posted: true };
    }

    await prisma.facebookPostLog.create({
      data: {
        articleTitle: article.title,
        status: "ERROR",
        message: result.error || "অজানা Facebook API এরর",
      },
    });
    return { posted: false, error: result.error };
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : "Facebook পোস্ট ব্যর্থ হয়েছে";
    console.error("Facebook auto-post error:", msg);
    await prisma.facebookPostLog
      .create({
        data: {
          articleTitle: article.title,
          status: "ERROR",
          message: msg,
        },
      })
      .catch(() => {});
    return { posted: false, error: msg };
  }
}