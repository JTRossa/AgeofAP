# Elmina puzzles: (1) "The Strip Loom", a new Lights Out engine. Tapping a square flips it and its four neighbors
# between two thread colors; turn the whole strip gold. Grids are chosen so the toggle matrix is invertible over GF(2),
# which means exactly one set of taps solves each puzzle, and its size is the fewest taps.
# (2) Akan goldweight balances, reusing the churn generator.
import json, sys, random
sys.path.insert(0, __file__.rsplit('/', 1)[0])
def matrix(R, C):
    M = []
    for r in range(R):
        for c in range(C):
            row = [0] * (R * C)
            for a, b in [(r, c), (r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)]:
                if 0 <= a < R and 0 <= b < C: row[a * C + b] = 1
            M.append(row)
    return M
def solve_gf2(M, v):
    n = len(M); A = [M[i][:] + [v[i]] for i in range(n)]; piv = []
    r = 0
    for c in range(n):
        p = next((i for i in range(r, n) if A[i][c]), None)
        if p is None: return None  # singular: not unique
        A[r], A[p] = A[p], A[r]
        for i in range(n):
            if i != r and A[i][c]: A[i] = [x ^ y for x, y in zip(A[i], A[r])]
        r += 1
    return [A[i][n] for i in range(n)]
def make(R, C, taps, seed):
    M = matrix(R, C)
    rnd = random.Random(seed)
    assert solve_gf2(M, [0] * (R * C)) is not None, (R, C)
    press = rnd.sample(range(R * C), taps)
    state = [0] * (R * C)
    for k in press:
        for i in range(R * C):
            if M[i][k]: state[i] ^= 1
    sol = solve_gf2(M, state)  # M is symmetric: pressing set x gives M x
    assert sorted(i for i, x in enumerate(sol) if x) == sorted(press)
    return {'r': R, 'c': C, 'start': state, 'sol': [i for i, x in enumerate(sol) if x], 'best': taps}
LOOM = [make(3, 3, 3, 51), make(4, 3, 5, 52), make(6, 4, 7, 53)]
for l in LOOM: print('loom', l['r'], l['c'], 'best', l['best'], file=sys.stderr)
import gen_churn as G
GOLD = [G.gen(*a) for a in [(2, 2, 4, 6, 61, 2, 0), (3, 2, 5, 8, 62, 2, 0), (3, 3, 5, 9, 63, 2, 1), (4, 3, 6, 9, 64, 3, 0)]]
json.dump({'loom': LOOM, 'gold': GOLD}, open('/tmp/l4e.json', 'w'))
