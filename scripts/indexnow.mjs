/**
 * Submit Edithsi URLs to IndexNow (https://www.indexnow.org/documentation).
 *
 * The verification key is public by design and lives at
 * https://edithsi.com/7f9b2c4e8a1d6f3b5e0c9a8d2f4b7e1c.txt
 * (public/7f9b2c4e8a1d6f3b5e0c9a8d2f4b7e1c.txt). No API secret or build-time
 * credential is required.
 *
 * Default (including `npm run build`): read dist/sitemap.xml, write
 * seo/indexnow-payload.json, and skip the network call.
 * Live POST: INDEXNOW_LIVE=1 or a Vercel production build (VERCEL=1).
 * Network errors are logged and never fail the build.
 */
import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://edithsi.com';
const HOST = new URL(SITE_URL).host;
const KEY = '7f9b2c4e8a1d6f3b5e0c9a8d2f4b7e1c';
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const BATCH_SIZE = 10000;

const distSitemap = path.resolve('dist/sitemap.xml');
const keyFile = path.resolve('public', `${KEY}.txt`);
const seoPayloadFile = path.resolve('seo/indexnow-payload.json');

function extractUrls(xml) {
  const matches = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)];
  return [...new Set(matches.map((m) => m[1].trim()))].filter((url) =>
    url.startsWith(`${SITE_URL}/`)
  );
}

function chunk(items, size) {
  const batches = [];
  for (let i = 0; i < items.length; i += size) {
    batches.push(items.slice(i, i + size));
  }
  return batches;
}

async function ping(urlList) {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  });
  return response.status;
}

async function main() {
  if (!fs.existsSync(keyFile)) {
    console.warn(`[IndexNow] Missing ${keyFile}. Skipping.`);
    return;
  }

  const keyBody = fs.readFileSync(keyFile, 'utf8').trim();
  if (keyBody !== KEY) {
    console.warn('[IndexNow] Key file does not match the configured key. Skipping.');
    return;
  }

  if (!fs.existsSync(distSitemap)) {
    console.log('[IndexNow] dist/sitemap.xml not found. Run astro build first. Skipping.');
    return;
  }

  const urlList = extractUrls(fs.readFileSync(distSitemap, 'utf8'));
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  fs.mkdirSync(path.dirname(seoPayloadFile), { recursive: true });
  fs.writeFileSync(seoPayloadFile, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`[IndexNow] Prepared ${urlList.length} URLs in seo/indexnow-payload.json`);
  console.log(`[IndexNow] Key file: ${KEY_LOCATION} (no secret required)`);

  const live = process.env.INDEXNOW_LIVE === '1' || process.env.VERCEL === '1';
  if (!live) {
    console.log(
      '[IndexNow] Skipped live ping. Set INDEXNOW_LIVE=1 (or deploy on Vercel) to submit.'
    );
    return;
  }

  const batches = chunk(urlList, BATCH_SIZE);
  for (let i = 0; i < batches.length; i += 1) {
    try {
      const status = await ping(batches[i]);
      console.log(
        `[IndexNow] Batch ${i + 1}/${batches.length} (${batches[i].length} URLs) -> HTTP ${status}`
      );
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.warn(`[IndexNow] Batch ${i + 1} warning (non-fatal): ${message}`);
    }
  }
}

main()
  .then(() => {
    process.exitCode = 0;
  })
  .catch((err) => {
    const message = err instanceof Error ? err.message : String(err);
    console.warn(`[IndexNow] Non-fatal error: ${message}`);
    process.exitCode = 0;
  });
