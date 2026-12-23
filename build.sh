#!/bin/sh
# Joins the files in src/ into index.html and stamps the offline cache with a new version
cd "$(dirname "$0")" || exit 1
{ cat src/head.html src/sprites.js src/levels.js src/game.js src/draw.js src/install.js; printf '</script>\n</body></html>\n'; } > index.html
V=$(cat index.html manifest.webmanifest icons/*.png | cksum | cut -d' ' -f1)
sed "s/__BUILD__/$V/" src/sw.js > sw.js
