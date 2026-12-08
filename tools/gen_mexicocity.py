# Mexico City puzzles: (1) "Chinampas", a new Shikaku engine: split the lake garden into rectangles, each holding
# exactly one number equal to its area. Random partitions, checked for a unique solution by exact cover.
# (2) "Paint the Codex": nonograms of glyphs in the style of the Codex Mendoza, checked for uniqueness.
import json, sys, random
src = open(__file__.replace('gen_mexicocity.py', 'gen_timbuktu.py')).read()
exec(src[src.index('def clue'):src.index('nonos = []')])
def rects_for(N, clues, r, c, a):
    out = []
    for h in range(1, a + 1):
        if a % h: continue
        w = a // h
        if h > N or w > N: continue
        for r0 in range(r - h + 1, r + 1):
            for c0 in range(c - w + 1, c + 1):
                if r0 < 0 or c0 < 0 or r0 + h > N or c0 + w > N: continue
                cells = {(i, j) for i in range(r0, r0 + h) for j in range(c0, c0 + w)}
                if any((i, j) in clues and (i, j) != (r, c) for i, j in cells): continue
                out.append((r0, c0, h, w, frozenset(cells)))
    return out
def solve(N, clues, limit=2):
    opts = {k: rects_for(N, clues, *k, a) for k, a in clues.items()}
    sols = []; used = set(); pick = {}
    def rec():
        if len(sols) >= limit: return
        left = [k for k in clues if k not in pick]
        if not left:
            if len(used) == N * N: sols.append(dict(pick))
            return
        best = None
        for k in left:
            o = [x for x in opts[k] if not (x[4] & used)]
            if best is None or len(o) < len(best[1]): best = (k, o)
            if not o: return
        k, o = best
        for x in o:
            pick[k] = x; used.update(x[4]); rec(); used.difference_update(x[4]); del pick[k]
    rec(); return sols
def partition(N, rng, maxa):
    grid = [[-1] * N for _ in range(N)]; rects = []
    for r in range(N):
        for c in range(N):
            if grid[r][c] >= 0: continue
            cands = []
            for h in range(1, N - r + 1):
                for w in range(1, N - c + 1):
                    if h * w > maxa: continue
                    if all(grid[i][j] < 0 for i in range(r, r + h) for j in range(c, c + w)): cands.append((h, w))
            weights = [ (h * w) ** 1.3 for h, w in cands ]
            h, w = rng.choices(cands, weights)[0]
            for i in range(r, r + h):
                for j in range(c, c + w): grid[i][j] = len(rects)
            rects.append((r, c, h, w))
    return rects
def make(N, seed, maxa):
    rng = random.Random(seed)
    for t in range(4000):
        rects = partition(N, rng, maxa)
        if any(h * w == 1 for _, _, h, w in rects) and t < 3000: continue
        clues = {}
        for r, c, h, w in rects: clues[(r + rng.randrange(h), c + rng.randrange(w))] = h * w
        s = solve(N, clues)
        if len(s) == 1:
            sol = [[0] * N for _ in range(N)]
            for idx, (k, (r0, c0, h, w, cells)) in enumerate(sorted(s[0].items())):
                for i, j in cells: sol[i][j] = idx
            return {'n': N, 'clues': [[r, c, a] for (r, c), a in sorted(clues.items())], 'sol': sol, 'tries': t}
    raise SystemExit('no unique shikaku')
CHIN = [make(6, 101, 8), make(8, 102, 10), make(9, 103, 12)]
for c in CHIN: print('chinampas', c['n'], len(c['clues']), 'tries', c['tries'], file=sys.stderr)
PATTERNS = [
 # a maize cob in its husk
 ['...#...',
  '..###..',
  '..#.#..',
  '..###..',
  '..#.#..',
  '#.###.#',
  '.##.##.'],
 # a stepped temple pyramid with twin shrines
 ['.##...##.',
  '.##...##.',
  '.##...##.',
  '#########',
  '.#######.',
  '.#.#.#.#.',
  '.#######.',
  '#####.###',
  '#########'],
 # a cacao pod... no: the eagle on the cactus, symbol of Tenochtitlan (simplified)
 ['...##.....',
  '..####....',
  '...#####..',
  '....######',
  '...####...',
  '..#..##...',
  '.###.##.#.',
  '.#.####.#.',
  '.##..##.##',
  '..######..'],
]
nonos = []
for p in PATTERNS:
    g = [[1 if ch == '#' else 0 for ch in row] for row in p]
    rows = [clue(r) for r in g]; cols = [clue([g[i][j] for i in range(len(g))]) for j in range(len(g[0]))]
    n = count_solutions(rows, cols)
    print('nonogram', len(g), 'solutions:', n, file=sys.stderr)
    nonos.append({'rows': rows, 'cols': cols, 'sol': [''.join('#' if v else '.' for v in r) for r in g]})
json.dump({'chin': CHIN, 'codex': nonos}, open('/tmp/l4b.json', 'w'))
