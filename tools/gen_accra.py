# Accra 1957 puzzles: (1) "The Market Ledger", the Kakuro engine (gen_isfahan.make_kakuro, unique solutions):
# a Makola market queen's accounts; (2) "Midnight at the Polo Ground", the Light Up engine (gen_istanbul.make).
import json, sys, random
src = open(__file__.replace('gen_accra.py', 'gen_isfahan.py')).read()
g = {'__file__': __file__.replace('gen_accra.py', 'gen_isfahan.py')}
exec(src[:src.index('KAK = [')], g)
LEDGER = [g['make_kakuro'](5, 0.3, 561), g['make_kakuro'](6, 0.3, 562), g['make_kakuro'](7, 0.3, 571)]  # some seeds search for minutes; these finish fast
for k in LEDGER: print('ledger', k['n'], len(k['runs']), file=sys.stderr)
src2 = open(__file__.replace('gen_accra.py', 'gen_istanbul.py')).read()
g2 = {'__file__': __file__.replace('gen_accra.py', 'gen_istanbul.py'), 'random': random, 'sys': sys, 'json': json}
exec(src2[src2.index('def segs'):src2.index('LIGHT = [')], g2)
LAMPS = [g2['make'](7, 0.2, 551), g2['make'](8, 0.2, 552), g2['make'](9, 0.2, 553)]
for l in LAMPS: print('lamps', l['n'], len(l['nums']), file=sys.stderr)
json.dump({'ledger': LEDGER, 'lamps': LAMPS}, open('/tmp/l8c.json', 'w'))
