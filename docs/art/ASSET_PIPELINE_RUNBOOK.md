# Reusable art pipeline runbook

Use this as a repeatable game-art production workflow before engine development. It is a working project reference, not an installed Codex skill. The tested techniques extract and validate game-ready raster candidates; exact recovery of an irregular source pixel lattice and final art polish are separate tasks.

## 1. Establish the visual contract

- Keep the owner-approved references immutable in a private source directory. Define target character silhouette and palette, art style, native logical viewport, tile size, world scale, animation states and approval gates.
- Inventory existing game content before generating new work. Preserve existing project files and saves.
- Use original source art or explicitly permitted assets. Record origin, licence, attribution and allowed redistribution separately. Do not republish source or restricted raw art. Get permission before spending or installing tools requiring it.
- Compare to the visual benchmark at actual target scale. Refuse simplistic programmatically illustrated replacements when the approved source quality is higher.
- Request original transparent illustration sheets, known row/column order, generous clear gutters, coherent identities, no labels/backgrounds, full weapon/wing reach. Generate parallax layers separately. Treat generated imagery as source art, not automatically production-ready native sprites.

## 2. Preflight each source

Keep the earliest image and its SHA256. Confirm actual file type and dimensions. Prefer a true transparent source; check alpha and silhouettes. Compare thresholds rather than converting every low-alpha glow to opaque. For FX, inspect particle loss and keep original source; alpha effects may need a separately documented soft-alpha pipeline.

Current dependency-free local Node tools:

- `png-io.js`: PNG raster IO.
- `art-core.js`: crop, nearest sample, alpha stats, padding, duplicate frame and seam tests.
- `grid-calibrate.js`: conservative harmonic common-axis edge evidence. Exact synthetic 4x grid and gradient negative-control tested.
- `source-grid.js`: locate verified transparent gutters near declared slot boundaries, retains disconnected components, verifies all opaque source pixels are assigned. Refuse if no empty gutter.
- `pose-grid.js`: strict row/column extraction for uncomplicated transparent sheets.
- `palette.js`: quantized alternative export.
- `sheet-preflight-cli.js`: source filename, declared row/column count, alpha threshold and report output.

Example (use the actual source/given layout, not these values blindly):

```
node sheet-preflight-cli.js source_sheet.png 4 5 190 preflight_report.json
```

Read the report: source dimensions/hash, alpha, gutter intervals, bounding boxes, grid evidence. Verify source art against visual references; metadata alone does not prove semantic slot meaning. If a source has no uniform source-grid evidence, do not label the result as native pixel snap. Try a dedicated tool or manual true-pixel cleanup. Sprite Fusion Pixel Snapper has a free browser version and open-source CLI; only use private sources with a confirmed local/appropriate authorized processing path. Pixelorama has portable Windows editions, useful for manual frames/tiles. Actual availability, installation and network permissions must be checked first. Do not substitute a paid product without approval.

## 3. Export

- Use one nearest sampling phase per pose group rather than independently scaling every pose to its bounding box. Anchor grounded sprites to a shared baseline and a visual body/root pivot; use explicit anchors for extending arms/weapons and centre-based FX. Keep at least a two-pixel transparent guard around character cells. If art would clip, increase the cell or improve the input, never crop through the silhouette.
- Separate concept motion states, independent equipment, VFX, background, interactive foreground, inventory icons and UI. Preserve original colour and a quantized candidate when useful. Icons are not automatically valid world pickup sprites.
- Use source-derived pixels for tile reconciling; specify allowed directional pairs and test matching edge profiles. Do not claim equality equals invisible repeats. Fix only deliberate bounded edge corrections, preserve source interiors, and explicitly document unverified joins. Keep organic authored silhouettes as larger feature modules when tile repetition lowers visual quality.
- Test parallax independent planes and bounded/repeating behavior. Do not extend a plate that contains an unrepeatable landmark or sky object just to achieve a numerical seam.
- Normalize focus/normal UI bounds between interchangeable states and verify centre transparency for hollow frames. Nine-slice margins cannot be assumed from generic alpha checks.

## 4. Verify actual output

- Read actual PNG bytes, check hashes and cell geometry; require padding, alpha behavior, nonempty frames; reject duplicate poses unless intentional hold frames documented separately.
- Verify each allowed tile join on the actual output atlas and verify proof assembly only uses declared joins.
- Inspect animation playback at 1x and integer enlargement, compare source and quantized variants, examine eye/face, hair/clothes, silhouette, foot clearance, attack/cast contact, wing reach and action continuity.
- Make art-only scene compositions at one native logical scale. Compare hero, NPC, creatures, foreground, independent effect shapes, icons and UI readability. Actual browser/engine display validation is distinct from mocked test checks.
- Maintain an asset register: logical ID/family, origin rights status, source checksum, export path/hash/dimensions, cell/pivot, duration/loop/contact metadata, approval status and gaps. Preserve previous approved version rather than overwriting it.
- Publish only authorized project documentation and share approved exports privately unless permission permits distribution.

## 5. Gate before integration

Technical checks can pass while source artwork is still a draft. Require actual visual approval and scoped environment/character/FX/UI coverage. Be explicit about unverified lattice, seams, missing animations, final collision geometry, UI margins, license and sound. Keep work art-only until the project's owner approves the quality benchmark and game-ready gate.

When the above sequence works on representative original assets, turn its compact procedure and source-neutral scripts into a personal Codex skill (using the skill creation and validation workflow in the user's environment). The skill must not bundle private source art, restricted media or unapproved project files.

## 6. Combat, interaction and equipment candidate review

- Keep attack warning, charge, projectile, impact, and dissipation artwork separated from body poses, not baked into the guardian. Preserve source-derived body silhouettes and original character identity. Document intended direction and use an explicit visual-core anchor for directional effects with trails. Reject clipping by increasing cell size instead of trimming effects.
- Use a distinct amber/shape warning treatment in each regional palette; compare pre-warning and active effect side by side at the same ground pivot. When source warning coverage is smaller, a bounded horizontal nearest resampling of the original warning art can match the active visual width, retain its height, and preserve the source. Record the adjustment; do not infer hit box, gameplay timing or accessibility from visual width alone.
- Normalize interchangeable world states with a common source scale, same cell and base pivot. Measure bounding differences. Inspect chest lid change, lantern activation, gate opening alpha and silhouette at world scale; a matched cell does not guarantee state geometry is identical. Keep inventory-scale icons separate from world-scale artwork.
- Draw equipment separately in a consistent vertical reference orientation. Mark a provisional grip on an inspected opaque handle with its offset from the registration pivot; final hand position and rotation must be defined per animation. If the body sprite already has a sword, do not render an additional one over it.
- Keep airborne displacement separate from extracted grounded cells. Use a scene-scale staging proof to confirm floor placement and contrast. Do not introduce new game mechanics merely because corresponding artwork exists.
- The checkpoint 06 local scripts implement these checks using real source rasters and static scene proofs. Verify source hash, actual PNG dimensions, alpha, exact frame hashes and nonduplicates, normalized telegraph width, state pair geometry, grips, previous candidate preservation and viewer controls. Mocked controls are not actual browser rendering or owner visual signoff.
