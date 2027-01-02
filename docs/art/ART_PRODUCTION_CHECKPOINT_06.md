# Art production checkpoint 06 — combat readability and interactive world artwork

## Status

The owner approved continued art production after checkpoint 05. The original concept quality and all prior private candidate exports remain the benchmark. The existing HTML game, save keys, and game implementation were not modified. No Godot development, purchases, or additional installations occurred; spending remains $0 of the $7 initial budget. Source artwork and derivatives remain private.

## New original source-derived coverage

| Family | New deliverables |
|---|---|
| Guardian effects | 32 key poses (eight four-pose strips): distinct charge/projectile/impact and ground warning/active/dissipation families for Bramble, Opal, Nova and Slime King |
| Guardian movement | 16 anticipation, jump, landing squash and recovery key poses, using established guardian cells and pivots |
| Minette | 12 supplemental jump, sword and guard/roll key poses; not an entire three-step combo or mechanic implementation |
| Companions | 16 alert, extended/tucked run and rest poses for Milo and the three distinct kittens |
| Common foes | 16 supplemental idle, charge, hit and defeat/recovery key poses for slime, bramble sprout, Foxfire wisp and bat |
| World-scale interaction | 12 items, including coin, star, moonflower, potion, key, Moonbell artifact, chest closed/open, checkpoint off/on, gate closed/open |
| Equipment | Eight vertical artwork candidates: four swords, three magic weapons, one charm; preliminary grip anchors for the seven wieldable weapons |

The four existing guardian identities are preserved. The proposed visually distinct hazards are Bramble thorn eruption, Opal crystal eruption, Nova celestial rain, and Slime King royal shockwave. These are art directions, not changes to the game mechanics. The existing boss source uses orb/spread and rain/jump behavior; the future gameplay mapping and timing require explicit design review. Minette's new defensive/roll poses are optional art coverage and do not add a roll mechanic.

## Technical and visual quality evidence

- Nine source sheets accepted after verified clear gutters and border checks. The hard-alpha threshold was 150 for the two FX sheets and 190 for the other seven. All source and export SHA256 values are recorded locally. All nine source sheets failed the conservative native uniform-grid evidence test; nearest-integer raster output is not proof of source-native pixel-grid recovery.
- 23 pose groups, 92 nonduplicate frames, 20 individual objects and 86 variant PNGs passed automated bounds, binary alpha, minimum two-pixel padding, frame hash, source/layout and palette checks. Source sampling is common within each group, with explicit visual core anchors for the horizontal projectiles. The King projectile required a wider cell; the processor refused to crop the trailing edge. Airborne travel is separate from the grounded pivot.
- The raw warning art was horizontally nearest-neighbour resampled to match each active effect's visual horizontal footprint. Four warnings now have width at least the active art width and share its ground pivot; source height remains unchanged. The preview holds the warning for 520ms before emerging/active/dissipating key poses. This is illustrative timing and visual coverage, not collision or balance verification.
- Actual scene-scale PNG proofs for all four guardians (warning, active, projectile). Bramble is placed on the original left forest platform; the pass lantern and arena brazier were omitted from the central combat preview corridor to improve clarity. Original region layers/props were not changed. Opal's crystal hazard is similar to the scenery, so final contrast in motion remains an explicit review item.
- Chest, checkpoint and gate state pairs have identical respective cells, common source scale and ground pivot. Bounding width differences are 5px, 1px and 0px. Gate closed centre is opaque and the corresponding open point is transparent. State drawings are not asserted pixel-identical; eventual animation and collision still need review. Side-by-side scene proofs and world pickup scale proof were visually inspected. The quest star has a decorative hanger; the owner should decide whether a simpler free-floating collectible version is needed.
- Seven weapon/staff grip candidates were recorded by inspecting original artwork and checking opaque handle runs at the chosen hand height; the charm is excluded. Final per-frame hero hand anchors, rotation and equipment/costume layering are not yet solved. The source sheet already includes a sword in some hero frames; do not double-render it.
- HTML review supports guardian phase selection, play/step, attack family selection, motion group, palette, zoom/pivot, individual props and pair scale comparisons. Actual callbacks were exercised in a mocked DOM/canvas against existing PNGs; real local browser rendering is not independently confirmed. Owner should open the local HTML directly.
- Private combined candidate 06: 162 logical asset records, 275 verified PNG exports. Exactly preserves all checkpoint 05 primary and alternate files by SHA256. Includes separate grip-candidate metadata. No original source sheets, private user imagery, game code, game saves or third-party raw assets were published.

## Local production build

From the existing local production-pipeline folder:

```
node make-combat-world-assets.js
node make-combat-world-review.js
node package-combat-world-candidate.js
node combat-world-review.test.js
node --test art-core.test.js grid-calibrate.test.js source-grid.test.js
```

Local review: `production-private/Moonbell-Combat-World-Review.html`.
Asset register: `production-private/moonbell-art-candidate-06/asset-register.json`.
Grip candidates: `production-private/moonbell-art-candidate-06/equipment-grip-candidates.json`.
QA report: `production-private/combat-world-qa.json`.

## Next gate

1. Owner review combat effects, additional character poses, scale and object/weapon direction.
2. Finish modular terrain (especially all corners, end caps, village paths and region-appropriate topology) and UI nine-slice components, complete essential interface screens, and visual checks at native and PC scales.
3. Finalize animation continuity and complete mandatory attack/defeat, collection and interaction sequences; confirm readable warning shapes against region palettes; finish per-frame grip anchors and weapon/costume handoff.
4. Resolve native-grid/manual pixel editor workflow, record remaining provenance/legal evidence and complete final concept quality comparison. No new tools needing permissions or money without approval.
5. Codify the validated workflow into a reusable personal Codex asset production skill. Prior installation/access blocker remains; the reference runbook is updated, not an installed skill.
6. Begin Godot 4/GDScript only after explicit final art-quality signoff.

Only text documentation is included in the repository.