# Reusable techniques and lessons

OTHER SPACE is complete and frozen. This is a record for future design-system work, not permission to edit my-design-system, promote feature components, update packages or change another completed project.

日本語: 使い回せるのは、見た目をそろえる部品だけやないよ。動きの意味、操作しやすさ、画面の高さ、元の作品を守る確認方法も次に活かせるで。

Simple English: Reuse good behaviour and clear checks. Keep each artwork’s own visual character.

## Compose accessible behaviour; keep art direction local

Reuse Button, Checkbox, Container and Section through the public entry point. Keep expressive page layouts and feature CSS outside the shared library. Existing component APIs, focus behaviour and original showcase/examples remained intact. Do not force an artwork into a generic card grid. Promote a local pattern only after another real consumer demonstrates a stable shared need, with separate approval, Docs and tests.

Potential future work: document a composition recipe for native labelled ranges, disclosures and artwork controls. No new shared component or API has been introduced during finalisation.

## Meaningful motion with an equivalent still experience

Animate a deliberate action rather than adding continuous decoration. CSS transforms and a small pure reducer were sufficient; no animation dependency was needed. Manual Still mode persists across routes, and the live system reduced-motion preference always wins. Written status and accessible controls preserve meaning when changes become instant. Telephone Escape restores focus to its trigger. Native controls support keyboard/touch without mandatory dragging.

Potential future work: a documented motion-policy composition pattern. Do not copy page-specific aesthetics or automatically export this gallery’s provider as a generic API.

## Viewport height, scale and protected artwork elements

A width-only check missed that a large scene and its slider could not be seen together. The first shrink-to-fit proposal solved geometry but lost artistic impact. Human review selected floating controls instead. At1280×600, B preserves about90.6% of the original photographic scale instead of A’s42.2%.

Test width and height, including short windows and both sides of breakpoints. Measure the canvas, controls, can, bowl, cloud, handwritten note and focus indicator in the actual operating view. Keep object proportions intact; trim negative space only as an explicit art-direction choice. Test every slider step, waiting/released states, reversal, reset and real pointer movement. Automated geometry supplements human judgement; it cannot approve artistic quality.

## Intentional responsive behaviour and live reflow

Desktop and mobile need not place an artwork identically. Document the reason and preserve the approved mobile composition. B uses right-hand negative space and a narrower desktop flight corridor. A live resize exposed stale transforms even though both endpoint layouts were valid. A feature-local ResizeObserver settles only obsolete resize motion, ignores the initial unchanged notification and disconnects on unmount. Normal choices retain their animation; there is no per-frame application animation loop.

Potential future work: add live responsive transitions and control/feedback co-visibility to UI review guidance. Do not promote the resize hook until another actual use establishes its contract.

## Original art, provenance and stable references

Keep masters, exact prompts, derivative recipes, hashes and rights notes. Distinguish fictional artist roles from production authorship. Do not invent a Creative Commons licence or exclusive copyright claim. Responsive JPEG/transparent PNG delivery kept the original art quality and composition; local system font stacks avoid redistributing font files.

Freeze reviewed references. The historical original/A renderer is stored separately so a production import cannot silently rewrite the earlier comparison. All seven creative explorations, original assets and decision history remain preserved.

## Verification and honest handoff

Use pure logic tests for rules, Storybook interaction/a11y tests for states and built-site Playwright checks for real routing/layout/motion. Keep test servers self-cleaning and CI actions pinned with read-only permissions. Verify generated Docs imports instead of exporting private page features to patch metadata. Native Storybook Docs worked; unavailable native test/preview tools were replaced by the existing CLI/browser workflow.

Record actual commands, exits, profiles, retries and dates. Three cold throttled loads are lab measurements, not field INP, device FPS or a Lighthouse score. A test pass does not clear dependency findings or establish unrun device/screen-reader checks. Final human approval is distinct from technical verification.

## Evidence and commit hygiene

Commit original assets, compact verification summaries, deliberate review captures and decision records. Keep node_modules, build/coverage/Storybook outputs, logs, raw browser traces and temporary path-bearing debug dumps local or in CI artifacts. Preserve history instead of deleting or deduplicating referenced screenshots without a separate plan.

Related records: [cloud/viewport lessons](../stage-5/floating-controls/CLOUD-AND-LESSONS.md), [final verification](VERIFICATION.md), [dependency review](DEPENDENCY-REVIEW.md), [commit review](COMMIT-REVIEW.md).
