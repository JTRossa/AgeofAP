# Karakorum puzzles: Yam relay maps (reuses the caravan generator) and the Khan's Feast logic puzzles
# (each clue set is checked by brute force to have exactly one solution, and no clue is redundant).
import json, sys, random, itertools, heapq
src = open('/home/claude/ageofap/tools/gen_timbuktu.py').read()
src = src[src.index('# ---------- Caravan ----------'):src.index('caravans = [')]
exec(src)
yam = [gen_map(7, 7, 5, 10, 6, 2, 21), gen_map(9, 9, 6, 16, 10, 3, 22), gen_map(11, 11, 7, 26, 14, 4, 23)]
for c in yam: print('yam best', c['best'], 'free', c['free'], file=sys.stderr)
# ---------- logic puzzles ----------
GUESTS = ['Friar William', 'Imam Yusuf', 'Monk Tashi', 'Priest Mark']
DRINKS = ['the white robe', 'the blue robe', 'the red robe', 'the gold robe']
GIFTS = ['a falcon', 'a bolt of silk', 'a jade cup', 'a fur cloak']
def solutions(n, cats, clues):
    res = []
    for perm in itertools.product(*[itertools.permutations(range(n)) for _ in cats]):
        A = dict(zip(cats, perm))
        if all(c[0](A) for c in clues): res.append(A)
        if len(res) > 1: break
    return res
def make(n, cats, seed, extra_names=None):
    rnd = random.Random(seed)
    guests = GUESTS[:n]
    names = {'seat': [f'seat {i + 1}' for i in range(n)], 'drink': DRINKS[:n], 'gift': GIFTS[:n]}
    sol = {c: list(range(n)) for c in cats}
    for c in cats: rnd.shuffle(sol[c])  # sol[c][g] = value index for guest g
    inv = lambda c, v: sol[c].index(v)
    pool = []
    for g in range(n):
        for c in cats:
            for v in range(n):
                if sol[c][g] == v: pool.append(((lambda g=g, c=c, v=v: (lambda A: A[c][g] == v))(), (f'{guests[g]} wears {names[c][v]}.' if c == 'drink' else f'{guests[g]} brought {names[c][v]}.') if c != 'seat' else f'{guests[g]} sits in {names[c][v]}.'))
                else: pool.append(((lambda g=g, c=c, v=v: (lambda A: A[c][g] != v))(), (f'{guests[g]} does not wear {names[c][v]}.' if c == 'drink' else f'{guests[g]} did not bring {names[c][v]}.') if c != 'seat' else f'{guests[g]} does not sit in {names[c][v]}.'))
    other = [c for c in cats if c != 'seat']
    if 'seat' in cats:
        for a in range(n):
            for b in range(n):
                if a == b: continue
                if sol['seat'][a] == sol['seat'][b] - 1: pool.append(((lambda a=a, b=b: (lambda A: A['seat'][a] == A['seat'][b] - 1))(), f'{guests[a]} sits directly to the left of {guests[b]}.'))
                if abs(sol['seat'][a] - sol['seat'][b]) == 1 and a < b: pool.append(((lambda a=a, b=b: (lambda A: abs(A['seat'][a] - A['seat'][b]) == 1))(), f'{guests[a]} and {guests[b]} sit next to each other.'))
                if sol['seat'][a] < sol['seat'][b] and a < b: pool.append(((lambda a=a, b=b: (lambda A: A['seat'][a] < A['seat'][b]))(), f'{guests[a]} sits somewhere to the left of {guests[b]}.'))
        for c in other:
            for v in range(n):
                g = inv(c, v)
                pool.append(((lambda c=c, v=v, s=sol['seat'][g]: (lambda A: A['seat'][A[c].index(v)] == s))(), (f'The guest in {names[c][v]}' if c == 'drink' else f'The guest who brought {names[c][v]}') + f' sits in seat {sol["seat"][g] + 1}.'))
                for b in range(n):
                    if b != g and abs(sol['seat'][g] - sol['seat'][b]) == 1:
                        pool.append(((lambda c=c, v=v, b=b: (lambda A: abs(A['seat'][A[c].index(v)] - A['seat'][b]) == 1))(), (f'The guest in {names[c][v]}' if c == 'drink' else f'The guest who brought {names[c][v]}') + f' sits next to {guests[b]}.'))
    if len(other) == 2:
        c1, c2 = other
        for v in range(n):
            g = inv(c1, v)
            pool.append(((lambda v=v, w=sol[c2][g]: (lambda A: A[c2][A[c1].index(v)] == w))(), f'The guest in {names[c1][v]} brought {names[c2][sol[c2][g]]}.'))
    rnd.shuffle(pool)
    # prefer relational clues: put direct "has" clues last
    pool.sort(key=lambda p: ((' wears ' in p[1] or ' brought ' in p[1]) and 'not' not in p[1] and 'guest' not in p[1]) or ('sits in seat' in p[1] and 'guest' not in p[1]))
    chosen = []
    for cl in pool:
        chosen.append(cl)
        if len(solutions(n, cats, chosen)) == 1: break
    # remove redundant clues
    i = 0
    while i < len(chosen):
        t = chosen[:i] + chosen[i + 1:]
        if len(solutions(n, cats, t)) == 1: chosen = t
        else: i += 1
    assert len(solutions(n, cats, chosen)) == 1
    return {'guests': guests, 'cats': cats, 'names': {c: names[c] for c in cats}, 'sol': {c: sol[c] for c in cats}, 'clues': [c[1] for c in chosen]}
feast = [make(3, ['seat', 'drink'], 5), make(4, ['seat', 'drink'], 6), make(4, ['seat', 'drink', 'gift'], 7)]
for f in feast: print('feast', len(f['guests']), f['cats'], len(f['clues']), file=sys.stderr); [print('   ', c, file=sys.stderr) for c in f['clues']]
print(json.dumps({'yam': yam, 'feast': feast}))
