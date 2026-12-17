import json
V=json.load(open('./work/videos_raw.json'))
out=[]
for v in V:
    lid=v['link'].rsplit('/',1)[1]
    o={'id':'p'+lid,'title':v['title']}
    if v.get('subtitle'): o['subtitle']=v['subtitle']
    o['category']=v['category']; o['date']=v['date']
    if v['approx']: o['dateApprox']=True
    o['link']=v['link']
    if v['alts']: o['extraLinks']=[{'label':('▶ '+a['label']),'url':'https://t.me/c/2154937311/'+str(a['link'])} for a in v['alts']]
    for k in ('hosts','quality','age'):
        if v.get(k): o[k]=v[k]
    if v.get('description'): o['description']=v['description']
    if v['segments']: o['segments']=v['segments']
    if v.get('dur'): o['dur']=v['dur']
    o['thumb']=v['thumb']; o['_imp']=1
    out.append(o)
s='/* Випуски, перенесені з каналу автоматично (експорт Telegram). Генерується — руками не правити. */\nwindow.CAT_VIDEOS = '+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n'
open('../../videos.js','w').write(s); print(len(out), round(len(s.encode())/1024),'KB')
