// After `vite build`: write one ready-to-read HTML page per language, plus the sitemap.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';

const vite = await createServer({ appType: 'custom', server: { middlewareMode: true, hmr: false } });
try {
  const { render, head, HTML_LANG, PATHS, SITE } = await vite.ssrLoadModule('/src/entry-server.jsx');
  const template = await readFile('dist/index.html', 'utf8');

  for (const [lang, path] of Object.entries(PATHS)) {
    const html = template
      .replace('<html lang="pt-PT">', () => `<html lang="${HTML_LANG[lang]}">`)
      .replace(/<!--seo-->[\s\S]*<!--\/seo-->/, () => head(lang))
      .replace('<div id="root"></div>', () => `<div id="root">${render(lang)}</div>`);
    await mkdir(`dist${path}`, { recursive: true });
    await writeFile(`dist${path}index.html`, html);
  }

  const alternates = Object.entries(PATHS)
    .map(([lang, path]) => `<xhtml:link rel="alternate" hreflang="${HTML_LANG[lang]}" href="${SITE + path}"/>`)
    .join('');
  const urls = Object.values(PATHS).map((path) => `  <url><loc>${SITE + path}</loc>${alternates}</url>`);
  await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
  );
} finally {
  await vite.close();
}
