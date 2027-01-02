# Art production checkpoint 05 — full campaign environment and guardian candidates

## Status

The owner approved the checkpoint 04 visual direction and requested continued art production. The original high-quality concept benchmark remains authoritative. The original HTML game, save keys, and game implementation are untouched. No Godot project development, purchases, or installations occurred; spending remains $0 of $7. All source artwork and derivative rasters stay private.

## Four new regions

| Region | Illustrated environment theme | Guardian art proof |
|---|---|---|
| Crystal Hollow | Luminous cyan and amethyst crystal cavern, hanging crystals, ore boulders | Opal |
| Starlit Pass | Moonlit snow-covered ridges, frost boulders, trail lantern, pine and bridge | Nova |
| Crown Keep | Royal twilight stone arches, crimson banners, gold trim, brazier and gate | Slime King |
| Moonlight Arena | Celestial moon temple, wisteria, ceremonial columns, sigil, brazier and altar | Slime King (scene scale trial) |

Each region contains an opaque 1584 × 528 far plate, independently transparent 1120 × 528 middle and foreground layers, two separately exportable scenery/ground silhouette modules, four individually transparent props, and a 32px terrain trial atlas. The 864 × 528 review view moves through a bounded 112px range, using factors 0.18/0.52/1.00 for far/mid/foreground respectively, with independent toggles and character/prop visibility. No repeated or mirrored landmark is used in these four trials. The larger illustrated silhouettes remain the preferred environment module where their richness exceeds the small tile trial.

The two earlier approved environment families with their six established layers are retained, bringing the campaign candidate to six regions and eighteen layers. The new Foxfire scene illustrates Bramble at established Minette scale. All six compositions are included in the local HTML campaign review; the new region inspector demonstrates separate layers and original props without game or collision logic.

## Guardians

The existing game's guardian identity was preserved: giant crowned slimes, with Bramble (raspberry and wisteria vines), Opal (azure crystal), Nova (amethyst starlight), and Slime King (royal amethyst, gold crown, Moonbell insignia). Each is represented by four original key poses: idle, compressed wind-up, extended attack posture, flattened recoil/defeat. Four full-colour strips and four 128-colour alternates have fixed cell sizes, recorded ground pivots, timings, source bounds and hashes. These are key poses, not final animation loops, attack telegraphs, or final defeat sequences.

## Technical evidence

- All 10 new source images have SHA256 provenance retained privately. The transparent sheets use a common 190 alpha threshold. Normal extraction uses actual clear gutters; the Crown Keep gate overlaps the platform's vertical extent by four pixels, so fully separated connected components were labeled and retained without rectangular clipping. Disconnected small solid detail is assigned to the nearest major silhouette extent. No opaque pixels are left unassigned.
- The four guardians comprise 16 unique full-colour and palette key poses; automated QA checks binary transparency, at least two pixels of cell padding, exact frame hashes and duplicate rejection. The assets are genuine integer RGBA raster exports, with nearest-neighbour sampling. All ten new source images fail the conservative source-lattice evidence check; the process does **not** prove native source-grid recovery. Dedicated verified snapping and manual pixel polish remain open.
- 16 original-source-derived 32 × 32 trial tiles (two surface and two fill per region). Exactly 64 intended directional surface/fill joins match RGBA edge pixels. The reconciliation changed 1,700 boundary pixels across the four atlases (424, 420, 428, 428), zero interior pixels and zero alpha values. No claim of seamless visual texture, all terrain topologies, corners, slope, or cap coverage is made. Together with checkpoint 04's 61 tested Foxfire pairs, total measured pairs are 125.
- The four new art proofs were visually inspected as PNGs and placement adjusted to avoid obscuring Minette or leaving a floating hanging crystal in the center. The 12 new layers, 16 props, eight module exports, guardian variants, tile atlases, camera endpoints, source and candidate hashes passed automated checks. Review controls were evaluated in a deterministic mocked DOM/canvas (region selection, camera, toggles, frame stepping, palette, zoom and playback). Real local HTML browser validation was attempted but blocked by the managed environment. Owner should open the local review directly.
- The private combined candidate 05 contains 119 logical records and 189 verified PNG exports. It preserves all checkpoint 04 files by exact SHA256. Original source images, packaging review art, third-party artwork, game files, and saves are excluded from the import candidate. Do not publish private derivatives without explicit authorization.

## Local production build

From the existing local production-pipeline folder:

```
node make-campaign-regions.js
node make-campaign-tiles.js
node package-campaign-candidate.js
node make-campaign-review.js
node campaign-review.test.js
node --test art-core.test.js grid-calibrate.test.js source-grid.test.js
```

Local review: `production-private/Moonbell-Campaign-Review.html`.
Asset register: `production-private/moonbell-art-candidate-05/asset-register.json`.
QA report: `production-private/campaign-production-qa.json`.

## Next gate

1. Owner review the four later region directions and four guardian identities/scale.
2. Complete guardian-specific charge, projectile, impact and telegraph assets; coherent timing transitions and defeat animations.
3. Finish mandatory hero, common enemy, NPC and animal motion coverage, world-scale interactive pickups, equipment attachments and UI state/menus, before treating art as a complete game-ready library.
4. Complete tile inner/outer corners, endcaps, village path, UI nine-slice guides and manual native-grid checks against the approved benchmark. Maintain explicit visual and legal quality gates.
5. Finalize reusable Codex asset production skill once the proven workflow and skill installation access are available. Previous managed skill checkout/network access blockers remain; the local pipeline/runbook are the working reference, not an installed skill.
6. Begin Godot 4/GDScript only after explicit final art-quality signoff. No change to the HTML game or save data.

Only this text checkpoint is included in the repository.