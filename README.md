# Luck Engine — Kinetic System Lab

Private browser-game project. Current build: **prototype 0.1.0**.

## Run locally

The game uses native HTML, CSS, and JavaScript modules. Start a local static server from this folder:

```bash
python -m http.server 8000
```

Then open http://localhost:8000. Opening index.html directly may block JavaScript modules in some browsers.

## Current prototype

- 9 × 7 grid with fixed Power Core and Collector
- Conveyor, Elbow, Splitter, and Amplifier modules
- Run/pause simulation and module placement/removal
- Deterministic energy-pulse simulation
- Alloy and Flux resource loop
- Local browser save
- Responsive layout

## Controls

- Select a module, then click an empty grid cell to place it.
- Click a placed module to rotate it.
- Right-click a module or use Eraser to remove it.
- Press R to change the orientation of new turn modules.
- Press Space to run/pause the machine.

## Project principles

1. Keep the game engine independent from publishing platforms.
2. Add platform SDKs only in dedicated adapters.
3. Keep the project dependency-light and fast-loading.
4. Keep core rules deterministic: this is a machine-routing game, not gambling.
5. Use original art, sound, code, name, and presentation.

See `docs/ROADMAP.md`, `docs/GAME_DESIGN.md`, and `docs/PLATFORM_PLAN.md`.