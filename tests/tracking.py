import asyncio, json, sys
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); os.makedirs('/tmp/test', exist_ok=True); from lib import run
D = json.load(open('/tmp/l8e.json'))
GOT = []
URL = 'https://script.google.com/macros/s/TEST/exec'
async def main(c, pg):
    P=lambda *a: print(*a, flush=True)
    async def h(route):
        if route.request.method == 'POST': GOT.extend(json.loads(route.request.post_data))
        await route.fulfill(status=200, body='{"ok":true}', content_type='application/json')
    await pg.route('https://script.google.com/**', h)
    pg.on('pageerror', lambda e: P('PAGEERROR', e))
    # 1) fresh student opens the class link, makes a traveller
    await pg.goto('http://localhost:8765/index.html'); await pg.evaluate("localStorage.clear(); localStorage.setItem('ageofap.lowgfx','1')")
    await pg.goto(f'http://localhost:8765/index.html?track={URL}&class=ap1-2026'); await pg.wait_for_timeout(2500)
    await pg.click('#btn-new'); await pg.wait_for_timeout(1200)
    P('class box value:', await pg.input_value('#cCls'))
    await pg.screenshot(path='/tmp/test/trk_creator.png')
    await pg.fill('#cName', 'Linh'); await pg.click('#cGo'); await pg.wait_for_timeout(2500)
    P('profile', await pg.evaluate("localStorage.getItem('ageofap.profile').slice(-40)"))
    # 2) play Hanoi stage 1 + quiz 1 (profile kept: start() would clear it, so do it by hand)
    await pg.goto('http://localhost:8765/index.html?city=hanoi&go=1'); await pg.wait_for_timeout(3000)
    await pg.click('#arGo'); await pg.wait_for_timeout(1500); await pg.click('#cineSkip'); await pg.wait_for_timeout(1500)
    if await pg.is_visible('#iNext'): await pg.click('#iNext'); await pg.wait_for_timeout(1800)
    if await pg.is_visible('#wdGo'): await pg.click('#wdGo'); await pg.wait_for_timeout(1200)
    await c.talk(11, 8); await c.adv('.sb-pad')
    for st, lv in enumerate(D['rice']):
        for d in lv['sol']: await pg.click(f'.sb-pad button[data-d="{d}"]'); await pg.wait_for_timeout(20)
        await c.next_stage()
    await c.adv(None, 14)
    await c.talk(-5.4, 10); await c.adv('#qsGo'); await c.quiz(8)
    await pg.wait_for_timeout(2500)
    P('queue left', await pg.evaluate("localStorage.getItem('ageofap.trackQueue')"))
    from collections import Counter
    P(Counter(e['type'] for e in GOT))
    for e in GOT[:3] + [x for x in GOT if x['type']=='answer'][:2] + [x for x in GOT if x['type'] in ('puzzle_done','quiz_done')]: P(json.dumps(e)[:260])
    # 3) dashboard renders with fake data
    summ = {"ok":True,"generated":"2026-12-10T10:00:00Z","classes":["AP1-2026"],"students":[{"cls":"AP1-2026","name":"Linh","first":"2026-12-01T08:00:00Z","last":"2026-12-10T08:00:00Z","daysPlayed":5,"sessions":9,"furthest":40,"furthestCity":"Hanoi (L8)","citiesDone":39,"answered":420,"correct":330,"accuracy":79,"quizzes":80,"puzzles":78,"context":7,"stars":410,"devices":1},{"cls":"AP1-2026","name":"Minh","first":"2026-11-20T08:00:00Z","last":"2026-11-25T08:00:00Z","daysPlayed":2,"sessions":3,"furthest":6,"furthestCity":"Kyoto (L2)","citiesDone":5,"answered":61,"correct":31,"accuracy":51,"quizzes":10,"puzzles":9,"context":1,"stars":38,"devices":2}],"questions":[{"city":"Hanoi","quiz":"Hanoi Final Lesson","q":"Which earlier document did the 1945 Declaration quote?","tag":"Source","n":12,"right":4,"pct":33}]}
    async def g(route): await route.fulfill(status=200, body=json.dumps(summ), content_type='application/json')
    await pg.unroute('https://script.google.com/**'); await pg.route('https://script.google.com/**', g)
    await pg.goto('http://localhost:8765/teacher.html'); await pg.fill('#url', URL); await pg.fill('#key', 'secretkey1'); await pg.click('#load'); await pg.wait_for_timeout(1500)
    await pg.fill('#cls', 'ap1-2026'); await pg.click('#mk'); await pg.wait_for_timeout(300)
    P(await pg.inner_text('#msg'), '|', await pg.inner_text('#linkTxt'))
    await pg.set_viewport_size({'width':1300,'height':1200}); await pg.screenshot(path='/tmp/test/trk_dash.png', full_page=True)
asyncio.run(run(main))
