# Hanoi 1945 puzzles: (1) "The Rice Jar", the Sokoban engine (BFS-solved with gen_potosi.solve): push sacks of rice
# donated in the famine-relief campaign into the storehouse; (2) "Evening Classes", the Shikaku engine
# (gen_mexicocity.make, unique solutions): divide the hall into classes for the literacy campaign.
import json, sys, random
from collections import deque
src = open(__file__.replace('gen_hanoi.py', 'gen_potosi.py')).read()
g = {'__file__': __file__.replace('gen_hanoi.py', 'gen_potosi.py'), 'deque': deque}
exec(src[src.index('def parse'):src.index('LEVELS = [')], g)
L = [
 ('The first sacks', ['#######', '#  .  #', '# $$  #', '#. @  #', '#######']),
 ('The ward storehouse', ['########', '#.     #', '# $ #$ #', '#  @ . #', '## $  .#', '########']),
 ('A city that skipped a meal', ['#########', '#.   #  #', '# $ $  .#', '##  #$  #', '#.  @  ##', '# $  #. #', '#      ##', '#########']),
]
RICE = []
for title, rows in L:
    p = g['solve'](rows)
    print('rice', title, 'best', len(p) if p else None, file=sys.stderr)
    if p: RICE.append({'title': title, 'map': rows, 'best': len(p), 'sol': ''.join(p)})
src2 = open(__file__.replace('gen_hanoi.py', 'gen_mexicocity.py')).read()
g2 = {'__file__': __file__.replace('gen_hanoi.py', 'gen_mexicocity.py'), 'random': random, 'sys': sys, 'json': json}
exec(src2[src2.index('def rects_for'):src2.index('CHIN = [')], g2)
CLASSES = [g2['make'](6, 601, 8), g2['make'](7, 602, 9), g2['make'](8, 603, 10)]
for c in CLASSES: print('classes', c['n'], len(c['clues']), file=sys.stderr)
json.dump({'rice': RICE, 'classes': CLASSES}, open('/tmp/l8e.json', 'w'))
