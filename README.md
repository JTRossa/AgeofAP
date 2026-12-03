# Age of AP

A blocky 3D time-travel adventure for reviewing **AP World History: Modern**. Students play a time traveller whose time machine has broken. Their grumpy astrolabe guide, Astro, helps them earn each era's currency by completing missions and side quests that build historical context.

**Play:** https://jtrossa.github.io/AgeofAP/

## Current build: Level 1 complete (all six cities)

### Constantinople (1203 CE, Topic 1.6 Europe)
- **Hagia Sophia Mosaic:** sliding-tile restorations (3 stages, fewest moves found by search)
- **The Manor Fields:** sudoku-style crop rotation grids explained by a crusader knight (3 stages, single solution)
- Finale with Doge Enrico Dandolo on the eve of the 1204 sack

### Timbuktu (c. 1330 CE, Topic 1.5 Africa)
- **Salt for Gold:** caravan routes across the Sahara with limited water (3 maps, fewest days found by search)
- **Mud Cloth:** bogolan nonograms (3 patterns, single solution)

### Cusco (c. 1450 CE, Topic 1.4 The Americas)
- **The Quipu Code:** read, tie and repair knotted-cord records (3 stages)
- **Roads and Bridges:** link the Inca way stations (Hashiwokakero, 3 stages, single solution)
- Plus a time-lost Mexica merchant for the Inca vs Mexica comparison

All puzzle generators and checkers are in `tools/`.

### Angkor (c. 1200 CE, Topic 1.3 South and Southeast Asia)
- Opening film with photos of Angkor Wat, the Bayon reliefs and the West Baray, narration and pinpeat-style music
- **Big puzzle 1, Equinox Sunrise:** turn bronze mirrors to bring the dawn light to Vishnu's shrine (4 solver-verified chambers, `tools/gen_mirrors.py`)
- **Big puzzle 2, Churning the Ocean of Milk:** balance gods and demons on the serpent, strength times distance (4 solver-verified stages, `tools/gen_churn.py`)
- Two game shows (Khmer Empire, then all of Topic 1.3), inventions hunt, currency exchange (dinars to rice)

### Baghdad (1257 CE, Topic 1.2 Dar al-Islam)
- Opening film with Abbasid-era artworks, narration and maqam-style music
- **Big puzzle 1, Al-Kindi's cipher:** crack substitution ciphers with frequency analysis (3 stages)
- **Big puzzle 2, Library escape:** sliding-block puzzles to rescue House of Wisdom manuscripts (4 solver-verified aisles)
- Two game shows, inventions hunt, currency exchange (huizi to dinars)

### Hangzhou (c. 1200 CE, Topic 1.1)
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
- `js/cities/*.js`: one module per city (content, cast, quests, quizzes, film, music, world)
- `js/puzzles2.js`: al-Kindi cipher and library escape
- `tools/`: music composer scripts and the sliding-puzzle level generator/solver
- `js/puzzles.js`: Grand Canal network and Exam Hall casebook
- `js/quizshow.js`: Astro's Time Trivia game show
- `js/minigames.js`: older mini-game engines (kept for reuse) and the inventions hunt
- `vendor/three.module.min.js`: Three.js r170 (MIT licence)
