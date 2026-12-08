# Kimberley puzzles: (1) "Claims and Windlasses", the Tents engine (gen_agra.make_tents, unique solutions):
# every diggers' claim needs its windlass beside it; (2) "Rails to the Coast", the Hashi engine (gen_hashi.make).
import json, sys
src = open(__file__.replace('gen_kimberley.py', 'gen_agra.py')).read()
g = {'__file__': __file__.replace('gen_kimberley.py', 'gen_agra.py')}
exec(src[:src.index('TENTS = [')], g)
CLAIMS = [g['make_tents'](6, 7, 211), g['make_tents'](8, 11, 212), g['make_tents'](10, 17, 213)]
for t in CLAIMS: print('claims', t['n'], len(t['trees']), file=sys.stderr)
src2 = open(__file__.replace('gen_kimberley.py', 'gen_hashi.py')).read()
g2 = {'__file__': __file__.replace('gen_kimberley.py', 'gen_hashi.py')}
exec(src2[:src2.index('levels = [')], g2)
RAILS = [g2['make'](6, 6, 7, 221), g2['make'](7, 7, 10, 222), g2['make'](8, 8, 13, 223)]
for r in RAILS: print('rails', len(r['islands']), file=sys.stderr)
json.dump({'claims': CLAIMS, 'rails': RAILS}, open('/tmp/l6d.json', 'w'))
