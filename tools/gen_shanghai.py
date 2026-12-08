# Shanghai puzzles: (1) "The Safe Zone", the Shikaku engine (gen_mexicocity.make, unique solutions): divide the
# refugee zone into shelters; (2) "Red Cross Supplies", the knapsack engine (gen_level2.knap).
import json, sys, random, itertools
src = open(__file__.replace('gen_shanghai.py', 'gen_mexicocity.py')).read()
g = {'__file__': __file__.replace('gen_shanghai.py', 'gen_mexicocity.py'), 'random': random, 'sys': sys, 'json': json}
exec(src[src.index('def rects_for'):src.index('CHIN = [')], g)
ZONE = [g['make'](6, 281, 8), g['make'](7, 282, 9), g['make'](8, 283, 10)]
for c in ZONE: print('zone', c['n'], len(c['clues']), file=sys.stderr)
src2 = open(__file__.replace('gen_shanghai.py', 'gen_level2.py')).read()
exec(src2[src2.index('def best'):src2.index("out['knap']")])
GOODS = [('Rice sacks', '🍚', 1.2), ('Blankets', '🧣', 1.8), ('Bandages', '🩹', 3.6), ('Medicine', '💊', 5), ('Cooking oil', '🫙', 1.6), ('Soap', '🧼', 1.4), ('Cholera vaccine', '💉', 4.4), ('Clean water', '💧', 2.2), ('Winter coats', '🧥', 2.4), ('Milk powder', '🍼', 3), ('Candles', '🕯️', 1.0), ('Lamp oil', '🛢️', 1.8)]
KN = [knap(6, 10, 291), knap(8, 14, 292), knap(10, 18, 293)]
for k in KN: print('aid', len(k['items']), k['best'], file=sys.stderr)
json.dump({'zone': ZONE, 'aid': KN}, open('/tmp/l7c.json', 'w'))
