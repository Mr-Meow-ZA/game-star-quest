# Art production checkpoint 08 — Motion, held equipment and interaction polish

## Status
Owner approved checkpoint 07 and continuation. No Godot project, gameplay, save or original HTML game changes. Original concept quality remains the benchmark. No purchases, no permission-requiring installations; $0 of the $7 initial budget spent. All artwork and sources stay private.

## Original source derived additions
Five original source sheets, verified clear gutters and binary alpha at threshold 190; 13 four-pose groups (52 unique frames) with RGBA and P128 versions. Each row uses a common source sampling phase and scale, not independently resized pose bounds. Native source uniform-grid support was not established for any of the five.

- Minette: weapon-free low, rising and overhead attack key poses (12); wand and staff casting key poses (8). These deliberately contain no baked sword, wand or effects.
- Three matching full-body outfit studies (rose jacket, green trail vest, violet moonweave coat), four corresponding poses each. These are baked character studies, **not** independently layered garments or complete outfit-specific animation sets.
- Chest opening and checkpoint lighting, four states each. The raised chest lid changed its overall silhouette center; initial fully-open lower-base alpha overlap was only 87.5%. Bounded integer horizontal registration shifts (0, -1, 0, -3 px) match the stationary lower 20px base. Final overlap with first frame is 97.3%, 97.6%, 98.1%. Checkpoint lower-base overlap 97.9–99.3%; same bounds in all four frames. Source pixels and common scale preserved; differences are not asserted pixel-identical.
- Coin spin, standalone golden star pulse (no hanging hook) and potion shimmer, four poses each, centered in fixed world-scale cells. Original legacy versions preserved.

## Held equipment contact
Seven source-derived held-scale equipment sprites (four swords, two wands and Nova staff), target heights 43–82px versus Minette's approximately 94px body. The previous much larger inspectable attachment sheets are preserved. Existing grip coordinates traced through nearest-neighbor sampling to an opaque handle point.

Twenty manually selected hand-source coordinates across the five weapon-free action rows. All projected hand anchors verified against warm opaque source pixels near the selected location (maximum correction 3px). Angles, hand offsets from floor/root pivot, source-pixel occlusion patch and mirrored coordinate convention recorded. A small patch restores actual source hand pixels over the held weapon; no replacement hand art is drawn. Seven derived transparent contact sheets, 60 composed frames, each checked for exact stored grip/hand contact, visible weapon pixels, opaque bounds, no clipping, no penetration below the planted foot baseline, and reflected hand contact in the mirrored raster. Initial downward sword orientations penetrated the ground in two finishing poses; corrected angles verified across all sword sizes.

The resulting tracks are still authored **key-pose** sequences, not finished in-between animation, final hand rig, blend, collisions or attack logic. Staff primary hand only is validated; second-hand alignment remains unresolved. Preserve old baked sword poses as reference/alternatives but never render independent weapons over them.

## Scene-scale and transition review
34 multi-stage tracks, 266 timeline steps, 366 layer references and 34 flattened scene-scale proofs on existing approved backgrounds. Includes locomotion, jump/land, dash, hurt, defeat, NPC gestures, held weapon and weapon-free pose studies, wardrobe, chest/lantern/pickup staging, guardians, companions and common-friend/foe motion/recovery studies. Airborne and spatial offsets are separate visual proposals. No gameplay physics or game logic. Shared pivots, explicit pose durations, nonlooping end holds, and intentional frame repeats documented. Full alternate costume banks and companion in-between loops remain optional future art work. Actual browser review remains owner-side; all controls exercised in a mocked DOM/canvas against actual asset files (1,124 draw calls). Visual scene PNGs inspected for held weapon reach, wardrobe, interaction, star, jump, creature and guardian studies.

### Warning contrast diagnostic (not accessibility certification)
Mean luminance ratio over occupied warning pixels against the current art-scene background; fraction with ratio at least 3:1:
| Guardian | Mean ratio | Fraction ≥3:1 |
|---|---:|---:|
| Bramble | 7.32 | 79.7% |
| Opal | 6.87 | 82.5% |
| Nova | 2.74 | 30.8% |
| Slime King | 3.65 | 48.3% |

Nova and King need a more visually distinctive warning alternative, tested at scene scale and for silhouette/colour-independent readability. Opal's active crystal remains similar to scenery; prewarning itself measures higher. No accessibility compliance or collision accuracy claim.

## Private packaging and regression tests
Polished candidate 08: 244 logical records / 397 primary and alternate PNG exports, plus 7 held contact proof strips. All candidate 07 exports are byte-identical by SHA256. Initial private trial 08 retained immutable; corrected package is `moonbell-art-candidate-08-polished`. No private source images, derivative artwork, game or saves published. Previous grip candidates preserved byte for byte; new anchor data and art-only timeline metadata separate.

Build from existing production-pipeline directory:
```
node make-motion-polish-assets.js
node make-motion-attachment-proofs.js
node make-motion-review.js
node package-motion-polish-candidate.js
node motion-polish-review.test.js
node --test art-core.test.js grid-calibrate.test.js source-grid.test.js
node topology-interface-review.test.js
node combat-world-review.test.js
```
Local review: `production-private/Moonbell-Motion-Equipment-Review.html`.
Private register: `production-private/moonbell-art-candidate-08-polished/asset-register.json`.
New metadata: `held-equipment-anchors.json`, `art-motion-timelines.json`.
QA: `production-private/motion-polish-qa.json`.
Core, source-grid, native-grid controls and prior terrain/combat regressions pass.

## Next important gate
- Review the current artwork in motion (especially weapon angles, costumes, pickups and guardian warnings). Recommend the established rose jacket as default vertical-slice artwork; alternate full sets are separate scope rather than mismatched garment overlays.
- Improve Nova/King warning alternatives, compare original concept quality and remaining must-have vertical-slice art, verify readability, native-grid/manual editor process and provenance/redistribution. Explicitly distinguish true native pixel editing from sampled pixel-grid outputs and key poses from smooth complete animation.
- Turn the proven source-neutral workflow into a reusable Codex skill, preserving source privacy. The managed personal-skills checkout is not present in the current PC environment, and prior installation access was blocked; the project runbook is not an installed skill.
- Obtain explicit final art-quality approval before Godot 4/GDScript development. No purchases or permissions expended.
