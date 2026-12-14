import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";
import AutomationPanel from "@/components/admin/AutomationPanel";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  const [rows, sourceRows, logRows] = await Promise.all([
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
    </div>
  );
}