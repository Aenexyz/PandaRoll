# PandaRoll (Bao: Beast Brawl)

A cartoon platform brawler for the browser. Play as Bao the panda through six levels in three worlds, collect coins and stars, smash crates, and beat three bosses. Each level up lets you pick one of three skill cards.

## Play

Open `index.html` in a browser. There is nothing to install. It plays sideways (landscape) on phones and tablets.

| Action | Touch | Keyboard |
| --- | --- | --- |
| Move | Left and right arrows | A and D, or arrow keys |
| Jump (again in the air to double jump) | Up arrow | Space, W or Up |
| Attack | Fist button | J or Z |
| Skills | Buttons around the fist | 1 to 5 |
| Pause | Top right button | P or Esc |

Progress is saved in the browser on that device.

## Change the game

Edit the files in `src/`, then run `./build.sh` to rebuild `index.html`.

| File | What it holds |
| --- | --- |
| `src/head.html` | Page layout, buttons and menus |
| `src/sprites.js` | Characters, poses and small objects |
| `src/levels.js` | The six levels and tile collisions |
| `src/game.js` | Skills, enemies, player, levelling and menus |
| `src/draw.js` | Scenery, skill pictures, card animations and drawing |

Levelling speed is set by `xpNeed` and `XP_RATE` near the top of `src/game.js`.

All art is drawn in code, so there are no image files.
