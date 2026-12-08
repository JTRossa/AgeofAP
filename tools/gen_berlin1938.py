# Berlin 1938 puzzles: (1) "The Family Album", nonograms (pictures from a Jewish family's album: Shabbat
# candles, the Star of David, the train), checked for a unique solution with the Timbuktu counter;
# (2) "Routes to Safety", the Hashi engine (gen_hashi.make).
import json, sys
src = open(__file__.replace('gen_berlin1938.py', 'gen_timbuktu.py')).read()
exec(src[src.index('def clue'):src.index('nonos = []')])
PATTERNS = [
 ['.#...#.',
  '.#...#.',
  '.#...#.',
  '.#...#.',
  '###.###',
  '.#...#.',
  '#######'],
 ['....#....',
  '...###...',
  '#########',
  '.##...##.',
  '..#...#..',
  '.##...##.',
  '#########',
  '...###...',
  '....#....'],
 ['##.....#..',
  '##.....#..',
  '##..######',
  '##########',
  '##########',
  '##########',
  '.#.##..##.',
  '.#.##..##.',
  '##########',
  '#.#.#.#.#.'],
]
nonos = []
for p in PATTERNS:
    g = [[1 if ch == '#' else 0 for ch in row] for row in p]
    rows = [clue(r) for r in g]; cols = [clue([g[i][j] for i in range(len(g))]) for j in range(len(g[0]))]
    n = count_solutions(rows, cols)
    print('nonogram', len(g), 'solutions:', n, file=sys.stderr)
    nonos.append({'rows': rows, 'cols': cols, 'sol': [''.join('#' if v else '.' for v in r) for r in g]})
src2 = open(__file__.replace('gen_berlin1938.py', 'gen_hashi.py')).read()
g2 = {'__file__': __file__.replace('gen_berlin1938.py', 'gen_hashi.py')}
exec(src2[:src2.index('levels = [')], g2)
ROUTES = [g2['make'](6, 6, 7, 431), g2['make'](7, 7, 10, 432), g2['make'](8, 8, 12, 433)]
for r in ROUTES: print('routes', len(r['islands']), file=sys.stderr)
json.dump({'album': nonos, 'routes': ROUTES}, open('/tmp/l7e.json', 'w'))
