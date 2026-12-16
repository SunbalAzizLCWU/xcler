import { caseStudies } from "@/data/caseStudies";
import { CASE_STUDIES_LAST_MODIFIED, PAGE_LAST_MODIFIED, SITE_PUBLISHED } from "@/data/pageDates";
import { GEO_HUB_LOCALES, GEO_HUB_UPDATED, geoPlaceHasLocale, geoPlaces } from "@/data/geo";
import { getAllBlogMetas, getBlogSitemapRows } from "@/lib/blog";
import { toLocalizedPath } from "@/lib/canonical";

export type Locale = "en" | "de";

export type SitemapEntry = {
  url: string;
  lastModified: Date;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
  alternates: {
    languages: Record<string, string>;
  };
};

export const BASE_URL = "https://xcler.dev";

const staticRouteConfig: Array<{
  href: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
}> = [
  { href: "/", changeFrequency: "weekly", priority: 1 },
  { href: "/services", changeFrequency: "monthly", priority: 0.9 },
  { href: "/services/ai-automation", changeFrequency: "monthly", priority: 0.9 },
  { href: "/services/ai-chatbots-agents", changeFrequency: "monthly", priority: 0.9 },
  { href: "/services/workflow-automation", changeFrequency: "monthly", priority: 0.9 },
  { href: "/services/web-development", changeFrequency: "monthly", priority: 0.8 },
  { href: "/services/app-development", changeFrequency: "monthly", priority: 0.8 },
  { href: "/services/wordpress-shopify", changeFrequency: "monthly", priority: 0.7 },
  { href: "/services/wordpress-development-germany", changeFrequency: "monthly", priority: 0.7 },
  { href: "/services/shopify-development-germany", changeFrequency: "monthly", priority: 0.7 },
  { href: "/work", changeFrequency: "monthly", priority: 0.7 },
  { href: "/about", changeFrequency: "monthly", priority: 0.6 },
  { href: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { href: "/pricing", changeFrequency: "monthly", priority: 0.7 },
  { href: "/contact", changeFrequency: "monthly", priority: 0.7 },
  // Legal pages are intentionally noindex — do NOT list them in sitemaps
  // (conflicting sitemap+noindex → GSC "Discovered / Excluded by noindex").
];

export function toAbsoluteUrl(path: string) {
  if (path === "/") return BASE_URL;
  return `${BASE_URL}${path}`;
}

/** hreflang map containing only the language versions that really exist. */
function languageAlternates(paths: Partial<Record<Locale, string>>) {
  const languages: Record<string, string> = {};
  if (paths.en) languages.en = toAbsoluteUrl(paths.en);
  if (paths.de) languages.de = toAbsoluteUrl(paths.de);
  const xDefault = paths.de ?? paths.en;
  if (xDefault) languages["x-default"] = toAbsoluteUrl(xDefault);
  return { languages };
}

const day = (iso: string) => new Date(`${iso.slice(0, 10)}T00:00:00.000Z`);

function newest(dates: string[]): string {
  return dates.reduce((max, d) => (d > max ? d : max), SITE_PUBLISHED);
}

export async function buildLocaleSitemap(locale: Locale): Promise<SitemapEntry[]> {
  const entries: SitemapEntry[] = [];
  const push = (
    paths: Partial<Record<Locale, string>>,
    lastmod: string,
    changeFrequency: SitemapEntry["changeFrequency"],
    priority: number
  ) => {
    const own = paths[locale];
    if (!own) return;
    entries.push({
      url: toAbsoluteUrl(own),
      lastModified: day(lastmod),
      changeFrequency,
      priority,
      alternates: languageAlternates(paths),
    });
  };

  const blogDates = getAllBlogMetas(locale).map((post) => post.updatedAt || post.publishedAt);

  for (const { href, changeFrequency, priority } of staticRouteConfig) {
    const lastmod = href === "/blog" ? newest(blogDates) : PAGE_LAST_MODIFIED[href] ?? SITE_PUBLISHED;
    push(
      { en: toLocalizedPath("en", href), de: toLocalizedPath("de", href) },
      lastmod,
      changeFrequency,
      priority
    );
  }

  // Geo hubs and market pages: only the languages that exist (US pages are English-only).
  for (const hub of ["dach", "usa"] as const) {
    const href = `/regions/${hub}`;
    const paths: Partial<Record<Locale, string>> = {};
    for (const l of GEO_HUB_LOCALES[hub]) paths[l] = toLocalizedPath(l, href);
    push(paths, GEO_HUB_UPDATED, "monthly", 0.8);
  }

  for (const place of geoPlaces) {
    const href = `/regions/${place.slug}`;
    const paths: Partial<Record<Locale, string>> = {};
    for (const l of ["en", "de"] as Locale[]) {
      if (geoPlaceHasLocale(place, l)) paths[l] = toLocalizedPath(l, href);
    }
    push(paths, place.updatedAt, "monthly", place.kind === "state" ? 0.75 : 0.7);
  }

  for (const study of caseStudies) {
    const href = `/work/${study.slug}`;
    push(
      { en: toLocalizedPath("en", href), de: toLocalizedPath("de", href) },
      CASE_STUDIES_LAST_MODIFIED,
      "monthly",
      0.6
    );
  }

  // Never cross-publish an EN slug on a DE path (or vice versa); each entry uses its own language slug.
  for (const row of getBlogSitemapRows()) {
    const paths: Partial<Record<Locale, string>> = {};
    if (row.slug_en) paths.en = toLocalizedPath("en", `/blog/${row.slug_en}`);
    if (row.slug_de) paths.de = toLocalizedPath("de", `/blog/${row.slug_de}`);
    push(paths, row.updatedAt ?? row.createdAt ?? SITE_PUBLISHED, "monthly", 0.6);
  }

  return entries;
}

/** Newest lastmod in a locale sitemap (for the sitemap index). */
export async function getLocaleSitemapLastmod(locale: Locale): Promise<Date> {
  const entries = await buildLocaleSitemap(locale);
  return entries.reduce((max, e) => (e.lastModified > max ? e.lastModified : max), day(SITE_PUBLISHED));
}

export async function buildFullSitemap(): Promise<SitemapEntry[]> {
  const [de, en] = await Promise.all([buildLocaleSitemap("de"), buildLocaleSitemap("en")]);
  return [...de, ...en];
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function sitemapEntriesToXml(entries: SitemapEntry[]): string {
  const body = entries
    .map((entry) => {
      const langs = Object.entries(entry.alternates.languages)
        .map(
          ([hreflang, href]) =>
            `<xhtml:link rel="alternate" hreflang="${escapeXml(hreflang)}" href="${escapeXml(href)}" />`
        )
        .join("");

      return `<url><loc>${escapeXml(entry.url)}</loc>${langs}<lastmod>${entry.lastModified.toISOString().slice(0, 10)}</lastmod><changefreq>${entry.changeFrequency}</changefreq><priority>${entry.priority}</priority></url>`;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${body}</urlset>`;
}

export function sitemapIndexToXml(sitemaps: Array<{ loc: string; lastmod?: Date }>): string {
  const body = sitemaps
    .map((item) => {
      const last = item.lastmod ? `<lastmod>${item.lastmod.toISOString().slice(0, 10)}</lastmod>` : "";
      return `<sitemap><loc>${escapeXml(item.loc)}</loc>${last}</sitemap>`;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</sitemapindex>`;
}
