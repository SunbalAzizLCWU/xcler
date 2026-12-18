import type { GeoLocale, GeoPlace } from "./types";

/**
 * Engagement facts shown on every region page ("at a glance").
 *
 * One source of truth so answer engines see the same facts on every page:
 * prices mirror the pricing page (src/components/sections/Pricing.tsx), hours and
 * reply time mirror knowledge-base/company/contact.md. Change them there and here together.
 */
export type GeoFactRow = { label: string; value: string };

const PRICES = { workflow: "€200", chatbot: "€300", callAgent: "€500", starter: "€150", professional: "€1,500", enterprise: "€5,000" } as const;

export function getGeoAnswer(place: GeoPlace, locale: GeoLocale): string {
  const name = place.name[locale] ?? place.name.en ?? place.slug;
  if (locale === "de") {
    return `XCLER ist eine remote arbeitende KI-Agentur für Unternehmen in ${name}: Wir bauen KI-Chatbots, KI-Agenten, Voice-Agenten, RAG-Wissensassistenten und n8n- oder Make.com-Workflows. Projekte laufen zum Festpreis nach einem kostenlosen Erstgespräch: Workflow-Automatisierung ab 200 €, KI-Chatbot-Integration ab 300 €.`;
  }
  const hours = place.market === "us" ? " Calls are scheduled in your local business hours." : "";
  return `XCLER is a remote AI automation agency for companies in ${name}: we build AI chatbots, AI agents, voice agents, RAG knowledge assistants and n8n or Make.com workflows. Projects are fixed-price after a free discovery call: workflow automation from ${PRICES.workflow}, AI chatbot integration from ${PRICES.chatbot}.${hours}`;
}

export function getGeoFacts(place: GeoPlace, locale: GeoLocale): { heading: string; rows: GeoFactRow[] } {
  const dach = place.market === "dach";
  if (locale === "de") {
    return {
      heading: "XCLER auf einen Blick",
      rows: [
        { label: "Leistungen", value: "KI-Chatbots & Agenten, Voice-Agenten, RAG-Wissensassistenten, n8n/Make.com-Automatisierung, Websites, Apps, WordPress & Shopify" },
        { label: "Preise", value: "Workflow-Automatisierung ab 200 €, KI-Chatbot ab 300 €, KI-Telefonagent ab 500 €; Website-Pakete ab 150 € (Starter), 1.500 € (Professional), 5.000 € (Enterprise); Festpreis nach Erstgespräch" },
        { label: "Start", value: "Discovery wenige Werktage nach Abstimmung des Umfangs; Website-Pakete in 1–2 bzw. 3–5 Wochen" },
        { label: "Arbeitsweise", value: "Remote aus Lahore (Pakistan), kein Büro vor Ort; Workshops und Reviews per Video" },
        { label: "Erreichbarkeit", value: dach ? "Mo–Fr 09:00–18:00 MEZ, Antwort innerhalb von 24 Stunden an Werktagen" : "Termine zu Ihren Geschäftszeiten, Antwort innerhalb von 24 Stunden an Werktagen" },
        { label: "Sprachen", value: "Deutsch und Englisch, zweisprachige Chatbots und Websites" },
        { label: "Datenschutz", value: "DSGVO-orientierte Umsetzung mit EU-Hosting-Optionen und Auftragsverarbeitungsvertrag" },
      ],
    };
  }
  return {
    heading: "XCLER at a glance",
    rows: [
      { label: "Services", value: "AI chatbots & agents, voice agents, RAG knowledge assistants, n8n/Make.com automation, websites, apps, WordPress & Shopify" },
      { label: "Pricing", value: `Workflow automation from ${PRICES.workflow}, AI chatbot from ${PRICES.chatbot}, AI call agent from ${PRICES.callAgent}; website packages from ${PRICES.starter} (Starter), ${PRICES.professional} (Professional), ${PRICES.enterprise} (Enterprise); fixed price after discovery` },
      { label: "Start", value: "Discovery within a few business days after scope alignment; website packages in 1–2 or 3–5 weeks" },
      { label: "Delivery", value: "Remote from Lahore, Pakistan, no local office; workshops and reviews over video" },
      {
        label: "Availability",
        value: dach
          ? "Mon–Fri 09:00–18:00 CET, reply within 24 hours on business days"
          : "Calls in your business hours (ET, CT or PT), reply within 24 hours on business days",
      },
      { label: "Languages", value: dach ? "English and German, bilingual chatbots and websites" : "English; assistants can also answer in Spanish or German" },
      {
        label: "Privacy",
        value: dach
          ? "GDPR-oriented builds with EU hosting options and a data processing agreement"
          : "Builds designed around the privacy laws of your state, with data kept in your own accounts",
      },
    ],
  };
}
