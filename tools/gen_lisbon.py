# Lisbon puzzles: (1) "The Volta do Mar": each sea square has a wind (by latitude band, like the real Atlantic).
# You may sail downwind 1-3 squares, 1 square along either part of the wind, or 1 square across it; never into it.
# Calm squares (the doldrums): 1 square any way. BFS finds the fewest moves. (2) Light Up levels for the Tagus lighthouses.
import json, sys, random
from collections import deque
sys.path.insert(0, __file__.rsplit('/', 1)[0])
def wind_of(ch):
    return {'s': (1, -1), 'c': None, 'n': (-1, -1), 'e': (0, 1), 'w': (1, 0)}[ch]
def moves(g, wf, r, c):
    H, W = len(g), len(g[0]); out = []
    ok = lambda rr, cc: 0 <= rr < H and 0 <= cc < W and g[rr][cc] not in '#'
    w = wind_of(wf[r][c])
    if w is None:
        for dr, dc in [(-1,0),(1,0),(0,-1),(0,1),(-1,-1),(-1,1),(1,-1),(1,1)]:
            if ok(r+dr, c+dc): out.append((r+dr, c+dc))
        return out
    dr, dc = w
    for k in (1, 2, 3):
        if not ok(r+dr*k, c+dc*k): break
        out.append((r+dr*k, c+dc*k))
    perps = [(dc, dr), (-dc, -dr)] if dr * dc == 0 else [(dr, -dc), (-dr, dc)]
    comps = [] if dr * dc == 0 else [(dr, 0), (0, dc)]
    for a, b in perps + comps:
        if ok(r+a, c+b) and (r+a, c+b) not in out: out.append((r+a, c+b))
    return out
def solve(lv):
    g, wf = lv['map'], lv['wind']; H, W = len(g), len(g[0])
    pos = {g[r][c]: (r, c) for r in range(H) for c in range(W) if g[r][c].isalpha()}
    s, t = pos['L'], pos['T']; prev = {s: None}; q = deque([s])
    while q:
        p = q.popleft()
        if p == t:
            path = []
            while p: path.append(p); p = prev[p]
            return path[::-1]
        for n in moves(g, wf, *p):
            if n not in prev: prev[n] = p; q.append(n)
    return None
# wind letters: s = toward south-west (north-east trades), c = calm, n = toward north-west (south-east trades), e = toward east (westerlies), w = toward south
VOLTA = [
 dict(title='Down to the Canaries', map=['.....#L#', '......##', '.....###', '......##', '......##', '.......#', '.......T'],
      wind=['ssssssss', 'ssssssss', 'ssssssss', 'ssssssss', 'ssssssss', 'cccccccc', 'cccccccc']),
 dict(title='Across the doldrums', map=['....#L##', '.....###', '......##', '##.....#', '##.....#', '##......', '........', '.....T..'],
      wind=['ssssssss', 'ssssssss', 'ssssssss', 'cccccccc', 'cccccccc', 'nnnnnnnn', 'nnnnnnnn', 'eeeeeeee']),
 dict(title='Round the Cape', map=['......#L##', '.......###', '.......###', '##......##', '##......##', '##.......#', '#........#', '.........#', '..........', '........T.'],
      wind=['ssssssssss', 'ssssssssss', 'ssssssssss', 'cccccccccc', 'cccccccccc', 'nnnnnnnnnn', 'nnnnnnnnnn', 'nnnnnnnnnn', 'eeeeeeeeee', 'eeeeeeeeee']),
]
out = []
for lv in VOLTA:
    p = solve(lv); assert p, lv['title']
    print('volta', lv['title'], 'best', len(p) - 1, p, file=sys.stderr)
    out.append({**lv, 'best': len(p) - 1})
src = open(__file__.replace('gen_lisbon.py', 'gen_istanbul.py')).read()
exec(src[:src.index('LIGHT = [')])
LIGHT = [make(7, 0.2, 61), make(8, 0.22, 62), make(9, 0.2, 63)]
for l in LIGHT: print('lightup', l['n'], len(l['nums']), file=sys.stderr)
json.dump({'volta': out, 'light': LIGHT}, open('/tmp/l4a.json', 'w'))
