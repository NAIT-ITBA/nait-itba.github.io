import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

const site = 'https://itba.ca';

/**
 * Makes every link to another website open in a new tab. It runs once at the end of
 * the build over the finished pages, so it covers links written in Markdown, MDX and
 * components alike. Links within this site are left alone. Each changed link also gets
 * hidden text so screen readers announce "opens in a new tab".
 * Note: this applies to `astro build` (and `astro preview`), not to `astro dev`.
 */
function externalLinksInNewTab() {
  const note = '<span class="sr-only"> (opens in a new tab)</span>';
  const anchor = /<a\b([^>]*)>([\s\S]*?)<\/a>/g;
  const rewrite = (html) => html.replace(anchor, (whole, attrs, inner) => {
    const href = /\bhref="(https?:\/\/[^"]*)"/.exec(attrs)?.[1];
    if (!href || href === site || href.startsWith(`${site}/`) || /\btarget=/.test(attrs)) return whole;
    return `<a${attrs} target="_blank" rel="noopener noreferrer">${inner}${note}</a>`;
  });
  return {
    name: 'external-links-in-new-tab',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));
        await Promise.all(files.map(async (f) => {
          const path = join(root, f);
          const html = await readFile(path, 'utf8');
          const next = rewrite(html);
          if (next !== html) await writeFile(path, next);
        }));
      },
    },
  };
}

function sitemap() {
  return {
    name: 'public-page-sitemap',
    hooks: {
      'astro:build:done': async ({ dir, pages }) => {
        const urls = pages
          .filter(({ pathname }) => !/^\/?404(?:\.html)?\/?$/.test(pathname))
          .map(({ pathname }) => new URL(pathname, site).href)
          .sort()
          .map((url) => `  <url><loc>${url.replaceAll('&', '&amp;')}</loc></url>`)
          .join('\n');
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
        await writeFile(new URL('sitemap.xml', dir), xml);
      },
    },
  };
}

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  integrations: [mdx(), externalLinksInNewTab(), sitemap()],
});
