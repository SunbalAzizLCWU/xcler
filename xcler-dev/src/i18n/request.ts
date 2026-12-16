import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";

// Keep in sync with `routing` in src/navigation.ts. Not imported from there: next-intl's navigation
// module loads this request config, so importing it back creates a circular module init.
export const locales = ["de", "en"] as const;
export const defaultLocale = "de";

/**
 * Resolve the locale for every server-side translation call.
 *
 * `locale` is only set when a caller passes one explicitly (e.g. getTranslations({ locale })).
 * Everything else (useTranslations in server components, getMessages(), getLocale()) relies on
 * `requestLocale`, which comes from the [locale] segment / setRequestLocale(). Ignoring it made
 * those calls silently fall back to German on English pages.
 */
export default getRequestConfig(async ({ locale: explicitLocale, requestLocale }) => {
  const requested = explicitLocale ?? (await requestLocale);
  const locale = hasLocale(locales, requested) ? requested : defaultLocale;

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
