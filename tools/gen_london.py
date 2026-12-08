# London puzzles: (1) "Searchlights", the Light Up engine (gen_istanbul.make, unique solutions): light every
# street of the sky without two searchlights crossing; (2) "Anderson Shelters", the Tents engine
# (gen_agra.make_tents, unique solutions): every house gets one garden shelter beside it.
import json, sys, random
src = open(__file__.replace('gen_london.py', 'gen_istanbul.py')).read()
g = {'__file__': __file__.replace('gen_london.py', 'gen_istanbul.py'), 'random': random, 'sys': sys, 'json': json}
exec(src[src.index('def segs'):src.index('LIGHT = [')], g)
LIGHTS = [g['make'](7, 0.2, 401), g['make'](8, 0.2, 402), g['make'](9, 0.2, 403)]
for l in LIGHTS: print('lights', l['n'], len(l['nums']), len(l['sol']), file=sys.stderr)
src2 = open(__file__.replace('gen_london.py', 'gen_agra.py')).read()
g2 = {'__file__': __file__.replace('gen_london.py', 'gen_agra.py')}
exec(src2[:src2.index('TENTS = [')], g2)
SHELTERS = [g2['make_tents'](6, 7, 411), g2['make_tents'](8, 11, 412), g2['make_tents'](9, 14, 413)]
for t in SHELTERS: print('shelters', t['n'], len(t['trees']), file=sys.stderr)
json.dump({'lights': LIGHTS, 'shelters': SHELTERS}, open('/tmp/l7d.json', 'w'))
