export type NewsType = "TEXT" | "VIDEO" | "PHOTO";

export interface NewsArticle {
  isoDate?: string;
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string[];
  category: string;
  categorySlug: string;
  division?: string;
  reporter?: string;
  image: string;
  videoUrl?: string; // YouTube Embed URL
  publishedAt: string;
  type: NewsType;
  videoDuration?: string;
  isLead?: boolean;
  isBreaking?: boolean;
  tags?: string[];
}

export interface NavCategory {
  name: string;
  slug: string;
  hasDropdown?: boolean;
}