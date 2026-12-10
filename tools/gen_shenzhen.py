# Shenzhen 1984 puzzles: (1) "Circuit Boards", the Manchester rotation engine (gen_manchester.make, one solution):
# turn every trace so the chip powers every component; (2) "The Container Yard", the Baghdad sliding-block engine
# (gen_library.solve finds the fewest moves; here BFS also records a shortest solution for tests and hints).
import json, sys, random, collections
D = __file__.rsplit('/', 1)[0] + '/'
src = open(D + 'gen_manchester.py').read()
g = {'random': random, 'sys': sys, 'json': json}
exec(src[:src.index('SHAFTS = [')], g)
BOARDS = [g['make'](4, 4, 841), g['make'](5, 5, 842), g['make'](6, 6, 843)]
for b in BOARDS: print('boards', b['r'], 'tries', b['tries'], file=sys.stderr)
src2 = open(D + 'gen_library.py').read()
g2 = {'random': random, 'json': json, 'collections': collections, 'sys': sys}
exec(src2[:src2.index('rng = random.Random')], g2)
N = 6
def solve_path(start):
    q = collections.deque([start]); par = {start: None}
    while q:
        s = q.popleft()
        if s[0][1] + s[0][2] == N:
            path = []
            while par[s]: p, i = par[s]; path.append([i, (s[i][1] - p[i][1]) if s[i][3] else (s[i][0] - p[i][0])]); s = p
            return path[::-1]
        for i, nb in g2['moves'](s):
            t = s[:i] + (nb,) + s[i + 1:]
            if t not in par: par[t] = (s, i); q.append(t)
rng = random.Random(1984)
YARD = []
for lo, hi, nb in [(4, 6, 7), (8, 10, 9), (12, 15, 11), (16, 24, 12)]:
    for _ in range(60000):
        lv = g2['rand_level'](nb, rng); p = solve_path(lv)
        if p is not None and lo <= len(p) <= hi: break
    YARD.append({'par': len(p), 'blocks': [list(b) for b in lv], 'sol': p})
    print('yard par', len(p), file=sys.stderr)
json.dump({'boards': BOARDS, 'yard': YARD}, open('/tmp/l9a.json', 'w'))
