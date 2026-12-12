"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  clearAdminSession,
  createAdminSession,
  isAdminAuthenticated,
} from "@/lib/auth";
import { NAV_CATEGORIES, getAllNews } from "@/data/mockNews";
import { sendPushToAll } from "@/lib/webPush";

function toYouTubeEmbedUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.includes("youtube.com/embed/")) return trimmed;

  const watchMatch = trimmed.match(/[?&]v=([^&#]+)/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;

  const shortMatch = trimmed.match(/youtu\.be\/([^?&#]+)/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;

  return trimmed;
}

function createSlug(title: string): string {
  const base = title
    .trim()
    .toLowerCase()
    .replace(/[^\u0980-\u09FFa-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 55);
  const suffix = Date.now().toString(36).slice(-5);
  return `${base || "news"}-${suffix}`;
}

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "").trim();

  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {
    await createAdminSession(email);
    redirect("/admin");
  }

  redirect("/admin/login?error=1");
}

export async function logoutAction() {
  await clearAdminSession();
  redirect("/admin/login");
}

export async function createArticleAction(formData: FormData) {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");

  const title = String(formData.get("title") || "").trim();
  const excerpt = String(formData.get("excerpt") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const categorySlug = String(formData.get("categorySlug") || "national");
  const division = String(formData.get("division") || "").trim() || null;
  const reporter =
    String(formData.get("reporter") || "").trim() ||
    "নিজস্ব প্রতিবেদক, প্রতিদিনের চিত্র";
  const image = String(formData.get("image") || "").trim();
  const type = String(formData.get("type") || "TEXT");
  const rawVideoUrl = String(formData.get("videoUrl") || "");
  const videoDuration =
    String(formData.get("videoDuration") || "").trim() || null;
  const isLead = formData.get("isLead") === "on";
  const isBreaking = formData.get("isBreaking") === "on";
  const sendPush = formData.get("sendPush") === "on";

  if (!title || !excerpt || !content || !image) {
    return { error: "শিরোনাম, সংক্ষিপ্তসার, মূল খবর ও ছবি আবশ্যক।" };
  }

  const catObj = NAV_CATEGORIES.find((c) => c.slug === categorySlug);
  const category = catObj?.name || "জাতীয়";

  if (isLead) {
    await prisma.article.updateMany({
      where: { isLead: true },
      data: { isLead: false },
    });
  }

  const created = await prisma.article.create({
    data: {
      title,
      slug: createSlug(title),
      excerpt,
      content,
      category,
      categorySlug,
      division,
      reporter,
      image,
      type,
      videoUrl: toYouTubeEmbedUrl(rawVideoUrl),
      videoDuration,
      isLead,
      isBreaking,
    },
  });

  if (sendPush) {
    await sendPushToAll({
      title: `প্রতিদিনের চিত্র | ${category}`,
      body: title,
      url: `/news/${created.slug}`,
    });
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath(`/category/${categorySlug}`);
  return { success: true };
}

export async function toggleLeadAction(id: string) {
  if (!(await isAdminAuthenticated())) return;
  await prisma.article.updateMany({
    where: { isLead: true },
    data: { isLead: false },
  });
  await prisma.article.update({
    where: { id },
    data: { isLead: true },
  });
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function toggleBreakingAction(id: string, current: boolean) {
  if (!(await isAdminAuthenticated())) return;
  await prisma.article.update({
    where: { id },
    data: { isBreaking: !current },
  });
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function deleteArticleAction(id: string) {
  if (!(await isAdminAuthenticated())) return;
  await prisma.article.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function seedDemoDataAction() {
  if (!(await isAdminAuthenticated())) return;
  const count = await prisma.article.count();
  if (count > 0) return;

  const demos = getAllNews();
  for (const item of demos) {
    await prisma.article.create({
      data: {
        title: item.title,
        slug: item.slug,
        excerpt: item.excerpt || item.title,
        content: (item.content || [item.excerpt]).join("\n\n"),
        category: item.category,
        categorySlug: item.categorySlug,
        division: item.division || "ঢাকা",
        reporter: item.reporter || "নিজস্ব প্রতিবেদক, প্রতিদিনের চিত্র",
        image: item.image,
        videoUrl: item.videoUrl || null,
        type: item.type,
        videoDuration: item.videoDuration || null,
        isLead: Boolean(item.isLead),
        isBreaking:
          item.id === "lead-1" || item.id === "side-1" || item.id === "side-3",
      },
    });
  }

  revalidatePath("/");
  revalidatePath("/admin");
}