# NeXus product website

A bilingual, static product site for the [NeXus desktop workspace](https://github.com/bracketxzhy/NeXus). The website is independent of Electron, Python, databases, credentials, and connected services. It does not collect analytics or call third-party services. The build has no npm dependencies.

## Develop and build

Use Node.js 22.13 or later; CI uses Node.js 24. From `website/`:

```sh
npm run dev
```

Open `http://127.0.0.1:4173/NeXus/`. The dev server rebuilds on edits to `src/` and `public/`; refresh the browser to see changes. For a production preview:

```sh
npm run build
npm test
npm run preview
```

The build writes `dist/index.html` and `dist/zh-cn/index.html`, plus localized module pages under `features/`, the illustrated first-launch guide under `guide/`, the AI provider directory under `ai/`, and static assets. No SPA fallback is needed. The main URL opens Simplified Chinese when the browser’s primary language is Chinese, otherwise English. The direct `/NeXus/zh-cn/` URL always serves Chinese. Both pages render without JavaScript; without it, automatic locale selection is unavailable, but appearance still follows `prefers-color-scheme`. There are no manual language or theme switches.

## Structure

| Path | Purpose |
| --- | --- |
| `src/content.mjs` | Product copy, view labels, and both translations |
| `src/modules.mjs`, `src/guides.mjs` | Localized feature deep dives, onboarding steps, and API documentation links |
| `src/page.mjs` | Semantic templates, asset paths, metadata, and the Pages base |
| `src/site.css` | Design tokens, light/dark layouts, breakpoints, and motion |
| `src/site.js` | Mobile menu and accessible preview tabs |
| `public/media/` | Official brand artwork, optimized app captures, social preview |
| `scripts/` | Static build and local preview |
| `test/` | Static checks and optional Chromium interaction tests |
| `../.github/workflows/pages.yml` | GitHub Actions deployment to Pages |

Sections: sticky navigation, hero, product philosophy, core features, connected workflow, interface gallery, integrations, closing CTA, and footer. Home and Settings are featured in the gallery alongside Inbox, Calendar, Tasks, and Context. When the desktop app changes, update the feature copy in both locales, replace the relevant WebP using sample data, and re-run the checks. Keep filenames aligned with `views` in `content.mjs`; if the capture dimensions change, update the image attributes in `page.mjs`.

## Deploy under `/NeXus/`

1. In the existing **bracketxzhy/NeXus** repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. This is a repository setting, not an effect of running the local build.
2. Land the `website/` source and `.github/workflows/pages.yml` on `main`. A push changing either can trigger the workflow; it can also be run manually on `main` once available. If the repository adopts a different default branch, update both workflow branch conditions before deploying.
3. On a successful run, open [the English page](https://bracketxzhy.github.io/NeXus/) and [the Chinese page](https://bracketxzhy.github.io/NeXus/zh-cn/). Confirm CSS, JavaScript, favicon, WebP images, and the social preview resolve under `/NeXus/`. Verify the GitHub CTAs still point to the official repository.

The workflow uploads only `website/dist`. It does not build, publish, or install the desktop app. No new repository is needed. See [QA and deployment status](QA.md).

## Optional browser checks

With Playwright installed in a tooling directory and Chromium available, point `NEXUS_PLAYWRIGHT` at Playwright's `index.mjs` and run `npm run test:browser`. This is not needed for building, previewing, or deploying the site. Set `NEXUS_CHROMIUM` to use an existing Chrome or Chromium executable. To write screenshots for review set `NEXUS_CAPTURE=1`. To rebuild `public/media/social.jpg`, run `node scripts/social.mjs` with the same Playwright and browser settings.
