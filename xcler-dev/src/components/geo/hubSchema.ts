import { geoPlaceHasLocale, type GeoHubContent, type GeoLocale, type GeoPlace } from "@/data/geo";
import { getAbsoluteCanonical } from "@/lib/canonical";
import { buildPageLinkedDataGraph } from "@/lib/pageLinkedData";
import { getFaqSchema, ORG_ID } from "@/lib/structuredData";

export function buildHubGraph({
  locale,
  path,
  content,
  places,
  dateModified,
  areaServed,
}: {
  locale: GeoLocale;
  path: string;
  content: GeoHubContent;
  places: GeoPlace[];
  dateModified: string;
  areaServed: Record<string, string>[];
}) {
  const url = getAbsoluteCanonical(locale, path);
  const listed = places.filter((p) => geoPlaceHasLocale(p, locale));
  const service = {
    "@type": "Service",
    "@id": `${url}#service`,
    name: content.h1,
    description: content.metaDescription,
    provider: { "@id": ORG_ID },
    areaServed,
    url,
  };
  const itemList = {
    "@type": "ItemList",
    "@id": `${url}#markets`,
    name: content.placesHeading,
    itemListElement: listed.map((place, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: place.name[locale] ?? place.slug,
      url: getAbsoluteCanonical(locale, `/regions/${place.slug}`),
    })),
  };
  const { "@context": _ctx, ...faq } = getFaqSchema(locale, content.faq, path);
  void _ctx;

  return buildPageLinkedDataGraph({
    locale,
    path,
    name: content.metaTitle,
    description: content.metaDescription,
    dateModified,
    breadcrumbs: [
      { name: "XCLER", path: "/" },
      { name: content.h1, path },
    ],
    entities: [service, itemList, faq],
  });
}
