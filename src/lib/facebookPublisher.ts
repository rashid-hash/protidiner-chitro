import { prisma } from "@/lib/prisma";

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

async function postPhotoWithFirstComment(
  pageId: string,
  accessToken: string,
  caption: string,
  imageUrl: string,
  articleUrl: string
): Promise<GraphResult> {
  // ১. মূল ছবি ও ক্যাপশন পোস্ট
  const photoRes = await postToGraph(`/${encodeURIComponent(pageId)}/photos`, {
    url: imageUrl,
    caption,
    published: "true",
    access_token: accessToken,
  });

  // বাইরের ছবির হোস্ট Meta-কে ব্লক করলে অটোমেটিক লিংক পোস্টে ফলব্যাক করবে
  if (!photoRes.ok) {
    const fallback = await postLinkFeed(pageId, accessToken, caption, articleUrl);
    if (fallback.ok) return fallback;
    return { ok: false, error: photoRes.error || fallback.error };
  }

  const postId = String(photoRes.data?.post_id || "");
  const photoId = String(photoRes.data?.id || "");
  const targetPostId = postId || photoId;

  // ২. ফেসবুকে পোস্ট ইনডেক্স হওয়ার জন্য ১.৫ সেকেন্ড অপেক্ষা করে প্রথম কমেন্টে লিংক যুক্ত করা
  let commentOk = false;
  let commentError: string | undefined;
  const commentMessage = `বিস্তারিত পড়ুন 👉 ${articleUrl}`;

  if (targetPostId) {
    await sleep(1500);

    const commentRes = await postToGraph(
      `/${encodeURIComponent(targetPostId)}/comments`,
      {
        message: commentMessage,
        access_token: accessToken,
      }
    );

    if (commentRes.ok) {
      commentOk = true;
    } else if (photoId && photoId !== targetPostId) {
      // post_id-তে ব্যর্থ হলে photoId-তে রিট্রাই করবে
      const retryRes = await postToGraph(
        `/${encodeURIComponent(photoId)}/comments`,
        {
          message: commentMessage,
          access_token: accessToken,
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

  return { ok: true, postId: targetPostId, commentOk, commentError };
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
      Boolean(article.image && article.image.startsWith("https://"));

    const result = usePhotoMode
      ? await postPhotoWithFirstComment(
          config.pageId.trim(),
          config.accessToken.trim(),
          caption,
          article.image.trim(),
          articleUrl
        )
      : await postLinkFeed(
          config.pageId.trim(),
          config.accessToken.trim(),
          caption,
          articleUrl
        );

    if (result.ok) {
      let logMessage = "লিংক প্রিভিউসহ ফেসবুকে পোস্ট হয়েছে।";
      if (usePhotoMode) {
        logMessage = result.commentOk
          ? "ছবি ও প্রথম কমেন্টে লিংকসহ পোস্ট হয়েছে।"
          : `ছবি পোস্ট হয়েছে, তবে প্রথম কমেন্ট ব্যর্থ (${result.commentError || "পারমিশন চেক করুন"})।`;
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
    const msg = err instanceof Error ? err.message : "Facebook পোস্ট ব্যর্থ হয়েছে";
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