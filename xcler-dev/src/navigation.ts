import { createNavigation } from 'next-intl/navigation';
import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  // Our two language rooms
  locales: ['de', 'en'],
  // Germany is the main lobby
  defaultLocale: 'de',
  // Localize user-facing URLs per locale while keeping stable internal route keys.
  pathnames: {
    '/': '/',
    '/services': {
      de: '/leistungen',
      en: '/services'
    },
    '/services/web-development': {
      de: '/leistungen/webentwicklung',
      en: '/services/web-development'
    },
    '/services/app-development': {
      de: '/leistungen/app-entwicklung',
      en: '/services/app-development'
    },
    '/services/wordpress-shopify': {
      de: '/leistungen/wordpress-shopify',
      en: '/services/wordpress-shopify'
    },
    '/services/wordpress-development-germany': {
      de: '/leistungen/wordpress-entwicklung-deutschland',
      en: '/services/wordpress-development-germany'
    },
    '/services/shopify-development-germany': {
      de: '/leistungen/shopify-entwicklung-deutschland',
      en: '/services/shopify-development-germany'
    },
    '/services/workflow-automation': {
      de: '/leistungen/workflow-automatisierung',
      en: '/services/workflow-automation'
    },
    '/services/ai-chatbots-agents': {
      de: '/leistungen/ki-chatbots-agenten',
      en: '/services/ai-chatbots-agents'
    },
    '/services/ai-automation': {
      de: '/leistungen/ki-automatisierung',
      en: '/services/ai-automation'
    },
    '/services/ki-chatbots': {
      de: '/leistungen/ki-chatbots',
      en: '/services/ki-chatbots'
    },
    '/work': {
      de: '/projekte',
      en: '/work'
    },
    '/work/[slug]': {
      de: '/projekte/[slug]',
      en: '/work/[slug]'
    },
    '/about': {
      de: '/ueber-uns',
      en: '/about'
    },
    '/blog': {
      de: '/blog',
      en: '/blog'
    },
    '/blog/[slug]': {
      de: '/blog/[slug]',
      en: '/blog/[slug]'
    },
    '/pricing': {
      de: '/preise',
      en: '/pricing'
    },
    '/contact': {
      de: '/kontakt',
      en: '/contact'
    },
    '/privacy': {
      de: '/datenschutz',
      en: '/privacy'
    },
    '/impressum': {
      de: '/impressum',
      en: '/impressum'
    },
    '/cookies': {
      de: '/cookies',
      en: '/cookies'
    },
    '/agb': {
      de: '/agb',
      en: '/agb'
    },
    // Geo landing pages. DACH hub is bilingual; the US hub and US city pages exist in English only
    // (see src/data/geo). Unavailable locale variants return 404 and are never linked.
    '/regions/dach': {
      de: '/ki-agentur',
      en: '/ai-agency-dach'
    },
    '/regions/usa': {
      de: '/ki-agentur-usa',
      en: '/ai-agency-usa'
    },
    '/regions/[city]': {
      de: '/ki-agentur/[city]',
      en: '/ai-agency/[city]'
    }
  },
  // Keep URLs clean (xcler.dev/about instead of xcler.dev/de/about)
  localePrefix: 'as-needed',
  // Always open the German default unless a locale prefix is explicitly present.
  localeDetection: false,
  localeCookie: false,
  // Pages emit their own hreflang tags. The middleware's automatic Link header reused one slug for
  // both locales (e.g. /blog/<en-slug> as the DE alternate), which created cross-language URLs in GSC.
  alternateLinks: false
});

export const { Link, getPathname, redirect, usePathname, useRouter } =
  createNavigation(routing);