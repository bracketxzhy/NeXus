import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';
import { dist } from '../scripts/build.mjs';
import { base, origin, repo } from '../src/page.mjs';
import { guides, setupScreens } from '../src/guides.mjs';
import { content, views } from '../src/content.mjs';

function keys(value, prefix = '') {
  return value && typeof value === 'object' ? Object.entries(value).flatMap(([key, child]) => keys(child, `${prefix}.${key}`)) : [prefix];
}

test('English and Simplified Chinese have matching content keys', () => {
  assert.deepEqual(keys(content.en).sort(), keys(content['zh-CN']).sort());
  for (const locale of Object.values(content)) for (const view of views) assert.ok(locale.modules[view].every(Boolean));
});

for (const [locale, directory] of [['en', ''], ['zh-CN', 'zh-cn/']]) {
  test(`${locale} has valid static routes, assets, and product links`, async () => {
    const html = await readFile(join(dist, directory, 'index.html'), 'utf8');
    const page = html.split('<template')[0];
    assert.ok(page.includes(`<html lang="${locale}">`));
    assert.ok(page.includes(`<link rel="canonical" href="${origin}${base}${directory}">`));
    assert.ok(page.includes(`<meta property="og:image" content="${origin}${base}media/social.jpg">`));
    assert.equal((page.match(/<h1\b/g) || []).length, 1);
    const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id);
    assert.equal(new Set(ids).size, ids.length);
    for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), `Missing anchor ${id}`);
    for (const [, href] of html.matchAll(/\b(?:href|src)="(\/[^" ]+)"/g)) {
      assert.ok(href.startsWith(base), `Wrong Pages base: ${href}`);
      const path = href.slice(base.length) + (href.endsWith('/') ? 'index.html' : '');
      assert.ok((await stat(join(dist, path))).size > 0, `Empty artifact: ${path}`);
    }
    const links = [...page.matchAll(/<a[^>]+href="(https:\/\/[^" ]+)"/g)].map(([, href]) => href);
    assert.equal(links.length, 4);
    assert.ok(links.every((href) => href === repo));
  });
}

test('Each first-launch guide pairs the six steps with real image assets', async () => {
  for (const [lang, directory] of [['en', ''], ['zh-CN', 'zh-cn']]) {
    const html = await readFile(join(dist, directory, 'guide', 'index.html'), 'utf8');
    assert.equal(guides[lang].guide[3].length, setupScreens.length);
    const images = [...html.matchAll(/<img class="capture" src="\/NeXus\/media\/(setup-[\w-]+\.webp)"/g)].map(([, file]) => file);
    assert.deepEqual(images, setupScreens.map((step) => `setup-${step}.webp`));
  }
});

test('All shipped images exist and have a bounded download size', async () => {
  for (const file of [...views.map((view) => `${view}.webp`), ...setupScreens.map((step) => `setup-${step}.webp`), 'nexus-wordmark.png', 'nexus-wordmark-light.png', 'icon.png', 'social.jpg']) {
    const { size } = await stat(join(dist, 'media', file));
    assert.ok(size > 0 && size < 450_000, `${file}: ${size} bytes`);
  }
});
