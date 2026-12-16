import { ORG_ID, WEBSITE_ID } from "@/lib/structuredData";
import { getPageLastModified, SITE_PUBLISHED } from "@/data/pageDates";

type Locale = "en" | "de";

/** WebPage + authorship dates for GEO datePublished / author_identity checks */
export function getWebPageSchema(input: {
  locale: Locale;
  path: string;
  name: string;
  description: string;
  absoluteUrl: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const published = input.datePublished ?? SITE_PUBLISHED;
  // Real content dates only; never "today" (that would change on every build).
  const modified = input.dateModified ?? getPageLastModified(input.path);

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${input.absoluteUrl}#webpage`,
    url: input.absoluteUrl,
    name: input.name,
    description: input.description,
    inLanguage: input.locale === "de" ? "de-DE" : "en-US",
    datePublished: published,
    ...(modified ? { dateModified: modified } : {}),
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}
