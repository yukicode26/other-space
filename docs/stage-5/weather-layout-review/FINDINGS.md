# Borrowed Weather desktop usability review

Status: investigation only. Nine of ten final human criteria are approved. The remaining desktop concern has been reproduced. Production code, artwork, dependencies, other sections and the approved mobile layout are unchanged. No commit, push or deploy.

## Finding

This is an unintended usability issue, not an intentional artistic restriction. The approved surreal scale concerns the giant can relative to the tiny bowl. It does not require hiding the cloud while the wind is adjusted. No prior creative record asks for controls and visual feedback to be separated across viewports.

The current canvas is full-width at a fixed 3:2 aspect ratio, with controls in a separate row below. Its height is determined by width, without a viewport-height limit. At1440px wide it is960px tall; the173px control row brings the minimum combined height to1133px. A900px-tall browser cannot display both completely at any scroll position. A1920×1080 view needs1453px. Keyboard focus can bring the slider into view while leaving the cloud out of view. Wide or short windows are especially affected.

Earlier Stage4 checks verified viewport width, overflow, cloud bounds, controls, reduced motion and keyboard behaviour. They did not require the complete canvas and control row to be visible together. Their passes therefore did not establish this usability criterion.

## Recommended minimal adjustment — not applied

For the existing desktop breakpoint (641px and above), cap the artwork canvas to the available viewport height minus240px for controls and breathing room. Keep its3:2 aspect ratio, centre it within the same lavender background and let width shrink proportionally. Scale the handwritten artwork note with its canvas so it does not stay oversized after the canvas shrinks.

No crop, stretching, new artwork, new component, new library, sticky element, automatic scroll or animation/interaction change. Controls keep their current layout, labels and sizes. Apply to the shared WeatherArtwork canvas so the exhibition detail and artwork gallery receive the same fix. At640px and below the proposed rules do not apply. The exact review-only CSS is proposal-review-only.css; it is not imported or shipped.

The visible tradeoff is extra lavender space beside the canvas on wide/short screens. The sculpture remains oversized within its original composition. The rest of the page continues to scroll normally; the heading, artwork, controls and curatorial text are not all forced into one screen.

## Browser measurements

Combined height means artwork plus complete control row. The heading and following explanatory paragraph are excluded. These numbers use the waiting state at normal text size.

| Viewport | Current combined height | Proposal combined height | Proposal fits in one viewport |
| --- | --- | --- | --- |
| 1280 × 600 | 1026px | 533px | Yes |
| 1280 × 800 | 1026px | 733px | Yes |
| 1440 × 768 | 1133px | 701px | Yes |
| 1440 × 900 | 1133px | 833px | Yes |
| 1920 × 1080 | 1453px | 1013px | Yes |
| 1024 × 768 | 856px | 701px | Yes |
| 768 × 600 | 685px | 533px | Yes |
| 641 × 600 | 611px | 544px | Yes |

The proposal fits at all eight tested desktop/intermediate sizes. The1280×600 case reduces the canvas to540×360;1440×900 to990×660;1920×1080 to1260×840. Mobile375×900 stays375×250 for the canvas, unchanged.

The operating comparisons use identical viewport sizes, with the control row ending16px above the viewport bottom, a released cloud and100% east wind. All proposed desktop operating views show the full artwork and controls. Keyboard Space/Tab/End/Home and cloud containment at both wind extremes were checked on exhibition detail and artwork gallery. Normal motion remains1.7s; system reduced motion remains instant. Mobile full-page PNGs are byte-identical before/after CSS injection.

This gives users a comfortable shared viewing position; it does not pin the artwork or prevent them scrolling it away. A deliberately centred slider scroll can still put some of the canvas above the screen, even when both could fit. The recommendation solves the impossible-fit condition without taking over normal scrolling.

## Evidence and approval gate

Open comparison.html for current/proposed operating screenshots, including a short laptop viewport. measurements.json records nine viewport pairs; operating-checks.json records both routes, keyboard checks and motion settings. approval-and-preservation.json compares all recorded production files with the final Stage3 hashes. Chromium emulation only; physical devices, native zoom, other engines and unusually large text need verification if implementation is approved. The240px reserve is a measured proposal for these sizes, not a universal promise for every zoom level or browser window.

No production build, full test suite or dependency audit was rerun for this investigation, because production code and dependencies did not change. The checks above apply only to the temporary browser proposal. Await human approval before implementing the scoped CSS adjustment and running the relevant production regression checks.
