import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from '../scripts/build.mjs';
import { startServer } from '../scripts/serve.mjs';
import { base, repo } from '../src/page.mjs';
import { content, views } from '../src/content.mjs';

const modulePath = process.env.NEXUS_PLAYWRIGHT;
const { chromium } = await import(modulePath ? pathToFileURL(resolve(modulePath)).href : 'playwright');
const screenshots = process.env.NEXUS_CAPTURE ? fileURLToPath(new URL('../qa-output/', import.meta.url)) : null;
if (screenshots) await mkdir(screenshots, { recursive: true });
await build();
const server = startServer(0);
await once(server, 'listening');
const home = `http://127.0.0.1:${server.address().port}${base}`;
let browser;
const errors = [];
try {
  browser = await chromium.launch({ executablePath: process.env.NEXUS_CHROMIUM });
  for (const [width, height] of [[1600, 1000], [1280, 820], [768, 1024], [375, 812], [320, 780]]) {
    for (const [locale, lang, route] of [['en-US', 'en', home], ['zh-CN', 'zh-CN', `${home}zh-cn/`], ['fr-FR', 'en', home]]) {
    for (const colorScheme of ['light', 'dark']) {
      const context = await browser.newContext({ viewport: { width, height }, locale, colorScheme, reducedMotion: 'reduce' });
      const page = await context.newPage();
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
      page.on('response', (response) => { if (response.status() >= 400) errors.push(`${response.status()}: ${response.url()}`); });
      page.on('requestfailed', (request) => { if (request.failure()?.errorText !== 'net::ERR_ABORTED') errors.push(`${request.failure()?.errorText}: ${request.url()}`); });
      await page.goto(home);
      const html = page.locator('html');
      await page.waitForURL(route);
      await page.waitForLoadState();
      assert.equal(await page.locator('[data-lang], .theme-toggle, .feature-assistant, #tab-assistant').count(), 0);
      const testLayout = async (lang) => {
        assert.equal(await html.getAttribute('lang'), lang);
        assert.equal(await html.evaluate((item) => getComputedStyle(item).colorScheme), colorScheme);
        assert.equal(await page.title(), content[lang].title);
        assert.equal(await page.locator('h1').textContent(), content[lang].hero.join(' '));
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${width}px overflow: ${lang} ${colorScheme}`);
        const hero = page.locator('.hero-frame img');
        await hero.evaluate((image) => image.decode());
        assert.ok((await hero.evaluate((image) => image.naturalWidth)) >= 850);
        assert.equal(await page.locator('.get').getAttribute('href'), repo);
        const headerNav = page.locator('#site-nav');
        const menu = page.locator('.menu-toggle');
        if (width <= 760) {
          assert.equal(await headerNav.isVisible(), false);
          await menu.click();
          assert.equal(await menu.getAttribute('aria-expanded'), 'true');
          assert.equal(await headerNav.isVisible(), true);
          await page.keyboard.press('Escape');
          assert.equal(await headerNav.isVisible(), false);
          assert.equal(await menu.evaluate((item) => item === document.activeElement), true);
          await menu.click();
        }
        if (screenshots && locale !== 'fr-FR' && (width === 1600 || width === 375)) {
          await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
          if (width <= 760) await menu.click();
          await page.screenshot({ path: resolve(screenshots, `${width}-${lang}-${colorScheme}.png`) });
          if (width <= 760) await menu.click();
        }
        await headerNav.locator('a[href="#features"]').click();
        assert.equal(new URL(page.url()).hash, '#features');
        if (width <= 760) assert.equal(await headerNav.isVisible(), false);
        for (const image of await page.locator('.feature img').all()) {
          await image.scrollIntoViewIfNeeded();
          await image.evaluate((item) => item.decode());
        }
        const tabs = page.getByRole('tab');
        assert.equal(await tabs.count(), views.length);
        for (const key of views) {
          const tab = page.locator(`#tab-${key}`);
          await tab.click();
          assert.equal(await tab.getAttribute('aria-selected'), 'true');
          assert.equal(await page.getByRole('tabpanel').count(), 1);
          const panel = page.getByRole('tabpanel');
          await panel.locator('img').evaluate((item) => item.decode());
          await panel.getByRole('link').click();
          assert.equal(new URL(page.url()).pathname, `${base}media/${key}.webp`);
          await page.goBack();
        }
        await page.locator('#tab-home').focus();
        await page.keyboard.press('ArrowRight');
        assert.equal(await page.locator('#tab-inbox').getAttribute('aria-selected'), 'true');
        await page.keyboard.press('End');
        assert.equal(await page.locator('#tab-settings').getAttribute('aria-selected'), 'true');
      };
      await testLayout(lang);
      await page.emulateMedia({ colorScheme: colorScheme === 'light' ? 'dark' : 'light' });
      assert.equal(await html.evaluate((item) => getComputedStyle(item).colorScheme), colorScheme === 'light' ? 'dark' : 'light');
      await context.close();
      console.log(`Passed at ${width} × ${height}: ${locale} → ${lang}, ${colorScheme}`);
    }
    }
  }
  for (const [locale, localePath] of [['en-US', ''], ['zh-CN', 'zh-cn/']]) {
    const context = await browser.newContext({ locale, viewport: { width: 1280, height: 820 } });
    const page = await context.newPage();
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(home);
    await page.waitForURL(home + localePath);
    assert.equal(await page.locator('.hero-kicker, .window-bar').count(), 0);
    assert.equal(await page.locator('.window-dots').count(), 0);
    assert.equal(await page.locator('.header').evaluate((item) => getComputedStyle(item).borderBottomWidth), '0px');
    assert.equal(await page.locator('.header').evaluate((item) => item.getBoundingClientRect().height), 52);
    await page.evaluate(() => window.scrollTo({ top: 220, behavior: 'instant' }));
    await page.waitForFunction(() => getComputedStyle(document.querySelector('.hero-window')).transform !== 'matrix(1, 0, 0, 1, 0, 0)');
    await page.locator('.workflow-demo').scrollIntoViewIfNeeded();
    await page.locator('[data-step="0"]').click();
    const flowTitle = await page.locator('#flow-title').boundingBox();
    const flowPreview = await page.locator('#workflow-preview').boundingBox();
    const flowNav = await page.locator('.workflow-demo ol').boundingBox();
    await page.mouse.move(750, 360);
    await page.mouse.wheel(0, 350);
    await page.waitForFunction(() => document.querySelector('[data-step="1"]').getAttribute('aria-pressed') === 'true');
    assert.ok(flowTitle.y >= 52 && flowPreview.y + flowPreview.height <= 820);
    assert.ok(Math.abs((await page.locator('#flow-title').boundingBox()).y - flowTitle.y) <= 2);
    assert.ok(Math.abs((await page.locator('#workflow-preview').boundingBox()).y - flowPreview.y) <= 2);
    assert.ok((await page.locator('.workflow-demo ol').boundingBox()).y < flowNav.y);
    await page.goto(`${home}${localePath}features/calendar/`);
    await page.locator('#tab-calendar-week').click();
    await page.mouse.move(750, 360);
    await page.mouse.wheel(0, 750);
    await page.waitForFunction(() => document.querySelector('#tab-calendar').getAttribute('aria-selected') === 'true');
    assert.ok(await page.locator('.calendar-track').evaluate((item) => new DOMMatrix(getComputedStyle(item).transform).m41 < 0));
    await page.goto(home + localePath);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    assert.equal(await page.locator('.hero-window').evaluate((item) => getComputedStyle(item).transform), 'none');
    for (const [i, key] of ['inbox', 'calendar', 'knowledge'].entries()) {
      const button = page.locator(`[data-step="${i}"]`);
      await button.click();
      assert.equal(await button.getAttribute('aria-pressed'), 'true');
      const image = page.locator('[data-demo-frame]:visible img');
      assert.equal(await image.getAttribute('src'), `${base}media/${key}.webp`);
      await image.evaluate((item) => item.decode());
    }
    for (const slug of ['inbox', 'calendar', 'tasks', 'context']) {
      await page.locator(`.feature-copy a[href="${base}${localePath}features/${slug}/"]`).click();
      assert.equal(page.url(), `${home}${localePath}features/${slug}/`);
      assert.equal(await page.locator('.detail h1').count(), 1);
      if (slug === 'calendar') {
        for (const key of ['calendar-week', 'calendar', 'calendar-year', 'calendar-event']) {
          await page.locator(`#tab-${key}`).click();
          assert.equal(await page.locator(`#tab-${key}`).getAttribute('aria-selected'), 'true');
          await page.getByRole('tabpanel').locator('img').evaluate((item) => item.decode());
        }
      } else {
        await page.locator('.detail img.capture').evaluate((item) => item.decode());
      }
      assert.equal(await page.locator('.related a').count(), 4);
      await page.locator('.back-link').click();
      await page.waitForURL(`${home}${localePath}#features`);
    }
    await page.locator('.hero-frame a').click();
    assert.equal(page.url(), `${home}${localePath}features/home/`);
    assert.equal(await page.locator('.home-story-row').count(), 4);
    await page.goto(`${home}${localePath}#guide`);
    await page.locator('#guide .heading .module-link').click();
    assert.equal(page.url(), `${home}${localePath}guide/`);
    assert.equal(await page.locator('.setup-timeline li').count(), 6);
    for (const width of [1280, 375]) {
      await page.setViewportSize({ width, height: 820 });
      for (const image of await page.locator('.setup-media img').all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate((item) => item.decode());
      }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }
    await page.setViewportSize({ width: 1280, height: 820 });
    await page.goto(`${home}${localePath}#ai`);
    await page.locator('#ai .module-link').click();
    assert.equal(page.url(), `${home}${localePath}ai/`);
    const providerLinks = await page.locator('.provider-list a').evaluateAll((items) => items.map((item) => new URL(item.href).hostname));
    assert.deepEqual(providerLinks, ['developers.openai.com', 'platform.claude.com', 'ai.google.dev', 'api-docs.deepseek.com']);
    await context.close();
  }
  const context = await browser.newContext({ javaScriptEnabled: false, colorScheme: 'dark' });
  const page = await context.newPage();
  await page.goto(`${home}zh-cn/`);
  assert.equal(await page.locator('html').getAttribute('lang'), 'zh-CN');
  assert.equal(await page.locator('html').evaluate((item) => getComputedStyle(item).colorScheme), 'dark');
  await page.goto(home);
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  await context.close();
  assert.deepEqual(errors, []);
  console.log('Passed static fallback, asset loading, and browser console checks.');
} finally {
  await browser?.close();
  server.close();
}
