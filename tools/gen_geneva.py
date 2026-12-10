# Geneva 1980 puzzles: (1) "Ring Vaccination", the Venice firefighter engine (gen_venice.solve searches every plan
# and stores the most households that can be protected); (2) "Duplicate Reports", the Moscow Hitori engine
# (gen_moscow.make keeps only grids with exactly one solution).
import json, sys, random, itertools
from functools import lru_cache
D = __file__.rsplit('/', 1)[0] + '/'
src = open(D + 'gen_venice.py').read(); g = {'lru_cache': lru_cache, 'json': json, 'random': random, 'sys': sys}
exec(src[src.index('def solve'):src.index('LEVELS = [')], g)
L = [
 dict(title='A single case', per=1, map=['......', '......', '...X..', '......', '..~~~~', '......']),
 dict(title='The river village', per=1, map=['.......', '.......', '..~~~..', '.X~....', '..~....', '..~..~.', '.......']),
 dict(title='Two cases, one district', per=2, map=['.......', '.X.....', '....~~.', '~~..~..', '.......', '.....X.', '..~....']),
]
RING = []
for lv in L:
    v, plan, n = g['solve'](lv['map'], lv['per'])
    print(lv['title'], 'cells', n, 'best', v, 'days', len(plan), file=sys.stderr)
    RING.append({**lv, 'best': v, 'plan': plan})
src2 = open(D + 'gen_moscow.py').read(); g2 = {'random': random, 'json': json, 'sys': sys}
exec(src2[:src2.index('HIT = [')], g2)
REPORTS = [g2['make'](5, 0.24, 801), g2['make'](6, 0.25, 802), g2['make'](7, 0.25, 803)]
for h in REPORTS: print('reports', h['n'], len(h['sol']), file=sys.stderr)
json.dump({'ring': RING, 'reports': REPORTS}, open('/tmp/l9d.json', 'w'))
