# Four less expected worlds — D through G

High-fidelity creative exploration for the fictional Melbourne gallery OTHER SPACE. All four directions are **awaiting human creative approval**. They are independent prototypes, not production implementation.

Open the seven-concept comparison: **http://127.0.0.1:5175/index.html**.

| Direction | Live experience | Original artwork and meaningful interaction |
| --- | --- | --- |
| D — BEAUTIFULLY STRANGE | http://127.0.0.1:5175/d.html | A giant red telephone lounging on a tiny blue chair. Answer a branching written conversation with the sculpture, hang up, and change its scale. |
| E — CUT & PASTE | http://127.0.0.1:5175/e.html | An analog-looking photographic collage of a hand, mountain, eye and flower. Drag or nudge real cutout layers, rotate them, shuffle the composition and reset. |
| F — ANOTHER WORLD | http://127.0.0.1:5175/f.html | A terracotta gallery, levitating silver sculpture and impossible stair. Choose three perspectives, travel between them, and shift the viewpoint. |
| G — BEAUTIFUL CHAOS | http://127.0.0.1:5175/g.html | A rich psychedelic print of flowers, faces and creatures. Add a mark, undo it, change composition intensity, remix the world or reset. |

The comparison uses lightweight JPEG derivatives of actual browser captures of all seven homepages and links to each full experience and mobile capture. D–G are listed first because they are the new round. A–C remain intact. The earlier comparison is preserved at http://127.0.0.1:5175/round-one.html.

## Visual direction

D is a playful sculpture campaign with pistachio green, dark plum, scarlet, blue and lemon yellow. Heavy rounded sans meets a slanted serif; a large single absurd object gives the page its character. Picking up opens the artwork's voice, with a brief gentle wobble. The mobile conversation appears directly after its trigger.

E is an editorial paper spread: fibrous scanned-looking paper, graphite/ink, red pencil, blue photographic fragments, rough contact-sheet imagery, cut typography and handwritten notes. Its portrait mobile composition places the text and image in a new sequence. The cutting table turns the visual language into something the visitor can actually rearrange.

F is a cinematic architectural room with oxidised copper, terracotta, sea blue, dark green and warm ivory. Serif typography sits within the scene; perspective selection changes the focal point and narrative. Transitions travel toward the pool or stair. This is an image-based spatial study with three views of **one scene**, not a walkable 3D environment.

G uses saturated cobalt, neon yellow, pink and vermilion; distorted condensed typography collides with a dense painted/printed image. User-authored stamps turn the exhibition poster into a visitor composition. Intensity changes crop/rotation; remix changes the colour treatment and framing. Marks arrive with a brief stamp movement; there is no strobe or flashing cycle. The composition holds twelve marks, replacing older marks as new ones are added.

## Existing architecture and isolation

No packages were installed. React, TypeScript, Tailwind v4 and the browser's CSS/pointer APIs are sufficient for these prototypes. Button is imported from the existing public entry point; its API and native button props were checked through Storybook MCP Docs and source. Each direction owns its visual design. No shared component API, styles, examples or stories changed, and no library appearance was used as a constraint on the art direction.

New UI, CSS, artwork and tests live in this directory. The exploration's index.html now opens the seven-concept atlas, and its separate Vite config includes D–G and the preserved comparison. A–C's App.tsx, main.tsx, entry.css, preview.css, HTML files, original assets and screenshots are byte-for-byte preserved. Original production files remain untouched. No backend, microphone, chat service, analytics, external fonts or remote image calls are used by the website.

日本語：D〜Gは別の入口とスタイルで作っとるよ。A〜Cと本体のコードを残して、作品の操作もこのフォルダだけで動くようにしたでね。

Simple English: D–G have their own entry point and styles. A–C and the production files are preserved. The interactions run locally in your browser.

## Accessibility and motion

Use Tab, Enter and Space for the named controls. The sliders support native arrow keys. For E, drag a piece, use the directional buttons, or focus a cutout and use the arrow keys; these have equivalent results. Each cutout has a visible focus outline, selected state and text description. Movement is bounded to keep the cutouts within the board.

Still mode removes travelling, wobble, stamping and rotation transitions. Direct composition and scene changes still work instantly. The OS reduced-motion preference is respected at load and when changed live; the control cannot override an active system preference. The page has a skip link and semantic navigation/main/headings. Image descriptions identify the original artworks. Essential information stays readable without motion.

## Artwork, provenance and saved prompts

Four images were generated with the **built-in imagegen tool**, not a CLI/API fallback. All four original PNGs are retained in assets/; full exact prompts are in assets/prompts.json. Asset filenames:

- assets/d-strange.png and assets/d-strange.jpg — *Please Hold*, giant telephone sculpture.
- assets/e-collage.png and assets/e-collage.jpg — *In Pieces*, tactile human/landscape collage.
- assets/f-world.png and assets/f-world.jpg — *No Fixed Point*, imagined architectural space.
- assets/g-chaos.png and assets/g-chaos.jpg — *Full Feeling*, psychedelic painted/printed composition.

Every image is 1536 × 1024. JPEG derivatives were encoded with the existing macOS sips tool at quality 88 for the page; composition was not altered. Their measured files are approximately 256, 780, 597 and 1,100 KiB respectively. No external photograph, publication page, artist's work, font file or texture was used. E's movable cutouts sample its own generated composition. The artwork prompts explicitly avoid existing artists, logos, copyrighted characters and watermarks.

The images are original AI-assisted candidate artwork for this exploration. They are not attributed as real work by the fictional artists, and exclusive copyright protection is not claimed. The gallery, exhibitions, artists, dates and venue are fictional; this is identified in each page's content/footer. assets/manifest.json records provenance, checksums and intended use. Creative approval is still needed before any asset is adopted for production.

## Technology and assets for a future selected direction

**These previews require no additional technology.** They use the dependencies already installed in this repository and the four locally stored images.

A genuinely walkable F would be a separate production scope: a WebGL renderer, original authored 3D architecture/sculpture assets, mobile GPU and memory budgets, loading behaviour and a complete non-3D alternative. None is installed or implied by the current image-based prototype. A physically articulated D sculpture would likewise need separate layered cutouts or authored 3D assets. These additions require a new plan and approval.

If a direction is selected, responsive image derivatives and a production asset budget should be planned around its actual views. Current bundle/file sizes are prototype measurements, not evidence of field performance. Fonts use local stacks; rendering depends on installed fonts. No downloaded font assets have been approved.

## Run and verify

From the repository root:

```sh
npm exec --no -- vite --config explorations/other-space/vite.config.ts
npm exec --no -- tsc -p explorations/other-space/round-two/tsconfig.json
node explorations/other-space/round-two/capture.mjs
node explorations/other-space/round-two/verify.mjs
npm exec --no -- vite build --config explorations/other-space/vite.config.ts
```

Capture uses installed Playwright and macOS sips for 960px JPEG comparison thumbnails; verification uses Playwright and the already installed axe-core. No install is needed. The isolated build goes to node_modules/.cache/other-space-preview, leaving the original dist entry unchanged. The screenshot imports used by the comparison already exist. After changing a homepage, regenerate its captures before building the atlas.

The verification runner covers all eight pages at five widths and two motion settings, audits the new pages and comparison at desktop/mobile sizes, exercises D–G's controls, checks comparison links and verifies original and round-one file hashes. Screenshots and machine-readable results are in evidence/. This is separate from the starter's unchanged test/coverage configuration.

See ../PROGRESS.md for fresh results, failures/retries, human-review status, provenance and limitations. No production implementation, install, commit, push or deployment is authorised by this prototype work.
