# Production deployment record

**Result: production matches the approved build. No blocking defects found.** Verified 23 December 2026 (Melbourne). Sections marked *verified* were run against the live site; everything else is listed under *Not tested or not confirmed*.

| Item | Value |
| --- | --- |
| URL | https://other-space.yukicode26.workers.dev |
| Hosting | Cloudflare Workers, static assets only |
| Repository commit | `f9b458ce5bf86f52ffb14144eb02e4318fcf2daa` on `main` |
| GitHub CI | Run 51241337564 passed, all steps |
| Design | D — BEAUTIFULLY STRANGE; B — Floating Controls. All 223 freeze-manifest files match |
| Cloudflare version ID, deploy time and method | Unrecorded: not visible from outside the Cloudflare account |

## Verified: deployed build

The home page and all 23 other published files are byte-identical (SHA-256) to the approved local build.

| Check on production | Passed | Failed |
| --- | --- | --- |
| Routes, navigation, telephone, cloud, keyboard, touch, reflow (320–1440px) | 804 | 0 |
| Floating controls, 13 desktop sizes, animation frames, live resizing | 8,725 | 0 |
| Additional before/after mobile artwork comparisons | 18 | 0 |
| Homepage against the approved D prototype | 427 | 0 |
| Firefox 159 page and interaction check | 49 | 0 |
| WebKit 27.2 page and interaction check | 47 | 2 (one behaviour, see limitation 1) |

- Visuals: 35 of 36 full-page captures at 375, 768 and 1440px were pixel-identical to the approved build. The remaining one, the open telephone at 768px, was captured mid-animation; once settled, four production and four local captures were all identical.
- Accessibility: 0 axe violations in the Chromium suites.
- Browser errors: no page or CSP errors.
- Fonts: system fonts only, so no font files are published or requested.
- Security headers: all seven configured headers are present on the page and on every asset.

## Verified: not accessible on the site

All 41 probed addresses returned only the normal site page: prototypes A–G, weather layout alternatives, artwork masters, prompts, Storybook, coverage, documentation, source, source maps, package and Wrangler configuration, `.git`, `.env`, `_headers`, `.assetsignore` and the two unused icons. The GitHub repository is public, so prototypes, masters, documentation and source can still be read there.

## Verified: performance

Lab measurement of production: Chromium, 375px, 4× CPU slowdown, 1.6 Mbps, three cold loads each. No animation task exceeded 50 ms.

| Route | Median LCP | Max CLS |
| --- | --- | --- |
| `/` | 1.86 s | 0 |
| `/exhibitions/borrowed-weather` | 1.56 s | 0 |
| `/artworks` | 1.47 s | 0 |

## Known limitations (confirmed)

1. **Escape after a mouse click in WebKit (Safari's engine).** If the telephone is opened by mouse, Escape does not close it, because WebKit does not focus clicked buttons. "Hang up" works, and Escape works when the telephone is opened by keyboard. This is in the approved code, not caused by deployment.
2. **Plain HTTP is not redirected.** `http://` addresses answer 200 instead of redirecting to HTTPS. HSTS protects browsers that have already visited over HTTPS.
3. **Unknown addresses return HTTP 200, not 404.** Visitors see the approved Not Found page, but search engines and monitors do not see an error status.
4. **Files are revalidated on each visit.** Long-lived asset caching is deliberately off.
5. **Two moderate development-only audit findings** (glob, minimatch) at the last audit on 23 December; production had 0. The 9 December review date has passed. A fix is offered but not applied.
6. **Earlier Git history.** `main` was rewritten before deployment to use a noreply address. GitHub may retain superseded commits outside `main` until they are purged.
7. **Fictional content.** The gallery, artists and venue are fictional. There is no backend, booking or live AI.

## Not tested or not confirmed

- Real iOS and Android devices, and Safari itself (Playwright's WebKit engine was used).
- Screen readers, native browser zoom and text scaling, and fonts on other operating systems.
- Field performance from real visitors.
- Cloudflare dashboard settings, including whether preview URLs and non-production branch builds are off.
- Cloudflare version ID, deployment time and method, and a rollback.

## Rollback

Use the Worker's Deployments page in Cloudflare to return to an earlier version, if one exists.
