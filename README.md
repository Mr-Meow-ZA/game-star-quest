# Minette’s Star Quest

**The Moonbell** is a pixel-art browser action RPG. Guide Minette from Moonbell Village through three regions, rescue kittens, hunt for treasure, and recover the Moonbell from the Slime King.

## Play

Download [index.html](https://raw.githubusercontent.com/Mr-Meow-ZA/game-star-quest/main/index.html) and open it in a desktop browser. On mobile, open the game from a static host for touch controls. Each build embeds its art, fonts, and audio and can run locally without a network connection. Music starts after the first input. The RPG saves progress in browser storage, where supported.

The original five-stage platformer is also available as [arcade.html](https://raw.githubusercontent.com/Mr-Meow-ZA/game-star-quest/main/arcade.html).

| Action | Keyboard | Alternative |
| --- | --- | --- |
| Move and drop through platforms | ← → and ↓ | A, D and S |
| Jump | Z | Space |
| Attack | X | J or left mouse button |
| Cast | C | K or right mouse button |
| Dash | V | Shift |
| Interact and heal | E and H | Touch controls and potion icon |
| Character and journal | I and Q | Toolbar |
| Audio, pause and full screen | M, Esc and F | Toolbar |

Find your first star to unlock magic. Double jump unlocks at level 2, and dash at level 4. Open Character to spend stat points and equip weapons, wands, and armor. Completing the story opens the endless Moonlight Arena.

## Develop

Run `python tools/build.py` from the checkout with Python 3.10 or newer. The build uses the standard library and the assets in the repo. Commit the regenerated HTML alongside changes to its inputs.

- `src/rpg.js` contains RPG combat, content, progression, saves, and UI logic.
- `src/game.js` contains the arcade game and shared drawing and movement code.
- `src/shell.html`, `src/arena.html`, and `src/rpg.css` define the interface.
- `assets/` contains the game’s original backdrop art, looping instrumental score, and the bundled fonts.

The fonts use the SIL Open Font License. Their license texts are in `assets/fonts/`.
