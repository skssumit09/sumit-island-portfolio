# Sumit's Island — Interactive Portfolio

Live site: **https://asksumit.vercel.app/**

Playable 32-bit inspired pixel-art island portfolio for **Sumit Kumar Sharma** — Senior Business Development Executive at IQOL Technologies (AllDoors), Ex-Pin Click & Ex-PhysicsWallah, and MBA Candidate at Manipal University Jaipur (2025–2027).

## Highlights
- **Interactive Island World:** Walk or ride a motorcycle (`B`), cycle Day / Sunset / Night, play mountain road-trip tunes, and collect all 6 adventure badges.
- **Chai Run Mini-Game (`G`):** Collect steaming kulhad Chai & Stars while dodging slimes.
- **Weather & Idle Scenes:** Trigger Kashmir Snow, Meghalaya Rain (double rainbow + peacock), Karnataka Coffee Morning, or Festival Lanterns via the **India Travel Atlas** or Command Palette (`Ctrl+K`).
- **9-Center Ops Crisis Simulator:** 3-round interactive case challenge benchmarked against real regional outcomes.
- **Standard Editorial View:** Clean, printable Swiss-editorial resume view via **Exit**.

## Structure
- `index.html` — Island & Standard View markup, modals, HUD, and Command Palette
- `styles.css` — Responsive layouts, editorial styling, and Travel Atlas hover FX
- `data.js` — Portfolio data (`PROFILE`, `GUIDE_TIPS`, `THEMES`, `WEATHER_LABELS`, `SIM_ROUNDS`, `SPRITE_DEFS`)
- `script.js` — Canvas engine, weather/VFX renderer, Chai Run game, modals, and keyboard controls
- `assets/*.webp` — 14 optimized transparent WebP sprites

## Run Locally
Open `index.html` in a modern browser (or serve the folder with any static server, e.g. `npx serve .`).
