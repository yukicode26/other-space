# Borrowed Weather desktop layout explorations

Review only. Production source and the original seven concepts are unchanged. No dependencies added.

Run with the existing dependencies:

```sh
npm exec --no -- vite --config explorations/borrowed-weather-layouts/vite.config.ts
```

Open http://127.0.0.1:5176/ for the original, A (previous size reduction), B (floating loan slip), and C (side exhibition label). Each preview is interactive. The surrounding review shell is only context; no change to other production sections is proposed.

Shared Button comes through the public entry point. Motion provider, original images, reducer, wind labels and original artwork component are reused read-only. B/C duplicate only the feature presentation to isolate their new wrapper/layout; no shared API is changed. base.css explicitly includes existing component utilities for this separate Vite root. Its Vite cache is isolated from existing servers.

Only desktop rules (641px and above) change the artwork presentation. Mobile artwork pixels match across all four variants at375px/640px; geometry and styles match actual production. There is no runtime AI, external weather data, forced scrolling during operation, fixed/sticky viewport UI or new asset generation.

B places a small yellow loan slip at the lower edge, partly outside the image on large screens. At narrower desktop widths it rests just below the image to avoid covering the bowl. C places the controls on a yellow side label. Both preserve image/object proportions. On short screens they trim empty upper wall rather than shrink the entire original image into a small postcard. A height-based safety cap remains for exceptionally wide/short windows. Cloud flight is confined to the right-hand negative space and the handwritten note is moved clear; this is a deliberate review-stage composition adjustment, not an unchanged cloud position claim.

No alternative is selected. Await human approval before production implementation. Comparison, evidence and caveats: docs/stage-5/weather-layout-alternatives.

The requested #artwork links initially frame the artwork. This is preview navigation, not scroll control during interaction.

## Later production selection

B was subsequently approved for production. The original/A renderer is now frozen in LegacyWeatherArtwork.tsx, using the exact pre-B markup/logic and assets, so importing production changes cannot rewrite the historical comparison. Review.tsx changes only its import. B/C presentation and all earlier screenshots remain unchanged. Current production approval/evidence lives in docs/stage-5/floating-controls; this folder remains a historical exploration.
