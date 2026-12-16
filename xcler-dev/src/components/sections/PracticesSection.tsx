import type { ComponentProps } from "react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/navigation";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

type LocalizedHref = ComponentProps<typeof Link>["href"];

type PracticeItem = {
  id: string;
  number: string;
  title: string;
  summary: string;
  capabilities: string[];
  stack: string;
  href: string;
  cta: string;
};

type Standard = { title: string; description: string };

const icons: Record<string, string> = {
  ai: "M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5",
  product: "M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5",
  commerce: "M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z",
};

/**
 * Company-level delivery structure (practices + standards). Replaces the former personal team
 * profiles so the site presents XCLER as an organisation rather than individuals.
 */
export async function PracticesSection({
  locale,
  showHeader = true,
  id = "practices",
}: {
  locale: string;
  showHeader?: boolean;
  id?: string;
}) {
  const t = await getTranslations({ locale, namespace: "Practices" });
  const items = t.raw("items") as PracticeItem[];
  const standards = t.raw("standards") as Standard[];

  return (
    <section className="section-padding" id={id} aria-labelledby={`${id}-heading`}>
      <div className="container-custom">
        {showHeader ? (
          <AnimatedSection>
            <div className="mb-4 flex items-center gap-4">
              <div className="line-decoration" />
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-stone-light">
                {t("eyebrow")}
              </span>
            </div>
            <h2
              id={`${id}-heading`}
              className="font-heading text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl"
            >
              {t("headingLine1")}
              <br />
              <span className="text-gradient-signal">{t("headingLine2")}</span>
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-cream/75">{t("intro")}</p>
          </AnimatedSection>
        ) : (
          <h2 id={`${id}-heading`} className="sr-only">
            {t("headingLine1")} {t("headingLine2")}
          </h2>
        )}

        <div className={`${showHeader ? "mt-16" : ""} grid grid-cols-1 gap-6 lg:grid-cols-3`}>
          {items.map((item, i) => (
            <AnimatedSection key={item.id} delay={i * 0.12} className="h-full">
              <article className="panel panel-hover group flex h-full flex-col p-7 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center border border-sage/30 bg-sage/10 text-sage">
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d={icons[item.id] ?? icons.ai} />
                    </svg>
                  </span>
                  <span className="font-mono text-sm text-cream/30">{item.number}</span>
                </div>

                <h3 className="mt-6 font-heading text-2xl font-semibold transition-colors group-hover:text-sage">
                  {item.title}
                </h3>
                <p className="mt-3 leading-relaxed text-cream/70">{item.summary}</p>

                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-cream/40">
                  {t("capabilitiesLabel")}
                </p>
                <ul className="mt-3 space-y-2">
                  {item.capabilities.map((capability) => (
                    <li key={capability} className="flex gap-3 text-sm text-cream/80">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-sage" aria-hidden="true" />
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="border-t border-cream/10 pt-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/40">
                      {t("stackLabel")}
                    </p>
                    <p className="mt-2 font-mono text-xs leading-relaxed text-cream/65">{item.stack}</p>
                  </div>
                  <Link
                    href={item.href as LocalizedHref}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-sage transition-all hover:gap-3"
                  >
                    {item.cta}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection>
          <div className="mt-16 border border-cream/10 bg-charcoal/40 p-7 md:p-10">
            <h3 className="font-heading text-2xl font-semibold md:text-3xl">{t("standardsHeading")}</h3>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {standards.map((standard) => (
                <div key={standard.title}>
                  <div className="mb-3 h-px w-10 bg-sage" aria-hidden="true" />
                  <h4 className="font-heading text-lg font-semibold">{standard.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-cream/65">{standard.description}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
