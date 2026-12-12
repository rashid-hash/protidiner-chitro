import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  const rows = await prisma.article.findMany({
    orderBy: { createdAt: "desc" },
  });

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

  const hasAiKey = Boolean(process.env.GEMINI_API_KEY);

  return <AdminDashboardClient articles={articles} hasAiKey={hasAiKey} />;
}