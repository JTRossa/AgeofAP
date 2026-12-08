# Canton puzzles: (1) "Lin Zexu's Trenches", the Sokoban engine: push confiscated opium chests into the lime trenches
# at Humen (1839). Each level is solved by BFS to record the best step count. (2) "Tea for Silver": Takuzu grids from
# the Beijing generator, with tea and silver.
import json, sys
from collections import deque
src = open(__file__.replace('gen_canton.py', 'gen_potosi.py')).read()
g = {'__file__': __file__.replace('gen_canton.py', 'gen_potosi.py'), 'deque': deque}
exec(src[src.index('def parse'):src.index('LEVELS = [')], g)
L = [
 ('The beach at Humen', ['#######', '#.    #', '# $$  #', '#  @ .#', '#######']),
 ('The trench line', ['########', '#.  #  #', '#  $   #', '## $# .#', '#   @  #', '#  $ . #', '########']),
 ('Twenty thousand chests', ['#########', '#.  #   #', '# $   $ #', '## # # .#', '#  $@   #', '# . #$  #', '#   .   #', '#########']),
]
TR = []
for title, rows in L:
    p = g['solve'](rows)
    print('trench', title, 'best', len(p) if p else None, file=sys.stderr)
    if p: TR.append({'title': title, 'map': rows, 'best': len(p), 'sol': ''.join(p)})
src2 = open(__file__.replace('gen_canton.py', 'gen_beijing.py')).read()
g2 = {'__file__': __file__.replace('gen_canton.py', 'gen_beijing.py')}
exec(src2[:src2.index('YY = [')], g2)
TEA = [g2['make'](6, 161), g2['make'](8, 162), g2['make'](8, 163)]
for r in TEA: print('tea', r['n'], len(r['givens']), file=sys.stderr)
json.dump({'trench': TR, 'tea': TEA}, open('/tmp/l6a.json', 'w'))
