# "Roads and Bridges" (Hashiwokakero) generator with a uniqueness-checking solver.
# Islands = Inca way stations (tambos) with a number = how many roads/bridges meet there.
import random, json, sys, itertools
def generate(W, H, n, seed):
    rnd = random.Random(seed)
    while True:
        isl = {(rnd.randrange(W), rnd.randrange(H))}; br = {}
        occ = set(isl)  # cells used by islands or bridges
        tries = 0
        while len(isl) < n and tries < 4000:
            tries += 1
            x, y = rnd.choice(sorted(isl)); dx, dy = rnd.choice([(1,0),(-1,0),(0,1),(0,-1)])
            d = rnd.randint(2, max(2, min(W, H) // 2))
            nx, ny = x + dx * d, y + dy * d
            if not (0 <= nx < W and 0 <= ny < H) or (nx, ny) in occ: continue
            path = [(x + dx * k, y + dy * k) for k in range(1, d)]
            if any(p in occ for p in path): continue
            # keep islands from touching side by side
            if any((nx + a, ny + b) in isl for a, b in [(1,0),(-1,0),(0,1),(0,-1)]): continue
            isl.add((nx, ny)); occ.add((nx, ny)); occ.update(path)
            key = tuple(sorted([(x, y), (nx, ny)])); br[key] = rnd.choice([1, 1, 2])
        if len(isl) < n: continue
        deg = {i: 0 for i in isl}
        for (a, b), v in br.items(): deg[a] += v; deg[b] += v
        yield sorted(isl), deg, br
def neighbors(isl):
    S = set(isl); pairs = []
    for (x, y) in isl:
        for dx, dy in [(1,0),(0,1)]:
            k = 1
            while True:
                p = (x + dx * k, y + dy * k)
                if p[0] > 40 or p[1] > 40: break
                if p in S: pairs.append(((x, y), p)); break
                k += 1
    return pairs
def cells(a, b):
    (x1, y1), (x2, y2) = a, b
    if x1 == x2: return [(x1, y) for y in range(min(y1, y2) + 1, max(y1, y2))]
    return [(x, y1) for x in range(min(x1, x2) + 1, max(x1, x2))]
def solve(isl, deg, limit=2):
    pairs = neighbors(isl); P = len(pairs)
    cellsof = [set(cells(a, b)) for a, b in pairs]
    horiz = [a[1] == b[1] for a, b in pairs]
    cross = [[j for j in range(P) if j != i and horiz[i] != horiz[j] and cellsof[i] & cellsof[j]] for i in range(P)]
    inc = {i: [k for k, (a, b) in enumerate(pairs) if i in (a, b)] for i in isl}
    val = [None] * P; sols = []
    def ok_island(i):
        s = sum(val[k] or 0 for k in inc[i]); free = sum(2 for k in inc[i] if val[k] is None)
        return s <= deg[i] <= s + free
    def connected():
        adj = {i: [] for i in isl}
        for k, (a, b) in enumerate(pairs):
            if val[k]: adj[a].append(b); adj[b].append(a)
        seen = {isl[0]}; st = [isl[0]]
        while st:
            u = st.pop()
            for v in adj[u]:
                if v not in seen: seen.add(v); st.append(v)
        return len(seen) == len(isl)
    order = sorted(range(P), key=lambda k: min(deg[pairs[k][0]], deg[pairs[k][1]]))
    def rec(idx):
        if len(sols) >= limit: return
        if idx == P:
            if all(sum(val[k] for k in inc[i]) == deg[i] for i in isl) and connected(): sols.append(list(val))
            return
        k = order[idx]
        for v in (0, 1, 2):
            if v and any(val[j] for j in cross[k]): continue
            val[k] = v
            a, b = pairs[k]
            if ok_island(a) and ok_island(b): rec(idx + 1)
            val[k] = None
    rec(0)
    return pairs, sols
def make(W, H, n, seed):
    for isl, deg, br in generate(W, H, n, seed):
        pairs, sols = solve(isl, deg)
        if len(sols) == 1:
            sol = [[list(a), list(b), v] for (a, b), v in zip(pairs, sols[0]) if v]
            return {'w': W, 'h': H, 'islands': [[x, y, deg[(x, y)]] for x, y in isl], 'sol': sol}
levels = [make(6, 6, 6, 1), make(7, 7, 10, 2), make(9, 9, 14, 3)]
for l in levels: print(l['w'], len(l['islands']), file=sys.stderr)
print(json.dumps(levels))
