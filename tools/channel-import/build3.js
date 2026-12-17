const fs=require('fs');
const E=JSON.parse(fs.readFileSync('./work/eps2.json','utf8'));
const PLE_DATES={ // відомі дати шоу (історичні — загальновідомі; 2023+ — з таблиці оцінок)
'backlash 2005':'2005-05-01','backlash 2007':'2007-04-29','backlash 2009':'2009-04-26','backlash 2016':'2016-09-11','backlash 2023':'2023-05-06','backlash 2024':'2024-05-04','backlash 2025':'2025-05-10','backlash: tampa 2026':'2026-05-09',
'bad blood 2024':'2024-10-05','bash in berlin 2024':'2024-08-31','clash at the castle 2022':'2022-09-03','clash at the castle 2024':'2024-06-15','clash in italy 2026':'2026-05-31','clash in paris 2025':'2025-08-31',
'crown jewel 2023':'2023-11-04','crown jewel 2024':'2024-11-02','crown jewel 2025':'2025-10-11','crown jewel 2026':'2026-11-07','ecw one night stand 2005':'2005-06-12',
'elimination chamber 2010':'2010-02-21','elimination chamber 2023':'2023-02-18','elimination chamber 2024':'2024-02-24','elimination chamber 2025':'2025-03-01','elimination chamber 2026':'2026-02-28',
'extreme rules 2022':'2022-10-08','fastlane 2023':'2023-10-07','in your house 20 no way out 1998':'1998-02-15','in your house 21: unforgiven 1998':'1998-04-26','in your house 22: over the edge 1998':'1998-05-31',
'in your house 9 international incident 1996':'1996-07-21','judgment day 2005':'2005-05-22','king & queen of the ring 2024':'2024-05-25','king of the ring 1996':'1996-06-23','king of the ring 1998':'1998-06-28',
'money in the bank 2023':'2023-07-01','money in the bank 2024':'2024-07-06','money in the bank 2025':'2025-06-07',"new year's revolution 2005":'2005-01-09',
'night of champions 2012':'2012-09-16','night of champions 2023':'2023-05-27','night of champions 2025':'2025-06-28','night of champions 2026':'2026-06-27','no way out 2005':'2005-02-20','payback 2023':'2023-09-02',
'royal rumble 1998':'1998-01-18','royal rumble 2005':'2005-01-30','royal rumble 2010':'2010-01-31','royal rumble 2013':'2013-01-27','royal rumble 2023':'2023-01-28','royal rumble 2024':'2024-01-27','royal rumble 2025':'2025-02-01','royal rumble 2026':'2026-01-31',
"saturday night's main event 2024":'2024-12-14','summerslam 1996':'1996-08-18','summerslam 2009':'2009-08-23','summerslam 2023':'2023-08-05','summerslam 2024':'2024-08-03',
'summerslam 2025 — ніч 1':'2025-08-02','summerslam 2025 — ніч 2':'2025-08-03','summerslam 2026 — ніч 1':'2026-08-01','summerslam 2026 — ніч 2':'2026-08-02',
'survivor series war games 2022':'2022-11-26','survivor series war games 2023':'2023-11-25','survivor series war games 2024':'2024-11-30','survivor series war games 2025':'2025-11-29','survivor series war games 2026':'2026-11-28',
'tribute to the troops 2022':'2022-12-17','vengeance 2005':'2005-06-26','wrestlemania i':'1985-03-31','wrestlemania 10':'1994-03-20','wrestlemania xiv (14)':'1998-03-29','wrestlemania x-seven (wrestlemania 17)':'2001-04-01',
'wrestlemania 20':'2004-03-14','wrestlemania 21':'2005-04-03','wrestlemania 25':'2009-04-05','wrestlemania 28':'2012-04-01','wrestlemania 30':'2014-04-06','wrestlemania 31':'2015-03-29','wrestlemania 32':'2016-04-03',
'wrestlemania 39 — ніч 1':'2023-04-01','wrestlemania 39 — ніч 2':'2023-04-02','wrestlemania xl — ніч 1':'2024-04-06','wrestlemania xl — ніч 2':'2024-04-07','wrestlemania 41 — ніч 1':'2025-04-19','wrestlemania 41 — ніч 2':'2025-04-20',
'wrestlemania 42 — ніч 1':'2026-04-18','wrestlemania 42 — ніч 2':'2026-04-19','wrestlepalooza 2025':'2025-09-20','wrestlepalooza 2026':'2026-12-12','evolution 2025':'2025-07-13',
'nxt battleground 2024':'2024-06-09','nxt deadline 2022':'2022-12-10','nxt deadline 2023':'2023-12-09','nxt deadline 2024':'2024-12-07','nxt deadline 2025':'2025-12-06','nxt great american bash 2023':'2023-07-30',
'nxt halloween havoc 2024':'2024-10-27','nxt no mercy 2023':'2023-09-30','nxt no mercy 2024':'2024-09-01','nxt stand & deliver 2024':'2024-04-06','nxt vengeance day 2024':'2024-02-04'};
const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim();
const LOW480=x=>x.h?x.h<=576:x.is480;   // якість — за реальною висотою відео (у підписах трапляється помилкове «480p»)
for(const x of E){
  let t=x.title.replace(/^[\p{Extended_Pictographic}️‍\s]+/u,'').trim();
  t=t.replace(/Шлях Дрю МакІнтаїра (і|та) СМ Панка до SUMMERSLAM( 2024)?/,'Шлях Дрю МакІнтаїра та СМ Панка до SummerSlam 2024').replace(/^Еволюція 2025$/,'Evolution 2025').replace(/ Ніч Чемпіонів 2012$/,'').replace(/^Money in The Bank/,'Money in the Bank')
     .replace(/Survivor Series:? War Games/,'Survivor Series War Games').replace(/WrestleMania 41 Saturday/,'WrestleMania 41 - Ніч 1').replace(/WrestleMania 41 Sunday/,'WrestleMania 41 - Ніч 2')
     .replace(/\s*-?\s*[Нн]іч (\d)/,' — Ніч $1').replace(/WrestleMania XL Ніч/,'WrestleMania XL — Ніч').replace(/NXT Блокпост 2024/,'NXT Roadblock 2024').replace(/NXT Roadblock Блокпост 2024/,'NXT Roadblock 2024')
     .replace(/NXT New Year's Evil 2024 Новорічна Злюка/,"NXT New Year's Evil 2024").replace(/NXT Кип'яток 2023/,'NXT Heatwave 2023');
  const night=(x.sub||'').match(/[Нн]іч (\d)/); if(night&&!/Ніч \d/.test(t)) t+=` — Ніч ${night[1]}`;
  if(x.cat==='Спецвипуски'){ const ep=(x.desc||[]).join(' ').match(/Епізод (\d+)/); if(/Хто вбив WCW|ОЗВУЧЕНО|ВСІ СЕРІЇ/.test(t)){ x.series='Хто вбив WCW?'; x.voiced=/ОЗВУЧЕНО/.test(t); t=/ВСІ СЕРІЇ/.test(t)?'Хто вбив WCW? — усі серії':`Хто вбив WCW? — Епізод ${ep?ep[1]:'?'}`; }
    else if(ep) t+=` — Епізод ${ep[1]}`; }
  x.T=t;
  const k=norm(t); if(PLE_DATES[k]&&(x.approx||!x.date)){x.date=PLE_DATES[k];x.approx=false;}
  if(x.cat==='Lucha Underground'){const n=+t.match(/E(\d+)/)[1];const d=new Date(Date.UTC(2014,9,29+7*(n-1)));x.date=d.toISOString().slice(0,10);x.approx=false;}
  if(!x.date){x.date=x.post;x.fromPost=true;}
}
// «Шлях до Реслманії 40» — нумеруємо по порядку
let n40=0; for(const x of E) if(/Шлях до Реслманії 40/.test(x.T)) x.T=`Шлях до Реслманії 40 — Епізод ${++n40}`;
// групи
const key=x=>{ const weekly=['Raw','SmackDown','NXT'].includes(x.cat)&&!x.approx&&/^(RAW|SMACKDOWN|NXT|Raw is War)\b/.test(x.T);
  if(weekly) return x.cat+'|'+x.date; if(x.series) return x.T.replace(/ \(.*\)/,'');
  return x.cat+'|'+norm(x.T).replace(/[^\p{L}\p{N}]/gu,''); };
const G=new Map(); for(const x of E){const k=key(x); if(!G.has(k))G.set(k,[]); G.get(k).push(x);}
const V=[];
for(const [k,g] of G){
  const hi=g.filter(x=>!LOW480(x)), lo=g.filter(LOW480);
  const pick=arr=>arr.slice().sort((a,b)=>(b.segments.length-a.segments.length)||(b.series?(b.voiced-a.voiced):0)||(b.id-a.id))[0];
  const main=pick(hi.length?hi:lo), timed=x=>x.segments.filter(s=>/^\d{1,2}:\d{2}/.test(s)).length, best=g.slice().sort((a,b)=>b.segments.length-a.segments.length||timed(b)-timed(a)||b.id-a.id)[0];
  const alts=[];
  const l=pick(lo); if(l&&l!==main) alts.push({label:'480p',link:l.link});
  if(main.series){ const o=hi.find(x=>x!==main&&x.voiced!==main.voiced); if(o) alts.push({label:o.voiced?'Озвучена версія':'Оригінал з субтитрами',link:o.link}); }
  const dated=g.find(x=>!x.approx&&!x.fromPost)||main;
  V.push({title:main.T,subtitle:main.sub&&!/Ніч \d/.test(main.T)?main.sub:(main.sub||'').replace(/\s*-?\s*Ніч \d.*$/,'')||undefined,category:main.cat,date:dated.date,approx:!!dated.approx,fromPost:!!dated.fromPost,
    link:'https://t.me/c/2154937311/'+main.link, alts, hosts:main.hosts||best.hosts, quality:main.quality||best.quality, age:main.age||best.age,
    segments:best.segments, description:(main.desc||[]).filter(d=>!/^Епізод \d+$/.test(d)).join('\n')||undefined, tags:main.tags, thumb:main.thumbs[0]||main.link, src:g.map(x=>x.id), dur:main.dur});
}
fs.writeFileSync('./work/videos_raw.json',JSON.stringify(V));
const c={};V.forEach(v=>c[v.category]=(c[v.category]||0)+1);
console.log('episodes',V.length,c);
console.log('approx',V.filter(v=>v.approx).map(v=>v.title+' '+v.date));
console.log('fromPost',V.filter(v=>v.fromPost).map(v=>v.title+' '+v.date));
console.log('withSegments',V.filter(v=>v.segments.length).length,'with480',V.filter(v=>v.alts.some(a=>a.label==='480p')).length);
const tc={};V.forEach(v=>{const k=v.category+'|'+v.title;tc[k]=(tc[k]||0)+1});console.log('dupe titles',Object.entries(tc).filter(([k,n])=>n>1&&!/^(Raw|SmackDown|NXT)\|/.test(k)));
