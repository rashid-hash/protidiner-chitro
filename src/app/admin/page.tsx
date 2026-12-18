import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";
import AutomationPanel from "@/components/admin/AutomationPanel";
import FacebookPanel from "@/components/admin/FacebookPanel";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  const [rows, sourceRows, logRows, fbConfig, fbLogRows] = await Promise.all([
    prisma.article.findMany({
      orderBy: { createdAt: "desc" },
    }),
    prisma.automationSource.findMany({
      orderBy: { createdAt: "desc" },
    }),
    prisma.automationLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
    prisma.facebookConfig.findUnique({
      where: { id: "default" },
    }),
    prisma.facebookPostLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
  ]);

  const articles = rows.map((r) => ({
    id: r.id,
    title: r.title,
    slug: r.slug,
    excerpt: r.excerpt,
    content: r.content,
    category: r.category,
    categorySlug: r.categorySlug,
    division: r.division || "",
    reporter: r.reporter,
    image: r.image,
    videoUrl: r.videoUrl || "",
    videoDuration: r.videoDuration || "",
    type: r.type,
    status: r.status,
    sourceUrl: r.sourceUrl || "",
    isLead: r.isLead,
    isBreaking: r.isBreaking,
    views: r.views,
    createdAt: r.createdAt.toISOString(),
  }));

  const sources = sourceRows.map((s) => ({
    id: s.id,
    name: s.name,
    feedUrl: s.feedUrl,
    categorySlug: s.categorySlug,
    autoPublish: s.autoPublish,
    useAI: s.useAI,
    maxPerRun: s.maxPerRun,
    isActive: s.isActive,
    lastRunAt: s.lastRunAt ? s.lastRunAt.toISOString() : null,
  }));

  const logs = logRows.map((l) => ({
    id: l.id,
    sourceName: l.sourceName,
    status: l.status,
    createdCount: l.createdCount,
    skippedCount: l.skippedCount,
    message: l.message,
    createdAt: l.createdAt.toISOString(),
  }));

  const facebookView = {
    pageName: fbConfig?.pageName || "",
    pageId: fbConfig?.pageId || "",
    hasToken: Boolean(fbConfig?.accessToken),
    postMode: fbConfig?.postMode || "PHOTO_COMMENT",
    usePhotocard: fbConfig?.usePhotocard ?? false,
    autoPostManual: fbConfig?.autoPostManual ?? true,
    autoPostCron: fbConfig?.autoPostCron ?? true,
    isActive: fbConfig?.isActive ?? false,
    lastPostedAt: fbConfig?.lastPostedAt
      ? fbConfig.lastPostedAt.toISOString()
      : null,
  };

  const facebookLogs = fbLogRows.map((l) => ({
    id: l.id,
    articleTitle: l.articleTitle,
    status: l.status,
    fbPostId: l.fbPostId,
    message: l.message,
    createdAt: l.createdAt.toISOString(),
  }));

  const hasAiKey = Boolean(process.env.GEMINI_API_KEY);
  const hasCronSecret = Boolean(process.env.CRON_SECRET);

  return (
    <div className="bg-slate-100">
      <AdminDashboardClient articles={articles} hasAiKey={hasAiKey} />
      <AutomationPanel
        sources={sources}
        logs={logs}
        hasCronSecret={hasCronSecret}
      />
      <FacebookPanel config={facebookView} logs={facebookLogs} />
    </div>
  );
}