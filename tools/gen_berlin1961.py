# Berlin 1961 puzzles: (1) "Divided City", Takuzu grids from the Beijing generator (East and West sectors);
# (2) "Don't Look Like You're Leaving", the knapsack engine (gen_level2.knap).
import json, sys, random, itertools
src2 = open(__file__.replace('gen_berlin1961.py', 'gen_beijing.py')).read()
g2 = {'__file__': __file__.replace('gen_berlin1961.py', 'gen_beijing.py')}
exec(src2[:src2.index('YY = [')], g2)
CITY = [g2['make'](6, 501), g2['make'](8, 502), g2['make'](8, 503)]
src = open(__file__.replace('gen_berlin1961.py', 'gen_level2.py')).read()
exec(src[src.index('def best'):src.index("out['knap']")])
GOODS = [('School diploma', '📜', 3.0), ('Family photos', '🖼️', 2.4), ('Savings book', '📒', 4.0), ('Winter coat', '🧥', 2.0), ('Typewriter', '⌨️', 1.6), ('Wedding ring', '💍', 4.4), ('Toothbrush', '🪥', 1.2), ('Grandfather\'s watch', '⌚', 3.6), ('Sewing machine', '🧵', 1.4), ('Address book', '📕', 3.2), ('Child\'s teddy bear', '🧸', 2.6), ('Violin', '🎻', 1.8)]
KN = [knap(6, 10, 511), knap(8, 13, 512), knap(10, 16, 513)]
for k in KN: print('bag', len(k['items']), k['best'], file=sys.stderr)
json.dump({'city': CITY, 'bag': KN}, open('/tmp/l8a.json', 'w'))
