# Final technical verification

**Final human approval received; D — BEAUTIFULLY STRANGE and B — Floating Controls are frozen.** All human acceptance criteria are satisfied by the user’s explicit statement. [Approval](APPROVAL.json) and [freeze manifest](FREEZE-MANIFEST.json) identify the exact uncommitted workspace; no release commit, push or deployment was made.

The following are the latest executed product checks on the same frozen source. They were not rerun for this documentation-only closeout. Source/asset/dependency integrity checks confirm no product change during finalisation. Human approval does not turn unavailable checks or unresolved audits into passes.

| Check | Recorded result |
| --- | --- |
| Required final quality commands | lint, TypeScript, npm test, coverage, application build, Storybook build, final lint: all exit0; completed 2026-12-02T22:34:47.156Z |
| Tests | 32files,113tests passed; original tests retained |
| Coverage | Statements93.57%, branches85.12%, functions91.59%, lines95.60%; resize scenarios additionally checked in Playwright, outside Vitest coverage |
| Storybook | 90stories,24Docs entries built; website stories fail on a11y violations |
| Production B | 8743checks passed,0failed;13desktop sizes, both routes, every5%wind step while held/released, sampled release/reversal/return, live breakpoint changes, focus/keys/scroll, Still/reduced motion;8axe runs |
| Full-site browser | 802passed,0failed;10paths, five widths, routing/history/reloads/hash/focus/touch/images/links;40axe runs |
| Homepage/D regression | 427passed,0failed;8axe runs; nine landmarks have0px geometry delta at375/1440px; typography matches |
| Automated accessibility/runtime |0detected axe violations and0runtime errors in final recorded runs; no certification claim |
| Mobile preservation |18before/after artwork PNGs byte-identical across320/375/640px, both routes and waiting/west/east states |
| Approved B comparison | Principal desktop sizes0px relative geometry difference; intermediate sizes up to0.33px fractional rounding |
| Real pointer | Both slider extremes reached;279observed frames,0clipping; lab observation, not device-FPS testing |
| Security/dependencies | Production audit0; full audit2moderate dev entries unresolved; no new finalisation audit or package update |
| CI | Node24/pinned actions/read-only workflow inspected; self-cleaning browser commands passed locally; remote CI not executed |

Evidence: [quality exits/timings](../stage-5/floating-controls/evidence/quality-checks.json), [B checks](../stage-5/floating-controls/evidence/floating-verification.json), [site checks](../stage-5/floating-controls/evidence/site/browser-verification.json), [homepage checks](../stage-5/floating-controls/evidence/home-regression/browser-verification.json), [pointer/review check](../stage-5/floating-controls/evidence/review-check.json).

## Final performance record

Actual dist, gzip text,375×900/DPR1,CPU4×,1.6Mbpsdown/750Kbpsup/150mslatency; three cold Chromium loads per route. Initial transfer excludes later scrolling. These are lab values, not field INP or Lighthouse scores.

| Route | Median LCP | Max CLS | Initial transfer | Max sampled motion task |
| --- | --- | --- | --- | --- |
| `/` | 1.820s | 0 | 416,675bytes | 38.53ms |
| `/exhibitions/borrowed-weather` | 1.488s | 0 | 247,710bytes | 34.51ms |
| `/artworks` | 1.376s | 0 | 301,844bytes | 37.93ms |

No sampled final motion task exceeded50ms. Homepage JS is about87.94kB gzip. Original artwork delivery and responsive image quality are retained. [Compact performance record](../stage-5/floating-controls/evidence/performance/performance.json). Raw traces remain local/ignored; summaries and review screenshots remain commit candidates.

## Limits that remain recorded

Firefox/WebKit, real iOS/Android, screen readers, native zoom/text scaling and cross-OS fonts are unverified by the recorded automation. Chromium touch/reflow checks are emulation. Bounds use approximate protected artwork coordinates plus screenshot inspection, not perception testing. Desktop/mobile reflow intentionally changes composition; it is not a continuous morph.

Field metrics, a real hosting rewrite/HTTP404status and remote CI are not established. A future host must provide SPA fallback and verify direct refreshes. The gallery is fictional and has no real venue/backend/booking/AI integration. Two development advisories remain under the [review conditions](DEPENDENCY-REVIEW.md).

Native Storybook Docs worked; native test-run/stories-preview tools were unavailable, so CLI/Playwright/axe supplied the executed checks. Live MCP import examples were cached; the fresh build manifest was checked. Inherited empty-MDX and Storybook large-chunk warnings remain.

Historical records keep their original pending gates, failures, retries and pre-correction measurements where appropriate. This final approval/verification is the authoritative completion state; historical pending text does not reopen acceptance.

## Documentation closeout checks

A fresh homepage/D/telephone preservation run passed427checks after the narrow ignore rules were added to its reviewed metadata allowlist. Compact result: [closeout regression](evidence/home-regression/browser-verification.json). Duplicate closeout screenshots stay local/ignored. Product source remained unchanged. Final integrity, document-link, shared-library and Git hygiene checks are recorded in [CLOSEOUT-CHECKS.json](CLOSEOUT-CHECKS.json). The original113/8743/802product results above are reused from their actual executed dates, not reported as new runs.

A local Git-candidate snapshot, without ignored historical logs, passed802site checks with0axe violations/runtime errors. It reused existing dependencies and the frozen dist; it was not npm ci or a remote/Linux CI run. [Candidate report](evidence/candidate-browser-verification.json) records the13excluded diagnostic logs; all non-log baseline paths remain required. The closeout homepage checker also passed427after this portability correction. No approved product changed.
