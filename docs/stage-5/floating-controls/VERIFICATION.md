# Production B — executed verification

B Floating Controls is human-approved. Its production implementation is complete. Build, logic, Storybook and browser checks pass; the full audit still reports two moderate development findings. Final human visual/functional acceptance has now been received and the design is frozen; see [authoritative final record](../../final/APPROVAL.json). The executed measurements below are unchanged.

| Check | Fresh executed result |
| --- | --- |
| Required commands | lint, TypeScript, npm test, coverage, application build, Storybook build, final lint: all exit0 |
| Tests | 32files /113tests passed; original tests retained; one new wind-before-release story |
| Coverage | Statements93.57%, branches85.12%, functions91.59%, lines95.60%. Real resize branches are also exercised in the separate Playwright run, not counted as Vitest coverage |
| Storybook | 90stories /24Docs entries; website stories use a11y error mode; native MCP Docs read successfully, including the new story |
| Focused production B browser | 8743passed/0failed;0runtime errors;0axe violations |
| Focused scope | Both exhibition detail and artwork gallery;13desktop sizes including1280×600,1099/1100/1101×600 and1920×600. Every5%point over−100to100 while held and released; element bounds/overlap, control visibility, focus/keys, reset, actual page scroll,8axe runs |
| Motion | Release, west, east reversal, return sampled at10times across the actual1.7s CSS interpolation: no initial jump, clipping or overlap. Live640/641and1100/1101reflows checked at both wind extremes; no stale transition remains after resize |
| Mobile preservation | All18before/after artwork PNGs byte-identical: both routes,320/375/640px,waiting/west/east. Still and system reduced motion remain instant |
| Full-site browser regression | 802passed/0failed;40full-page axe runs, zero detected violations and runtime errors; routes/history/reloads/hash/focus/touch/motion/images/internal links |
| Homepage/D regression | 427passed/0failed;8additional axe runs. Nine approved landmarks retain0px geometry difference at375/1440px, matching typography; artwork RGB mean difference0desktop/0.695mobile from the original responsive JPEG delivery |
| B composition comparison | Major approved desktop sizes:0px relative geometry difference. Intermediate approved widths:max0.33px fractional rounding. No asset or image-quality change |
| Audits | Fresh production0; full2moderate development findings via Storybook docgen glob/minimatch, unresolved. No package added/updated |
| CI | Actual Node24/pinned actions/read-only workflow reviewed; floating-layout/motion command added and executed locally with its self-cleaning built-preview server. Remote CI not run |
| Preservation | Original seven concepts, all image/provenance files, telephone/three responses, shared APIs, homepage/other pages/routing/palette unchanged. Historical original/A renderer frozen so production changes do not rewrite earlier comparisons |

The updated review sheet loads all8images and has0axe violations. A real mouse drag reached both slider extremes;279rAF-observed frames had0clipping, with a maximum horizontal frame step of2.62px in this lab sample. This is not a physical-device FPS claim.

## Final lab measurements

Actual final dist, gzip text,375×900/DPR1,CPU4×,1.6Mbpsdown/750Kbpsup/150mslatency. Three cold Chromium runs per route, sequentially after browser checks finished. Initial bytes exclude later exploration after scrolling. These are lab samples, not field INP, physical-device FPS or Lighthouse scores.

| Route | Median LCP | Max CLS | Median initial transfer | Max sampled motion task | Tasks >50ms |
| --- | --- | --- | --- | --- | --- |
| `/` | 1.820s | 0 | 416,675 bytes | 38.53ms | 0 |
| `/exhibitions/borrowed-weather` | 1.488s | 0 | 247,710 bytes | 34.51ms | 0 |
| `/artworks` | 1.376s | 0 | 301,844 bytes | 37.93ms | 0 |

Homepage JS remains about87.94kB gzip. The original image master/derivatives are unchanged. The separate floating CSS is scoped to the feature and loaded with the secondary artwork module; no animation library was introduced. Homepage LCP/CLS and initial-transfer budgets remain met. Raw event timings and traces are in evidence/performance. Earlier pre-boundary-refinement metrics are retained separately and are not substituted for this final run.

## Findings, refinements and limits

The responsive cloud difference is intentional and preserved; see CLOUD-AND-LESSONS.md. The unintended640→641old-offset clipping and1100×600can-tip crop were reproduced, corrected and added to regression coverage. Final quality commands and browser runs were repeated after the boundary refinement. Prior passing nine-size checks did not include the additional narrow boundary case; they are not evidence for that case. The pre-correction JSON retains the−16.17px protected upper bound; the final bound is+18.30px.

Final checks use a stable completed build; earlier historical evidence remains separate. Targeted TypeScript also passed for the frozen exploration renderer. New feature documentation and story were updated; unavailable native Storybook test-run/stories-preview tools were replaced with existing CLI/Playwright/axe tooling. Live MCP-generated import examples remain cached; freshly built manifests have correct feature-local imports. No sub-agents.

Firefox/WebKit, real iOS/Android, screen readers, native zoom/text scaling and cross-OS fonts remain unverified. Automated bounding checks use approximate protected source coordinates plus visual screenshot inspection, not a claim of perception testing. Responsive reflow deliberately changes composition immediately; it is not a continuous desktop/mobile morph. Field metrics, real hosting rewrites/HTTP404and remote CI are not established by local tests. Two moderate development advisories remain for acceptance or separate maintenance. No unavailable check is marked passed.

Final human approval and design freeze are recorded in ../../final. No commit, push or deployment was performed.
