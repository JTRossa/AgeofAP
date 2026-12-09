# New Delhi 1947 puzzles: (1) "Dividing Everything", the balance engine (gen_churn.gen): the Partition Council
# splitting the assets of British India; (2) "The New Flag", nonograms (the chakra, the charkha, the flag),
# checked for unique solutions with the Timbuktu counter.
import json, sys, os
src = open(__file__.replace('gen_newdelhi.py', 'gen_timbuktu.py')).read()
exec(src[src.index('def clue'):src.index('nonos = []')])
PATTERNS = [
 ['..###..',
  '.#.#.#.',
  '#..#..#',
  '#######',
  '#..#..#',
  '.#.#.#.',
  '..###..'],
 ['..###....',
  '.#.#.#...',
  '#..#..#..',
  '#######.#',
  '#..#..#.#',
  '.#.#.#..#',
  '..###...#',
  '....#..##',
  '#########'],
 ['#.........',
  '#########.',
  '#########.',
  '#...###...',
  '#...#.#...',
  '#...###...',
  '#########.',
  '#########.',
  '#.........',
  '###.......'],
]
nonos = []
for p in PATTERNS:
    g = [[1 if ch == '#' else 0 for ch in row] for row in p]
    rows = [clue(r) for r in g]; cols = [clue([g[i][j] for i in range(len(g))]) for j in range(len(g[0]))]
    n = count_solutions(rows, cols)
    print('nonogram', len(g), 'solutions:', n, file=sys.stderr)
    nonos.append({'rows': rows, 'cols': cols, 'sol': [''.join('#' if v else '.' for v in r) for r in g]})
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gen_churn as G
ASSETS = [G.gen(*a) for a in [(2, 2, 4, 6, 521, 2, 0), (3, 2, 5, 8, 522, 2, 0), (3, 3, 5, 9, 523, 2, 1), (4, 3, 6, 9, 524, 3, 0)]]
json.dump({'flag': nonos, 'assets': ASSETS}, open('/tmp/l8b.json', 'w'))
