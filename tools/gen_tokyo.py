# Meiji Tokyo puzzles: (1) "Gas Lamps of Ginza", the Light Up engine (gen_istanbul.make, unique solutions);
# (2) "The Land Tax Ledger", the Kakuro engine (gen_isfahan.make_kakuro, unique solutions).
import json, sys
src = open(__file__.replace('gen_tokyo.py', 'gen_istanbul.py')).read()
g = {'__file__': __file__.replace('gen_tokyo.py', 'gen_istanbul.py')}
exec(src[:src.index('LIGHT = [')], g)
LAMPS = [g['make'](7, 0.2, 171), g['make'](8, 0.22, 172), g['make'](9, 0.2, 173)]
for l in LAMPS: print('lamps', l['n'], len(l['nums']), file=sys.stderr)
src2 = open(__file__.replace('gen_tokyo.py', 'gen_isfahan.py')).read()
g2 = {'__file__': __file__.replace('gen_tokyo.py', 'gen_isfahan.py')}
exec(src2[:src2.index('KAK = [')], g2)
TAX = [g2['make_kakuro'](5, 0.3, 181), g2['make_kakuro'](6, 0.3, 182), g2['make_kakuro'](7, 0.3, 183)]
for k in TAX: print('tax', k['n'], len(k['runs']), file=sys.stderr)
json.dump({'lamps': LAMPS, 'tax': TAX}, open('/tmp/l6b.json', 'w'))
