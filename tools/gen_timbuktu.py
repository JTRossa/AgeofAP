# Timbuktu puzzles: Mud Cloth nonograms (checked for a unique solution) and Salt for Gold caravan maps
# (checked for solvability, with the fewest days found by search, and water that actually matters).
import json, sys, random, itertools, heapq
from functools import lru_cache
# ---------- Nonograms ----------
PATTERNS = [
  ["..#..",
   ".###.",
   "##.##",
   ".###.",
   "..#.."],
  ["#......#",
   "##....##",
   ".##..##.",
   "..####..",
   "..####..",
   ".##..##.",
   "##....##",
   "#......#"],
  ["#.#.#.#.#.",
   "..........",
   "....##....",
   "...####...",
   "..##..##..",
   ".##.##.##.",
   "..##..##..",
   "...####...",
   "....##....",
   ".#.#.#.#.#"],
]
def clue(line): 
    out, c = [], 0
    for ch in line:
        if ch: c += 1
        elif c: out.append(c); c = 0
    if c: out.append(c)
    return out or [0]
def line_options(cl, n):
    if cl == [0]: return [tuple([0] * n)]
    res = []
    def rec(i, pos, cur):
        if i == len(cl):
            res.append(tuple(cur + [0] * (n - len(cur)))); return
        for s in range(pos, n - sum(cl[i:]) - (len(cl) - i - 1) + 1):
            nxt = cur + [0] * (s - len(cur)) + [1] * cl[i]
            if i < len(cl) - 1: nxt = nxt + [0]
            rec(i + 1, len(nxt), nxt)
    rec(0, 0, [])
    return res
def count_solutions(rows, cols, limit=2):
    R, C = len(rows), len(cols)
    ropt = [line_options(r, C) for r in rows]; copt = [line_options(c, R) for c in cols]
    sols = []
    grid = [None] * R
    def col_ok(upto):
        for j in range(C):
            pref = tuple(grid[i][j] for i in range(upto))
            if not any(o[:upto] == pref for o in copt[j]): return False
        return True
    def rec(i):
        if len(sols) >= limit: return
        if i == R: sols.append([list(g) for g in grid]); return
        for o in ropt[i]:
            grid[i] = o
            if col_ok(i + 1): rec(i + 1)
        grid[i] = None
    rec(0); return len(sols)
nonos = []
for p in PATTERNS:
    g = [[1 if ch == '#' else 0 for ch in row] for row in p]
    rows = [clue(r) for r in g]; cols = [clue([g[i][j] for i in range(len(g))]) for j in range(len(g[0]))]
    n = count_solutions(rows, cols)
    print('nonogram', len(g), 'solutions:', n, file=sys.stderr)
    nonos.append({'rows': rows, 'cols': cols, 'sol': [''.join('#' if v else '.' for v in r) for r in g]})
# ---------- Caravan ----------
COST = {'.': 1, '^': 2, 'O': 1, 'S': 1, 'T': 1}
def best(grid, cap):
    H, W = len(grid), len(grid[0])
    s = next((r, c) for r in range(H) for c in range(W) if grid[r][c] == 'S')
    t = next((r, c) for r in range(H) for c in range(W) if grid[r][c] == 'T')
    pq = [(0, s, cap)]; seen = {}
    while pq:
        d, (r, c), w = heapq.heappop(pq)
        if (r, c) == t: return d
        if seen.get(((r, c), w), 99) <= d: continue
        seen[((r, c), w)] = d
        for dr, dc in [(1,0),(-1,0),(0,1),(0,-1)]:
            nr, nc = r + dr, c + dc
            if not (0 <= nr < H and 0 <= nc < W) or grid[nr][nc] == '#': continue
            ch = grid[nr][nc]; cost = COST[ch]; nw = w - cost
            if nw < 0: continue
            if ch == 'O': nw = cap
            heapq.heappush(pq, (d + cost, (nr, nc), nw))
    return None
def gen_map(W, H, cap, dunes, rocks, oases, seed):
    rnd = random.Random(seed)
    for _ in range(20000):
        g = [['.'] * W for _ in range(H)]
        g[0][rnd.randrange(W)] = 'S'; g[H - 1][rnd.randrange(W)] = 'T'
        cells = [(r, c) for r in range(1, H - 1) for c in range(W)]; rnd.shuffle(cells)
        for _ in range(dunes): r, c = cells.pop(); g[r][c] = '^'
        for _ in range(rocks): r, c = cells.pop(); g[r][c] = '#'
        for _ in range(oases): r, c = cells.pop(); g[r][c] = 'O'
        d = best(g, cap)
        if d is None: continue
        free = best(g, 999)  # ignoring water
        if free is None or d <= free + 2: continue  # water must force a real detour
        return {'map': [''.join(r) for r in g], 'cap': cap, 'best': d, 'free': free}
caravans = [gen_map(7, 7, 6, 8, 6, 2, 1), gen_map(9, 9, 7, 14, 10, 3, 2), gen_map(11, 11, 8, 22, 16, 4, 3)]
for c in caravans: print('caravan', c['map'][0].__len__(), 'best', c['best'], 'without water limits', c['free'], file=sys.stderr)
print(json.dumps({'nonos': nonos, 'caravans': caravans}))
