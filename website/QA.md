# Website QA and deployment status

## Verified locally

| Area | Result |
| --- | --- |
| Production build | `npm run build` passed on Windows with Node 24. Static HTML generated for both homepages and eight localized module pages. |
| Static tests | `npm test` passed all four checks: locale parity, English and Chinese metadata/anchors/assets, official repository destinations, and image size budgets. |
| Browser matrix | Passed in desktop Chromium at 1600×1000, 1280×820, 768×1024, 375×812, and 320×780. Both locales were tested in both light and dark appearance at every size. Mobile widths were emulated, not checked on physical devices. |
| Locale | Verified English, Simplified Chinese, and an unsupported browser locale (English fallback), plus direct Chinese loading without JavaScript. |
| Theme | Verified automatic light/dark appearance and live changes via browser color preference, including dark appearance without JavaScript. |
| Navigation | Verified sticky navigation and feature anchor, mobile menu open/close and Escape focus return, all six gallery tabs, keyboard navigation, and every full-size preview link. |
| Rendering | No horizontal overflow, broken application images, failed asset loads, or console errors in the final matrix. Visually reviewed the rendered desktop and phone hero screenshots. |
| Repository URL | The official GitHub repository URL returned HTTP 200. Git reported no advertised refs; the website clone has the official `origin` and no inherited commits. |
| GitHub Pages | The build and tested URLs use `/NeXus/`. The workflow uploads only `website/dist`. The public URL returned HTTP 404 at verification time; no workflow was run on GitHub. |
| Application isolation | All project writes were confined to `D:\Desktop\NeXus`. The original desktop checkout was read-only for this work; its `HEAD` stayed at `44bc538`. Its dirty-tree status fingerprint changed during the session, so a byte-for-byte unchanged baseline is not claimed. No desktop commits were imported, committed, or pushed. |

## Visual provenance

The 1440×900 WebP previews capture the existing compiled NeXus renderer with populated synthetic fixtures. No real workspace content, live integrations, or AI responses were used. The site uses the application’s official light and dark wordmarks and app icon. The visuals intentionally retain the original English app labels and dark appearance in both website locales and themes; the surrounding captions and product copy are fully translated. Captures range from roughly 32 to 101 KB each. The social image is a separate 1200×630 composition using the official wordmark and Home capture.

## Before publishing

Follow [the Pages instructions](README.md#deploy-under-nexus). If the intent is for the official repository to publish both the desktop source and the website, decide which desktop history belongs on the remote before creating the first public commit. After the Actions run succeeds, verify both public locale URLs and their assets. The local test does not validate repository permission, Pages settings, Safari, Firefox, or physical-device behavior.
