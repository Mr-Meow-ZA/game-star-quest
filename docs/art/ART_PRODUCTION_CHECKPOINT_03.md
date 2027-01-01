# Art production checkpoint 03 — action library and modular production candidates

## Status and scope

The owner approved the visual direction in the previous local visual review. This checkpoint expands that direction, not the game. New assets are production candidates awaiting motion, scale and aesthetic review; no Godot scene, gameplay logic, HTML game or save format has been changed. Spending remains $0 of the $7 initial allowance. No paid services, elevated installations, third-party art redistribution, or private reference/derived art were committed.

## What has been produced

- Minette: 36 unique key frames, eight action states (idle 4, run 8, jump 4, land 4, dash 4, sword 4, cast 4, hurt 4). 144×112 transparent cells with shared pivot (72,106). Full-colour and shared 128-colour PNG atlas and per-state strips; timing metadata and provisional visual contact markers. Full-colour run retains the exact earlier 88×112 images with horizontal padding. Source pose extraction uses transparent gutters, not blind slicing: a sword crosses a nominal slot and would otherwise be clipped.
- Pip and forest slime: four poses each, 96×80 padded cells, pivot (48,72), full-colour and 96-colour strips. Pip has one perch pose and a three-pose flight loop.
- Moonbell Village: eight distinct illustrated props: market stall, cottage, lantern post, barrel/crates, moonbell sign, fence, stone bridge and steps. Individual padded PNGs in full colour and 128-colour variants, provisional hero-relative size and origin metadata. Traversal collision remains out of scope.
- Foxfire Woods: 13 core 32×32 tiles derived from the original source atlas. 59 declared directional connections have identical adjoining RGBA pixels, including alpha, after a bounded edge reconciliation (465 changed edge pixels only). One attempted vertical side repeat failed alpha matching and is excluded; inner corners and thin platform remain unverified. The proof map uses declared connections only. Large painted/sculpted feature ledges remain the preferred visual approach for landmark terrain.
- The established visual proof still has three independent parallax layers per scene. The local visual review is preserved. A new private Asset Workshop provides animation playback, frame inspection, integer zoom, palette comparison, pivot/checker toggles, creature animation, props, terrain and QA evidence.

## Repeatable production workflow

1. Keep immutable approved references and new generated source sheets in a private source directory; store original images and SHA256s.
2. Author against the same heroine model and established environment palette. Request transparent full-body poses and generous gutters; preserve weapons/props in full.
3. Measure source pixel-grid evidence before any snapping. The offline test is a heuristic, verified against an exact 4× synthetic grid and a gradient negative control. Real input images did not support a uniform grid; do not claim verified native source pixels. Use controlled whole-sheet nearest-neighbour sampling at an explicit phase, then inspect at the target scale. Dedicated Pixel Snapper installation was blocked by package/network access; no additional tools were installed.
4. Perform thresholded alpha cleanup, detect actual row and column gutters, sample the sheet once, use explicit anchors and a shared row baseline, crop poses into padded cells; refuse clipping. Review all alpha edges and silhouette detail visually. Prop objects are scaled separately to intentional world sizes.
5. Retain full-colour exports; quantize candidates without reauthoring artwork, compare colour fidelity, and record source/outputs hashes, crop bounds, anchors and palette data.
6. Assemble authored terrain from source pixels. Describe only intentional adjacency pairs; require equal alpha before reconciling shared edges, exclude mismatches, and test the actual proof assembly against the accepted rule set. Do not infer that pixel equality ensures invisible texture repeats.
7. Review integer-zoom motion, pose transitions, alpha, prop scale, parallax, form language and seams against the original concept board and the existing professional asset comparison. Keep external comparison assets private until license terms are fully verified.
8. Preserve the original private visual review, create a distinct candidate workshop and record test results. No publish of artwork without clearance.

## Local implementation and tests

All current source art and exports are retained on the owner's PC, outside this public repository. Private local build scripts use the existing Node runtime; deterministic processing code performs cropping, nearest sampling, palette, validation and metadata generation, not procedural illustration.

From the existing local production-pipeline folder, following the earlier checkpoint's build:

- `node --test art-core.test.js grid-calibrate.test.js`
- `node make-action-library.js`
- `node make-extended-art.js`
- `node make-terrain-catalog.js`
- `node make-asset-workshop.js`
- `node asset-workshop.test.js`
- `node review-viewer.test.js`

All tests passed on the PC. Checks include actual output PNG hashes, per-frame binary alpha/padding, no exact duplicate frames, original run pixel retention, tile edge equality, file presence and interactive controls using a mocked DOM/canvas. Both hero and creature frame variants and both prop variants were validated. Real browser render smoke test attempted via headless Chrome but produced no screenshot; user review remains needed.

## Next approval gate

- Owner reviews motion and appearance in the private Asset Workshop.
- Polish key poses into smooth, visually consistent finished clips, validate anchor and action timing; create remaining NPCs, gameplay FX and interface assets.
- Complete native-scale manual/pixel-snapper evaluation and the missing tile joins; keep sculpted terrain where it delivers superior quality.
- Validate technical outputs and visual preview, then codify the proven workflow as a reusable personal Codex skill. Do not declare the skill complete before the underlying production workflow passes.
- Only after explicit approval of the visual quality and game-ready asset gate: plan the first Godot 4/GDScript vertical slice separately, preserving the existing HTML game and saves.

No private imagery or restricted third-party asset is included in this checkpoint.
