/**
 * Checks the built site before it is published. Run it after `npm run build`.
 *
 *  1. Every local file a page points at exists, under the base path. A wrong
 *     base path once left the live site blank, so this one matters most.
 *  2. Every #anchor link has a target.
 *  3. The home page and everything it loads stay under BUDGET_KB.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import config from '../astro.config.mjs';

const BUDGET_KB = 100;
const dist = new URL('../dist/', import.meta.url);
const problems = [];

/** Path of a local URL inside dist, or null when it is outside the base path. */
function locate(url) {
  const path = url.replace(config.site, '').split(/[?#]/)[0];
  if (!path.startsWith(config.base)) return null;
  const file = join(fileURLToPath(dist), decodeURIComponent(path.slice(config.base.length)));
  return existsSync(file) && statSync(file).isDirectory() ? join(file, 'index.html') : file;
}

for (const page of readdirSync(dist).filter((name) => name.endsWith('.html'))) {
  const html = readFileSync(new URL(page, dist), 'utf8');
  const urls = new Set(
    [...html.matchAll(/(?:href|src)="([^"]+)"|content="(https?:[^"]+)"|url\(["']?([^)"']+)["']?\)/g)]
      .map((match) => match[1] ?? match[2] ?? match[3])
      .filter((url) => /^[/#]/.test(url) || url.startsWith(config.site)),
  );

  for (const url of urls) {
    const [path, id] = url.split('#');
    const file = path ? locate(path) : null;
    if (path && !file) problems.push(`${page}: ${url} is outside ${config.base}`);
    else if (file && !existsSync(file)) problems.push(`${page}: ${url} does not exist`);
    else if (id && !(file ? readFileSync(file, 'utf8') : html).includes(`id="${id}"`)) problems.push(`${page}: ${url} has no target`);
  }

  if (page === 'index.html') {
    // Fonts, scripts, styles and images the browser fetches. The og:image is
    // only read by link previews, so it does not count.
    const loaded = [...urls].filter((url) => /\.(woff2|js|css|svg|png|jpe?g|webp|avif)$/.test(url) && !url.endsWith('/og.png'));
    const files = [...new Set(loaded.map(locate))].filter((file) => file && existsSync(file));
    const bytes = files.reduce((sum, file) => sum + statSync(file).size, gzipSync(html).length);
    const size = Math.ceil(bytes / 1024);
    console.log(`Home page: ${size} KB in ${files.length + 1} files (budget ${BUDGET_KB} KB)`);
    if (size > BUDGET_KB) problems.push(`The home page is ${size} KB. Trim it, or raise BUDGET_KB if the extra weight is worth it.`);
  }
}

if (problems.length) {
  console.error(problems.map((problem) => `✗ ${problem}`).join('\n'));
  process.exit(1);
}
console.log('✓ All links and files check out');
