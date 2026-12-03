# Borrowed Weather — desktop alternatives

Human review round2 at Stage5. Nine of ten final criteria remain approved. The previous size-reduction proposal was not accepted because the work lost too much impact. No new alternative is selected. Production and the original seven exploration concepts remain unchanged.

## Compare and try

- Four-way screenshot comparison: http://127.0.0.1:5173/docs/stage-5/weather-layout-alternatives/comparison.html
- Interactive index: http://127.0.0.1:5176/
- B: http://127.0.0.1:5176/?variant=b#artwork
- C: http://127.0.0.1:5176/?variant=c#artwork
- Original/A also remain interactive from the index. The earlier size-reduction review and evidence are preserved under weather-layout-review.

The review shell is context only. No other production section is redesigned. These four artwork/control regions are the proposal.

## B — Floating Controls

A small butter-yellow loan slip rests across the lower edge of a large scene. Its plum spine, folded corner and short written response borrow the gallery’s visual language. The release button and native wind slider remain readable and keyboard accessible. The bowl, can, cloud, handwritten text and object shadows remain clear of the label.

At1440×900 the photographic image retains the original1440px width. At1280×600 it is1159px wide, about90.6% of the original object scale rather than the previous proposal’s42.2%. A little empty upper wall is cropped on short windows; the sculpture itself is not stretched, cropped or regenerated. A small safety limit handles unusually wide, short windows. The label partly crosses the image edge; at641–1100px it sits immediately below the scene so it cannot cover the bowl.

This is the stronger candidate for retaining the original immersive scale. Its tradeoff is a compact shared control/response slip, which asks for slightly more visual attention than a separate side label.

## C — Side Controls

The yellow exhibition label sits beside the artwork. “WEATHER ON LOAN” and the existing text/buttons form one quiet vertical label, rather than an application sidebar. No control overlaps the image. The canvas uses the remaining width and the same source image with its proportions preserved. A minimum label height keeps it stable when the written response changes.

At1280×600 the scene is1037px wide, about81.0% of the original object scale. It preserves more impact than A and makes the controls easy to locate, while reserving some horizontal space for the label. This is the clearer separation of looking and operating; B preserves more width.

## Composition decisions shared by B/C

- All original image files are reused read-only, without regeneration or recompression. Can/bowl photographic proportions and cloud image proportions are retained. The original master remains1536×1024; these previews do not claim newly created high-resolution detail for larger/DPR2 displays.
- On short screens, crop only unused upper wall, anchored to the floor. Protected object bounds and screenshots were checked. This is a deliberate panoramic presentation, unlike A’s smaller complete-frame presentation.
- The cloud waits and travels in the right-hand negative space so neither wind extreme covers the can or handwritten note. Its visual flight corridor is narrower than the original; the full-100to100 control range, reducer, written meaning and reversibility are retained. B also raises the note and slightly adjusts its size/held-cloud position to keep them separate. These are explicit composition changes for review, not a claim of identical cloud placement.
- Controls belong to the artwork, not the viewport: no sticky or fixed toolbar, scroll lock, forced scrolling during interaction or internal scroll pane. Requested #artwork links initially frame the artwork. Headings, artwork and following text still form a normal page.
- Desktop-only rules start at641px. The approved mobile artwork/layout is unchanged at640px and below. All original copy and controls remain available.

## Measured scale at1280×600

| Version | Canvas | Photographic object scale relative to original | Artwork and controls |
| --- | --- | --- | --- |
| Original | 1280 ×853px | 100% | Cannot fit together |
| A — previous size reduction | 540 ×360px | 42.2% | Fits |
| B | 1159.2 × 552px | 90.6% | Fits |
| C | 1036.8 × 600px | 81.0% | Fits |

Scale is calculated from the rendered image width, not the area of the cropped canvas. Both new layouts preserve substantially more object scale than A. On exceptionally wide/short screens, fitting every important object still requires a safety cap; neither proposal promises the original width at every possible aspect ratio.

## Fresh verification — review prototypes only

- **383checks passed,0failed;0runtime errors and0detected axe violations.** Both B/C were tested at1280×600,1280×800,1440×768,1440×900,1920×600,1920×1080,1024×768,768×600 and641×600.
- Waiting, released west and released east: frame/control visibility; approximate protected can/bowl source-coordinate bounds; cloud/note visibility; no important-element/control overlap; no horizontal overflow. Screenshots were visually inspected for actual composition, in addition to geometric bounds.
- Keyboard Space/Tab/Home/End, wind reset, visible focus, actual normal-page scroll delta, Still mode and live system reduced motion. Normal cloud transition remains1.7s; reduced/Still is instant.
- Eight full-page axe runs on the new alternatives, WCAG A/AA and best-practice tags. No full accessibility certification or physical-device claim.
- Fresh mobile browser contexts at375px and640px: artwork-region PNGs are byte-identical across original/A/B/C. Eleven sets of relative geometry and computed styles match actual production at375px. Cross-page PNG hashes are not used as an identical-layout claim because raster origin can differ between page shells.
- The comparison sheet loads all36screenshots; all five preview/index URLs return200; its final axe run has0violations.
- Targeted ESLint and TypeScript checks passed for the exploration source/config. No production build, full production suite, remote CI or fresh audit rerun; production code/dependencies did not change.
- All protected source/asset/package/CI/original-exploration files match the start-of-task hashes. No package/engine installed, commit, push or deploy.

Screenshots use Still mode, with matched viewport sizes. Scene views align the artwork region at the top. The separate operating view brings Original/A controls16px above the viewport bottom; B/C controls already fit in the scene view. Live previews retain the normal animation and allow free scrolling.

## Workflow and retry notes

website-builder guidance and native Storybook component Docs were used; Button is imported through the public entry point. Existing motion, original image component, reducer and labels are reused. B/C presentation is local to explorations/borrowed-weather-layouts. Native MCP preview/test tools remain unavailable; existing Playwright and axe tooling were used. No shared component API change or new dependency.

Sandbox server launch was blocked by loopback permissions; the approved retry succeeded. The first preview’s aspect-ratio constraint also reduced its width; explicit dimensions now trim empty wall without losing intended width. The isolated Tailwind entry explicitly scans existing components so their real styles load. Initial measurement code mixed responsive intrinsic dimensions with master-image coordinates; it was corrected to1536×1024. A tiny held-cloud/note overlap and narrow-C response-height movement were fixed in the exploration. Mobile tests now use fresh contexts to avoid desktop cached-image candidate rounding. Fast-refresh lint required moving components from the entry into Review.tsx; TypeScript6required --ignoreConfig for the targeted CLI check. The screenshot comparison sheet initially lacked its main landmark and unique navigation names; these were corrected and checked again. Failed initial prototype evidence is retained separately and not counted as passed.

Other engines, physical devices, unusual zoom/text sizes and final production integration remain unverified. If a direction is approved, implement only the chosen artwork/control arrangement and run relevant production regression checks. Final Stage5 acceptance/design freeze remains pending.
