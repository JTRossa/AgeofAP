"""Plays both quizzes of every city (first answer each time) and checks every question renders four options."""
import asyncio, sys, re
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from lib import run
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CITIES = sorted(f[:-3] for f in os.listdir(f'{ROOT}/js/cities') if f.endswith('.js') and not f.endswith('-world.js') and f != 'common.js')
async def main(c, pg):
    await c.start('hanoi', {'from':'havana','cur':'pesos','amount':470})
    only = sys.argv[1:] or CITIES; total = 0; bad = []
    await pg.evaluate("window.requestAnimationFrame = () => 0; 0")  # stop the 3D render loop so the quizzes run fast
    for city in only:
        for which in ('QUIZ1', 'QUIZ_FINAL'):
            await pg.evaluate(f"window.__r = null; Promise.all([import('./js/cities/{city}.js'), import('./js/quizshow.js')]).then(([m, q]) => q.quizShow(m.{which}).then(r => window.__r = r)); 0")
            await pg.wait_for_selector('#qsGo', timeout=8000); await pg.click('#qsGo'); n = 0
            for i in range(80):
                await pg.wait_for_timeout(60)
                if await pg.is_visible('#qsOk'): break
                o = await pg.query_selector_all('.show-opt'); txt = await pg.inner_text('#modal-card')
                if len(o) != 4 or 'undefined' in txt or '{{' in txt: bad.append((city, which, n, len(o)))
                await o[0].click(); await pg.wait_for_timeout(60)
                txt = await pg.inner_text('#modal-card')
                if 'undefined' in txt or '{{' in txt: bad.append((city, which, n, 'feedback'))
                await pg.click('#qsNext'); n += 1
            await pg.click('#qsOk'); await pg.wait_for_timeout(150); total += n
        print(city, 'ok', flush=True)
    print('questions played', total, 'problems', bad, 'page errors', c.logs)
asyncio.run(run(main))
