---
name: game-asset-production
description: Produce and validate original or authorized game-art assets from reference sheets, commissioned artwork, AI-assisted source art, or appropriately licensed packs. Use for sprite strips, pixel-grid repair, tilesets, parallax, UI, visual review and engine-neutral asset handoff; not for game mechanics, unauthorized asset reproduction, or final rights clearance.
---

# Game asset production

## 1. Establish the art gate
Read the project's existing art plan, handover, prior approvals and asset register before changing assets. Identify visual benchmark references, target play-scale, cell size, palette, art direction, rights/redistribution boundaries and budget. Ask before spending money or permission-requiring installation. Keep private references and their derivatives outside the published repository unless explicitly cleared. Never replace benchmark-grade art with cheaply drawn procedural substitutes. Use code for processing, diagnostics, layout and tooling—not to invent replacement art.

## 2. Choose the best source
Compare original source-derived art against professional licensed alternatives at actual play scale. Verify license terms, authorship, attribution, allowed modifications and redistribution for each external asset. If rights are uncertain, quarantine it. Retain the original input and SHA-256; never overwrite it. Use image generation only to create original art or edit authorized art; avoid recreating proprietary game content. Specify pose count/ordering, consistent proportions and viewing angle, distinct transparent gutters and meaningful pixel-art style. Review sources by eye; reject mixed poses, clipped content, irrelevant labels, unwanted background, and identity drift.

## 3. Normalize and extract
Use Pixelorama or LibreSprite for manual pixel edits; Sprite Fusion Pixel Snapper for lattice recovery where supported; ImageMagick, Node or similar deterministic tools for cropping, padding, hashing and checking. Verify installed versions; do not claim unavailable tools ran. Measure source-grid evidence before snapping. If no common source lattice is supported, mark the result “sampled candidate” rather than authentic recovered native pixels. Never confuse nearest-neighbor resizing or a palette reduction with recovering the original artist's grid.
- Find true transparent row/column gutters, then assign every nontransparent pixel to its slot. Reject ambiguous cuts or manually mark verified boundaries.
- Use a shared sampling scale/phase for a character sheet, not independent resizing of each pose. Retain original high-color and optional indexed variants. Do not force one palette over unrelated art.
- Crop/pad into integer cell dimensions. Align standing feet or a stable anchor; flight/effects use center or explicit anchors. Separate airborne offsets, held equipment grips and rotation pivots.
- Hard alpha is often appropriate for small sprites; preserve intentional graded alpha for glow and portraits, inspect dark and light backgrounds, and check for crop-edge artifacts. Never globally color-key interiors.
- Record exact source hash, crop, threshold, scale, frame order, per-frame rectangle, anchor, duration and all decisions. Keep new versions immutable.

## 4. Environment production
Separate far/mid/foreground planes; record camera range, repeat policy and parallax factor. Test sampled positions and boundaries and inspect visible repeats. Author texture variants that preserve compatible edge bytes. Test exact horizontal/vertical joins and actual varied arrangements; certify only tested topology. Separate fixed landmark/bridge/ramp stamps from arbitrary autotiles; never claim traversability or collision from art alone.

## 5. Validate and compare
Render an art-only proof in target resolution with actual original sprites, characters, scale and layers. Compare to concept references side by side and inspect native pixels at integer zoom. Preview motion at proposed frame timings; flag duplicate frames, foot jitter, impossible proportions, clipped parts, disconnected weapon anchors and unreadable telegraphs. Check RGBA, dimensions, SHA-256, no unintended opaque border, frame count, frame rects, pivot, repeat seams, motion and UI readability. Contrast metrics are diagnostics only: inspect warning shape and active phase independently. Compare new and previous variants on the same stage; retain the previous default when the new result is worse. Never certify an untested result.

## 6. Deliver and gate
Produce an art register with unique qualified family/id keys; exact per-export SHA-256 and size; primary and alternate; source lineage and license; cells, pivots, frames, timing, loop; tile metadata, camera/repeat factors, notes, rejected items and known limitations. Provide a local review that shows actual art, playback, terrain joins, original references and before/after samples. Keep private proof files local. Record decisions in project documentation and publish only permitted text, code and cleared artwork. Test the pack, preserve prior revisions and the existing game/save system. Do not start engine implementation until the owner explicitly approves the appropriate visual gate; any subsequent engine import is a distinct test stage.
