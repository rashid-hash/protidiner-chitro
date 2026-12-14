"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/auth";
import { runAutomationPipeline } from "@/lib/autoNewsEngine";

export async function addAutomationSourceAction(formData: FormData) {
  if (!(await isAdminAuthenticated())) {
    return { error: "অনুমোদিত নয়।" };
  }

  const name = String(formData.get("name") || "").trim();
  const feedUrl = String(formData.get("feedUrl") || "").trim();
  const categorySlug = String(formData.get("categorySlug") || "national");
  const maxPerRun = Math.max(
    1,
    Math.min(5, Number(formData.get("maxPerRun") || 2))
  );
  const autoPublish = formData.get("autoPublish") === "on";
  const useAI = formData.get("useAI") === "on";

  if (!name || !feedUrl.startsWith("http")) {
    return { error: "সোর্সের নাম এবং সঠিক RSS/Feed URL (https://...) দিন।" };
  }

  try {
    await prisma.automationSource.create({
      data: {
        name,
        feedUrl,
        categorySlug,
        maxPerRun,
        autoPublish,
        useAI,
        isActive: true,
      },
    });
    revalidatePath("/admin");
    return { success: true };
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code;
    if (code === "P2002") {
      return { error: "এই ফিড লিংকটি ইতিমধ্যেই তালিকায় যুক্ত আছে।" };
    }
    return { error: "সোর্স যোগ করতে সমস্যা হয়েছে।" };
  }
}

export async function toggleAutomationSourceAction(
  id: string,
  currentActive: boolean
) {
  if (!(await isAdminAuthenticated())) return;
  await prisma.automationSource.update({
    where: { id },
    data: { isActive: !currentActive },
  });
  revalidatePath("/admin");
}

export async function toggleSourceAutoPublishAction(
  id: string,
  currentAutoPublish: boolean
) {
  if (!(await isAdminAuthenticated())) return;
  await prisma.automationSource.update({
    where: { id },
    data: { autoPublish: !currentAutoPublish },
  });
  revalidatePath("/admin");
}

export async function deleteAutomationSourceAction(id: string) {
  if (!(await isAdminAuthenticated())) return;
  await prisma.automationSource.delete({ where: { id } });
  revalidatePath("/admin");
}

export async function runAutomationNowAction(sourceId?: string) {
  if (!(await isAdminAuthenticated())) {
    return { error: "অনুমোদিত নয়।" };
  }

  try {
    const summary = await runAutomationPipeline({ sourceId });
    return { success: true, summary };
  } catch (err) {
    return {
      error:
        err instanceof Error
          ? err.message
          : "অটোমেশন চালাতে সমস্যা হয়েছে।",
    };
  }
}