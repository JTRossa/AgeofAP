# Istanbul puzzles: (1) "Lamps of the Süleymaniye", Light Up (Akari) grids with exactly one solution;
# (2) Iznik tile slide-puzzle starts (fewest moves by BFS / IDA* from gen_constantinople).
import json, random, sys
sys.setrecursionlimit(10000)
def segs(grid):
    H, W = len(grid), len(grid[0]); hs = {}; vs = {}; sid = 0
    for r in range(H):
        c = 0
        while c < W:
            if grid[r][c] == '#': c += 1; continue
            while c < W and grid[r][c] != '#': hs[(r, c)] = sid; c += 1
            sid += 1
    for c in range(W):
        r = 0
        while r < H:
            if grid[r][c] == '#': r += 1; continue
            while r < H and grid[r][c] != '#': vs[(r, c)] = sid; r += 1
            sid += 1
    return hs, vs
def count_solutions(grid, nums, limit=2):
    H, W = len(grid), len(grid[0]); hs, vs = segs(grid)
    whites = [(r, c) for r in range(H) for c in range(W) if grid[r][c] != '#']
    members = {}
    for p in whites: members.setdefault(hs[p], []).append(p); members.setdefault(vs[p], []).append(p)
    adj = {k: [(k[0] + dr, k[1] + dc) for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)) if (k[0] + dr, k[1] + dc) in hs] for k in nums}
    order = sorted(whites, key=lambda p: (0 if any(p in a for a in adj.values()) else 1, p))
    pos = {p: i for i, p in enumerate(order)}
    lamp = {}; segUsed = {}; found = [0]; sol = [None]
    def ok_nums(final=False):
        for k, n in nums.items():
            placed = sum(1 for q in adj[k] if lamp.get(q) == 1); und = sum(1 for q in adj[k] if q not in lamp)
            if placed > n or placed + und < n: return False
        return True
    def lit_possible(p):
        for s in (hs[p], vs[p]):
            if segUsed.get(s): return True
            if any(q not in lamp for q in members[s]): return True
        return False
    def dfs(i):
        if found[0] >= limit: return
        if i == len(order):
            if all(segUsed.get(hs[p]) or segUsed.get(vs[p]) for p in whites):
                found[0] += 1; sol[0] = dict(lamp)
            return
        p = order[i]
        for v in (1, 0):
            if v == 1 and (segUsed.get(hs[p]) or segUsed.get(vs[p])): continue
            lamp[p] = v
            if v: segUsed[hs[p]] = 1; segUsed[vs[p]] = 1
            good = ok_nums()
            if good:
                # every white cell whose segments are fully decided must be lit
                for q in members[hs[p]] + members[vs[p]]:
                    if not lit_possible(q): good = False; break
            if good: dfs(i + 1)
            if v: segUsed[hs[p]] = 0; segUsed[vs[p]] = 0
            del lamp[p]
    dfs(0)
    return found[0], sol[0]
def make(N, black_frac, seed):
    rnd = random.Random(seed)
    for attempt in range(400):
        grid = [['.' if rnd.random() > black_frac else '#' for _ in range(N)] for _ in range(N)]
        for r in range(N):  # 180-degree symmetry, as in published puzzles
            for c in range(N): grid[N - 1 - r][N - 1 - c] = grid[r][c]
        hs, vs = segs(grid)
        whites = [(r, c) for r in range(N) for c in range(N) if grid[r][c] == '.']
        # greedy random solution
        rnd.shuffle(whites); lit = set(); lamps = set(); used = set()
        for p in whites:
            if p in lit: continue
            if hs[p] in used or vs[p] in used: continue
            lamps.add(p); used |= {hs[p], vs[p]}
            for q in whites:
                if hs[q] == hs[p] or vs[q] == vs[p]: lit.add(q)
        if len(lit) < len(whites): continue
        blacks = [(r, c) for r in range(N) for c in range(N) if grid[r][c] == '#']
        nums = {k: sum(1 for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)) if (k[0] + dr, k[1] + dc) in lamps) for k in blacks}
        n, _ = count_solutions(grid, nums)
        if n != 1: continue
        ks = list(nums); rnd.shuffle(ks)
        for k in ks:  # remove clues while unique
            v = nums.pop(k)
            if count_solutions(grid, nums)[0] != 1: nums[k] = v
        return {'n': N, 'grid': [''.join(row) for row in grid], 'nums': [[k[0], k[1], v] for k, v in nums.items()], 'sol': sorted([list(p) for p in lamps])}
    raise SystemExit('no puzzle')
LIGHT = [make(7, 0.2, 3), make(8, 0.2, 11), make(10, 0.2, 29)]
for l in LIGHT: print('lightup', l['n'], 'clues', len(l['nums']), 'lamps', len(l['sol']), file=sys.stderr); [print('   ', row, file=sys.stderr) for row in l['grid']]
src = open(__file__.replace('gen_istanbul.py', 'gen_constantinople.py')).read()
exec(src[:src.index('tiles = []')])
slides = []
for n, steps, seed in [(3, 60, 41), (3, 200, 42), (4, 80, 43)]:
    st = scramble(n, steps, seed); best = bfs(st, n) if n == 3 else idastar(st, n)
    print('slide', n, best, file=sys.stderr); slides.append({'n': n, 'start': st, 'best': best})
json.dump({'light': LIGHT, 'slides': slides}, open('/tmp/l3a.json', 'w'))
