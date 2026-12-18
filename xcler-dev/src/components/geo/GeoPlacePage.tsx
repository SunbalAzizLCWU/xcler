import { Link } from "@/navigation";
import { getGeoPlace, type GeoLocale, type GeoPlace } from "@/data/geo";
import { getGeoAnswer, getGeoFacts } from "@/data/geo/facts";
import {
  SERVICE_LABELS,
  resolveBlogPosts,
  resolveCaseStudies,
  resolvePlaces,
  type ResolvedLink,
} from "@/components/geo/geoLinks";

const UI = {
  de: {
    hubDach: "KI-Agentur DACH",
    hubUsa: "USA",
    services: "Passende Leistungen",
    work: "Ausgewählte Projekte",
    reading: "Weiterlesen im Blog",
    nearby: "Weitere Regionen",
    cities: "Städte in diesem Bundesstaat",
    faq: "Häufige Fragen",
    ctaHeading: "Prozess besprechen, Pilot planen",
    ctaBody: "Im kostenlosen Erstgespräch analysieren wir einen konkreten Prozess und schlagen einen klar abgegrenzten Pilot vor.",
    ctaButton: "Erstgespräch vereinbaren",
    pricing: "Preise ansehen",
  },
  en: {
    hubDach: "DACH",
    hubUsa: "United States",
    services: "Relevant services",
    work: "Selected case studies",
    reading: "Further reading",
    nearby: "Other markets",
    cities: "Cities in this state",
    faq: "Frequently asked questions",
    ctaHeading: "Map one process, plan a pilot",
    ctaBody: "In a free discovery call we look at one concrete process and propose a scoped pilot with a measurable goal.",
    ctaButton: "Book a discovery call",
    pricing: "See pricing",
  },
} as const;

function LinkItem({ item }: { item: ResolvedLink }) {
  const className = "text-sage underline-offset-4 hover:underline";
  switch (item.kind) {
    case "static":
      return (
        <Link href={item.href} className={className}>
          {item.label}
        </Link>
      );
    case "work":
      return (
        <>
          <Link href={{ pathname: "/work/[slug]", params: { slug: item.slug } }} className={className}>
            {item.label}
          </Link>
          <span className="block text-sm text-cream/50">{item.sub}</span>
        </>
      );
    case "blog":
      return (
        <Link href={{ pathname: "/blog/[slug]", params: { slug: item.slug } }} className={className}>
          {item.label}
        </Link>
      );
    case "region":
      return (
        <Link href={{ pathname: "/regions/[city]", params: { city: item.slug } }} className={className}>
          {item.label}
        </Link>
      );
  }
}

function LinkList({ heading, id, items }: { heading: string; id: string; items: ResolvedLink[] }) {
  if (!items.length) return null;
  return (
    <nav aria-labelledby={id} className="panel p-6">
      <h2 id={id} className="font-heading text-lg font-semibold text-cream">
        {heading}
      </h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={`${item.kind}-${"slug" in item ? item.slug : item.href}`}>
            <LinkItem item={item} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function GeoPlacePage({ place, locale }: { place: GeoPlace; locale: GeoLocale }) {
  const c = place.content[locale]!;
  const ui = UI[locale];
  const parent = place.parent ? getGeoPlace(place.parent) : undefined;
  const parentName = parent?.name[locale] ?? parent?.name.en;
  const hubHref = place.market === "dach" ? ("/regions/dach" as const) : ("/regions/usa" as const);
  const hubLabel = place.market === "dach" ? ui.hubDach : ui.hubUsa;
  const answer = getGeoAnswer(place, locale);
  const facts = getGeoFacts(place, locale);

  const services: ResolvedLink[] = place.services.map((href) => ({
    kind: "static",
    href,
    label: SERVICE_LABELS[href][locale],
  }));
  const work = resolveCaseStudies(place, locale);
  const posts = resolveBlogPosts(place.blogEn, locale);
  const nearby = resolvePlaces(place.nearby, locale);
  const children = place.kind === "state"
    ? resolvePlaces(place.nearby, locale)
    : [];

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
            <li>
              <Link href={hubHref} className="hover:text-sage">
                {hubLabel}
              </Link>
            </li>
            {parent && parentName ? (
              <>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={{ pathname: "/regions/[city]", params: { city: parent.slug } }} className="hover:text-sage">
                    {parentName}
                  </Link>
                </li>
              </>
            ) : null}
            <li aria-hidden="true">/</li>
            <li className="text-cream/70">{place.name[locale]}</li>
          </ol>
        </nav>

        <p className="font-mono text-xs uppercase tracking-[0.25em] text-sage">{c.eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-heading text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
          {c.h1}
        </h1>
        <p className="mt-8 max-w-3xl text-lg font-medium leading-relaxed text-cream/90">{answer}</p>
        <div className="mt-4 max-w-3xl space-y-4 text-lg leading-relaxed text-cream/75">
          {c.intro.map((p) => (
            <p key={p.slice(0, 32)}>{p}</p>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/contact" className="btn-signal">
            {ui.ctaButton}
            <span aria-hidden="true">→</span>
          </Link>
          <Link href="/pricing" className="inline-flex items-center px-2 text-sm text-cream/70 underline-offset-4 hover:text-cream hover:underline">
            {ui.pricing}
          </Link>
        </div>

        <section aria-labelledby="geo-facts" className="panel mt-14 max-w-4xl p-6 md:p-8">
          <h2 id="geo-facts" className="font-heading text-2xl font-bold">
            {facts.heading}
          </h2>
          <dl className="mt-5 divide-y divide-cream/10">
            {facts.rows.map((row) => (
              <div key={row.label} className="grid gap-1 py-3 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
                <dt className="font-mono text-xs uppercase tracking-[0.15em] text-sage">{row.label}</dt>
                <dd className="text-cream/75">{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-20 grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="min-w-0 space-y-16">
            <section aria-labelledby="geo-market">
              <h2 id="geo-market" className="font-heading text-3xl font-bold md:text-4xl">
                {c.marketHeading}
              </h2>
              <div className="mt-5 space-y-4 leading-relaxed text-cream/70">
                {c.market.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="geo-industries">
              <h2 id="geo-industries" className="font-heading text-3xl font-bold md:text-4xl">
                {c.industriesHeading}
              </h2>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {c.industries.map((item) => (
                  <div key={item.title} className="panel p-6">
                    <h3 className="font-heading text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3 leading-relaxed text-cream/65">{item.body}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="geo-usecases">
              <h2 id="geo-usecases" className="font-heading text-3xl font-bold md:text-4xl">
                {c.useCasesHeading}
              </h2>
              <ol className="mt-6 space-y-5">
                {c.useCases.map((item, index) => (
                  <li key={item.title} className="panel p-6">
                    <span className="font-mono text-xs text-sage">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 font-heading text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3 leading-relaxed text-cream/65">{item.body}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="geo-compliance">
              <h2 id="geo-compliance" className="font-heading text-3xl font-bold md:text-4xl">
                {c.complianceHeading}
              </h2>
              <div className="mt-5 space-y-4 leading-relaxed text-cream/70">
                {c.compliance.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="geo-delivery">
              <h2 id="geo-delivery" className="font-heading text-3xl font-bold md:text-4xl">
                {c.deliveryHeading}
              </h2>
              <div className="mt-5 space-y-4 leading-relaxed text-cream/70">
                {c.delivery.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="geo-faq">
              <h2 id="geo-faq" className="font-heading text-3xl font-bold md:text-4xl">
                {ui.faq}
              </h2>
              <div className="mt-6 space-y-5">
                {c.faq.map((item) => (
                  <div key={item.question} className="panel p-6">
                    <h3 className="font-heading text-lg font-semibold">{item.question}</h3>
                    <p className="mt-3 leading-relaxed text-cream/65">{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="min-w-0 space-y-6 lg:sticky lg:top-28 lg:self-start">
            {children.length ? <LinkList heading={ui.cities} id="geo-cities" items={children} /> : null}
            <LinkList heading={ui.services} id="geo-services" items={services} />
            <LinkList heading={ui.work} id="geo-work" items={work} />
            <LinkList heading={ui.reading} id="geo-reading" items={posts} />
            {place.kind === "city" ? <LinkList heading={ui.nearby} id="geo-nearby" items={nearby} /> : null}
          </aside>
        </div>

        <div className="mt-20 border border-cream/10 bg-gradient-to-br from-charcoal to-richblack p-8 text-center md:p-10">
          <h2 className="font-heading text-3xl font-bold">{ui.ctaHeading}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-cream/60">{ui.ctaBody}</p>
          <Link href="/contact" className="btn-signal mt-8">
            {ui.ctaButton}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
