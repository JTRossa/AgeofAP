# "Churning the Ocean of Milk" balance puzzles: gods (left) and demons (right) on the serpent,
# Mount Mandara is the pivot. Pull = strength x distance. Place every figure so both sides match.
import itertools, random, json, sys
def placements(strs, slots):
    out = set()
    for pos in itertools.permutations(slots, len(strs)):
        out.add(tuple(sorted(zip(pos, strs))))
    return out
def torque(p): return sum(a * b for a, b in p)
def analyse(L, R, slots, fixL=(), fixR=()):
    freeL = [s for s in slots if s not in [f[0] for f in fixL]]
    freeR = [s for s in slots if s not in [f[0] for f in fixR]]
    pl = placements(L, freeL); pr = placements(R, freeR)
    tl = {}; [tl.setdefault(torque(p) + torque(fixL), []).append(p) for p in pl]
    tr = {}; [tr.setdefault(torque(p) + torque(fixR), []).append(p) for p in pr]
    sols = [(a, b) for t in tl if t in tr for a in tl[t] for b in tr[t]]
    return sols, len(pl) * len(pr)
def gen(nl, nr, nslots, maxs, seed, maxsol, fixed=0):
    rnd = random.Random(seed); slots = list(range(1, nslots + 1))
    best = None
    for _ in range(20000):
        L = sorted(rnd.randint(1, maxs) for _ in range(nl)); R = sorted(rnd.randint(1, maxs) for _ in range(nr))
        fixL = (); fixR = ()
        if fixed:
            fixL = ((rnd.choice(slots), rnd.randint(1, maxs)),); fixR = ((rnd.choice(slots), rnd.randint(1, maxs)),)
        sols, total = analyse(L, R, slots, fixL, fixR)
        def extreme(side, strs, fx):
            free = [x for x in slots if x not in [f[0] for f in fx]]
            lo = sum(a * b for a, b in zip(free, sorted(strs, reverse=True))); hi = sum(a * b for a, b in zip(free[::-1], sorted(strs, reverse=True)))
            t = torque(side); return t == lo or t == hi
        if sols and nslots > 4 and any(extreme(a, L, fixL) or extreme(b, R, fixR) for a, b in sols): continue
        if 1 <= len(sols) <= maxsol:
            if best is None or len(sols) < best[0]: best = (len(sols), L, R, fixL, fixR, sols[0], total)
            if len(sols) == 1: break
    n, L, R, fixL, fixR, s, total = best
    return {'slots': nslots, 'L': L, 'R': R, 'fixL': [list(f) for f in fixL], 'fixR': [list(f) for f in fixR], 'nsol': n, 'total': total,
            'solL': [list(x) for x in s[0]], 'solR': [list(x) for x in s[1]]}
levels = [gen(2, 2, 4, 4, 1, 2), gen(3, 2, 5, 5, 2, 2), gen(3, 3, 5, 6, 3, 2, fixed=1), gen(4, 3, 6, 7, 4, 3)]
for l in levels: print(l, file=sys.stderr)
print(json.dumps(levels))
