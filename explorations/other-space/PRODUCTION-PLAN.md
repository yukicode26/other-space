# OTHER SPACE production implementation plan

**Status: D — BEAUTIFULLY STRANGE is approved as the creative direction. This implementation plan is proposed and awaits approval.** Production code, dependencies, commits, pushes and deployment remain untouched.

The production website will carry forward D's oversized red telephone, tiny blue chair, lemon-ended cord, pistachio scene, plum typography, playful conversation and unusual composition. Technical work must make that experience dependable without making its visual character more conventional.

日本語：Dの見た目と不思議な電話の体験を基準にして、本番用に育てる計画だよ。まずホームを作って人の確認を受けてから、残りのページへ進むでね。計画の承認までは実装も依存追加もしないよ。

Simple English: Keep D's look and strange telephone experience. Build and review the homepage first. Then build the other pages. No implementation or installation starts until this plan is approved.

## 1. Approval and preservation

The user's approval covers D's creative direction, including its typography, colours, composition, original artwork, surreal atmosphere and interactive character. It is not approval to start production yet, and it is separate from the final production design freeze.

The baseline is the current D prototype at `d.html`, its D-specific source/styles in `round-two/Gallery.tsx` and `round-two/round-two.css`, the original telephone image and existing desktop/mobile/interaction captures. `approval-evidence/d-selection-baseline.json` records hashes of all 187 pre-existing project/exploration files at selection. `SELECTION.json` records the user's decision and the next approval gate.

All seven exploration homepages, artwork, behaviour and captures remain preserved. Production will copy/adapt D into `src/website/`; it will not import the multi-concept Gallery module or change the experiments in place. The preserved comparison is historical evidence; its original candidate labels do not supersede the selection record. Other concepts are retained but not selected for implementation.

Only project documentation/selection records change in this planning task. The 83 original tracked files, prototype code/styles/HTML, assets, package files and CI remain unchanged. The existing gallery progress log lives beside the explorations; inherited starter roadmap/progress are retained as historical template records.

## 2. Creative rules for production

### Keep the approved visual language

| Element | Production rule |
| --- | --- |
| Main scene | Preserve the large right-weighted telephone, small blue chair, yellow cord and lemon, negative space, image crop and text relationship at the reviewed desktop/mobile sizes. |
| Display typography | Preserve the heavy Arial-based headline and Georgia italic emphasis, tight tracking and compact line height. Desktop headline uses the existing 72–115px responsive range; mobile uses the existing 52–85px range. These are reference rules, not fixed text boxes. |
| Other type roles | Preserve the rounded Arial-based wordmark, Arial body, Courier utility text and Bradley Hand/Comic Sans/cursive handwritten annotation stack. |
| Colours | Preserve pistachio background `#D2E1AC`, scene `#CFDFA9`, plum `#392247`, pale surface `#EDF4D4`, pink story section `#F7C8DB`, yellow sticker `#F9EB70` and the original image colours. Retain the existing local variations recorded in the prototype CSS. |
| Composition | Preserve the oversized sculpture, skewed speech panel, round sticker, irregular detail crop and large footer wordmark. New content follows these spatial relationships rather than a uniform card system. |
| Mobile | Preserve the stacked headline and artwork, legible image crop and the open conversation immediately after its trigger. |
| Telephone writing | Retain the approved greeting and three reply branches, labels and humorous tone. Production changes to the artwork's writing need visual/interaction review. |
| Motion | Preserve the single gentle pickup wobble, speech-panel arrival and scale response. Motion communicates answering, arrival and changing scale. |

Keep the existing local font stacks for Stage 1. Review actual fallback rendering on Windows/Linux and mobile, as well as the baseline macOS environment. Do not download proprietary system fonts or silently substitute a fashionable webfont. If fallback metrics cannot retain the identity, present a licensed self-hosted font option with visual evidence before changing the approved typography.

### Deliberate production adaptations

The slim prototype review strip becomes a similarly sized site utility strip with a fictional-gallery/location label and the same readily available Still mode. Remove review-only wording and links from the production UI. Retain the two-primary-link navigation rhythm, wordmark and artwork relationship. Stage 1 uses working homepage section links; Stage 3 connects the navigation and footer to the finished pages. Keep the separate comparison URL available for review.

Shared component composition must preserve D's appearance. Standard spacing/layout uses Tailwind; the distinctive sculpture scene, art direction, typography, speech-panel rotation and irregular image framing justify scoped website CSS. Map brand values to the existing semantic token roles within the website theme; leave the shared library's default tokens and supported themes intact.

### Expand the world without repeating the same exhibition

Use a consistent vocabulary of oversized everyday objects, impossible scale, tactile materials, visual wit and curious captions. Keep the brand's typography, navigation and control language stable. Give each exhibition its own object, composition, focal point, accent balance and interaction narrative.

The initial scope proposed for approval is two fictional exhibitions, three fictional artists and two interactive works: the approved telephone and one new D-aligned work. *Please Hold* retains its approved image and artists Ada Moss and Remy Noon. The second exhibition gets a separately composed original object scene, such as an overhead/tabletop arrangement with impossible scale, instead of another telephone colour variant. Its exact title, third fictional artist and second interaction are content/art-direction work in Stage 3, reviewed before final acceptance. No additional assets are generated during planning.

All dates remain illustrative. Curated fictional programme status is explicit; the current calendar must not silently reclassify the approved exhibition or rewrite its hero.

## 3. Pages and routes

| Route | Page and intended experience |
| --- | --- |
| `/` | Approved D homepage, telephone interaction, current exhibition invitation and playful story/detail composition. |
| `/exhibitions` | Current fictional programme as a curated sequence of large exhibition scenes, titles and clear date/status labels. |
| `/exhibitions/:slug` | Exhibition-specific artwork/interaction, curatorial text, fictional artist links, credits and dates. Missing slugs show Not Found. |
| `/artists` | Readable artist index with expressive names, bios and credited crops from their fictional exhibition associations. No real-person portrait claims. |
| `/artworks` | Two D-aligned interactive works with clear instructions, static alternatives and credits. Reuse the telephone feature rather than maintaining a second implementation. |
| `/about` | Gallery premise and identity, playful artwork details and a clear fictional-project explanation. |
| `/visit` | An imagined visit/digital visit, clearly stating there is no physical venue. No real address, opening-hours promise, map destination or booking claim. |
| `*` | “Wrong number” Not Found experience with direct home/exhibition links. Practical recovery stays obvious. |

Each page receives a meaningful title, description, page heading and readable text even when an artwork is still or unavailable. Links preserve normal open-in-new-tab, back/forward and hash-link behaviour. Keep the two-link primary header; place other destinations in relevant content and a clear footer index.

## 4. Routing and dependencies

**Recommendation: keep React, TypeScript, Vite and Tailwind v4; add `react-router` in Declarative mode when Stage 3 introduces the remaining pages.** Its BrowserRouter, route matching and Link/NavLink APIs fit this static authored site and allow the existing Vite setup to stay in control. Layout routes can share the site shell. This is an architectural recommendation based on the project's needs, not a claim that a framework migration is required. [React Router modes](https://reactrouter.com/start/modes), [installation](https://reactrouter.com/start/declarative/installation), [nested/layout routes](https://reactrouter.com/start/declarative/routing).

| Dependency or platform | Purpose | Planned addition |
| --- | --- | --- |
| Existing React/TypeScript/Vite/Tailwind | UI, content types, bundling and standard layout utilities | None |
| `react-router` | URLs, links, route matching, site layout and unknown-route handling | One direct runtime package at Stage 3, only after this plan and the Stage 2 review are approved |
| CSS transitions/keyframes | Approved telephone wobble, panel arrival and scale response | No package |
| Web Animations API | Optional cancellation/restart control if CSS alone cannot handle an observed interruption case | No package; use only where needed |
| Existing Vitest, Playwright and Storybook accessibility tooling | Pure logic, component interaction/a11y and built-site browser checks | No new test package planned |
| Existing image tools | Generate responsive/cropped derivatives from the approved master | No image plugin or package planned |

Select and pin an exact stable router release only after checking its current Node/React peers, resolved dependencies, security findings and compatibility with the installed Node 24 and React versions. Record the chosen version and lockfile changes. Do not assume a version from older knowledge or use an unreviewed major migration. Approval of this plan covers that one named package for its stated purpose; a different/additional package requires an explained change to the plan.

Use route-level lazy loading for secondary pages when they exist; the homepage/artwork needed immediately remains readily available. Plan route-change focus, title/description updates, a brief announcement and scroll handling explicitly: the router does not decide the site's focus policy. Preserve history restoration and anchors rather than resetting every navigation indiscriminately. [React Router accessibility](https://reactrouter.com/how-to/accessibility).

BrowserRouter needs a host that serves the SPA entry for valid deep links. Verify refresh/direct-load behaviour in the built preview and, later, on the selected host. The client Not Found page alone does not establish an HTTP 404 status. The hosting/status-code and per-route social-preview requirements must be resolved before public release; no deployment is authorised here. A client-rendered SPA is the proposed initial scope. Prerendering/SSR, if required for public search/social previews, is a separate reviewed architecture addition. [SPA hosting constraint](https://reactrouter.com/how-to/spa#4-direct-all-urls-to-indexhtml).

Stage 1 requires no new dependency. Keep its navigation as functional homepage section links until real destinations exist; do not ship placeholder links to unfinished pages.

## 5. Production boundaries and reusable components

Production belongs under `src/website/`. The following are feature boundaries, not a requirement to create every file before it has a consumer:

| Area | Responsibility |
| --- | --- |
| Site shell | Website theme, header, utility strip/Still mode, footer, page landmarks and later the route outlet. |
| Page layouts | An editorial content layout and exhibition scene composition, reused where actual pages need them. Individual exhibition artwork/layout stays expressive. |
| Telephone feature | Artwork view, conversation panel, replies, scale control, typed conversation content and small pure state transitions. |
| Motion preference | A single website-level system/manual motion policy used by the utility control, telephone and later works. |
| Content | Typed exhibition/artist/work records, slugs, asset references, theme accents and relationships. Keep authored content outside presentation. |
| Artwork metadata | Production-use records with source/prompt references, attribution, fiction labels, image dimensions, derivatives and approvals. |
| Tests/stories | Colocated pure tests and Storybook stories; built-site journey script using the existing Playwright package. |

Reuse `Button`, `Container`, `Section` and, where its existing markup can preserve the approved utility control, `Checkbox`, through `src/components/index.ts`. Native range remains appropriate because the shared library has no range component. Navigation uses links. Essential artwork conversation stays an inline non-modal disclosure rather than becoming a modal dialog.

Button/Container/Section Docs were already retrieved for this unchanged checkout; Checkbox Docs and source were checked during this planning task. Checkbox's `className` styles its input, not its wrapper: use a feature-scoped wrapper for the approved compact type/spacing rather than changing its API. Do not infer undocumented props or replace the design system with another component library. No shared API extension or refactor is planned. New page layouts/artwork components remain website-local.

Expected file scope is reviewable by stage:

| Stage | Expected changed areas |
| --- | --- |
| 1 | `src/main.tsx`, new `src/website/` source/styles/content/assets/stories/tests, gallery handoff documentation. Preserve `src/App.tsx`, shared components and all exploration source/assets. |
| 3 | Website routes/content/pages/artworks, `package.json` and `package-lock.json` for the one router dependency. |
| 4 | Existing-tooling built-site verification script/command and a narrowly scoped `.github/workflows/ci.yml` step. Existing required jobs/checks remain. |
| 5 | Acceptance/freeze records and final baseline captures/hashes. |

At Stage 1, initialise gallery-specific `docs/ROADMAP.md` and `docs/PROGRESS.md` after archiving the inherited template handoff as required by the project starter guide. Link the historical records, this plan, the selection and exploration evidence. Keep current results concise and distinguish fresh gallery checks from starter/prototype baselines.

After plan approval, Stage 1 may change `src/main.tsx` to render the website while retaining the existing App showcase and regression story. Add a website stylesheet and approved image derivatives without importing the exploration bundle. Storybook discovery, Vitest logic discovery and website coverage are already configured for `src/website/`; verify actual discovery rather than rewriting that infrastructure unnecessarily.

## 6. Telephone state and motion

### Keep logic small and testable

Conversation content has stable named nodes: closed, greeting, lost, looking and surprise. Separate the authored messages from a small typed transition function/reducer. Actions are answer, choose a valid reply and hang up. Answering after hangup returns to the greeting. Preserve the three replies and all four approved messages.

Scale is independent, bounded to 0–100, mapping to the approved 1–1.3 scene transform. Keep the existing Slightly/Quite/Very labels and boundary behaviour. No remote AI, microphone, real call, audio autoplay or storage of conversation history is included.

Website motion policy is `system reduced motion OR manual Still mode`. Keep the manual choice across in-site route navigation in website state; no persistence/storage package is necessary. A system reduced-motion preference cannot be overridden by turning the site control off. React listens for live system changes. [Reduced-motion media feature](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion).

### Preserve the experience and handle interruptions

| Trigger | Normal motion | Still/reduced-motion behaviour |
| --- | --- | --- |
| Answer | Immediate state/text update; approved 1.5s gentle pickup wobble and approximately 0.55s panel arrival | Same content/panel and controls appear immediately |
| Reply | Written response updates without moving keyboard focus away | Same response, immediate |
| Hang up | Close the conversation; stop any unfinished arrival/wobble | Close immediately |
| Scale input | Existing approximately 1s transform response, without moving text/control layout | Apply chosen scale instantly |
| Still/system change, page exit | Cancel owned movement and show the correct current state | No residual movement or hidden timer |

Use CSS first. If an observed rapid interaction requires imperative cancellation, use a locally owned Web Animations API animation and cancel it on hangup, preference change or unmount. No general animation orchestration framework is proposed. [Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API), [Animation cancellation](https://developer.mozilla.org/en-US/docs/Web/API/Animation/cancel).

Only animate transform/rotation/opacity where practical. Keep the story text and essential controls readable throughout. Do not add ambient loops, scroll hijacking, extra pointer following or a redesigned transition language merely because the page is being made production-ready.

## 7. Accessibility and overlap acceptance

Target WCAG 2.2 AA. Preserve the skip link, meaningful heading structure, semantic landmarks, descriptive artwork alternative text, visible focus and explicit fictional-content labels. Use a labelled range with native arrow/Home/End behaviour and meaningful values. Touch controls should have approximately 44px usable targets and adequate separation.

The phone is a disclosure. Its trigger exposes expanded state and the controlled panel. Opening retains focus on the trigger; Tab reaches replies naturally. Announce the changed written response politely in one stable region without rereading all controls. Closing while focus is inside the panel returns focus to the answer trigger before that focus target disappears. A scoped Escape action may hang up when focus is in the conversation; it must not capture unrelated page/browser keys. There is no focus trap.

Check at 320, 375, 768, 1024 and 1440px, including intermediate widths, landscape, long text, 200% zoom and narrow reflow. Test keyboard-only use, touch, system reduced motion and manual Still mode, including preference changes mid-animation. Use current Chrome, Safari/WebKit and Firefox where available; include actual mobile touch and screen-reader checks. Record unavailable checks as unverified and obtain explicit acceptance of material gaps before final freeze.

Overlap verification must check individual geometry, not just document overflow:

- Heading versus sculpture/crop, navigation and sticker in default/max-scale states.
- Speech panel versus title, reply controls, exhibition label, scale row and viewport edges.
- Focus outlines versus transformed borders, artwork and clipping regions.
- Mobile open/closed conversation, every reply length and the transition between layouts.
- Start, intermediate and end frames of wobble/arrival/scale, plus quick answer/hangup/reply sequences.

Intentional artwork/type overlap is part of the art direction. Text readability, input hit areas and focus visibility must remain clear. Fix collisions by reserving space, positioning or sizing locally; hiding text or clipping focus is not a valid fix.

## 8. Artwork records and performance

The approved master is `round-two/assets/d-strange.png`, generated with the built-in imagegen tool, 1536 × 1024, SHA-256 `04e8a22e952f24cfe44a9039e517d7884c64a0f37cff553f224195dd27f60232`. The existing JPEG is 261,879 bytes. The exact original prompt is key `d` in `round-two/assets/prompts.json`; origin/derivative checksums are in its manifest. D's approval is recorded separately so the original exploration provenance remains intact.

Carry the original prompt, generation tool, master hash, visual approval, derivative recipe, dimensions, intended use and credit into a production artwork register. Preserve the original PNG without overwriting it. New work gets its own prompt, origin/author, licence/terms evidence, approval and crop records. Existing system fonts are not redistributed; any new font file needs its own licence evidence. No external licence file or exclusive copyright entitlement is invented for generated artwork. Do not attribute generated imagery to a real artist or imply the fictional exhibition is a real event.

For Stage 1, use responsive derivatives of the approved master, approximately 640/960/1280/1536px where useful, with JPEG fallback. Keep the approved colour and composition; check compression and each actual crop against the baseline. Use a separate appropriately sized lemon/detail derivative when it reduces unnecessary image work. WebP/AVIF may be used if a suitable existing encoder is available and visual quality is verified; no new encoder/package is assumed.

Specify image dimensions/aspect ratios to reserve space. Load the primary scene promptly and lazy-load below-fold artwork. Keep exploration screenshots and other concepts' assets out of the production runtime bundle. No external font request is planned. Avoid permanent full-scene `will-change`, recurring animation loops and per-pointer React rerenders.

Proposed Stage 1 budgets, to measure rather than claim now: homepage initial JS at most 120 KiB gzip, CSS at most 25 KiB gzip, largest scene derivative around 300 KiB or less, and initial mobile transfer around 1 MiB or less. Measure mobile LCP (target 2.5s or less), CLS (0.1 or less), control latency and a browser trace during motion using a recorded viewport/device and repeatable CPU/network conditions. Field INP is not established by a single lab run. Keep image/art quality central; any budget exception requires measured evidence and an explicit tradeoff rather than silently degrading the approved work.

## 9. Tests, CI and security

### Pure logic tests in the existing Node project

Test conversation transitions, invalid/stale reply handling, repeat answer/hangup, scale boundaries/clamping/labels and the system/manual motion truth table. Validate content slugs/relationships and referenced artwork records as the content actually grows. Do not create a generic state-machine/content framework or mirror CSS in unit tests.

### Component/page stories and built-site browser checks

Add colocated stories for phone closed/open/replies, scale extremes, interruption and still/reduced states, and representative website pages. Existing Storybook accessibility tooling should make violations fail for the new production stories. Keep all existing tests and supported shared-component states intact.

Use installed Playwright for built-site navigation journeys: keyboard/touch controls, all replies, hangup/focus restoration, rapid actions, live motion changes, screenshots/geometry, valid/missing slugs, back/forward, anchors, direct URL loads/refreshes, accessible page titles/headings, mobile layout and missing-image resilience. Keep these checks distinct from the Node tests and human visual acceptance.

At Stage 4, add one explicit built-site browser verification command/CI step using existing tooling, with a server lifecycle that cleans up on pass/failure. Keep the current CI Node 24 setup, pinned actions, read-only permissions, Chromium install, all-project coverage, both builds, coverage upload and final lint. Any extra engine/download requirements must be documented. The connected Storybook MCP currently exposes Docs tools only; do not claim its unavailable test/preview tools ran.

Run the existing full checks after implementation: `npm run lint`, `npm exec --no -- tsc -b`, `npm test`, `npm run test:coverage`, `npm run build`, `npm run build-storybook`, then `npm run lint` and `git diff --check`. Run focused checks during changes and the built-site verification before handoff. Existing coverage already includes production website code. Historical 68-test and 508-prototype-check results are reference evidence, not future production passes.

Before the router addition, repeat full and production dependency audits and check actual current peers/lockfile resolution. Existing `docs/DEPENDENCY_REVIEW.md` records two moderate development-package entries and a 9 December 2026/before-dependency-change review trigger; this is an inherited finding, not a fresh security assessment. Do not hide findings, force incompatible overrides or run an unreviewed major upgrade to make an audit green. Record owner/next action for accepted residual issues and treat a new production-reachable high/critical issue as a release blocker.

The site is authored static content. Keep conversation data local, render text safely, retain loopback-only development tooling and introduce no analytics, remote forms or secrets. Review host security headers, deep-link handling and asset caching when a host is selected; no hosting configuration or deployment is changed in this planning task.

## 10. Implementation stages and approval gates

| Stage | Work and concrete evidence | Exit condition |
| --- | --- | --- |
| 1. Production homepage and telephone | Copy/adapt only approved D into website-local code; site theme/shell, artwork derivatives, conversation logic, scale, motion preference, accessibility and focused tests. Existing showcase remains preserved. Produce reviewed-size captures and a baseline comparison/change log. No new package needed for this stage. | Homepage works and relevant checks pass; proposed production-only changes are visible for human review. |
| 2. Human visual and interaction review | Show baseline and production at desktop/mobile sizes plus open phone, replies, scale extremes, keyboard, touch and still/reduced states. Identify any necessary difference rather than silently calling it polish. | **Explicit human acceptance of the production homepage and telephone. Stop here until accepted.** Fix and recheck scoped issues without redesigning accepted areas. |
| 3. Remaining pages and exhibition experiences | Add the checked/pinned router package and eight page types; two fictional exhibitions, three artists and two works as scoped above. Reuse the accepted telephone and brand shell; author the second exhibition's distinct D-aligned artwork/layout and interaction. Update asset/content records and relevant tests. | Complete destinations, consistent brand, distinctive exhibitions, real links and original/credited assets ready for full review. |
| 4. Full quality verification | Full commands and built-site CI step, actual CI workflow review, accessibility/touch/keyboard/overlap/reduced-motion checks, cross-browser/device evidence, performance measurements and dependency audits. | All required executed checks pass; remaining limitations/security findings are explicitly resolved or presented for acceptance, not marked passed. |
| 5. Final human approval and design freeze | Review all pages, both exhibitions, interactions, asset credits, performance findings and any remaining verification limits. Record accepted design, source/asset hashes and representative captures. | **Explicit final visual and functional approval. Freeze the production design.** Continue scoped bug/security fixes; future creative changes need review. Commit, push and deployment still require separate authorisation. |

Approving this plan authorises Stage 1 and its verification. Stage 3 is conditional on Stage 2 acceptance; its one named routing dependency is within this plan only if the plan is approved. No extra package, shared-library refactor, CMS/backend, physical 3D scene or new direction is implicitly authorised. Keep a concise progress record with fresh check results, human correction rounds, permissions, failed attempts/retries and unverified items.

## 11. Current evidence and next decision

Planning inputs were the actual repository, current Git state, public exports/component guide, relevant source/Storybook Docs, approved D captures, original artwork/prompt register, existing test/coverage configuration, actual CI workflow and dependency-review record. Official React Router and MDN documentation above supports the routing and browser-animation choices. Package compatibility/security will be checked again when installation is authorised.

No production implementation, asset regeneration or dependency installation has been performed for this plan. No new production tests/builds or remote CI pass is claimed. This task verifies preservation and documentation consistency only.

**Next decision: approve this implementation plan to begin Stage 1, or request a specific plan revision.**
