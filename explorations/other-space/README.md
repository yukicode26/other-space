# OTHER SPACE — seven creative explorations

The current comparison is **http://127.0.0.1:5175/index.html**. It includes A–G, with full interactive links and mobile captures. The newly requested D–G live under [round-two](round-two/README.md); their original artwork, exact built-in imagegen prompts and provenance are saved in [assets](round-two/assets/manifest.json).

All seven homepages remain intact. The comparison and exploration readmes are preserved historical review evidence; their earlier candidate labels are superseded by the selection record. A–C remain intact. The earlier comparison is preserved at **http://127.0.0.1:5175/round-one.html**. The original project files are unchanged. The only earlier exploration infrastructure edits are the comparison HTML entry and the exploration Vite input list, plus documentation updates.

**Selected direction: D — BEAUTIFULLY STRANGE.** The user approved D’s visual identity, original artwork and telephone experience. Read the [production implementation plan](PRODUCTION-PLAN.md) and [selection record](SELECTION.json). Implementation-plan approval is pending; production work and dependency installation are not authorised yet. Current state and verification records are in [PROGRESS.md](PROGRESS.md).

Restart the preview from the repository root:

```sh
npm exec --no -- vite --config explorations/other-space/vite.config.ts
```

日本語：Dを採用案として記録したよ。7案の画面はそのまま残して、今は本番の実装計画の承認を待っとるでね。

Simple English: D is the approved creative direction. All seven prototypes are preserved. The production plan is waiting for approval.

---

## Preserved round-one notes

### Round-one creative previews

Three independent React prototypes, awaiting human creative approval. Nothing here is the approved production website.

Open the running comparison at **http://127.0.0.1:5175/index.html**.

| Concept | Full interactive preview | Signature interaction |
| --- | --- | --- |
| A — THE SPACE BETWEEN | http://127.0.0.1:5175/a.html | Separate two contour fields; scroll shifts the title apart |
| B — PRINT IN MOTION | http://127.0.0.1:5175/b.html | Toggle three ink plates, change registration, pull a new print |
| C — LIGHT ROOM | http://127.0.0.1:5175/c.html | Move light through a glass-like sculpture; select a light scene |

All layouts adapt to the actual viewport. The comparison links to full mobile captures as well as live pages. Its thumbnails are actual browser captures, not mockups.

## Run without changing the project

From the repository root, using the already installed dependencies:

```sh
npm exec --no -- vite --config explorations/other-space/vite.config.ts
```

This uses a separate HTML entry, Vite config and port. `src/main.tsx`, production styles, shared components, package files and all other original tracked files remain unchanged. No packages were installed. Stop this preview server with Ctrl+C in its terminal.

The prototypes use React, TypeScript and Tailwind v4 with the original public component entry. Container, Section and Button are reused. Their native attributes and APIs were checked in source after reading native Storybook MCP Docs. A native range input provides the continuous artwork controls; no existing shared component covers that control. All artwork and layout components remain local. No shared API was extended.

日本語：本体を変えずに、別の入口から3案を表示する作りだよ。共有の部品を使って、作品と見た目はこのフォルダに置いとるでね。

Simple English: These previews have their own entry point. They reuse the existing components. The artworks and page styles stay in this folder.

## Visual systems

The page-specific colour values map to the existing semantic token roles. They do not change the global design-system definitions.

| Concept | Palette | Typography | Composition and motion |
| --- | --- | --- | --- |
| A | Paper `#F6F6F0`, surface `#EDEEE8`, ink `#202321`, ultramarine `#2448D8`, muted `#62665E` | Helvetica Neue display and body, Courier New utility; light, large display with tight tracking | Separated name, open space, symmetric line interference. Scroll-driven title in supporting browsers; static title otherwise. Slider changes contour distance. |
| B | Paper `#F3E8CE`, ink `#24231E`, vermilion `#E24C35`, blue `#264BA7`, yellow `#F4BC37`; darker red `#AC271C` for controls | Impact display, Arial body, Courier New utility | Stacked poster headline beside a tilted print; mobile stacks the poster below. Ambient ink registration cycle; deliberate plate and edition controls. |
| C | Midnight `#151E29`, surface `#1C2837`, frost `#E7ECED`, muted `#A7B4C1`, citron `#D5E7A3`, lilac light `#BEC7FF` | Georgia display and italics, Helvetica Neue body, Courier New utility | Quiet room, serif invitation, translucent sculpture. Slow light drift, pointer response and explicit position/scene controls. Mobile gives the sculpture its own space below the text. |

Fonts use local system font stacks; no font files are fetched or distributed. Metrics may differ where a named font is unavailable. The current visual evidence is macOS Chromium, not a guarantee of identical fallback rendering on every platform.

## Interaction and accessibility

- Each page has a skip link, semantic main/navigation/sections, named SVG artwork and visible keyboard focus.
- Tab to controls; use Enter or Space on buttons and the checkbox, arrow keys on range inputs. Pointer movement is optional.
- Still mode stops ambient motion, transitions and scroll animation, including C's pointer response. All direct controls remain usable as immediate state changes.
- The OS reduced-motion preference is honoured at load and when it changes. While that preference is active, the checked Still mode control cannot override it.
- The whole SVG is exposed as one described image; individual decorative strokes do not clutter the accessibility tree.
- Site links navigate to real sections within each homepage. These are homepage explorations, not completed multipage sites.

## Assets and rights

Interval, Overprint and Soft Matter are original SVG studies created with AI assistance specifically for this exploration. Their source is in App.tsx. They use geometric primitives and gradients; no external artwork, photographs, textures, reference images or font downloads are included. The preview screenshots are captures of these prototypes. No external asset licence is required for the geometric source; this record is not a claim that AI-assisted output has exclusive copyright protection.

OTHER SPACE, Mara Vale, Ivo Reed, Nia Sol and the exhibitions are fictional. The SVG studies are credited to the project separately from the fictional exhibition descriptions. There is no physical venue, booking system or real event. Dates are illustrative. All concept visuals are **candidate direction evidence**, not approved production assets.

## Verification

```sh
node explorations/other-space/verify.mjs
npm exec --no -- tsc -p explorations/other-space/tsconfig.json
npm exec --no -- vite build --config explorations/other-space/vite.config.ts
```

The verification script uses the already installed Playwright and axe-core packages. It exercises all four pages at 320, 375, 768, 1024 and 1440px, in normal and reduced-motion modes, and checks keyboard controls, resets, motion preference changes, artwork updates, comparison links and preservation of every original tracked file. It captures desktop, mobile and artwork states in `evidence/`. The comparison imports six of those captures as assets, so those screenshots must exist before building. The committed-candidate source and current screenshots are already present; regenerate them after visual changes before a new build.

The isolated build is written into `node_modules/.cache/other-space-preview`; it does not replace `dist`. Shared regression tests and prototype browser checks have separate results. Starter coverage does not include the prototypes. Read PROGRESS.md and evidence/verification.json for fresh results and limitations.

Native Storybook MCP `docs-list` and `docs-show` succeeded in this session for Button, Container and Section. The website-builder skill was read and applied. The connected MCP exposes only the three documentation tools; no `stories-preview`, `test-run` or story-instructions tool was available. The standalone prototypes are outside the original Storybook inventory; their own Playwright runner and the repository's existing regression commands were used instead.

Human creative approval is pending. No production implementation, dependency installation, commit, push or deployment is authorised by this preview work.
