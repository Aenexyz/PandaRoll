# PandaRoll (Bao: Beast Brawl)

A cartoon platform brawler for the browser. Play as Bao the panda through six levels in three worlds, collect coins and stars, smash crates, and beat three bosses. Each level up lets you pick one of three skill cards. Bao starts every area at level 1 with a new skill pick; coins, stars and unlocked areas are kept.

## Play

Play or install it at **https://aenexyz.github.io/PandaRoll/**. It plays sideways (landscape) on phones and tablets.

| Action | Touch | Keyboard |
| --- | --- | --- |
| Move | Left and right arrows | A and D, or arrow keys |
| Jump (again in the air to double jump) | Up arrow | Space, W or Up |
| Attack | Fist button | J or Z |
| Skills | Buttons around the fist | 1 to 5 |
| Pause | Top right button | P or Esc |

Progress is saved in the browser on that device.

## Install as an app

Open the link above and tap **Install** on the title screen.

- **iPhone and iPad:** Share, then Add to Home Screen.
- **Android and computers:** accept the browser's install prompt.

The installed game has its own icon, opens without browser bars and works offline.

## Change the game

Edit the files in `src/`, then run `./build.sh` to rebuild `index.html`.

| File | What it holds |
| --- | --- |
| `src/head.html` | Page layout, buttons and menus |
| `src/sprites.js` | Characters, poses and small objects |
| `src/levels.js` | The six levels and tile collisions |
| `src/game.js` | Skills, enemies, player, levelling and menus |
| `src/install.js`, `src/sw.js` | App install and offline play |
| `src/draw.js` | Scenery, skill pictures, card animations and drawing |

Levelling speed is set by `xpNeed` and `XP_RATE` near the top of `src/game.js`.

All game art is drawn in code. The app icons are in `icons/`. The Baloo 2 font in `fonts/` is under the SIL Open Font License.
