# Agra puzzles: (1) "The Emperor's Camp", Tents: every tree (a shade tree) gets exactly one tent beside it,
# tents never touch (not even diagonally), and the numbers count tents in each row and column. Unique solutions only.
# (2) "Akbar's House of Worship": sudoku grids (generator from gen_constantinople), one solution each.
import json, random, sys
def neigh4(r, c, N): return [(r + dr, c + dc) for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)) if 0 <= r + dr < N and 0 <= c + dc < N]
def neigh8(r, c, N): return [(r + dr, c + dc) for dr in (-1, 0, 1) for dc in (-1, 0, 1) if (dr or dc) and 0 <= r + dr < N and 0 <= c + dc < N]
def matching(trees, tents, N):
    tl = list(tents); match = {}
    def try_(t, seen):
        for p in neigh4(*t, N):
            if p in tents and p not in seen:
                seen.add(p)
                if p not in match or try_(match[p], seen): match[p] = t; return True
        return False
    return all(try_(t, set()) for t in trees) and len(tents) == len(trees)
def count(N, trees, rows, cols, limit=2):
    trees = set(trees)
    cand = sorted({p for t in trees for p in neigh4(*t, N) if p not in trees})
    found = [0]; tents = set(); rc = [0] * N; cc = [0] * N
    cand_by_row = {}
    for p in cand: cand_by_row.setdefault(p[0], []).append(p)
    rem_row = [len(cand_by_row.get(r, [])) for r in range(N)]
    rem_col = [sum(1 for p in cand if p[1] == c) for c in range(N)]
    def dfs(i):
        if found[0] >= limit: return
        if i == len(cand):
            if rc == rows and cc == cols and matching(trees, tents, N): found[0] += 1
            return
        p = cand[i]; r, c = p
        rem_row[r] -= 1; rem_col[c] -= 1
        # place
        if rc[r] < rows[r] and cc[c] < cols[c] and not any(q in tents for q in neigh8(r, c, N)):
            tents.add(p); rc[r] += 1; cc[c] += 1
            if rc[r] + rem_row[r] >= rows[r] and cc[c] + rem_col[c] >= cols[c]: dfs(i + 1)
            tents.discard(p); rc[r] -= 1; cc[c] -= 1
        if rc[r] + rem_row[r] >= rows[r] and cc[c] + rem_col[c] >= cols[c]: dfs(i + 1)
        rem_row[r] += 1; rem_col[c] += 1
    dfs(0); return found[0]
def make_tents(N, k, seed):
    rnd = random.Random(seed)
    for attempt in range(20000):
        tents = set(); trees = set(); cells = [(r, c) for r in range(N) for c in range(N)]; rnd.shuffle(cells)
        for p in cells:
            if len(tents) >= k: break
            if p in trees or p in tents or any(q in tents for q in neigh8(*p, N)): continue
            opts = [q for q in neigh4(*p, N) if q not in trees and q not in tents]
            if not opts: continue
            t = rnd.choice(opts)
            tents.add(p); trees.add(t)
        if len(tents) < k: continue
        rows = [sum(1 for p in tents if p[0] == r) for r in range(N)]; cols = [sum(1 for p in tents if p[1] == c) for c in range(N)]
        if count(N, trees, rows, cols) == 1:
            return {'n': N, 'trees': sorted([list(t) for t in trees]), 'rows': rows, 'cols': cols, 'sol': sorted([list(p) for p in tents])}
    raise SystemExit('none')
TENTS = [make_tents(6, 7, 1), make_tents(8, 12, 2), make_tents(10, 18, 3)]
for t in TENTS: print('tents', t['n'], len(t['trees']), file=sys.stderr)
src = open(__file__.replace('gen_agra.py', 'gen_constantinople.py')).read()
exec(src[src.index('def full_grid'):src.index('manors = [')])
HALLS = [puzzle(4, 2, 2, 7, 11), puzzle(6, 2, 3, 15, 12), puzzle(6, 2, 3, 12, 13)]
for m in HALLS: print('hall', m['n'], sum(ch != '0' for r in m['grid'] for ch in r), file=sys.stderr)
json.dump({'tents': TENTS, 'halls': HALLS}, open('/tmp/l3c.json', 'w'))
