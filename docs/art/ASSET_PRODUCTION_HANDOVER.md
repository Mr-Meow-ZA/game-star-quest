# Moonbell — visual production handover

Status: art pre-production, 2027-01-01. Current playable baseline: main at `512ffba700c2c6ec5255bd6d048e970351ef5dae`. This document does not authorize replacing the playable game, changing save formats, or starting gameplay implementation before the visual quality gate.

## Decision and quality bar

Minette's Star Quest: The Moonbell is a PC-first original side-scrolling action RPG. The approved direction is a hybrid of **Moonlit Storybook × Enchanted Action**: warm cosy village and magical dark wilderness, sophisticated 16-bit fantasy pixel clusters, moonlit indigo/teal, lavender flowers, moss, warm amber/gold lights, clear silhouettes and readable combat. Godot 4/GDScript is the preferred subsequent engine, not a reason to abandon the offline HTML baseline. Keep the option of web and mobile later; prioritize keyboard and PC gamepad. Existing browser saves must remain intact; separately design and test migration before replacing HTML.

The owner loved the high-detail concept images and explicitly **rejected the first procedural Art Lab visuals as terrible and nowhere near the concept art**. Do not reimplement the rejected Python polygon art, procedural terrain, or flat scene backgrounds. Native pixel dimensions alone do not equal quality. The image-generated references are the visual benchmark; the exact reference images should be processed as source artwork where appropriate, not loosely redrawn as crude stand-ins. The concept boards and generated atlas/run sheet are still not validated final sprites.

### Reference files (private handoff, not published)

The approved/liked high-detail concept references and experiment sheets are retained privately; ask for them or use the local reference-art-private folder if available. Do not substitute the rejected Art Lab outputs.

- Moonbell Star Quest Concept Board.png — original hybrid concept direction
- Minette’s Moonbell Heroine Reference Sheet.png — complete original character turnaround and action poses
- Moonbell Village and Foxfire Woods.png — premium region reference
- Minette’s eight-frame pixel run cycle.png — artwork source candidate; exact cell sizes/alpha/pivots unverified
- Foxfire Woods pixel asset atlas.png — modular terrain/props source candidate; grid/alpha/seams not verified
- Star-Quest-Visual-Design-and-Asset-Plan.md — original art production plan, before the quality experiment

Use a private art-source workspace or gitignored directory; do not publish private source artwork or third-party raw files without authorization and license verification. Original production exports may be committed after approval.

## Art bible

Proposed palette: night #10172F, slate indigo #26345C, forest teal #15535A, moss #527E52, lavender #A78BEE, rose #E27DAD, warm gold #F6CC73, magic aqua #79E2D3, parchment #F9E5BD. Use cohesive local shade ramps and deliberate pixel clusters. Bright gameplay surfaces and telegraphs, restrained background busy-ness, warm safe areas and cool darker wilderness. Avoid mixed pixel densities, smoothed pixels, and generic cartoony assets. Use shapes as well as colors for danger, collectibles and prompts.

Proposed logical resolution 640×360, 16×16 terrain; 64×64 hero frame with ~40–46px standing height, stable foot/weapon origins and separate attack effects (up to 96×96), 16/32px icons, 96×96 portraits. These are starting constraints, not irreversible decisions: compare 640×360 vs 960×540 or larger native hero if detail is lost. Prefer a measured scale adjustment to degrading the visual quality. Integer presentation at 720p/1080p/1440p/4K where practical, nearest pixel edges and independently scalable UI text.

Minette: original young adult adventurer, chestnut ponytail, rose bow/jacket and warm gold trim, dark shorts/leggings, leather boots, olive satchel. Do not claim likeness verification. Use one consistent character across idle, walk/run, jump rise/apex/fall/land, dash, sword (3 combo steps), cast, hurt, defeat, victory, interact. Plan ~92 frames, but sample first and validate.

## Content to preserve (read current source again)

README, src/rpg.js, src/game.js, src/shell.html, src/rpg.css, src/arena.html, tools/build.py and assets. Baseline source includes Moonbell Village, Foxfire Woods, Crystal Hollow, Starlit Pass, Crown Keep, Moonlight Arena; Pip owl, Mira shopkeeper, Milo and three kittens; 15 stars, three moonflowers, six chests, coins/checkpoints; Bramble, Opal, Nova and Slime King; four swords, three wands, three armors, healing potion, level 1–12. Verify current source and actual state before modifying anything. Save keys observed in baseline: `minette.moonbell.v1`, `minette.controls.v2`. Existing local HTML build is self-contained; retain existing index.html/arcade.html and game behavior. Existing music rights need confirmation before reuse beyond baseline; don't download copyrighted music.

## Tools / production pipeline (no new tools installed during previous experiment)

1. [Sprite Fusion Pixel Snapper](https://github.com/Hugo-Dz/spritefusion-pixel-snapper), MIT; [docs](https://www.spritefusion.com/docs/pixel-snapper/overview). Test grid recovery, pixel palette and alpha preservation first on original eight-frame run cycle and original asset atlas. Local Rust/Cargo, Python and Git were already detected on PC. Use official source/verified releases, inspect licenses and pin versions.
2. [Pixelorama](https://github.com/Orama-Interactive/Pixelorama), MIT, free or [LibreSprite](https://github.com/LibreSprite/LibreSprite), GPL fork, free: dedicated pixel editing, sprite sheet and animation cleanup. Aseprite is optional if already owned; verify its terms and do not buy it from this budget.
3. [ImageMagick](https://imagemagick.org/) or suitable installed image-processing tools: crop individual original sprites, remove unwanted backgrounds, align canvases and export lossless PNG; do not use a simplistic shape generator as replacement art. If using automated palette/grid recovery, preserve high-detail sources and compare multiple candidate settings visually.
4. [PixelLab](https://www.pixellab.ai/) offers specialized pixel sprites and animation; trial/MCP only if genuinely free and approved, no paid subscription or credentials without consent. Do not send private artwork to external services without permission. Existing image generation tools can create further original source artwork.
5. [Godot MCP](https://github.com/Coding-Solo/godot-mcp) and Godot native import tools for later sandboxed integration. [Aseprite Wizard](https://godotengine.org/asset-library/asset/1572) optionally once Aseprite availability/compatibility verified. Use development-only dependencies; keep runtime lean and offline.
6. Once proven, document a repeatable art-production workflow or Codex skill: source inputs, pixel scale/palette checks, crop/alignment, alpha, frame continuity, tile seam QA, reference comparison, export metadata and license register. Investigate automation but quality before speed.

No purchases, subscriptions or installs were made as of handoff. Starting test budget is **MAX $7 total**, with $0 spent. Do not spend without approval. Prefer no-cost resources and local tooling; inspect the installed tools first. Ask before installing tools if outside authorization.

## Sourcing decisions

Test free and original first. Free (or name-your-price): [Ansimuz Legacy Collection](https://ansimuz.itch.io/gothicvania-patreon-collection), [Anokolisa High Forest](https://anokolisa.itch.io/sidescroller-pixelart-sprites-asset-pack-forest-16x16), [Szadi Caves](https://szadiart.itch.io/pixel-fantasy-caves), [Szadi Crystal World](https://szadiart.itch.io/crystal-world-platformer-set), [LuizMelo Pet Cats](https://luizmelo.itch.io/pet-cat-pack), [Kenney Fantasy UI Borders](https://kenney-assets.itch.io/fantasy-ui-borders), [Merchant Shade icons](https://merchant-shade.itch.io/16x16-mixed-rpg-icons). Plan to use commodity terrain, props, cat animation or interface components if visually compatible and rights verified; keep original protagonist, Pip, Mira, story landmarks, bosses, star visuals and branding distinctive.

Anokolisa High Forest archive was downloaded to this PC; despite outer 2.0 filename, internal High Forest 2.3. It includes 400×400 terrain/building atlases, 640×80 run sprite sheet and other assets. Inspected textures are richer than the procedural prototype, but palette and grid need calibration. The author's page grants commercial use, but linked custom terms were not accessible and archive did not include license text. Do not publish or use it in production until full license verified. Keep raw third-party archive outside public repo. No third-party files added here.

Paid fallback if genuinely helpful: Szadi Deep Forest, Mountain Pass, Castle were advertised at $2.40 each on 2027-01-01; verify current price and terms (including fees) before suggesting a purchase, and never exceed $7 total. User has not authorized a purchase. License/attribution and raw redistribution are separate from permission to ship a game; use original or CC0 for public repository whenever possible. Create asset register with author, source URL, acquired date, archive checksum, license, redistribution, attribution, modifications, pixel scale, source and export path, status. Reject incompatible or uncertain licenses.

## Region inventory

- Moonbell Village: amber treehouse and bell landmark, kiosks, village roofs, flowers, bridges, doors, signs, windows, lanterns.
- Foxfire Woods: layered teal forest, violet flowers, vivid moss platform edges, roots, bridges, waterfall, fireflies, mushrooms.
- Crystal Hollow: dark cyan/lilac rock, crystal faces, pools, ore, glowing clusters.
- Starlit Pass: cold indigo ridge, stars, cliffs, wind, bridges, snowy accents.
- Crown Keep: violet stone, antique gold, crimson plum banners, arches, gate, halls, torches.
- Moonlight Arena: celestial gold and violet dais/crown/moon motifs, clear combat floor and boss telegraphs.
- Characters: key portraits and animations for hero, Pip, Mira, Milo/kittens, enemy families and four guardians/bosses; equipment icons and weapon variants; star, coin, moonflower, chest, checkpoint, gate, interactions; effects; title/HUD/dialogue/shop/equipment/journal/map/pause/settings/controller focus/results. Plan ~25–35 icons, ~15–20 effects; validate content against current game.

## First Codex task — strictly art pre-production

Do not implement gameplay yet. First inspect local tooling and obtain actual reference images, verify licensed free packs. Run focused experiments on the original character sheet and terrain atlas and compare them to professionally sourced art at the same scale. Choose best workflow, not merely most convenient.

Build a premium art-only preview of Foxfire Woods and/or village at the target native resolution, original character animated in that scene, with source and output view side by side, motion preview and layer inspection. This can be a private standalone HTML art viewer or isolated Godot visual test; no edit to the live RPG. Existing rejected Art Lab is a technical baseline only; do not carry its actual visuals into new work.

Acceptance before progressing:
- visually comparable to concept reference in texture, character silhouette, detail, cohesive palette and depth; reject any crude placeholder artwork.
- eight-frame run cycle with consistent identity/outfit, transparent edges, exact regular cells and stable origin; frame-by-frame inspection and animated loop; no clipping or distorted anatomy.
- minimum 12–16 terrain tiles with native pixel grid, correct outer and inner corners, test at least a continuous 20-tile strip and varied platform shapes, no visible seams; validate actual source resolution before choosing 16px or larger.
- at least 3 distinct environment layers, independently scrolling/repeatable without seams, visible gameplay surface edges; full native-scale and 3× previews.
- visual QA at 100%, 200% and 300%, then 1080p presentation; compare output to source image, do not lower quality solely to meet suggested dimensions.
- record tool versions, licenses and asset provenance, reproducible steps and SHA256 for exports; include only original/redistributable files in repo.
- obtain owner approval for visual quality and hero before declaring production art approved. Then expand mandatory campaign visual assets and test; don't develop the actual game until art freeze sign-off.

Report observed results, limitations and evidence; continue autonomously for reversible no-cost work, asking only when a decision, purchase, permission, uncertain license or approval genuinely blocks progress. Commit documented milestones (no restricted private files); do not force push or overwrite user work. After asset approval, separate Godot proof of concept, headless tests, controller/keyboard, offline export, save migration. Preserve current game until measurable improvement is demonstrated.
