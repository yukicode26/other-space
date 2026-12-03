# OTHER SPACE Stage 2 review

**Stage 1 is implemented. This handoff stops for human visual and interaction review. Stage 3 has not begun.**

- Production build: http://127.0.0.1:4173/
- Side-by-side review: http://127.0.0.1:5173/docs/stage-1/comparison.html
- Approved D: http://127.0.0.1:5175/d.html
- Storybook states: http://127.0.0.1:6006/?path=/docs/website-other-space-home--docs

## Screenshots and approved comparison

| View | Production | Approved D, freshly captured at the same viewport |
| --- | --- | --- |
| Desktop 1440 × 1000 | [Viewport](evidence/production-1440.png), [full page](evidence/production-1440-full.png), [open telephone](evidence/production-1440-open.png) | [Viewport](evidence/reference-1440.png), [full page](evidence/reference-1440-full.png), [open telephone](evidence/reference-1440-open.png) |
| Mobile 375 × 900 | [Viewport](evidence/production-375.png), [full page](evidence/production-375-full.png), [open telephone](evidence/production-375-open.png) | [Viewport](evidence/reference-375.png), [full page](evidence/reference-375-full.png), [open telephone](evidence/reference-375-open.png) |

Nine measured landmarks at each size have **zero position/size difference**: header, telephone scene, heading, artwork frame, answer control, sticker, control row, story layout and detail frame. The recorded typography values also match. The screenshot artwork-region mean absolute RGB difference is **0/255 at desktop** and **0.695/255 at mobile**, where a smaller responsive JPEG replaces the original full-size delivery. This is supporting evidence, not automatic human design approval.

The original image was not regenerated. The 1536px approved JPEG is copied byte-for-byte. The smaller images come from the original PNG with the existing sips tool. Composition/crops, sculpture, colours and font roles remain D's. No other concept's artwork, styles or screenshots are imported into the production bundle.

Expected production differences: the prototype review strip is now a location/Still-mode utility strip, and the footer returns to the artwork. The original telephone dialogue, scale labels, humour and story footnote are retained. The logo's hidden reading-name spacing and decorative arrow semantics were corrected without a visual change. Keyboard focus makes the arriving panel immediately readable.

## Try the artwork

1. Answer the unexpected. Try “I got lost”, “Just looking” and “Surprise me”. Hang up and answer again; it returns to the greeting.
2. Move “How unreasonable?” from minimum to maximum. The sculpture scene grows from 1 to 1.3 without moving the controls.
3. Use Tab, Enter/Space, range arrows/Home/End and Escape inside the conversation. Escape hangs up and restores focus to the trigger. Focus is not trapped.
4. Try Still mode and your OS reduced-motion preference. Direct choices remain usable, all movement stops, and an active system preference cannot be overridden by the site checkbox.
5. Compare the actual desktop/mobile image crop, typography, nav, sticker, panel, shadow and humour. Check default, open, moving, focused and still states.

The conversation is a written local artwork. No call, microphone, remote AI, analytics or personal data transmission was added.

日本語：Dと本番ホームを並べて、文字・色・構図と電話の操作を確認してほしいでね。気になる所があれば、その範囲だけ直すよ。承認をもらうまではStage 3へ進まないね。

Simple English: Compare the approved D prototype with the production homepage. Try the phone, scale, keyboard and still mode. Stage 3 will wait for your approval.

## Actual checks and performance

The current executed results and limitations are in [PROGRESS.md](../PROGRESS.md). Machine-readable [browser results](evidence/browser-verification.json), [performance results](evidence/performance.json) and [animation trace](evidence/animation-trace.json) are saved locally. Test/build logs are also under evidence; logs are ignored by the repository's existing ignore rules, so the durable summary records actual results separately.

Performance uses the actual dist build with gzip text assets, a 375 × 900 viewport, DPR 1, 4× CPU slowdown, 1.6 Mbps download, 750 Kbps upload and 150ms latency. Three cold local Chromium runs yielded median LCP **1.296s**, CLS **0**, and approximately **390 KiB** navigation/resource transfer. The sampled telephone-motion traces contain 154–164 renderer tasks per run with no task over 50ms. These are emulated lab results, not field INP, guaranteed device FPS or physical-mobile measurements.

## Remaining limits

Only the installed Chromium engine was available. Touch and 200% zoom/reflow were emulated; native browser-zoom UI, Safari/Firefox, physical-device and screen-reader checks are unverified. Font fallback appearance on other operating systems needs later review. Actual remote CI was not triggered; the current workflow was inspected separately and retained. Existing moderate development-dependency findings remain documented in [dependency review](../DEPENDENCY_REVIEW.md); no fresh registry audit or package change was made in this stage.

The live Storybook server on port 6006 retained the old cached generated import for the new feature page. Its actual stories run, and the fresh static Storybook manifest now correctly points to `./website/HomePage.tsx`. The existing server was not stopped; its preset metadata needs a normal restart to pick up that adapter extension. No HomePage export was added to the shared component API to work around it.

No remaining pages, router, new dependencies, commit, push or deployment. This is not final production design freeze.

## Restart commands

From the repository root, using installed dependencies:

```sh
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

The preview command serves the existing dist build. After changing production source, run `npm run build` first. The exploration server remains independent:

```sh
npm exec --no -- vite --config explorations/other-space/vite.config.ts
```

Reproduce focused and browser/performance checks:

```sh
npm test -- --project=logic
npm test -- src/website/HomePage.stories.tsx
node scripts/verify-stage1.mjs --url=http://127.0.0.1:4173
node scripts/measure-stage1.mjs
```

The measurement script starts and closes its own loopback gzip server on port 4174. Production page tests use the existing package setup; no extra dependency is required. Full repository commands are listed in [the approved plan](../../explorations/other-space/PRODUCTION-PLAN.md).
