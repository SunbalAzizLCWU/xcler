import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { JsonLd } from "@/components/seo/JsonLd";
import { GeoHubPage } from "@/components/geo/GeoHubPage";
import { GEO_HUB_LOCALES, GEO_HUB_UPDATED, getGeoPlacesByMarket, usHub } from "@/data/geo";
import { buildHubGraph } from "@/components/geo/hubSchema";
import { buildPageMetadata } from "@/lib/seoMeta";

type Params = Promise<{ locale: string }>;
const PATH = "/regions/usa";

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "en") return {};
  return buildPageMetadata({
    locale: "en",
    path: PATH,
    title: usHub.metaTitle,
    description: usHub.metaDescription,
    locales: GEO_HUB_LOCALES.usa,
  });
}

/** English-only hub: the German URL variant is a 404 and is never linked. */
export default async function UsaHubPage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (locale !== "en") notFound();

  const places = getGeoPlacesByMarket("us");
  const inState = (state: string) => places.filter((p) => p.slug === state || p.parent === state);
  const groups = [
    { heading: "Florida", places: inState("florida") },
    { heading: "California", places: inState("california") },
    { heading: "Other major markets", places: places.filter((p) => p.kind === "city" && !p.parent) },
  ];

  const graph = buildHubGraph({
    locale: "en",
    path: PATH,
    content: usHub,
    places,
    dateModified: GEO_HUB_UPDATED,
    areaServed: [{ "@type": "Country", name: "United States" }],
  });

  return (
    <>
      <JsonLd id="page-graph-geo-usa-en" data={graph} />
      <GeoHubPage
        content={usHub}
        locale="en"
        groups={groups}
        related={[{ href: "/regions/dach", label: "Germany, Austria & Switzerland (DACH)" }]}
      />
    </>
  );
}
