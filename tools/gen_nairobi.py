# Nairobi 1985 puzzles: (1) "Green the Hillside", the Elmina Lights Out engine (gen_elmina.make: the toggle matrix is
# invertible, so exactly one set of taps works and its size is the fewest taps); (2) "The Forum Timetable", the
# Manor Fields sudoku engine (gen_constantinople.puzzle keeps removing givens only while the solution stays unique).
import json, sys, random
D = __file__.rsplit('/', 1)[0] + '/'
src = open(D + 'gen_elmina.py').read(); g = {'random': random, 'sys': sys, 'json': json}
exec(src[src.index('def matrix'):src.index('LOOM = [')], g)
HILL = [g['make'](3, 4, 4, 851), g['make'](4, 5, 6, 852), g['make'](6, 6, 9, 853)]
for h in HILL: print('hill', h['r'], h['c'], 'best', h['best'], file=sys.stderr)
src2 = open(D + 'gen_constantinople.py').read(); g2 = {'random': random, 'sys': sys, 'json': json}
exec(src2[src2.index('def full_grid'):src2.index('manors = [')], g2)
FORUM = [g2['puzzle'](4, 2, 2, 7, 861), g2['puzzle'](6, 2, 3, 15, 862), g2['puzzle'](6, 2, 3, 12, 863)]
for m in FORUM: print('forum', m['n'], sum(ch != '0' for r in m['grid'] for ch in r), file=sys.stderr)
json.dump({'hill': HILL, 'forum': FORUM}, open('/tmp/l9b.json', 'w'))
