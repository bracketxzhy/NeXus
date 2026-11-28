import { extraPages } from '../src/guides.mjs';
import { modules } from '../src/modules.mjs';
import { cp, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { base, locales, moduleRoute, origin, page, route } from '../src/page.mjs';

const path = (fragment) => fileURLToPath(new URL(fragment, import.meta.url));
export const dist = path('../dist/');
export async function build() {
  const pages = locales.flatMap((lang) => [undefined, ...modules, ...extraPages].map((key) => ({ lang, key, url: key ? moduleRoute(lang, key) : route(lang) })));
  await Promise.all(pages.map(async ({ lang, key, url }) => {
    const directory = resolve(dist, url.slice(base.length));
    await mkdir(directory, { recursive: true });
    await writeFile(resolve(directory, 'index.html'), page(lang, key));
  }));
  await cp(path('../public/'), dist, { recursive: true });
  await Promise.all([
    cp(path('../src/site.css'), path('../dist/site.css')),
    cp(path('../src/site.js'), path('../dist/site.js')),
    writeFile(path('../dist/.nojekyll'), ''),
    writeFile(path('../dist/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(({ url }) => `  <url><loc>${origin + url}</loc></url>`).join('\n')}\n</urlset>\n`),
  ]);
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await build();
  console.log('Built English and Simplified Chinese pages in website/dist.');
}
