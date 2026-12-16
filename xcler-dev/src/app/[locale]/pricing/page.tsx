import type { Metadata } from "next";
import { PageGuide } from "@/components/sections/PageGuide";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Pricing } from "@/components/sections/Pricing";
import { buildPageMetadata } from "@/lib/seoMeta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pricing" });

  return buildPageMetadata({
    locale,
    path: "/pricing",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Pricing locale={locale} />
      <section className="section-padding pt-0">
        <div className="container-custom">
          <PageGuide page="pricing" locale={locale} />
        </div>
      </section>
    </>
  );
}
