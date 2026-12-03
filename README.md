# Age of AP

A blocky 3D time-travel adventure for reviewing **AP World History: Modern**. Students play a time traveller whose time machine has broken. Their grumpy astrolabe guide, Astro, helps them earn each era's currency by completing missions and side quests that build historical context.

**Play:** https://jtrossa.github.io/AgeofAP/

## Current build: Level 1, city 1 (Hangzhou, c. 1200 CE)
Each city follows the same structure: **opening cinematic → 2 big puzzles + 2 game-show quizzes**, plus an optional **inventions hunt**.
- **Opening cinematic:** a camera flythrough of Hangzhou with narrated captions (browser voice), skippable and replayable from the Menu
- **Big puzzle 1, Grand Canal network:** 5-stage lock logic puzzle (tutorial, two locks, limited reservoir water, opposite-direction barges, convoy)
- **Game show, Astro's Time Trivia Round 1:** 8 MCQs with timer, streak multiplier, 50:50 and Phone-a-friend lifelines
- **Big puzzle 2, Exam Hall mystery:** interview 5 candidates, find 2 clues in the 3D world, deduce with a logic grid, accuse the culprit
- **Game show Grand Final:** 10 harder MCQs including an AP-style source pair
- **Inventions hunt (optional):** radar search for 5 Song inventions
- Covers CED Topic 1.1. Tap-to-define vocabulary with Vietnamese glosses. Auto-save plus save codes. Keyboard or touch.

## Running locally
Any static server works, for example `python3 -m http.server`, then open `http://localhost:8000`.

## Structure
- `index.html`, `css/style.css`: UI
- `js/main.js`: game engine (movement, camera, dialogue, quests, saving)
- `js/world.js`: 3D scene builder
- `js/characters.js`: blocky characters, Astro, portraits
- `js/level1-hangzhou.js`: all Level 1 content (cast, missions, glossary)
- `js/puzzles.js`: Grand Canal network and Exam Hall casebook
- `js/quizshow.js`: Astro's Time Trivia game show
- `js/minigames.js`: older mini-game engines (kept for reuse) and the inventions hunt
- `vendor/three.module.min.js`: Three.js r170 (MIT licence)
