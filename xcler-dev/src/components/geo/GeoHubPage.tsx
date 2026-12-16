import { getPathname, Link } from "@/navigation";
import { geoPlaceHasLocale, type GeoHubContent, type GeoLocale, type GeoPlace } from "@/data/geo";
import { SERVICE_LABELS } from "@/components/geo/geoLinks";
import type { GeoServiceKey } from "@/data/geo/types";

export type HubGroup = { heading: string; places: GeoPlace[] };

const UI = {
  de: { faq: "Häufige Fragen", services: "Leistungen", cta: "Erstgespräch vereinbaren", inGerman: "Deutsch", inEnglish: "English" },
  en: { faq: "Frequently asked questions", services: "Services", cta: "Book a discovery call", inGerman: "in German", inEnglish: "English" },
} as const;

const HUB_SERVICES: GeoServiceKey[] = [
  "/services/ai-automation",
  "/services/ai-chatbots-agents",
  "/services/workflow-automation",
  "/services/web-development",
  "/services/app-development",
];

function PlaceLink({ place, locale }: { place: GeoPlace; locale: GeoLocale }) {
  const intro = (loc: GeoLocale) => place.content[loc]?.eyebrow;
  if (geoPlaceHasLocale(place, locale)) {
    return (
      <Link
        href={{ pathname: "/regions/[city]", params: { city: place.slug } }}
        className="panel panel-hover block h-full p-5"
      >
        <span className="font-heading text-lg font-semibold text-cream">{place.name[locale]}</span>
        <span className="mt-1 block text-sm text-cream/55">{intro(locale)}</span>
      </Link>
    );
  }
  // Only a page in the other language exists: link to it explicitly and say so (no locale prop on Link,
  // which would force a redirecting /de/ prefix).
  const other: GeoLocale = locale === "en" ? "de" : "en";
  if (!geoPlaceHasLocale(place, other)) return null;
  const href = getPathname({ locale: other, href: { pathname: "/regions/[city]", params: { city: place.slug } } });
  return (
    <a href={href} hrefLang={other} className="panel panel-hover block h-full p-5">
      <span className="font-heading text-lg font-semibold text-cream" lang={other}>
        {place.name[other] ?? place.name.en}
      </span>
      <span className="mt-1 block text-sm text-cream/55">
        {other === "de" ? UI[locale].inGerman : UI[locale].inEnglish}
      </span>
    </a>
  );
}

export function GeoHubPage({
  content,
  locale,
  groups,
  related = [],
}: {
  content: GeoHubContent;
  locale: GeoLocale;
  groups: HubGroup[];
  related?: { href: "/regions/dach" | "/regions/usa"; label: string }[];
}) {
  const ui = UI[locale];
  return (
    <section className="section-padding pt-32">
      <div className="container-custom">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-cream/45">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-sage">
                XCLER
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-cream/70">{content.h1}</li>
          </ol>
        </nav>

        <p className="font-mono text-xs uppercase tracking-[0.25em] text-sage">{content.eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-heading text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
          {content.h1}
        </h1>
        <div className="mt-8 max-w-3xl space-y-4 text-lg leading-relaxed text-cream/75">
          {content.intro.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>

        <section aria-labelledby="hub-places" className="mt-16">
          <h2 id="hub-places" className="font-heading text-3xl font-bold md:text-4xl">
            {content.placesHeading}
          </h2>
          <div className="mt-8 space-y-10">
            {groups.map((group) => (
              <div key={group.heading}>
                <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-cream/50">{group.heading}</h3>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {group.places.map((place) => (
                    <li key={place.slug}>
                      <PlaceLink place={place} locale={locale} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-20 grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="min-w-0 space-y-14">
            {content.sections.map((section, index) => (
              <section key={section.heading} aria-labelledby={`hub-section-${index}`}>
                <h2 id={`hub-section-${index}`} className="font-heading text-3xl font-bold md:text-4xl">
                  {section.heading}
                </h2>
                <div className="mt-5 space-y-4 leading-relaxed text-cream/70">
                  {section.paragraphs.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                </div>
              </section>
            ))}

            <section aria-labelledby="hub-faq">
              <h2 id="hub-faq" className="font-heading text-3xl font-bold md:text-4xl">
                {ui.faq}
              </h2>
              <div className="mt-6 space-y-5">
                {content.faq.map((item) => (
                  <div key={item.question} className="panel p-6">
                    <h3 className="font-heading text-lg font-semibold">{item.question}</h3>
                    <p className="mt-3 leading-relaxed text-cream/65">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
          <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <nav aria-labelledby="hub-services" className="panel p-6">
              <h2 id="hub-services" className="font-heading text-lg font-semibold">
                {ui.services}
              </h2>
              <ul className="mt-4 space-y-3">
                {HUB_SERVICES.map((href) => (
                  <li key={href}>
                    <Link href={href} className="text-sage underline-offset-4 hover:underline">
                      {SERVICE_LABELS[href][locale]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            {related.length ? (
              <nav aria-labelledby="hub-related" className="panel mt-6 p-6">
                <h2 id="hub-related" className="font-heading text-lg font-semibold">
                  {locale === "de" ? "Weitere Märkte" : "Other markets"}
                </h2>
                <ul className="mt-4 space-y-3">
                  {related.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="text-sage underline-offset-4 hover:underline">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
          </aside>
        </div>

        <div className="mt-20 text-center">
          <Link href="/contact" className="btn-signal">
            {ui.cta}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
