import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getCanonicalPath, getLanguageAlternates } from "@/lib/canonical";

const LABELS = {
  de: {
    eyebrow: "Rechtliches",
    title: "Impressum",
    intro: "Anbieterkennzeichnung und Pflichtangaben gemäß deutschem Recht.",
    provider: "Anbieter",
    contact: "Kontakt",
    phone: "Telefon",
    email: "E-Mail",
    postal: "Postadresse",
    profession: "Berufsbezeichnung und berufsrechtliche Regelungen",
    professionLabel: "Berufsbezeichnung",
    professionValue: "Software Engineer",
    chamber: "Zuständige Kammer",
    awarded: "Verliehen in",
    responsible: "Redaktionell verantwortlich",
    dispute: "Verbraucherstreitbeilegung/Universalschlichtungsstelle",
    disputeBody:
      "Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
    source: "Quelle",
  },
  en: {
    eyebrow: "Legal",
    title: "Legal Notice (Impressum)",
    intro: "Provider identification and mandatory information under German law.",
    provider: "Provider",
    contact: "Contact",
    phone: "Phone",
    email: "Email",
    postal: "Postal address",
    profession: "Professional title and professional regulations",
    professionLabel: "Professional title",
    professionValue: "Software Engineer",
    chamber: "Competent chamber",
    awarded: "Awarded in",
    responsible: "Editorially responsible",
    dispute: "Consumer dispute resolution",
    disputeBody:
      "We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board.",
    source: "Source",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: locale === "en" ? "Legal Notice (Impressum)" : "Impressum",
    robots: {
      index: false,
      follow: true,
      googleBot: {
        index: false,
        follow: true,
      },
    },
    alternates: {
      canonical: getCanonicalPath(locale, "/impressum"),
      languages: getLanguageAlternates("/impressum"),
    },
  };
}

export default async function ImpressumPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = LABELS[locale === "en" ? "en" : "de"];

  return (
    <section className="section-padding pt-32">
      <div className="container-custom max-w-3xl">
        <header className="mb-10 border-b border-stone/20 dark:border-stone-dark/30 pb-6">
          <div className="mb-4 flex items-center gap-4">
            <div className="line-decoration" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-richblack/40 dark:text-cream/50">
              {l.eyebrow}
            </span>
          </div>
          <h1 className="font-heading text-4xl font-bold tracking-tight md:text-5xl">{l.title}</h1>
          <p className="mt-4 text-base leading-relaxed text-richblack/60 dark:text-cream/80">
            {l.intro}
          </p>
        </header>

        <article className="space-y-8 text-sm leading-7 text-richblack/80 dark:text-cream/85 md:text-base">
          <section>
            <h2 className="mb-2 font-heading text-xl text-richblack dark:text-white">{l.provider}</h2>
            <p className="whitespace-pre-line">
              Abeel Mehr{"\n"}
              Xcler.dev{"\n"}
              Rudower Strasse 43{"\n"}
              Hosten, Rheinland-Pfalz{"\n"}
              54664 Hosten
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-heading text-xl text-richblack dark:text-white">{l.contact}</h2>
            <p className="whitespace-pre-line">
              {l.phone}: +923154823517{"\n"}
              {l.email}:{" "}
              <a href="mailto:hello@xcler.dev" className="text-terracotta hover:underline">
                hello@xcler.dev
              </a>
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-heading text-xl text-richblack dark:text-white">{l.postal}</h2>
            <p>106L, Shadman 1, Lahore, Pakistan 54000</p>
          </section>

          <section>
            <h2 className="mb-2 font-heading text-xl text-richblack dark:text-white">
              {l.profession}
            </h2>
            <p className="whitespace-pre-line">
              {l.professionLabel}:{"\n"}
              {l.professionValue}
            </p>
            <p className="mt-3 whitespace-pre-line">
              {l.chamber}:{"\n"}
              106L, Shadman 1, Lahore
            </p>
            <p className="mt-3 whitespace-pre-line">
              {l.awarded}:{"\n"}
              Pakistan
            </p>
          </section>

          <section>
            <h2 className="mb-2 font-heading text-xl text-richblack dark:text-white">{l.responsible}</h2>
            <p>Abeel Mehr</p>
          </section>

          <section>
            <h2 className="mb-2 font-heading text-xl text-richblack dark:text-white">
              {l.dispute}
            </h2>
            <p>
              {l.disputeBody}
            </p>
          </section>

          <section className="border-t border-stone/20 dark:border-stone-dark/30 pt-6 text-richblack/60 dark:text-cream/70">
            <p>
              {l.source}:{" "}
              <a
                href="https://www.e-recht24.de"
                target="_blank"
                rel="noopener noreferrer"
                className="text-terracotta underline underline-offset-2"
              >
                e-recht24.de
              </a>
            </p>
          </section>
        </article>
      </div>
    </section>
  );
}
