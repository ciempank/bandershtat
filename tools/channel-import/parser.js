// Розбір тексту поста (копія parsePost з js/app.js — якщо міняєш там, онови й тут)
const TIME_RE = /^(\d{1,2}:\d{2}(?::\d{2})?)\s*[—–-]?\s*/;
const IS_MATCH = /[0-9]️?⃣/;
const TAG_RE = /#([\p{L}\p{N}_]+)/gu;
const MONTHS = { 'січ': '01', 'лют': '02', 'берез': '03', 'квіт': '04', 'трав': '05', 'черв': '06', 'лип': '07', 'серп': '08', 'верес': '09', 'жовт': '10', 'листоп': '11', 'груд': '12' };
// вікові позначки каналу: 🟢 10+ · ⚠️ 14+ · 🫦/🔴 16+
const AGE_EMOJI = [[/🔞/u, '18+'], [/🫦|🔴/u, '16+'], [/⚠/u, '14+'], [/🟢/u, '10+']];
function ageNorm(a) {
  a = String(a || '').trim(); if (!a) return '';
  const n = a.match(/\d+\s*\+/); if (n) return n[0].replace(/\s/g, '');
  for (const [re, v] of AGE_EMOJI) if (re.test(a)) return v;
  return a;
}
const AGE_HINT = { '18+': 'тільки для дорослих', '10+': 'без лайки й пошлості', '14+': 'трохи лайки, можливі жорсткі моменти', '16+': 'багато лайки, дорослих висловів або насильства' };
const KEYCAPS = ['0️⃣','1️⃣','2️⃣','3️⃣','4️⃣','5️⃣','6️⃣','7️⃣','8️⃣','9️⃣','🔟'];
const keycap = n => n <= 10 ? KEYCAPS[n] : String(n).split('').map(d => KEYCAPS[+d]).join('');
const VS_RE = /\b(vs\.?|v\.)[\s,]|\s(проти)\s/i;
// службові рядки, які не потрібні на сайті
const JUNK_RE = /віддячити|monobank|gofile\.io|попередній випуск|наступний випуск|^[\s\p{Extended_Pictographic}\p{Regional_Indicator}️‍⃣]+$/iu;
function parsePost(text) {
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const out = { segments: [], desc: [], warn: [], tags: [] };
  if (!lines.length) return out;
  // заголовок: «📕 : #RAW (2026.12.07) 🇺🇦», «🇹🇹 : RAW №619 (04.04.2005) 😀», «🧑‍🔬 : Wrestlepalooza 2026 / Реслпалуза 2026 😀»
  let head = lines[0].replace(/^[^\p{L}\p{N}#]*:\s*/u, '').replace(/[\u{1F1E6}-\u{1F1FF}]/gu, '').replace(/#/g, '').trim();
  const dm = head.match(/\((\d{4})[.\-/](\d{2})[.\-/](\d{2})\)/), de = head.match(/\((\d{2})[.\-/](\d{2})[.\-/](\d{4})\)/);
  if (dm) { out.date = `${dm[1]}-${dm[2]}-${dm[3]}`; head = head.replace(dm[0], '').trim(); }
  else if (de) { out.date = `${de[3]}-${de[2]}-${de[1]}`; head = head.replace(de[0], '').trim(); }
  head = head.replace(/[\s\p{Extended_Pictographic}️‍]+$/u, '').trim();      // емодзі в кінці назви
  const [t, ...sub] = head.split(/\s+\/\s+/);
  out.title = t.replace(/\s+:\s+/g, ': ').replace(/[\s\p{Extended_Pictographic}️‍]+$/u, '').trim();
  if (out.date) out.title += ` — ${out.date.slice(8)}.${out.date.slice(5, 7)}.${out.date.slice(0, 4)}`;
  if (sub.length) out.subtitle = sub.join(' / ').trim();
  const T = out.title.toLowerCase();
  out.category = /smack/.test(T) ? 'SmackDown' : /\braw\b|raw is war/.test(T) ? 'Raw' : /\bnxt\b/.test(T) ? 'NXT' : 'PLE';

  let mn = 0;
  const asMatch = b0 => {                 // «🤩 …», «🟥 …», «2️⃣#…» → «N️⃣ …»
    let body = /\bvs\.?|проти/i.test(b0) ? b0.replace(/[\s;]*[\p{Extended_Pictographic}][\p{Extended_Pictographic}\p{Emoji_Component}️‍\s;]*$/u, '') : b0;
    body = body.replace(/\bvs,\s*/gi, 'vs. ');   // (тіло вже без смайлика в кінці)
    const k = body.match(/^\s*((?:[0-9]️?⃣)+|🔟)\s*/u);
    if (k) return `${keycap(++mn)} ${body.slice(k[0].length)}`;
    const e = body.match(/^\s*[\p{Extended_Pictographic}️‍]+\s*/u);
    if (e && VS_RE.test(body)) return `${keycap(++mn)} ${body.slice(e[0].length)}`;
    // без позначки, але «#А vs/проти #Б» на початку рядка — теж матч
    if (/^#[\p{L}\p{N}_]+.{0,80}?(\bvs\.?|\sпроти)\s+#/u.test(body)) return `${keycap(++mn)} ${body}`;
    return body;
  };
  for (const l of lines.slice(1)) {
    const tm = l.match(TIME_RE);
    if (tm) { out.segments.push(`${tm[1]} — ${asMatch(l.slice(tm[0].length).replace(/^[—–-]\s*/, ''))}`); continue; }
    // «🟥 (5:55) #А vs. #Б» — позначка + час у дужках
    const pt = l.match(/^([\p{Extended_Pictographic}️‍]+)\s*\((\d{1,2}(?::\d{2}){1,2})\)\s*(.+)$/u);
    if (pt) { const t = pt[2].split(':'); while (t.length < 3) t.unshift('0');
      out.segments.push(`${t.map(x => x.padStart(2, '0')).join(':')} — ${asMatch(pt[1] + ' ' + pt[3])}`); continue; }
    if (/^(?:[0-9]️?⃣)+|^🔟/u.test(l) || (/^[\p{Extended_Pictographic}️‍]+\s*\S/u.test(l) && VS_RE.test(l) && !JUNK_RE.test(l))) { out.segments.push(asMatch(l)); continue; }   // матчі без таймкодів
    // «(Royal Rumble Qualifying Match)» одразу після матчу — дописуємо до нього
    const par = l.match(/^\((.+)\)[\s\p{Extended_Pictographic}\p{Emoji_Component}️‍;.,]*$/u);
    if (par && out.segments.length && IS_MATCH.test(out.segments[out.segments.length - 1]) && !/ — [^—]*\bMatch\b[^—]*$/.test(out.segments[out.segments.length - 1])) {
      out.segments[out.segments.length - 1] += ` — ${par[1].trim()}`; continue; }
    if (JUNK_RE.test(l)) continue;
    if (/^(#[\p{L}\p{N}_]+[\s,]*)+$/u.test(l)) { out.tags.push(...l.match(/#[\p{L}\p{N}_]+/gu).map(x => x.slice(1))); continue; }
    // поле: «Назва [емодзі] [:] значення» — двокрапка не обов'язкова
    const lm = l.match(/^([\p{L}][\p{L}\s]*)/u);
    const label = lm ? lm[1].trim().toLowerCase() : '';
    const rawVal = lm ? l.slice(lm[0].length).replace(/^[\s:]+/, '').trim() : '';
    const val = rawVal.replace(/^[\s\p{Extended_Pictographic}️‍:]+/u, '').trim() || rawVal;
    const isField = /^(дата|ведуч|коментатор|якість|дивит|завантаж|одним файлом|рейтинг)/.test(label) && val;
    if (!isField) { out.desc.push(l); continue; }
    if (label.startsWith('дата')) {
      const iso = val.match(/(\d{4})[.\-/](\d{2})[.\-/](\d{2})/), eu = val.match(/(\d{2})[.\-/](\d{2})[.\-/](\d{4})/);
      if (iso) out.date = `${iso[1]}-${iso[2]}-${iso[3]}`;
      else if (eu) out.date = `${eu[3]}-${eu[2]}-${eu[1]}`;
      else if (!out.date) {
        const ym = val.match(/(\d{4})/);
        const mo = Object.keys(MONTHS).find(k => val.toLowerCase().includes(k));
        if (ym && mo) { out.date = `${ym[1]}-${MONTHS[mo]}-01`; out.dateApprox = true; out.warn.push('Точної дати в пості немає — поставив 1-ше число місяця, виправ за потреби.'); }
      }
    } else if (/^(ведуч|коментатор)/.test(label)) out.hosts = val.replace(/#/g, '');
    else if (label.startsWith('якість')) out.quality = val.replace(/#/g, '').split(/\s+/).filter(Boolean).join(' · ');
    else if (/^(дивит|завантаж|одним)/.test(label)) { /* посилання на fex не потрібні */ }
    else if (label.startsWith('рейтинг')) out.age = ageNorm(rawVal);
  }
  // «#StoneCold #SteveAustin» — два хештеги однієї людини підряд → один
  out.segments = out.segments.map(s => s.replace(/#([\p{L}\p{N}_]+)\s+#([\p{L}\p{N}_]+)/gu, (m, x, y) =>
    typeof aliasLow === 'function' && aliasLow(x) === aliasLow(y) ? '#' + y : m));
  if (!out.date) out.warn.push('Не знайшов дату — допиши її в поле date (РРРР-ММ-ДД).');
  return out;
}

module.exports={parsePost,IS_MATCH,TAG_RE};