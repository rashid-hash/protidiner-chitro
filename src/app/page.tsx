import { getFormattedHeaderDate } from "@/lib/banglaDate";
import { getHomePageData } from "@/lib/newsService";
import Header from "@/components/layout/Header";
import TrendingBar from "@/components/home/TrendingBar";
import HeroSection from "@/components/home/HeroSection";
import CategoryShowcase from "@/components/home/CategoryShowcase";
import Footer from "@/components/layout/Footer";
import BreakingTicker from "@/components/layout/BreakingTicker";

export const revalidate = 60; // প্রতি ৬০ সেকেন্ডে অটো রিফ্রেশ + অ্যাডমিন পাবলিশে তাৎক্ষণিক আপডেট

export default async function HomePage() {
  const formattedDate = getFormattedHeaderDate();
  const { leadNews, sideNews, multimediaNews, showcaseNews, breakingNews } =
    await getHomePageData();

  return (
    <div className="min-h-screen flex flex-col">
      <Header formattedDate={formattedDate} />
      <TrendingBar />

      <main className="flex-1">
        <HeroSection
          leadNews={leadNews}
          sideNews={sideNews}
          multimediaNews={multimediaNews}
        />
        <CategoryShowcase newsList={showcaseNews} />
      </main>

      <Footer />
      <BreakingTicker items={breakingNews} />
    </div>
  );
}