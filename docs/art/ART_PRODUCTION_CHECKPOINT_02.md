# Moonbell — art production checkpoint 02

**Date:** 2027-01-01  
**Gate:** Art-only pre-production candidate, **not approved**. No gameplay implementation, Godot integration, save-format changes, purchases, paid subscriptions, or new tool installs. Existing HTML game and save keys remain unchanged.

## Findings

The original concept art remains the benchmark. The rejected procedural Art Lab exports were not reused. The new proof uses original source-derived assets and independently generated original scene art. Keep the private inputs, candidate PNGs, viewer and third-party evaluation files outside this public repository.

- **Minette run:** 8 source-derived frames at the same sampling phase; 88×112 candidate cells, shared pivot (44,106), 96-color palette, default review at 12 fps. Competing full-color, 64-color and 112×148/72×96/64×80 cell candidates were retained. The larger candidate preserves the original outfit and silhouette better than the proposed 64px constraint. This remains a visual-scale decision for owner approval, not final engine requirements.
- **Foxfire Woods:** art-only 864×528 logical composition, with independent distant waterfall plate at 0.18 camera ratio, transparent wisteria tree at 0.52 and original terrain/props at 1.0. A mirrored far extension eliminates the hard wrap line, but the mirrored silhouette is a visual compromise. 25 original source-atlas modules and 16 experimental 32×32 tiles were extracted. Two additionally authored isolated terrain landmasses compare detail and silhouette with the modular tile trial: wild moss/rock (woods) and paved stone (village/ruins). They are larger irregular feature sprites, not interchangeable tiles.
- **Moonbell Village:** independently authored distant skyline, transparent treehouse inn, and continuous walkway cropped from the private original concept; 872×530 logical composition. The landmark PNG is 421×452 with 2px transparent padding, no partial alpha. Village sky has bounded movement rather than repeating the moon; walkway will still need modular tile/corner work. This is a genuine layered scene proof, not a replacement gameplay level.
- **Professional benchmark:** the locally inspected free Anokolisa animation demonstrates regular native cells; its palette and design language are different from Moonbell. For the hero and featured environments, original art is the better visual fit. It remains private evaluation only until license terms are verified; no third-party imagery is included in the source-derived compositions or published.

## Validation evidence

| Check | Result | Qualification |
|---|---|---|
| Run strip | 8/8 exact nonduplicates, 0 clipped frames, 0 partial-alpha pixels, shared baseline | Perceptual pose continuity and motion still require visual approval |
| GIF | 264×336, 8 frames, transparent, exact nearest-neighbour 3× review export; decoded frame count verified | GIF is review-only, not engine sprite data |
| Terrain grid | 16 candidate 32×32 tiles; 20-tile repeated strip; 27 measured assembled joins | Inner corners and thin platform adjacency are not fully validated |
| Tile adjacency | 0 measured alpha mismatches after repair; max mean RGBA edge delta 18.3515625 | Visible recurrence remains; edge difference is not artistic approval |
| Woods layer wrap | Premultiplied RGBA horizontal edge mean 0; alpha mismatch 0 for mirrored far, padded mid and ground trial | Far mirrored seam may be perceptibly symmetrical; world geometry is review only |
| Village | 3 distinct layers, padded independent landmark, mirrored road edge mean 0 | Sky intentionally bounded, not endlessly repeatable; road not yet modular |
| Scale inspection | Native, integer 2× and 3×, centered 1920×1080 captures created; native and 1080p captures visually inspected | Dedicated native pixel-grid recovery is still outstanding |
| Automated unit/smoke checks | RGBA crop/padding, shared frame baseline, alpha, pixel sampling, duplicate detection, repeat and seam checks passed. Viewer local image loading, layer/camera/terrain controls, scene/reference mode and frame selection passed using a mock DOM | A headless browser screenshot attempt produced no image; actual browser rendering has not been independently verified |

## Pipeline

Preserve the private original artwork unchanged. Record source SHA-256, dimensions, crop and sampling parameters. Use a fixed common frame scale and origin, binary-alpha cleanup with deliberate edge inspection, compare multiple palette variants, and export lossless RGBA PNG with transparent padding. Do not force arbitrary target dimensions if the original art's quality suffers. Measure tile adjacency on original-source pixels; use hand-authored landmark/feature sprites for complex silhouettes and modular native tiles for repeatable terrain. Render far/medium/foreground independently, inspect composition and wraparound; never call a flattened concept image a parallax layer set. Record export SHA-256, alpha and bounds, and test at native and integer zoom.

Local pipeline folder contains deterministic Node scripts and tests; source and outputs are private sibling folders. Run source extraction, tile trial, scene and village proof, authored-landmass comparison, GIF export, core tests and viewer smoke test in sequence. The local review viewer offers scene controls, layer toggles, scale comparison, frame stepping, adjustable 12 fps animation, reference comparison and the different terrain approaches. Local manifests preserve individual source and export hashes.

Detected local tooling: Node 26.13.0, npm 11.21.1, Git 2.53.0.windows.2, Rust/Cargo 1.94.1, Python 3.11.9. Pixelorama, LibreSprite, ImageMagick and Sprite Fusion Pixel Snapper were not found on PATH; previous official release retrieval / source transfer encountered network/DNS restrictions. The present process is integer nearest-neighbour conversion and measurement, **not yet dedicated pixel-grid recovery**. Existing image generation was used for original high-quality plates; no money spent. Reassess portable tool installation only when authorized/available. The specialized free-pack experiment did not supersede the original art direction.

## Next visual gate

Owner approval is required before locking the visual style. Evaluate the private review viewer (village, original run, forest tile versus authored wild-ledge comparison) against the original concept. Then perform dedicated pixel-grid recovery/manual cleanup, improve repeating terrain/inner corners and consistent pixel density, refine action animations, and convert the proven process into a reusable Codex game-asset-production skill. Do not start the Godot game until the art freeze is approved. No private images, restricted third-party assets or game code are included in this checkpoint.
