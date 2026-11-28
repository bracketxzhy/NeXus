// Rebuild the social card from the official wordmark and the Home capture.
// NEXUS_PLAYWRIGHT can point at an external playwright/index.mjs.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const modulePath = process.env.NEXUS_PLAYWRIGHT;
const { chromium } = await import(modulePath ? pathToFileURL(resolve(modulePath)).href : 'playwright');
const media = (name) => new URL(`../public/media/${name}`, import.meta.url);
const image = async (name, mime) => `data:image/${mime};base64,${(await readFile(media(name))).toString('base64')}`;
const browser = await chromium.launch({ executablePath: process.env.NEXUS_CHROMIUM });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(`<!doctype html><meta charset="utf-8"><style>
    *{box-sizing:border-box} body{margin:0;background:#fff;color:#1d1d1f;font-family:'Segoe UI',Arial,sans-serif}
    .copy{position:absolute;left:66px;top:105px;width:435px} .logo{width:155px;display:block;margin-bottom:28px}
    h1{margin:0;font-size:78px;font-weight:650;letter-spacing:-5px;line-height:1} p{font-size:23px;color:#515154;margin-top:24px}
    .stage{position:absolute;top:57px;left:527px;width:755px;padding:40px 0 40px 40px;background:#f5f5f7;border:1px solid #d2d2d7;border-radius:22px}
    .capture{display:block;width:738px;border-radius:10px;border:1px solid #48484a}
  </style><div class="copy"><img class="logo" src="${await image('nexus-wordmark-light.png', 'png')}" alt="NeXus"><h1>Your work.<br>In one place.</h1><p>A local-first desktop workspace.</p></div><div class="stage"><img class="capture" src="${await image('home.webp', 'webp')}" alt="NeXus Home with sample data"></div>`);
  await page.locator('.capture').evaluate((item) => item.decode());
  await page.screenshot({ path: fileURLToPath(media('social.jpg')), quality: 88 });
} finally {
  await browser.close();
}
