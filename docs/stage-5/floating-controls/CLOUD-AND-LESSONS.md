# B — cloud intent and lessons

B Floating Controls was explicitly approved by the user for composition, impact and slider usability. Production implementation and verification are authorised; final human acceptance and design freeze are now recorded in ../../final/APPROVAL.json. Exact approval is recorded in APPROVAL.json.

## Intentional responsive art direction

The desktop/mobile difference is intentional. The approved exploration notes already specify a right-hand negative-space flight corridor for B, rather than the original mobile placement. A wide desktop panorama has a different balance of empty wall, large watering can, bowl and handwritten note. Its cloud travels in clear air with a narrower horizontal range so it cannot obscure those elements. The approved mobile composition remains the original full3:2 scene and wider movement.

| Presentation | Initial cloud anchor | Wind travel while held | Wind travel after release |
| --- | --- | --- | --- |
| Approved mobile, <=640px | left49%, top31% of canvas | ±3% of canvas width | ±15% of canvas width |
| Approved desktop B, >=641px | left68%, top28% of canvas | ±1% of canvas width | ±5% of canvas width |

The UI range remains−100to100 in steps of5. In both compositions, west moves left and east moves right, with a continuous linear mapping and the same reversible choices. Release moves upward; Return restores calm and the held position. The existing1.7s easing follows a choice; Still mode and system reduced motion remain instant. The shared pure reducer/position values are unchanged; responsive presentation maps them to its composition in scoped CSS.

日本語: 雲の違いは意図した調整だよ。デスクトップでは、じょうろや文字を隠さんよう右側の余白を使っとる。モバイルは承認済みの位置と広い移動を保つよ。

Simple English: The two layouts use different clear spaces. Both keep the same choices. The approved mobile artwork stays unchanged.

## Unintended resize clipping, corrected

The investigation reproduced one separate defect. After releasing the cloud at100% east on640px mobile and resizing to641px desktop, the old mobile transform animated inside the new desktop anchor. The cloud’s right edge briefly reached692.28px in a641px canvas and remained clipped at intermediate frames. This was not an artistic decision.

A feature-local ResizeObserver now finishes an obsolete cloud transition when the actual stage dimensions change. Its initial same-size notification is ignored. Responsive reflow therefore settles to the correct composition before the next painted frame; it does not replay the old flight corridor through the new one. Ordinary release, wind changes, reversal and return retain their animation. The hook disconnects on unmount and does not run a JavaScript animation loop or change React state per frame.

Resizing intentionally switches between the two responsive compositions. This is not a promise of a continuous cross-device morph. The fix removes unintended residual motion/clipping after that reflow without changing either approved resting pose or mobile interaction.

## Narrow desktop boundary correction

A separate check at1100×600 found the can’s upper bound16.17px above the frame: the normal-flow control breakpoint reduced canvas height without applying the same image-width safety cap. The narrow desktop wrapper now uses its corresponding height-based width cap. The protected can bound is18.30px inside the canvas afterward. This affects only constrained cases near that breakpoint; all nine approved-reference viewport compositions remain within the same0–0.33px rounding tolerance. The final matrix now includes1099/1100/1101px at600px height and1100×768 as well as both sides of the mobile breakpoint.

## Lessons recorded

1. Viewport height must be tested with width. Horizontal overflow checks and a wide screenshot do not prove that a moving artwork and its controls can be seen together. Test shorter windows, including1280×600, and the point where the user actually operates the slider.
2. A geometric fit is not enough. The first size-reduction proposal technically fit but reduced the can’s scale to42.2% at1280×600 and lost the approved impact. B retains about90.6% by changing control placement and trimming empty upper wall. Human artistic review remains essential alongside measurements.
3. Place controls in relation to protected artwork elements and visual feedback. Test the can, bowl, handwritten note, cloud and focus ring at the full input range, not just the default/end image. B uses a loan-slip label at the lower edge and a normal-flow label on narrower desktops; it is not fixed to the browser viewport.
4. Test live responsive transitions, not only separate screenshots. Valid endpoint layouts can still clip while an old animated transform is transferred into a different anchor.
5. Preserve reviewed references as stable evidence. Original/A now use a frozen pre-B renderer in the exploration folder so changing production cannot silently rewrite the earlier comparison. Original seven exploration concepts, source artwork and all historical captures remain intact.

No image was regenerated or recompressed. Original prompts, master/derivative hashes and rights information remain in src/website/assets/weather-artwork.json and artwork.json. No shared API, package, telephone conversation or unrelated page was changed.
