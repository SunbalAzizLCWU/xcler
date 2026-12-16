import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/seo/JsonLd";
import { GeoHubPage } from "@/components/geo/GeoHubPage";
import { dachHub, GEO_HUB_LOCALES, GEO_HUB_UPDATED, getGeoPlacesByMarket, type GeoLocale } from "@/data/geo";
import { buildHubGraph } from "@/components/geo/hubSchema";
import { buildPageMetadata } from "@/lib/seoMeta";

type Params = Promise<{ locale: string }>;
const PATH = "/regions/dach";

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale: GeoLocale = localeParam === "en" ? "en" : "de";
  const content = dachHub[locale];
  return buildPageMetadata({
    locale,
    path: PATH,
    title: content.metaTitle,
    description: content.metaDescription,
    locales: GEO_HUB_LOCALES.dach,
  });
}

export default async function DachHubPage({ params }: { params: Params }) {
  const { locale: localeParam } = await params;
  setRequestLocale(localeParam);
  const locale: GeoLocale = localeParam === "en" ? "en" : "de";
  if (!GEO_HUB_LOCALES.dach.includes(locale)) notFound();
  const content = dachHub[locale];
  const places = getGeoPlacesByMarket("dach");
  const de = locale === "de";
  const groups = [
    { heading: de ? "Deutschland" : "Germany", places: places.filter((p) => p.area.containedIn.name === "Germany") },
    { heading: de ? "Österreich" : "Austria", places: places.filter((p) => p.area.containedIn.name === "Austria") },
    { heading: de ? "Schweiz" : "Switzerland", places: places.filter((p) => p.area.containedIn.name === "Switzerland") },
  ];

  const graph = buildHubGraph({
    locale,
    path: PATH,
    content,
    places,
    dateModified: GEO_HUB_UPDATED,
    areaServed: [
      { "@type": "Country", name: "Germany" },
      { "@type": "Country", name: "Austria" },
      { "@type": "Country", name: "Switzerland" },
    ],
  });

  return (
    <>
      <JsonLd id={`page-graph-geo-dach-${locale}`} data={graph} />
      <GeoHubPage
        content={content}
        locale={locale}
        groups={groups}
        related={locale === "en" ? [{ href: "/regions/usa", label: "United States" }] : []}
      />
    </>
  );
}
