# Moscow puzzles: (1) "Shave the Boyars" (Hitori): shade squares so no number repeats in a row or column, shaded
# squares never touch side by side, and all unshaded squares stay connected. Every grid has exactly one solution.
# (2) "Forts of Siberia": Tents layouts from gen_agra, unique.
import json, random, sys
sys.setrecursionlimit(10000)
def connected(N, shaded):
    cells = [(r, c) for r in range(N) for c in range(N) if (r, c) not in shaded]
    if not cells: return False
    seen = {cells[0]}; st = [cells[0]]
    while st:
        r, c = st.pop()
        for q in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= q[0] < N and 0 <= q[1] < N and q not in shaded and q not in seen: seen.add(q); st.append(q)
    return len(seen) == len(cells)
def count(g, limit=2):
    N = len(g); cells = [(r, c) for r in range(N) for c in range(N)]
    shaded = set(); found = [0]; sol = [None]
    def ok_partial(k):
        # rows/cols: among decided unshaded cells, no duplicates
        return True
    def dfs(k):
        if found[0] >= limit: return
        if k == len(cells):
            for r in range(N):
                vals = [g[r][c] for c in range(N) if (r, c) not in shaded]
                if len(vals) != len(set(vals)): return
            for c in range(N):
                vals = [g[r][c] for r in range(N) if (r, c) not in shaded]
                if len(vals) != len(set(vals)): return
            if connected(N, shaded): found[0] += 1; sol[0] = set(shaded)
            return
        r, c = cells[k]; v = g[r][c]
        # unshaded option: no unshaded duplicate earlier in row/col
        dup = any(g[r][cc] == v and (r, cc) not in shaded for cc in range(c)) or any(g[rr][c] == v and (rr, c) not in shaded for rr in range(r))
        if not dup: dfs(k + 1)
        # shaded option: only useful if this value repeats somewhere in its row or column
        rep = any(g[r][cc] == v for cc in range(N) if cc != c) or any(g[rr][c] == v for rr in range(N) if rr != r)
        if rep and (r - 1, c) not in shaded and (r, c - 1) not in shaded:
            shaded.add((r, c))
            # prune: the cell above must remain connected eventually; light check
            dfs(k + 1)
            shaded.discard((r, c))
    dfs(0); return found[0], sol[0]
def make(N, frac, seed):
    rnd = random.Random(seed)
    for attempt in range(20000):
        base = list(range(1, N + 1)); rows = []
        perm = base[:]; rnd.shuffle(perm)
        sh = rnd.randrange(N)
        L = [[perm[(r * 1 + c + sh * r) % N] for c in range(N)] for r in range(N)]
        # randomize a latin square: shuffle rows and columns
        ri = list(range(N)); ci = list(range(N)); rnd.shuffle(ri); rnd.shuffle(ci)
        L = [[L[ri[r]][ci[c]] for c in range(N)] for r in range(N)]
        if any(len(set(row)) < N for row in L) or any(len({L[r][c] for r in range(N)}) < N for c in range(N)): continue
        shaded = set(); cells = [(r, c) for r in range(N) for c in range(N)]; rnd.shuffle(cells)
        for p in cells:
            if len(shaded) >= int(N * N * frac): break
            r, c = p
            if any(q in shaded for q in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1))): continue
            if connected(N, shaded | {p}): shaded.add(p)
        g = [row[:] for row in L]
        for (r, c) in shaded:  # copy a value from the same row or column so it becomes a duplicate
            opts = [g[r][cc] for cc in range(N) if cc != c and (r, cc) not in shaded] + [g[rr][c] for rr in range(N) if rr != r and (rr, c) not in shaded]
            g[r][c] = rnd.choice(opts)
        n, sol = count(g)
        if n == 1:
            return {'n': N, 'grid': g, 'sol': sorted([list(p) for p in sol])}
    raise SystemExit('none')
HIT = [make(5, 0.24, 1), make(6, 0.25, 2), make(8, 0.25, 3)]
for h in HIT: print('hitori', h['n'], len(h['sol']), file=sys.stderr); [print('   ', r, file=sys.stderr) for r in h['grid']]
src = open(__file__.replace('gen_moscow.py', 'gen_agra.py')).read()
exec(src[:src.index('TENTS = [')])
FORTS = [make_tents(6, 7, 41), make_tents(8, 11, 42), make_tents(10, 17, 43)]
for t in FORTS: print('forts', t['n'], len(t['trees']), file=sys.stderr)
json.dump({'hitori': HIT, 'forts': FORTS}, open('/tmp/l3e.json', 'w'))
