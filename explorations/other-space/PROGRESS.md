# OTHER SPACE approved direction and production planning

## Current state — D selected on 2 December 2026

**D — BEAUTIFULLY STRANGE is the approved creative direction. The production implementation plan is prepared and awaits user approval. No production implementation or dependency installation is authorised yet.** All seven prototypes and original production files are preserved.

- User approval: preserve D's typography, colours, composition, original artwork, surreal atmosphere, playful oversized telephone and unusual interaction. This is direction approval, not final production visual/functional acceptance or a design freeze.
- Authorised task: record the selection and prepare a detailed five-stage production plan. No production source, packages, commits, pushes or deployment. The user's explicit implementation-plan gate takes precedence over any generic skill assumption that direction approval starts implementation.
- Selection: [SELECTION.json](SELECTION.json). Detailed reviewable plan: [PRODUCTION-PLAN.md](PRODUCTION-PLAN.md). Baseline: approval-evidence/d-selection-baseline.json, covering 187 existing project/exploration files before selection-record edits. All seven source/styles/HTML/assets/captures stay unchanged; historical comparison labels are superseded by this selection record rather than rewriting the prototypes.
- Plan: Stage 1 homepage/telephone with no new package; Stage 2 explicit human review/acceptance; Stage 3 remaining eight page types, two exhibitions/three fictional artists/two interactive works, with one checked/pinned react-router package; Stage 4 full tests/a11y/overlap/performance/security/CI verification; Stage 5 explicit human approval and design freeze. The proposed content volume is part of plan approval, not a claim that new artworks already exist.
- Architecture: website-local D theme, shell/layouts/content and telephone state/content separated from presentation. Reuse public Button/Container/Section/Checkbox where approved appearance fits; native range. No shared API extension/refactor or new UI/animation/state library planned. Keep original showcase and exploration bundles separate from production.
- Motion: CSS first; browser Web Animations API only for a demonstrated cancellation need. Preserve D's brief motion and all conversation branches; system reduced motion OR manual Still mode, with meaningful immediate state changes in still mode.
- Artwork: approved D master and prompt/provenance references recorded separately from the preserved historical asset manifest. No regeneration, new asset or invented licence claim in planning. Responsive derivatives and an artwork register are proposed for production.
- Current repo, actual Git state, roadmap/progress, exports/guide, D source/styles/assets/evidence, test config, actual CI and dependency-review record inspected. Native Storybook MCP Checkbox Docs succeeded; existing Button/Container/Section Docs reused for the unchanged checkout. Checkbox source confirms input className scope. website-builder applied; repository documentation remains the destination for the technical plan.
- Official React Router mode/routing/accessibility/SPA docs and MDN animation/reduced-motion docs checked for the technology recommendation. Exact package version, peers and audits are deliberately checked again when installation is authorised. Existing moderate dev dependency findings remain recorded, not cleared by old tests.
- Human state: D direction accepted; implementation plan pending; Stage 2 production-homepage review pending; final production acceptance/freeze pending. No new human design correction round occurred in this planning task. Prior rounds remain historical below.
- Timing: planning start recorded 2026-12-02 03:51:08 UTC (14:51:08 Melbourne); record written 2026-12-02T03:59:59.079981+00:00. Final preservation-check time is recorded in approval-evidence/planning-verification.json. Active coding, user wait time and permission-dialog count are unrecorded; no execution escalation or permission request was required for this documentation task.
- Verification scope: document/JSON consistency and file-hash preservation only. No production code or test configuration changed; tests/builds/audits/remote CI were not rerun and are not newly passed. Earlier 508-check/68-test results below remain dated prototype/starter evidence. No install, commit, push, deploy or production source edit.

**Next: wait for explicit approval of PRODUCTION-PLAN.md. On approval, implement Stage 1, then stop for the specified human homepage/interaction review.**

---

## Historical exploration execution records

### Previous exploration state

## Round two — D, E, F and G · 2 December 2026

**Seven concepts are available at http://127.0.0.1:5175/index.html. D–G are complete interactive homepage prototypes; human creative approval is pending. No production implementation, dependency install, commit, push or deployment.**

The user reviewed A–C and found them insufficiently exciting/visually compelling. They are **not selected**, with the reason recorded here, and are preserved for comparison. The user authorised four substantially different, richer visual directions and asked to prioritise artistic quality. D–G have not yet received human visual/functional acceptance. Human design correction rounds: **one** on the first round; zero subsequent human corrections on D–G. Automated fixes are recorded separately below.

Start: 2026-12-02 03:08:45 UTC (14:08:45 Melbourne). Latest browser verification: 2026-12-02T03:40:02.608Z. Handoff record: 2026-12-02T03:41:32.051693+00:00. The elapsed window includes image generation, tools and execution-permission waits; active coding, human wait time and actual permission-dialog count are unrecorded.

### Delivered and preserved

- D — BEAUTIFULLY STRANGE: original surreal oversized telephone sculpture, pop colours, scripted branching conversation, scale control and a gentle pickup wobble. Mobile conversation follows its trigger.
- E — CUT & PASTE: original photographic mixed-media collage, handwritten/editorial typography, paper/cutout materials; drag, arrow keys, nudge, rotate, new composition and reset. Geometry is bounded and checked through a full rotation at the edge.
- F — ANOTHER WORLD: original surreal architectural scene and sculpture; three perspectives, narrative changes, travelling transitions and viewpoint slider. Explicitly an image-based spatial study, not a walkable 3D model.
- G — BEAUTIFUL CHAOS: original dense psychedelic painted/printed composition, distorted type and visitor stamps; add/undo, bounded twelve-mark composition, intensity, remix and reset. Brief purposeful transitions; no flashing cycle.
- Every direction has desktop/mobile layouts, skip link, named keyboard controls, live OS reduced-motion response and a manually selectable Still mode. Its visual identity is local, not constrained by shared component appearance.
- Native Storybook MCP **docs-list and Button docs-show succeeded**. Source checked against documented API. Reused Button from the public entry point; specialised collage pieces use local native buttons with pointer capture and keyboard alternatives. No shared API, source, Docs or stories changed. Only documentation tools were exposed by the connected MCP; standalone prototypes were tested directly with installed Playwright/axe-core.
- website-builder, imagegen, frontend-design, ponytail, UI/UX and React guidance used. Generic dataset hero/features/card recommendations were rejected as a poor match for this brief; accessibility guidance retained. No sub-agents used.
- Four built-in imagegen calls produced four original 1536 × 1024 PNGs, saved inside round-two/assets. JPEG page derivatives and 960px comparison thumbnails use existing macOS sips. Exact prompts, provenance, checksums and intended use: round-two/assets/prompts.json and manifest.json. All are candidate assets, not production-approved. No found artwork, photo, font or third-party texture supplied. Fictional artists/exhibitions are clearly labelled and separately credited from AI-assisted images.
- A–C's App.tsx, main.tsx, entry.css, preview.css, HTML, assets, interaction code and all earlier evidence remain byte-for-byte unchanged. Earlier comparison preserved byte-for-byte as round-one.html. Earlier exploration changes are limited to index.html (new atlas entry), vite.config.ts (extra standalone inputs), README.md and this log. New source/tests/artwork/evidence are under round-two, plus new HTML entry points. SHA baseline: round-two/evidence/round-one-baseline.json.
- All **83 original tracked project files** match the original snapshot at commit 47dc60e, including production entry/styles, shared components, package/lock files, CI and original docs. Original roadmap/progress are preserved per the user's instruction; this exploration's existing log holds the current state.

### Fresh verification

| Check | Result |
| --- | --- |
| Prototype browser runner | **508 checks passed, 0 failed**, zero browser runtime errors; round-two/evidence/verification.json |
| Responsive and motion combinations | Eight pages × 320/375/768/1024/1440px × normal/reduced motion = 80 combinations; images, overflow and text/control bounds checked |
| Accessibility | 20 axe WCAG A/AA audits on D–G + atlas at 375/1440px in both motion settings; zero detected violations |
| Interactions | D conversation/replies/hangup/scale; E drag, keyboard/nudge/rotation, edge/full-rotation geometry, shuffle/reset; F perspectives/viewpoint/still transitions; G stamping/undo/12-mark bound/remix/intensity/reset; all seven full/mobile links passed |
| Visual evidence | Desktop/mobile viewport and full-page captures, interactive states, atlas captures and E actual viewport inspected; round-two/evidence |
| Preservation | Original 83 hashes and all non-authorised round-one hashes matched; earlier comparison copy matches its baseline |
| ESLint and types | Full lint and final lint passed; original tsc -b and isolated round-two tsconfig passed |
| Existing regression tests | Fresh 26 files / 68 tests passed in 8.88s; round-two/evidence/starter-tests.log |
| Existing coverage | Fresh 26 files / 68 tests passed; 96.99% statements, 92.24% branches, 97.61% functions, 98.30% lines; starter-coverage.log |
| Original app / Storybook builds | Both passed; existing Storybook empty MDX-glob and large generated-chunk warnings remain |
| Isolated nine-entry build | Passed; includes A–G, atlas, original comparison, artwork, seven lightweight thumbnails and mobile capture assets. Output remains node_modules/.cache/other-space-preview |
| CI | Actual unchanged workflow inspected separately: Node 24, npm ci, Chromium, lint/types, all-project coverage, both builds and final lint. No remote run triggered. Prototype runner is outside unchanged CI/coverage paths |

The coverage percentages describe the original starter, not the prototypes. Prototype verification is the separate browser runner. The build measured a shared 221.28 kB JS chunk (69.36 kB gzip), approximately 27 kB new entry JS (8.7 kB gzip) and 51.86 kB new-entry CSS (12 kB gzip), plus images; these are build measurements, not field performance. Seven atlas thumbnails total approximately 1.04 MB and load lazily. Original high-resolution PNGs are retained as evidence and are not used as page artwork payloads. JPEG artwork files range from about 256 KiB to 1.1 MiB.

### Failures and retries

- One TypeScript unused callback parameter was corrected before focused checks passed. No rule or check was weakened.
- Sandboxed Chromium launch failed with the known macOS Mach-port permission error. Approved outside-sandbox execution succeeded. Existing loopback preview server was reused; no other server stopped. Execution permissions were requested for browser captures/tests and original regression checks; no product-scope approval was inferred.
- First browser interaction run stopped after 394 successful checks because a status locator also matched a native range output. Targeted the conversation/scene/composition status elements; later full runs passed. Intermediate 450/452/453-check runs were expanded to the final count above as edge geometry and mobile-link checks were added.
- Visual corrections: D's text-over-image nav now has a readable local surface; mobile replies appear immediately after the answer button. E bounds account for rotated cutouts. G's visual invitation now links to its composition controls. Atlas mobile links are imported assets so the static build retains them.
- Full-page atlas capture initially missed an offscreen lazy image; loading/decode is now completed before evidence capture. A real viewport check verified E's unfocused skip link remains offscreen, distinguishing an element-capture artefact from page UI. One later full-page screenshot timed out at 30s; the complete capture retry passed without weakening checks.
- All quality-check failures above were fixed or retried successfully. No package installation or skipped check was used to obtain a pass.

### Current limits and next task

F's true 3D version would require a separately approved WebGL renderer, authored scene/sculpture assets, mobile GPU/loading budgets and a non-3D alternative. Current D–G require no additional technology; separate requirements and artwork records are in round-two/README.md. Scripted D dialogue is local written artwork, not a microphone or chat service.

Not verified: Safari/Firefox, physical devices, screen readers, all system font fallbacks, field performance, remote CI or human creative acceptance. Automated axe checks do not establish complete accessibility. Original dependency-review findings were neither changed nor re-audited. No productivity or performance gain is claimed.

**Next: wait for human review of D–G and selection or scoped revisions. Do not begin production, install dependencies, commit, push or deploy.**

---

## Preserved round-one execution record

### Round-one progress

## Current state — 2 December 2026

A, B and C are working independent homepage prototypes with a comparison page, responsive layouts, original interactive SVG artwork, representative type/colour systems, motion, keyboard controls and reduced-motion alternatives. All three remain candidates. **Human creative direction approval is pending. Production implementation has not begun.**

This local log fulfils the project handoff requirement while honouring the user's explicit instruction to preserve all original files, including docs/PROGRESS.md and docs/ROADMAP.md. Inherited starter records remain historical, not OTHER SPACE results.

Start: 2026-12-02 02:38:29 UTC (13:38:29 Melbourne). Browser verification finished 02:53:24 UTC. Handoff finished approximately 02:55 UTC (13:55 Melbourne). The elapsed window includes tools and permission waits; active coding time, human wait time and exact permission-dialog count are unrecorded.

## Authorised scope and decisions

- User requested actual visual/interactive comparisons of all three directions, a desktop/mobile homepage and one artwork each, colour/type, motion, keyboard access and reduced motion.
- All work is in explorations/other-space. Production entry, shared components, original styles/configuration/dependencies, original documentation and all original tracked files are preserved.
- Original baseline: commit `47dc60e` (full hash and SHA-256 for 83 tracked files in evidence/original-files.json). Final browser verification compared every original tracked file and confirmed all 83 unchanged. Git status contains only the new explorations directory. No install, commit, push or deployment.
- A: open composition, ultramarine contour interference, distance slider and scroll-driven title.
- B: stacked poster composition, subtractive colour plates, plate toggles, misregistration slider and new-edition control; ambient print registration cycle.
- C: dark light room, serif invitation, translucent original sculpture, light position, scene controls and optional pointer response; ambient light drift.
- CSS/SVG and React handle these studies. No animation or routing library was added. No external visual assets or font files. Rights/source and fictional-content details are in README.md.
- Reuse: Container, Section and Button through src/components/index.ts. New artwork and page components are feature-local. Shared APIs, Docs and stories were not changed. Range is a native control; no existing shared range component exists.
- Skills used: website-builder, ponytail, frontend-design, ui-ux-pro-max and vercel-react-best-practices. UI/UX search returned scroll-storytelling and reduced-motion guidance; its generic conversion structure and single font suggestion were not adopted because these artistic concepts require different compositions/type systems.
- Native Storybook MCP succeeded: docs-list; docs-show for Button, Container and Section. Source verified native props and existing composition. Available tools were documentation-only; no stories-preview, test-run or story-instructions tool was exposed. Prototype UI was verified through its own Playwright runner; original Storybook regressions through existing scripts.
- Creative acceptance: none selected/rejected; final visual and functional approval pending. Human design correction rounds: zero on these previews. The user requested richer evidence after the earlier text concepts; this is not approval of a direction.

## Fresh verification in this checkout

| Check | Result |
| --- | --- |
| Isolated browser verification | **180 checks passed**, zero browser runtime errors; evidence/verification.json |
| Responsive geometry | Comparison + A/B/C at 320, 375, 768, 1024, 1440px in normal/reduced motion: 40 page/viewport/motion combinations, no document overflow or off-viewport headings/controls |
| Automated accessibility | 16 axe audits: all four pages at 375/1440px in both motion modes; zero detected WCAG A/AA violations |
| Keyboard/artwork behaviour | Skip links, slider arrows, ink toggle, editions, resets, light scenes, pointer, Still mode, live OS preference changes, comparison links and A scroll response passed |
| Visual inspection | Desktop/mobile viewport captures, comparison desktop/mobile captures and focused artwork/control captures inspected; source screenshots remain in evidence/ |
| ESLint | Repository lint and final lint passed; focused prototype TSX/config lint passed |
| TypeScript | Original `tsc -b` and separate prototype tsconfig passed |
| Existing tests | 26 files / 68 tests passed, 9.47s; evidence/starter-tests.log |
| Existing coverage | 26 files / 68 tests passed, 9.79s; 96.99% statements, 92.24% branches, 97.61% functions, 98.30% lines; evidence/starter-coverage.log |
| Original application build | Passed; evidence/starter-build.log |
| Storybook build | Passed; inherited empty MDX-glob and generated large-chunk warnings remain; evidence/storybook-build.log |
| Isolated prototype build | Passed; six screenshot assets included; output node_modules/.cache/other-space-preview; evidence/prototype-build.log |
| Original files | 83/83 hashes matched; no tracked diff; git diff --check passed |
| Actual CI workflow | Inspected separately: Node 24, npm ci, Chromium, lint/types, all-project coverage, both builds, final lint. No remote CI run triggered; prototype script is intentionally outside unchanged CI |

Coverage above measures the existing starter only: isolated prototypes are outside its configured coverage paths. Prototype evidence is the separate 180-check browser run, not the inherited percentage. No field performance or production Core Web Vitals result is claimed. The isolated build measured shared JS at 244.49 kB / 76.05 kB gzip and CSS at 41.60 kB / 9.81 kB gzip in the saved build; this is bundle output, not a runtime performance score. Comparison PNGs are review evidence and would need a production asset budget if adopted.

## Failures, fixes and permissions

- Local Vite initially failed with listen EPERM. Approved outside-sandbox execution started the dedicated loopback server on 5175. No other server was stopped or reconfigured.
- Initial Chromium launch failed with macOS Mach-port Permission denied. Approved execution allowed screenshots and browser tests. No dependencies were installed.
- Initial ESLint rejected components in the root-render entry file. Split App.tsx and main.tsx; checks passed without weakening rules.
- First browser run stopped because hero and interactive A artworks shared a test ID. Scoped the ID to the interactive work. A later live-preference assertion read React state before the media event was applied; added condition-based waiting. B's generic status locator also matched the native output element; targeted the edition status. Final run passed all checks.
- First screenshot paths used URL.pathname, leaving encoded spaces in the directory name. Replaced with fileURLToPath, regenerated correct workspace evidence and used approved cleanup to move the twelve misplaced initial captures to an OS temporary folder and remove only empty generated directories. Original files were untouched.
- Visual check found Tailwind sources from the isolated entry needed explicit registration. Added entry.css with source paths for shared components and prototypes; mobile gutters and section spacing are now present. Updated mobile caption spacing and froze any retained pointer offset in Still mode. All final screenshots/checks reflect these fixes.
- Sandboxed existing npm test failed with loopback listen EPERM, zero tests run. Approved outside-sandbox retry and coverage passed. No checks were skipped or weakened to get a pass.
- No product-scope permission was required beyond the user's explicit prototype request. Execution permission was needed for local server/browser/test access and cleanup outside the writable workspace; actual dialog count is unrecorded.

## Limits and next task

Local server: http://127.0.0.1:5175/index.html. Restart instructions and full A/B/C links are in README.md. Captures and verification are durable project-owned evidence.

Not verified: Safari/Firefox, physical devices, screen readers, every system font fallback, field performance, remote CI or final human design acceptance. Browser/axe checks do not prove complete accessibility. Original dependency-review findings were not re-audited or changed in this prototype task.

Next: human compares A/B/C and approves a direction and production plan, or requests scoped prototype revisions. Await that decision. Do not install packages or start production implementation. No commit is proposed while the user has prohibited commits.
