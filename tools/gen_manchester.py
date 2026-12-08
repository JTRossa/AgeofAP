# Manchester puzzles: (1) "The Line Shafts", a new rotation engine (Net): every tile carries a piece of drive shaft;
# rotate the tiles so the steam engine drives every machine, with no loose ends and no loops. Built from a random
# spanning tree, scrambled, and kept only if a solver finds exactly one solution. (2) "Bales of Cotton": Sokoban
# levels for the warehouse, solved for the fewest steps by BFS (the Potosí engine).
import json, sys, random
D = {'U': (-1, 0), 'R': (0, 1), 'D': (1, 0), 'L': (0, -1)}; ORD = 'URDL'; OPP = {'U': 'D', 'D': 'U', 'L': 'R', 'R': 'L'}
def rot(s, k): return ''.join(sorted((ORD[(ORD.index(ch) + k) % 4] for ch in s), key=ORD.index))
def tree(R, C, rnd, src):
    seen = {src}; edges = {(r, c): set() for r in range(R) for c in range(C)}; st = [src]
    while st:
        r, c = st[-1]
        opts = [(d, (r + dr, c + dc)) for d, (dr, dc) in D.items() if 0 <= r + dr < R and 0 <= c + dc < C and (r + dr, c + dc) not in seen]
        if not opts: st.pop(); continue
        d, n = rnd.choice(opts); edges[(r, c)].add(d); edges[n].add(OPP[d]); seen.add(n); st.append(n)
    return {k: ''.join(sorted(v, key=ORD.index)) for k, v in edges.items()}
def solve(R, C, tiles, src, limit=2):
    cells = [(r, c) for r in range(R) for c in range(C)]
    opts = {}
    for k in cells:
        s = tiles[k]; seen = set(); o = []
        for i in range(4):
            t = rot(s, i)
            if t not in seen: seen.add(t); o.append((i, t))
        opts[k] = o
    pick = {}; sols = []
    def rec(idx):
        if len(sols) >= limit: return
        if idx == len(cells):
            # connectivity from src
            seen = {src}; st = [src]
            while st:
                r, c = st.pop()
                for ch in pick[(r, c)][1]:
                    dr, dc = D[ch]; n = (r + dr, c + dc)
                    if n not in seen: seen.add(n); st.append(n)
            if len(seen) == R * C: sols.append({k: v[0] for k, v in pick.items()})
            return
        r, c = cells[idx]
        for i, t in opts[(r, c)]:
            ok = True
            for ch in 'URDL':
                dr, dc = D[ch]; n = (r + dr, c + dc)
                inside = 0 <= n[0] < R and 0 <= n[1] < C
                if ch in t and not inside: ok = False; break
                if inside and n in pick:
                    if (ch in t) != (OPP[ch] in pick[n][1]): ok = False; break
            if ok: pick[(r, c)] = (i, t); rec(idx + 1); del pick[(r, c)]
    rec(0); return sols
def make(R, C, seed):
    rnd = random.Random(seed); tries = 0
    while True:
        tries += 1
        src = (R // 2, C // 2); t = tree(R, C, rnd, src)
        if sum(1 for v in t.values() if len(v) == 4) > 1: continue
        s = solve(R, C, t, src)
        if len(s) == 1:
            start = {k: rot(v, rnd.randrange(4)) for k, v in t.items()}
            # make sure most tiles start wrong
            return {'r': R, 'c': C, 'src': list(src), 'sol': [[t[(r, c)] for c in range(C)] for r in range(R)], 'start': [[start[(r, c)] for c in range(C)] for r in range(R)], 'tries': tries}
SHAFTS = [make(4, 4, 131), make(5, 5, 132), make(6, 6, 133)]
for s in SHAFTS: print('shafts', s['r'], 'tries', s['tries'], file=sys.stderr)
src = open(__file__.replace('gen_manchester.py', 'gen_potosi.py')).read()
g = {'__file__': __file__.replace('gen_manchester.py', 'gen_potosi.py'), 'deque': __import__('collections').deque}
exec(src[src.index('def parse'):src.index('LEVELS = [')], g)
BALES_L = [
 ('The loading bay', ['########', '#  .   #', '# $$ . #', '#.  $  #', '#  @   #', '########']),
 ('The warehouse', ['#########', '#   #   #', '# $   $ #', '#  .#.  #', '## # # ##', '#   @   #', '#  .$   #', '#########']),
 ('The cotton exchange', ['  ######', '###  . #', '# $  # #', '# #$ $ #', '# . @ .#', '#  ##  #', '########']),
]
BALES = []
for title, rows in BALES_L:
    p = g['solve'](rows)
    print('bales', title, 'best', len(p) if p else None, file=sys.stderr)
    if p: BALES.append({'title': title, 'map': rows, 'best': len(p), 'sol': ''.join(p)})
json.dump({'shafts': SHAFTS, 'bales': BALES}, open('/tmp/l5d.json', 'w'))
