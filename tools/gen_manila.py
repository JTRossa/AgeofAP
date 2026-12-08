# Manila puzzles: (1) "The Dutch Blockade", a new Battleships engine. A hidden fleet hides in the bay; numbers
# give how many ship squares are in each row and column; ships never touch, even at corners. Some squares are
# revealed. The generator adds revealed squares until the fleet has exactly one solution.
# (2) "Load the Galleon": the knapsack engine with Chinese and Asian goods bound for Acapulco.
import json, sys, random, itertools
src = open(__file__.replace('gen_manila.py', 'gen_level2.py')).read()
exec(src[src.index('def best'):src.index("out['knap']")])
def placements(N, L):
    out = []
    for r in range(N):
        for c in range(N):
            for dr, dc in ([(0, 1), (1, 0)] if L > 1 else [(0, 1)]):
                cells = [(r + dr * i, c + dc * i) for i in range(L)]
                if all(0 <= a < N and 0 <= b < N for a, b in cells): out.append(tuple(cells))
    return out
def halo(cells, N):
    return {(a + i, b + j) for a, b in cells for i in (-1, 0, 1) for j in (-1, 0, 1) if 0 <= a + i < N and 0 <= b + j < N}
def solve(N, fleet, rows, cols, ship_hint, water_hint, limit=2):
    P = {L: placements(N, L) for L in set(fleet)}
    sols = []; occ = set(); block = set(); rc = [0] * N; cc = [0] * N; chosen = []
    order = sorted(fleet, reverse=True)
    def ok_partial():
        return all(rc[i] <= rows[i] for i in range(N)) and all(cc[j] <= cols[j] for j in range(N))
    def rec(k, minidx):
        if len(sols) >= limit: return
        if k == len(order):
            if rc == rows and cc == cols and ship_hint <= occ: sols.append(sorted(chosen))
            return
        L = order[k]
        start = minidx if k > 0 and order[k - 1] == L else 0
        for idx in range(start, len(P[L])):
            cells = P[L][idx]
            if any(x in block or x in water_hint for x in cells): continue
            for a, b in cells: rc[a] += 1; cc[b] += 1
            if ok_partial():
                occ.update(cells); h = halo(cells, N); added = h - block; block.update(added); chosen.append(cells)
                rec(k + 1, idx + 1)
                chosen.pop(); block.difference_update(added); occ.difference_update(cells)
            for a, b in cells: rc[a] -= 1; cc[b] -= 1
    rec(0, 0); return sols
def make(N, fleet, seed):
    rnd = random.Random(seed)
    while True:
        occ, block, ships = set(), set(), []
        okk = True
        for L in sorted(fleet, reverse=True):
            cands = [p for p in placements(N, L) if not any(x in block for x in p)]
            if not cands: okk = False; break
            p = rnd.choice(cands); ships.append(p); occ.update(p); block |= halo(p, N)
        if okk: break
    rows = [sum((r, c) in occ for c in range(N)) for r in range(N)]
    cols = [sum((r, c) in occ for r in range(N)) for c in range(N)]
    ship_h, water_h = set(), set()
    cells = [(r, c) for r in range(N) for c in range(N)]; rnd.shuffle(cells)
    while True:
        s = solve(N, fleet, rows, cols, ship_h, water_h)
        if len(s) == 1: break
        # reveal a square where the two solutions differ
        a = {x for sh in s[0] for x in sh}; b = {x for sh in s[1] for x in sh}
        diff = [x for x in cells if (x in a) != (x in b)]
        x = diff[0]
        (ship_h if x in occ else water_h).add(x)
    return {'n': N, 'fleet': fleet, 'rows': rows, 'cols': cols, 'ships': [list(map(list, s)) for s in ships],
            'shipHint': sorted(map(list, ship_h)), 'waterHint': sorted(map(list, water_h))}
FLEETS = [make(6, [3, 2, 2, 1, 1], 31), make(7, [3, 3, 2, 2, 1, 1], 32), make(8, [4, 3, 2, 2, 1, 1, 1], 33)]
for f in FLEETS: print('fleet', f['n'], 'hints', len(f['shipHint']), len(f['waterHint']), file=sys.stderr)
GOODS = [('Silk bolts', '🧵', 5), ('Porcelain', '🏺', 4.4), ('Lacquerware', '🪭', 3.6), ('Cotton from India', '👕', 1.6), ('Cinnamon', '🌿', 3), ('Ivory', '🦷', 4), ('Jade', '💚', 6), ('Wax', '🕯️', 1.2), ('Pepper', '🌶️', 2.4), ('Cloves', '🌸', 4.8), ('Rugs from Persia', '🧶', 2.6), ('Furniture', '🪑', 1.4)]
KN = [knap(6, 10, 41), knap(8, 14, 42), knap(10, 18, 43)]
for k in KN: print('knap', len(k['items']), k['best'], file=sys.stderr)
json.dump({'fleet': FLEETS, 'knap': KN}, open('/tmp/l4d.json', 'w'))
