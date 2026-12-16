import { Link } from "@/navigation";
import { PAGE_GUIDES, type GuidePage } from "@/data/pageGuides";
import { resolveBlogPosts } from "@/components/geo/geoLinks";

/** Supporting guidance sections for hub pages (process, decision help, cost drivers, further reading). */
export function PageGuide({ page, locale }: { page: GuidePage; locale: string }) {
  const lang = locale === "en" ? "en" : "de";
  const guide = PAGE_GUIDES[page][lang];
  const reading = guide.reading ? resolveBlogPosts(guide.reading, lang) : [];
  const more = lang === "de" ? "Mehr erfahren" : "Learn more";

  return (
    <div className="mt-20 space-y-16">
      {guide.sections.map((section, s) => {
        const id = `${page}-guide-${s}`;
        return (
          <section key={id} aria-labelledby={id}>
            <h2 id={id} className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
              {section.heading}
            </h2>
            {section.intro ? <p className="mt-4 max-w-3xl text-cream/65">{section.intro}</p> : null}
            <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {section.items.map((item) => (
                <li key={item.title} className="panel p-6">
                  <h3 className="font-heading text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream/65">{item.body}</p>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="mt-3 inline-block text-sm text-sage underline-offset-4 hover:underline"
                    >
                      {more}: {item.title} →
                    </Link>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {reading.length > 0 && guide.readingHeading ? (
        <nav aria-labelledby={`${page}-guide-reading`}>
          <h2 id={`${page}-guide-reading`} className="font-heading text-2xl font-bold">
            {guide.readingHeading}
          </h2>
          <ul className="mt-4 space-y-2">
            {reading.map((post) =>
              post.kind === "blog" ? (
                <li key={post.slug}>
                  <Link
                    href={{ pathname: "/blog/[slug]", params: { slug: post.slug } }}
                    className="text-sage underline-offset-4 hover:underline"
                  >
                    {post.label}
                  </Link>
                </li>
              ) : null,
            )}
          </ul>
        </nav>
      ) : null}
    </div>
  );
}
