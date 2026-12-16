import { dachPlaces } from "./dach";
import { californiaPlaces } from "./us-california";
import { floridaPlaces } from "./us-florida";
import { otherUsPlaces } from "./us-other";
import type { GeoHubContent, GeoLocale, GeoPlace } from "./types";

export type { GeoContent, GeoHubContent, GeoLocale, GeoPlace } from "./types";

export const geoPlaces: GeoPlace[] = [...floridaPlaces, ...californiaPlaces, ...otherUsPlaces, ...dachPlaces];

/** Content date of the hubs (sitemap lastmod / WebPage dateModified). */
export const GEO_HUB_UPDATED = "2026-12-16";

export function getGeoPlace(slug: string): GeoPlace | undefined {
  return geoPlaces.find((place) => place.slug === slug);
}

export function geoPlaceHasLocale(place: GeoPlace, locale: GeoLocale): boolean {
  return Boolean(place.content[locale]);
}

export function getGeoPlacesByMarket(market: GeoPlace["market"]): GeoPlace[] {
  return geoPlaces.filter((place) => place.market === market);
}

/** Locales each place exists in; used by the language switcher to avoid linking to 404s. */
export function getGeoLocaleMap(): Record<string, GeoLocale[]> {
  const map: Record<string, GeoLocale[]> = {};
  for (const place of geoPlaces) {
    map[place.slug] = (Object.keys(place.content) as GeoLocale[]).filter((key) => place.content[key]);
  }
  return map;
}

/** Locales the hubs exist in. */
export const GEO_HUB_LOCALES: Record<"dach" | "usa", GeoLocale[]> = {
  dach: ["de", "en"],
  usa: ["en"],
};

export const usHub: GeoHubContent = {
  metaTitle: "AI Automation Agency for US Companies",
  metaDescription:
    "Remote AI automation for US teams: AI chatbots, voice agents, RAG assistants and n8n or Make.com workflows for Florida, California, New York, Texas and more.",
  h1: "AI automation for companies across the United States",
  eyebrow: "United States · ET, CT and PT · remote delivery",
  intro: [
    "XCLER is a remote AI automation agency. We build production AI chatbots, voice agents, retrieval-augmented assistants and n8n or Make.com workflows for US companies, and we are transparent about how: there is no US office, calls are scheduled in your business hours, and engineering continues asynchronously so progress is waiting when your day starts.",
    "Most US clients come to us for one of three reasons: inbound volume their team cannot keep up with, manual handoffs between tools that cost hours every week, or an AI prototype that needs to become a reliable production system.",
  ],
  sections: [
    {
      heading: "Why the market matters for an AI build",
      paragraphs: [
        "AI automation is not the same project in Miami and in San Jose. A Miami real estate team needs English and Spanish on WhatsApp; a San Jose hardware company needs engineering knowledge kept inside its own cloud; a New York financial firm needs NYDFS-grade access control. Privacy and AI rules also differ by state: California's CCPA/CPRA and bot disclosure law, the Texas Data Privacy and Security Act, Illinois' BIPA for voice data, Washington's My Health My Data Act and Massachusetts' data security regulation all change how an assistant should collect, store and disclose information.",
        "Our market pages below describe the industries, use cases and rules we design for in each region. They are written for decision-makers who want to know whether a remote team understands their context before booking a call.",
      ],
    },
    {
      heading: "How remote delivery works across US time zones",
      paragraphs: [
        "Discovery calls, workshops and demos are booked in Eastern, Central or Pacific business hours. Between calls we work asynchronously and post written updates in your Slack or Teams channel. Code lives in your repositories, workflows in your accounts, and every project ends with runbooks and a handover so your team owns the result.",
        "Every assistant ships with an evaluation set built from your real questions, a human handover path, clear AI disclosure and monitoring after launch.",
      ],
    },
  ],
  placesHeading: "US markets we serve",
  faq: [
    { question: "Do you have offices in the United States?", answer: "No. XCLER delivers remotely for US clients and does not list local addresses. We schedule calls in your time zone and work asynchronously in between." },
    { question: "Which US time zones do you cover?", answer: "We regularly schedule calls in Eastern, Central and Pacific Time business hours." },
    { question: "Do you sign NDAs and data processing terms?", answer: "Yes. We work under NDAs and document data flows, providers and retention for your security and privacy reviews." },
    { question: "How do we start?", answer: "Book a free discovery call. We map one process, agree on a measurable goal and propose a scoped pilot." },
  ],
};

export const dachHub: Record<GeoLocale, GeoHubContent> = {
  de: {
    metaTitle: "KI-Agentur für Deutschland, Österreich & Schweiz",
    metaDescription:
      "KI-Chatbots, RAG-Agenten und n8n- oder Make.com-Automatisierung für Unternehmen in Berlin, München, Hamburg, Frankfurt, Köln, Stuttgart, Wien und Zürich.",
    h1: "KI-Agentur für die DACH-Region",
    eyebrow: "Deutschland · Österreich · Schweiz · remote-first",
    intro: [
      "XCLER ist eine KI-Automatisierungsagentur für Unternehmen in Deutschland, Österreich und der Schweiz. Wir bauen KI-Chatbots, RAG-Wissensassistenten, Voice-Agenten und Workflow-Automatisierung mit n8n und Make.com, die in produktive Systeme eingebunden sind und einer Datenschutzprüfung standhalten.",
      "Wir arbeiten remote von Lahore (Pakistan) aus: Workshops und Abstimmungen per Video in Ihren Geschäftszeiten, Umsetzung asynchron mit schriftlichen Updates, Übergabe mit Dokumentation und Runbooks.",
    ],
    sections: [
      {
        heading: "Warum der Standort für KI-Projekte zählt",
        paragraphs: [
          "Ein KI-Projekt für einen Frankfurter Finanzdienstleister sieht anders aus als für einen Stuttgarter Maschinenbauer oder ein Berliner Start-up. Branchenstruktur, Aufsicht und Erwartungen unterscheiden sich: DORA für Finanzunternehmen, TISAX bei Automotive-Zulieferern, das österreichische DSG in Wien und das revidierte Datenschutzgesetz (revDSG) in Zürich. Gemeinsam gelten DSGVO und EU AI Act, in der Schweiz dann, wenn KI-Systeme in der EU genutzt werden.",
          "Auf unseren Stadtseiten beschreiben wir, welche Branchen, Anwendungsfälle und Rahmenbedingungen wir in der jeweiligen Region berücksichtigen.",
        ],
      },
      {
        heading: "So arbeiten wir in der DACH-Region",
        paragraphs: [
          "Wir hosten bevorzugt in der EU oder der Schweiz, schließen Auftragsverarbeitungsverträge, setzen Modellanbieter ein, die Ihre Daten nicht zum Training nutzen, und dokumentieren Datenflüsse für Datenschutz und IT-Sicherheit. Jeder Assistent wird vor dem Go-live mit einem Testset aus echten Fragen geprüft und gibt sich als KI zu erkennen.",
          "Kommunikation und Dokumentation liefern wir auf Deutsch oder Englisch, Assistenten auch mehrsprachig.",
        ],
      },
    ],
    placesHeading: "Städte und Regionen in DACH",
    faq: [
      { question: "Habt ihr Büros in den genannten Städten?", answer: "Nein. XCLER arbeitet remote von Lahore (Pakistan) aus; wir geben keine lokalen Standorte an, die wir nicht haben." },
      { question: "Ist eure Arbeit DSGVO-konform?", answer: "Wir planen Datenflüsse nach DSGVO, schließen Auftragsverarbeitungsverträge und hosten bevorzugt in der EU. Die rechtliche Bewertung bleibt bei Ihrem Datenschutz." },
      { question: "Betreut ihr auch Österreich und die Schweiz?", answer: "Ja, unter Berücksichtigung des österreichischen DSG und des Schweizer revDSG." },
      { question: "Wie starten wir?", answer: "Mit einem kostenlosen Erstgespräch. Wir analysieren einen Prozess, vereinbaren ein messbares Ziel und schlagen einen klar abgegrenzten Pilot vor." },
    ],
  },
  en: {
    metaTitle: "AI Automation Agency for Germany & DACH",
    metaDescription:
      "AI chatbots, RAG agents and n8n or Make.com automation for companies in Berlin, Munich, Hamburg, Frankfurt, Cologne, Stuttgart, Vienna and Zurich.",
    h1: "AI automation agency for the DACH region",
    eyebrow: "Germany · Austria · Switzerland · remote-first",
    intro: [
      "XCLER is an AI automation agency serving companies in Germany, Austria and Switzerland. We build AI chatbots, RAG knowledge assistants, voice agents and n8n or Make.com workflows that are integrated with production systems and hold up in a data protection review.",
      "This English page is for international teams in the region. Most city pages are in German; Berlin, Munich and Zurich also have English versions because many teams there work in English.",
    ],
    sections: [
      {
        heading: "Why location matters for an AI project",
        paragraphs: [
          "An AI project for a Frankfurt financial institution looks different from one for a Stuttgart engineering company or a Berlin startup. Industry structure, supervision and expectations differ: DORA for financial firms, TISAX for automotive suppliers, Austria's DSG in Vienna and the revised Federal Act on Data Protection in Zurich. The GDPR and the EU AI Act apply across the EU, and in Switzerland when AI systems are used in the EU.",
          "Our city pages describe the industries, use cases and rules we account for in each market.",
        ],
      },
      {
        heading: "How we work in DACH",
        paragraphs: [
          "We prefer EU or Swiss hosting, sign data processing agreements, choose model providers that do not train on your data and document data flows for privacy and security teams. Every assistant is tested against real questions before launch and identifies itself as AI.",
          "Collaboration and documentation can be in German or English, and assistants can be multilingual.",
        ],
      },
    ],
    placesHeading: "Cities we serve in DACH",
    faq: [
      { question: "Do you have offices in these cities?", answer: "No. XCLER works remotely from Lahore, Pakistan and does not list local offices it does not have." },
      { question: "Can we work with you in English?", answer: "Yes. Many DACH clients collaborate with us in English while their assistants speak German, English or both." },
      { question: "Do you cover Austria and Switzerland?", answer: "Yes, taking Austria's DSG and Switzerland's revised FADP into account." },
      { question: "How do we start?", answer: "With a free discovery call: we map one process, agree on a measurable goal and propose a scoped pilot." },
    ],
  },
};
