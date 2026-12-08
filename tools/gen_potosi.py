# Potosí puzzles: (1) "Ore Carts" (new: Sokoban). Push every cart of ore onto a mill platform. Carts can only be
# pushed, never pulled. BFS over (worker, carts) finds the fewest steps. (2) Kakuro levels for the Royal Fifth ledger.
import json, sys
from collections import deque
src = open(__file__.replace('gen_potosi.py', 'gen_isfahan.py')).read()
_g = {'__file__': __file__.replace('gen_potosi.py', 'gen_isfahan.py')}; exec(src[:src.index('KAK = [')], _g); make_kakuro = _g['make_kakuro']
def parse(rows):
    W = max(map(len, rows)); rows = [r.ljust(W) for r in rows]
    walls, goals, boxes, p = set(), set(), set(), None
    for r, row in enumerate(rows):
        for c, ch in enumerate(row):
            if ch == '#': walls.add((r, c))
            if ch in '.*+': goals.add((r, c))
            if ch in '$*': boxes.add((r, c))
            if ch in '@+': p = (r, c)
    return rows, walls, goals, frozenset(boxes), p
def solve(rows):
    _, walls, goals, boxes, p = parse(rows)
    start = (p, boxes); prev = {start: None}; q = deque([start])
    while q:
        s = q.popleft(); pp, bx = s
        if bx <= goals and len(bx) == len(goals):
            path = []
            while prev[s]: s, d = prev[s]; path.append(d)
            return path[::-1]
        for d, (dr, dc) in {'U': (-1, 0), 'D': (1, 0), 'L': (0, -1), 'R': (0, 1)}.items():
            n = (pp[0] + dr, pp[1] + dc)
            if n in walls: continue
            nb = bx
            if n in bx:
                b2 = (n[0] + dr, n[1] + dc)
                if b2 in walls or b2 in bx: continue
                nb = (bx - {n}) | {b2}
            ns = (n, frozenset(nb))
            if ns not in prev: prev[ns] = (s, d); q.append(ns)
    return None
LEVELS = [
 ('The first gallery', ['#######', '#  .  #', '# $$$ #', '#.#@#.#', '#     #', '#######']),
 ('The deep shaft', ['########', '#  .   #', '# $##$ #', '#  @   #', '## ## ##', '#  $ . #', '#   .  #', '########']),
 ('The silver vein', ['#########', '#   #   #', '# $ . $ #', '## # # ##', '#  .@.  #', '# $###  #', '#       #', '#########']),
]
CARTS = []
for title, rows in LEVELS:
    p = solve(rows); assert p, title
    print('carts', title, 'best', len(p), ''.join(p), file=sys.stderr)
    CARTS.append({'title': title, 'map': rows, 'best': len(p), 'sol': ''.join(p)})
KAK = [make_kakuro(5, 0.3, 21), make_kakuro(6, 0.3, 22), make_kakuro(7, 0.3, 23)]
for k in KAK: print('kakuro', k['n'], len(k['runs']), file=sys.stderr)
json.dump({'carts': CARTS, 'kakuro': KAK}, open('/tmp/l4c.json', 'w'))
