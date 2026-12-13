import fs from 'node:fs/promises';
import path from 'node:path';

const DATA_DIR = path.resolve('src/data');
const URL_REGEX = /https?:\/\/[^\s'"`,)]+/g;
const REQUEST_TIMEOUT_MS = 10000;

async function collectUrls() {
  const entries = await fs.readdir(DATA_DIR, { withFileTypes: true });
  const urls = new Map();

  for (const entry of entries) {
    if (!entry.isFile() || !/\.(ts|tsx|js|jsx)$/.test(entry.name)) continue;
    const filePath = path.join(DATA_DIR, entry.name);
    const content = await fs.readFile(filePath, 'utf8');
    const matches = content.match(URL_REGEX) ?? [];

    for (const rawUrl of matches) {
      const cleaned = rawUrl.replace(/[;.)]+$/, '');
      const sources = urls.get(cleaned) ?? new Set();
      sources.add(`src/data/${entry.name}`);
      urls.set(cleaned, sources);
    }
  }

  return urls;
}

async function fetchStatus(url, method) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method,
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; PortfolioLinkChecker/1.0)',
      },
    });
    return { status: res.status, ok: res.ok, error: null };
  } catch (err) {
    return {
      status: 0,
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    };
  } finally {
    clearTimeout(timer);
  }
}

async function checkUrl(url) {
  const head = await fetchStatus(url, 'HEAD');
  if (head.ok || head.status !== 405) {
    return { url, method: 'HEAD', ...head };
  }

  const get = await fetchStatus(url, 'GET');
  return {
    url,
    method: 'HEAD(405)->GET',
    ...get,
  };
}

async function main() {
  const urlMap = await collectUrls();
  const urlList = Array.from(urlMap.keys()).sort();

  console.log(`Found ${urlList.length} unique URLs in src/data/*\n`);

  const results = await Promise.all(urlList.map((u) => checkUrl(u)));
  const broken = [];

  for (const r of results) {
    const files = Array.from(urlMap.get(r.url) ?? []).join(', ');
    if (r.ok) {
      console.log(`[OK   ${r.status}] (${r.method}) ${r.url} (${files})`);
    } else {
      const detail = r.error ? r.error : `HTTP ${r.status}`;
      console.log(`[FAIL ${detail}] (${r.method}) ${r.url} (${files})`);
      broken.push({ ...r, files, detail });
    }
  }

  console.log('\n--- Summary ---');
  console.log(`Total: ${results.length}, OK: ${results.length - broken.length}, Broken/Non-2xx: ${broken.length}`);
  if (broken.length > 0) {
    console.log('\nBroken / Non-2xx URLs:');
    for (const b of broken) {
      console.log(`- ${b.url} -> ${b.detail} [${b.files}]`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
