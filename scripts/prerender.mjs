// After `vite build`: renders each page to HTML (using the server bundle) and writes it into dist/<page>.html, so
// visitors, search engines and link previews get the full page immediately. Also writes robots.txt and sitemap.xml.
// Set SITE_URL (for example https://andycardoza.com) to add canonical, og:url and og:image tags; on Vercel the
// production URL is picked up automatically.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const { render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);
const seo = JSON.parse(fs.readFileSync('src/seo.json', 'utf8'));
let site = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '');
site = site.replace(/\/$/, '');
const names = ['index', 'civio', 'fetchr', 'nestle', 'travello', '404'];

for (const name of names) {
  const file = `dist/${name}.html`;
  let html = fs.readFileSync(file, 'utf8');
  if (!html.includes('<!--app-html-->')) throw new Error(`${file} has no <!--app-html--> marker`);
  html = html.replace('<!--app-html-->', render(name));
  let extra = '';
  if (site && seo[name]) {
    const url = site + (seo[name].path === '/' ? '/' : seo[name].path);
    extra = [
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${site}/og/${name}.jpg" />`,
      `<meta name="twitter:image" content="${site}/og/${name}.jpg" />`,
    ].join('\n    ');
  }
  html = html.replace('<!--seo-extra-->', extra);
  fs.writeFileSync(file, html);
}
fs.writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ''}`);
if (site) {
  const urls = ['index', 'civio', 'fetchr', 'nestle', 'travello'].map((n) => `  <url><loc>${site}${seo[n].path === '/' ? '/' : seo[n].path}</loc></url>`).join('\n');
  fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}
console.log(`prerendered ${names.length} pages${site ? ` for ${site}` : ' (no SITE_URL: canonical, og:image and sitemap skipped)'}`);
