# Petrograd puzzles: (1) "The Bread Ledger", the Kakuro engine (gen_isfahan.make_kakuro, unique solutions);
# (2) "Seize the Bridges", the Hashi engine (gen_hashi.make): link the islands of Petrograd across the Neva.
import json, sys
src = open(__file__.replace('gen_petrograd.py', 'gen_isfahan.py')).read()
g = {'__file__': __file__.replace('gen_petrograd.py', 'gen_isfahan.py')}
exec(src[:src.index('KAK = [')], g)
BREAD = [g['make_kakuro'](5, 0.3, 261), g['make_kakuro'](6, 0.3, 262), g['make_kakuro'](7, 0.3, 263)]
for k in BREAD: print('bread', k['n'], len(k['runs']), file=sys.stderr)
src2 = open(__file__.replace('gen_petrograd.py', 'gen_hashi.py')).read()
g2 = {'__file__': __file__.replace('gen_petrograd.py', 'gen_hashi.py')}
exec(src2[:src2.index('levels = [')], g2)
BRIDGES = [g2['make'](6, 6, 7, 271), g2['make'](7, 7, 10, 272), g2['make'](8, 8, 13, 273)]
for r in BRIDGES: print('bridges', len(r['islands']), file=sys.stderr)
json.dump({'bread': BREAD, 'bridges': BRIDGES}, open('/tmp/l7b.json', 'w'))
