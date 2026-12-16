import { Link } from "@/navigation";
import { geoPlaceHasLocale, getGeoPlace } from "@/data/geo";

const SETS = {
  de: {
    heading: "KI-Agentur in Ihrer Region",
    lede: "Wir arbeiten remote von Lahore (Pakistan) aus für Unternehmen in Deutschland, Österreich und der Schweiz. Auf den Regionsseiten zeigen wir Branchen, Anwendungsfälle und rechtliche Rahmenbedingungen vor Ort.",
    hub: { href: "/regions/dach" as const, label: "Alle DACH-Regionen" },
    slugs: ["berlin", "muenchen", "hamburg", "frankfurt", "koeln", "stuttgart", "duesseldorf", "wien", "zuerich"],
  },
  en: {
    heading: "Where we work",
    lede: "We deliver remotely from Lahore, Pakistan, for companies across the United States and the DACH region. Each market page covers local industries, use cases and the privacy rules we design for.",
    hub: { href: "/regions/usa" as const, label: "All US markets" },
    slugs: ["florida", "miami", "california", "san-francisco", "los-angeles", "new-york", "austin", "chicago", "berlin", "zuerich"],
  },
} as const;

/** Contextual links from service pages into the geo landing pages (only pages that exist in this language). */
export function RegionLinks({ locale }: { locale: string }) {
  const lang = locale === "en" ? "en" : "de";
  const set = SETS[lang];
  const places = set.slugs.flatMap((slug) => {
    const place = getGeoPlace(slug);
    return place && geoPlaceHasLocale(place, lang) ? [{ slug, label: place.name[lang] ?? slug }] : [];
  });

  return (
    <nav aria-labelledby="region-links" className="mt-16 border-t border-cream/10 pt-10">
      <h2 id="region-links" className="font-heading text-2xl font-bold">
        {set.heading}
      </h2>
      <p className="mt-3 max-w-3xl text-cream/65">{set.lede}</p>
      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
        {places.map((place) => (
          <li key={place.slug}>
            <Link
              href={{ pathname: "/regions/[city]", params: { city: place.slug } }}
              className="text-sm text-sage underline-offset-4 hover:underline"
            >
              {place.label}
            </Link>
          </li>
        ))}
        <li>
          <Link href={set.hub.href} className="text-sm text-cream/80 underline-offset-4 hover:underline">
            {set.hub.label} →
          </Link>
        </li>
      </ul>
    </nav>
  );
}
