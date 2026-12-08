# Philadelphia puzzles: (1) "Franklin's Lightning Rods", a new Skyscrapers engine. Each row and column holds rods
# of heights 1..N once each; a clue says how many rods you can see from that side (taller rods hide shorter ones).
# Clues are removed one by one while the solution stays unique. (2) Committees of Correspondence: Hashi levels.
import json, sys, random, itertools
src = open(__file__.replace('gen_philadelphia.py', 'gen_hashi.py')).read()
exec(src[:src.index('levels = [')]); make_h = make
def seen(line):
    m = 0; c = 0
    for v in line:
        if v > m: m = v; c += 1
    return c
def clues_of(g):
    N = len(g); cols = [[g[r][c] for r in range(N)] for c in range(N)]
    return {'top': [seen(col) for col in cols], 'bottom': [seen(col[::-1]) for col in cols],
            'left': [seen(row) for row in g], 'right': [seen(row[::-1]) for row in g]}
def sky_solve(N, cl, limit=2):
    perms = list(itertools.permutations(range(1, N + 1)))
    rowp = []
    for r in range(N):
        rowp.append([p for p in perms if (cl['left'][r] == 0 or seen(p) == cl['left'][r]) and (cl['right'][r] == 0 or seen(p[::-1]) == cl['right'][r])])
    sols = []; g = []
    def ok_cols(final):
        for c in range(N):
            col = [row[c] for row in g]
            if len(set(col)) != len(col): return False
            if final:
                if cl['top'][c] and seen(col) != cl['top'][c]: return False
                if cl['bottom'][c] and seen(col[::-1]) != cl['bottom'][c]: return False
            else:
                # partial top visibility cannot exceed clue
                if cl['top'][c] and seen(col) > cl['top'][c]: return False
        return True
    def rec(r):
        if len(sols) >= limit: return
        if r == N: sols.append([list(x) for x in g]); return
        for p in rowp[r]:
            g.append(p)
            if ok_cols(r == N - 1): rec(r + 1)
            g.pop()
    rec(0); return sols
def rand_latin(N, rnd):
    g = [[0] * N for _ in range(N)]
    def rec(k):
        if k == N * N: return True
        r, c = divmod(k, N)
        vals = list(range(1, N + 1)); rnd.shuffle(vals)
        for v in vals:
            if v in g[r][:c] or any(g[i][c] == v for i in range(r)): continue
            g[r][c] = v
            if rec(k + 1): return True
        g[r][c] = 0
        return False
    rec(0); return g
def make(N, seed, keep_min):
    rnd = random.Random(seed)
    while True:
        g = rand_latin(N, rnd); cl = clues_of(g)
        if len(sky_solve(N, cl)) == 1: break
    keys = [(s, i) for s in cl for i in range(N)]; rnd.shuffle(keys)
    for s, i in keys:
        if sum(1 for ss in cl for v in cl[ss] if v) <= keep_min: break
        v = cl[s][i]; cl[s][i] = 0
        if len(sky_solve(N, cl)) != 1: cl[s][i] = v
    return {'n': N, 'clues': cl, 'sol': g}
RODS = [make(4, 71, 10), make(5, 72, 10), make(6, 73, 0)]
for r in RODS: print('rods', r['n'], sum(1 for s in r['clues'] for v in r['clues'][s] if v), file=sys.stderr)
POST = [make_h(6, 6, 7, 81), make_h(7, 7, 10, 82), make_h(8, 8, 13, 83)]
for l in POST: print('post', l['w'], len(l['islands']), file=sys.stderr)
json.dump({'rods': RODS, 'post': POST}, open('/tmp/l5a.json', 'w'))
