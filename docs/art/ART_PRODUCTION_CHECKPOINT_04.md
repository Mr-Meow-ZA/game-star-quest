# Art production checkpoint 04 — character coverage, VFX, inventory and interface candidates

## Status

The owner approved the preceding Asset Workshop's visual direction. This checkpoint is the next original art-only production review. The existing HTML game, save keys and repository game implementation remain unchanged. No Godot development, paid purchases, additional installations or public release of reference/derived artwork. Initial spending remains $0 of $7.

## Expanded original asset candidates

| Family | New output | Running coverage |
|---|---|---|
| Minette | 12 key poses for walk, interaction/celebration and defeat | 48 key poses including original 8-frame run and earlier 8 action groups; new motions are drafts |
| NPC/pets | 4 Mira poses, 4 Milo state poses, 4 individual kitten poses | Original Pip, Milo, Mira and three kitten identities |
| Common enemies | 4 poses each for bramble sprout, Foxfire wisp, dusk bat | 12 new + 4 earlier slime poses. Not a complete attack/defeat state library |
| VFX | 4 frames each for sword arc, starbolt, landing dust, pickup burst | 16 independently layered effect frames |
| Inventory | 20 portrait-sized equipment/item icons in 48x48 cells; matching atlas | All planned equipment types represented as icons, not equipment attachments or world sprites |
| UI skin | 12 static original raster components | Dialog/panel, HP/XP frames, button/slot normal and focus treatments, four icons; typography art sample only |
| Terrain | Expanded 14-tile, 32x32 core atlas | 61 exact intended directional edge pairs; deeper walls and horizontal thin-platform repetition. Inner corners/end caps still open |

Source sheets were authored against the approved original references, retained privately with SHA256 hashes, and converted to actual transparent raster exports. Prior concept art and approved run remain untouched. No generated procedural illustration or restricted third-party assets were used.

Two art-only scene-scale composition proofs combine the approved three-layer backgrounds and foreground with the new assets. The village proof combines Mira, Minette, Pip, Milo, kittens and village props. The woods proof combines sword and separate slash artwork, three new enemy families, slime and a quest-star scale trial. Character scale lineup and interface/inventory mockups are included in the new local Production Review. This is not a playable scene or implementation.

## Processing, tests and evidence

- Clear source gutters are required, with the partition method preserving disconnected particles and refusing a source without verified clear cuts. Fully transparent margins are padded, never trimmed blindly through weapons or wings.
- Frames are sampled once per pose group at a common source-to-output scale and registered to the documented ground/body/centre anchor, with recorded frame durations, source boxes, pivot, SHA256 and alternate quantized outputs. Visual phase transitions and semantic completeness are not inferred from technical tests.
- Individual icons preserve source aspect ratio, except a small explicitly bounded nearest-neighbour correction normalizing the button normal/focus artwork to the same bounds. Both button and slot focus pairs match bounding geometry; dialog/panel/slot centre alpha is transparent.
- The expanded terrain variant made two explicitly recorded boundary alpha-pixel corrections; 552 edge pixel colours were reconciled from source values. It retains all source interiors, verifies 61 declared edge pairs and uses only those joins in the proof map. It does not claim all possible joins, invisible repetition or general Godot terrain autotiling.
- Automated QA validated 48 new animation/effect frames and 36 individual assets across 96 full-colour / quantized PNG variant files, file hashes, bounds, binary alpha, nonduplicate frames, declared tile edges, two UI focus pairs, scene composites and the review's controls using a mocked DOM/canvas. Previous art tests continue to pass. Actual browser rendering and visual approval are still required.
- Six new source sheets failed the conservative common-axis uniform-grid evidence check. The outputs are actual integer raster assets, but this is **not** proof of recovering native source pixel lattices. The dedicated free Sprite Fusion CLI route was retried; required network DNS access to GitHub and crates.io remains unavailable, so no tools were installed. Do not describe the deterministic sampling process as a substitute for final manual pixel polish or verified dedicated snapper output.

## Private candidate handoff

A versioned private local candidate directory includes 75 logical asset records and 141 PNG exports: full-colour import candidates and quantized alternates in separate folders. The asset register records logical family, source-based provenance, file path, size, SHA256, pivots and timing/cell metadata where applicable. It includes six established background layers, original feature modules, and the measured terrain candidate. It deliberately omits original source sheets, third-party art, game code and save data. Do not publish this candidate without separate permission.

Build commands in the local production-pipeline directory:

```
node make-production-supplements.js
node make-terrain-catalog.js --expanded
node make-expanded-scene-review.js
node make-production-review.js
node production-review.test.js
node asset-workshop.test.js
node --test art-core.test.js grid-calibrate.test.js source-grid.test.js
node package-art-candidate.js
```

The generic source audit now has a CLI supporting a declared rows/columns/alpha threshold and a JSON report. See the separate asset pipeline runbook. This turns the verified local operations into a reusable reference for a future Codex skill. A personal skill could not be installed from the current environment because its managed skill checkout and network access were unavailable; exact native-grid/manual editor verification also remains open. Do not call the skill installed or the pipeline fully production-frozen.

## Next gate

- Owner review of new scene-scale character / UI visual direction and pose consistency.
- Produce Crystal Hollow, Starlit Pass, Crown Keep and Moonlight Arena original environment kits; independent parallax plates, props, terrain and seam tests.
- Complete the four story guardians and mandatory combat / traversal states, NPC and pet motions, world-scale collectibles and equipment attachments, full UI states and effects.
- Finish manual native-grid/outline cleanup, corner and cap artwork, village modular path, UI nine-slice and full campaign coverage. Retain visual benchmark and exact provenance; do not lower the standard just for coverage.
- Codify the proven workflow into the reusable personal skill after access is restored and its validation is completed. Only begin Godot 4/GDScript implementation after explicit final asset-quality signoff.

Only text documentation is included in this repository checkpoint.
