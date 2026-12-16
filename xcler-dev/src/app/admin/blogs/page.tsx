import { PageHeader, Panel, formatDate } from "@/components/admin/ui";
import { getAdminPosts } from "@/lib/admin-blog-stats";

export default function AdminBlogsPage() {
  const posts = getAdminPosts();
  const de = posts.filter((post) => post.locale === "de").length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Content"
        title="Blog posts"
        description={`${posts.length} published posts: ${de} German and ${posts.length - de} English. Posts are Markdown files in content/blog/de and content/blog/en; adding a file and deploying publishes it.`}
      />

      <Panel className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-cream/10 font-mono text-[11px] uppercase tracking-[0.15em] text-cream/45">
              <tr>
                <th className="px-5 py-3 font-normal">Title</th>
                <th className="px-5 py-3 font-normal">Language</th>
                <th className="px-5 py-3 font-normal">Published</th>
                <th className="px-5 py-3 font-normal">Read</th>
                <th className="px-5 py-3 font-normal" aria-label="Link" />
              </tr>
            </thead>
            <tbody className="divide-y divide-cream/10">
              {posts.map((post) => (
                <tr key={`${post.locale}-${post.slug}`} className="hover:bg-cream/[0.03]">
                  <td className="px-5 py-3.5">
                    <p className="font-medium">{post.title}</p>
                    {post.tags.length ? (
                      <p className="mt-0.5 text-xs text-cream/40">{post.tags.slice(0, 3).join(" · ")}</p>
                    ) : null}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="rounded-full border border-cream/15 px-2 py-0.5 font-mono text-[11px] uppercase text-cream/70">
                      {post.locale}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-cream/60">{formatDate(post.publishedAt)}</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-cream/60">{post.readingTime} min</td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right">
                    <a href={post.href} target="_blank" rel="noreferrer" className="text-sage hover:text-sage-light">
                      Open →
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}
