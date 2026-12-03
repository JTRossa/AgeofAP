# Generates solver-verified sliding-block ("library escape") puzzles. 6x6 grid, exit on the right of row 2.
import random, json, collections, sys
N = 6; EXIT_ROW = 2
def parse(blocks):
    return tuple(blocks)  # (r,c,len,horiz)
def occ(state):
    g = [[-1]*N for _ in range(N)]
    for i,(r,c,l,h) in enumerate(state):
        for k in range(l):
            rr, cc = (r, c+k) if h else (r+k, c)
            g[rr][cc] = i
    return g
def moves(state):
    g = occ(state)
    for i,(r,c,l,h) in enumerate(state):
        if h:
            cc = c-1
            while cc >= 0 and g[r][cc] == -1:
                yield i, (r,cc,l,h); cc -= 1
            cc = c+l
            while cc < N and g[r][cc] == -1:
                yield i, (r,cc-l+1,l,h); cc += 1
        else:
            rr = r-1
            while rr >= 0 and g[rr][c] == -1:
                yield i, (rr,c,l,h); rr -= 1
            rr = r+l
            while rr < N and g[rr][c] == -1:
                yield i, (rr-l+1,c,l,h); rr += 1
def solve(start):
    q = collections.deque([start]); seen = {start: 0}
    while q:
        s = q.popleft()
        if s[0][1] + s[0][2] == N: return seen[s]
        for i, nb in moves(s):
            t = s[:i] + (nb,) + s[i+1:]
            if t not in seen:
                seen[t] = seen[s] + 1; q.append(t)
    return None
def rand_level(nblocks, rng):
    blocks = [(EXIT_ROW, rng.randint(0, 2), 2, True)]
    g = occ(tuple(blocks))
    tries = 0
    while len(blocks) < nblocks and tries < 500:
        tries += 1
        h = rng.random() < 0.5; l = 3 if rng.random() < 0.3 else 2
        r = rng.randint(0, N-1 if h else N-l); c = rng.randint(0, N-l if h else N-1)
        if h and r == EXIT_ROW: continue
        cells = [(r, c+k) if h else (r+k, c) for k in range(l)]
        if any(g[a][b] != -1 for a,b in cells): continue
        blocks.append((r,c,l,h)); g = occ(tuple(blocks))
    return tuple(blocks)
rng = random.Random(int(sys.argv[1]) if len(sys.argv) > 1 else 3)
targets = [(4,6,7), (8,9,9), (12,15,11), (18,26,12)]
out = []
for lo, hi, nb in targets:
    best = None
    for _ in range(40000):
        lv = rand_level(nb, rng)
        m = solve(lv)
        if m is not None and lo <= m <= hi:
            best = (lv, m); break
    out.append({'par': best[1], 'blocks': [list(b) for b in best[0]]})
    print('level par', best[1], file=sys.stderr)
print(json.dumps(out))
