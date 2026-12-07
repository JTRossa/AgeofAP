# Cairo puzzles: (1) Square Kufic / Mamluk geometric nonograms, each checked for a unique solution;
# (2) "Set the Astrolabe": geared rings. Turning ring i turns ring j by G[i][j] steps too. BFS finds the fewest turns.
import json, sys, random, itertools
from collections import deque
src = open(__file__.replace('gen_cairo.py', 'gen_timbuktu.py')).read()
exec(src[src.index('def clue'):src.index('nonos = []')])
PATTERNS = [
 ['...#...',
  '..###..',
  '.#####.',
  '.#.#.#.',
  '.#####.',
  '..###..',
  '.#####.'],
 ['....#....',
  '...###...',
  '#########',
  '.##...##.',
  '###.#.###',
  '.##...##.',
  '#########',
  '...###...',
  '....#....'],
 ['############',
  '#..........#',
  '#.########.#',
  '#.#......#.#',
  '#.#.####.#.#',
  '#.#.#..#.#.#',
  '#.#.##.#.#.#',
  '#.#....#.#.#',
  '#.######.#.#',
  '#........#.#',
  '##########.#',
  '...........#'],
]
nonos = []
for p in PATTERNS:
    g = [[1 if ch == '#' else 0 for ch in row] for row in p]
    rows = [clue(r) for r in g]; cols = [clue([g[i][j] for i in range(len(g))]) for j in range(len(g[0]))]
    n = count_solutions(rows, cols)
    print('nonogram', len(g), 'solutions:', n)
    nonos.append({'rows': rows, 'cols': cols, 'sol': [''.join('#' if v else '.' for v in r) for r in g]})
def bfs(start, G, N):
    k = len(start); prev = {tuple(start): None}; q = deque([tuple(start)])
    while q:
        s = q.popleft()
        if not any(s): 
            n = 0
            while prev[s]: s = prev[s][0]; n += 1
            return n
        for i in range(k):
            for d in (1, -1):
                t = tuple((s[j] + d * G[i][j]) % N for j in range(k))
                if t not in prev: prev[t] = (s, i, d); q.append(t)
    return None
RINGS = []
specs = [(3, 8, [[1, 1, 0], [0, 1, 1], [0, 0, 1]], (4, 6)), (4, 8, [[1, 1, 0, 0], [1, 1, 1, 0], [0, 1, 1, 1], [0, 0, 1, 1]], (7, 9)), (4, 12, [[1, -1, 0, 0], [0, 1, 1, 0], [1, 0, 1, -1], [0, 1, 0, 1]], (10, 12))]
rnd = random.Random(7)
for k, N, G, (lo, hi) in specs:
    for _ in range(5000):
        st = [rnd.randrange(N) for _ in range(k)]
        b = bfs(st, G, N)
        if b is not None and lo <= b <= hi: break
    print('rings', k, N, st, 'best', b)
    RINGS.append({'n': N, 'start': st, 'gear': G, 'best': b})
json.dump({'nonos': nonos, 'rings': RINGS}, open('/tmp/l2d.json', 'w'))
