import type { Metadata } from "next";
import { PageGuide } from "@/components/sections/PageGuide";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/navigation";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { PracticesSection } from "@/components/sections/PracticesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { buildPageMetadata } from "@/lib/seoMeta";
import { buildPageLinkedDataGraph } from "@/lib/pageLinkedData";
import { getFaqSchema } from "@/lib/structuredData";

type Fact = { label: string; value: string };
type TitledText = { title: string; description: string };
type FaqItem = { question: string; answer: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "AboutPage" });

  return buildPageMetadata({
    locale,
    path: "/about",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const resolvedLocale = locale === "en" ? "en" : "de";
  const t = await getTranslations({ locale, namespace: "AboutPage" });

  const facts = t.raw("facts") as Fact[];
  const missionPoints = t.raw("missionPoints") as TitledText[];
  const values = t.raw("values") as TitledText[];
  const industries = t.raw("industries") as string[];
  const faq = t.raw("faq") as FaqItem[];

  const { "@context": _ctx, ...faqNode } = getFaqSchema(resolvedLocale, faq, "/about") as Record<
    string,
    unknown
  > & { "@context"?: string };
  void _ctx;

  const pageGraph = buildPageLinkedDataGraph({
    locale: resolvedLocale,
    path: "/about",
    name: t("metaTitle"),
    description: t("metaDescription"),
    breadcrumbs: [
      { name: "XCLER", path: "/" },
      { name: resolvedLocale === "de" ? "Über uns" : "About", path: "/about" },
    ],
    entities: [faqNode],
  });

  return (
    <>
      <JsonLd id={`page-graph-about-${locale}`} data={pageGraph} />

      {/* Hero */}
      <section className="section-padding pt-32">
        <div className="container-custom">
          <AnimatedSection>
            <div className="max-w-4xl">
              <div className="mb-4 flex items-center gap-4">
                <div className="line-decoration" />
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-stone-light">
                  {t("eyebrow")}
                </span>
              </div>
              <h1 className="font-heading text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                {t("heroTitleLine1")}
                <br />
                <span className="text-gradient-signal">{t("heroTitleLine2")}</span>
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-cream/70">{t("mission")}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-signal">
                  {t("ctaPrimary")}
                  <span aria-hidden="true">→</span>
                </Link>
                <Link href="/work" className="btn-ghost">
                  {t("ctaSecondary")}
                </Link>
              </div>
            </div>
          </AnimatedSection>

          {/* At a glance */}
          <AnimatedSection>
            <div className="mt-20">
              <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-cream/45">{t("factsHeading")}</h2>
              <dl className="mt-6 grid grid-cols-1 border-l border-t border-cream/10 sm:grid-cols-2 lg:grid-cols-3">
                {facts.map((fact) => (
                  <div key={fact.label} className="border-b border-r border-cream/10 p-6">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-sage">{fact.label}</dt>
                    <dd className="mt-2 font-heading text-lg font-semibold text-cream">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Why XCLER */}
      <section className="section-padding" aria-labelledby="about-why">
        <div className="container-custom">
          <AnimatedSection>
            <h2 id="about-why" className="max-w-3xl font-heading text-3xl font-bold tracking-tight md:text-5xl">
              {t("missionHeading")}
            </h2>
          </AnimatedSection>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {missionPoints.map((point, i) => (
              <AnimatedSection key={point.title} delay={i * 0.1} className="h-full">
                <article className="panel h-full p-7">
                  <span className="font-mono text-sm text-sage">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 font-heading text-xl font-semibold">{point.title}</h3>
                  <p className="mt-3 leading-relaxed text-cream/70">{point.description}</p>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Practices + standards */}
      <PracticesSection locale={locale} id="about-practices" />

      {/* Principles */}
      <section className="section-padding" aria-labelledby="about-values">
        <div className="container-custom">
          <AnimatedSection>
            <div className="mb-4 flex items-center gap-4">
              <div className="line-decoration" />
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-stone-light">
                {t("valuesEyebrow")}
              </span>
            </div>
            <h2 id="about-values" className="font-heading text-3xl font-bold tracking-tight md:text-5xl">
              {t("valuesHeading")}
            </h2>
          </AnimatedSection>
          <div className="mt-12 grid grid-cols-1 gap-px border border-cream/10 bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 0.08} className="h-full">
                <div className="h-full bg-richblack p-7">
                  <h3 className="font-heading text-xl font-semibold text-sage">{value.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/70">{value.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection locale={locale} />

      {/* Industries */}
      <section className="section-padding" aria-labelledby="about-industries">
        <div className="container-custom">
          <AnimatedSection>
            <h2 id="about-industries" className="font-heading text-3xl font-bold tracking-tight md:text-5xl">
              {t("industriesHeading")}
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-cream/70">{t("industriesIntro")}</p>
            <ul className="mt-10 flex flex-wrap gap-3">
              {industries.map((industry) => (
                <li
                  key={industry}
                  className="border border-cream/15 bg-cream/5 px-5 py-2.5 font-heading text-sm font-medium text-cream/85"
                >
                  {industry}
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-custom">
          <PageGuide page="about" locale={locale} />
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding" aria-labelledby="about-faq">
        <div className="container-custom max-w-4xl">
          <AnimatedSection>
            <h2 id="about-faq" className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
              {t("faqHeading")}
            </h2>
            <div className="mt-10 space-y-4">
              {faq.map((item) => (
                <details key={item.question} className="panel group p-6 open:border-sage/30">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-heading text-lg font-semibold">
                    <h3>{item.question}</h3>
                    <span
                      className="mt-1 shrink-0 text-sage transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-4 leading-relaxed text-cream/70">{item.answer}</p>
                </details>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding pt-0">
        <div className="container-custom">
          <AnimatedSection>
            <div className="border border-cream/10 bg-gradient-to-br from-charcoal to-richblack p-10 text-center md:p-14">
              <h2 className="font-heading text-3xl font-bold md:text-4xl">{t("ctaHeading")}</h2>
              <p className="mx-auto mt-4 max-w-2xl text-cream/65">{t("ctaDescription")}</p>
              <Link href="/contact" className="btn-signal mt-8">
                {t("ctaButton")}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
