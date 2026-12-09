# Havana 1962 puzzles: (1) "Spot the Missile Sites", the Battleships engine (gen_manila.make): hidden missile sites in
# U-2 photographs; (2) "Back Channels", the Numberlink engine (gen_saintdomingue.make, unique solutions).
import json, sys, random, itertools
src = open(__file__.replace('gen_havana.py', 'gen_saintdomingue.py')).read()
g = {'__file__': __file__.replace('gen_havana.py', 'gen_saintdomingue.py'), 'random': random, 'sys': sys, 'json': json}
exec(src[:src.index('PATHS = [')], g)
LINES = [g['make'](5, 3, 4, 581), g['make'](6, 4, 6, 582), g['make'](7, 5, 7, 583)]
for p in LINES: print('lines', p['n'], len(p['ends']) // 2, file=sys.stderr)
src2 = open(__file__.replace('gen_havana.py', 'gen_manila.py')).read()
g2 = {'__file__': __file__.replace('gen_havana.py', 'gen_manila.py'), 'random': random, 'sys': sys, 'json': json, 'itertools': itertools}
exec(src2[src2.index('def placements'):src2.index('FLEETS = [')], g2)
SITES = [g2['make'](6, [3, 2, 2, 1, 1], 591), g2['make'](7, [3, 3, 2, 2, 1, 1], 592), g2['make'](8, [4, 3, 2, 2, 1, 1, 1], 593)]
for f in SITES: print('sites', f['n'], len(f['shipHint']), len(f['waterHint']), file=sys.stderr)
json.dump({'lines': LINES, 'sites': SITES}, open('/tmp/l8d.json', 'w'))
