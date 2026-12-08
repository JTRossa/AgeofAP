# Paris puzzles: (1) "The Queen's Cipher", a new code-breaking engine (Mastermind). A secret row of symbols; each guess
# is answered with how many symbols are right and in the right place, and how many are right but misplaced.
# For each setting we compute, with Knuth's minimax strategy, the most guesses an expert ever needs; that number sets
# the stars. (2) "Liberty Trees": the Tents engine.
import json, sys, random, itertools
from collections import Counter
def score(a, b):
    exact = sum(x == y for x, y in zip(a, b)); common = sum((Counter(a) & Counter(b)).values())
    return exact, common - exact
def codes(P, S, rep):
    return list(itertools.product(range(S), repeat=P)) if rep else list(itertools.permutations(range(S), P))
def minimax_worst(P, S, rep):
    allc = codes(P, S, rep)
    def worst(cands, depth):
        if len(cands) == 1: return depth
        best = None
        for g in allc:
            parts = Counter(score(g, c) for c in cands)
            m = max(parts.values())
            key = (m, g not in cands)
            if best is None or key < best[0]: best = (key, g)
        g = best[1]; groups = {}
        for c in cands: groups.setdefault(score(g, c), []).append(c)
        res = depth
        for sc, grp in groups.items():
            if sc == (P, 0): continue
            res = max(res, worst(grp, depth + 1))
        return res if (P, 0) not in groups or len(groups) > 1 else depth
    return worst(allc, 1)
SET = [(3, 5, False), (4, 6, False), (4, 6, True)]
rnd = random.Random(91)
CIPHER = []
for P, S, rep in SET:
    w = minimax_worst(P, S, rep)
    secret = list(rnd.choice([c for c in codes(P, S, rep) if not rep or len(set(c)) < P]))
    print('cipher', P, S, rep, 'expert worst', w, secret, file=sys.stderr)
    CIPHER.append({'pegs': P, 'symbols': S, 'repeat': rep, 'best': w, 'secret': secret})
src = open(__file__.replace('gen_paris.py', 'gen_agra.py')).read()
exec(src[:src.index('TENTS = [')])
TREES = [make_tents(6, 7, 101), make_tents(8, 12, 102), make_tents(10, 17, 103)]
for t in TREES: print('trees', t['n'], len(t['trees']), file=sys.stderr)
json.dump({'cipher': CIPHER, 'trees': TREES}, open('/tmp/l5b.json', 'w'))
