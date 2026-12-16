import { DashboardClient, type BlogStats } from "@/components/admin/DashboardClient";
import { getAdminPosts } from "@/lib/admin-blog-stats";

export default function AdminDashboardPage() {
  const posts = getAdminPosts();
  const latest = posts[0];
  const blogStats: BlogStats = {
    total: posts.length,
    de: posts.filter((post) => post.locale === "de").length,
    en: posts.filter((post) => post.locale === "en").length,
    latest: latest ? { title: latest.title, publishedAt: latest.publishedAt, href: latest.href } : null,
  };
  return <DashboardClient blogStats={blogStats} />;
}
