# Constantinople puzzles: mosaic sliding-tile scrambles with the fewest possible moves found by search,
# and Manor Fields grids (Latin squares with boxes, like sudoku) checked for a single solution.
import random, json, sys
from collections import deque
# ---------- sliding tiles ----------
def neighbors(state, n):
    z = state.index(0); r, c = divmod(z, n); out = []
    for dr, dc in [(1,0),(-1,0),(0,1),(0,-1)]:
        nr, nc = r + dr, c + dc
        if 0 <= nr < n and 0 <= nc < n:
            j = nr * n + nc; s = list(state); s[z], s[j] = s[j], s[z]; out.append(tuple(s))
    return out
def scramble(n, steps, seed):
    rnd = random.Random(seed); goal = tuple(list(range(1, n * n)) + [0]); s = goal; prev = None
    for _ in range(steps):
        opts = [x for x in neighbors(s, n) if x != prev]; prev = s; s = rnd.choice(opts)
    return s
def bfs(start, n):
    goal = tuple(list(range(1, n * n)) + [0]); seen = {start: 0}; q = deque([start])
    while q:
        s = q.popleft()
        if s == goal: return seen[s]
        for t in neighbors(s, n):
            if t not in seen: seen[t] = seen[s] + 1; q.append(t)
def manhattan(s, n):
    d = 0
    for i, v in enumerate(s):
        if v: d += abs(i // n - (v - 1) // n) + abs(i % n - (v - 1) % n)
    return d
def idastar(start, n):
    goal = tuple(list(range(1, n * n)) + [0]); bound = manhattan(start, n); path = [start]
    def search(g, bound):
        s = path[-1]; f = g + manhattan(s, n)
        if f > bound: return f
        if s == goal: return -1
        mn = 1e9
        for t in neighbors(s, n):
            if len(path) > 1 and t == path[-2]: continue
            path.append(t); r = search(g + 1, bound)
            if r == -1: return -1
            mn = min(mn, r); path.pop()
        return mn
    while True:
        r = search(0, bound)
        if r == -1: return len(path) - 1
        bound = r
tiles = []
for n, steps, seed in [(3, 30, 5), (3, 80, 6), (4, 34, 7)]:
    for k in range(50):
        s = scramble(n, steps, seed * 100 + k)
        best = bfs(s, n) if n == 3 else idastar(s, n)
        if best >= (14 if n == 3 and steps < 50 else 20): break
    print('tiles', n, 'best', best, file=sys.stderr)
    tiles.append({'n': n, 'start': list(s), 'best': best})
# ---------- manor fields ----------
def full_grid(N, bh, bw, rnd):
    g = [[0] * N for _ in range(N)]
    def ok(r, c, v):
        if v in g[r]: return False
        if any(g[i][c] == v for i in range(N)): return False
        br, bc = r // bh * bh, c // bw * bw
        return all(g[i][j] != v for i in range(br, br + bh) for j in range(bc, bc + bw))
    def rec(k):
        if k == N * N: return True
        r, c = divmod(k, N); vals = list(range(1, N + 1)); rnd.shuffle(vals)
        for v in vals:
            if ok(r, c, v):
                g[r][c] = v
                if rec(k + 1): return True
                g[r][c] = 0
        return False
    rec(0); return g
def count(g, N, bh, bw, limit=2):
    g = [row[:] for row in g]; cnt = [0]
    def ok(r, c, v):
        if v in g[r]: return False
        if any(g[i][c] == v for i in range(N)): return False
        br, bc = r // bh * bh, c // bw * bw
        return all(g[i][j] != v for i in range(br, br + bh) for j in range(bc, bc + bw))
    def rec(k):
        if cnt[0] >= limit: return
        while k < N * N and g[k // N][k % N]: k += 1
        if k == N * N: cnt[0] += 1; return
        r, c = divmod(k, N)
        for v in range(1, N + 1):
            if ok(r, c, v): g[r][c] = v; rec(k + 1); g[r][c] = 0
    rec(0); return cnt[0]
def puzzle(N, bh, bw, target, seed):
    rnd = random.Random(seed); sol = full_grid(N, bh, bw, rnd); p = [r[:] for r in sol]
    cells = [(r, c) for r in range(N) for c in range(N)]; rnd.shuffle(cells)
    for r, c in cells:
        if sum(v > 0 for row in p for v in row) <= target: break
        v = p[r][c]; p[r][c] = 0
        if count(p, N, bh, bw) != 1: p[r][c] = v
    return {'n': N, 'bh': bh, 'bw': bw, 'grid': [''.join(str(v) for v in r) for r in p], 'sol': [''.join(str(v) for v in r) for r in sol]}
manors = [puzzle(4, 2, 2, 8, 1), puzzle(4, 2, 2, 5, 2), puzzle(6, 2, 3, 13, 3)]
for m in manors: print('manor', m['n'], 'givens', sum(ch != '0' for r in m['grid'] for ch in r), file=sys.stderr)
print(json.dumps({'tiles': tiles, 'manors': manors}))
