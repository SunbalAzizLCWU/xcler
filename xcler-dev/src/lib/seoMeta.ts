import type { Metadata } from "next";
import {
  getAbsoluteCanonical,
  getAlternateOpenGraphLocale,
  getCanonicalPath,
  getLanguageAlternates,
  getOpenGraphLocale,
} from "@/lib/canonical";

type PageSeoInput = {
  locale: string;
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  noIndex?: boolean;
  /** Locales the page exists in (default: both). Controls hreflang and og:locale:alternate. */
  locales?: Array<"en" | "de">;
};

/** Brand suffix the root layout template appends to page titles. */
const TITLE_SUFFIX = " | XCLER";
/** Google shows roughly 60 characters; drop the suffix instead of letting the title truncate. */
const MAX_TITLE = 60;

/**
 * Title for Metadata: plain string (layout adds " | XCLER") when it fits, otherwise
 * `absolute` so the brand suffix does not push it past the visible length.
 */
export function fitTitle(title: string): string | { absolute: string } {
  const clean = title.replace(/\s*\|\s*XCLER\s*$/i, "").trim();
  return clean.length + TITLE_SUFFIX.length <= MAX_TITLE ? clean : { absolute: clean };
}

/** Keep meta descriptions inside Google's snippet length (~160 chars), cutting at a word boundary. */
export function clampDescription(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.\-–—]+$/, "")}…`;
}

/** Build consistent Metadata without double brand suffix issues. */
export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  keywords,
  noIndex,
  locales,
}: PageSeoInput): Metadata {
  description = clampDescription(description);
  const canonical = getCanonicalPath(locale, path);
  const absoluteUrl = getAbsoluteCanonical(locale, path);
  // Strip trailing "| XCLER" if present — layout template adds brand.
  const cleanTitle = title.replace(/\s*\|\s*XCLER\s*$/i, "").trim();

  const isMonolingual = locales?.length === 1;

  return {
    title: fitTitle(cleanTitle),
    description,
    keywords,
    alternates: {
      canonical,
      languages: getLanguageAlternates(path, { locales }),
    },
    openGraph: {
      title: cleanTitle,
      description,
      url: absoluteUrl,
      type: "website",
      locale: getOpenGraphLocale(locale),
      alternateLocale: isMonolingual ? undefined : getAlternateOpenGraphLocale(locale),
      siteName: "XCLER",
      images: [
        {
          url: "/og-image-v2.webp",
          width: 1200,
          height: 630,
          alt: "XCLER — AI Automation for Chatbots, Agents & Workflows",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: cleanTitle,
      description,
      images: ["/og-image-v2.webp"],
    },
    // Index/follow defaults live once in the root layout; pages only override to noindex.
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
