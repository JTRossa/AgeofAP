# Beijing puzzles: (1) "Yin and Yang" (Takuzu/Binairo): each row and column has equal yin and yang, never three
# alike in a line, and no two rows or two columns identical. Givens are removed while the solution stays unique.
# (2) Verbiest's armillary: geared rings (BFS from gen_cairo), fewest turns stored.
import json, random, sys, itertools
from collections import deque
def lines_ok(rows, N):
    for r in rows:
        if r.count(1) != N // 2: return False
        for i in range(N - 2):
            if r[i] == r[i + 1] == r[i + 2]: return False
    return True
def valid_rows(N):
    return [r for r in itertools.product((0, 1), repeat=N) if lines_ok([r], N)]
def count(N, givens, limit=2, rows_all=None):
    rows_all = rows_all or valid_rows(N)
    cand = [[r for r in rows_all if all(givens.get((i, j)) in (None, r[j]) for j in range(N))] for i in range(N)]
    found = [0]; sol = [None]; chosen = []
    def colok(final):
        for j in range(N):
            col = [chosen[i][j] for i in range(len(chosen))]
            if col.count(1) > N // 2 or col.count(0) > N // 2: return False
            for i in range(len(col) - 2):
                if col[i] == col[i + 1] == col[i + 2]: return False
        if final:
            cols = [tuple(chosen[i][j] for i in range(N)) for j in range(N)]
            if len(set(cols)) < N: return False
        return True
    def dfs(i):
        if found[0] >= limit: return
        if i == N: found[0] += 1; sol[0] = [list(r) for r in chosen]; return
        for r in cand[i]:
            if r in chosen: continue
            chosen.append(r)
            if colok(i == N - 1): dfs(i + 1)
            chosen.pop()
    dfs(0); return found[0], sol[0]
def make(N, seed):
    rnd = random.Random(seed); rows_all = valid_rows(N)
    while True:
        rnd.shuffle(rows_all)
        n, sol = count(N, {}, 1, rows_all)
        if sol: break
    # randomize: pick a random full solution by shuffling candidate order
    givens = {(i, j): sol[i][j] for i in range(N) for j in range(N)}
    keys = list(givens); rnd.shuffle(keys)
    for k in keys:
        v = givens.pop(k)
        if count(N, givens, 2, rows_all)[0] != 1: givens[k] = v
    return {'n': N, 'givens': [[i, j, v] for (i, j), v in sorted(givens.items())], 'sol': sol}
YY = [make(6, 1), make(8, 2), make(10, 3)]
for y in YY: print('yinyang', y['n'], 'givens', len(y['givens']), file=sys.stderr)
src = open(__file__.replace('gen_beijing.py', 'gen_cairo.py')).read()
exec(src[src.index('def bfs'):src.index('RINGS = []')])
rnd = random.Random(31); RINGS = []
for k, N, G, (lo, hi) in [(3, 8, [[1, 0, 1], [1, 1, 0], [0, 1, 1]], (5, 7)), (4, 8, [[1, 1, 0, 1], [0, 1, 1, 0], [1, 0, 1, 0], [0, 0, 1, 1]], (7, 9)), (4, 12, [[1, 0, -1, 0], [1, 1, 0, 0], [0, 1, 1, 1], [0, 0, -1, 1]], (10, 12))]:
    for _ in range(5000):
        st = [rnd.randrange(N) for _ in range(k)]; b = bfs(st, G, N)
        if b is not None and lo <= b <= hi: break
    print('rings', k, N, b, file=sys.stderr); RINGS.append({'n': N, 'start': st, 'gear': G, 'best': b})
json.dump({'yy': YY, 'rings': RINGS}, open('/tmp/l3d.json', 'w'))
