import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/navigation";
import { RegionLinks } from "@/components/geo/RegionLinks";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { SeoAnswerBlock } from "@/components/seo/SeoAnswerBlock";
import { getServiceSchema, getFaqSchema } from "@/lib/structuredData";
import { buildPageLinkedDataGraph } from "@/lib/pageLinkedData";
import { buildPageMetadata } from "@/lib/seoMeta";

type FeatureItem = { title: string; description: string };
type HeroContent = { h1: string; h2: string; paragraph: string };
type ExtraSection = { id: string; heading: string; body: string };
type FaqItem = { question: string; answer: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ServiceAiChatbotsPage" });
  return buildPageMetadata({
    locale,
    path: "/services/ai-chatbots-agents",
    title: t("metaTitle"),
    description: t("metaDescription"),
    keywords: [
      "AI chatbots Germany",
      "AI agents RAG",
      "KI Chatbots Agentur",
      "AI engineering",
      "AI chatbots Netherlands Amsterdam",
      "KI-Chatbots Niederlande",
    ],
  });
}

export default async function AIChatbotsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const resolvedLocale = locale === "en" ? "en" : "de";
  const t = await getTranslations({ locale, namespace: "ServiceAiChatbotsPage" });

  const getRaw = <T,>(key: string, fallback: T): T => {
    try {
      return t.raw(key) as T;
    } catch {
      return fallback;
    }
  };

  const hero = getRaw<HeroContent>("hero", {
    h1: t("metaTitle"),
    h2: t("intro"),
    paragraph: t("intro"),
  });
  const lede = getRaw<string>("seoLede", hero.paragraph);
  const citablePassage = getRaw<string>("citablePassage", hero.paragraph);
  const answerHeading = getRaw<string>(
    "answerHeading",
    resolvedLocale === "de" ? "Wie bauen wir KI-Chatbots und Agenten?" : "How do we build AI chatbots and agents?"
  );
  const listTitle = getRaw<string>("listTitle", "AI engineering");
  const listItems = getRaw<string[]>("listItems", []);
  const coreFeatures = getRaw<FeatureItem[]>("coreFeatures", []);
  const extras = getRaw<ExtraSection[]>("extraSections", []);
  const aeoFaq = getRaw<FaqItem[]>("aeoFaq", []);
  const architectureHighlight = (() => {
    try {
      return t("architectureHighlight");
    } catch {
      return "";
    }
  })();

  const service = getServiceSchema({
    locale: resolvedLocale,
    path: "/services/ai-chatbots-agents",
    name: hero.h1,
    description: t("metaDescription"),
  });
  const faq = aeoFaq.length
    ? getFaqSchema(resolvedLocale, aeoFaq, "/services/ai-chatbots-agents")
    : null;
  const stripContext = (node: Record<string, unknown>) => {
    const { "@context": _c, ...rest } = node;
    void _c;
    return rest;
  };
  const entities = [stripContext(service as Record<string, unknown>)];
  if (faq) entities.push(stripContext(faq as Record<string, unknown>));
  const pageGraph = buildPageLinkedDataGraph({
    locale: resolvedLocale,
    path: "/services/ai-chatbots-agents",
    name: hero.h1,
    description: t("metaDescription"),
    breadcrumbs: [
      { name: "XCLER", path: "/" },
      { name: resolvedLocale === "de" ? "Leistungen" : "Services", path: "/services" },
      { name: hero.h1, path: "/services/ai-chatbots-agents" },
    ],
    entities,
  });

  return (
    <>
      <JsonLd id={`page-graph-ai-${locale}`} data={pageGraph} />

      <section className="section-padding pt-32 relative overflow-hidden">
        <div className="container-custom relative z-10">
          <AnimatedSection>
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-cream/45">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-sage">
                    XCLER
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/services" className="hover:text-sage">
                    {resolvedLocale === "de" ? "Leistungen" : "Services"}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-cream/70">{hero.h1}</li>
              </ol>
            </nav>

            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <h1 className="font-heading text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
                  {hero.h1}
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-relaxed text-cream/70">{lede}</p>
                <div className="mt-4 max-w-3xl text-xl leading-relaxed text-sage">{hero.h2}</div>
              </div>
              <div className="overflow-hidden border border-cream/10 bg-charcoal/50">
                <Image
                  src="/services/ai-chatbots.webp"
                  alt={`${hero.h1} — XCLER AI chatbots and agents service visual`}
                  width={1200}
                  height={675}
                  priority
                  fetchPriority="high"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </AnimatedSection>

          <SeoAnswerBlock
            headingId="ai-answer"
            heading={answerHeading}
            lede={lede}
            citablePassage={citablePassage}
            listTitle={listTitle}
            listItems={listItems}
            tableCaption={resolvedLocale === "de" ? "Leistungsumfang" : "Delivery scope"}
            tableRows={[
              {
                label: resolvedLocale === "de" ? "Fokus" : "Focus",
                value: resolvedLocale === "de" ? "KI-Chatbots, RAG, Agenten" : "AI chatbots, RAG, agents",
              },
              {
                label: resolvedLocale === "de" ? "Regionen" : "Regions",
                value:
                  resolvedLocale === "de"
                    ? "Deutschland, DACH, Niederlande, Belgien, Kalifornien, Florida, Chicago"
                    : "Germany, DACH, Netherlands, Belgium, California, Florida, Chicago",
              },
              {
                label: resolvedLocale === "de" ? "Stack" : "Stack",
                value: "LLMs, RAG, Make.com, n8n, Next.js",
              },
            ]}
            numericClaims={
              resolvedLocale === "de"
                ? [
                    "50+ Projekte mit KI- und Automationsanteilen.",
                    "3+ Jahre Delivery in DACH.",
                    "24 Stunden Ziel-Response in Discovery.",
                    "Jeder Launch mit Monitoring-Hooks.",
                    "6 Branchen mit produktiven Assistenten.",
                  ]
                : [
                    "50+ projects with AI and automation scope.",
                    "3+ years shipping in DACH.",
                    "24 hours target response in discovery.",
                    "Every launch includes monitoring hooks.",
                    "6 industries running production assistants.",
                  ]
            }
            citationQuote={
              resolvedLocale === "de"
                ? "Retrieval-Augmented Generation verbindet Sprachmodelle mit externem Wissen, damit Antworten fundierter bleiben."
                : "Retrieval-augmented generation connects language models with external knowledge so answers stay grounded."
            }
            citationHref="https://docs.langchain.com/docs/concepts/rag/"
            citationLabel="LangChain RAG docs"
          />

          {coreFeatures.length > 0 ? (
            <AnimatedSection>
              <div className="mt-20">
                <h2 id="ai-core-features" className="font-heading text-3xl md:text-4xl font-bold mb-6">
                  {resolvedLocale === "de" ? "Kernfunktionen" : "Core features"}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {coreFeatures.map((item, index) => (
                    <div
                      key={item.title}
                      className="panel panel-hover p-7"
                    >
                      <span className="font-mono text-xs text-sage">{String(index + 1).padStart(2, "0")}</span>
                      <h3 id={`ai-feature-${index}`} className="mt-3 font-heading text-xl font-semibold">
                        {item.title}
                      </h3>
                      <p className="mt-3 leading-relaxed text-cream/65">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ) : null}

          {extras.map((section) => (
            <AnimatedSection key={section.id}>
              <div className="mt-16 max-w-4xl">
                <h2 id={section.id} className="font-heading text-3xl font-bold">
                  {section.heading}
                </h2>
                <p className="mt-4 leading-relaxed text-cream/70">{section.body}</p>
              </div>
            </AnimatedSection>
          ))}

          {architectureHighlight ? (
            <AnimatedSection>
              <div className="panel mt-20 p-8 md:p-10">
                <h2 id="ai-architecture" className="font-heading text-2xl font-semibold md:text-3xl">
                  {resolvedLocale === "de" ? "Technische Architektur" : "Technical architecture"}
                </h2>
                <p className="mt-4 leading-relaxed text-cream/75">{architectureHighlight}</p>
                <p className="mt-6 text-sm text-cream/55">
                  {resolvedLocale === "de" ? (
                    <>
                      Verwandte Leistungen:{" "}
                      <Link href="/services/ai-automation" className="text-sage underline-offset-2 hover:underline">
                        KI-Automatisierungsagentur
                      </Link>
                      {" · "}
                      <Link href="/services/workflow-automation" className="text-sage underline-offset-2 hover:underline">
                        n8n- & Make.com-Agentur
                      </Link>
                    </>
                  ) : (
                    <>
                      Related services:{" "}
                      <Link href="/services/ai-automation" className="text-sage underline-offset-2 hover:underline">
                        AI automation agency
                      </Link>
                      {" · "}
                      <Link href="/services/workflow-automation" className="text-sage underline-offset-2 hover:underline">
                        n8n & Make.com agency
                      </Link>
                    </>
                  )}
                </p>
              </div>
            </AnimatedSection>
          ) : null}

          {aeoFaq.length > 0 ? (
            <AnimatedSection>
              <div className="mt-20">
                <h2 id="ai-faq" className="font-heading text-3xl md:text-4xl font-semibold mb-8">
                  FAQ
                </h2>
                <div className="space-y-6">
                  {aeoFaq.map((item) => (
                    <div key={item.question} className="panel p-6">
                      <h3 className="font-heading text-xl font-semibold">{item.question}</h3>
                      <p className="mt-3 leading-relaxed text-cream/65">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ) : null}

          <AnimatedSection>
            <div className="mt-20 border border-cream/10 bg-gradient-to-br from-charcoal to-richblack p-10 text-center">
              <h2 id="ai-cta" className="font-heading text-3xl font-bold">
                {t("ctaHeading")}
              </h2>
              <p className="mt-3 text-cream/60">{t("ctaDescription")}</p>
              <Link
                href="/contact"
                className="btn-signal mt-8"
              >
                {t("ctaButton")}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </AnimatedSection>
          <RegionLinks locale={locale} />
        </div>
      </section>
    </>
  );
}
