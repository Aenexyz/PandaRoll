#!/bin/sh
# Joins the files in src/ into the one-file game, index.html
cd "$(dirname "$0")" || exit 1
{ cat src/head.html src/sprites.js src/levels.js src/game.js src/draw.js; printf '</script>\n</body></html>\n'; } > index.html
