"""Перевірка режиму адміна з підробленим GitHub API (нічого не відправляє насправді):  python tests/admin.py"""
import pathlib
from playwright.sync_api import sync_playwright
import re, json, base64
store={'data':None,'commits':[]}
def api(route):
    req=route.request; url=req.url
    if re.search(r'/repos/[^/]+/[^/]+$', url.split('?')[0]):
        return route.fulfill(status=200, content_type='application/json', body=json.dumps({'permissions':{'push':True}}))
    if '/contents/index.html' in url: return route.fulfill(status=200, content_type='application/json', body='{}')
    if '/contents/data.js' in url:
        if req.method=='GET':
            if store['data'] is None: return route.fulfill(status=404, body='{}')
            return route.fulfill(status=200, content_type='application/json', body=json.dumps({'sha':'abc','content':base64.b64encode(store['data'].encode()).decode()}))
        if req.method=='PUT':
            b=json.loads(req.post_data); store['data']=base64.b64decode(b['content']).decode(); store['commits'].append(b['message'])
            return route.fulfill(status=200, content_type='application/json', body='{}')
    route.fulfill(status=500, body='?')
def datajs(route):
    if store['data'] is None: return route.fulfill(status=404, body='')
    route.fulfill(status=200, content_type='application/javascript', body=store['data'])
with sync_playwright() as p:
    b=p.chromium.launch(); ctx=b.new_context(viewport={'width':390,'height':844}); pg=ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.route('**/telegram-web-app.js', lambda r: r.fulfill(body=''))
    pg.route(re.compile(r'.*\.(png|jpg|webp)(\?.*)?$'), lambda r: r.abort())
    pg.route('https://api.github.com/**', api)
    pg.route(re.compile(r'^file:.*/data\.js(\?.*)?$'), datajs)
    base=(pathlib.Path(__file__).resolve().parent.parent/'index.html').as_uri()
    pg.goto(base); pg.wait_for_timeout(500)
    # 5 taps
    for i in range(5): pg.locator('#homeLink').click(); pg.wait_for_timeout(80)
    pg.wait_for_timeout(300); print('hash after taps', pg.evaluate('location.hash'))
    pg.fill('#admTok','github_pat_TEST'); pg.locator('#admOn').click(); pg.wait_for_timeout(1800)
    print('admin?', pg.evaluate('isAdmin()'), pg.locator('.adm-bar').count())
    # edit wrestler
    pg.goto(base+'#w-CMPunk'); pg.wait_for_timeout(500)
    pg.locator('a.adm-edit').click(); pg.wait_for_timeout(300)
    pg.fill('#ewPhoto','https://example.com/punk.png'); pg.fill('#ewH','188')
    pg.locator('[data-add="ewTitles"]').click(); rows=pg.locator('#ewTitles .adm-row'); last=rows.nth(rows.count()-1)
    last.locator('input').nth(0).fill('AEW World Championship'); last.locator('input').nth(1).fill('3')
    pg.locator('#ewSave').click(); pg.wait_for_timeout(2500)
    print('commits', store['commits']); d=json.loads(store['data'][store['data'].index('{'):store['data'].rindex('}')+1]); print('patch', d['wrestlers'])
    print('after reload photo/height:', pg.evaluate('[WRESTLERS.CMPunk.photo, WRESTLERS.CMPunk.height, WRESTLERS.CMPunk.titles["AEW World Championship"]]'), pg.evaluate('location.hash'))
    # new video via post
    pg.goto(base+'#edit-v-new'); pg.wait_for_timeout(400)
    pg.fill('#evPost','📕 : #RAW (2026.12.14) 🇺🇦\nВедучі 🔥 : #Андрєєв\n00:00:03 — Початок\n00:05:00 — 1️⃣ #CMPunk vs. #Gunther')
    pg.locator('#evFill').click(); pg.fill('#evLink','https://t.me/c/1/999'); pg.fill('#evPoster','posters/raw.webp')
    pg.locator('#evSave').click(); pg.wait_for_timeout(2500)
    print('commits', store['commits'][-1], '| hash', pg.evaluate('location.hash'), '| title', pg.locator('.d-title').inner_text() if pg.locator('.d-title').count() else '-')
    vid=pg.evaluate('location.hash').replace('#v-','')
    # edit existing builtin video title
    pg.goto(base); pg.wait_for_timeout(400)
    h='#v-'+pg.evaluate('VIDEOS.find(v=>/Vengeance/.test(v.title))._id'); pg.goto(base+h); pg.wait_for_timeout(300)
    pg.locator('a.adm-edit').click(); pg.wait_for_timeout(300); pg.fill('#evTitle','Vengeance 2005 (EDIT)'); pg.locator('#evSave').click(); pg.wait_for_timeout(2500)
    print('edited', pg.locator('.d-title').inner_text(), pg.evaluate('VIDEOS.length'))
    # delete new video
    pg.goto(base+'#edit-v-'+vid); pg.wait_for_timeout(300); pg.locator('#evDel').click(); pg.locator('#evDel').click(); pg.wait_for_timeout(2500)
    print('after delete count', pg.evaluate('VIDEOS.length'), pg.evaluate(f'!!VIDEOS.find(v=>v._id=="{vid}")'))
    # viewer (fresh context, no admin) sees data.js
    pg2=b.new_page(); pg2.route('**/telegram-web-app.js', lambda r: r.fulfill(body='')); pg2.route(re.compile(r'.*\.(png|jpg|webp)(\?.*)?$'), lambda r: r.abort()); pg2.route(re.compile(r'^file:.*/data\.js(\?.*)?$'), datajs)
    pg2.goto(base+'#w-CMPunk'); pg2.wait_for_timeout(500)
    print('viewer sees', pg2.evaluate('[WRESTLERS.CMPunk.height, isAdmin()]'), 'edit btn', pg2.locator('a.adm-edit').count(), 'Vengeance title', pg2.evaluate('VIDEOS.find(v=>/Vengeance/.test(v.title)).title'))
    print('errors', errs)
    b.close()
