import type { Metadata } from "next";
import type { ComponentProps } from "react";
import dynamic from "next/dynamic";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { SeoAnswerBlock } from "@/components/seo/SeoAnswerBlock";
import { RegionLinks } from "@/components/geo/RegionLinks";
import { buildPageLinkedDataGraph } from "@/lib/pageLinkedData";
import { buildPageMetadata } from "@/lib/seoMeta";
import { HeroSection } from "@/components/sections/HeroSection";
import { LogoMarquee } from "@/components/sections/LogoMarquee";
import { WorkSection } from "@/components/sections/WorkSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { PracticesSection } from "@/components/sections/PracticesSection";
import { StatsSection } from "@/components/sections/StatsSection";

const ServicesSection = dynamic(
  () => import("@/components/sections/ServicesSection").then((module) => module.ServicesSection)
);

const TestimonialsSection = dynamic(
  () => import("@/components/sections/TestimonialsSection").then((module) => module.TestimonialsSection)
);

const FAQSection = dynamic(
  () => import("@/components/sections/FAQSection").then((module) => module.FAQSection)
);

const ContactSection = dynamic(
  () => import("@/components/sections/ContactSection").then((module) => module.ContactSection)
);

type LocalizedHref = ComponentProps<typeof Link>["href"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return buildPageMetadata({
    locale,
    path: "/",
    title: t("homeTitle"),
    description: t("homeDescription"),
    keywords:
      locale === "en"
        ? [
            "AI automation agency Germany",
            "AI chatbot agency Germany",
            "RAG chatbot agency",
            "n8n automation agency",
            "Make.com agency",
            "workflow automation agency",
            "Next.js development agency",
            "Shopify agency Germany",
          ]
        : [
            "KI-Automatisierungsagentur Deutschland",
            "KI Automatisierung Agentur",
            "KI-Chatbot Agentur",
            "KI Agenten Agentur",
            "n8n Agentur Deutschland",
            "Make.com Agentur",
            "Workflow Automatisierung Agentur",
            "Webentwicklung Agentur",
            "Shopify Agentur Deutschland",
            "WordPress Agentur Deutschland",
          ],
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const resolvedLocale = locale === "en" ? "en" : "de";
  const tHomeSeo = await getTranslations({ locale, namespace: "HomeSeo" });
  const tMeta = await getTranslations({ locale, namespace: "Metadata" });

  const pillars = tHomeSeo.raw("pillars") as Record<
    string,
    { title: string; body: string; href: string; cta: string }
  >;

  const getRaw = <T,>(key: string, fallback: T): T => {
    try {
      return tHomeSeo.raw(key) as T;
    } catch {
      return fallback;
    }
  };

  const answerHeading = getRaw(
    "answerHeading",
    resolvedLocale === "de"
      ? "Was bietet XCLER für KI und Automatisierung?"
      : "What does XCLER offer for AI and automation?"
  );
  const citablePassage = getRaw("citablePassage", tHomeSeo("intro"));
  const listTitle = getRaw("listTitle", resolvedLocale === "de" ? "Leistungen" : "Services");
  const listItems = getRaw<string[]>("listItems", []);

  const pageGraph = buildPageLinkedDataGraph({
    locale: resolvedLocale,
    path: "/",
    name: tMeta("homeTitle"),
    description: tMeta("homeDescription"),
    breadcrumbs: [{ name: "XCLER", path: "/" }],
  });

  return (
    <>
      <JsonLd id={`page-graph-home-${locale}`} data={pageGraph} />
      <HeroSection locale={locale} />
      <section className="section-padding pt-10" aria-labelledby="homepage-seo-pillars">
        <div className="container-custom">
          <SeoAnswerBlock
            headingId="home-ai-automation-answer"
            heading={answerHeading}
            lede={tHomeSeo("intro")}
            citablePassage={citablePassage}
            listTitle={listTitle}
            listItems={listItems}
            tableCaption={resolvedLocale === "de" ? "Fokusmärkte" : "Focus markets"}
            tableRows={[
              {
                label: "DACH",
                value:
                  resolvedLocale === "de"
                    ? "Berlin, München, Hamburg, Frankfurt, Köln, Stuttgart, Düsseldorf, Wien, Zürich"
                    : "Berlin, Munich, Hamburg, Frankfurt, Cologne, Stuttgart, Düsseldorf, Vienna, Zurich",
              },
              {
                label: resolvedLocale === "de" ? "Benelux" : "Benelux",
                value:
                  resolvedLocale === "de"
                    ? "Amsterdam, Rotterdam, Utrecht, Den Haag, Brüssel (remote)"
                    : "Amsterdam, Rotterdam, Utrecht, The Hague, Brussels (remote)",
              },
              {
                label: "US",
                value: "Florida, California, New York, Texas, Illinois, Washington, Massachusetts (remote delivery)",
              },
              {
                label: resolvedLocale === "de" ? "Priorität" : "Priority",
                value:
                  resolvedLocale === "de"
                    ? "KI-Chatbots & Workflow-Automatisierung"
                    : "AI chatbots & workflow automation",
              },
            ]}
            numericClaims={
              resolvedLocale === "de"
                ? [
                    "3+ Jahre Erfahrung.",
                    "50+ gelieferte Projekte.",
                    "Antwort innerhalb von 24 Stunden an Werktagen.",
                    "6 Branchen betreut.",
                  ]
                : [
                    "3+ years experience.",
                    "50+ projects delivered.",
                    "Replies within 24 hours on business days.",
                    "6 industries served.",
                  ]
            }
            citationQuote={
              resolvedLocale === "de"
                ? "Next.js Dokumentation beschreibt App Router und Performance-Muster für moderne Webplattformen."
                : "Next.js documentation describes App Router and performance patterns for modern web platforms."
            }
            citationHref="https://nextjs.org/docs"
            citationLabel="nextjs.org/docs"
          />

          <RegionLinks locale={locale} />

          <div className="mb-6 mt-16 flex items-center gap-4">
            <div className="line-decoration" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-stone-light">
              {tHomeSeo("eyebrow")}
            </span>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {Object.entries(pillars).map(([key, pillar], index) => (
              <article
                key={key}
                className="panel panel-hover p-6"
              >
                <h2
                  id={index === 0 ? "homepage-seo-pillars" : `home-pillar-${key}`}
                  className="font-heading text-2xl font-semibold tracking-tight text-cream"
                >
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-cream/75">
                  {pillar.body}
                </p>
                <Link
                  href={pillar.href as LocalizedHref}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-sage transition-all hover:gap-3"
                >
                  {pillar.cta}
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <LogoMarquee />
      <ServicesSection />
      <StatsSection />
      <WorkSection locale={locale} />
      <ProcessSection locale={locale} />
      <PracticesSection locale={locale} />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
