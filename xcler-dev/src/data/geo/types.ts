export type GeoLocale = "de" | "en";

/** Internal route keys of service pages a geo page may link to. */
export type GeoServiceKey =
  | "/services/ai-automation"
  | "/services/ai-chatbots-agents"
  | "/services/workflow-automation"
  | "/services/web-development"
  | "/services/app-development"
  | "/services/wordpress-shopify"
  | "/services/shopify-development-germany"
  | "/services/wordpress-development-germany";

export type GeoItem = { title: string; body: string };
export type GeoFaq = { question: string; answer: string };

/** Copy for one geo page in one language. Every field is written per market — no city-name swapping. */
export type GeoContent = {
  /** Without the " | XCLER" suffix; keep it at or under ~52 characters. */
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Short line above the H1, e.g. "Florida · Eastern Time · remote delivery". */
  eyebrow: string;
  intro: string[];
  marketHeading: string;
  market: string[];
  industriesHeading: string;
  industries: GeoItem[];
  useCasesHeading: string;
  useCases: GeoItem[];
  complianceHeading: string;
  compliance: string[];
  deliveryHeading: string;
  delivery: string[];
  faq: GeoFaq[];
};

export type GeoPlace = {
  slug: string;
  market: "dach" | "us";
  kind: "city" | "state";
  /** Display names per language (used for link labels and breadcrumbs). */
  name: Partial<Record<GeoLocale, string>>;
  /** Slug of the state page this city belongs to (US only). */
  parent?: string;
  /** schema.org areaServed node. */
  area: {
    type: "City" | "State";
    name: string;
    containedIn: { type: "State" | "Country"; name: string };
  };
  /** ISO date of the last real content change (used for sitemap lastmod and WebPage dateModified). */
  updatedAt: string;
  services: GeoServiceKey[];
  caseStudies: string[];
  /** Related blog posts by their English slug; resolved to the right language at render time. */
  blogEn: string[];
  nearby: string[];
  content: Partial<Record<GeoLocale, GeoContent>>;
};

export type GeoHubContent = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  intro: string[];
  sections: { heading: string; paragraphs: string[] }[];
  placesHeading: string;
  faq: GeoFaq[];
};
