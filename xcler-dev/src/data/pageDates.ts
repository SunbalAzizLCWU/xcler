/**
 * Last real content change per static route (ISO date). Used for sitemap <lastmod> and
 * WebPage dateModified. Update the entry when a page's content meaningfully changes:
 * a build or deploy alone is NOT a content change, and Google ignores lastmod values
 * that move on every crawl.
 */
export const PAGE_LAST_MODIFIED: Record<string, string> = {
  "/": "2026-12-16",
  "/about": "2026-12-16",
  "/services": "2026-12-16",
  "/services/web-development": "2026-12-16",
  "/services/app-development": "2026-12-16",
  "/services/wordpress-shopify": "2026-12-16",
  "/services/wordpress-development-germany": "2026-12-16",
  "/services/shopify-development-germany": "2026-12-16",
  "/services/workflow-automation": "2026-12-16",
  "/services/ai-chatbots-agents": "2026-12-16",
  "/services/ai-automation": "2026-12-16",
  "/work": "2026-12-16",
  "/pricing": "2026-12-16",
  "/contact": "2026-12-16",
};

/** Case study content date (src/data/caseStudies.ts). */
export const CASE_STUDIES_LAST_MODIFIED = "2026-12-16";

/** Fallback for pages not listed above: the site's first publication date. */
export const SITE_PUBLISHED = "2024-01-15";

export function getPageLastModified(path: string): string | undefined {
  return PAGE_LAST_MODIFIED[path];
}
