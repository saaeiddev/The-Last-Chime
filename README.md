# The Last Chime of Auralis

**A 2D fantasy platform-adventure set in the world of Auralis.**

> **[▶ Play The Last Chime Online](https://saaeiddev.github.io/The-Last-Chime/)**

Travel alongside Tavi and the hovering companion Mote, explore forgotten places, master magical movement abilities, and awaken the Dawn Chime to silence the Hush.

**Created by AMIR SAEID DEHGHAN**

## Gameplay Screenshot

![The Last Chime of Auralis — gameplay screenshot](https://d2ol7oe51mr4n9.cloudfront.net/user_3L2HUTTUyimZBVRyuJqmU0G0PBs/bbecc4e5-9cd9-4ebf-ab14-85f3b41b921b.jpg)

## About the Game

The Last Chime of Auralis is a side-scrolling fantasy platformer focused on exploration, precision platforming, magical abilities, and combat. Guide Tavi through atmospheric environments, discover hidden collectibles and secret areas, overcome hostile creatures, and make your way toward the final guardian.

### The Three Chapters

1. **The Whispering Canopy** — Explore the sunlit ancient woods, learn the movement abilities, swing from vines, and find hidden Echo Seeds.
2. **The Emberglass Cascades** — Traverse crystal waterfalls and ruined arches, ride moving platforms, navigate water currents, and solve mechanisms to open rune gates.
3. **The Rootbound Shrine** — Enter the heart of the ancient tree, overcome the shrine's challenges, and face **Brambleback**, the final guardian.

## Gameplay Features

- **Fluid platforming:** Run, jump, double-jump, and glide through layered fantasy environments.
- **Echo Thread:** Grapple onto glowing anchor rings, swing across gaps, and pull certain mechanisms.
- **Magical combat:** Use a magical strike to attack enemies.
- **Ground Pound:** Slam down onto the ground to break fragile crystal surfaces, activate switches, and stun the final guardian through resonance plates.
- **Exploration:** Collect Glimmers and hidden Echo Seeds, uncover secret areas, and activate checkpoints.
- **World interactions:** Bounce from spring mushrooms, navigate moving and falling platforms, avoid hazards, and unlock rune gates.
- **Atmosphere:** Illustrated environments, animated characters and enemies, background music, and sound effects.

## Controls

| Action | Keyboard |
|---|---|
| Move | `A / D` or `← / →` |
| Jump | `Space` |
| Double Jump | Press `Space` again while airborne |
| Scarf Glide | Hold `Space` while falling |
| Magical Strike | `J` |
| Echo Thread / Pull Mechanism | `K` near a glowing anchor |
| Ground Pound | `S` or `↓` while airborne |
| Interact with gates / Dawn Chime | `E` |
| Pause / Resume | `P` or `Esc` |
| Toggle sound | `M` |

The title screen also includes chapter selection and separate music and sound-effect volume settings.

## Run Locally

The repository includes the browser-ready game bundle, so no build step is required to play it locally.

1. Clone or download this repository.
2. Open a terminal in the project root.
3. Start a local static web server:

   ```bash
   python3 -m http.server 8000
   ```

4. Open [http://localhost:8000](http://localhost:8000) in your browser.

Keep the `assets/` and `dist/` directories alongside `index.html`; the game loads its graphics, audio, fonts, and bundle from those paths.

## Technology

- **TypeScript** — game logic, scenes, level data, and gameplay systems
- **Phaser 4.2.1** — 2D game framework and rendering
- **Pillowfort integrations** — browser storage and gamepad/touch support

## Repository Structure

- `index.html` — browser entry point
- `src/` — TypeScript source code
  - `scenes/` — boot, title, and gameplay scenes
  - `levels/` — chapter layouts, enemies, collectibles, and tutorials
  - `systems/` — audio and visual gameplay systems
- `dist/bundle.js` — browser-ready game bundle
- `assets/audio/` — background music and sound effects
- `assets/backgrounds/` — title artwork and chapter backgrounds
- `assets/sprites/` — characters, enemies, platforms, and interactive objects
- `assets/fonts/` — typefaces and font license
- `pillowfort/` — Pillowfort TypeScript declarations
- `LICENSES.txt` — third-party license notices
