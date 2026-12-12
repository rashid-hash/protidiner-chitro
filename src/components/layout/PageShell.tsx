import { getFormattedHeaderDate } from "@/lib/banglaDate";
import { getBreakingHeadlines } from "@/lib/newsService";
import { BREAKING_NEWS } from "@/data/mockNews";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BreakingTicker from "@/components/layout/BreakingTicker";

export default async function PageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const formattedDate = getFormattedHeaderDate();

  let breakingNews: string[] = BREAKING_NEWS;
  try {
    breakingNews = await getBreakingHeadlines();
  } catch {
    breakingNews = BREAKING_NEWS;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header formattedDate={formattedDate} />
      <main className="flex-1">{children}</main>
      <Footer />
      <BreakingTicker items={breakingNews} />
    </div>
  );
}