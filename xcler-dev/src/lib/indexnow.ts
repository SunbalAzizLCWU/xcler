import { BASE_URL } from "@/lib/sitemapEntries";

/**
 * IndexNow tells Bing, Yandex, Seznam, Naver and other engines about new or changed URLs
 * within minutes. The key is public by design: search engines verify it by fetching
 * https://xcler.dev/<key>.txt, which lives in public/.
 */
export const INDEXNOW_KEY = "dd6ea2ddfb6300c07fea14914477312a";
export const INDEXNOW_KEY_LOCATION = `${BASE_URL}/${INDEXNOW_KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_URLS_PER_REQUEST = 10_000;

export type IndexNowResult = { submitted: number; status: number; ok: boolean };

export async function submitToIndexNow(urls: string[]): Promise<IndexNowResult> {
  const host = new URL(BASE_URL).host;
  const unique = [...new Set(urls)].filter((url) => new URL(url).host === host);
  if (unique.length === 0) return { submitted: 0, status: 204, ok: true };

  let lastStatus = 200;
  for (let i = 0; i < unique.length; i += MAX_URLS_PER_REQUEST) {
    const urlList = unique.slice(i, i + MAX_URLS_PER_REQUEST);
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation: INDEXNOW_KEY_LOCATION, urlList }),
      signal: AbortSignal.timeout(20_000),
    });
    lastStatus = response.status;
    // 200 = accepted, 202 = accepted while the key is being verified.
    if (response.status !== 200 && response.status !== 202) {
      const detail = (await response.text()).slice(0, 200);
      console.error("IndexNow submission failed:", response.status, detail);
      return { submitted: i, status: response.status, ok: false };
    }
  }
  return { submitted: unique.length, status: lastStatus, ok: true };
}
