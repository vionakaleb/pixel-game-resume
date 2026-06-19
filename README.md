# Stardew Resume — Viona Kaleb

An interactive Stardew Valley themed resume web game. The world runs in **Phaser 3**, the UI overlays (welcome card, sidebar, modal) run in **React + Vite**.

## Run

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## Controls

- **WASD or Arrow keys** to walk around
- **Click a building** in the world to walk to it and open its modal
- **Click an item in the sidebar** to do the same from the menu
- **Click anywhere on the ground** to walk there

## Architecture

```
src/
  App.jsx                         shell, wires Phaser to React via EventBus
  main.jsx
  data/
    resumeData.js                 all resume content
    buildings.js                  shared building list for sidebar
  game/
    EventBus.js                   Phaser.Events.EventEmitter bridge
    TownScene.js                  Phaser scene: terrain, buildings, player
  components/
    PhaserGame.jsx                React wrapper that mounts the Phaser canvas
    WelcomeHeadline.jsx/.css      opening name card
    Sidebar.jsx/.css              sticky game-style menu
    InfoModal.jsx/.css            content panels per building
  styles/
    global.css                    palette, pixel borders, animations
    App.css
```

## How Phaser and React talk to each other

A single `EventBus` (a `Phaser.Events.EventEmitter`) carries messages both ways:

- **React → Phaser:** sidebar click emits `select-building`, scene walks the player there.
- **Phaser → React:** when the player arrives at a building, scene emits `arrived-at-building`, React opens the modal.
- **React → Phaser:** when the modal closes, React emits `modal-closed`, scene unlocks input.

## How the pixel art is made

No external asset files. Every texture (grass, path, water, flowers, all 8 buildings, the 8-frame player animation, trees, rocks) is generated procedurally inside `TownScene.preload()` using `Phaser.GameObjects.Graphics` and `generateTexture()`. Edit the `draw*` methods in `TownScene.js` to tweak the art.

## How to swap content

Open `src/data/resumeData.js`. Every section (about, work, education, certifications, projects, skills, testimonials, contact) lives there. The modal components read from it directly.

## How to move buildings

Edit the `BUILDINGS` array at the top of `src/game/TownScene.js`. The `tx`/`ty` are tile coordinates on a 28x20 grid. The sidebar reads from `src/data/buildings.js` separately, so keep the `id` values in sync.

## Build

```bash
npm run build
npm run preview
```

Phaser is ~1.6MB unminified. If bundle size matters, code-split it via dynamic import in `PhaserGame.jsx`.
