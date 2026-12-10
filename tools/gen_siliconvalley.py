# Silicon Valley 1995 puzzles: (1) "Fiber Optics", the Angkor mirror engine (gen_mirrors.gen checks every switch
# setting, keeping only boards with exactly one way to reach the receiver with every repeater lit);
# (2) "The Password", the Paris code-breaking engine (gen_paris.minimax_worst gives the most guesses an expert needs).
import json, sys, random, itertools
from collections import Counter
D = __file__.rsplit('/', 1)[0] + '/'
src = open(D + 'gen_mirrors.py').read(); g = {'random': random, 'json': json, 'itertools': itertools, 'sys': sys}
exec(src[:src.index('levels = [')], g)
FIBER = [g['gen'](6, 6, 7, 3, 0, 4, 951), g['gen'](7, 7, 9, 4, 1, 5, 952), g['gen'](7, 7, 11, 4, 2, 6, 953)]
for l in FIBER: print('fiber', l['w'], 'path', l['path'], 'par', l['par'], file=sys.stderr)
src2 = open(D + 'gen_paris.py').read(); g2 = {'random': random, 'json': json, 'sys': sys, 'Counter': Counter, 'itertools': itertools}
exec(src2[:src2.index('SET = [')], g2)
rnd = random.Random(1995); PASS = []
for P, S, rep in [(3, 5, False), (4, 6, False), (4, 6, True)]:
    w = g2['minimax_worst'](P, S, rep)
    secret = list(rnd.choice([c for c in g2['codes'](P, S, rep) if not rep or len(set(c)) < P]))
    print('pass', P, S, rep, w, secret, file=sys.stderr)
    PASS.append({'pegs': P, 'symbols': S, 'repeat': rep, 'best': w, 'secret': secret})
json.dump({'fiber': FIBER, 'pass': PASS}, open('/tmp/l9c.json', 'w'))
