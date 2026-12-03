# Generates and verifies "Equinox Sunrise" mirror puzzles for Angkor.
# Grid cells: '.' floor, 'M' mirror stand, '#' pillar, 'L' lamp (must be lit), 'S' shrine (target).
# Sun enters from the east edge at row `sun`, travelling west. '/' = 0, '\\' = 1.
import random, json, itertools, sys
D = {(-1,0):'W',(1,0):'E',(0,-1):'N',(0,1):'S'}
def refl(d, o):
    dx, dy = d
    if o == 0: return (-dy, -dx)   # '/'
    return (dy, dx)                # '\'
def trace(grid, sun, orient):
    H = len(grid); W = len(grid[0])
    x, y, d = W, sun, (-1, 0)
    lit, touched, seen = set(), {}, set()
    while True:
        x += d[0]; y += d[1]
        if not (0 <= x < W and 0 <= y < H): return False, lit, touched
        if (x, y, d) in seen: return False, lit, touched
        seen.add((x, y, d))
        c = grid[y][x]
        if c == '#': return False, lit, touched
        if c == 'S': return True, lit, touched
        if c == 'L': lit.add((x, y))
        if c == 'M':
            o = orient[(x, y)]; touched[(x, y)] = o; d = refl(d, o)
def solve(grid, sun):
    ms = [(x, y) for y, r in enumerate(grid) for x, c in enumerate(r) if c == 'M']
    lamps = {(x, y) for y, r in enumerate(grid) for x, c in enumerate(r) if c == 'L'}
    sols = set()
    for bits in itertools.product((0, 1), repeat=len(ms)):
        o = dict(zip(ms, bits))
        ok, lit, t = trace(grid, sun, o)
        if ok and lit == lamps: sols.add(tuple(sorted(t.items())))
    return ms, sols
def gen(W, H, nm, npil, nl, minpath, seed):
    rnd = random.Random(seed)
    for _ in range(200000):
        g = [['.'] * W for _ in range(H)]
        cells = [(x, y) for y in range(H) for x in range(W)]
        rnd.shuffle(cells)
        sx, sy = cells.pop()
        if sx > W - 3: continue
        g[sy][sx] = 'S'
        for _ in range(nm): x, y = cells.pop(); g[y][x] = 'M'
        for _ in range(npil): x, y = cells.pop(); g[y][x] = '#'
        for _ in range(nl): x, y = cells.pop(); g[y][x] = 'L'
        sun = rnd.randrange(H)
        if g[sun][W-1] != '.': continue
        ms, sols = solve(g, sun)
        if len(sols) != 1: continue
        sol = dict(next(iter(sols)))
        if len(sol) < minpath: continue
        # every non-path mirror should be near the path (decoy), and initial state must need many taps
        init = {m: rnd.randrange(2) for m in ms}
        for m, o in sol.items():
            if rnd.random() < 0.8: init[m] = 1 - o
        taps = sum(1 for m, o in sol.items() if init[m] != o)
        ok, lit, _ = trace(g, sun, init)
        if ok or taps < max(2, len(sol) - 2): continue
        return {'w': W, 'h': H, 'sun': sun, 'rows': [''.join(r) for r in g],
                'init': ''.join(str(init[(x, y)]) for y in range(H) for x in range(W) if g[y][x] == 'M'),
                'sol': ''.join(str(sol.get((x, y), init[(x, y)])) for y in range(H) for x in range(W) if g[y][x] == 'M'),
                'par': taps, 'path': len(sol)}
    raise SystemExit('no level found')
levels = [gen(6, 6, 6, 3, 0, 3, 11), gen(7, 7, 9, 4, 1, 5, 22), gen(7, 7, 11, 4, 2, 6, 33), gen(8, 8, 14, 5, 2, 8, 44)]
for l in levels:
    print('\n'.join(l['rows']), 'sun', l['sun'], 'path', l['path'], 'par', l['par'], file=sys.stderr); print(file=sys.stderr)
print(json.dumps(levels))
