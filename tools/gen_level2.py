# Level 2 puzzle generators/checkers.
# Samarkand: caravan packing (knapsack, unique best load) + tile scrambles.
import json, sys, random, itertools
sys.path.insert(0, '/home/claude/ageofap/tools')
out = {}
# ---------- knapsack ----------
GOODS = [('Silk bolts', '🧵', 4), ('Porcelain', '🏺', 2.2), ('Paper', '📜', 2), ('Pepper', '🌶️', 3), ('Rhubarb root', '🌿', 2.4), ('Lapis lazuli', '💎', 5), ('Musk', '🦌', 6), ('Glassware', '🍶', 2), ('Furs', '🦊', 2.8), ('Carpets', '🧶', 1.5), ('Indigo', '🔵', 3.2), ('Jade', '🟢', 4.2), ('Saffron', '🌼', 6), ('Iron pots', '🍳', 1)]
def best(items, cap):
    bestv, sets = -1, []
    for r in range(len(items) + 1):
        for comb in itertools.combinations(range(len(items)), r):
            w = sum(items[i][2] for i in comb); v = sum(items[i][3] for i in comb)
            if w <= cap:
                if v > bestv: bestv, sets = v, [comb]
                elif v == bestv: sets.append(comb)
    return bestv, sets
def knap(n, cap, seed):
    rnd = random.Random(seed)
    for _ in range(5000):
        names = rnd.sample(GOODS, n)
        items = []
        for nm, ic, dens in names:
            w = rnd.randint(1, 6); v = max(1, round(w * dens + rnd.randint(-2, 2)))
            items.append((nm, ic, w, v))
        bv, sets = best(items, cap)
        if len(sets) != 1: continue
        # greedy by value/weight must NOT be optimal, and heaviest-first must not be optimal either
        def greedy(key):
            ws = vs = 0
            for i in sorted(range(n), key=key):
                if ws + items[i][2] <= cap: ws += items[i][2]; vs += items[i][3]
            return vs
        if greedy(lambda i: -items[i][3] / items[i][2]) == bv: continue
        if greedy(lambda i: -items[i][3]) == bv: continue
        return {'cap': cap, 'items': [list(x) for x in items], 'best': bv, 'sol': list(sets[0])}
out['knap'] = [knap(6, 10, 1), knap(8, 14, 2), knap(10, 18, 3)]
for k in out['knap']: print('knap', len(k['items']), 'cap', k['cap'], 'best', k['best'], file=sys.stderr)
# ---------- tile scrambles (reuse the Constantinople generator functions) ----------
src = open('/home/claude/ageofap/tools/gen_constantinople.py').read().split('# ---------- manor fields')[0].split('tiles = []')[0]
exec(src)
tiles = []
for n, steps, seed in [(3, 26, 15), (3, 60, 16), (4, 30, 17)]:
    for k in range(50):
        s = scramble(n, steps, seed * 100 + k)
        b = bfs(s, n) if n == 3 else idastar(s, n)
        if b >= (14 if steps < 50 else 20): break
    tiles.append({'n': n, 'start': list(s), 'best': b}); print('tiles', n, b, file=sys.stderr)
out['tiles'] = tiles
print(json.dumps(out))
