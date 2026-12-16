import { getCaseStudyBySlug } from "@/data/caseStudies";
import { geoPlaceHasLocale, getGeoPlace, type GeoLocale, type GeoPlace } from "@/data/geo";
import type { GeoServiceKey } from "@/data/geo/types";
import { getAllBlogMetas } from "@/lib/blog";

export const SERVICE_LABELS: Record<GeoServiceKey, Record<GeoLocale, string>> = {
  "/services/ai-automation": { de: "KI-Automatisierung", en: "AI automation" },
  "/services/ai-chatbots-agents": { de: "KI-Chatbots & Agenten", en: "AI chatbots & agents" },
  "/services/workflow-automation": { de: "Workflow-Automatisierung (n8n, Make.com)", en: "Workflow automation (n8n, Make.com)" },
  "/services/web-development": { de: "Webentwicklung mit Next.js", en: "Next.js web development" },
  "/services/app-development": { de: "App- und SaaS-Entwicklung", en: "App and SaaS development" },
  "/services/wordpress-shopify": { de: "WordPress & Shopify", en: "WordPress & Shopify" },
  "/services/shopify-development-germany": { de: "Shopify-Entwicklung", en: "Shopify development" },
  "/services/wordpress-development-germany": { de: "WordPress-Entwicklung", en: "WordPress development" },
};

export type ResolvedLink =
  | { kind: "static"; href: GeoServiceKey; label: string }
  | { kind: "work"; slug: string; label: string; sub: string }
  | { kind: "blog"; slug: string; label: string }
  | { kind: "region"; slug: string; label: string };

export function resolveCaseStudies(place: GeoPlace, locale: GeoLocale): ResolvedLink[] {
  return place.caseStudies.flatMap((slug) => {
    const study = getCaseStudyBySlug(slug);
    if (!study) return [];
    return [{ kind: "work" as const, slug, label: study.title[locale], sub: study.category[locale] }];
  });
}

/** Blog references are stored by English slug and resolved to this language's own slug (never cross-language). */
export function resolveBlogPosts(slugsEn: string[], locale: GeoLocale): ResolvedLink[] {
  const metas = getAllBlogMetas(locale);
  return slugsEn.flatMap((slugEn) => {
    const meta = metas.find((m) => m.slugEn === slugEn);
    if (!meta) return [];
    const slug = locale === "de" ? meta.slugDe : meta.slugEn;
    return slug ? [{ kind: "blog" as const, slug, label: meta.title }] : [];
  });
}

/** Only places that exist in this language, so no link ever points at a 404. */
export function resolvePlaces(slugs: string[], locale: GeoLocale): ResolvedLink[] {
  return slugs.flatMap((slug) => {
    const place = getGeoPlace(slug);
    if (!place || !geoPlaceHasLocale(place, locale)) return [];
    return [{ kind: "region" as const, slug, label: place.name[locale] ?? place.name.en ?? slug }];
  });
}
