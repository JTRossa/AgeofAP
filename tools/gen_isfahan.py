# Isfahan puzzles: (1) Kakuro, "The Ledger of New Julfa": every grid has exactly one solution;
# (2) the silk caravan (knapsack engine from gen_level2), with one best load that greedy rules miss.
import json, random, sys, itertools
from functools import lru_cache
src = open(__file__.replace('gen_isfahan.py', 'gen_level2.py')).read()
exec(src[src.index('def best'):src.index("out['knap']")].replace('GOODS', 'GOODS_I'))
GOODS_I = [('Raw silk bales', '🧵', 4.5), ('Kashan velvet', '🟥', 5), ('Carpets', '🧶', 2.6), ('Turquoise', '💠', 6), ('Rosewater', '🌹', 2.2), ('Pistachios', '🥜', 1.4), ('Saffron', '🌼', 6.5), ('Steel blades', '🗡️', 3.4), ('Dates', '🌴', 1), ('Painted books', '📖', 5.5), ('Copper pots', '🍳', 1.2), ('Cotton cloth', '👕', 1.8)]
def runs(g):
    H, W = len(g), len(g[0]); out = []
    for r in range(H):
        c = 0
        while c < W:
            if g[r][c] == '#': c += 1; continue
            cells = []
            while c < W and g[r][c] != '#': cells.append((r, c)); c += 1
            out.append(('a', cells))
    for c in range(W):
        r = 0
        while r < H:
            if g[r][c] == '#': r += 1; continue
            cells = []
            while r < H and g[r][c] != '#': cells.append((r, c)); r += 1
            out.append(('d', cells))
    return out
@lru_cache(maxsize=None)
def combos(length, total):
    return [set(c) for c in itertools.combinations(range(1, 10), length) if sum(c) == total]
def count(g, rs, limit=2):
    sums = [sum(v) for v in rs['vals']]
    cellruns = {}
    for i, (_, cells) in enumerate(rs['runs']):
        for p in cells: cellruns.setdefault(p, []).append(i)
    allowed = {}
    for p, ri in cellruns.items():
        cand = set(range(1, 10))
        for i in ri: cand &= set().union(*combos(len(rs['runs'][i][1]), sums[i]))
        allowed[p] = cand
    cells = sorted(cellruns, key=lambda p: len(allowed[p]))
    val = {}; found = [0]
    def ok(i):
        cs = rs['runs'][i][1]; vs = [val[p] for p in cs if p in val]
        if len(set(vs)) < len(vs): return False
        if len(vs) == len(cs): return sum(vs) == sums[i]
        return any(set(vs) <= c for c in combos(len(cs), sums[i]))
    def dfs(k):
        if found[0] >= limit: return
        if k == len(cells): found[0] += 1; return
        p = cells[k]
        for v in allowed[p]:
            val[p] = v
            if all(ok(i) for i in cellruns[p]): dfs(k + 1)
            del val[p]
    dfs(0); return found[0]
def make_kakuro(N, black, seed):
    rnd = random.Random(seed)
    for attempt in range(400000):
        g = [['#'] * N] + [['#'] + ['.' if rnd.random() > black else '#' for _ in range(N - 1)] for _ in range(N - 1)]
        rs = runs(g)
        if any(len(c) == 1 for _, c in rs): continue
        if any(len(c) > 6 for _, c in rs): continue
        whites = sum(row.count('.') for row in g)
        if whites < (N - 1) * (N - 1) * 0.45: continue
        for tryfill in range(60):
          res = try_fill(g, rs, rnd)
          if res: return res
    raise SystemExit('none')
def try_fill(g, rs, rnd):
        N = len(g)
        val = {}; cellruns = {}; bias = [rnd.choice([1, -1]) for _ in rs]
        for i, (_, cells) in enumerate(rs):
            for p in cells: cellruns.setdefault(p, []).append(i)
        cells = list(cellruns)
        def fill(k):
            if k == len(cells): return True
            p = cells[k]; ds = list(range(1, 10)); rnd.shuffle(ds)
            b = sum(bias[i] for i in cellruns[p])
            if b > 0: ds.sort(key=lambda v: v + rnd.random() * 2.5)
            elif b < 0: ds.sort(key=lambda v: -v + rnd.random() * 2.5)
            for v in ds:
                if all(v not in [val.get(q) for q in rs[i][1]] for i in cellruns[p]):
                    val[p] = v
                    if fill(k + 1): return True
                    del val[p]
            return False
        if not fill(0): return None
        data = {'runs': rs, 'vals': [[val[p] for p in c] for _, c in rs]}
        if count(g, data) == 1:
            return {'n': N, 'grid': [''.join(r) for r in g], 'sol': [[val.get((r, c), 0) for c in range(N)] for r in range(N)],
                    'runs': [[d, [list(p) for p in c], sum(val[p] for p in c)] for d, c in rs]}
        return None
KAK = [make_kakuro(5, 0.3, 1), make_kakuro(6, 0.3, 2), make_kakuro(7, 0.3, 3)]
for k in KAK: print('kakuro', k['n'], len(k['runs']), file=sys.stderr); [print('  ', r, file=sys.stderr) for r in k['grid']]
GOODS = GOODS_I
KN = [knap(6, 10, 21), knap(8, 14, 22), knap(10, 18, 23)]
for k in KN: print('knap', len(k['items']), k['best'], file=sys.stderr)
json.dump({'kakuro': KAK, 'knap': KN}, open('/tmp/l3b.json', 'w'))
