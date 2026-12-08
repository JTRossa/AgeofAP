# Ypres puzzles: (1) "Field Telephone Lines", the Numberlink engine (gen_saintdomingue.make, unique solutions);
# (2) "Spot the Guns", the Battleships engine (gen_manila.make): hidden enemy batteries, unique solutions.
import json, sys, random, itertools
src = open(__file__.replace('gen_ypres.py', 'gen_saintdomingue.py')).read()
g = {'__file__': __file__.replace('gen_ypres.py', 'gen_saintdomingue.py'), 'random': random, 'sys': sys, 'json': json}
exec(src[:src.index('PATHS = [')], g)
WIRES = [g['make'](5, 3, 4, 241), g['make'](6, 4, 6, 242), g['make'](7, 5, 7, 243)]
for p in WIRES: print('wires', p['n'], len(p['ends']) // 2, file=sys.stderr)
src2 = open(__file__.replace('gen_ypres.py', 'gen_manila.py')).read()
g2 = {'__file__': __file__.replace('gen_ypres.py', 'gen_manila.py'), 'random': random, 'sys': sys, 'json': json, 'itertools': itertools}
exec(src2[src2.index('def placements'):src2.index('FLEETS = [')], g2)
GUNS = [g2['make'](6, [3, 2, 2, 1, 1], 251), g2['make'](7, [3, 3, 2, 2, 1, 1], 252), g2['make'](8, [4, 3, 2, 2, 1, 1, 1], 253)]
for f in GUNS: print('guns', f['n'], len(f['shipHint']), len(f['waterHint']), file=sys.stderr)
json.dump({'wires': WIRES, 'guns': GUNS}, open('/tmp/l7a.json', 'w'))
