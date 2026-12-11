# Playthrough tests

These Playwright scripts play the game in headless Chrome. They need Python 3, `pip install playwright`, and Google Chrome at `/usr/bin/google-chrome`.

1. Serve the game from the repo root: `python3 -m http.server 8765`
2. Generate the puzzle solutions the tests use. Each generator writes a JSON file to `/tmp`:
   `for c in shenzhen nairobi siliconvalley geneva rio hanoi; do python3 tools/gen_$c.py; done`
3. Run a test:
   - `python3 tests/level9.py shenzhen nairobi siliconvalley geneva rio` plays each Level 9 city from start to finish.
   - `python3 tests/quiz_smoke.py` plays both quizzes in all 46 cities and checks every question shows four options (about 4 minutes). Add city names to run only those.
   - `python3 tests/engines_smoke.py` opens every shared puzzle engine with its original settings.
   - `python3 tests/map_level9.py` checks the Level 9 map, the end-of-game card and the certificate.
   - `python3 tests/tracking.py` checks class tracking against a fake backend.

Screenshots are written to `/tmp/test`. `lib.py` holds the shared helpers (start a city, talk, advance dialogue, answer quizzes).
