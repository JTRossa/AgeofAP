# Calicut puzzles: (1) "Ride the Monsoon" sailing maps, solved by BFS over (cell, month, next target);
# (2) pepper steelyard balance levels, reusing the churn generator.
import json, sys, itertools
from collections import deque
sys.path.insert(0, __file__.rsplit('/', 1)[0])
MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
def wind(m):  # direction the wind blows TOWARD (dr, dc)
    if m in (10, 11, 0, 1, 2): return (1, -1)   # NE monsoon, blows toward the south-west
    if m in (5, 6, 7, 8): return (-1, 1)        # SW monsoon, blows toward the north-east
    return None                                  # light, changeable winds
def moves(grid, r, c, m):
    H, W = len(grid), len(grid[0]); out = []
    ok = lambda rr, cc: 0 <= rr < H and 0 <= cc < W and grid[rr][cc] not in '#*'
    w = wind(m)
    if w is None:
        for dr, dc in [(-1,0),(1,0),(0,-1),(0,1),(-1,-1),(-1,1),(1,-1),(1,1)]:
            if ok(r+dr, c+dc): out.append((r+dr, c+dc))
        return out
    dr, dc = w
    for k in (1, 2, 3, 4):
        if not ok(r+dr*k, c+dc*k): break
        out.append((r+dr*k, c+dc*k))
    for a, b in [(dr, 0), (0, dc), (dr, -dc), (-dr, dc)]:
        if ok(r+a, c+b): out.append((r+a, c+b))
    return out
def solve(lv):
    g = lv['map']; H, W = len(g), len(g[0])
    pos = {g[r][c]: (r, c) for r in range(H) for c in range(W) if g[r][c].isalpha()}
    s = pos[lv['start']]; route = [pos[t] for t in lv['route']]
    start = (s, lv['month'], 0); prev = {start: None}; q = deque([start])
    while q:
        st = q.popleft(); (r, c), m, k = st
        if k == len(route):
            path = []
            while st: path.append(st); st = prev[st]
            return path[::-1]
        nm = (m + 1) % 12
        nxt = [(r, c)] if g[r][c].isalpha() else []   # you can only wait in a port
        nxt += moves(g, r, c, m)
        for p in nxt:
            kk = k + 1 if p == route[k] else k
            ns = (p, nm, kk)
            if ns not in prev: prev[ns] = st; q.append(ns)
    return None
LEVELS = [
 dict(title='Aden to Calicut', month=5, start='A', route=['C'], ports={'A':'Aden','C':'Calicut','M':'Muscat'},
  map=['####M.....',
       '###.....C#',
       '##....*.##',
       '#.........',
       '#..*......',
       '#.....*...',
       'A.........',
       '#.........']),
 dict(title='Calicut to Malindi', month=7, start='C', route=['K'], ports={'C':'Calicut','K':'Malindi','S':'Socotra'},
  map=['###......C',
       '#S.......#',
       '#.....*...',
       '#...*.....',
       '#.........',
       '#.......*.',
       '#.........',
       'K.........']),
 dict(title='A year at sea', month=3, start='H', route=['C', 'K'], ports={'H':'Hormuz','C':'Calicut','K':'Malindi'},
  map=['#H........',
       '##..*.....',
       '#.........',
       '#.....*..C',
       '#..*....##',
       '#.........',
       '#....*....',
       'K.........']),]

out = []
for lv in LEVELS:
    p = solve(lv); assert p, lv['title']
    best = len(p) - 1
    print(lv['title'], 'best months', best, ' '.join(f"{MONTHS[m]}:{rc}" for rc, m, k in p))
    out.append({**lv, 'best': best})
import gen_churn as G
sy = [G.gen(*a) for a in [(2, 2, 4, 6, 11, 2, 0), (3, 2, 5, 8, 12, 2, 0), (3, 3, 5, 9, 13, 2, 1), (4, 3, 6, 9, 14, 3, 0)]]
json.dump({'monsoon': out, 'steel': sy}, open('/tmp/l2c.json', 'w'))
