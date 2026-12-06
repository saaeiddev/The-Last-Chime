# The Last Chime of Auralis

A 2D platform-adventure game set in the world of Auralis.

**Created by AMIR SAEID DEHGHAN**

## Project contents

- `index.html` — browser entry point
- `src/` — TypeScript game source, scenes, level data, and systems
- `dist/bundle.js` — browser-ready game bundle
- `assets/audio/` — background music and sound effects
- `assets/backgrounds/` — level and title artwork
- `assets/sprites/` — character, enemy, environment, and object sprites
- `assets/fonts/` — Spectral typefaces and font license
- `pillowfort/` — Pillowfort TypeScript declarations
- `LICENSES.txt` — third-party license notices

## Run locally

Serve the repository root with any static HTTP server. For example, with Python:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in a browser.

The game loads `dist/bundle.js` and its resources from the `assets/` directory, so keep the folder structure intact.

## Technology

- TypeScript
- Phaser 4.2.1
- Pillowfort browser integrations

