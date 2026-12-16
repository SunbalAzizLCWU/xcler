"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLocale } from "next-intl";
import { useParams } from "next/navigation";
import { getPathname, usePathname } from "@/navigation";

type Locale = "en" | "de";
const LOCALES: Locale[] = ["de", "en"];

export type BlogSlugPairs = Record<string, { en: string; de: string }>;
/** Locales each geo page (/regions/[city]) exists in. */
export type GeoLocaleMap = Record<string, Locale[]>;

const LABELS: Record<Locale, string> = {
  de: "Deutsch",
  en: "English",
};

/**
 * Language switch rendered as real links (<a href>), not buttons + client routing.
 *
 * - Works before hydration (slow mobile connections) because it is a plain link.
 * - Always does a full document load, so the server renders the new language from scratch
 *   instead of reusing a cached client-router payload.
 * - Blog posts have different slugs per language. The layout passes the slug pairs so the link points
 *   straight at the counterpart post (no redirect). As a fallback the page's <link rel="alternate">
 *   tags are read after mount, and the blog route redirects a foreign slug on the server.
 */
export function LanguageSwitcher({
  blogSlugPairs = {},
  geoLocales = {},
}: {
  blogSlugPairs?: BlogSlugPairs;
  geoLocales?: GeoLocaleMap;
}) {
  const locale = (useLocale() === "en" ? "en" : "de") as Locale;
  const pathname = usePathname();
  const params = useParams();
  const [pending, setPending] = useState<Locale | null>(null);
  const [alternates, setAlternates] = useState<Partial<Record<Locale, string>>>({});

  useEffect(() => {
    if (pathname !== "/blog/[slug]") {
      setAlternates({});
      return;
    }
    const found: Partial<Record<Locale, string>> = {};
    for (const item of LOCALES) {
      const link = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${item}"]`);
      if (link?.href) {
        const url = new URL(link.href);
        found[item] = `${url.pathname}${url.search}`;
      }
    }
    setAlternates(found);
  }, [pathname, params]);

  const hrefFor = (target: Locale): string => {
    const routeParams: Record<string, string> = {};
    for (const [key, value] of Object.entries(params ?? {})) {
      if (key === "locale" || typeof value !== "string") continue;
      routeParams[key] = value;
    }

    // During static rendering next-intl can return the concrete internal path (e.g. "/work/aegisflow")
    // instead of the route template; rebuild the template so getPathname can localize it.
    let routeKey: string = pathname;
    if (!routeKey.includes("[")) {
      for (const [key, value] of Object.entries(routeParams)) {
        routeKey = routeKey.replace(new RegExp(`/${value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=/|$)`), `/[${key}]`);
      }
    }

    // Geo pages are not all bilingual (US pages are English-only, most DACH cities German-only).
    // Never link to a missing variant: fall back to the closest page in the target language.
    const geoFallback = target === "en" ? getPathname({ locale: "en", href: "/regions/dach" }) : "/";
    if (routeKey === "/regions/usa" && target === "de") return geoFallback;
    if (routeKey === "/regions/[city]" && routeParams.city) {
      const available = geoLocales[routeParams.city] ?? [];
      if (!available.includes(target)) return geoFallback;
    }

    if (routeKey === "/blog/[slug]" && routeParams.slug) {
      const pair = blogSlugPairs[routeParams.slug];
      if (pair) routeParams.slug = pair[target];
      else if (alternates[target]) return alternates[target]!;
    }

    try {
      const href = Object.keys(routeParams).length
        ? ({ pathname: routeKey, params: routeParams } as never)
        : (pathname as never);
      return getPathname({ locale: target, href });
    } catch {
      return target === "en" ? "/en" : "/";
    }
  };

  const activeIndex = Math.max(0, LOCALES.indexOf(locale));

  return (
    <nav
      aria-label={locale === "de" ? "Sprache wählen" : "Choose language"}
      className="relative inline-grid shrink-0 grid-cols-2 border border-cream/15 bg-charcoal/70 p-0.5 backdrop-blur-md sm:p-1"
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] bg-sage sm:inset-y-1 sm:left-1 sm:w-[calc(50%-4px)]"
        initial={false}
        animate={{ x: `${activeIndex * 100}%` }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
      />

      {LOCALES.map((item) => {
        const isActive = item === locale;
        return (
          <a
            key={item}
            href={hrefFor(item)}
            hrefLang={item}
            lang={item}
            onClick={(event) => {
              if (isActive) {
                event.preventDefault();
                return;
              }
              setPending(item);
            }}
            className={`relative z-10 inline-flex h-8 w-10 touch-manipulation items-center justify-center font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors sm:w-[50px] sm:text-[11px] ${
              isActive ? "text-richblack" : "text-cream/70 hover:text-cream"
            } ${pending === item ? "animate-pulse" : ""}`}
            aria-current={isActive ? "page" : undefined}
            aria-label={LABELS[item]}
            title={LABELS[item]}
          >
            {item}
          </a>
        );
      })}
    </nav>
  );
}
