# Caracas puzzles: (1) "The Cattle Drive", a new Numbrix engine: fill the grid with 1..N*N so each number is next to
# the one before (up, down, left or right): one route through every pasture. Routes come from a random Hamiltonian
# path (backbite moves); clues are revealed until a solver finds exactly one solution. (2) "The Hacienda Rows":
# Takuzu grids from the Beijing generator, with cacao and coffee.
import json, sys, random
src = open(__file__.replace('gen_caracas.py', 'gen_beijing.py')).read()
g = {'__file__': __file__.replace('gen_caracas.py', 'gen_beijing.py')}
exec(src[:src.index('YY = [')], g)
def ham_path(N, rnd, moves=4000):
    path = [(r, c if r % 2 == 0 else N - 1 - c) for r in range(N) for c in range(N)]
    for _ in range(moves):
        if rnd.random() < 0.5: path.reverse()
        end = path[-1]; r, c = end
        nbrs = [(r + a, c + b) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)) if 0 <= r + a < N and 0 <= c + b < N]
        n = rnd.choice(nbrs)
        i = path.index(n)
        if i == len(path) - 2: continue
        path = path[:i + 1] + path[i + 1:][::-1]
    return path
def solve(N, givens, limit=2):
    total = N * N; pos = {v: p for p, v in givens.items()}; grid = {p: v for p, v in givens.items()}
    gv = sorted(pos); sols = []
    def nextgiven(k):
        for v in gv:
            if v > k: return v
        return None
    def rec(k, p):
        if len(sols) >= limit: return
        if k == total: sols.append(dict(grid)); return
        r, c = p
        nk = k + 1
        if nk in pos:
            q = pos[nk]
            if abs(q[0] - r) + abs(q[1] - c) == 1: rec(nk, q)
            return
        ng = nextgiven(nk)
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if not (0 <= a < N and 0 <= b < N) or (a, b) in grid: continue
            if ng is not None:
                q = pos[ng]; d = abs(q[0] - a) + abs(q[1] - b)
                if d > ng - nk or (ng - nk - d) % 2: continue
            grid[(a, b)] = nk; rec(nk, (a, b)); del grid[(a, b)]
    if 1 in pos: rec(1, pos[1])
    else:
        for r in range(N):
            for c in range(N):
                if (r, c) not in grid:
                    grid[(r, c)] = 1; pos[1] = (r, c); rec(1, (r, c)); del grid[(r, c)]; del pos[1]
    return sols
def make(N, seed, keep):
    rnd = random.Random(seed)
    path = ham_path(N, rnd)
    sol = {p: i + 1 for i, p in enumerate(path)}
    givens = {path[0]: 1, path[-1]: N * N}
    for i in range(0, N * N, keep): givens[path[i]] = i + 1
    order = [p for p in path if p not in givens]; rnd.shuffle(order)
    while True:
        s = solve(N, givens)
        if len(s) == 1: break
        a = s[0]; b = s[1]
        diff = [p for p in order if a.get(p) != b.get(p)]
        p = diff[0] if diff else order[0]
        givens[p] = sol[p]; order.remove(p)
    return {'n': N, 'givens': [[r, c, v] for (r, c), v in sorted(givens.items(), key=lambda x: x[1])], 'sol': [[sol[(r, c)] for c in range(N)] for r in range(N)]}
DRIVE = [make(5, 141, 4), make(6, 142, 5), make(7, 143, 7)]
for d in DRIVE: print('drive', d['n'], 'givens', len(d['givens']), file=sys.stderr)
ROWS = [g['make'](6, 151), g['make'](8, 152), g['make'](8, 153)]
for r in ROWS: print('rows', r['n'], len(r['givens']), file=sys.stderr)
json.dump({'drive': DRIVE, 'rows': ROWS}, open('/tmp/l5e.json', 'w'))
