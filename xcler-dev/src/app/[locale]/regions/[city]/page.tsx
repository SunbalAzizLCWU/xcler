import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/seo/JsonLd";
import { GeoPlacePage } from "@/components/geo/GeoPlacePage";
import { SERVICE_LABELS } from "@/components/geo/geoLinks";
import { geoPlaceHasLocale, geoPlaces, getGeoPlace, type GeoLocale } from "@/data/geo";
import { getAbsoluteCanonical } from "@/lib/canonical";
import { buildPageLinkedDataGraph } from "@/lib/pageLinkedData";
import { buildPageMetadata } from "@/lib/seoMeta";
import { getFaqSchema, getGeoServiceSchema } from "@/lib/structuredData";

type Params = Promise<{ locale: string; city: string }>;

// Only the language versions that exist are generated; anything else (e.g. a German URL for a
// US-only page) is a 404 rather than a thin or machine-translated page.
export const dynamicParams = false;

export function generateStaticParams() {
  return geoPlaces.flatMap((place) =>
    (["de", "en"] as GeoLocale[])
      .filter((locale) => geoPlaceHasLocale(place, locale))
      .map((locale) => ({ locale, city: place.slug }))
  );
}

function resolve(localeParam: string, city: string) {
  const locale: GeoLocale = localeParam === "en" ? "en" : "de";
  const place = getGeoPlace(city);
  if (!place || !geoPlaceHasLocale(place, locale)) return null;
  return { locale, place, content: place.content[locale]! };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: localeParam, city } = await params;
  const resolved = resolve(localeParam, city);
  if (!resolved) return {};
  const { locale, place, content } = resolved;
  const locales = (["de", "en"] as GeoLocale[]).filter((l) => geoPlaceHasLocale(place, l));
  return buildPageMetadata({
    locale,
    path: `/regions/${place.slug}`,
    title: content.metaTitle,
    description: content.metaDescription,
    locales,
  });
}

export default async function RegionCityPage({ params }: { params: Params }) {
  const { locale: localeParam, city } = await params;
  setRequestLocale(localeParam);
  const resolved = resolve(localeParam, city);
  if (!resolved) notFound();
  const { locale, place, content } = resolved;

  const path = `/regions/${place.slug}`;
  const url = getAbsoluteCanonical(locale, path);
  const parent = place.parent ? getGeoPlace(place.parent) : undefined;
  const hub = place.market === "dach"
    ? { name: locale === "de" ? "KI-Agentur DACH" : "DACH", path: "/regions/dach" }
    : { name: "United States", path: "/regions/usa" };

  const service = getGeoServiceSchema({
    locale,
    url,
    name: content.h1,
    description: content.metaDescription,
    area: place.area,
    serviceTypes: place.services.map((s) => SERVICE_LABELS[s][locale]),
  });
  const { "@context": _faqContext, ...faq } = getFaqSchema(locale, content.faq, path);
  void _faqContext;

  const graph = buildPageLinkedDataGraph({
    locale,
    path,
    name: content.metaTitle,
    description: content.metaDescription,
    dateModified: place.updatedAt,
    breadcrumbs: [
      { name: "XCLER", path: "/" },
      hub,
      ...(parent ? [{ name: parent.name[locale] ?? parent.name.en ?? parent.slug, path: `/regions/${parent.slug}` }] : []),
      { name: place.name[locale] ?? place.slug, path },
    ],
    entities: [service, faq],
  });

  return (
    <>
      <JsonLd id={`page-graph-geo-${place.slug}-${locale}`} data={graph} />
      <GeoPlacePage place={place} locale={locale} />
    </>
  );
}
