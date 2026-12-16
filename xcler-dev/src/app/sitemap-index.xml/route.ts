import { getLocaleSitemapLastmod, sitemapIndexToXml } from "@/lib/sitemapEntries";

export const dynamic = "force-dynamic";

/** Sitemap index pointing at DE + EN locale sitemaps (sitemap.xml combines both, so it is not listed to avoid duplicates). */
export async function GET() {
  const [de, en] = await Promise.all([getLocaleSitemapLastmod("de"), getLocaleSitemapLastmod("en")]);
  const xml = sitemapIndexToXml([
    { loc: "https://xcler.dev/sitemap-de.xml", lastmod: de },
    { loc: "https://xcler.dev/sitemap-en.xml", lastmod: en },
  ]);

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
