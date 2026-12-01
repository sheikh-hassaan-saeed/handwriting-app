#!/usr/bin/env node
/**
 * Submit URLs to IndexNow (Bing, Yandex, Seznam, Naver and other participating
 * engines share submissions through api.indexnow.org).
 *
 * Usage:
 *   node scripts/indexnow.mjs                 # submit every URL in the live sitemap
 *   node scripts/indexnow.mjs /notebook-paper /cornell-notes   # submit specific paths
 *
 * The key file lives at public/<KEY>.txt so engines can verify ownership.
 * No dependencies; needs Node 18+ (built-in fetch).
 */

const HOST = "www.handwritingmaker.com";
const ORIGIN = `https://${HOST}`;
const KEY = "7d2c3c6982e37587ec39dce227c9fd6d";
const ENDPOINT = "https://api.indexnow.org/indexnow";

async function sitemapUrls() {
  const res = await fetch(`${ORIGIN}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
}

function normalise(arg) {
  if (arg.startsWith("http")) return arg;
  return `${ORIGIN}${arg.startsWith("/") ? "" : "/"}${arg}`;
}

async function main() {
  const args = process.argv.slice(2);
  const urls = args.length ? args.map(normalise) : await sitemapUrls();
  const onHost = urls.filter((u) => new URL(u).host === HOST);
  if (onHost.length === 0) {
    console.log("No URLs to submit.");
    return;
  }

  // IndexNow accepts up to 10,000 URLs per request.
  for (let i = 0; i < onHost.length; i += 10000) {
    const urlList = onHost.slice(i, i + 10000);
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: HOST,
        key: KEY,
        keyLocation: `${ORIGIN}/${KEY}.txt`,
        urlList,
      }),
    });
    // 200 = submitted, 202 = accepted (key validation pending)
    console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URL(s)`);
    if (res.status >= 400) {
      console.log(await res.text());
      process.exitCode = 1;
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
