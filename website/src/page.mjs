import { homeStory } from './home-story.mjs';
import { extraPages, guides, providers, setupScreens } from './guides.mjs';
import { moduleCopy, modules, slug } from './modules.mjs';
import { content, views } from './content.mjs';

export const base = '/NeXus/';
export const origin = 'https://bracketxzhy.github.io';
export const repo = 'https://github.com/bracketxzhy/NeXus';
export const locales = ['en', 'zh-CN'];
export const route = (lang) => base + (lang === 'en' ? '' : 'zh-cn/');
export const moduleRoute = (lang, key) => `${route(lang)}${extraPages.includes(key) ? key : `features/${slug(key)}`}/`;
const asset = (file) => `${base}media/${file}`;
const screen = (key) => asset(`${key}.webp`);
const anchors = ['product', 'features', 'experience', 'ai', 'guide', 'about'];
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

const icons = {
  github: '<path fill="currentColor" stroke="none" d="M12 .9a11.1 11.1 0 0 0-3.5 21.63c.55.1.76-.24.76-.53l-.02-2.07c-3.08.67-3.73-1.31-3.73-1.31-.5-1.28-1.23-1.62-1.23-1.62-1-.69.08-.67.08-.67 1.11.08 1.69 1.14 1.69 1.14.99 1.69 2.59 1.2 3.22.92.1-.72.39-1.2.7-1.48-2.46-.28-5.05-1.23-5.05-5.49 0-1.21.43-2.2 1.14-2.97-.12-.28-.49-1.41.11-2.93 0 0 .93-.3 3.05 1.13a10.65 10.65 0 0 1 5.56 0c2.12-1.43 3.05-1.13 3.05-1.13.6 1.52.23 2.65.11 2.93.71.77 1.14 1.76 1.14 2.97 0 4.27-2.6 5.2-5.08 5.48.4.35.76 1.02.76 2.06l-.01 3.04c0 .29.2.64.76.53A11.1 11.1 0 0 0 12 .9Z"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  down: '<path d="M12 4v15m-5-5 5 5 5-5"/>',
  external: '<path d="M7 17 17 7M7 7h10v10"/>',
  microsoft: '<path d="M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z" fill="currentColor" stroke="none"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  folder: '<path d="M3 6a2 2 0 0 1 2-2h4l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
};
const icon = (key, className = '') => key === 'google' ? `<img class="icon" src="${asset('google-g.png')}" width="25" height="25" alt="">` : `<svg class="icon ${className}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`;
const logo = (href) => `<a class="brand" href="${href}" aria-label="NeXus"><img class="wordmark on-light" src="${asset('nexus-wordmark-light.png')}" alt="" width="96" height="30"><img class="wordmark on-dark" src="${asset('nexus-wordmark.png')}" alt="" width="96" height="30"></a>`;
const button = (href, text, style, glyph = '') => `<a class="button ${style}" href="${href}">${glyph ? icon(glyph) : ''}${escape(text)}</a>`;
const nav = (t, prefix) => anchors.map((id, i) => `<a href="${prefix}#${id}">${escape(t.nav[i])}</a>`).join('');
const title = (item) => `<p class="section-label">${escape(item.label)}</p><h2>${escape(item.title)}</h2><p class="lede">${escape(item.text)}</p>`;
const steps = (items) => `<ol class="reading-steps">${items.map(([name, text]) => `<li><h3>${escape(name)}</h3><p>${escape(text)}</p></li>`).join('')}</ol>`;
const capture = (t, key, { hero = false, deferred = false } = {}) => `<img class="capture" ${deferred ? 'data-src' : 'src'}="${screen(key)}" width="1440" height="900" alt="${escape(`${t.modules[key][0]} — ${t.sample}`)}" ${hero ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
const frame = (image, extra = '') => `<div class="window ${extra}">${image}</div>`;
const feature = (t, lang, key) => `<article class="feature feature-${key}"><div class="feature-copy"><h3>${escape(t.modules[key][0])}</h3><p>${escape(t.modules[key][1])}</p><a class="module-link" href="${moduleRoute(lang, key)}">${escape(moduleCopy[lang].more)} ${icon('external')}</a></div><a class="feature-image" href="${moduleRoute(lang, key)}" aria-label="${escape(t.modules[key][0])}">${frame(capture(t, key))}</a></article>`;

function calendarDemo(lang) {
  const [heading, label, note, modes] = guides[lang].calendar;
  return `<section class="calendar-demo" aria-labelledby="calendar-demo-title"><h2 id="calendar-demo-title">${escape(heading)}</h2><div class="calendar-journey" data-calendar-journey><div class="calendar-sticky"><div class="view-links" data-tabs aria-label="${escape(label)}">${modes.map(([name], i) => `<a href="${screen(calendarViews[i])}" data-view="${calendarViews[i]}" id="tab-${calendarViews[i]}">${escape(name)}</a>`).join('')}</div><div class="calendar-viewport"><div class="calendar-track">${modes.map(([name, text], i) => `<div class="view-panel" id="view-${calendarViews[i]}"${i ? ' hidden' : ''}>${frame(capture({ modules: { [calendarViews[i]]: [name] }, sample: note }, calendarViews[i], { deferred: Boolean(i) }))}<p class="lede calendar-caption">${escape(text)}</p></div>`).join('')}</div></div><p class="note">${escape(note)}</p></div></div></section>`;
}
export const calendarViews = ['calendar-week', 'calendar', 'calendar-year', 'calendar-event'];

function setupTimeline(lang, items) {
  const label = guides[lang].setupPreview;
  const full = content[lang].experience.full;
  return `<div class="setup-timeline"><ol class="reading-steps">${items.map(([name, text], i) => {
    const image = screen(`setup-${setupScreens[i]}`);
    const alt = `${name} — ${label}`;
    return `<li><div class="setup-copy"><h2>${escape(name)}</h2><p>${escape(text)}</p></div><a class="setup-media" href="${image}" aria-label="${escape(`${full}: ${name}`)}"><img class="capture" src="${image}" width="1440" height="900" loading="lazy" decoding="async" alt="${escape(alt)}"></a></li>`;
  }).join('')}</ol></div>`;
}

function resource(lang, key) {
  const g = guides[lang];
  const [label, title, intro, items, compatible, explanation] = g[key];
  return `<section class="shell detail resource"><a class="module-link back-link" href="${route(lang)}#${key}">‹ ${escape(g.back)}</a><p class="section-label">${escape(label)}</p><h1>${escape(title)}</h1><p class="lede">${escape(intro)}</p>${key === 'guide' ? setupTimeline(lang, items) : `<ul class="provider-list">${providers.map(([name, url]) => `<li><h2>${escape(name)}</h2><a class="module-link" href="${url}">${escape(items)} ${icon('external')}</a></li>`).join('')}<li><h2>${escape(compatible)}</h2><p class="lede">${escape(explanation)}</p></li></ul>`}</section>`;
}

function homeHighlights(t, lang) {
  const story = homeStory[lang];
  return `<div class="home-story">${story.sections.map(([name, heading, description, source, key]) => `<article class="home-story-row" id="home-${key}"><div class="home-story-copy"><p class="section-label">${escape(name)}</p><h2>${escape(heading)}</h2><p class="lede">${escape(description)}</p><p class="data-source"><strong>${escape(story.source)}</strong>${escape(source)}</p></div><figure class="home-story-visual">${key === 'inbox' ? `${frame(capture(t, 'inbox'), 'scroll-window')}<figcaption>${escape(story.inboxCaption)}</figcaption>` : `<div class="home-crop home-crop-${key}" role="img" aria-label="${escape(`${name} — ${t.sample}`)}"><img src="${screen('home')}" width="1440" height="900" loading="lazy" decoding="async" alt=""></div>`}</figure></article>`).join('')}</div>`;
}

function detail(t, lang, key) {
  if (extraPages.includes(key)) return resource(lang, key);
  const labels = moduleCopy[lang];
  const [headline, points] = labels[key];
  return `<section class="shell detail"><a class="module-link back-link" href="${route(lang)}#features">‹ ${escape(labels.back)}</a><p class="section-label">${escape(t.modules[key][0])}</p><h1>${escape(headline)}</h1><p class="lede">${escape(t.modules[key][1])}</p>${key === 'calendar' ? calendarDemo(lang) : `<div class="stage">${frame(capture(t, key, { hero: true }), 'scroll-window')}</div>`}${key === 'home' ? homeHighlights(t, lang) : `<div class="detail-points">${points.map(([name, text]) => `<article><h2>${escape(name)}</h2><p class="lede">${escape(text)}</p></article>`).join('')}</div>`}<nav class="related" aria-label="${escape(labels.related)}"><h2>${escape(labels.related)}</h2>${modules.filter((item) => item !== key).map((item) => `<a class="module-link" href="${moduleRoute(lang, item)}">${escape(t.modules[item][0])} ${icon('external')}</a>`).join('')}</nav></section>`;
}

function body(lang, key) {
  const t = content[lang];
  const prefix = key ? route(lang) : '';
  return `<a href="#main" class="skip">${escape(t.skip)}</a>
<header class="header"><div class="shell header-inner">
  ${logo(prefix || '#top')}
  <nav id="site-nav" aria-label="${escape(t.navLabel)}">${nav(t, prefix)}</nav>
  <div class="controls">${button(repo, t.get, 'get')}
  <button class="icon-button menu-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="${escape(t.menu)}" title="${escape(t.menu)}" hidden>${icon('menu', 'menu-open')}${icon('close', 'menu-close')}</button></div>
</div></header>
<main id="main" tabindex="-1">${key ? detail(t, lang, key) : `
  <section class="hero shell" id="product" aria-labelledby="hero-title">
    <div class="hero-copy">
    <h1 id="hero-title">${t.hero.map((line) => `<span>${escape(line)}</span>`).join(' ')}</h1>
    <p class="hero-deck">${escape(t.deck)}</p>
    <div class="actions">${button('#features', t.explore, 'primary', 'down')}${button(repo, t.github, 'secondary', 'github')}</div></div>
    <figure class="hero-frame"><div class="stage">${frame(capture(t, 'home', { hero: true }), 'hero-window')}</div><figcaption><span>${escape(t.desktop)}</span><span><a class="module-link" href="${moduleRoute(lang, 'home')}">${escape(guides[lang].home)} ${icon('external')}</a></span></figcaption></figure>
  </section>
  <section class="philosophy shell" aria-labelledby="idea-title"><p class="section-label">${escape(t.philosophy.label)}</p><div><h2 id="idea-title">${escape(t.philosophy.title)}</h2><p class="lede">${escape(t.philosophy.text)}</p></div></section>
  <section class="feature-section shell" id="features" aria-labelledby="features-title"><div class="heading"><p class="section-label">${escape(t.features.label)}</p><h2 id="features-title">${escape(t.features.title)}</h2><p class="lede">${escape(t.features.text)}</p></div>
    ${feature(t, lang, 'inbox')}<div class="feature-grid">${feature(t, lang, 'calendar')}${feature(t, lang, 'tasks')}</div>${feature(t, lang, 'knowledge')}
  </section>
  <section class="flow" aria-labelledby="flow-title"><div class="shell workflow-story"><div class="workflow-sticky"><div class="heading"><p class="section-label">${escape(t.flow.label)}</p><h2 id="flow-title">${escape(t.flow.title)}</h2><p class="lede">${escape(t.flow.text)}</p></div><div class="workflow-demo"><ol>${t.flow.steps.map(([name, text], i) => `<li><h3><button type="button" data-step="${i}" aria-controls="workflow-preview" disabled>${escape(name)}</button></h3><p>${escape(text)}</p></li>`).join('')}</ol><figure id="workflow-preview" class="workflow-preview">${frame(['inbox', 'calendar', 'knowledge'].map((key, i) => `<div data-demo-frame="${i}"${i ? ' hidden' : ''}>${capture(t, key, { deferred: Boolean(i) })}</div>`).join(''))}<figcaption>${escape(moduleCopy[lang].demo)}</figcaption></figure></div></div></div></section>
  <section class="experience shell" id="experience" aria-labelledby="experience-title"><div class="heading"><p class="section-label">${escape(t.experience.label)}</p><h2 id="experience-title">${escape(t.experience.title)}</h2><p class="lede">${escape(t.experience.text)}</p></div>
    <div class="showcase"><div class="view-links" data-tabs aria-label="${escape(t.experience.tabs)}">${views.map((key) => `<a href="${screen(key)}" data-view="${key}" id="tab-${key}">${escape(t.modules[key][0])}</a>`).join('')}</div>
    ${views.map((key, i) => `<div class="view-panel" id="view-${key}"${i ? ' hidden' : ''}>${frame(capture(t, key, { deferred: Boolean(i) }))}<div class="view-caption"><p>${escape(t.modules[key][1])}</p><a href="${screen(key)}">${escape(t.experience.full)}${icon('external')}</a></div></div>`).join('')}</div>
  </section>
  <section class="ecosystem shell" aria-label="${escape(t.integrations.label)}"><div class="heading">${title(t.integrations)}</div><ul>${t.integrations.items.map(([name, text], i) => `<li>${icon(['google', 'microsoft', 'mail', 'folder'][i])}<div><h3>${escape(name)}</h3><p>${escape(text)}</p></div></li>`).join('')}</ul><p class="note">${escape(t.integrations.note)}</p></section>
  <section class="ai-section" id="ai" aria-label="${escape(t.ai.label)}"><div class="shell ai-layout"><div>${title(t.ai)}<a class="module-link" href="${moduleRoute(lang, 'ai')}">${escape(guides[lang].allProviders)} ${icon('external')}</a></div>${steps(t.ai.steps)}</div></section>
  <section class="guide-section shell" id="guide" aria-label="${escape(t.guide.label)}"><div class="heading">${title(t.guide)}<a class="module-link" href="${moduleRoute(lang, 'guide')}">${escape(guides[lang].allSteps)} ${icon('external')}</a></div>${steps(t.guide.steps)}<div class="guide-links">${modules.map((item) => `<a class="module-link" href="${moduleRoute(lang, item)}">${escape(t.modules[item][0])} ${icon('external')}</a>`).join('')}</div></section>
  <section class="closing" id="about" aria-label="${escape(t.about.label)}"><div class="shell">${title(t.about)}<div class="actions">${button('#features', t.explore, 'primary', 'down')}${button(repo, t.github, 'secondary', 'github')}</div></div></section>
`}</main>
<footer class="shell footer"><div>${logo(prefix || '#top')}<p>${escape(t.footer)}</p></div><nav aria-label="${escape(t.footerNav)}">${nav(t, prefix)}<a href="${repo}">GitHub ${icon('external')}</a></nav><div class="footer-bottom"><small>© ${new Date().getUTCFullYear()} ${escape(t.copyright)}</small></div></footer>`;
}

export function page(lang, key) {
  const t = content[lang];
  const url = (locale) => key ? moduleRoute(locale, key) : route(locale);
  const name = key ? `${extraPages.includes(key) ? guides[lang][key][0] : t.modules[key][0]} — NeXus` : t.title;
  const description = key ? (extraPages.includes(key) ? guides[lang][key][2] : t.modules[key][1]) : t.description;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${lang === 'en' ? `<script>(()=>{if(location.pathname===${JSON.stringify(url(lang))}&&/^zh(?:-|$)/i.test(navigator.language||''))location.replace(${JSON.stringify(url('zh-CN'))}+location.search+location.hash)})()</script>` : ''}
<title>${escape(name)}</title>
<meta name="description" content="${escape(description)}">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)">
<link rel="canonical" href="${origin + url(lang)}">
${locales.map((item) => `<link rel="alternate" hreflang="${item}" href="${origin + url(item)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${origin + url('en')}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="NeXus">
<meta property="og:title" content="${escape(name)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'zh_CN'}">
<meta property="og:url" content="${origin + url(lang)}">
<meta property="og:image" content="${origin + asset('social.jpg')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${escape(t.sample)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${asset('favicon-16.png')}" type="image/png" sizes="16x16">
<link rel="icon" href="${asset('favicon-32.png')}" type="image/png" sizes="32x32">
<link rel="icon" href="${asset('favicon-48.png')}" type="image/png" sizes="48x48">
<link rel="apple-touch-icon" href="${asset('apple-touch-icon.png')}" sizes="180x180">
<link rel="stylesheet" href="${base}site.css">
<script src="${base}site.js" defer></script>
</head>
<body>
<div id="top">${body(lang, key)}</div>
</body>
</html>\n`;
}
