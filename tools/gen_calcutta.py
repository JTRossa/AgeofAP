# Calcutta puzzles: (1) "Indigo Plots", the Shikaku engine (gen_mexicocity.make, unique solutions);
# (2) "The Hooghly Cargo", the knapsack engine with Indian raw materials bound for Britain.
import json, sys, random, itertools
src = open(__file__.replace('gen_calcutta.py', 'gen_mexicocity.py')).read()
g = {'__file__': __file__.replace('gen_calcutta.py', 'gen_mexicocity.py'), 'random': random, 'sys': sys, 'json': json}
exec(src[src.index('def rects_for'):src.index('CHIN = [')], g)
PLOTS = [g['make'](6, 191, 8), g['make'](7, 192, 9), g['make'](8, 193, 10)]
for c in PLOTS: print('plots', c['n'], len(c['clues']), file=sys.stderr)
src2 = open(__file__.replace('gen_calcutta.py', 'gen_level2.py')).read()
exec(src2[src2.index('def best'):src2.index("out['knap']")])
GOODS = [('Raw cotton', '🌱', 1.6), ('Indigo cakes', '🟦', 5), ('Jute bales', '🧺', 1.2), ('Tea chests', '🍵', 3.6), ('Saltpetre', '🧂', 2.6), ('Raw silk', '🧵', 4.4), ('Shellac', '🟫', 2.4), ('Sugar', '🍬', 1.4), ('Rice', '🌾', 1.0), ('Hides', '🐂', 2.2), ('Linseed', '🌰', 1.8), ('Pepper', '🌶️', 3)]
KN = [knap(6, 10, 201), knap(8, 14, 202), knap(10, 18, 203)]
for k in KN: print('knap', len(k['items']), k['best'], file=sys.stderr)
json.dump({'plots': PLOTS, 'cargo': KN}, open('/tmp/l6c.json', 'w'))
