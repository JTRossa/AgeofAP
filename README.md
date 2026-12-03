# Age of AP

A blocky 3D time-travel adventure for reviewing **AP World History: Modern**. Students play a time traveller whose time machine has broken. Their grumpy astrolabe guide, Astro, helps them earn each era's currency by completing missions and side quests that build historical context.

**Play:** https://jtrossa.github.io/ageofap/

## Current build: Level 1 prototype (Hangzhou, c. 1200 CE)
- Walkable LEGO/Roblox-style Hangzhou: Examination Hall, canal and bridges, West Lake pagoda, teahouse, market, rice paddies
- Main mission **Cram for the Exam** (Scholar Wei, Jaya the Cham merchant), plus side quests at the teahouse and porcelain market
- Covers CED Topic 1.1: Song bureaucracy and civil service exam, Neo-Confucianism and filial piety, Champa rice, Grand Canal, commercialization, paper money, porcelain and proto-industrialization
- Tap-to-define vocabulary with Vietnamese glosses
- Wrong answers explained by Astro, then retry (fewer huizi on a retry)
- Auto-save in the browser plus a save code to move between devices
- Keyboard (WASD/arrows, E to talk) or tap-to-move on phones and tablets; low-graphics mode for older devices

## Running locally
Any static server works, for example `python3 -m http.server`, then open `http://localhost:8000`.

## Structure
- `index.html`, `css/style.css`: UI
- `js/main.js`: game engine (movement, camera, dialogue, quests, saving)
- `js/world.js`: 3D scene builder
- `js/characters.js`: blocky characters, Astro, portraits
- `js/level1-hangzhou.js`: all Level 1 content (cast, missions, glossary)
- `vendor/three.module.min.js`: Three.js r170 (MIT licence)
