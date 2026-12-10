import asyncio, json
from playwright.async_api import async_playwright
PROFILE = "{name:'Minh', look:{v:2,body:'girl',skin:15128975,hair:'long',hairColor:1774608,coat:3043253,lower:'trousers',hat:'traveller'}}"
class City:
    def __init__(self, pg): self.pg = pg; self.logs = []
    async def start(self, city, carry=None, done=()):
        pg = self.pg
        pg.on('pageerror', lambda e: self.logs.append(f'PAGEERROR: {e}'))
        await pg.goto('http://localhost:8765/index.html')
        js = f"localStorage.clear(); localStorage.setItem('ageofap.lowgfx','1'); localStorage.setItem('ageofap.profile', JSON.stringify({PROFILE}));"
        if carry: js += f"localStorage.setItem('ageofap.carry', JSON.stringify({json.dumps(carry)}));"
        for c in done: js += f"localStorage.setItem('ageofap.save.{c}', JSON.stringify({{started:true, flags:{{levelDone:true}}, stars:{{a:2}}}}));"
        await pg.evaluate(js)
        await pg.goto(f'http://localhost:8765/index.html?city={city}&go=1'); await pg.wait_for_timeout(3000)
        await pg.click('#arGo'); await pg.wait_for_timeout(1500); await pg.click('#cineSkip'); await pg.wait_for_timeout(1500)
        if await pg.is_visible('#iNext'): await pg.click('#iNext'); await pg.wait_for_timeout(1800)
        if await pg.is_visible('#wdGo'): await pg.click('#wdGo'); await pg.wait_for_timeout(1200)
    async def talk(self, x, z):
        await self.pg.evaluate(f"__aoap.player.position.set({x},0,{z}); 0"); await self.pg.wait_for_timeout(700)
        await self.pg.keyboard.press('e'); await self.pg.wait_for_timeout(300)
    async def adv(self, stop=None, n=20):
        pg = self.pg
        for i in range(60):  # n is only a hint: quizzes can grow, so play until the result card shows
            if await pg.is_visible('#qsOk'): break
            if stop and await pg.is_visible(stop): return
            if not await pg.is_visible('#dialogue'):
                await pg.wait_for_timeout(300)
                if not await pg.is_visible('#dialogue'): return
            await pg.keyboard.press('Space'); await pg.wait_for_timeout(200)
    async def quiz(self, n):
        pg = self.pg
        await pg.click('#qsGo'); await pg.wait_for_timeout(300)
        for i in range(60):  # n is only a hint: quizzes can grow, so play until the result card shows
            if await pg.is_visible('#qsOk'): break
            o = await pg.query_selector_all('.show-opt'); await o[0].click(); await pg.wait_for_timeout(200); await pg.click('#qsNext'); await pg.wait_for_timeout(200)
        await pg.click('#qsOk'); await pg.wait_for_timeout(500); await self.adv()
    async def next_stage(self):
        await self.pg.wait_for_timeout(1900); ok = await self.pg.is_visible('#scNext')
        if ok: await self.pg.click('#scNext'); await self.pg.wait_for_timeout(600)
        return ok
    async def flags(self): return await self.pg.evaluate("JSON.stringify([__aoap.state.flags, __aoap.state.artifacts.length, __aoap.state.huizi])")
    async def views(self, prefix, spots):
        for i,(x,z) in enumerate(spots):
            await self.pg.evaluate(f"__aoap.player.position.set({x},0,{z}); 0"); await self.pg.wait_for_timeout(1300); await self.pg.screenshot(path=f'/tmp/test/{prefix}_v{i}.png')
async def run(fn):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width':1100,'height':760})
        c = City(pg)
        try: await fn(c, pg)
        finally:
            print('\n'.join(c.logs[:20])); await b.close()
