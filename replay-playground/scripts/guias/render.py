import asyncio, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', 'public', 'guias')
from playwright.async_api import async_playwright
async def main(name, title):
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page()
        await pg.goto('file://' + os.path.join(HERE, f'{name}.html')); await pg.wait_for_timeout(400)
        await pg.pdf(path=os.path.join(OUT, f'replay-guia-{name}.pdf'), format='A4', print_background=True, prefer_css_page_size=True,
                     
                     tagged=True, outline=True)
        await b.close()
for n in ('html', 'css'):
    asyncio.run(main(n, n.upper()))
