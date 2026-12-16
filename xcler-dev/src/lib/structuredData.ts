import { toAbsoluteUrl, toLocalizedPath } from "@/lib/canonical";

const BASE_URL = "https://xcler.dev";
export const ORG_ID = `${BASE_URL}#organization`;
export const BUSINESS_ID = `${BASE_URL}#business`;
export const WEBSITE_ID = `${BASE_URL}#website`;

export type Locale = "en" | "de";

type ServiceSchemaInput = {
  locale: Locale;
  /** Internal pathname key, e.g. `/services/ai-chatbots-agents` */
  path?: string;
  /** Legacy slug support — prefer `path` */
  slug?: string;
  name: string;
  description: string;
};

type ServiceCatalogItem = {
  name: string;
  description: string;
  /** Internal pathname key */
  href: string;
};

type FaqItem = {
  question: string;
  answer: string;
};

type BreadcrumbItem = {
  name: string;
  /** Internal pathname key or absolute path */
  path: string;
};

function localizedPath(locale: Locale, href: string) {
  // Handles dynamic routes (/work/[slug], /blog/[slug], /regions/[city]) as well as static keys.
  return toLocalizedPath(locale, href);
}

function absoluteLocalized(locale: Locale, href: string) {
  return toAbsoluteUrl(localizedPath(locale, href));
}

// Remote delivery from Lahore: DACH is the primary market, the US the second, and other regions are served worldwide.
const AREA_SERVED = [
  { "@type": "Country", name: "Germany" },
  { "@type": "Country", name: "Austria" },
  { "@type": "Country", name: "Switzerland" },
  { "@type": "Country", name: "Netherlands" },
  { "@type": "Country", name: "Belgium" },
  { "@type": "Country", name: "United States" },
  { "@type": "Place", name: "Worldwide" },
];

// Topics, not keyword lists: knowsAbout should name subjects the organization has expertise in.
const KNOWS_ABOUT = [
  "AI automation",
  "AI chatbots",
  "Retrieval-augmented generation",
  "AI agents",
  "Voice AI agents",
  "Workflow automation",
  "n8n",
  "Make.com",
  "Zapier",
  "Next.js",
  "Shopify",
  "WordPress",
  "GDPR-compliant AI",
];

export function getGlobalSchema(locale: Locale) {
  const inLanguage = locale === "de" ? "de-DE" : "en-US";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "XCLER",
        legalName: "XCLER",
        url: BASE_URL,
        logo: {
          "@type": "ImageObject",
          "@id": `${BASE_URL}#logo`,
          url: `${BASE_URL}/logo.webp`,
          contentUrl: `${BASE_URL}/logo.webp`,
          width: 180,
          height: 48,
          caption: "XCLER",
        },
        image: { "@id": `${BASE_URL}#logo` },
        sameAs: [
          "https://www.facebook.com/xcler.dev",
          "https://www.instagram.com/xcler.dev",
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+923154823517",
            contactType: "sales",
            url: `${BASE_URL}/kontakt`,
            areaServed: ["DE", "AT", "CH", "NL", "BE", "US", "Worldwide"],
            availableLanguage: ["English", "German"],
          },
        ],
        knowsAbout: KNOWS_ABOUT,
        slogan:
          locale === "de"
            ? "KI-Automatisierungsagentur für Chatbots, n8n und Make.com – remote für DACH und die USA"
            : "AI automation agency for chatbots, n8n and Make.com – remote for DACH and the US",
      },
      {
        // XCLER operates remotely from Lahore, Pakistan (owner-confirmed). City/region/country only:
        // no street address and no geo coordinates. No office in Germany is claimed.
        "@type": "ProfessionalService",
        "@id": BUSINESS_ID,
        name: "XCLER",
        image: [`${BASE_URL}/og-image-v2.webp`, { "@id": `${BASE_URL}#logo` }],
        url: BASE_URL,
        telephone: "+923154823517",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lahore",
          addressRegion: "Punjab",
          addressCountry: "PK",
        },
        areaServed: AREA_SERVED,
        priceRange: "€€",
        parentOrganization: { "@id": ORG_ID },
        description:
          locale === "de"
            ? "XCLER ist eine KI-Automatisierungsagentur, die remote von Lahore (Pakistan) aus arbeitet. Wir bieten KI-Chatbots, RAG-Agenten, n8n- und Make.com-Workflow-Automatisierung sowie Webentwicklung für Deutschland, DACH, Benelux, die USA und weltweit."
            : "XCLER is an AI automation agency operating remotely from Lahore, Pakistan. We offer AI chatbots, RAG agents, n8n and Make.com workflow automation, plus web development for Germany, DACH, Benelux, the United States and clients worldwide.",
        knowsAbout: KNOWS_ABOUT,
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: BASE_URL,
        name: "XCLER",
        inLanguage,
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

type GeoServiceSchemaInput = {
  locale: Locale;
  /** Absolute canonical URL of the geo page. */
  url: string;
  name: string;
  description: string;
  area: { type: string; name: string; containedIn: { type: string; name: string } };
  serviceTypes: string[];
};

/** Service node for a geo landing page: areaServed only, never a local address. */
export function getGeoServiceSchema({ locale, url, name, description, area, serviceTypes }: GeoServiceSchemaInput) {
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    description,
    serviceType: serviceTypes,
    provider: { "@id": ORG_ID },
    areaServed: {
      "@type": area.type,
      name: area.name,
      containedInPlace: { "@type": area.containedIn.type, name: area.containedIn.name },
    },
    availableLanguage: locale === "de" ? ["de", "en"] : ["en"],
    url,
  };
}

export function getServiceSchema({ locale, path, slug, name, description }: ServiceSchemaInput) {
  const resolvedPath = path ?? (slug ? `/services/${slug}` : "/services");
  const serviceUrl = absoluteLocalized(locale, resolvedPath);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    serviceType: name,
    name,
    description,
    provider: { "@id": ORG_ID },
    areaServed: AREA_SERVED,
    availableLanguage: ["de", "en"],
    url: serviceUrl,
    mainEntityOfPage: serviceUrl,
  };
}

/** @deprecated Prefer getServiceSchema with `path`. Kept for gradual migration. */
export function getServiceSchemaBySlug(
  locale: Locale,
  slug: string,
  name: string,
  description: string
) {
  return getServiceSchema({
    locale,
    path: `/services/${slug}`,
    name,
    description,
  });
}

export function getServiceCatalogSchema(locale: Locale, items: ServiceCatalogItem[]) {
  const pageUrl = absoluteLocalized(locale, "/services");

  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${pageUrl}#services-catalog`,
    name: locale === "de" ? "XCLER Leistungen" : "XCLER Services",
    url: pageUrl,
    itemListElement: items.map((item, index) => ({
      "@type": "Offer",
      position: index + 1,
      itemOffered: {
        "@type": "Service",
        name: item.name,
        description: item.description,
        url: absoluteLocalized(locale, item.href),
        provider: { "@id": ORG_ID },
        areaServed: AREA_SERVED,
      },
    })),
  };
}

export function getFaqSchema(locale: Locale, items: FaqItem[], pagePath = "/") {
  const pageUrl = absoluteLocalized(locale, pagePath);

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    inLanguage: locale === "de" ? "de-DE" : "en-US",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getBreadcrumbSchema(locale: Locale, items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteLocalized(locale, item.path),
    })),
  };
}
