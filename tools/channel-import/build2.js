const fs=require('fs');const {parsePost,IS_MATCH}=require('./parser.js');
const d=JSON.parse(fs.readFileSync('./work/result.json','utf8'));
const txt=m=>typeof m.text==='string'?m.text:m.text.map(x=>typeof x==='string'?x:x.text||'').join('');
const isHeader=t=>/^[^\n]{0,14}?:\s*\S/.test(t)&&/Дата|Завантажити|Дивитись|Якість|Одним файлом/.test(t) || /^🛜/.test(t)&&/\nШоу/.test(t);
const eps=[],orph=[];let cur=null;
const nm=f=>String(f||'').toLowerCase().replace(/\.(mp4|mkv)$/,'').replace(/\(?(480|720|1080)p\)?|part\s*\d+|[-_ ]\d{1,2}$/g,'').replace(/[^a-zа-яіїєґ0-9]/g,'');
// безпідписне відео — частина попереднього шоу, лише якщо назва файлу схожа (інакше це окремий ролик)
const samePart=(a,b)=>{const x=nm(a.file_name),y=nm(b.file_name);let i=0;while(i<x.length&&x[i]===y[i])i++;return i>=8||(x.length>3&&x===y);};
for(const m of d.messages){ if(m.type!=='message')continue;
  const t=txt(m).trim(), isv=m.media_type==='video_file';
  if(t&&(isv||isHeader(t))){ cur={id:m.id,post:m.date,text:t,parts:isv?[m]:[]}; eps.push(cur); }
  else if(isv&&!t){ if(cur&&(!cur.parts.length||samePart(cur.parts[0],m)))cur.parts.push(m); else {orph.push(m.id); cur=null;} }
  else cur=null;
}
const SQUASH={MONEYINTHEBANK:'Money in the Bank',NXTHEATWAVE:'NXT Heatwave',SaturdayNightMainEvent:"Saturday Night's Main Event",SATURDAYNIGHTMAINEVENT:"Saturday Night's Main Event",
 CrownJewel:'Crown Jewel',EliminationChamber:'Elimination Chamber',RoyalRumble:'Royal Rumble',SurvivorSeries:'Survivor Series',BackLash:'Backlash',BadBlood:'Bad Blood',
 NewYearsEvil:"New Year's Evil",VengeanceDay:'Vengeance Day',RoadBlock:'Roadblock',StandnDeliver:'Stand & Deliver',STANDnDELIVER:'Stand & Deliver','Stand And Deliver':'Stand & Deliver',
 Summerslam:'SummerSlam',Wrestlemania:'WrestleMania',WrestlePalooza:'Wrestlepalooza',StrangerThings:'Stranger Things',BattleGround:'Battleground',ShowDown:'Showdown','Great American Bash':'Great American Bash'};
const fixName=s=>{for(const k in SQUASH)s=s.replace(new RegExp('\\b'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b','g'),SQUASH[k]);return s.replace(/\s{2,}/g,' ').trim();};
const SPECIAL=/Хто вбив WCW|ОЗВУЧЕНО|ВСІ СЕРІЇ|Шлях |Подорожі Стефані|Найкращі матчі|Найкраще за|Режисерська|Інтерв'ю|Реакція|Firefly|Вечір пам|Damian Priest vs Jey Uso|Запис стріму$/i;
const out=[];
for(const e of eps){
  let text=e.text;
  // «🛜 Запис стріму» — справжня шапка в рядку «Шоу …»
  const sh=text.match(/^Шоу\s*([^\n]*:[^\n]*)$/m);
  let stream=false;
  if(/^🛜|^🦠/.test(text)&&sh){ text=sh[1].replace(/^\s*[^:]*?:/,'🎬 :')+'\n'+text.split('\n').slice(1).filter(l=>!/^Шоу/.test(l)).join('\n'); stream=true; }
  const head0=text.split('\n')[0];
  const is480=/\b480p\b/i.test(head0)||(e.parts[0]&&e.parts[0].height<=480&&/480/.test(e.parts[0].file_name||''));
  const clean=text.replace(/^([^\n]*?)\s*📟?\s*\b(480|720|1080)p\b/i,'$1').replace(/^([^\n]*\(\d{4}\.\d{2}\.\d{2})(?!\))/,'$1)');
  const p=parsePost(clean);
  const dur=e.parts.reduce((s,m)=>s+m.duration_seconds,0);
  let cat=p.category, title=fixName(p.title||''), sub=p.subtitle;
  if(/LUCHA UNDERG/i.test(title)){ cat='Lucha Underground'; const n=title.match(/(\d+)\s*епізод\s*(\d+)\s*сезон/); title=n?`Lucha Underground — S${n[2]}E${n[1].padStart(2,'0')}`:title; }
  else if(SPECIAL.test(title)||SPECIAL.test(head0)) cat='Спецвипуски';
  else if(/Головна Подія|Saturday Night's Main Event/.test(title)) cat='PLE';
  else if(/^NXT /.test(title)||/NXT Heatwave/.test(title)) cat='NXT';
  if(dur&&dur<1200&&cat!=='Lucha Underground') cat='Спецвипуски';
  // назва PLE без дати в кінці, але з роком
  if(cat==='PLE'||(cat==='NXT'&&!/^NXT( 2300)? — /.test(title))){
    title=title.replace(/\s+—\s+\d\d\.\d\d\.\d{4}$/,'');
    if(p.date&&!/\b(19|20)\d\d\b/.test(title)&&!/Головна Подія|WrestleMania|Реслманія/i.test(title)) title+=' '+p.date.slice(0,4);
  }
  out.push({id:e.id,post:e.post.slice(0,10),link:(e.parts[0]||{id:e.id}).id,parts:e.parts.map(m=>m.id),head0,title,sub,cat,date:p.date||null,approx:!!p.dateApprox,is480,stream,dur,
    hosts:p.hosts,quality:p.quality,age:p.age,segments:p.segments,desc:p.desc,tags:p.tags,
    h:e.parts.length?e.parts[0].height:0, thumbs:e.parts.filter(m=>m.thumbnail_file_size>0).map(m=>m.id)});
}
fs.writeFileSync('./work/eps2.json',JSON.stringify(out));fs.writeFileSync('./work/orphans.json',JSON.stringify(orph));console.log('orphans',orph.length);
const c={};out.forEach(o=>c[o.cat]=(c[o.cat]||0)+1);console.log(out.length,c);
