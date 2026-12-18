"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/auth";
import { verifyFacebookCredentials } from "@/lib/facebookPublisher";

export async function saveFacebookConfigAction(formData: FormData) {
  if (!(await isAdminAuthenticated())) {
    return { error: "অনুমোদিত নয়।" };
  }

  const pageId = String(formData.get("pageId") || "").trim();
  const newToken = String(formData.get("accessToken") || "").trim();
  const postMode = String(formData.get("postMode") || "PHOTO_COMMENT");
  const usePhotocard = formData.get("usePhotocard") === "on";
  const autoPostManual = formData.get("autoPostManual") === "on";
  const autoPostCron = formData.get("autoPostCron") === "on";
  const isActive = formData.get("isActive") === "on";

  const existing = await prisma.facebookConfig.findUnique({
    where: { id: "default" },
  });

  const finalToken = newToken || existing?.accessToken || "";

  if (!pageId || !finalToken) {
    return { error: "Facebook Page ID এবং Page Access Token আবশ্যক।" };
  }

  let pageName = existing?.pageName || "";
  if (newToken || pageId !== existing?.pageId) {
    const check = await verifyFacebookCredentials(pageId, finalToken);
    if (!check.ok) {
      return {
        error: `Facebook যাচাই ব্যর্থ হয়েছে: ${check.error}`,
      };
    }
    pageName = check.pageName || pageName;
  }

  await prisma.facebookConfig.upsert({
    where: { id: "default" },
    update: {
      pageName,
      pageId,
      accessToken: finalToken,
      postMode,
      usePhotocard,
      autoPostManual,
      autoPostCron,
      isActive,
    },
    create: {
      id: "default",
      pageName,
      pageId,
      accessToken: finalToken,
      postMode,
      usePhotocard,
      autoPostManual,
      autoPostCron,
      isActive,
    },
  });

  revalidatePath("/admin");
  return {
    success: true,
    pageName,
  };
}

export async function testFacebookConnectionAction() {
  if (!(await isAdminAuthenticated())) {
    return { error: "অনুমোদিত নয়।" };
  }

  const config = await prisma.facebookConfig.findUnique({
    where: { id: "default" },
  });

  if (!config?.pageId || !config?.accessToken) {
    return { error: "আগে Page ID ও Access Token সেভ করুন।" };
  }

  const check = await verifyFacebookCredentials(
    config.pageId,
    config.accessToken
  );

  if (!check.ok) {
    return { error: `কানেকশন ব্যর্থ: ${check.error}` };
  }

  if (check.pageName && check.pageName !== config.pageName) {
    await prisma.facebookConfig.update({
      where: { id: "default" },
      data: { pageName: check.pageName },
    });
    revalidatePath("/admin");
  }

  return {
    success: true,
    pageName: check.pageName || config.pageName,
  };
}

export async function toggleFacebookActiveAction(current: boolean) {
  if (!(await isAdminAuthenticated())) return;
  await prisma.facebookConfig.update({
    where: { id: "default" },
    data: { isActive: !current },
  });
  revalidatePath("/admin");
}

export async function toggleFacebookPhotocardAction(current: boolean) {
  if (!(await isAdminAuthenticated())) return;
  await prisma.facebookConfig.update({
    where: { id: "default" },
    data: { usePhotocard: !current },
  });
  revalidatePath("/admin");
}