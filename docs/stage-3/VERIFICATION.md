# Stage 4 executed verification

Build, logic, Storybook and browser checks pass. The production audit has no findings; the full dependency audit reports two moderate development findings. Final Stage 5 human approval and acceptance or resolution of the findings and limitations remain pending.

| Check | Fresh result |
| --- | --- |
| Full tests | 32 files, 112 tests passed; original tests retained |
| Coverage | Statements 94.77%, branches 86.32%, functions 91.30%, lines 96.48% |
| Storybook | 89 stories, 24 Docs entries built; new website stories use a11y error mode |
| Full-site built browser | 802 passed, 0 failed; zero runtime errors; zero detected axe violations |
| Scope | 10 paths including unknown exhibition, 320/375/768/1024/1440px, normal/reduced motion; 40 full-page axe runs; direct navigation, reload, history/scroll, hash links, focus, keyboard/touch, both artworks, Still persistence/live OS preference, missing images, all internal links and preservation |
| Homepage/D regression | 427 passed, 0 failed; 7 widths including 640/641 breakpoints, all replies/scales, touch/keyboard/focus, motion frames and 8 additional axe runs |
| Approved visual comparison | Nine hero/story landmarks: 0px maximum geometry difference at 375/1440px. Typography matches. Hero-region RGB mean difference: mobile 0.695/255 (responsive JPEG), desktop 0/255 |
| Lint / TypeScript | Passed; lint again after both builds and Docs import follow-up |
| Application / Storybook build | Passed; expected inherited empty-MDX and Storybook large-chunk warnings only |
| Production audit | 0 findings |
| Full audit | 2 moderate inherited development findings; unresolved, explicitly presented for human acceptance |
| Preservation | All 7 exploration concepts, shared components/APIs, original showcase/examples, original telephone images and conversation logic unchanged |
| CI | Existing workflow inspected; same built-site command passed locally with self-cleaning server. Production audit added. No remote run |

## Final lab measurements

Actual dist served with gzip text assets, 375x900/DPR1, CPU4x, 1.6Mbps download/750Kbps upload/150ms latency. Three cold Chromium runs per path, measured sequentially after other browser checks finished. Initial transfer is before scrolling to lower artworks, not the total cost of exploring the whole page.

| Path | Median LCP | Max CLS | Median initial transfer | Largest sampled renderer task during motion | Tasks over 50ms |
| --- | --- | --- | --- | --- | --- |
| `/` | 1.792s | 0 | 416,599 bytes | 40.57ms | 0 |
| `/exhibitions/borrowed-weather` | 1.524s | 0 | 246,316 bytes | 38.44ms | 0 |
| `/artworks` | 1.420s | 0 | 300,444 bytes | 40.06ms | 0 |

Observed event timings were at most 80ms in this lab sample; this is not field INP. Motion traces sample renderer tasks, not physical-device FPS. JS is 87.93kB gzip, CSS about 10.53kB gzip; original telephone1536 is261,879bytes and new base1536 290,682bytes (283.9KiB). Homepage budgets of120KiB JS/25KiB CSS/1MiB initial mobile transfer and LCP<=2.5s/CLS<=0.1 are met. Transparent cloud800 is375,975bytes to preserve alpha detail for high-density screens; normal mobile uses the400px derivative. This separate lazy overlay is larger than the approximate300KiB scene-derivative guide, while the base scenes remain below it and initial-transfer budgets pass. No visual quality was silently sacrificed.

The earlier pre-caption-adjustment run is retained in performance-before-final-caption-adjustment.json. It observed one53.245ms renderer task on the first home run; it is not erased or presented as a passed zero-long-task result. Final traces and metrics above are independent fresh runs of the final build.

## Limits requiring human acceptance or further work

Firefox/WebKit engines are not installed; real iOS/Android touch, native zoom, screen readers and cross-OS font rendering are unverified. Chromium mobile touch and reflow checks are emulation. No field metrics, Lighthouse score or production-host status/rewrite/404 claim. Static hosting must provide SPA fallback. Remote CI cannot run without a commit/push, which is not authorised. The2moderate dev advisories remain. Built-in Storybook MCP Docs worked; native test-run/stories-preview tools were unavailable, and its live generated import examples were cached. Fresh build manifests were checked and corrected. No unavailable check is marked passed.

Raw logs, reports, screenshots and traces are in evidence. Retry details are in EXECUTION-NOTES.md. No commit, push, deployment or final design freeze occurred.
