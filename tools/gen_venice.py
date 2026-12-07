# Venice "Contain the Pestilence": firefighter puzzles. Each day you quarantine one household next to the sick;
# then the sickness spreads to every unprotected neighbor. Exhaustive search (memoized) finds the most households
# that can be saved when guards are placed next to the infection. Also generates the Venice bridges (hashi) levels.
import json, random, sys
from functools import lru_cache
def solve(grid, per_day=1):
    H, W = len(grid), len(grid[0])
    cells = [(r, c) for r in range(H) for c in range(W) if grid[r][c] != '~']
    idx = {p: i for i, p in enumerate(cells)}
    nb = [[idx[(r + dr, c + dc)] for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)) if (r + dr, c + dc) in idx] for r, c in cells]
    inf0 = sum(1 << idx[(r, c)] for r, c in cells if grid[r][c] == 'X')
    full = (1 << len(cells)) - 1
    import itertools
    @lru_cache(maxsize=None)
    def best(inf, grd):
        front = set()
        for i in range(len(cells)):
            if inf >> i & 1:
                for j in nb[i]:
                    if not (inf >> j & 1) and not (grd >> j & 1): front.add(j)
        if not front: return len(cells) - bin(inf).count('1'), ()
        res = (-1, ())
        for combo in itertools.combinations(sorted(front), min(per_day, len(front))):
            g2 = grd
            for j in combo: g2 |= 1 << j
            spread = inf
            for i in range(len(cells)):
                if inf >> i & 1:
                    for j in nb[i]:
                        if not (g2 >> j & 1): spread |= 1 << j
            v, plan = best(spread, g2)
            if v > res[0]: res = (v, (combo,) + plan)
        return res
    v, plan = best(inf0, 0)
    return v, [[list(cells[j]) for j in combo] for combo in plan], len(cells)
LEVELS = [
 dict(title='The first case', per=1, map=['......',
                                          '......',
                                          '..X...',
                                          '......',
                                          '~~....',
                                          '~~....']),
 dict(title='Across the canal', per=1, map=['.......',
                                            '...~...',
                                            '.X.~...',
                                            '...~...',
                                            '.......',
                                            '~~.~~..',
                                            '.......']),
 dict(title='Two ships, one city', per=2, map=['.......',
                                               '.X..~..',
                                               '....~..',
                                               '~.~~~.~',
                                               '.......',
                                               '..~..X.',
                                               '.......']),
]
out = []
for lv in LEVELS:
    v, plan, n = solve(lv['map'], lv['per'])
    print(lv['title'], 'cells', n, 'best saved', v, 'days', len(plan))
    out.append({**lv, 'best': v, 'plan': plan})
json.dump({'plague': out, 'bridges': json.load(open('/tmp/venhashi.json'))}, open('/tmp/l2e.json', 'w'))
