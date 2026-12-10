import asyncio, json, sys
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); os.makedirs('/tmp/test', exist_ok=True); from lib import City
from playwright.async_api import async_playwright
P=lambda *a: print(*a, flush=True)
async def hint_loop(pg, btn, stop_sel='#scNext', n=80):
    for _ in range(n):
        if await pg.is_visible(stop_sel): return
        try: await pg.click(btn, timeout=2000)
        except Exception: return
        await pg.wait_for_timeout(60)
async def drag(pg, i, d):
    el = await pg.query_selector(f'.lib-blk[data-i="{i}"]'); b = await el.bounding_box()
    bd = await (await pg.query_selector('#lbBoard')).bounding_box(); cs = bd['width'] / 6
    h = b['width'] > b['height'] + 2 if i else True
    x, y = b['x'] + min(b['width'], cs) / 2, b['y'] + min(b['height'], cs) / 2
    await pg.mouse.move(x, y); await pg.mouse.down()
    for k in range(1, 6): await pg.mouse.move(x + (d * cs * k / 5 if h else 0), y + (0 if h else d * cs * k / 5))
    await pg.mouse.up(); await pg.wait_for_timeout(120)
async def p_boards(c, pg, D):
    for st in range(3): await hint_loop(pg, '#lsHint'); P(' boards', st, await c.next_stage())
async def p_yard(c, pg, D):
    for st, lv in enumerate(D['yard']):
        for i, d in lv['sol']: await drag(pg, i, d)
        await pg.wait_for_timeout(600); P(' yard', st, await c.next_stage())
async def p_hill(c, pg, D):
    for st, lv in enumerate(D['hill']):
        for k in lv['sol']: await pg.click(f'.lo-c[data-k="{k}"]'); await pg.wait_for_timeout(40)
        if st == 2: await pg.screenshot(path='/tmp/test/nb_hill.png')
        P(' hill', st, await c.next_stage())
async def p_forum(c, pg, D):
    for st in range(3):
        await hint_loop(pg, '#mfHint')
        if st == 1: await pg.screenshot(path='/tmp/test/nb_forum.png')
        P(' forum', st, await c.next_stage())
async def p_fiber(c, pg, D):
    for st, lv in enumerate(D['fiber']):
        ms = [f'{x},{y}' for y in range(lv['h']) for x in range(lv['w']) if lv['rows'][y][x] == 'M']
        for k, a, b in zip(ms, lv['init'], lv['sol']):
            if a != b: await pg.click(f'.mr-cell.m[data-k="{k}"]'); await pg.wait_for_timeout(60)
        if st == 1: await pg.screenshot(path='/tmp/test/sv_fiber.png')
        P(' fiber', st, await c.next_stage())
async def p_pass(c, pg, D):
    for st, lv in enumerate(D['pass']):
        for s in lv['secret']: await pg.click(f'.mm-s[data-s="{s}"]'); await pg.wait_for_timeout(40)
        await pg.click('#mmSend')
        if st == 2: await pg.screenshot(path='/tmp/test/sv_pass.png')
        P(' pass', st, await c.next_stage())
async def p_ring(c, pg, D):
    for st, lv in enumerate(D['ring']):
        for day in lv['plan']:
            for r, cc in day:
                if await pg.is_visible(f'.pl-c.can[data-k="{r},{cc}"]'): await pg.click(f'.pl-c[data-k="{r},{cc}"]'); await pg.wait_for_timeout(80)
        if st == 2: await pg.screenshot(path='/tmp/test/gv_ring.png')
        await pg.wait_for_timeout(500); P(' ring', st, await c.next_stage())
async def p_reports(c, pg, D):
    for st, lv in enumerate(D['reports']):
        for r, cc in lv['sol']: await pg.click(f'.ht-c[data-k="{r},{cc}"]'); await pg.wait_for_timeout(40)
        if st == 1: await pg.screenshot(path='/tmp/test/gv_rep.png')
        P(' reports', st, await c.next_stage())
async def p_canopy(c, pg, D):
    for st in range(3):
        await hint_loop(pg, '#skHint')
        if st == 2: await pg.screenshot(path='/tmp/test/rio_canopy.png')
        P(' canopy', st, await c.next_stage())
async def p_trail(c, pg, D):
    for st in range(3):
        await hint_loop(pg, '#nbHint', n=60)
        if st == 1: await pg.screenshot(path='/tmp/test/rio_trail.png')
        P(' trail', st, await c.next_stage())
CITIES = {
 'shenzhen': ('l9a', ('hanoi','piastres',470), [(-11.6,-4),(-5.4,10),(13.6,12),(0,-16.6)], ('#lsGrid', p_boards), ('#lbBoard', p_yard), [(-11,17.6)], 'sz'),
 'nairobi': ('l9b', ('shenzhen','yuan',300), [(-11.8,-4),(-6.2,12),(13.6,9),(0,-12.4)], ('#loGrid', p_hill), ('#mfGrid', p_forum), [(8-1,-8),(-12.4,17.4)], 'nb'),
 'siliconvalley': ('l9c', ('nairobi','shillings',900), [(-13,-4),(-7.6,10),(13.6,9),(0,-16.6)], ('#mrBoard', p_fiber), ('#mmHist', p_pass), [(7.4,-16.6),(-14,16.6)], 'sv'),
 'geneva': ('l9d', ('siliconvalley','dollars',200), [(-13.4,-4),(-7.6,10),(13.6,9),(0,-16.6)], ('#plGrid', p_ring), ('#htGrid', p_reports), [(7,-8),(-15.6,18)], 'gv'),
 'rio': ('l9e', ('geneva','francs',150), [(-13.4,-6),(-6.6,10),(10.6,12),(0,-16.6)], ('#skGrid', p_canopy), ('#nbGrid', p_trail), [(7,-8),(-12.4,18)], 'rio'),
}
VIEWS = [(0,10),(0,-12),(-12,4),(10,4),(-14,-10),(8,-14)]
async def one(b, city):
    dirn, carry, spots, g1, g2, flav, pre = CITIES[city]
    D = json.load(open(f'/tmp/{dirn}.json'))
    pg = await b.new_page(viewport={'width':1100,'height':760}); c = City(pg)
    P('=====', city)
    try:
        await c.start(city, {'from':carry[0],'cur':carry[1],'amount':carry[2]})
        await pg.screenshot(path=f'/tmp/test/{pre}_world.png'); P(' coins', await pg.inner_text('#hud-coins'))
        await c.talk(*spots[0]); await c.adv(g1[0]); await g1[1](c, pg, D); await c.adv(None, 14); P(' ', await c.flags())
        await c.talk(*spots[1]); await c.adv('#qsGo'); await c.quiz(8); P(' ', await c.flags())
        await c.talk(*spots[2]); await c.adv(g2[0]); await g2[1](c, pg, D); await c.adv(None, 14); P(' ', await c.flags())
        await c.talk(*spots[3]); await c.adv('#qsGo', 30); await c.quiz(13); P(' ', await c.flags())
        for x, z in flav: await c.talk(x, z); await c.adv(None, 6)
        await c.views(pre, VIEWS)
    except Exception as e:
        P(' ERROR', repr(e)[:300]); await pg.screenshot(path=f'/tmp/test/{pre}_err.png')
    P('\n'.join(c.logs[:10])); await pg.close()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        for city in sys.argv[1:]: await one(b, city)
        await b.close()
asyncio.run(main())
