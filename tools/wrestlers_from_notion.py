import json,re,html,collections,sys
# Оновлює WRESTLERS у js/catalog-data.js з вивантаження бази Notion «actual».
# Використання: python tools/wrestlers_from_notion.py notion.json   (JSON — масив рядків з SQL-запиту до бази)
rows=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'notion.json'))
s=open('js/catalog-data.js',encoding='utf-8').read()
a=s.index('const WRESTLERS = {'); b=s.index('\n};',a)+3
old=s[a:b]
oldphotos=dict(re.findall(r'\n  (\w+): \{\n    name: [^\n]*\n    photo: "([^"]*)"',old))
oldkeys=set(oldphotos)
def clean(n): return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',n)).replace('\xa0',' ')).strip()
def key(n): return ''.join(c for c in n if c.isalnum())
COUNTRIES={'USA','Ireland','Canada','Mexico','Chile','UK','Japan','Nigeria','Ghana','Australia','Austria','Switzerland','Netherlands','Cuba','Israel','Germany','New Zealand','Spain','France','Moldova','Guinea','India','Egypt','Scotland','England'}
FIX={'New Jercey':'New Jersey','San jose':'San Jose','Elmwood park':'Elmwood Park','Havanna':'Havana'}
BRAND={'raw':'Raw','smackdown':'SmackDown','nxt':'NXT','aew':'AEW','tna':'TNA','aaa':'AAA','njpw':'NJPW','free agent':'Вільний агент','cmll':'CMLL','stardom':'Stardom','wow':'WOW','mlw':'MLW'}
STATUS={'legend':'Легенда','hall of fame':'Зала слави','deceased':'Помер'}
AWARDS=['Royal Rumble','Women Royal Rumble','Money in the Bank','Women Money in the Bank','King of the Ring','Queen of the Ring','Triple Crown','Grand Slam Champion']
PRIO=['WWE Championship','Universal Championship','World Heavyweight Championship',"Women's Championship",'Intercontinental Championship','United States Championship',"Women's Intercontinental Championship","United States Women's Championship",'Tag Team Championship',"Women's Tag Team Championship",'WWE Speed Championship',"WWE Women's Speed Championship",'NXT Championship',"NXT Women's Championship",'NXT North American Championship',"NXT Women's North American Championship",'NXT Tag Team Championship',"NXT Women's Tag Team Championship",'AEW World Championship',"AEW Women's Championship",'WCW World Heavyweight Championship','ECW Heavyweight Championship']
NONTITLE={'url','createdTime','Name','from','бренд','статус','зріст','вага','Cagematch','Win % 2026','id'}
out=[]; keys=collections.Counter()
for r in rows:
    n=clean(r['Name']); k=key(n); keys[k]+=1
    d={'name':n,'photo':oldphotos.get(k,'')}
    if r.get('date:вік:start'): d['born']=r['date:вік:start'][:10]
    if r.get('зріст'): d['height']=int(r['зріст'])
    if r.get('вага'): d['weight']=int(r['вага'])
    fr=json.loads(r['from']) if r.get('from') else []
    fr=[FIX.get(x,x) for x in fr]
    if fr and fr[0] in COUNTRIES: fr=fr[1:]+fr[:1]
    if fr: d['from']=', '.join(fr)
    br=[]
    if r.get('бренд'): br.append(BRAND.get(r['бренд'],r['бренд']))
    st=json.loads(r['статус']) if r.get('статус') else []
    br+=[STATUS.get(x,x) for x in st]
    if br: d['brand']=', '.join(br)
    if r.get('date:дебют в wwe:start'): d['debut']=r['date:дебют в wwe:start'][:10]
    dk=next((x for x in r if x.startswith('date:') and 'смерт' in x and x.endswith(':start') and r[x]), None)
    if dk: d['died']=r[dk][:10]
    titles={};awards={};rec={}
    for kk,v in r.items():
        if kk in NONTITLE or kk.startswith('date:') or v in (None,''): continue
        kk=kk.strip()
        m=re.match(r'^(20\d\d) (Wins|Losses)( \(1 vs 1\))?$',kk)
        if m:
            idx=(0 if m.group(2)=='Wins' else 1)+(2 if m.group(3) else 0)
            rec.setdefault(m.group(1),[None]*4)[idx]=int(v); continue
        try: n2=int(v)
        except: continue
        if n2<=0: continue
        (awards if kk in AWARDS else titles)[kk]=n2
    t=sorted(titles.items(),key=lambda x:(PRIO.index(x[0]) if x[0] in PRIO else 99,-x[1]))
    if t: d['titles']=dict(t)
    aw=sorted(awards.items(),key=lambda x:AWARDS.index(x[0]))
    if aw: d['awards']=dict(aw)
    if rec: d['record']={y:rec[y] for y in sorted(rec)}
    if r.get('Cagematch'): d['cagematch']=r['Cagematch']
    if r.get('date:оновлено:start'): d['updated']=r['date:оновлено:start'][:10]
    out.append((k,d))
print('dups',[k for k,c in keys.items() if c>1],'total',len(out))
print('old keys missing:', sorted(oldkeys-{k for k,_ in out}))
print('photos kept:', sum(1 for _,d in out if d['photo']))
out.sort(key=lambda x:x[1]['name'].lower())
L=['const WRESTLERS = {']
for k,d in out:
    L.append(f'  {k}: {{')
    for f,v in d.items():
        if f=='record': L.append('    record: { '+', '.join(f'{y}: {json.dumps(x)}' for y,x in v.items())+' },')
        else: L.append(f'    {f}: {json.dumps(v,ensure_ascii=False)},')
    L.append('  },')
L.append('};')
s=s[:a]+'\n'.join(L)+s[b:]
open('js/catalog-data.js','w',encoding='utf-8').write(s)
# діф титулів
def titles_of(txt):
    res={}
    for m in re.finditer(r'\n  (\w+): \{\n(.*?)\n  \},',txt,re.S):
        tt=re.search(r'\n    titles: (\{.*?\}),',m.group(2)); aw=re.search(r'\n    awards: (\{.*?\}),',m.group(2))
        res[m.group(1)]={**(json.loads(tt.group(1)) if tt else {}),**(json.loads(aw.group(1)) if aw else {})}
    return res
o=titles_of(old); n=titles_of('\n'.join(L))
ch=[k for k in n if o.get(k)!=n[k]]
print('wrestlers with changed titles:',len(ch))
tot_old=sum(sum(v.values()) for v in o.values()); tot_new=sum(sum(v.values()) for v in n.values())
print('title reigns total', tot_old,'->',tot_new, '| distinct titles', len({t for v in o.values() for t in v}),'->',len({t for v in n.values() for t in v}))
json.dump({k:{'old':o.get(k),'new':n[k]} for k in ch},open('title_diff.json','w'),ensure_ascii=False)
