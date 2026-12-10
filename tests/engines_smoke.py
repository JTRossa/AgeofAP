import asyncio, sys
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); os.makedirs('/tmp/test', exist_ok=True); from lib import run
CHECKS = [('puzzles2.js','libraryEscape','#lbExit'),('puzzles3.js','equinoxMirrors','#mrExit'),('puzzles11.js','containPestilence','#plExit'),('puzzles16.js','shaveBoyars','#htExit'),
 ('puzzles21.js','stripLoom','#loExit'),('puzzles22.js','lightningRods','#skExit'),('puzzles23.js','queensCipher','#mmExit'),('puzzles25.js','lineShafts','#lsExit'),('puzzles26.js','cattleDrive','#nbExit')]
async def main(c, pg):
    await c.start('hanoi', {'from':'havana','cur':'pesos','amount':470})
    for f, fn, ex in CHECKS:
        await pg.evaluate(f"window.__r = null; import('./js/{f}').then(m => m.{fn}().then(r => window.__r = r)); 0"); await pg.wait_for_timeout(700)
        h = await pg.inner_text('#modal-card h2')
        await pg.click(ex); await pg.wait_for_timeout(400)
        print(fn, '|', h, '|', await pg.evaluate("JSON.stringify(window.__r).slice(0,40)"), flush=True)
asyncio.run(run(main))
