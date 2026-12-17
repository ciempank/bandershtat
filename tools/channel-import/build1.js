const fs=require('fs');const {parsePost,IS_MATCH}=require('./parser.js');
const d=JSON.parse(fs.readFileSync('./work/result.json','utf8'));
const txt=m=>typeof m.text==='string'?m.text:m.text.map(x=>typeof x==='string'?x:x.text||'').join('');
const isHeader=t=>/^[^\n]{0,12}?:\s*\S/.test(t)&&/Дата|Завантажити|Дивитись|Якість/.test(t);
const eps=[];let cur=null;
for(const m of d.messages){ if(m.type!=='message')continue;
  const t=txt(m).trim(), isv=m.media_type==='video_file';
  if(t&&(isv||isHeader(t))){ cur={id:m.id,post:m.date,text:t,parts:isv?[m]:[],textOnly:!isv}; eps.push(cur); }
  else if(isv&&!t){ if(cur)cur.parts.push(m); }
  else cur=null;
}
const out=eps.map(e=>{
  let head=e.text.split('\n')[0]; const q=(head.match(/\b(480|720|1080)p\b/i)||[])[1]||(e.parts[0]&&String(e.parts[0].height))||'';
  const clean=e.text.replace(/^([^\n]*?)\s*📟?\s*\b(480|720|1080)p\b/i,'$1');
  const p=parsePost(clean);
  const dur=e.parts.reduce((s,m)=>s+m.duration_seconds,0);
  return {id:e.id,link:(e.parts[0]||{id:e.id}).id,post:e.post.slice(0,10),head,title:p.title,sub:p.subtitle,cat:p.category,date:p.date,approx:!!p.dateApprox,q,dur,nparts:e.parts.length,h:e.parts[0]&&e.parts[0].height,thumbs:e.parts.map(m=>m.id),p};
});
fs.writeFileSync('./work/eps.json',JSON.stringify(out));
console.log(out.length);
const c={};out.forEach(o=>c[o.cat]=(c[o.cat]||0)+1);console.log(c);
console.log('no date',out.filter(o=>!o.date).length,'approx',out.filter(o=>o.approx).length,'short<20m',out.filter(o=>o.dur<1200).length);
