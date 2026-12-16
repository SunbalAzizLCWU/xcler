import { getAllBlogMetas } from "@/lib/blog";

export type AdminPost = {
  locale: "de" | "en";
  title: string;
  slug: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: number;
  tags: string[];
  href: string;
};

export function getAdminPosts(): AdminPost[] {
  const posts: AdminPost[] = [];
  for (const locale of ["de", "en"] as const) {
    for (const meta of getAllBlogMetas(locale)) {
      posts.push({
        locale,
        title: meta.title,
        slug: meta.slug,
        publishedAt: meta.publishedAt,
        updatedAt: meta.updatedAt,
        readingTime: meta.readingTime,
        tags: meta.tags,
        href: locale === "de" ? `/blog/${meta.slug}` : `/en/blog/${meta.slug}`,
      });
    }
  }
  return posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
