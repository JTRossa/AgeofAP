import asyncio, json, sys
from playwright.async_api import async_playwright
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); os.makedirs('/tmp/test', exist_ok=True); from lib import PROFILE
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':1200,'height':800}); errs=[]
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8765/index.html')
        ids = await pg.evaluate("import('./js/data/levels.js').then(m=>m.ALL_CITIES.map(c=>c.id))")
        js = f"localStorage.clear(); localStorage.setItem('ageofap.lowgfx','1'); localStorage.setItem('ageofap.profile', JSON.stringify({PROFILE}));"
        for c in ids: js += f"localStorage.setItem('ageofap.save.{c}', JSON.stringify({{started:true, flags:{{levelDone:true}}, stars:{{a:3,b:3,c:2,d:3}}}}));"
        await pg.evaluate(js)
        await pg.goto('http://localhost:8765/index.html?map=1&level=9&done=rio'); await pg.wait_for_timeout(6000)
        await pg.screenshot(path='/tmp/test/m9_done.png')
        if await pg.is_visible('#ldCert'):
            await pg.click('#ldCert'); await pg.wait_for_timeout(800); await pg.screenshot(path='/tmp/test/m9_cert.png'); await pg.click('#certOk')
        await pg.wait_for_timeout(500)
        if await pg.is_visible('#ldOk'): await pg.click('#ldOk')
        await pg.wait_for_timeout(800)
        await pg.screenshot(path='/tmp/test/m9_map.png')
        await pg.evaluate("localStorage.clear()")
        await pg.goto('http://localhost:8765/index.html?map=1&level=9&teacher=1'); await pg.wait_for_timeout(1500)
        await pg.evaluate(f"localStorage.setItem('ageofap.profile', JSON.stringify({PROFILE}));localStorage.setItem('ageofap.lowgfx','1')")
        await pg.goto('http://localhost:8765/index.html?map=1&level=9&teacher=1'); await pg.wait_for_timeout(6000)
        await pg.screenshot(path='/tmp/test/m9_card.png')
        print('errors', errs[:5]); await b.close()
asyncio.run(main())
