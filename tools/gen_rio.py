# Rio 1992 puzzles: (1) "Canopy Survey", the Philadelphia Skyscrapers engine (gen_philadelphia.make removes clues
# while the solution stays unique): trees of every height in each row and column; (2) "The Tappers' Trail", the
# Caracas Numbrix engine (gen_caracas.make reveals clues until a solver finds exactly one route).
import json, sys, random, itertools
D = __file__.rsplit('/', 1)[0] + '/'
src = open(D + 'gen_philadelphia.py').read()
g = {'json': json, 'sys': sys, 'random': random, 'itertools': itertools, '__file__': D + 'gen_philadelphia.py'}
exec(src[src.index('def seen'):src.index('RODS = [')], g)
CANOPY = [g['make'](4, 921, 9), g['make'](5, 922, 9), g['make'](6, 923, 0)]
for r in CANOPY: print('canopy', r['n'], sum(1 for s in r['clues'] for v in r['clues'][s] if v), file=sys.stderr)
src2 = open(D + 'gen_caracas.py').read()
g2 = {'json': json, 'sys': sys, 'random': random, '__file__': D + 'gen_caracas.py'}
exec(src2[src2.index('def ham_path'):src2.index('DRIVE = [')], g2)
TRAIL = [g2['make'](5, 931, 4), g2['make'](6, 932, 5), g2['make'](7, 933, 7)]
for t in TRAIL: print('trail', t['n'], len(t['givens']), file=sys.stderr)
json.dump({'canopy': CANOPY, 'trail': TRAIL}, open('/tmp/l9e.json', 'w'))
