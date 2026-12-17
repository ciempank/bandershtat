"""Швидка перевірка сайту після змін:  python tests/smoke.py
Потрібно: pip install playwright && playwright install chromium
Відкриває головні сторінки на ПК і телефоні, перевіряє що немає JS-помилок, емодзі, вилазінь за край,
що працює пошук-підказки і що дані завантажились."""
import pathlib, re, sys
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / 'index.html').as_uri()
EMOJI = re.compile(r'[\U0001F000-\U0001FAFF\u2600-\u26FF\u2B50\u2B55\u20E3]')
fails = []
def check(ok, msg):
    print(('  ok  ' if ok else '  FAIL ') + msg)
    if not ok: fails.append(msg)

with sync_playwright() as p:
    b = p.chromium.launch()
    for w, h in ((1440, 900), (1000, 800), (390, 800)):
        print(f'— ширина {w}px')
        pg = b.new_page(viewport={'width': w, 'height': h}); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(URL); pg.wait_for_timeout(1500)
        n = pg.evaluate('[VIDEOS.length, Object.keys(WRESTLERS).length]')
        check(n[0] > 600 and n[1] > 400, f'дані завантажились: {n[0]} випусків, {n[1]} рестлерів')
        vid = pg.evaluate('VIDEOS.find(v => (v.segments || []).length > 5)._id')
        for hs in ['', '#videos', '#roster', '#ratings', '#v-' + vid, '#w-JohnCena', '#t-WWE%20Championship', '#admin']:
            pg.goto(URL + hs); pg.wait_for_timeout(700)
            over = pg.evaluate('document.documentElement.scrollWidth - innerWidth')
            left = EMOJI.findall(pg.evaluate('document.body.innerText'))
            check(over <= 1 and not left, f'{hs or "головна"}: без вилазінь ({over}px) і емодзі ({"".join(set(left))})')
        if w == 1440:
            pg.goto(URL); pg.wait_for_timeout(800); pg.click('#searchBtn')
            for q, want in (('US', 'United States Championship'), ('панк', 'CM Punk'), ('Сина', 'John Cena'), ('wm', 'WrestleMania')):
                pg.fill('#search', ''); pg.type('#search', q, delay=5); pg.wait_for_timeout(120)
                first = pg.evaluate("(document.querySelector('#sugg .sg b') || {}).textContent || ''")
                check(first == want, f'пошук «{q}» → {first}')
        check(not errs, f'JS-помилок немає {errs[:2]}')
    b.close()
print('\nУСЕ ДОБРЕ' if not fails else f'\nПРОБЛЕМ: {len(fails)}'); sys.exit(1 if fails else 0)
