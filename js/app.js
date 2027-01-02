/* =====================================================================
   НАЛАШТУВАННЯ — міняй тут
   ===================================================================== */
const SITE = {
  name: 'WWE Looks',                                   // назва в шапці
  subtitle: 'WWE українською · каталог випусків',      // рядок під назвою
  logo: 'posters/wwelookslogo.webp',             // логотип (пряме посилання)
  channel: 'https://t.me/CCOLooksBot',                 // кнопка «Підписка»
  news: 'https://t.me/TheWWELooks',                    // кнопка «Канал»
  donate: 'https://monobase.com.ua/@wwelooks/donate',  // кнопка «Задонатити»
  newDays: 7,  // скільки днів випуск вважається «НОВЕ»
  goatcounter: 'ciempank',  // лічильник відвідувань: код з GoatCounter (порожньо — вимкнено); цифри — на ciempank.goatcounter.com, на сайті їх не показуємо
  repo: 'ciempank/bandershtat',  // репозиторій GitHub, де лежить сайт (для режиму адміна)
  branch: 'main',
  url: 'https://ciempank.github.io/bandershtat/',     // адреса сайту (для сторінок-прев'ю)
  miniApp: 'https://t.me/BazaLooksBot/based',  // посилання на Mini App — тоді «Поділитися» відкриває сторінку прямо в Telegram (порожньо — посилання на сайт)
};

/* Як правильно писати імена, які не вийде розбити автоматично.
   Хештег #AlexaBliss сам стане «Alexa Bliss», а тут — виключення. */
const NAMES = {
  KyleOReilly: "Kyle O'Reilly", NigelMcGuinness: 'Nigel McGuinness', JessieMcKay: 'Jessie McKay', ShazzaMcKenzie: 'Shazza McKenzie', B3CCA: 'B3CCA', PhilLaFon: 'Phil LaFon', AdamOBrien: "Adam O'Brien", TysonDuPont: 'Tyson DuPont',
  TheMFTs: 'The MFTs', JetSpeed: 'JetSpeed', MxMCollection: 'MxM Collection', LionHOOK: 'LionHOOK', TheDAngeloFamily: "The D'Angelo Family", ProtOkada: 'ProtOkada', TayJay: 'TayJay', MegaProblems: 'MegaProblems', MegaBad: 'MegaBad', SkyFlight: 'SkyFlight', TheWorkHorsemen: 'The WorkHorsemen',
  JeVonEvans: "Je'Von Evans",
  BFab: 'B-Fab',
  '2ColdScorpio': '2 Cold Scorpio',
  Mace: 'Ma.ce',   // у постах #Ma.ce — крапка обриває хештег, tidyText робить з нього #Mace
};

/* Команди / угруповання — у них теж буде сторінка з матчами,
   але в ростері вони окремо, у вкладці «Команди». */
const GROUPS = ['TeamMexico', 'TeamUSA', 'TheBloodline', 'The946', 'FatalInfluence',
  // команди з кардів js/segments-data.js
  'ATownDownUnder', 'AussieOpen', 'AuthorsOfPain', 'AwesomeTruth', 'BangBangGang', 'BestFriends', 'BlackpoolCombatClub', 'BoomAndDoom', 'ElSkyTeam', 'ShaneTaylorPromotions', 'BritishStrongStyle', 'Brodido', 'BulletClubGold', 'CRU', 'ChaseU', 'DIY', 'DivineDominion', 'DonCallisFamily', 'Fraxiom', 'FTR', 'Gallus', 'GatesOfAgony', 'Godwinns', 'GoodBrothers', 'GrizzledYoungVeterans', 'HoundsOfHell', 'HouseOfBlack', 'JerichoAppreciationSociety', 'JetSetRodeo', 'JetSpeed', 'JurassicExpress', 'KingsOfTheBlackThrone', 'LaFaccionIngobernable', 'LegionOfDoom', 'LionHOOK', 'MSK', 'MegaBad', 'MegaProblems', 'MeloDontMiz', 'MogulEmbassy', 'MurderMachines', 'MxMCollection', 'NewCatchRepublic', 'NoQuarterCatchCrew', 'OTM', 'PrivateParty', 'ProtOkada', 'RPGVice', 'Schism', 'SistersOfSin', 'SkyFlight', 'TMDK', 'TayJay', 'TheAcclaimed', 'TheBoys', 'BabesOfWrath', 'TheBrawlingBirds', 'TheConglomeration', 'TheCreedBrothers', 'TheCut', 'TheDAngeloFamily', 'TheDarkOrder', 'TheDeathRiders', 'TheDemand', 'TheDevilsMaskedMen', 'TheDogs', 'TheDyad', 'TheElite', 'TheGoldenElite', 'TheGunns', 'TheHardys', 'TheHurtSyndicate', 'TheInspiration', 'TheIronSavages', 'TheKasperBrothers', 'TheLearningTree', 'TheLuchaBrothers', 'TheMetaFour', 'TheNewLevel', 'TheOpps', 'TheOutrunners', 'TheParagon', 'ThePatriarchy', 'ThePremierAthletes', 'TheRascalz', 'TheRighteous', 'TheSwirl', 'TheUndisputedKingdom', 'TheUnholyUnion', 'TheWay', 'TheWolfDogs', 'TheWorkHorsemen', 'TheYoungBucks', 'TimelessLoveBombs', 'TopFlight', 'TriangleOfMadness', 'TrickMeloGang', 'UnitedEmpire', 'Wrathlander',
  'BulletClubWarDogs', 'CageOfAgony', 'DeathTriangle', 'GoldenLovers', 'HouseOfTorture', 'LosAmericanos', 'LosIngobernablesDeJapon', 'SoCalUncensored', 'StrongHearts', 'TheFratHouse', 'TheGoldenJets', 'TheInfantry', 'TheLethalTwist', 'TheRougeauBrothers', 'TheVendetta', 'TheVonErichs', 'UnboundCo'];

/* Не рестлери: генменеджери, інтерв'юери, коментатори — у ростері окремо, «Інші». */
const STAFF = ['AdamPearce', 'JackieRedmond', 'VicJoseph', 'NickAldis', 'ReneePaquette', 'TonyKhan', 'CathyKelley', 'JeremyBorash', 'TonySchiavone', 'MichaelCole', 'LilianGarcia', 'JoshMathews', 'JoeyStyles', 'JoelGertner', 'KevinKelly', 'MikeTyson'];

/* Картинки поясів (з wwe.com). Ключ — назва титулу як у базі. Можна правити/додавати. */
/* TITLE_IMAGES → js/catalog-data.js */
/* Дизайн пояса за датою (BELT_DESIGNS у catalog-data.js). Нема списку, дати чи картинки — сучасний пояс з TITLE_IMAGES */
const beltFile = (t, x) => x && x.file ? 'posters/titles/' + x.file : TITLE_IMAGES[t];
function beltAt(t, d, ks = []) {             // пояс на день d; ks — чемпіони: в іменних поясів — лише їхній
  const L = (d && BELT_DESIGNS[t]) || [];
  return L.find(x => x.who && x.file && ks.includes(x.who) && x.from <= d && d < x.to) || L.filter(x => !x.who && x.from <= d).pop() || null;
}
function beltsOf(t, spans, k) {              // чемпіонства [[з, до], …] → [[картинка, назви, днів]], від найдовшого
  const L = BELT_DESIGNS[t] || [], own = L.filter(x => x.who === k && x.file), gen = L.filter(x => !x.who), sum = new Map();
  const put = (x, a, b) => { const n = (Date.parse(b) - Date.parse(a)) / 864e5; if (n < 0 || a > b) return; const u = beltFile(t, x), s = sum.get(u) || [u, new Set(), 0]; if (x && x.file) s[1].add(x.name); s[2] += n + .01; sum.set(u, s); };   // .01 — чемпіонство на один день теж рахується
  for (const [a, b] of spans) {
    const cuts = [...new Set([a, b, ...gen.map(x => x.from), ...own.flatMap(x => [x.from, x.to])])].filter(d => d >= a && d <= b).sort();
    if (cuts.length < 2) put(beltAt(t, a, [k]), a, a); else cuts.slice(1).forEach((d, i) => put(beltAt(t, cuts[i], [k]), cuts[i], d));
  }
  return [...sum.values()].sort((x, y) => y[2] - x[2]);
}
const beltImg = (t, cls, u = TITLE_IMAGES[t]) => u ? `<img class="${cls}" src="${esc(u)}" alt="" loading="lazy" onerror="this.remove()">` : '';

/* Фото людей без профілю в базі (персонал, коментатори, нові рестлери). Ключ = хештег. */
/* EXTRA_PHOTOS → js/catalog-data.js */

/* =====================================================================
   РЕСЛЕРИ — профілі (головне джерело — js/catalog-data.js).
   Ключ = хештег без # (як у таймлайні). Усі поля необов'язкові.
   photo  — пряме посилання на фото (вертикальне, 3:4)
   born   — дата народження (вік рахується сам)
   height — зріст, см · weight — вага, кг
   titles — чемпіонства: { 'Назва': кількість }
   awards — досягнення (Royal Rumble, MITB...)
   record — статистика: { рік: [перемоги, поразки, перемоги 1на1, поразки 1на1] }
   cagematch — посилання на профіль на Cagematch · updated — коли оновлено статистику
   ===================================================================== */
/* WRESTLERS → js/catalog-data.js */

/* =====================================================================
   СПИСОК ВІДЕО — щоб додати нове, скопіюй один блок { ... },
   встав у список і заміни дані.

   title       — назва
   subtitle    — друга назва (необов'язково)
   category    — категорія (з неї автоматично робляться фільтри)
   date        — дата у форматі РРРР-ММ-ДД
   poster      — ПРЯМЕ посилання на картинку 16:9 (i.ibb.co/....jpg)
   link        — посилання на пост у Telegram
   hosts       — ведучі через кому (необов'язково)
   quality     — якість, напр. '1080p · 60fps' (необов'язково)
   age         — рейтинг, напр. '16+' (необов'язково)
   description — опис (необов'язково). Новий рядок: \n
   pick        — «Вибір авторів» 🔥: pick: true або pick: 'чому варто глянути'
                 (випуск з'явиться в розділі «Вибір авторів» на головній)
   segments    — таймлайн. Можна вставляти прямо з каналу, з хештегами:
                 '00:04:53 — Матч: #CMPunk vs #SethRollins'
                 Хештеги стануть клікабельними іменами.
   ===================================================================== */
/* VIDEOS → js/catalog-data.js */

/* ---------- Правки з режиму адміна (data.js) ----------
   data.js: window.CAT_DATA = { updatedAt, wrestlers: {Ключ: {поле: значення | null}}, videos: {id: {...}}, videosDeleted: [id] }
   Поверх вбудованих даних: рестлерам міняються лише змінені поля, випуски замінюються/додаються цілком. */
const CAT_LS = 'catDataLocal', ADMIN_LS = 'catAdmin';
const vidOf = v => v.id || ((v.date || 'x') + '-' + hash(v.title || '').toString(36));
const CAT = (() => {
  let d = window.CAT_DATA || null;
  try { const loc = JSON.parse(localStorage.getItem(CAT_LS) || 'null'); if (loc && (!d || (loc.updatedAt || 0) > (d.updatedAt || 0))) d = loc; } catch (e) {}
  d = d || {};
  return { updatedAt: d.updatedAt || 0, wrestlers: d.wrestlers || {}, videos: d.videos || {}, videosDeleted: d.videosDeleted || [], schedule: d.schedule, shows: d.shows || {}, arenas: d.arenas || {}, cities: d.cities || {}, stories: d.stories || {}, best: d.best || {} };   // новий розділ data.js — дописати й сюди, інакше правки з адмінки зберігаються, але не видно
})();
/* Випуски з videos.js: вбудовані вище мають пріоритет (там постери й оцінки), з імпорту до них дописуємо лише 480p і тривалість */
const tgPost = l => ((String(l || '').match(/\/(\d+)\/?$/) || [])[1] || '');
// пост = канал + номер: однакові номери в різних каналах (приватний і FreeWWELooks) — різні пости
const tgKey = l => (String(l || '').match(/t\.me\/(?:c\/)?([^/?#]+)\/(\d+)\/?$/) || []).slice(1).join('/');
// те саме шоу — той самий пост або та сама категорія й дата. showFinder(list) → x => перший такий випуск у list (через Map: порівнювати кожен з кожним на телефоні — третина секунди)
function showFinder(list) {
  const at = new Map(), put = (k, i) => { if (!at.has(k)) at.set(k, i); };
  const keys = v => { const p = tgKey(v.link); return [p && 'p|' + p, v.date && `d|${v.category}|${v.date}`].filter(Boolean); };
  list.forEach((v, i) => keys(v).forEach(k => put(k, i)));
  return x => { const n = keys(x).map(k => at.get(k)).filter(i => i !== undefined); return n.length ? list[Math.min(...n)] : undefined; };
}
// автообкладинка: posters/t/<номер поста>.webp (якщо файлу нема — показується кольорова заглушка)
const POSTER_AUTO_DIR = 'posters/t/';
// PPV AEW — за назвою (правка з адмінки замінює випуск цілком, тож поле ppv з імпорту може зникнути). Grand Slam — ТВ-спецвипуск, не PPV.
const AEW_PPV_RE = /^(Double or Nothing|All In|All Out|WrestleDream|Full Gear|Worlds End|Revolution|Dynasty|Wrestle Dynasty|Forbidden Door|Redemption)\b/;
const isPPV = v => !!v.ppv || (v.category === 'AEW' && AEW_PPV_RE.test(v.title || ''));
const autoPoster = x => /\/c\/2154937311\//.test(x.link || '') ? POSTER_AUTO_DIR + tgPost(x.link) + '.webp'   // приватний канал
  : /\/c\/3010870480\//.test(x.link || '') ? 'posters/aew/' + tgPost(x.link) + '.webp' : '';                   // AEW «Елітняк»: posters/aew/<номер поста>.webp
(function mergeImported(list) {
  if (!Array.isArray(list)) return;
  const same = showFinder(VIDEOS.slice());
  for (const x of list) {
    const o = same(x);
    if (o) { if (!o.extraLinks && x.extraLinks) o.extraLinks = x.extraLinks; if (!o.dur && x.dur) o.dur = x.dur; if (!o.thumb) o.thumb = x.thumb;
      if (!o.poster) o.poster = autoPoster(x); continue; }
    if (!x.poster) x.poster = autoPoster(x);
    VIDEOS.push(x);
  }
})(window.CAT_VIDEOS);
/* Колишні описки в іменах (виправлено 19.12.2026): старий ключ → [правильний ключ, правильне ім'я].
   WRESTLERS уже під новими ключами, але правки з адмінки в data.js (фото) лежать під старими — цей блок переносить їх на нові. */
const KEY_FIX = {
  KenShemrock: ['KenShamrock', 'Ken Shamrock'], LeonSlather: ['LeonSlater', 'Leon Slater'], MachiManRandySavage: ['MachoManRandySavage', 'Macho Man Randy Savage'],
  Cesaro: ['ClaudioCastagnoli', 'Claudio Castagnoli'],   // нинішнє ім'я; у кардах WWE лишається «Cesaro» (NAME_ALIASES)
};
for (const old in KEY_FIX) {
  const [k, name] = KEY_FIX[old];
  if (WRESTLERS[old]) { if (!WRESTLERS[k]) WRESTLERS[k] = { ...WRESTLERS[old], name }; delete WRESTLERS[old]; }
  if (CAT.wrestlers[old]) { CAT.wrestlers[k] = { ...CAT.wrestlers[old], ...(CAT.wrestlers[k] || {}) }; delete CAT.wrestlers[old]; }
  for (const n in UA_NAMES) UA_NAMES[n] = Array.isArray(UA_NAMES[n]) ? UA_NAMES[n].map(x => x === old ? k : x) : UA_NAMES[n] === old ? k : UA_NAMES[n];
  if (typeof YOUNG === 'object') for (const id in YOUNG) { const t = YOUNG[id]; t.held = t.held.map(x => x === old ? k : x); t.top.forEach(x => { if (x[1] === old) x[1] = k; }); }
  if (typeof TITLE_PEOPLE === 'object') for (const n in TITLE_PEOPLE) if (TITLE_PEOPLE[n][0] === old) TITLE_PEOPLE[n][0] = k;
}
for (const k in WRESTLERS) { const r = RELATIONS[WRESTLERS[k].name]; if (r && !WRESTLERS[k].links) WRESTLERS[k].links = r; }   // «Родина та зв'язки»
const BUILTIN_W = {};   // як було до правок — щоб у правці зберігати лише різницю
(function applyCat(D) {
  for (const k in D.wrestlers) {
    const p = D.wrestlers[k];
    if (WRESTLERS[k]) BUILTIN_W[k] = JSON.parse(JSON.stringify(WRESTLERS[k]));
    if (!p || p._delete) { delete WRESTLERS[k]; continue; }
    const w = WRESTLERS[k] || (WRESTLERS[k] = { name: k, photo: '' });
    for (const f in p) { if (p[f] === null) delete w[f]; else w[f] = p[f]; }
  }
  const del = new Set(D.videosDeleted);
  for (let i = VIDEOS.length - 1; i >= 0; i--) {
    const id = vidOf(VIDEOS[i]);
    if (del.has(id)) VIDEOS.splice(i, 1);
    else if (D.videos[id]) VIDEOS[i] = { ...D.videos[id], id };
  }
  const have = new Set(VIDEOS.map(vidOf));
  for (const id in D.videos) if (!have.has(id) && !del.has(id)) VIDEOS.unshift({ ...D.videos[id], id });
  // чернетка (draft) — випуск, який ще не виклали: бачать лише адміни; глядачам її немає ніде (списки, профілі, рейтинги, пошук)
  if (!(adminCfg() || {}).token) for (let i = VIDEOS.length - 1; i >= 0; i--) if (VIDEOS[i].draft) VIDEOS.splice(i, 1);
  // випуск, доданий вручну через адмінку, важливіший за автоматично перенесений
  const same = showFinder(VIDEOS.filter(v => !v._imp));
  for (let i = VIDEOS.length - 1; i >= 0; i--) { const x = VIDEOS[i], o = x._imp && same(x);
    if (o) {
      if (!o.extraLinks && x.extraLinks) o.extraLinks = x.extraLinks; if (!o.dur && x.dur) o.dur = x.dur;
      VIDEOS.splice(i, 1); } }
})(CAT);

/* =====================================================================
   Далі код — чіпати не обов'язково
   ===================================================================== */
const tg = window.Telegram && window.Telegram.WebApp;
const inTelegram = !!(tg && tg.platform && tg.platform !== 'unknown');
if (inTelegram) {
  tg.ready(); tg.expand();
  // ПК-версія Telegram відкриває застосунок вузьким вікном — даємо кнопку «на весь екран»
  try {
    const desk = ['tdesktop', 'macos', 'weba', 'webk', 'web', 'unigram'].includes(tg.platform);
    if (desk && tg.requestFullscreen && tg.isVersionAtLeast && tg.isVersionAtLeast('8.0')) {
      const b = document.getElementById('fsBtn'); b.hidden = false;
      let upd = () => { b.textContent = tg.isFullscreen ? '🗗' : '⛶'; b.title = tg.isFullscreen ? 'Звичайне вікно' : 'На весь екран';
        const t = ((tg.safeAreaInset || {}).top || 0) + ((tg.contentSafeAreaInset || {}).top || 0);
        document.documentElement.style.setProperty('--tg-top', (tg.isFullscreen && innerWidth < 1480 ? t : 0) + 'px'); };   // від 1480px кнопки Telegram у кутах, вміст по центру — відступ не потрібен
      addEventListener('resize', () => upd());
      b.addEventListener('click', () => { tg.isFullscreen ? tg.exitFullscreen() : tg.requestFullscreen(); });
      /* Telegram Desktop (Windows / Linux / macOS): широка невисока кнопка внизу поверх сайту, поки вікно не на весь екран.
         Розмір вікна сайт задати не може (у Mini App API такого методу нема) — лише справжній fullscreen. Хрестик ховає її до кінця сесії. */
      let bar = null;
      if (['tdesktop', 'macos'].includes(tg.platform)) {
        bar = document.createElement('div'); bar.className = 'fs-bar';
        bar.innerHTML = `<button class="fs-go" type="button"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>Відкрити на весь екран</button><button class="fs-x" type="button" title="Сховати" aria-label="Сховати"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
        document.body.appendChild(bar);
        bar.querySelector('.fs-go').addEventListener('click', () => tg.requestFullscreen());
        bar.querySelector('.fs-x').addEventListener('click', () => { try { sessionStorage.setItem('fsBarOff', '1'); } catch (e) {} upd(); });
      }
      const upd0 = upd;
      upd = () => { upd0(); if (!bar) return; let off = false; try { off = sessionStorage.getItem('fsBarOff') === '1'; } catch (e) {}
        const show = !tg.isFullscreen && !off; bar.hidden = !show; document.body.classList.toggle('has-fsbar', show); };
      tg.onEvent('fullscreenChanged', upd); tg.onEvent('contentSafeAreaChanged', upd); tg.onEvent('safeAreaChanged', upd); upd();
    }
  } catch (e) {}
  // відкрили за посиланням «Поділитися» (…?startapp=v-…) — одразу на ту сторінку
  // (Telegram кладе в адресу свої параметри «#tgWebAppData=…», тож порожньою вона не буває — їх замінюємо)
  try {
    const raw = location.hash + '&' + location.search, m = raw.match(/tgWebAppStartParam=([A-Za-z0-9_-]+)/);
    const sp = (tg.initDataUnsafe && tg.initDataUnsafe.start_param) || (m && m[1]);
    if (sp && (!location.hash || /^#tgWebApp/.test(location.hash))) history.replaceState(null, '', location.pathname + location.search.replace(/[?&]tgWebApp[^&]*/g, '') + '#' + sp);
  } catch (e) {}
  // щоб свайп по списку не згортав застосунок (Telegram 7.7+)
  try { if (tg.isVersionAtLeast && tg.isVersionAtLeast('7.7') && tg.disableVerticalSwipes) tg.disableVerticalSwipes(); } catch (e) {}
}

const $ = id => document.getElementById(id);
/* ---------- Брендування ---------- */
$('siteTitle').textContent = SITE.name;
$('splashName').textContent = SITE.name;
if (SITE.logo) {
  $('siteLogo').src = $('splashLogo').src = SITE.logo;
  $('splashName').hidden = true;
  $('splashLogo').addEventListener('error', () => { $('splashName').hidden = false; });
  $('siteLogo').onerror = () => $('siteLogo').remove();
  $('siteLogo').onload = () => $('homeLink').classList.add('has-logo');
  $('splashLogo').onerror = () => $('splashLogo').remove();
  const fav = document.createElement('link'); fav.rel = 'icon'; fav.href = SITE.logo; document.head.appendChild(fav);
} else { $('siteLogo').remove(); $('splashLogo').remove(); }
if (SITE.channel) $('chanBtn').href = SITE.channel; else $('chanBtn').remove();
if (SITE.news) $('newsBtn').href = SITE.news; else $('newsBtn').remove();
if (SITE.donate) $('donBtn').href = SITE.donate; else $('donBtn').remove();
$('footer').innerHTML = `
  <div class="f-in">
    ${SITE.logo ? `<img src="${esc(SITE.logo)}" alt="" onerror="this.remove()">` : ''}
    <div><b>${esc(SITE.name)}</b><br><span>Переклад і озвучення · ${new Date().getFullYear()}</span></div>
    <div class="f-links">
      ${SITE.news ? `<a href="${esc(SITE.news)}" target="_blank" rel="noopener">📢 Канал</a>` : ''}
      ${SITE.donate ? `<a href="${esc(SITE.donate)}" target="_blank" rel="noopener">💛 Підтримати проєкт</a>` : ''}
      ${SITE.channel ? `<a href="${esc(SITE.channel)}" target="_blank" rel="noopener">⭐ Підписка</a>` : ''}
    </div>
  </div>`;
// у Telegram відкриваємо посилання «рідними» способами
document.addEventListener('click', e => {
  if (!inTelegram) return;
  const a = e.target.closest('#chanBtn, #newsBtn, #donBtn, footer a:not(.f-admin)'); if (!a) return;
  e.preventDefault();
  /^https:\/\/t\.me\//.test(a.href) ? tg.openTelegramLink(a.href) : tg.openLink(a.href);
});
// стискання верхньої плашки при гортанні
// Стискання міняє висоту плашки, а з нею й висоту сторінки. Щоб вона не «смикалась» туди-сюди:
// 1) різні пороги на стискання і розгортання (гістерезис);
// 2) на короткій сторінці не стискаємо взагалі — інакше після стискання прокрутка «зникає» і плашка розгортається знову;
// 3) поки йде анімація, нові перемикання ігноруємо.
(() => {
  const bar = $('topbar');
  let on = false, lock = 0, delta = 60; const phone = matchMedia('(max-width: 600px)');
  const upd = () => {
    if (Date.now() < lock) return;
    const y = window.scrollY, room = document.documentElement.scrollHeight - innerHeight;
    const want = !phone.matches && (on ? y > 4 : (y > 90 && room - delta > 140));      // телефон: шапка лише на «Головній» і їде разом зі сторінкою
    if (want === on) return;
    const h0 = bar.offsetHeight;
    on = want; bar.classList.toggle('compact', on);
    lock = Date.now() + 320;
    if (on) setTimeout(() => { if (on) delta = Math.max(40, h0 - bar.offsetHeight); }, 330);
  };
  window.addEventListener('scroll', upd, { passive: true });
  window.addEventListener('resize', upd, { passive: true });
  upd();
})();
// заставка
const hideSplash = () => $('splash').classList.add('gone');
setTimeout(hideSplash, 700);
window.addEventListener('load', () => setTimeout(hideSplash, 300));
document.title = SITE.name;

const grid = $('grid'), empty = $('empty'), search = $('search'), detail = $('detail');

function hash(s) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); }
function esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function decHash(h) { try { return decodeURIComponent(h); } catch (e) { return h; } }   // зіпсоване посилання (обрізане «%D0») — не помилка, просто нічого не знайдеться
function fmtDate(d) { if (!d) return ''; const [y, m, day] = d.split('-'); return `${day}.${m}.${y}`; }
const MONTHS_LOW = ['січень', 'лютий', 'березень', 'квітень', 'травень', 'червень', 'липень', 'серпень', 'вересень', 'жовтень', 'листопад', 'грудень'];
const vDate = v => v.dateApprox && v.date ? `${MONTHS_LOW[+v.date.slice(5, 7) - 1]} ${v.date.slice(0, 4)}` : fmtDate(v.date);
const fmtDur = s => { if (!s) return ''; const h = Math.floor(s / 3600), m = Math.round(s % 3600 / 60); return h ? `${h} год ${m} хв` : `${m} хв`; };
function plural(n, one, few, many) {
  const a = n % 10, b = n % 100;
  if (a === 1 && b !== 11) return one;
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return few;
  return many;
}
const pEp = n => plural(n, 'випуск', 'випуски', 'випусків');
const palettes = [['#e23b3b','#5a0f1a'],['#3b6ee2','#0f1f5a'],['#e2a83b','#5a3a0f'],['#8a3be2','#2c0f5a'],['#2fb87a','#0f4a32'],['#e23b9a','#5a0f3c']];
const grad = s => { const [a, b] = palettes[hash(s) % palettes.length]; return `linear-gradient(160deg,${a},${b})`; };

/* ---------- Рестлери та імена ---------- */
const TAG_RE = /#([\p{L}\p{N}_]+)/gu;
/* Склад команд: матч, де в карді лише назва команди, зараховується й учасникам (кому ще не зарахований з того ж рядка).
   Учасник — ключ профілю або [ключ, з дати, до дати, роль] (порожньо — без межі; з роллю, напр. «менеджерка», — лише поява, не матч). Команди зі складом, що часто мінявся, сюди не вносимо. */
const TEAMS = {
  TheUsos: ['JeyUso', 'JimmyUso'], TheStreetProfits: ['AngeloDawkins', 'MontezFord'], TheNewDay: ['KofiKingston', 'XavierWoods', ['BigE', '', '2022-03-12']],
  DudleyBoyz: ['BubbaRayDudley', 'DVonDudley'], LosGarza: ['Angel', 'Berto'], TheBashamBrothers: ['DannyBasham', 'DougBasham'],
  LaResistance: ['RobertConway', 'SylvainGrenier'], TheWarRaiders: ['Erik', 'Ivar'],   // і Viking Raiders (псевдонім)
  MotorCityMachineGuns: ['AlexShelley', 'ChrisSabin'], Headbangers: ['Mosh', 'Thrasher'], AlphaAcademy: ['ChadGable', 'Otis'],
  BellaTwins: ['BrieBella', 'NikkiBella'], TheIrresistibleForces: ['LashLegend', 'NiaJax'], KabukiWarriors: ['Asuka', 'KairiSane'],
  PrettyDeadly: ['EltonPrince', 'KitWilson'], TheBrawlingBrutes: ['Butch', 'RidgeHolland'], NewAgeOutlaws: ['RoadDogg', 'BillyGunn'],
  IndusSher: ['Sanga', 'VeerMahaan'], CageNCope: ['Edge', 'ChristianCage'], LOD2000: ['RoadWarriorAnimal', 'RoadWarriorHawk'],
  TheShield: ['SethRollins', 'RomanReigns', 'JonMoxley'],
  OTM: ['BroncoNima', 'LucienPrice', ['JaidaParker', '2024-01-09', '', 'менеджерка']],
  // 29.12.2026, за картами каталогу: сталі команди
  AussieOpen: ['MarkDavis', 'KyleFletcher'], AuthorsOfPain: ['Akam', 'Rezar'], ATownDownUnder: ['AustinTheory', 'GraysonWaller'], AwesomeTruth: ['TheMiz', 'RTruth'],
  BestFriends: ['ChuckTaylor', 'TrentBeretta'], BoomAndDoom: ['BigBoomAJ', 'QTMarshall'], BritishStrongStyle: ['RayoAmericano', 'BravoAmericano'], Brodido: ['BrodyKing', 'Bandido'],
  CRU: ['ActionAndretti', 'LioRush'], DIY: ['JohnnyGargano', 'TommasoCiampa'], DivineDominion: ['MeganBayne', 'LenaKross'], Fraxiom: ['Axiom', 'NathanFrazer'],
  FTR: ['DaxHarwood', 'CashWheeler'], GatesOfAgony: ['BishopKaun', 'ToaLiona'], Godwinns: ['HenryOGodwinn', 'Mideon'], GoodBrothers: ['LukeGallows', 'KarlAnderson'],
  GrizzledYoungVeterans: ['ZackGibson', 'JamesDrake'], HoundsOfHell: ['BrodyKing', 'BuddyMatthews'], JetSetRodeo: ['AdamPage', 'MikeBailey', 'KevinKnight'],
  JetSpeed: ['MikeBailey', 'KevinKnight'], JurassicExpress: ['JackPerry', 'Luchasaurus'], KingsOfTheBlackThrone: ['AleisterBlack', 'BrodyKing'],
  LegionOfDoom: ['RoadWarriorHawk', 'RoadWarriorAnimal'], LionHOOK: ['ChrisJericho', 'HOOK'], MSK: ['DezmondXavier', 'ZacharyWentz'], MegaBad: ['MeganBayne', 'PenelopeFord'],
  MegaProblems: ['MeganBayne', 'MarinaShafir'], MeloDontMiz: ['CarmeloHayes', 'TheMiz'], MurderMachines: ['LanceArcher', 'BrianCage'], MxMCollection: ['Mansoor', 'MasonMadden'],
  NewCatchRepublic: ['RayoAmericano', 'BravoAmericano'], PrivateParty: ['IsiahKassidy', 'MarqQuen'], ProtOkada: ['KyleFletcher', 'KazuchikaOkada'], RPGVice: ['TrentBeretta', 'RockyRomero'],
  SistersOfSin: ['JuliaHart', 'SkyeBlue'], TayJay: ['TayMelo', 'AnnaJay'], TheAcclaimed: ['MaxCaster', 'AnthonyBowens'], TheBoys: ['BrandonTate', 'BrentTate'],
  BabesOfWrath: ['WillowNightingale', 'HarleyCameron'], TheBrawlingBirds: ['JamieHayter', 'AlexWindsor'], TheCreedBrothers: ['DrewKasper', 'JacobKasper'],
  TheKasperBrothers: ['DrewKasper', 'JacobKasper'], LosAmericanosHermanos: ['DrewKasper', 'JacobKasper'], TheDemand: ['Ricochet', 'BishopKaun', 'ToaLiona'],
  TheDyad: ['RipFowler', 'JaggerReid'], TheGunns: ['AustinGunn', 'ColtenGunn'], TheHardys: ['MattHardy', 'JeffHardy'], TheInspiration: ['CassieLee', 'JessieMcKay'],
  TheLuchaBrothers: ['Penta', 'ReyFenix'], TheNewLevel: ['KofiKingston', 'XavierWoods'], TheOutrunners: ['TruthMagnum', 'TurboFloyd'], TheRighteous: ['Dutch', 'Vincent'],
  TheSwirl: ['BlakeChristian', 'LeeJohnson'], TheLethalTwist: ['JayLethal', 'BlakeChristian', 'LeeJohnson'], TheUnholyUnion: ['AlbaFyre', 'IslaDawn'],
  TheWay: ['CandiceLeRae', 'IndiHartwell'], TheWolfDogs: ['BronBreakker', 'BaronCorbin'], TheWorkHorsemen: ['AnthonyHenry', 'JDDrake'], TheYoungBucks: ['MattJackson', 'NickJackson'],
  TimelessLoveBombs: ['ToniStorm', 'MinaShirakawa'], TopFlight: ['DanteMartin', 'DariusMartin'], TriangleOfMadness: ['Thekla', 'JuliaHart', 'SkyeBlue'],
  TrickMeloGang: ['TrickWilliams', 'CarmeloHayes'], Wrathlander: ['KrisStatlander', 'HarleyCameron'], GoldenLovers: ['KennyOmega', 'KotaIbushi'],
  TheGoldenJets: ['ChrisJericho', 'KennyOmega'], TheInfantry: ['ShawnDean', 'CarlieBravo'], TheVendetta: ['DeonnaPurrazzo', 'TayaValkyrie'],
  TheVonErichs: ['MarshallVonErich', 'RossVonErich'], StrongHearts: ['CIMA', 'THawk', 'ElLindaman'], SoCalUncensored: ['ChristopherDaniels', 'FrankieKazarian', 'ScorpioSky'],
  DeathTriangle: ['PAC', 'Penta', 'ReyFenix'], CageOfAgony: ['BrianCage', 'BishopKaun', 'ToaLiona'], TeamMexico: ['ReyMysterio', 'Penta', 'ReyFenix', 'DragonLee', 'ElGrandeAmericano'],
  TeamUSA: ['CMPunk', 'CodyRhodes', 'SethRollins', 'LAKnight', 'JeVonEvans'], LosLotharios: ['Angel', 'Berto'], MNM: ['JohnMorrison', 'JoeyMercury', ['Melina', '', '', 'менеджерка']],
  TheHeartThrobs: ['Antonio', 'Romeo'], TheBodyDonnas: ['ChrisCandido', 'TomPrichard'], MenOnAMission: ['Mabel', 'Mo'], TheQuebecers: ['JacquesRougeau', 'Pierre'], TooMuch: ['BrianChristopher', 'Scotty2Hotty'],
  TheMidnightExpress: ['BartGunn', 'HardcoreHolly'], APA: ['RonSimmons', 'JohnBradshawLayfield'], UltraNueva: ['NoamDar', 'RomeoMoreno'], DavisnDoyle: ['MarkDavis', 'JakeDoyle'],
  TheVaudevillains: ['AidenEnglish', 'SimonGotch'],
};
/* Угруповання, де склад мінявся або виступають не всі: склад лише показуємо на сторінці, матчі й появи учасникам НЕ зараховуємо */
const STABLES = {
  TheBloodline: ['RomanReigns', 'JimmyUso', 'JeyUso', 'SoloSikoa', 'JacobFatu', 'TamaTonga', 'TongaLoa', ['SamiZayn', '', '2023-01-28'], ['PaulHeyman', '', '', 'менеджер']],
  TheJudgmentDay: ['DominikMysterio', 'JDMcDonagh', 'LivMorgan', 'RaquelRodriguez', 'RoxannePerez', 'FinnBalor', ['DamianPriest', '', '2024-08-03'], ['RheaRipley', '', '2024-08-03'], ['Edge', '', '2022-06-06'], 'Carlito'],
  DamageCTRL: ['IYOSKY', 'KairiSane', 'Asuka', 'DakotaKai', ['Bayley', '', '2024-02-02'], 'NikkiCross'], Imperium: ['Gunther', 'ElGrandeAmericano', 'GiovanniVinci'],
  LWO: ['ReyMysterio', 'ZelinaVega', 'DragonLee', 'CruzDelToro', 'JoaquinWilde', 'Carlito', ['SantosEscobar', '', '2023-11-10']],
  DGenerationX: ['ShawnMichaels', 'TripleH', 'Chyna', 'RoadDogg', 'BillyGunn', 'XPac'], LegadoDelFantasma: ['SantosEscobar', 'Angel', 'Berto', 'ZelinaVega', 'JoaquinWilde', 'CruzDelToro'],
  TheWyattSicks: ['UncleHowdy', 'ErickRowan', 'DexterLumis', 'JoeGacy', 'NikkiCross'],
  TheVision: ['BronBreakker', 'BronsonReed', 'AustinTheory', 'LoganPaul', ['PaulHeyman', '', '', 'менеджер'], ['SethRollins', '', '2025-10-13']],
  TheOC: ['AJStyles', 'LukeGallows', 'KarlAnderson', 'Michin'], TheClub: ['AJStyles', 'LukeGallows', 'KarlAnderson'], HitRow: ['AshanteAdonis', 'TopDolla', 'BFab'],
  TheMFTs: ['SoloSikoa', 'TamaTonga', 'TallaTonga', 'JCMateo', 'TongaLoa'], AmericanMade: ['ChadGable', 'DrewKasper', 'JacobKasper', 'IvyNile'],
  MaximumMaleModels: ['Mace', 'Mansoor', 'MaxxineDuprie', 'LAKnight'], The946: ['CarmeloHayes', 'CruzMontana', 'BroncoNima', 'LucienPrice', 'RoyceKeys', 'JaidaParker'],
  FatalInfluence: ['JacyJayne', 'FallonHenley', 'LaineyReid', 'JazmynNyx'], LosAmericanos: ['ElGrandeAmericano', 'RayoAmericano', 'BravoAmericano'],
  ToxicAttraction: ['MandyRose', 'GigiDolin', 'JacyJayne'], VanityProject: ['JacksonDrake', 'BradBaylor', 'RickySmokes'], DisciplesOfApocalypse: ['Crush', 'Chainz', '8Ball', 'Skull'],
  TheOddities: ['Earthquake', 'Kurrgan', 'LunaVachon'], TheLeagueOfNations: ['Sheamus', 'AlbertoDelRio', 'Rusev', 'WadeBarrett'],
  TheWyattFamily: ['BrayWyatt', 'LukeHarper', 'ErickRowan', 'BraunStrowman'], Legacy: ['RandyOrton', 'CodyRhodes', 'TedDiBiase'], TheCrew: ['CortezCastro', 'MrCisco', 'Bael'],
  ChaseU: ['AndreChase', 'DukeHudson', 'TheaHail', 'RileyOsborne', 'JacyJayne'], Gallus: ['JoeCoffey', 'MarkCoffey', 'Wolfgang'],
  NoQuarterCatchCrew: ['CharlieDempsey', 'DamonKemp', 'MylesBorne', 'DrewGulak'], Schism: ['JoeGacy', 'RipFowler', 'JaggerReid', 'Ava'],
  TheDAngeloFamily: ['TonyDAngelo', 'ChanningLorenzo', 'LucaCrusifino', 'AdrianaRizzo'], TheMetaFour: ['NoamDar', 'OroMensah', 'LashLegend', 'JakaraJackson'],
  BangBangGang: ['JayWhite', 'JuiceRobinson', 'AustinGunn', 'ColtenGunn', 'AceAustin'], BulletClubGold: ['JayWhite', 'JuiceRobinson', 'AustinGunn', 'ColtenGunn'],
  BulletClubWarDogs: ['DavidFinlay', 'GabeKidd', 'ClarkConnors', 'DrillaMoloney', 'RobbieX'], BlackpoolCombatClub: ['JonMoxley', 'ClaudioCastagnoli', 'WheelerYuta', 'DanielBryan', 'PAC'],
  ElSkyTeam: ['Mistico', 'MascaraDorada', 'Neon'], ShaneTaylorPromotions: ['ShaneTaylor', 'LeeMoriarty', 'CarlieBravo', 'ShawnDean', 'AnthonyOgogo', 'TrishAdora'],
  DonCallisFamily: [['DonCallis', '', '', 'менеджер'], 'KonosukeTakeshita', 'KyleFletcher', 'KazuchikaOkada', 'JoshAlexander', 'MarkDavis', 'Hechicero', 'LanceArcher', 'BrianCage', 'TrentBeretta', 'RockyRomero', 'KevinKnight', 'JakeDoyle', 'Wardlow', 'AndradeElIdolo', 'ElClon', 'WillOspreay', 'RoyceKeys', 'SammyGuevara'],
  HouseOfBlack: ['AleisterBlack', 'BrodyKing', 'BuddyMatthews', 'JuliaHart'], HouseOfTorture: ['SHO', 'YoshinobuKanemaru'],
  JerichoAppreciationSociety: ['ChrisJericho', 'SammyGuevara', 'DanielGarcia', 'JakeHager', 'MattMenard', 'AngeloParker', 'AnnaJay', 'TayMelo'],
  LaFaccionIngobernable: ['Rush', 'Dralistico', 'TheBeastMortos', 'PrestonVance'], LosIngobernablesDeJapon: ['TetsuyaNaito', 'Kyoki', 'ShingoTakagi', 'YotaTsuji', 'Titan'],
  MogulEmbassy: ['SwerveStrickland', 'ARFox', 'BrianCage', 'BishopKaun', 'ToaLiona', ['PrinceNana', '', '', 'менеджер']],
  SkyFlight: ['ScorpioSky', 'DanteMartin', 'DariusMartin', 'ZaydaSteel', 'MattSydal', 'ChristopherDaniels'],
  TMDK: ['ZackSabreJr', 'ShaneHaste', 'MikeyNicholls', 'BadDudeTito', 'KoseiFujita'],
  TheConglomeration: ['OrangeCassidy', 'MarkBriscoe', 'KyleOReilly', 'RoderickStrong', 'TomohiroIshii', 'Hologram'],
  TheCut: ['JayWhite', 'DavidFinlay', 'ClarkConnors', 'AustinGunn', 'ColtenGunn', 'AceAustin'], TheDarkOrder: ['EvilUno', 'AlexReynolds', 'JohnSilver'],
  TheDeathRiders: ['JonMoxley', 'ClaudioCastagnoli', 'WheelerYuta', 'PAC', 'MarinaShafir', 'DanielGarcia', 'GabeKidd'],
  TheDevilsMaskedMen: ['AdamCole', 'RoderickStrong', 'MattTaven', 'MikeBennett', 'Wardlow'], TheDogs: ['DavidFinlay', 'GabeKidd', 'ClarkConnors'],
  TheElite: ['KennyOmega', 'MattJackson', 'NickJackson', 'AdamPage', 'KazuchikaOkada', 'JackPerry'], TheGoldenElite: ['KennyOmega', 'MattJackson', 'NickJackson', 'AdamPage', 'KotaIbushi'],
  TheHurtSyndicate: ['BobbyLashley', 'SheltonBenjamin', 'MVP', 'MJF'], TheIronSavages: ['Boulder', 'Bronson', 'JackedJameson'], TheLearningTree: ['ChrisJericho', 'BigCass', 'BryanKeith'],
  TheOpps: ['SamoaJoe', 'KatsuyoriShibata', 'RoyceKeys', 'HOOK', 'AnthonyBowens', 'ActionAndretti'], TheParagon: ['AdamCole', 'KyleOReilly', 'RoderickStrong'],
  ThePatriarchy: ['ChristianCage', 'NickWayne', 'Luchasaurus', 'KipSabian', 'MotherWayne'],
  ThePremierAthletes: ['TonyNese', 'AriyaDaivari', 'JoshWoods', ['MarkSterling', '', '', 'менеджер']], TheRascalz: ['DezmondXavier', 'ZacharyWentz', 'TreyMiguel', 'MyronReed'],
  TheUndisputedKingdom: ['AdamCole', 'RoderickStrong', 'KyleOReilly', 'MattTaven', 'MikeBennett', 'Wardlow'], TheFratHouse: ['ColeKarter', 'GriffGarrison', 'PrestonVance', 'JackedJameson'],
  UnitedEmpire: ['WillOspreay', 'GreatOKhan', 'JCMateo', 'HENARE', 'FrancescoAkira', 'CallumNewman', 'AndradeElIdolo'], UnboundCo: ['ShingoTakagi', 'Titan'],
};
Object.assign(TEAMS, STABLES);
/* Профіль команди, створений в адмінці (фото, дебют, бренд), — не рестлер: забираємо його з WRESTLERS, щоб не потрапляв у ростер, рейтинги й порівняння */
const TEAM_INFO = {};
for (const k in WRESTLERS) { const m = WRESTLERS[k].team; if (Array.isArray(m) && m.length) TEAMS[k] = m; }   // поле «Склад команди» з адмінки: робить профіль командою або замінює склад вище
for (const k of [...GROUPS, ...Object.keys(TEAMS)]) if (WRESTLERS[k]) { TEAM_INFO[k.toLowerCase()] = { ...WRESTLERS[k], key: k }; delete WRESTLERS[k]; }
const WKEY = {};                       // 'cmpunk' -> 'CMPunk'
for (const k in WRESTLERS) WKEY[k.toLowerCase()] = k;
for (const k in BRAND_SWAP) { const w = WRESTLERS[k], [was, now] = BRAND_SWAP[k]; if (!w || (CAT.wrestlers[k] || {}).brandOk) continue; if (w.brand === was) w.brand = now; else if (/Суперзірка/.test(now)) w.brand = (w.brand || '').split(', ').map(b => b === 'Зірка' ? 'Суперзірка' : b).join(', '); }   // старий статус з адмінки → новий; змінять в адмінці — діє адмінка
/* Стан кар'єри — окремо від ступеня: завжди останній і тихий. Давні написи з адмінки перекладаються самі */
const ST_IDLE = 'Не виступає', ST_DONE = "Кар'єру завершено", isState = b => b === ST_IDLE || b === ST_DONE;
for (const k in WRESTLERS) {
  const w = WRESTLERS[k]; if (!/inactive|не виступає|закінчи|кар.єру завершено/i.test(w.brand || '')) continue;
  const own = !(CAT.wrestlers[k] || {}).brandOk && k in STATE_SWAP;
  const bs = w.brand.split(/\s*,\s*/).map(b => /^inactive$/i.test(b) ? (own ? STATE_SWAP[k] : ST_IDLE) : /^не виступає$/i.test(b) ? ST_IDLE : /^(закінчи(в|ла) кар.єру|кар.єру завершено)$/i.test(b) ? ST_DONE : b).filter(Boolean);
  w.brand = [...bs.filter(b => !isState(b)), ...bs.filter(isState).slice(0, 1)].join(', ');
}
/* Потрійна корона й Гранд-слем (27.12.2026) рахуються самі з TITLE_HISTORY; вручну в awards їх не вписувати.
   Набір — список «гнізд», у кожному досить одного з титулів. n — скільки разів: 'min' — за найрідшим титулом (два пояси за один день — один раз), 1 — завжди один.
   reset — «супер жорсткий тіпочок»: після закритого кола все з нуля, звання — за друге коло й далі. Правила для сторінки звання — CROWN_INFO. Перевірка — tests/crowns.py */
const CROWNS = {}, CROWN_NEAR = {};         // звання → { ключ: [дати] } і → [[ключ, титул, якого бракує]]
const HARD_GS = 'Гранд-слем супер жорсткого тіпочка', HARD_TC = 'Потрійна корона супер жорсткого тіпочка';
const CROWN_SETS = (() => {
  const WWE = 'WWE Championship', IC = ['Intercontinental Championship'], US = ['United States Championship'], WHC = 'World Heavyweight Championship 2002–2013', UNI = 'Universal Championship',
    TAG = ['World Tag Team Championship', 'World Tag Team Championship 1971–2010'], WW = ["WWE Women's Championship"], WWC = ["Women's World Championship"], WT = ["Women's Tag Team Championship"], NX = ["NXT Women's Championship"];
  const GS = [[WWE, UNI], IC, US, ['World Tag Team Championship', 'WWE Tag Team Championship']], TC = [[WWE, WHC], IC, TAG];
  return [
    ['Triple Crown', [TC], 1], ['Women Triple Crown', [[WW, WWC, WT]], 1],
    ['Grand Slam Champion', [GS, [[WWE, WHC], IC, ['European Championship', 'Hardcore Championship'], [...TAG, 'WWE Tag Team Championship']]], 'min'],   // перша схема — нова (лише за нею ×2), друга — стара
    ['Women Grand Slam Champion', [[WW, WWC, WT, NX]], 'min'],
    [HARD_TC, [[[WWE, WHC, UNI], IC, TAG], [WW, WWC, WT]], 'reset'], [HARD_GS, [GS, [WW, WWC, WT, NX]], 'reset'],
  ];
})();
const isCrown = t => CROWN_SETS.some(x => x[0] === t);
const CROWN_INFO = {
  'Triple Crown': 'WWE Championship або World Heavyweight 2002–2013, Intercontinental і World Tag Team. Universal і WWE Tag Team не рахуються.',
  'Women Triple Crown': "WWE Women's, Women's World і Women's Tag Team.",
  'Grand Slam Champion': 'З 2015 року: WWE або Universal, Intercontinental, United States (виграний у WWE) і один із командних. Раніше: WWE або World Heavyweight 2002–2013, Intercontinental, European або Hardcore і командний.',
  'Women Grand Slam Champion': "WWE Women's, Women's World, Women's Tag Team і NXT Women's.",
  [HARD_TC]: 'Звання Бандерштату, не WWE. Зібрав Потрійну корону — усе з нуля: увесь набір треба виграти ще раз, а титули, виграні раніше, не рахуються. Universal тут зараховано.',
  [HARD_GS]: 'Звання Бандерштату, не WWE. Зібрав Гранд-слем — усе з нуля: увесь набір треба виграти ще раз, а титули, виграні раніше, не рахуються.',
};
const crownDate = d => d.split('-').reverse().join('.');
function calcCrowns() {
  if (typeof TITLE_HISTORY !== 'object') return;
  const wins = ts => { const m = {};         // ключ → дати перемог (без повторів), за порядком
    for (const t of ts) for (const [d, who] of TITLE_HISTORY[t] || []) { if (!Array.isArray(who) || (t === 'United States Championship' && d < '2001-03-23')) continue;   // титул США — лише після купівлі WCW
      for (const nm of who) { const k = (TITLE_PEOPLE[nm] || [])[0] || nm; if (WRESTLERS[k]) (m[k] ||= new Set()).add(d); } }
    for (const k in m) m[k] = [...m[k]].sort(); return m; };
  for (const [name, schemes, mode] of CROWN_SETS) {
    const got = CROWNS[name] = {}, near = CROWN_NEAR[name] = [];
    schemes.forEach((set, si) => { const ms = set.map(wins);
      for (const k in ms[0]) { if (!ms.every(m => m[k])) continue;
        let D = [];
        if (mode === 'reset') { let last = '';
          for (;;) { const f = ms.map(m => m[k].find(d => d > last)), no = f.flatMap((x, i) => x ? [] : [set[i][0]]); if (no.length) { if (D.length && no.length === 1) near.push([k, no[0], D.length]); break; } D.push(last = f.sort().pop()); }
          D = D.slice(1);
        } else for (let i = 0, n = mode === 1 || si ? 1 : Math.min(...ms.map(m => m[k].length)); i < n; i++) D.push(ms.map(m => m[k][i]).sort().pop());
        if (!D.length) continue;
        const o = got[k]; if (!o) got[k] = D; else if (D[0] < o[0]) o[0] = D[0];   // обидві схеми — перша дата раніша, кількість за новою
      } });
    AWARD_NOTES[name] = Object.fromEntries(Object.entries(got).map(([k, D]) => [k, D.length > 1 ? D.map(crownDate).join(', ') : 'з ' + crownDate(D[0])]));
  }
  for (const k in WRESTLERS) { const w = WRESTLERS[k], a = Object.fromEntries(Object.entries(w.awards || {}).filter(([t]) => !isCrown(t)));
    for (const [t] of CROWN_SETS) if (CROWNS[t][k]) a[t] = CROWNS[t][k].length;
    if (Object.keys(a).length) w.awards = a; else delete w.awards; }
}
calcCrowns();
/* Псевдоніми: та сама людина під іншим іменем → один профіль. Хештег-псевдонім: ключ основного профілю. */
const NAME_ALIASES = {
  AdamOBrien: 'AdamPearce',                 // WWF, 1997
  // 26.12.2026, звірено з базою матчів. SuperNova / Nova (1997–98) і Magnus (2024) — інші люди, не Simon Dean і не Nick Aldis
  MrStone: 'RobertStone', FreddieJoeFloyd: 'TracySmothers', SalvatoreSincere: 'TomBrandi', RepoMan: 'Smash', Tugboat: 'Typhoon', GarrisonCade: 'LanceCade', Fatu: 'Rikishi',
  VincentWiney: 'HarlemLewis', DrakeThompson: 'JacksonDrake', BrianPillmanJr: 'LexisKing', JungleBoy: 'JackPerry', Miro: 'Rusev', LaceyLane: 'KaydenCarter',
  Christian: 'ChristianCage',
  RonKillings: 'RTruth',
  StoneCold: 'SteveAustin',
  MonicaMonroe: 'SerenaThorn', LadyBirdMonroe: 'SerenaThorn', MeiYing: 'WendyChoo', KarenQ: 'WendyChoo',
  // ті самі люди під іншими іменами (перейменовані)
  PeteDunne: 'RayoAmericano', TylerBate: 'BravoAmericano', LudwigKaiser: 'ElGrandeAmericano', BrutusCreed: 'DrewKasper', JuliusCreed: 'JacobKasper',
  Mankind: 'MickFoley', CactusJack: 'MickFoley', DudeLove: 'MickFoley', JohnnyNitro: 'JohnMorrison', JBL: 'JohnBradshawLayfield', Faarooq: 'RonSimmons',
  'смактунов': 'IljaDragunov', Andrade: 'AndradeElIdolo', Goldust: 'DustinRhodes', Hawk: 'RoadWarriorHawk', Animal: 'RoadWarriorAnimal', MaxxineDupri: 'MaxxineDuprie', IlyaDragunov: 'IljaDragunov',
  Bradshaw: 'JohnBradshawLayfield', Cage: 'BrianCage', PrincePuma: 'Ricochet', BrutoCreedo: 'DrewKasper', JulioCreedo: 'JacobKasper', BigRyck: 'EzekielJackson',
  ChainsawCharlie: 'TerryFunk', DeanAmbrose: 'JonMoxley', DustinRunnels: 'DustinRhodes', FlashFunk: '2ColdScorpio', Scorpio: '2ColdScorpio', JohnnyMundo: 'JohnMorrison', Fenix: 'ReyFenix',
  Juventud: 'JuventudGuerrera', KenShemrock: 'KenShamrock', KingCuerno: 'SantosEscobar', LeonSlather: 'LeonSlater', MalakaiBlack: 'AleisterBlack', ZackRyder: 'MattCardona',
  MattRiddle: 'Riddle', MiaYim: 'Michin', MikeRotundo: 'MikeRotunda', IRS: 'MikeRotunda', IrwinRSchyster: 'MikeRotunda', RandySavage: 'MachoManRandySavage', MachiManRandySavage: 'MachoManRandySavage', RazorRamon: 'ScottHall',
  RickyStarks: 'RickySaints', SashaBanks: 'MercedesMone', Stardust: 'CodyRhodes', StevenRegal: 'WilliamRegal', StevenRichards: 'StevieRichards',
  TheRoadDogg: 'RoadDogg', TheUndertaker: 'Undertaker', Zelina: 'ZelinaVega',
  // чистка імен 19.12.2026: гімміки й описки
  AngelGarza: 'Angel', BombasticBob: 'HardcoreHolly', BodaciousBart: 'BartGunn',
  CathyKelly: 'CathyKelley', MohamedHassan: 'MuhammadHassan', Nattie: 'Natalya',
  // підтверджено власником 19.12.2026 (tools/names/report.md)
  LANight: 'LAKnight', LAJNight: 'LAKnight', Butch: 'RayoAmericano', TricWilliams: 'TrickWilliams', MollyMolly: 'MollyHolly', Trasher: 'Thrasher',
  ShoFunaki: 'Funaki', YoshihiroTajiri: 'Tajiri', HumbertoCarrillo: 'Berto', Humberto: 'Berto', TheOriginalElGrandeAmericano: 'ChadGable',
  Price: 'LucienPrice', Nima: 'BroncoNima', VikingRaiders: 'TheWarRaiders', MaxDupri: 'LAKnight',   // Max Dupri — гіммік LA Knight 2022
  // від власника 22.12.2026
  HappyCorbin: 'BaronCorbin', NikkiASH: 'NikkiCross', BoDallas: 'UncleHowdy', BlackjackBradshaw: 'JohnBradshawLayfield', MikeSantana: 'CruzMontana',
  RobConway: 'RobertConway', RVD: 'RobVanDam', Cesaro: 'ClaudioCastagnoli',
  // одна команда / людина з «The» і без — під одним ключем (частіше написання)
  JudgmentDay: 'TheJudgmentDay', JudgementDay: 'TheJudgmentDay', TheVikingRaiders: 'TheWarRaiders', TheDudleyBoyz: 'DudleyBoyz',
  BashamBrothers: 'TheBashamBrothers', StreetProfits: 'TheStreetProfits', NewDay: 'TheNewDay', WarRaiders: 'TheWarRaiders',
  WyattSicks: 'TheWyattSicks', TheDisciplesOfApocalypse: 'DisciplesOfApocalypse', Vision: 'TheVision', MFTs: 'TheMFTs',
  IrresistibleForces: 'TheIrresistibleForces', Usos: 'TheUsos', TheKabukiWarriors: 'KabukiWarriors', TheVanityProject: 'VanityProject',
  TheJunkyardDog: 'JunkyardDog', HonkyTonkMan: 'TheHonkyTonkMan', Sandman: 'TheSandman',
  // AEW / WWF: ті самі люди під тодішніми іменами (карди js/segments-data.js)
  AdamCopeland: 'Edge', Cope: 'Edge', BryanDanielson: 'DanielBryan', PowerhouseHobbs: 'RoyceKeys', MariahMay: 'BlakeMonroe', Saraya: 'Paige', PaulWight: 'BigShow',
  JakeHager: 'JackSwagger', JohnnyTV: 'JohnMorrison', TheSultan: 'Rikishi', DeathRiders: 'TheDeathRiders', YoungBucks: 'TheYoungBucks', Conglomeration: 'TheConglomeration',
  // профілі, додані 23.12.2026: ті самі люди під іншими іменами
  Viscera: 'Mabel', Kama: 'TheGodfather', GrandMasterSexay: 'BrianChristopher', Tazz: 'Taz', EvanBourne: 'MattSydal', PhineasIGodwinn: 'Mideon', ScottTaylor: 'Scotty2Hotty',
  MissJackie: 'JackieGayda', Jacques: 'JacquesRougeau', BillyGraham: 'SuperstarBillyGraham', SychoSid: 'Sid', SensationalSherri: 'SherriMartel', Doudrop: 'PiperNiven', WesLee: 'DezmondXavier', NashCarter: 'ZacharyWentz', Killswitch: 'Luchasaurus',
  BuddyMurphy: 'BuddyMatthews', AdrianNeville: 'PAC', Neville: 'PAC', BillieKay: 'JessieMcKay', PeytonRoyce: 'CassieLee', BrittBakerDMD: 'BrittBaker',
  CJPerry: 'Lana', HiromuTakahashi: 'Kyoki',   // підтверджено власником 26.12.2026
  Reggie: 'Scrypts', Reginald: 'Scrypts', Swoggle: 'Hornswoggle',
  StokelyHathaway: 'Stokely', MalcolmBivens: 'Stokely', TheJackyl: 'DonCallis', Jackyl: 'DonCallis',
  // 24.12.2026: профілі вже були під іншим іменем; TopDolls — описка
  BigBill: 'BigCass', Athena: 'EmberMoon', TopDolls: 'TopDolla', BlackTaurus: 'TheBeastMortos', CJParker: 'JuiceRobinson', VanceArcher: 'LanceArcher', ReneeYoung: 'ReneePaquette',
  // від власника 24.12.2026
  Tensai: 'Albert', LordTensai: 'Albert', ATrain: 'Albert', PrinceAlbert: 'Albert', JeffCobb: 'JCMateo', Matanza: 'JCMateo', MatanzaCueto: 'JCMateo', LeifCassidy: 'AlSnow', Avatar: 'AlSnow',
  // люди з випусків 1998 і 2005 років (24.12.2026)
  Recon: 'BullBuchanan', Golga: 'Earthquake', LittleGuido: 'Nunzio', MarkCanterbury: 'HenryOGodwinn', Luna: 'LunaVachon', Pantera: 'ElPantera', Aguila: 'EssaRios', PapiChulo: 'EssaRios',
  RobEckos: 'RobertStone', RobbieE: 'RobertStone', LanceDiamond: 'SimonDiamond', MariaKanellis: 'Maria', TheHeadbangers: 'Headbangers', TheGodwinns: 'Godwinns', HenryGodwinn: 'HenryOGodwinn', PhineasGodwinn: 'Mideon',
  TheBellaTwins: 'BellaTwins', MFT: 'TheMFTs', TheMFT: 'TheMFTs', Bloodline: 'TheBloodline', Dogs: 'TheDogs', BabesOfWraith: 'BabesOfWrath',
};
const TEAM_LOW = {}; for (const t in TEAMS) TEAM_LOW[t.toLowerCase()] = TEAMS[t];
const STABLE_LOW = new Set(Object.keys(STABLES).map(k => k.toLowerCase()));
const teamOn = (low, date) => (STABLE_LOW.has(low) ? [] : TEAM_LOW[low] || []).filter(m => !Array.isArray(m) || ((!m[1] || (date || '') >= m[1]) && (!m[2] || (date || '') < m[2]))).map(m => Array.isArray(m) ? [m[0], !!m[3]] : [m, false]);   // [ключ, чи менеджер]
const NOT_MATCH = /погодиться|добився|сказати|отримав матч|прийшли на допомогу/i;   // рядок з номером, але це розмова про матч
/* Матч команди, де в карді немає її назви, а лише учасники («#JeffHardy & #MattHardy», WM 17): зараховуємо команді, якщо вони на одному боці (29.12.2026).
   Стала команда: усі разом (від 4 учасників або з TEAM_TWO — досить двох). TEAM_ERA — [з, до], коли та сама пара звалася саме так; false — лише за назвою в карді.
   STABLE_ERA — для угруповань: [з, до, хто тоді був]; досить двох із них. Імена в дужках після назви іншої команди рахуються, лише якщо там рівно ця команда. */
const TEAM_TWO = new Set(['TheNewDay', 'AlphaAcademy']), TEAM_ERA = {
  BritishStrongStyle: ['', '2024-02-16'], NewCatchRepublic: ['2024-02-16', '2025-09-01'], LosLotharios: ['', '2023-07-01'], LosGarza: ['2023-07-01', ''], LegionOfDoom: ['', '1998-03-29'], LOD2000: ['1998-03-29', ''],
  TheCreedBrothers: ['', '2026-05-01'], LosAmericanosHermanos: false, TheKasperBrothers: ['2026-06-01', ''], TheNewDay: ['', '2026-06-01'], TheNewLevel: ['2026-06-01', ''], CageNCope: ['2025-01-01', ''],
  TheGoldenJets: ['2023-10-01', '2024-01-01'], Brodido: ['2025-07-01', ''], BabesOfWrath: ['2025-10-01', ''], Wrathlander: ['2026-08-01', ''], TrickMeloGang: ['', '2024-02-05'], APA: ['1998-11-01', ''],
  OTM: ['', '2026-08-01'], TeamMexico: false, TeamUSA: false, TheShield: ['2012-11-18', '2014-06-03'],
}, STABLE_ERA = {
  TheJudgmentDay: [['2022-06-06', '2024-08-03', 'FinnBalor DamianPriest RheaRipley DominikMysterio JDMcDonagh Carlito'], ['2024-08-03', '', 'FinnBalor DominikMysterio JDMcDonagh Carlito LivMorgan RaquelRodriguez RoxannePerez']],
  TheBloodline: [['2020-08-30', '2023-01-28', 'RomanReigns JimmyUso JeyUso SoloSikoa SamiZayn'], ['2023-01-28', '2023-06-16', 'RomanReigns JimmyUso JeyUso SoloSikoa'], ['2023-06-16', '2024-04-08', 'RomanReigns SoloSikoa JimmyUso'],
    ['2024-04-08', '2025-05-25', 'SoloSikoa TamaTonga TongaLoa JacobFatu'], ['2024-11-01', '2025-01-07', 'RomanReigns JimmyUso JeyUso SamiZayn'], ['2026-08-01', '', 'RomanReigns JimmyUso JeyUso SoloSikoa JacobFatu']],
  TheMFTs: [['2025-07-01', '', 'SoloSikoa TamaTonga TallaTonga JCMateo TongaLoa']], TheVision: [['2025-05-10', '2025-10-13', 'SethRollins BronBreakker BronsonReed'], ['2025-10-13', '', 'BronBreakker BronsonReed AustinTheory LoganPaul']],
  DamageCTRL: [['2022-07-30', '2023-11-04', 'Bayley IYOSKY DakotaKai'], ['2023-11-04', '2024-02-02', 'Bayley IYOSKY DakotaKai KairiSane Asuka'], ['2024-02-02', '2025-05-02', 'IYOSKY DakotaKai KairiSane Asuka']],
  Imperium: [['', '2025-01-01', 'Gunther ElGrandeAmericano GiovanniVinci']], LWO: [['2023-03-31', '2023-11-10', 'ReyMysterio SantosEscobar ZelinaVega CruzDelToro JoaquinWilde Carlito'], ['2023-11-10', '', 'ReyMysterio ZelinaVega CruzDelToro JoaquinWilde DragonLee']],
  LegadoDelFantasma: [['2022-10-07', '2023-03-31', 'SantosEscobar ZelinaVega JoaquinWilde CruzDelToro'], ['2023-11-10', '2025-06-01', 'SantosEscobar Angel Berto']],
  DGenerationX: [['1997-08-01', '1998-03-30', 'ShawnMichaels TripleH Chyna'], ['1998-03-30', '1999-08-01', 'TripleH Chyna RoadDogg BillyGunn XPac'], ['2006-06-01', '2010-04-01', 'ShawnMichaels TripleH']],
  TheOC: [['2022-10-10', '2025-01-01', 'AJStyles LukeGallows KarlAnderson Michin']], AmericanMade: [['2024-07-01', '2026-05-01', 'ChadGable DrewKasper JacobKasper IvyNile']], LosAmericanos: [['2025-09-01', '', 'ElGrandeAmericano RayoAmericano BravoAmericano']],
  TheWyattSicks: [['2024-06-17', '', 'UncleHowdy ErickRowan DexterLumis JoeGacy NikkiCross']], FatalInfluence: [['2024-06-01', '', 'JacyJayne FallonHenley LaineyReid JazmynNyx']], Legacy: [['2008-12-01', '2010-04-01', 'RandyOrton CodyRhodes TedDiBiase']],
  DisciplesOfApocalypse: [['1997-06-01', '1999-01-01', 'Crush Chainz 8Ball Skull']], ChaseU: [['', '2025-01-01', 'AndreChase DukeHudson TheaHail RileyOsborne']], Gallus: [['', '', 'JoeCoffey MarkCoffey Wolfgang']],
  TheDAngeloFamily: [['', '', 'TonyDAngelo ChanningLorenzo LucaCrusifino AdrianaRizzo']], TheMetaFour: [['', '2025-01-01', 'NoamDar OroMensah LashLegend JakaraJackson']], NoQuarterCatchCrew: [['2023-09-01', '', 'CharlieDempsey DamonKemp MylesBorne DrewGulak']],
  TheCrew: [['', '', 'CortezCastro MrCisco Bael']], TheOpps: [['2025-02-01', '', 'SamoaJoe KatsuyoriShibata RoyceKeys HOOK']], TheLearningTree: [['2024-05-01', '2025-06-01', 'ChrisJericho BigCass BryanKeith']], ThePremierAthletes: [['', '', 'TonyNese AriyaDaivari JoshWoods']],
  TheConglomeration: [['2024-07-01', '', 'OrangeCassidy MarkBriscoe KyleOReilly TomohiroIshii Hologram'], ['2025-10-01', '', 'OrangeCassidy MarkBriscoe KyleOReilly TomohiroIshii RoderickStrong']],
  DonCallisFamily: [['2026-01-01', '2026-06-20', 'KonosukeTakeshita KyleFletcher KazuchikaOkada JoshAlexander MarkDavis Hechicero LanceArcher BrianCage JakeDoyle ElClon'], ['2026-06-20', '', 'KyleFletcher KazuchikaOkada JoshAlexander MarkDavis Hechicero LanceArcher BrianCage JakeDoyle ElClon KevinKnight Wardlow']],
};
const inEra = (e, d) => (!e[0] || d >= e[0]) && (!e[1] || d < e[1]);
let teamIdx = null, teamBy = null;
function teamsInMatch(s, v, seen) {         // seen — усі, хто є в рядку; команди, що б'ються в цьому рядку, хоч їх у ньому не названо
  if (!v.date) return [];
  if (!teamIdx) { const low = k => aliasLow(k);
    teamIdx = Object.keys(TEAMS).filter(t => t in STABLES ? STABLE_ERA[t] : TEAM_ERA[t] !== false).map(t => ({ t, low: low(t), era: t in STABLES ? STABLE_ERA[t].map(e => [e[0], e[1], e[2].split(' ').map(low)]) : null,
      m: TEAMS[t].filter(m => !Array.isArray(m) || !m[3]).map(m => { const [k, a, b] = [].concat(m); return [a, b, low(k)]; }) }));
    teamBy = {}; for (const x of teamIdx) for (const k of new Set(x.era ? x.era.flatMap(e => e[2]) : x.m.map(e => e[2]))) (teamBy[k] ||= []).push(x); }
  const hit = new Map(); for (const k of seen) for (const x of teamBy[k] || []) hit.set(x, (hit.get(x) || 0) + 1);
  const cand = [...hit].filter(([x, n]) => n > 1 && !seen.has(x.low)).map(([x]) => x);   // двоє з однієї команди в рядку — рідкість, решту не розбираємо
  if (!cand.length || NOT_MATCH.test(s) || !/\bvs\b|проти/i.test(s)) return [];
  const tags = x => [...x.matchAll(TAG_RE)].filter(m => !/^\d+$/.test(m[1])).map(m => aliasLow(tagFor(m[1], v)));
  const sides = [], named = [], out = [];
  for (const x of fightersText(s).split(/\bvs\b\.?|проти/i)) sides.push(tags(x.replace(/#[\p{L}\p{N}_]+\s*\(((?:[^()]|\([^()]*\))*)\)/gu, (q, inn) => { const g = tags(inn); if (g.length) named.push(g); return g.length ? ' ' : q; })));
  for (const { t, low, era, m } of cand) {
    if (era) { if (era.some(e => inEra(e, v.date) && sides.some(x => x.length < 8 && x.filter(k => e[2].includes(k)).length > 1))) out.push([t, low]); continue; }
    if (TEAM_ERA[t] && !inEra(TEAM_ERA[t], v.date)) continue;
    const M = m.filter(e => inEra(e, v.date)).map(e => e[2]), need = TEAM_TWO.has(t) || t === 'TheShield' || M.length > 3 ? 2 : M.length;
    if (M.length < 2) continue;
    if (sides.some(x => x.length < 8 && M.filter(k => x.includes(k)).length >= need) || named.some(x => x.length === M.length && M.every(k => x.includes(k)))) out.push([t, low]);
  }
  return out;
}
/* Під одним іменем у різні роки виступали різні люди: [ім'я, основний профіль, лише випуски до цієї дати]. */
const DATED_ALIASES = { sincara: ['Mistico', '2014-01-01'] };   // пізніший Sin Cara — це Hunico
const tagFor = (raw, v) => { const a = DATED_ALIASES[String(raw).toLowerCase()]; return a && v && v.date && v.date < a[1] ? a[0] : raw; };
const ALIAS_LOW = {}; for (const a in NAME_ALIASES) { ALIAS_LOW[a.toLowerCase()] = NAME_ALIASES[a]; if (!WKEY[a.toLowerCase()]) WKEY[a.toLowerCase()] = NAME_ALIASES[a]; }
const aliasLow = raw => { const l = String(raw).toLowerCase(); return ALIAS_LOW[l] ? ALIAS_LOW[l].toLowerCase() : l; };
const GROUP_SET = new Set([...GROUPS, ...Object.keys(TEAMS)].map(g => g.toLowerCase()));
const MANAGERS = new Set(['DonCallis', 'Stokely', 'PrinceNana']);   // менеджери: без підказки «Може стати одним із наймолодших»
const STAFF_SET = new Set(STAFF.map(g => g.toLowerCase()));
function nameLabel(raw) {
  const w = WRESTLERS[WKEY[raw.toLowerCase()]];
  if (w && w.name) return w.name;
  const tm = TEAM_INFO[raw.toLowerCase()]; if (tm && tm.name) return tm.name;
  raw = NAME_ALIASES[raw] || ALIAS_LOW[raw.toLowerCase()] || raw;   // псевдонім без профілю — теж під основним іменем
  return NAMES[raw] || splitTag(raw);
}
function splitTag(raw) {
  return raw.replace(/_/g, ' ')
    .replace(/(\p{Ll})(\p{Lu})/gu, '$1 $2')
    .replace(/(\p{Lu}+)(\p{Lu}\p{Ll})/gu, '$1 $2')
    .replace(/(\p{L})(\p{N})/gu, '$1 $2');
}
/* Ім'я в карді — те, під яким рестлер виступав тоді (як у хештезі): #PrincePuma → «Prince Puma», а посилання веде на профіль Ricochet.
   SAME_NAME — псевдоніми, які є лише іншим написанням чи скороченням: їх показуємо як у профілі.
   RING_LABEL — імена, які не розбиваються самі. RING_THEN — у хештезі сучасне ім'я, а тоді було інше: [категорія, до дати, профіль, ім'я]. */
const SAME_NAME = new Set(['stonecold', 'смактунов', 'maxxinedupri', 'ilyadragunov', 'kenshemrock', 'leonslather', 'randysavage', 'machimanrandysavage', 'malakaiblack', 'theroaddogg', 'theundertaker', 'zelina',
  'cathykelly', 'mohamedhassan', 'nattie', 'judgmentday', 'judgementday', 'thedudleyboyz', 'lanight', 'lajnight', 'tricwilliams', 'mollymolly', 'trasher',
  'shofunaki', 'yoshihirotajiri', 'rvd', 'price', 'nima', 'bashambrothers', 'streetprofits', 'newday',
  'warraiders', 'wyattsicks', 'thedisciplesofapocalypse', 'vision', 'mfts', 'irresistibleforces', 'usos', 'thekabukiwarriors', 'thevanityproject',
  'thejunkyarddog', 'honkytonkman', 'sandman', 'topdolls', 'luna', 'pantera', 'mariakanellis', 'theheadbangers', 'thegodwinns']);
const RING_LABEL = { adamobrien: "Adam O'Brien", brianpillmanjr: 'Brian Pillman Jr.', mrstone: 'Mr. Stone', atrain: 'A-Train', aguila: 'Águila', fenix: 'Fénix', irwinrschyster: 'Irwin R. Schyster', nikkiash: 'Nikki A.S.H.' };
const RING_THEN = [['Lucha Underground', '2016', 'penta', 'Pentagón Jr.'], ['Lucha Underground', '2016', 'reyfenix', 'Fénix']];
const ALIAS_KEY = Object.fromEntries(Object.keys(NAME_ALIASES).map(a => [a.toLowerCase(), a]));
function ringLabel(raw, v) {
  const l = raw.toLowerCase(), who = aliasLow(raw), then = v && RING_THEN.find(x => x[0] === v.category && (v.date || '') < x[1] && x[2] === who);
  if (then) return then[3];
  return ALIAS_LOW[l] && !SAME_NAME.has(l) ? RING_LABEL[l] || splitTag(ALIAS_KEY[l]) : nameLabel(raw);
}
const plainText = (s, v) => String(s || '').replace(TAG_RE, (_, r) => ringLabel(r, v));
const hostsOf = v => (v.hosts || '').split(',').map(h => h.replace(/#/g, '').trim()).filter(Boolean);
const IS_MATCH = /[0-9]️?⃣|🔟/;   // 🔟 — один символ, без «рамки» цифри
/* Хто справді б'ється: рядок матчу без менеджерів «(w/…)», рефері й тих, хто втрутився чи з'явився після матчу (« — втручання #…»).
   Решта імен рядка — поява, а не матч. «— заміна #X замість #Y»: X б'ється, Y — ні. */
function fightersText(s) {
  s = String(s);
  for (let m; (m = /\(\s*(?:w\/|[^()#]*(?:referee|рефері|enforcer|втручання))/i.exec(s));) {      // дужки бувають вкладені: (w/#Команда (#A & #B)); не закриті — до кінця
    let i = m.index, d = 0;
    for (; i < s.length; i++) { if (s[i] === '(') d++; else if (s[i] === ')' && !--d) { i++; break; } }
    s = s.slice(0, m.index) + ' ' + s.slice(i);
  }
  s = s.replace(/\bw\/.*?(?=\(c\)|\bvs\b|проти|\s[—–-]\s|$)/gi, ' ').replace(/special (?:guest )?(?:referee|enforcer).*$/i, '');
  const vs = /#.*?(?:\bvs\b|проти)/i.exec(s); if (!vs) return s;
  const e = vs.index + vs[0].length, i = s.slice(e).search(/\s[—–]\s/); if (i < 0) return s;
  const sub = /заміна\s+(#[\p{L}\p{N}_]+)(?:\s+замість\D*?(#[\p{L}\p{N}_]+))?/iu.exec(s.slice(e + i));
  s = s.slice(0, e + i);
  return sub ? (sub[2] ? s.split(sub[2]).join(' ') : s) + ' ' + sub[1] : s;
}
const TIME_RE = /^(\d{1,2}:\d{2}(?::\d{2})?)\s*[—–-]?\s*/;

/* ---------- Підготовка даних ---------- */
const yearOf = v => (v.date || '').slice(0, 4) || '—';
const PEOPLE = {};   // lower -> { raw, apps: [{v, text, time, match}] }
function person(raw) {
  const low = aliasLow(raw);
  if (!PEOPLE[low]) PEOPLE[low] = { low, raw: WKEY[low] || ALIAS_LOW[raw.toLowerCase()] || raw, apps: [], hid: [] };
  return PEOPLE[low];
}
/* Приховане в карді: «||втручання: #A, #B||» у рядку, а в рядку матчу ще й «(втручання …)» чи « — … втручання …» у кінці.
   v.segments лишається без цього (тож його не бачать ні пошук, ні рахунок матчів), текст — у v._hid[номер рядка], люди — в p.hid, а не в p.apps.
   Видно: переглянуто — усе; старше HID_DAYS днів — у профілі, шляху й пошуку є сам випуск, без пояснення; свіже — нічого. У карді непереглянутого — кнопкою (hidOpen) */
const HID_DAYS = 30, HID_RE = /\s*\|\|\s*(.+?)\s*\|\|/g, hidOpen = {};
function cutHidden(s) {
  const h = []; s = s.replace(HID_RE, (_, x) => (h.push(x), ''));
  if (IS_MATCH.test(s)) s = s.replace(/^(.*?(?:\bvs\b|проти).*?)\s*(?:\(\s*(втручання.*)\)|\s[—–]\s(.*втручання.*))\s*$/i, (_, a, x, y) => (h.push(x || y), a));
  return [s, h.join('; ')];
}
const hidLevel = v => isWatched(v) ? 2 : Date.now() - Date.parse(v.date) > HID_DAYS * 864e5 ? 1 : 0;
const appsOf = p => !(p.hid || []).length ? p.apps : [...p.apps, ...p.hid.filter(a => hidLevel(a.v)).map(a => hidLevel(a.v) > 1 ? a : { ...a, text: 'Є у цьому випуску', time: '' })];
const inCardOf = (v, low) => v._tags.has(low) || !!v._hidTags && v._hidTags.has(low) && hidLevel(v) > 0;
const segRaw = v => (v.segments || []).map((s, i) => v._hid && v._hid[i] ? `${s} ||${v._hid[i]}||` : s);      // для редактора: рядок разом із прихованим
for (const k in WRESTLERS) person(k);
for (const l in TEAM_INFO) person(TEAM_INFO[l].key);
/* Посилання на файлообмінники в описи не потрапляють (і з каналу, і з адмінки): рядок прибирається разом із підписом */
const FILE_RE = /(fex|fax)\.net|gofile\.io/i;
const noFileLinks = s => String(s || '').split('\n').filter(l => !FILE_RE.test(l)).join('\n').trim();
const cleanQuality = q => String(q || '').split(/\s*·\s*/).filter(x => x && !/реслінг_?гіг/i.test(x)).join(' · ');
/* «vs.» → «vs» скрізь; «#StoneCold #SteveAustin» — два хештеги однієї людини підряд → один */
const vsFix = s => String(s).replace(/\b(vs|VS|Vs)\.(?=\s|$)/g, 'vs');
const tidyText = s => vsFix(s).replace(/#Ma\.ce\b/g, '#Mace').replace(/#Man\.soor\b/gi, '#Mansoor').replace(/#([\p{L}\p{N}_]+)(\s+)#([\p{L}\p{N}_]+)/gu, (m, x, sp, y) => aliasLow(x) === aliasLow(y) ? '#' + x : m);
for (const d in MATCH_LIST) MATCH_LIST[d].forEach(r => { r[0] = vsFix(r[0]); });
/* Назви з каналу з помилками: [було → стало]; правка з адмінки (інша назва) важливіша */
const TITLE_FIX = {
  "NXT GraysonWaller не очікувано з'явився на шоу НХТ та жорстко пройшовся по всіх — 28.07.2026": "Grayson Waller несподівано з'явився на NXT і жорстко пройшовся по всіх",
};
/* «Інтерв'ю CodyRhodes…» — хештег без # у назві → ім'я рестлера */
const camelNames = s => String(s).replace(/\b\p{Lu}\p{Ll}+(?:\p{Lu}\p{Ll}*)+\b/gu, w => WKEY[w.toLowerCase()] ? nameLabel(w) : w);
/* Карди випусків, де автор нічого не написав (js/segments-data.js). Щойно в описі чи таймлайні з'являться хештеги — береться він. */
if (typeof SEGMENTS === 'object') for (const v of VIDEOS) {
  const c = SEGMENTS[vidOf(v)];
  if (c && !(v.segments || []).length && !/#[\p{L}]/u.test(v.description || '')) { v.segments = [...c]; v._auto = true; }
}
/* Сегменти до кардів, де автор записав самі матчі (EXTRA_SEGMENTS): [рядки до 1-го матчу, після 1-го, після 2-го, …].
   Рядки автора не змінюються. Якщо в карді вже є хоч один сегмент або інша кількість матчів — не чіпаємо. */
const OWN_MATCH = /[0-9]️?⃣|🔟|Rumble Match|Королівська Битва/;   // матч без цифри-емодзі: десятий або сам Rumble
if (typeof EXTRA_SEGMENTS === 'object') for (const v of VIDEOS) {
  const x = EXTRA_SEGMENTS[vidOf(v)], s = v.segments || [];
  if (x && s.length === x.length - 1 && s.every(l => OWN_MATCH.test(l))) v.segments = [...x[0], ...s.flatMap((l, i) => [l, ...x[i + 1]])];
}
/* Royal Rumble / Battle Royal без учасників у карді автора — дописуємо їх (ROYAL_PEOPLE). Якщо автор сам указав імена — не чіпаємо. */
const ROYAL_LINE = /rumble match|battle ?royal|корол\S* битва|каз[иі]но.роял/i;
if (typeof ROYAL_PEOPLE === 'object') for (const v of VIDEOS) {
  const x = ROYAL_PEOPLE[vidOf(v)]; if (!x) continue;
  const at = (v.segments || []).flatMap((s, i) => ROYAL_LINE.test(s) && !/#\p{L}/u.test(s) ? [i] : []);
  if (at.length === x.length) { v.segments = [...v.segments]; at.forEach((i, k) => {
    const [, a, b] = v.segments[i].match(/^(.*?)(\s*(?:[0-9]️?⃣|\p{Extended_Pictographic}️?)\s*;)?$/u); v.segments[i] = `${a}: ${x[k]}${b || ''}`; }); }
}
/* Умови, титули, менеджери й рефері, яких автор у рядку матчу не вказав (MATCH_FIX, збирається зі stips.txt).
   Рядок звіряється дослівно, без часу й номера: щойно його змінять у каналі чи адмінці — діє авторський. */
const MATCH_CORE = /^(?:\d{1,2}:\d\d(?::\d\d)?\s*[—–-]?\s*)?(?:(?:[0-9]️?⃣)+|🔟)?\s*/;
function fullMatch(v, s) {
  const fix = typeof MATCH_FIX === 'object' && MATCH_FIX[vidOf(v)]; if (!fix) return s;
  const pre = s.match(MATCH_CORE)[0], now = fix[hash(s.slice(pre.length).trim())];
  return now ? pre + now : s;
}
VIDEOS.forEach(v => {
  if (v.title) v.title = camelNames(TITLE_FIX[v.title] || v.title);
  if (v.segments) v.segments = v.segments.map((s, i) => { const [a, h] = cutHidden(fullMatch(v, tidyText(s))); if (h) (v._hid ||= {})[i] = h; return a; });
  for (const f of ['title', 'subtitle', 'description']) if (v[f]) v[f] = tidyText(v[f]);
  if (v.quality) v.quality = cleanQuality(v.quality);
  if (v.description && FILE_RE.test(v.description)) v.description = noFileLinks(v.description) || undefined;
  v._id = v.id || ((v.date || 'x') + '-' + hash(v.title).toString(36));
  v._tags = new Set();
  for (const s of [...(v.segments || []), v.description || '']) {
    const seen = new Set(), line = IS_MATCH.test(s);
    const inRing = line ? new Set([...fightersText(s).matchAll(TAG_RE)].map(m => aliasLow(tagFor(m[1], v)))) : new Set();
    for (const m of String(s).matchAll(TAG_RE)) {
      if (/^\d+$/.test(m[1])) continue;            // «#1 Contender» — не ім'я
      const raw = tagFor(m[1], v), low = aliasLow(raw);
      v._tags.add(low);
      if (seen.has(low)) continue; seen.add(low);
      const tm = String(s).match(TIME_RE);
      person(raw).apps.push({ v, text: tm ? s.slice(tm[0].length) : s, time: tm ? tm[1] : '', line, match: inRing.has(low), tags: seen });
    }
    // команда без складу в рядку → учасникам (TEAMS)
    for (const t of [...seen]) for (const [m, mgr] of teamOn(t, v.date)) {
      const ml = aliasLow(m); if (seen.has(ml)) continue;
      seen.add(ml); v._tags.add(ml);
      const tm = String(s).match(TIME_RE);
      person(m).apps.push({ v, text: tm ? s.slice(tm[0].length) : s, time: tm ? tm[1] : '', line, match: inRing.has(t) && !mgr, tags: seen });
    }
    if (line) for (const [t, low] of teamsInMatch(String(s), v, seen)) {   // а учасники без назви → команді
      if (seen.has(low)) continue; seen.add(low); v._tags.add(low);
      const tm = String(s).match(TIME_RE); person(t).apps.push({ v, text: tm ? s.slice(tm[0].length) : s, time: tm ? tm[1] : '', line, match: true, tags: seen });
    }
  }
  for (const i in v._hid || {}) {
    const s = v.segments[i], tm = s.match(TIME_RE), seen = new Set();
    const add = (raw, low) => { if (seen.has(low)) return; seen.add(low); (v._hidTags ||= new Set()).add(low);
      person(raw).hid.push({ v, text: `${tm ? s.slice(tm[0].length) : s} — ${v._hid[i]}`, time: tm ? tm[1] : '', line: false, match: false, tags: new Set() }); };
    for (const m of v._hid[i].matchAll(TAG_RE)) if (!/^\d+$/.test(m[1])) { const raw = tagFor(m[1], v); add(raw, aliasLow(raw)); }
    for (const t of [...seen]) for (const [m] of teamOn(t, v.date)) add(m, aliasLow(m));
  }
  v._hay = [v.title, v.subtitle, v.category, v.hosts, v.description, ...(v.segments || [])]
    .map(x => plainText(x, v)).join(' ').toLowerCase() + ' ' + [...v._tags].map(nameLabel).join(' ').toLowerCase() + ' ' + (v.segments || []).join(' ').toLowerCase();
});
/* Стан кар'єри сам за останнім матчем (правило власника, 01.01.2027; LAST_MATCH — js/last-data.js, свіжі випуски — з кардів):
   понад 4 місяці без матчу — «Не виступає»; понад рік — «Кар'єру завершено». Понад рік, але в чинному складі (до 5 років) або в STATE_HOLD — лишається «Не виступає».
   Зала слави: усі, хто не бився рік, — «Кар'єру завершено». Б'ється там, де ми матчів не ведемо (STATE_ELSEWHERE, NJPW, AAA…), — самі нічого не ставимо.
   «Кар'єру завершено» з адмінки чи коду діє завжди. brandOk — день, коли статус вибрано в адмінці: новіший матч знімає напис, а вибір без напису діє 4 місяці */
const LAST_M = window.LAST_MATCH || { d: '', m: {} }, IDLE_D = 122, DONE_D = 365, LONG_D = 5 * 365, autoState = {};
function careerState(k, bs, last) {
  const own = bs.find(isState) || '', ok = (CAT.wrestlers[k] || {}).brandOk, day = typeof ok === 'string' ? ok : '', has = b => bs.includes(b);
  const n = last ? (Date.parse(LAST_M.d) - Date.parse(last)) / 864e5 : 1e6, back = day && last > day;
  if (STATE_NONE.has(k) || MANAGERS.has(k) || STAFF.includes(k)) return own;
  if (own === ST_DONE && !back) return own;
  if (day && !own && !back && (Date.parse(LAST_M.d) - Date.parse(day)) / 864e5 <= IDLE_D) return '';
  if (n <= IDLE_D) return back ? '' : own;
  if (!last && !has('Зала слави')) return own;
  if (n <= DONE_D) return !own && (STATE_ELSEWHERE.has(k) || bs.some(b => OUR_NOT.test(b))) ? '' : ST_IDLE;
  if (STATE_HOLD.has(k)) return ST_IDLE;
  if (n <= LONG_D) {
    if (['Raw', 'SmackDown', 'NXT', 'AEW', 'TNA'].some(has)) return ST_IDLE;
    if (!has('Зала слави') && (STATE_ELSEWHERE.has(k) || bs.some(b => OUR_NOT.test(b)))) return own;
  } else if (STATE_ELSEWHERE.has(k)) return own;
  return ST_DONE;
}
const OUR_NOT = /^(AAA|AJPW|NJPW|ROH|MLW|CMLL|Stardom|WOW)$/;
if (LAST_M.d) for (const k in WRESTLERS) {
  const w = WRESTLERS[k], bs = (w.brand || '').split(', ').filter(Boolean); if (w.died || bs.includes('Помер')) continue;
  let last = LAST_M.m[k] || ''; for (const a of PEOPLE[k.toLowerCase()].apps) if (a.match && a.v.date > LAST_M.d && a.v.category !== 'Спецвипуски') last = a.v.date > last ? a.v.date : last;
  const st = careerState(k, bs, last); if (st !== (bs.find(isState) || '')) autoState[k] = 1;
  if (autoState[k]) w.brand = [...bs.filter(b => !isState(b)), st].filter(Boolean).join(', ');
}
const byDate = (a, b) => (a.date || '').localeCompare(b.date || '');
const PICK_CAT = '🔥 Вибір авторів';
const LATER_CAT = 'Подивитися потім';        // особистий список глядача; кнопка є, лише коли він не порожній
const CLASSIC_CAT = 'Класика';              // усі шоу до 2010 року, незалежно від бренду
const isClassic = v => !!v.date && v.date < '2010';
const FREE_CAT = 'Безкоштовно';          // відкриті відео й нарізки — кнопка завжди є, навіть поки порожньо
const cats = ['Усі', FREE_CAT, CLASSIC_CAT, ...new Set([...VIDEOS].sort(byDate).reverse().map(v => v.category).filter(c => c && c !== FREE_CAT))];
if (VIDEOS.some(v => v.pick)) cats.push(PICK_CAT);
const allHosts = [...new Set(VIDEOS.flatMap(hostsOf))];

const today = new Date(); today.setHours(0, 0, 0, 0);
function isNew(v) {
  if (!v.date) return false;
  const d = new Date(v.date + 'T00:00:00');
  return (today - d) / 86400000 <= SITE.newDays && d <= today;
}
function yearsSince(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  let y = today.getFullYear() - d.getFullYear();
  if (today.getMonth() < d.getMonth() || (today.getMonth() === d.getMonth() && today.getDate() < d.getDate())) y--;
  return y;
}
const pYears = n => plural(n, 'рік', 'роки', 'років');

/* ---------- Збережений стан ---------- */
const KEY = 'catalog_state_v1';
let saved = { watched: {}, started: {}, later: {}, sortOld: false, hideWatched: false, noSpoilers: false, showRatings: false, noTitles: false };   // noTitles — сховати титули й рекорди в профілях і «Чинних чемпіонах»
try { Object.assign(saved, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}

/* Хмара Telegram: у Mini App позначки зберігаються в акаунті глядача
   і однакові на всіх його пристроях. Поза Telegram — лише пам'ять браузера.
   Позначка = час: +t — поставлено, −t — знято. При злитті перемагає новіша дія,
   тому знята на одному пристрої позначка не «воскресає» з іншого. */
const mergeMarks = (a, b) => { const o = { ...(a || {}) }; for (const id in b || {}) if (!o[id] || Math.abs(b[id]) > Math.abs(o[id])) o[id] = b[id]; return o; };
const CLOUD = (() => {
  try { return inTelegram && tg.CloudStorage && tg.isVersionAtLeast && tg.isVersionAtLeast('6.9') ? tg.CloudStorage : null; }
  catch (e) { return null; }
})();
const CHUNK = 4000;          // одне значення в CloudStorage — до 4096 символів
let cloudTimer = null, cloudReady = false;   // поки хмару не прочитано — не пишемо, щоб не затерти позначки з інших пристроїв
function saveCloud() {
  if (!CLOUD || !cloudReady) return;
  clearTimeout(cloudTimer);
  cloudTimer = setTimeout(() => {
    try {
      const str = JSON.stringify(saved);
      const n = Math.max(1, Math.ceil(str.length / CHUNK));
      for (let i = 0; i < n; i++) CLOUD.setItem('st_' + i, str.slice(i * CHUNK, (i + 1) * CHUNK));
      CLOUD.setItem('st_n', String(n));
    } catch (e) {}
  }, 600);
}
function loadCloud(done) {
  if (!CLOUD) return;
  try {
    CLOUD.getItem('st_n', (err, n) => {
      if (err) return;
      n = parseInt(n, 10);
      if (!n) { cloudReady = true; saveCloud(); return; }          // у хмарі ще порожньо — заливаємо локальне
      const keys = Array.from({ length: n }, (_, i) => 'st_' + i);
      CLOUD.getItems(keys, (err2, obj) => {
        if (err2 || !obj) return;
        let remote;
        try { remote = JSON.parse(keys.map(k => obj[k] || '').join('')); } catch (e) { return; }
        // зливаємо: позначки з обох місць, налаштування — з хмари
        const w = mergeMarks(saved.watched, remote.watched), st = mergeMarks(saved.started, remote.started), lt = mergeMarks(saved.later, remote.later);
        for (const id in w) if (w[id] > 0) delete st[id];
        saved = Object.assign({}, saved, remote, { watched: w, started: st, later: lt });
        cloudReady = true;
        try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
        saveCloud();
        done && done();
      });
    });
  } catch (e) {}
}
function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
  saveCloud();
}
const isWatched = v => saved.watched[v._id] > 0;
const isStarted = v => saved.started[v._id] > 0 && !isWatched(v);
const isLater = v => saved.later[v._id] > 0;
const laterList = () => VIDEOS.filter(isLater).sort((a, b) => saved.later[b._id] - saved.later[a._id]);   // останні додані — перші
function setLater(v, on) { saved.later[v._id] = on ? Date.now() : -Date.now(); persist(); if (on) gcEvent('later-' + v._id, 'Потім: ' + v.title); }
function setWatched(v, on) {
  if (on && !isWatched(v)) gcEvent('watched-' + v._id, 'Переглянуто: ' + v.title);
  if (on) { saved.watched[v._id] = Date.now(); delete saved.started[v._id]; if (isLater(v)) saved.later[v._id] = -Date.now(); }
  else saved.watched[v._id] = -Date.now();
  persist();
}
function markStarted(v) { if (!isWatched(v)) { saved.started[v._id] = Date.now(); persist(); } }


/* ---------- Лічильник відвідувань (GoatCounter) ----------
   Сторінки — шляхами (/v/…, /w/…, /t/…), дії — подіями без «/» на початку (watch…, later…, watched…, subscribe, search-none…).
   На пристрої адміна скрипт не вантажиться: свої заходи не рахуємо, і чужий код не працює поруч із ключем GitHub. */
const gcQueue = []; let gcLast = '';
function gcStart() {                         // викликається один раз, наприкінці завантаження
  if (!SITE.goatcounter || isAdmin()) { gcQueue.length = 0; return; }
  window.goatcounter = { no_onload: true, allow_frame: true };   // allow_frame: Telegram Web відкриває застосунок у фреймі
  const sc = document.createElement('script');
  sc.async = true; sc.src = 'https://gc.zgo.at/count.js'; sc.dataset.goatcounter = `https://${SITE.goatcounter}.goatcounter.com/count`;
  sc.onload = () => gcQueue.splice(0).forEach(gcSend);
  document.head.appendChild(sc);
}
function gcSend(x) { try { window.goatcounter.count(x); } catch (e) {} }
function gcCount(x) { if (!SITE.goatcounter || isAdmin()) return; if (window.goatcounter && window.goatcounter.count) gcSend(x); else if (gcQueue.length < 50) gcQueue.push(x); }
function gcHit(path, title) { if (path === gcLast) return; gcLast = path; gcCount({ path, title }); }       // сторінка; перемальовування тієї самої не рахується
function gcEvent(path, title) { gcCount({ path, title, event: true }); }
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a, .p-embed'); if (!a) return;
  if (a.id === 'chanBtn' || a.matches('.sub-hint, .sub-go')) return gcEvent('subscribe', 'Підписка');
  if (a.id === 'donBtn') return gcEvent('donate', 'Задонатити');
  if (current && a.closest('#detail') && a.matches('.w-free, .w-paid, .watch, .p-play, .p-embed, .q480')) {
    const free = a.matches('.w-free, .free480') || current.category === FREE_CAT;
    gcEvent((free ? 'watch-free-' : 'watch-') + current._id, 'Дивитися: ' + current.title);
  }
}, true);
let gcNone = 0;
function gcSearch() {                        // пошук, який нічого не знайшов: рахуємо, коли людина перестала друкувати
  clearTimeout(gcNone); gcNone = setTimeout(() => { const q = search.value.trim().toLowerCase().slice(0, 40); if (q.length > 2 && !sgFind(q).length && !lineFind(q).n && !VIDEOS.some(v => qMatch(videoHay(v), q))) gcEvent('search-none-' + q, 'Не знайдено: ' + q); }, 2500);
}

/* ---------- Випуск із закритого каналу, а підписки нема (31.12.2026) ----------
   Без підписки Telegram посилання t.me/c/… просто не відкриває й нічого не пояснює, а сайт не може дізнатися, чи вона є (потрібен сервер із ботом).
   Тому перед першим переглядом із кожного закритого каналу — пояснення й вибір. «Маю підписку» запам'ятовується на пристрої (subOk), далі все відкривається одразу. */
const SUB_LS = 'subOk', AEW_CH = '3010870480'; let subDlg = null;
const subOk = () => { try { return JSON.parse(localStorage.getItem(SUB_LS)) || []; } catch (e) { return []; } };
const privChan = h => (/^https:\/\/t\.me\/c\/(\d+)\//.exec(h || '') || [])[1];
function subClose() { if (!subDlg) return false; const d = subDlg; subDlg = null; d.close(); d.remove(); return true; }
function subAsk(a, ch) {
  const v = a.closest('#detail') && current, free = v && (v.freeLink || v.free480), d = document.createElement('dialog'); subClose(); d.className = 'sub-dlg'; d.setAttribute('aria-labelledby', 'subT');
  d.innerHTML = `<button type="button" class="sub-x" data-sub="x" aria-label="Закрити">×</button><h2 id="subT">Відео — для підписників</h2>
    <p>Воно лежить у закритому Telegram-каналі${ch === AEW_CH ? ' з AEW' : ''}. Без підписки Telegram його не відкриє.</p>
    <a class="watch sub-go" href="${esc(SITE.channel)}" target="_blank" rel="noopener">Оформити підписку</a>
    <button type="button" class="sub-have" data-sub="have">Маю підписку — дивитися</button>
    ${free ? `<a class="sub-free" href="${esc(free)}" target="_blank" rel="noopener">${v.freeLink ? 'Дивитися цей випуск безкоштовно' : 'Дивитися безкоштовно у 480p'}</a>` : `<a class="sub-free" href="${esc(videosHash({ show: FREE_CAT }))}">Подивитися безкоштовні випуски</a>`}
    <small>Щойно оформиш — повертайся сюди й тисни «Маю підписку».</small>`;
  d.addEventListener('click', e => {
    const x = e.target.closest('a, button'); if (!x) { if (e.target === d) subClose(); return; }
    if (x.dataset.sub === 'x') return subClose();
    if (x.dataset.sub === 'have') { try { localStorage.setItem(SUB_LS, JSON.stringify([...new Set([...subOk(), ch])])); } catch (e) {}
      subOnce = a; subClose(); if (a.isConnected) a.click(); else if (inTelegram) tg.openTelegramLink(a.href); else window.open(a.href, '_blank', 'noopener'); return; }
    if (x.matches('.sub-go')) { if (inTelegram) { e.preventDefault(); tg.openTelegramLink(x.href); } return; }   // вікно лишається: повернувся з бота — є куди натиснути
    if (/^https:/.test(x.getAttribute('href')) && inTelegram) { e.preventDefault(); tg.openTelegramLink(x.href); }
    subClose();
  });
  d.addEventListener('close', () => { if (subDlg === d) subClose(); });
  document.body.append(d); subDlg = d; d.showModal(); gcEvent('sub-ask', 'Вікно «для підписників»');
}
let subOnce = null;                          // пам'ять заборонена — все одно відкрити той випуск, на який натиснули
window.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[href]'), ch = a && !a.closest('.sub-dlg') && privChan(a.href); if (!ch || !SITE.channel) return;
  if (subOnce === a) { subOnce = null; return; }
  if (isAdmin() || subOk().includes(ch)) return;
  e.preventDefault(); e.stopImmediatePropagation(); subAsk(a, ch);
}, true);
window.addEventListener('hashchange', subClose);

/* ---------- Вкладки ---------- */
let tab = 'home', tabGo = false, tabDrawn = false;             // tabGo — вкладку міняють натиском (а не «Назад» чи пошуком): на ПК — із «Засвіткою»
function goTab(h) {
  const was = location.hash, y = window.scrollY; location.hash = h; if (location.hash === was) return;
  tabGo = true; if (window.lkTab && window.lkTab.ok()) window.scrollTo({ top: y, behavior: 'instant' });   // стара сторінка гасне на місці; нагору — вже нова
}
function setTab(t, over) {                   // over — щойно була відкрита сторінка поверх вкладки
  const from = tab, go = tabGo; tabGo = false;
  if (t === 'videos' && tab !== t) newPicks();
  tab = t;
  document.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === t));
  document.body.dataset.tab = t; document.querySelectorAll('#botNav button').forEach(b => { const a = b.dataset.nb === t; b.classList.toggle('on', a); a ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); });
  search.placeholder = t === 'home' ? 'Пошук: випуск, рестлер, матч…' : t === 'roster' ? 'Пошук рестлера…' : t === 'ratings' ? 'Пошук у рейтингах…' : 'Пошук: випуск, рестлер, матч…';
  search.value = t === 'roster' ? $('rSearch').value : t === 'ratings' ? kq : vq; sDot();
  const show = () => {
    $('paneHome').hidden = t !== 'home';
    $('headVideos').hidden = $('paneVideos').hidden = t !== 'videos';
    $('headRoster').hidden = $('paneRoster').hidden = t !== 'roster';
    $('headRatings').hidden = $('paneRatings').hidden = t !== 'ratings';
    renderTab();
  };
  // ПК, «Засвітка»: стара вкладка гасне за світлом, на його піку відкривається нова (js/leak.js)
  if (!(go && from !== t && window.lkTab && window.lkTab(over, () => { show(); window.scrollTo({ top: 0, behavior: 'instant' }); }))) { if (window.lkTab) window.lkTab.cancel(); show(); tabDrawn = true; }
  if (from !== t && (t === 'videos' || t === 'roster')) gcHit('/' + t, t === 'videos' ? 'Випуски' : 'Рестлери');
  updateBack();
}
function renderTab() { tab === 'home' ? renderHome() : tab === 'roster' ? renderRoster() : tab === 'ratings' ? renderRatings() : render(); }
const TAB_HASH = { home: '', get videos() { return videosHash(); }, roster: '#roster', ratings: '#ratings' };
const champsHash = () => '#champions' + (kChOrg === 'WWE' ? '' : '-' + kChOrg.toLowerCase());
const tabOfHash = h => /^#champions/.test(h) ? 'ratings' : /^#(videos(\?|$)|l-)/.test(h) ? 'videos' : h === '#roster' ? 'roster' : h === '#ratings' ? 'ratings' : 'home';
$('homeLink').addEventListener('click', e => {
  e.preventDefault();
  activeCat = 'Усі'; activeYear = ALL_YEARS; activeName = null; activeHost = null; showAll = false; vq = ''; search.value = ''; sDot();
  if (location.hash && location.hash !== '#') { goTab(''); if (window.lkTab && window.lkTab.ok() && tab !== 'home') return; } else setTab('home');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.querySelector('.tb-nav').addEventListener('click', e => {
  const b = e.target.closest('button.tab'); if (!b) return;
  goTab(TAB_HASH[b.dataset.tab] || '');
});
// телефон: вкладки внизу екрана. Натиск на ту саму вкладку — нагору сторінки
$('botNav').addEventListener('click', e => {
  const b = e.target.closest('button'), t = b && b.dataset.nb; if (!t) return;
  if (t === 'back') { goBack(); return; }
  if (t === 'search') { sOpen(); return; }
  if (t === tab && !sOver()) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  const was = location.hash; goTab(TAB_HASH[t] || '');
  if (location.hash !== was) addEventListener('hashchange', () => window.scrollTo({ top: 0, behavior: 'instant' }), { once: true });   // нова вкладка — згори, щойно її намальовано
});

/* ---------- Каталог випусків ---------- */
const ALL_YEARS = 'Усі роки';
let activeCat = 'Усі', activeYear = ALL_YEARS, activeHost = null, activeName = null;
let ppvOnly = false;   // у вкладці AEW — лише PPV (кнопка «PPV»)
let vq = '', showAll = false;      // пошук по випусках; «Усі →» на головній

/* Фільтри «Випусків» — в адресі: #videos?show=Raw&year=2023&who=RomanReigns&q=…&sort=best. Адреса — головна: перезавантаження,
   «Назад» і посилання повертають той самий список; голе #videos — без фільтрів. render() сам дописує адресу (syncHash).
   #l-<base64url тих самих параметрів> — для «Поділитися» через Telegram (startapp приймає лише A-Z, 0-9, _ і -). */
let viewSort = null;               // сортування з посилання: діє, поки глядач не вибере своє; у налаштування не пишеться
function videosHash(f) {           // f — готовий набір параметрів; без нього — те, що вибрано зараз
  const p = new URLSearchParams(f || {});
  if (!f) {
    if (activeCat !== 'Усі') p.set('show', activeCat); else if (showAll) p.set('all', '1');
    if (activeYear !== ALL_YEARS) p.set('year', activeYear);
    if (activeName && PEOPLE[activeName]) p.set('who', PEOPLE[activeName].raw);
    if (activeHost) p.set('host', activeHost);
    if (ppvOnly && activeCat === 'AEW') p.set('ppv', '1');
    if (vq.trim()) p.set('q', vq.trim());
    if (!isBlocks() && sortMode() !== 'new') p.set('sort', sortMode());
  }
  const q = p.toString(); return '#videos' + (q ? '?' + q : '');
}
function readFilters(hash) {
  let m = hash.match(/^#videos(?:\?(.*))?$/), q = m && (m[1] || '');
  if (!m && (m = hash.match(/^#l-([\w-]+)$/))) try { q = new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))); } catch (e) { q = ''; }
  if (!m) return;
  const p = new URLSearchParams(q), c = p.get('show'), who = aliasLow(p.get('who') || ''), sort = p.get('sort');
  activeCat = c && (cats.includes(c) || c === LATER_CAT || c === PICK_CAT || c === FREE_CAT) ? c : 'Усі';
  showAll = p.has('all'); ppvOnly = p.has('ppv');
  activeYear = /^\d{4}$/.test(p.get('year') || '') ? p.get('year') : ALL_YEARS;
  activeName = PEOPLE[who] ? who : null; activeHost = p.get('host') || null;
  if ((p.get('q') || '') !== vq.trim()) vq = p.get('q') || '';      // пробіл у кінці, поки друкують, не чіпаємо
  viewSort = V_SORT.some(x => x[0] === sort) ? sort : null;
}
function syncHash() {              // той самий крок історії, лише нова адреса
  if (tab !== 'videos' || !/^#(videos(\?|$)|l-)/.test(location.hash)) return;
  const h = videosHash(); if (h === location.hash) return;
  try { history.replaceState(history.state, '', h); } catch (e) {}
}

/* Одразу видно лише ключові категорії, решта — у списку «Ще» */
const KEY_CATS = ['PLE', 'Raw', 'SmackDown'];
/* Безкоштовне відео з назвою шоу (RAW — …, SmackDown …, #NXT в описі) показується і в категорії цього шоу */
const reEsc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const freeShowCat = v => {
  if (v.category !== FREE_CAT) return '';
  if (v._fsc !== undefined) return v._fsc;
  const shows = cats.filter(c => c !== 'Усі' && c !== FREE_CAT && c !== CLASSIC_CAT && c !== 'PLE' && c !== 'Спецвипуски');
  const hit = re => shows.find(c => re(c).test(v.title || '')) || shows.find(c => new RegExp('#' + reEsc(c).replace(/ /g, '_?') + '(?![\\wА-яІіЇїЄєҐґ])', 'i').test(v.description || ''));
  return (v._fsc = hit(c => new RegExp('^\\W*' + reEsc(c) + '(?![\\wА-яІіЇїЄєҐґ])', 'i')) || '');
};
// безкоштовний: з категорії «Безкоштовно» або платний випуск, якому в адмінці дали безкоштовне посилання (freeLink)
const isFree = v => v.category === FREE_CAT || !!v.freeLink || !!v.free480;   // free480 — безкоштовна лише 480p
const inCat = (v, c) => c === 'Усі' ? true : c === LATER_CAT ? isLater(v) : c === PICK_CAT ? !!v.pick : c === CLASSIC_CAT ? isClassic(v) : c === FREE_CAT ? isFree(v) : v.category === c || freeShowCat(v) === c;
const moreCats = () => [...(laterList().length || activeCat === LATER_CAT ? [LATER_CAT] : []), ...(cats.includes(PICK_CAT) ? [PICK_CAT] : []),
  ...cats.filter(c => c !== 'Усі' && c !== PICK_CAT && c !== FREE_CAT && !KEY_CATS.includes(c)), FREE_CAT];
const catIcon = c => c === LATER_CAT ? '🔖 ' : c === FREE_CAT ? '🆓 ' : c === CLASSIC_CAT ? '📼 ' : '';

/* Випадаючий список: кнопка .dd-b + меню .dd-m; відкривається одне за раз, закривається кліком повз або Esc */
const ddHTML = (label, menu, cls = '', btnCls = 'tool') => `<button class="${btnCls} dd-b" aria-haspopup="true" aria-expanded="false">${label}</button><div class="dd-m ${cls}" hidden>${menu}</div>`;
/* Вкладки на телефоні: перші CHIPS_MAIN — у рядку, решта — у списку «Ще» (вибрана з нього показується на самій кнопці).
   list — готові кнопки .chip; на ширших екранах — усі в рядок, як були */
const PHONE = matchMedia('(max-width: 600px)'), CHIPS_MAIN = 3;
function chipsRow(box, list) {
  const more = PHONE.matches && list.length > CHIPS_MAIN + 1;
  box.classList.toggle('has-more', more);
  if (!more) { box.innerHTML = list.join(''); return; }
  const rest = list.slice(CHIPS_MAIN), on = rest.find(x => x.includes('class="chip active"'));
  box.innerHTML = list.slice(0, CHIPS_MAIN).join('')
    + `<div class="dd">${ddHTML(on ? on.replace(/^<button[^>]*>|<\/button>$/g, '') : 'Ще', rest.map(x => x.replace('class="chip', 'class="dd-i')).join(''), '', `chip${on ? ' active' : ''}`)}</div>`;
}
PHONE.addEventListener('change', () => { if (!$('headRoster').hidden) renderRoster(); if (!$('headRatings').hidden) renderRatings(); if (!$('headVideos').hidden) render(); });
/* Роки: «усі», кілька останніх — кнопками, решта — у списку «Інші роки» (вибраний зі списку видно на самій кнопці). all — [значення, напис], attr — data-… кнопки */
function yearsRow(box, all, years, cur, attr) {
  const n = PHONE.matches ? 2 : 4, main = years.length > n + 1 ? years.slice(0, n) : years, rest = years.slice(main.length), on = rest.includes(cur);
  const b = (v, l, c) => `<button class="${c}${v === cur ? ' active' : ''}" ${attr}="${esc(v)}">${esc(l)}</button>`;
  box.classList.add('has-more');
  box.innerHTML = b(all[0], all[1], 'chip') + main.map(y => b(y, y, 'chip')).join('')
    + (rest.length ? `<div class="dd">${ddHTML(on ? esc(cur) : 'Інші роки', rest.map(y => b(y, y, 'dd-i')).join(''), 'years only', `chip${on ? ' active' : ''}`)}</div>` : '');
}
function ddClose() {
  document.querySelectorAll('.dd-m:not([hidden])').forEach(m => { m.hidden = true; m.parentElement.querySelector('.dd-b').setAttribute('aria-expanded', 'false'); });
}
document.addEventListener('click', e => {
  const b = e.target.closest('.dd-b');
  if (!b) { if (!e.target.closest('.dd-m')) ddClose(); return; }
  const m = b.parentElement.querySelector('.dd-m'), open = m.hidden;
  ddClose(); if (!open) return;
  m.hidden = false; b.setAttribute('aria-expanded', 'true'); m.style.left = '0px';
  const r = m.getBoundingClientRect(), vw = document.documentElement.clientWidth;      // не вилазити за край екрана
  const want = b.closest('.sortz') ? b.offsetWidth - r.width : 0;                        // список сортування — по правому краю кнопки
  m.style.left = Math.max(14 - r.left, Math.min(want, vw - 14 - r.right)) + 'px';
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') ddClose(); });

function baseFilter(v, ignoreYear) {
  if (!inCat(v, activeCat)) return false;
  if (!ignoreYear && activeYear !== ALL_YEARS && yearOf(v) !== activeYear) return false;
  if (activeHost && !hostsOf(v).includes(activeHost)) return false;
  if (activeName && !inCardOf(v, activeName)) return false;
  if (ppvOnly && activeCat === 'AEW' && !isPPV(v)) return false;
  if (saved.hideWatched && isWatched(v)) return false;
  return true;
}
function renderHeader() {
  $('sortDd').innerHTML = ddHTML('↕ ' + V_SORT.find(x => x[0] === sortMode())[PHONE.matches ? 2 : 1], V_SORT.map(([id, l]) =>
    `<button class="dd-i ${sortMode() === id ? 'active' : ''}" data-vs="${id}">${l}</button>`).join(''), '', 'sort-b');
  $('sortBox').hidden = isBlocks();            // у блоках порядок сталий — сортувати нічого
  $('hideBtn').classList.toggle('on', saved.hideWatched);
  $('hideBtn').innerHTML = saved.hideWatched ? '🙈' : '👁';
  $('hideBtn').title = saved.hideWatched ? 'Переглянуті сховано — показати' : 'Сховати переглянуті';
  $('hideBtn').setAttribute('aria-label', $('hideBtn').title);
  $('hideBtn').setAttribute('aria-pressed', saved.hideWatched);
  $('rateBtn').classList.toggle('on', saved.showRatings);
  $('rowsBtn').hidden = !PHONE.matches || isBlocks(); $('rowsBtn').classList.toggle('on', !!saved.compact); $('rowsBtn').setAttribute('aria-pressed', !!saved.compact);
  $('rowsBtn').title = saved.compact ? 'Великі картки' : 'Компактний список'; $('rowsBtn').setAttribute('aria-label', $('rowsBtn').title);
  $('ppvBtn').hidden = activeCat !== 'AEW'; $('ppvBtn').classList.toggle('on', ppvOnly); $('ppvBtn').setAttribute('aria-pressed', ppvOnly);
  const keys = ['Усі', ...KEY_CATS], inMore = !keys.includes(activeCat);
  $('filters').innerHTML = keys.map(c => `<button class="chip ${c === activeCat ? 'active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('')
    + `<div class="dd" id="moreBox">${ddHTML(inMore ? catIcon(activeCat) + esc(activeCat) : 'Ще', moreCats().map(c => { const n = VIDEOS.filter(v => inCat(v, c)).length;
      return `<button class="dd-i ${c === activeCat ? 'active' : ''}" data-cat="${esc(c)}"><span>${catIcon(c)}${esc(c)}</span><small>${n || 'скоро'}</small></button>`; }).join(''), '', `chip${inMore ? ' active' : ''}`)}</div>`;

  const avail = new Set(VIDEOS.filter(v => baseFilter(v, true)).map(yearOf));
  if (activeYear !== ALL_YEARS && !avail.has(activeYear)) activeYear = ALL_YEARS;
  const years = [...avail].sort((a, b) => sortMode() === 'old' ? a.localeCompare(b) : b.localeCompare(a));
  $('yearBox').hidden = years.length < 2 && activeYear === ALL_YEARS;
  $('yearBox').innerHTML = ddHTML(`📅 ${esc(activeYear)}`, [ALL_YEARS, ...years].map(y =>
    `<button class="dd-i ${y === activeYear ? 'active' : ''}" data-year="${esc(y)}">${esc(y)}</button>`).join(''), 'years', `tool${activeYear !== ALL_YEARS ? ' on' : ''}`);

  const pills = [];
  if (activeName) pills.push(`<span class="pill">Випуски з: <b>${esc(nameLabel(PEOPLE[activeName].raw))}</b><button data-clear="name" aria-label="Скинути">×</button></span>`);
  if (showAll && activeCat === 'Усі' && activeYear === ALL_YEARS && !activeName) pills.push(`<span class="pill">📺 Усі випуски<button data-clear="all" aria-label="На головну">×</button></span>`);
  if (activeHost) pills.push(`<span class="pill">🎙 Ведучий: <b>${esc(activeHost)}</b><button data-clear="host" aria-label="Скинути">×</button></span>`);
  $('activeBar').innerHTML = pills.join(' ');
  $('activeBar').classList.toggle('show', pills.length > 0);
}
/* Обкладинки 4:3 (старі шоу 1998/2005): картинка повністю, без обрізання,
   а порожні боки заповнює розмита копія тієї ж картинки — картка лишається 16:9 */
function posterFit(img) {
  if (img.dataset.late) posterLate(img);
  const r = img.naturalWidth / img.naturalHeight, box = img.parentElement;
  if (!box || !r) return;
  const fit = r < 1.6 || r > 1.95;
  box.classList.toggle('pfit', fit);
  if (fit) box.style.setProperty('--pbg', `url("${img.currentSrc || img.src}")`);
}
/* Обкладинка за датою: posters/by-date/РРРРММДД.webp (досить завантажити файл у теку — скрипти не потрібні).
   Має перевагу над автообкладинкою posters/t/, але не над постером, вказаним вручну.
   Якщо в одну дату кілька випусків — posters/by-date/РРРРММДД-<категорія>.webp (20221007-smackdown.webp); RAW і SmackDown беруть і просту назву. */
const POSTER_DATE_DIR = 'posters/by-date/';
let DATE_EPS = null;
function datePosters(v) {
  if (!v.date || !v.category) return [];
  if (!DATE_EPS) { DATE_EPS = {}; for (const x of VIDEOS) if (x.date) DATE_EPS[x.date] = (DATE_EPS[x.date] || 0) + 1; }
  const d = POSTER_DATE_DIR + v.date.replace(/-/g, '');
  if ((DATE_EPS[v.date] || 0) < 2) return [d + '.webp'];
  const cat = String((v.category === FREE_CAT && freeShowCat(v)) || v.category).toLowerCase().replace(/[^a-z0-9]/g, '');   // безкоштовний RAW — як RAW
  return /^(raw|smackdown)$/.test(cat) ? [`${d}-${cat}.webp`, d + '.webp'] : [`${d}-${cat}.webp`];
}
/* Телефон: малі копії обкладинок — posters/s/ (робить tools/small_posters.py у notes, список — js/small-posters.js). Нема копії — оригінал */
const SMALL = new Set(Object.entries(typeof SMALL_POSTERS === 'object' ? SMALL_POSTERS : {}).flatMap(([d, n]) => n.split('|').map(x => (d && d + '/') + x + '.webp')));
function smallPoster(u) {
  if (!u || !PHONE.matches) return u;
  const m = decHash(u).match(/^(?:https:\/\/raw\.githubusercontent\.com\/ciempank\/bandershtat\/(?:refs\/heads\/)?main\/)?posters\/([^?]+)$/);
  return m && SMALL.has(m[1]) ? 'posters/s/' + m[1].split('/').map(encodeURIComponent).join('/') : u;
}
// обкладинка за датою, про яку список ще не знає (щойно завантажена): готову картинку не затримуємо, а перевіряємо вже після неї
const LATE = {};
function posterLate(img) {
  const us = img.dataset.late.split('|'); delete img.dataset.late;
  const look = u => LATE[u] = LATE[u] || new Promise(ok => { const i = new Image(); i.onload = () => ok(true); i.onerror = () => ok(false); i.src = u; });
  (async () => { for (const u of us) if (await look(u)) { if (img.isConnected) img.src = u; return; } })();
}
function posterHTML(v, big) {   // big — обкладинка на всю ширину сторінки: завжди оригінал
  const ph = `<div class="ph" style="background:${grad(v.title)}">${esc(v.title)}</div>`;
  const auto = !v.poster || v.poster.startsWith(POSTER_AUTO_DIR);
  let srcs = [...(auto ? datePosters(v) : []), v.poster].filter(Boolean), late = [];
  if (!srcs.length) return ph;
  if (!big && PHONE.matches) {
    const i = srcs.findIndex(u => smallPoster(u) !== u);      // перша, що має малу копію; ті, що перед нею, — перевірити потім
    if (i >= 0) { late = srcs.slice(0, i); srcs = [smallPoster(srcs[i]), ...srcs]; }
  }
  return `<img src="${esc(srcs[0])}" alt="" loading="lazy" data-alt="${esc(srcs.slice(1).join('|'))}"${late.length ? ` data-late="${esc(late.join('|'))}"` : ''} data-fb="${esc(ph)}" onload="posterFit(this)" onerror="posterNext(this)">`;
}
function posterNext(img) {   // наступна обкладинка зі списку, а коли їх нема — заглушка
  const rest = img.dataset.alt ? img.dataset.alt.split('|') : [];
  if (rest.length) { img.dataset.alt = rest.slice(1).join('|'); img.src = rest[0]; } else img.outerHTML = img.dataset.fb;
}
/* ---------- ОЦІНКИ ----------
   VIEWER_RATINGS — оцінки підписників з таблиць каналу.
   Шоу → рік → місяць → [епізод 1, епізод 2, …]. «Епізод N» = N-й випуск шоу в цьому місяці,
   тому оцінка сама знаходить випуск за датою (category + date у VIDEOS). null — ще немає (TBA).
   Оцінки авторів і матчів пишуться прямо у випуску:
     authors: { 'Дік': 7.5, 'Фос': 8, 'Безлад': 6.5 },
     matchRatings: [3.00, 3.31, 2.20],        // по черзі для матчів у таймлайні, з 5 (або matches: […] у таблицях нижче)
     viewers: 7.12,                           // (необов'язково) якщо треба задати вручну */
const VIEWER_RATINGS = {
  Raw: {
    2024: {
      1:  [8.07, 6.87, 6.82, 6.72, 7.41],
      2:  [6.87, 8.12, 7.39, 6.80],
      3:  [7.00, 7.04, 7.19, 9.12],
      4:  [8.31, 7.90, 7.87, 7.04, 6.02],
      5:  [7.41, 7.17, 6.75, 7.82],
      6:  [7.26, 7.63, 8.90, 7.62],
      7:  [7.32, 7.54, 7.75, 7.71, 7.01],
      8:  [8.92, 7.81, 6.98, 7.67],
      9:  [7.24, 7.80, 7.85, 8.38, 8.87],
      10: [6.71, 7.13, 7.22, 6.88],
      11: [7.60, 7.00, 6.92, 6.75],
      12: [8.95, 7.40, 7.35, 6.29, 7.75],
    },
    2025: {
      1:  [9.10, 8.28, 7.55, 7.17],
      2:  [7.16, 6.59, 7.02, 7.42],
      3:  [7.66, 8.13, 7.39, 6.60, 7.53],
      4:  [7.67, 6.71, 9.33, 7.44],
      5:  [7.49, 5.72, 7.08, 7.21],
      6:  [6.20, 8.49, 7.26, 7.21, 6.83],
      7:  [7.49, 7.47, 6.74, 5.78],
      8:  [6.60, 7.11, 7.50, 7.15],
      9:  [6.30, 6.77, 7.22, 7.14, 6.66],
      10: [7.94, 8.60, 7.53, 5.75],
      11: [7.66, 8.88, 9.36, 7.07],
      12: [7.41, 6.68, 7.00, 5.26, 7.42],
    },
    2026: {
      1:  [7.57, 5.45, 6.52, 6.74],
      2:  [6.46, 6.04, 6.04, 8.16],
      3:  [8.02, 7.03, 7.21, 5.89, 6.85],
      4:  [6.55, 6.30, 7.74, 7.06],
      5:  [6.13, 5.86, 8.08, 7.15],
      6:  [8.18, 7.18, 5.26, 5.28, 7.83],
      7:  [8.13, 7.43, 6.20, 5.58],
      8:  [7.76, 5.17, 7.71, 6.55, 6.47],
      9:  [6.00, 8.01, 6.70, 7.00],
      10: [6.31, 6.38, 6.10, 6.00],
      11: [7.90, 6.45, 7.00, 6.38, 4.85],
      12: [6.50, 6.50, 4.90, 6.09],
    },
  },
  SmackDown: {
    2024: {
      1:  [7.33, 7.18, 7.37, 6.96],
      2:  [7.74, 7.29, 7.74, 6.48],
      3:  [8.07, 8.22, 7.59, 7.85, 7.29],
      4:  [7.40, 7.18, 7.11, 6.66],
      5:  [7.14, 6.59, 6.55, 6.74, 7.44],
      6:  [7.14, 6.77, 7.95, 7.47],
      7:  [6.80, 6.06, 5.59, 5.28],
      8:  [6.52, 7.34, 6.88, 6.19, 5.49],
      9:  [6.34, 8.67, 7.53, 7.13],
      10: [7.98, 8.16, 7.09, 8.77],
      11: [7.11, 7.68, 7.66, 8.93, 7.63],
      12: [7.44, 7.11, 6.00, 7.10],
    },
    2025: {
      1:  [8.46, 7.41, 7.63, 5.86, 6.86],
      2:  [6.77, 7.84, 7.72, 7.76],
      3:  [7.08, 7.77, 6.02, 6.83],
      4:  [7.68, 6.31, 6.91, 8.56],
      5:  [6.21, 7.53, 6.89, 7.59, 5.97],
      6:  [7.68, 8.27, 8.33, 7.72],
      7:  [5.54, 6.52, 6.73, 5.34],
      8:  [6.03, 6.93, 5.04, 6.38, 6.43],
      9:  [9.40, 7.50, 6.85, 5.51],
      10: [6.14, 8.00, 4.92, 6.09, 5.97],
      11: [6.20, 6.03, 6.45, 5.08],
      12: [6.00, 5.80, 4.52, 8.00],
    },
    2026: {
      1:  [8.15, 8.56, 6.15, 6.17, 5.62],
      2:  [6.50, 6.27, 6.04, 6.70],
      3:  [5.48, 7.38, 7.32, 5.43],
      4:  [4.97, 5.53, 5.81, 6.13],
      5:  [6.50, 5.72, 6.65, 5.63, 5.17],
      6:  [6.61, 5.91, 5.91, 6.00],
      7:  [5.92, 6.77, 6.40, 6.31, 5.31],
      8:  [6.94, 7.44, 6.25, 6.50],
      9:  [6.70, 6.82, 5.43, 6.55],
      10: [6.82, 6.90, 5.00, 5.53, 6.90],
      11: [6.50, 5.60, 6.00, 6.33],
      12: [5.00, 6.17, 7.11, 6.22],
    },
  },
};
/* Оцінки Raw і SmackDown: автори, а де є — глядачі й кількість голосів. Ключ — дата випуску. */
/* DATE_RATINGS → js/catalog-data.js */
/* Супершоу / PLE. Дат тут немає — випуск знаходиться за назвою:
   усі слова з name мають бути в назві випуску (регістр і «Night/Ніч» не важливі).
   Якщо не знаходить — у випуску можна вказати ratingName: 'Survivor Series 2026'. */
const NAMED_RATINGS = [
  { name: 'Elimination Chamber 2025', 'Дік': 8 },
  { name: 'Wrestlemania 25', 'Дік': 6 },
  { name: 'Elimination Chamber 2012', 'Дік': 5 },
  { name: 'No Way Out 2009', 'Дік': 9 },
  { name: 'Money in The Bank 2016', 'Дік': 7 },
  { name: 'NXT Battleground 2025', 'Дік': 8 },
  { name: 'Суботня Головна Подія 39', 'Дік': 6 },
  { name: 'Backlash 2025', 'Дік': 7 },
  { name: 'Wrestlemania 41 Ніч 1', 'Дік': 4 },
  { name: 'Wrestlemania 41 Ніч 2', 'Дік': 7 },
  { name: 'Royal Rumble 1998', 'Дік': 7, viewers: 8.1 },
  { name: 'Money in The Bank 2024', 'Дік': 6 },
  { name: 'Clash at the Castle 2022', 'Дік': 9 },
  { name: 'WWF No Way Out', 'Дік': 5, viewers: 7.38 },
  { name: 'Night of Champions 2012', 'Дік': 9, votes: 64 },
  { name: 'Night of Champions 2025', 'Дік': 7, 'Фос': 9, votes: 946 },
  { name: 'Summerslam 2025 Ніч 1', 'Дік': 0 },
  { name: 'Evolution 2025', 'Дік': 7.5, 'Фос': 7, 'Безлад': 7, votes: 177 },
  { name: 'All In 2025', 'Дік': 7, 'Фос': 9, 'Безлад': 9, votes: 233 },
  { name: 'Clash in Paris 2025', 'Дік': 8.5, 'Безлад': 8, votes: 877 },
  { name: 'Wrestlemania 42 Ніч 1', 'Дік': 5, 'Фос': 5 },
  { name: 'Summerslam 2025 Ніч 2', 'Дік': 7, 'Фос': 8, 'Безлад': 7 },
  { name: 'Summerslam 2026 Ніч 1', 'Дік': 2, 'Фос': 3, 'Безлад': 3 },
  { name: 'Wrestlemania 14', 'Дік': 8 },
  { name: 'Wrestlepalooza 2025', 'Дік': 6, 'Фос': 6, 'Безлад': 6 },
  { name: 'All Out 2025', 'Дік': 5.5, 'Фос': 7, 'Безлад': 6, votes: 85 },
  { name: 'Crown Jewel 2025', 'Дік': 7.5, 'Фос': 10, 'Безлад': 8, votes: 1035 },
  { name: 'Survivor Series 2025', 'Дік': 5, 'Безлад': 4, votes: 1346 },
  { name: 'Royal Rumble 2005', 'Дік': 8 },
  { name: 'No Way Out 2005', 'Дік': 6.5 },
  { name: 'Elimination Chamber 2026', 'Дік': 4, 'Фос': 5, 'Безлад': 3 },
  { name: 'Wrestlemania 32', 'Дік': 7.5 },
  { name: 'Revolution 2026', 'Дік': 6.5, 'Фос': 7 },
  { name: 'Wrestlemania 21', 'Дік': 9.5 },
  { name: 'Wrestlemania 42 Ніч 2', 'Дік': 5, 'Фос': 7, 'Безлад': 7 },
  { name: 'Backlash 2005', 'Дік': 7.5 },
  { name: 'Backlash 2026', 'Дік': 6, 'Фос': 6, 'Безлад': 5 },
  { name: 'Judgment Day 2005', 'Дік': 7 },
  { name: 'Clash in Italy 2026', 'Дік': 6, 'Безлад': 6 },
  { name: 'Night of Champions 2026', 'Дік': 5, 'Фос': 4, 'Безлад': 6 },
  { name: 'Vengeance 2005', 'Дік': 8, 'Фос': 6 },
  { name: 'Summerslam 2026 Ніч 2', 'Дік': 6, 'Фос': 6, 'Безлад': 6 },
  { name: 'Money in the Bank 2026', 'Дік': 4, 'Фос': 4 },
  { name: 'Crown Jewel 2026', 'Дік': 4, 'Фос': 4 },
  { name: 'Survivor Series 2026', 'Дік': 4, 'Фос': 3, matches: [2.93, 3.99, 2.31, 2.87] },
  { name: 'Wrestlepalooza 2026', 'Дік': 6, 'Фос': 6 },
  { name: 'Worlds End 2026', 'Дік': 6 },
];
/* Google-таблиця «Оцінки» (вкладки «Народний Рейтинг PLE WWE», «Оцінки 2024/2025/2026»).
   PLE_VIEWERS: дата → [оцінка глядачів, назва, бренд]. MATCH_LIST: дата → [[матч, оцінка з 5], …]. */
const PLE_VIEWERS = {"2023-01-28":[7.39,"Королівська Битва","WWE"],"2023-02-18":[6.92,"Шарага Знищення","WWE"],"2023-04-01":[7.93,"РеслМанія 39","WWE"],"2023-05-06":[7.25,"Насол","WWE"],"2023-05-27":[7.26,"Ніч Чемпіонів","WWE"],"2023-07-01":[8.27,"Гривня в Банці","WWE"],"2023-08-05":[6.72,"Літня Бавовна","WWE"],"2023-09-02":[7.39,"Габела","WWE"],"2023-10-07":[5.79,"Шмаровоз","WWE"],"2023-11-04":[6.62,"Арабський Руднічок","WWE"],"2023-11-25":[8.52,"Козацькі Серії","WWE"],"2024-01-27":[6.5,"Королівська Битва","WWE"],"2024-02-04":[6.63,"День Помсти","NXT"],"2024-02-24":[6.64,"Шарага Знищення","WWE"],"2024-04-06":[7.56,"Сало & Лівер","NXT"],"2024-04-06~2":[8.91,"РеслМанія 40","WWE"],"2024-05-04":[8.11,"Насол","WWE"],"2024-05-25":[6.16,"Король і Королева Рингу","WWE"],"2024-06-09":[7.0,"Поле Битви","NXT"],"2024-06-15":[7.07,"Забив на Січі","WWE"],"2024-07-06":[5.97,"Гривня в Банці","WWE"],"2024-07-07":[9.17,"Кип'яток","NXT"],"2024-08-03":[8.49,"Літня Бавовна","WWE"],"2024-08-31":[7.19,"Дебош у Берліні","WWE"],"2024-09-01":[7.7,"Без Жалю","NXT"],"2024-10-05":[8.2,"Кровні Чвари","WWE"],"2024-10-27":[7.62,"Гарбузова Хавка","NXT"],"2024-11-02":[6.08,"Арабський Руднічок","WWE"],"2024-11-30":[7.55,"Козацькі Серії","WWE"],"2024-12-07":[8.5,"Ля Фініта","NXT"],"2025-02-01":[8.5,"Королівська Битва","WWE"],"2025-02-15":[8.78,"День Помсти","NXT"],"2025-03-01":[9.15,"Шарага Знищення","WWE"],"2025-04-19":[7.47,"РеслМанія 41","WWE"],"2025-04-19~2":[8.7,"Сало & Лівер","NXT"],"2025-05-10":[7.56,"Насол","WWE"],"2025-05-25":[8.43,"Поле Битви","NXT"],"2025-06-07":[6.79,"Гривня в Банці","WWE"],"2025-06-28":[7.56,"Ніч Чемпіонів","WWE"],"2025-07-12":[8.4,"Великий Український Дебош","NXT"],"2025-07-13":[8.61,"Еволюція","WWE"],"2025-08-03":[7.49,"Літня Бавовна","WWE"],"2025-08-31":[8.17,"Забив у Парижі","WWE"],"2025-09-20":[6.16,"Респалуза","WWE"],"2025-10-11":[8.36,"Австралійський Руднічок","WWE"],"2025-11-29":[6.35,"Козацькі Серії","WWE"],"2025-12-06":[8.06,"Ля Фініта","NXT"],"2026-01-31":[6.07,"Королівська Битва","WWE"],"2026-02-28":[6.87,"Шарага Знищення","WWE"],"2026-04-18":[6.09,"РеслМанія 42","WWE"],"2026-05-09":[6.65,"Насол: Тампа","WWE"],"2026-05-31":[7.0,"Забив у Італії","WWE"],"2026-06-27":[7.53,"Ніч Чемпіонів","WWE"],"2026-08-01":[7.24,"Літня Бавовна","WWE"],"2026-10-10":[6.54,"Гривня в Банці","WWE"],"2026-11-07":[6.15,"Арабський Руднічок","WWE"],"2026-11-28":[5.57,"Козацькі Серії","WWE"],"2026-12-12":[7.27,"Реслпалуза","WWE"]};
/* MATCH_LIST → js/catalog-data.js */
/* Українські імена з таблиці оцінок → профілі рестлерів (ключі WRESTLERS). Команда → масив учасників.
   Нове ім'я з таблиці, якого тут немає, просто не стане посиланням — допиши його сюди. */
/* UA_NAMES → js/catalog-data.js */
/* Нагороди місяця з опитувань каналу. Нове — дописуй зверху в такому ж форматі.
   Імена стають посиланнями через UA_NAMES. Річні нагороди Looks Awards — LOOKS_AWARDS. */
/* AWARDS → js/catalog-data.js */
/* Looks Awards — підсумки року за голосуванням глядачів. [ключ, назва, переможець]. person: true — нагорода людині/команді. */
/* Looks Awards — підсумки року. Кожен рядок: [розділ, номінація, іконка, вибір глядачів, вибір команди WWE Looks, прапорці].
   Якщо вибори однакові — безперечний переможець; якщо команда не обирала — залиш '' або не пиши.
   Прапорці: 'p' — нагорода людині/команді (з'явиться в профілі), 'top' — показувати в «Лідерах». */
/* LOOKS_AWARDS → js/catalog-data.js */
// Номінація → {g, l, ic, f, picks: [{who, text}], groups: [{text, who: [...]}], unanimous}
// Формати: масив [розділ, номінація, іконка, глядачі, команда, прапорці] або об'єкт {g, l, ic, f, picks: {Глядачі: …, Дік: …, …}}
function looksItems(y) {
  return (LOOKS_AWARDS[y] || []).map(x => {
    let it;
    if (Array.isArray(x)) { const [g, l, ic, v, t, f] = x; it = { g, l, ic, f: f || '', picks: [{ who: 'Глядачі', text: v }, ...(t ? [{ who: 'Команда WWE Looks', text: t }] : [])] }; }
    else it = { g: x.g, l: x.l, ic: x.ic, f: x.f || '', picks: Object.entries(x.picks).filter(([, t]) => t).map(([who, text]) => ({ who, text })) };
    const norm = t => t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim(), by = new Map();
    for (const p of it.picks) { const k = norm(p.text); if (!by.has(k)) by.set(k, { text: p.text, who: [] }); by.get(k).who.push(p.who); }
    it.groups = [...by.values()];
    it.unanimous = it.picks.length > 1 && it.groups.length === 1;
    it.v = it.picks[0].text;
    return it;
  });
}
const whoLabel = (it, g) => it.picks.length < 2 ? '' : it.unanimous ? 'безперечно' : g.who.map(w => w === 'Глядачі' ? 'глядачі' : w === 'Команда WWE Looks' ? 'команда' : w).join(', ');
const AW_CATS = [['wrestler', 'Реслер місяця', '🧔'], ['woman', 'Реслерка місяця', '👩'], ['team', 'Команда місяця', '👥'], ['mteam', 'Команда місяця (чол.)', '👬'], ['wteam', 'Команда місяця (жін.)', '👭'], ['moment', 'Момент місяця', '🎬'], ['match', 'Матч місяця', '⚔']];
const AW_PEOPLE = ['wrestler', 'woman', 'team', 'mteam', 'wteam'];
const AUTHORS = ['Дік', 'Фос', 'Безлад'];
// шкала як у таблицях каналу (з 10)
const TIERS = [[9, 't-top', 'Круто'], [8, 't-great', 'Чудово'], [6, 't-good', 'Добре'],
               [5, 't-ok', 'Звичайно'], [3, 't-bad', 'Погано'], [-Infinity, 't-trash', 'Дуже погано']];
const tierOf = x => TIERS.find(t => x >= t[0]);
const fmtR = x => (+x).toFixed(2);
const plVotes = n => { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? 'голос' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'голоси' : 'голосів'; };
const SHOW_DAY = { Raw: 1, SmackDown: 5 };      // день ефіру в США: пн, пт
function showDate(v) {                          // якщо в каталозі дата на день пізніша — зсуваємо
  if (!v.date || SHOW_DAY[v.category] == null) return v.date;
  const d = new Date(v.date + 'T12:00:00Z');
  if (d.getUTCDay() === (SHOW_DAY[v.category] + 1) % 7) d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}
/* Номер епізоду Raw / SmackDown («№ 1528») рахується сам: від найближчого якоря + різниця тижнів (за датою шоу в США).
   Якорі — EP_ANCHORS (звірені з постами каналу, thetvdb, prowrestling.net) і поле «Номер епізоду» в адмінці (epNo у випуску).
   Кілька випусків одного шоу в один день (14.12.2026: Raw з Перта і John Cena Classic) — кожен має свій номер,
   порядок — за номером поста в каналі; наступні тижні зсуваються на кількість «зайвих» випусків.
   Лише з 2022 року і лише в день ефіру (пн / пт): раніше шоу переносили / пропускали, і тижні з номерами не сходяться. */
const EP_ANCHORS = {
  Raw: [['2022-07-25', 1522], ['2025-01-06', 1650], ['2026-01-05', 1702], ['2026-03-23', 1713]],
  SmackDown: [['2022-08-12', 1199], ['2023-06-02', 1241], ['2025-12-19', 1374], ['2026-04-24', 1392]],
};
let EP_MAP = null;
function epMap() {
  if (EP_MAP) return EP_MAP;
  EP_MAP = new Map();
  for (const show in EP_ANCHORS) {
    const byDay = {};
    for (const v of VIDEOS) {
      if (!v.date || !(v.category === show || (v.category === FREE_CAT && freeShowCat(v) === show))) continue;
      const d = showDate({ ...v, category: show });
      if (new Date(d + 'T12:00:00Z').getUTCDay() !== SHOW_DAY[show] || d < EP_ANCHORS[show][0][0]) continue;
      (byDay[d] ||= []).push(v);
    }
    const days = Object.keys(byDay).sort();
    for (const d of days) byDay[d].sort((a, b) => (+tgPost(a.link) || 0) - (+tgPost(b.link) || 0));
    const extra = d => days.reduce((s, x) => x < d ? s + byDay[x].length - 1 : s, 0);   // «зайві» випуски до цієї дати
    const anchors = EP_ANCHORS[show].map(([d, n]) => ({ d, n, i: 0 }));
    for (const d of days) byDay[d].forEach((v, i) => { if (+v.epNo > 0) anchors.push({ d, n: +v.epNo, i }); });
    for (const d of days) {
      const t = Date.parse(d), a = anchors.reduce((b, y) => Math.abs(Date.parse(y.d) - t) < Math.abs(Date.parse(b.d) - t) ? y : b);
      byDay[d].forEach((v, i) => EP_MAP.set(v, a.n + Math.round((t - Date.parse(a.d)) / 6048e5) + extra(d) - extra(a.d) + i - a.i));
    }
  }
  return EP_MAP;
}
const epNo = v => (VIDEOS.includes(v) && epMap().get(v)) || 0;
const epLabel = v => epNo(v) ? `№ ${epNo(v)}` : '';
const titleHTML = v => esc(v.title) + (epNo(v) ? ` <span class="epn">${epLabel(v)}</span>` : '');
const rTokens = t => String(t).toLowerCase().replace(/night/g, 'ніч').replace(/judgement/g, 'judgment')
  .split(/[^a-z0-9а-яіїєґ']+/i).filter(Boolean);
function byNameR(v) {
  const own = new Set(rTokens(v.ratingName || v.title));
  let best = null, bestN = 0;
  for (const r of NAMED_RATINGS) {
    const t = rTokens(r.name);
    if (t.every(x => own.has(x)) && t.length > bestN) { best = r; bestN = t.length; }
  }
  return best || {};
}
const byDateR = v => (DATE_RATINGS[v.category] || {})[showDate(v)] || (SHOW_DAY[v.category] == null ? byNameR(v) : {});
function shiftD(d, n) { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); }
// для PLE дата в каталозі може бути на день пізніша (ефір в Україні) — шукаємо d, d-1, d+1
function nearDate(v, table) {
  if (!v.date) return null;
  if (SHOW_DAY[v.category] != null) return table[showDate(v)] || null;
  for (const n of [0, -1, 1]) { const x = table[shiftD(v.date, n)]; if (x) return x; }
  return null;
}
// Загальна оцінка шоу: якщо поруч у календарі кілька випусків — вона належить тому, чий бренд вказано в таблиці (WWE → PLE, NXT → NXT)
let PLE_OWN = null;
// два PLE в один день (WrestleMania і NXT Stand & Deliver): другий — з ключем «РРРР-ММ-ДД~2»
const pleAt = d => Object.keys(PLE_VIEWERS).filter(k => k === d || k.startsWith(d + '~')).map(k => PLE_VIEWERS[k]);
function pleCands(v) { if (!v.date) return []; for (const n of [0, -1, 1]) { const c = pleAt(shiftD(v.date, n)); if (c.length) return c; } return []; }
function pleViewers(v) {
  if (SHOW_DAY[v.category] != null) return null;
  const c = pleCands(v); if (!c.length) return null;
  const fits = (x, h) => x.category === (h[2] === 'NXT' || h[2] === 'AEW' ? h[2] : 'PLE');
  const own = c.find(h => fits(v, h)); if (own) return own;
  const hit = c[0];
  if (!PLE_OWN) { PLE_OWN = new Map(); for (const x of VIDEOS) if (SHOW_DAY[x.category] == null) for (const h of pleCands(x)) PLE_OWN.set(h, [...(PLE_OWN.get(h) || []), x]); }
  return !(PLE_OWN.get(hit) || []).some(x => fits(x, hit)) ? hit : null;
}
/* Оцінки матчів у таблиці записані на дату, а не на шоу. Якщо на дату припадає кілька випусків (NXT Stand & Deliver і WrestleMania),
   матч дістається тому, де в карді є його учасники; якщо це не видно з карду — важливішому: PLE, потім щотижневе, NXT, AEW. */
const SHOW_PRIO = { PLE: 5, Raw: 4, SmackDown: 4, NXT: 3, AEW: 2 };
let M_OWN = null;                          // дата → Map(назва матчу → [випуски])
function matchOwners(d, n) {
  if (!M_OWN) {
    M_OWN = {}; const dateOf = new Map(Object.entries(MATCH_LIST).map(([k, l]) => [l, k])), byDay = {};
    for (const v of VIDEOS) { const l = nearDate(v, MATCH_LIST); if (l) (byDay[dateOf.get(l)] ||= []).push(v); }
    for (const day in byDay) {
      const c = byDay[day].map(v => ({ v, prio: (SHOW_PRIO[v.category] || 0) + (SHOW_DAY[v.category] != null || v.date === day ? 10 : 0),
        card: (v.segments || []).filter(s => IS_MATCH.test(s)).map(s => new Set([...s.matchAll(TAG_RE)].map(m => aliasLow(tagFor(m[1], v))))) }))
        .sort((a, b) => b.prio - a.prio);
      M_OWN[day] = new Map(MATCH_LIST[day].map(([name]) => {
        const ks = uaKeys(name).map(aliasLow);
        const sc = c.map(x => ks.length ? Math.max(0, ...x.card.map(t => ks.filter(k => t.has(k)).length / ks.length)) : 0), top = Math.max(...sc);
        if (top >= .5) return [name, c.filter((x, i) => sc[i] === top).map(x => x.v)];
        const main = c.filter(x => SHOW_PRIO[x.v.category]);
        return [name, main.filter(x => x.prio === main[0].prio).map(x => x.v)];
      }));
    }
  }
  return (M_OWN[d] && M_OWN[d].get(n)) || [];
}
const matchList = v => { const l = nearDate(v, MATCH_LIST); if (!l) return [];
  const d = Object.keys(MATCH_LIST).find(k => MATCH_LIST[k] === l);
  return l.filter(m => matchOwners(d, m[0]).includes(v)).sort((a, b) => a[0].localeCompare(b[0], 'uk')); };
// два випуски шоу в один день: оцінка глядачів другого — за id випуску
const EXTRA_VIEWERS = { '2026-12-14-1gvcuu': 6.55 };   // RAW John Cena Classic
function viewerRating(v) {
  if (EXTRA_VIEWERS[v._id] != null) return EXTRA_VIEWERS[v._id];
  if (v.viewers != null) return +v.viewers;
  if (pleViewers(v)) return pleViewers(v)[0];
  if (byDateR(v).viewers != null) return byDateR(v).viewers;
  const show = VIEWER_RATINGS[v.category]; if (!show || !v.date) return null;
  const [y, m, d] = showDate(v).split('-').map(Number);
  const row = show[y] && show[y][m]; if (!row) return null;
  const r = row[Math.ceil(d / 7) - 1];
  return r == null ? null : r;
}
const EXTRA_AUTHORS = { '2026-12-14-1gvcuu': { 'Дік': 1, 'Фос': 1 } };
function ratingsOf(v) {
  const viewers = viewerRating(v);
  const src = Object.assign({}, byDateR(v), EXTRA_AUTHORS[v._id], v.authors || {});
  const authors = AUTHORS.filter(a => src[a] != null).map(a => [a, +src[a]]);
  const votes = v.votes != null ? v.votes : byDateR(v).votes;
  const matches = (v.matchRatings || byDateR(v).matches || !(v.segments && v.segments.length)) ? [] : matchList(v);
  return (viewers == null && !authors.length && !matches.length) ? null : { viewers, authors, votes, matches };
}
const ratingsOpen = v => saved.showRatings || isWatched(v) || openedRatings.has(v._id);
const openedRatings = new Set();
// усі оцінені випуски щотижневого шоу: [{d, r, show, n}]
function weeklyList(show) {
  const list = [], seen = new Set();
  const add = (d, r) => { if (r == null || seen.has(d)) return; seen.add(d); list.push({ d, r: +r, show, n: show + ' — ' + fmtDate(d) }); };
  for (const d in (DATE_RATINGS[show] || {})) add(d, DATE_RATINGS[show][d].viewers);
  const Y = VIEWER_RATINGS[show] || {}, day = SHOW_DAY[show];
  for (const y in Y) for (const m in Y[y]) Y[y][m].forEach((r, i) => {
    const first = new Date(Date.UTC(+y, m - 1, 1)), off = (day - first.getUTCDay() + 7) % 7;
    add(new Date(Date.UTC(+y, m - 1, 1 + off + i * 7)).toISOString().slice(0, 10), r);
  });
  return list;
}
// місця в топах (як на IMDb): щотижневі шоу — спільний топ + окремо по шоу; PLE — свій топ
let RANKS = null;
function rankTable(list, keyOf) {
  const sorted = [...list].sort((a, b) => b.r - a.r), out = new Map();
  let pos = 0, prev = null;
  sorted.forEach((x, i) => { if (x.r !== prev) { pos = i + 1; prev = x.r; } out.set(keyOf(x), pos); });
  return { map: out, total: sorted.length };
}
function ranks() {
  if (RANKS) return RANKS;
  const raw = weeklyList('Raw'), sd = weeklyList('SmackDown'), k = x => x.show + '|' + x.d;
  RANKS = { weekly: rankTable([...raw, ...sd], k), Raw: rankTable(raw, k), SmackDown: rankTable(sd, k),
    ple: rankTable(Object.entries(PLE_VIEWERS).map(([d, [r]]) => ({ d, r })), x => x.d) };
  return RANKS;
}
function rankOf(v) {
  const R = ranks();
  if (SHOW_DAY[v.category] != null) {
    const key = v.category + '|' + showDate(v), p = R.weekly.map.get(key);
    return p ? { pos: p, total: R.weekly.total, label: 'у топі щотижневих шоу', sub: `#${R[v.category].map.get(key)} серед ${v.category}` } : null;
  }
  const hit = pleViewers(v); if (!hit) return null;
  const d = Object.keys(PLE_VIEWERS).find(x => PLE_VIEWERS[x] === hit);
  return { pos: R.ple.map.get(d), total: R.ple.total, label: 'у топі PLE' };
}
// нагороди самого шоу з Looks Awards (найкраще PLE/PPV року, щотижневе шоу року) — без спойлера
function showAwards(v) {
  if (!v.date) return [];
  const y = +v.date.slice(0, 4), out = [];
  const own = new Set(rTokens(v.title + ' ' + (v.subtitle || '') + ' ' + (v.ratingName || '')));
  const pleDate = SHOW_DAY[v.category] == null ? (() => { const h = pleViewers(v); return h ? Object.keys(PLE_VIEWERS).find(d => PLE_VIEWERS[d] === h) : null; })() : null;
  const isThis = text => text.split('/').some(part => {
    const t = rTokens(part); if (!t.length) return false;
    if (t.every(x => own.has(x))) return true;
    // українська назва з таблиці PLE (напр. «Шарага Знищення») + збіг дати
    return pleDate && rTokens(PLE_VIEWERS[pleDate][1]).join(' ') === t.join(' ');
  });
  for (const it of looksItems(y)) {
    const weekly = /щотижнев/i.test(it.l), show = weekly || /шоу|PPV/i.test(it.l);
    if (!show) continue;
    for (const g of it.groups) {
      const text = g.text;
      const hit = weekly ? SHOW_DAY[v.category] != null && rTokens(text).includes(v.category.toLowerCase())
                         : SHOW_DAY[v.category] == null && isThis(text);
      if (!hit) continue;
      const by = whoLabel(it, g);
      out.push({ ic: it.ic === '🎟' ? '🏆' : it.ic, text: `${it.l} ${y}${by ? ' · ' + by : ''}`, sub: 'Looks Awards', bad: it.ic === '🗑' });
    }
  }
  return out;
}
function showAwardsHTML(v) {
  const a = showAwards(v); if (!a.length) return '';
  return `<div class="d-awards">${a.map(x => `<a class="d-aw ${x.bad ? 'bad' : ''}" href="#ratings" data-goaw-years>${x.ic} <span><b>${esc(x.text)}</b><small>${x.sub}</small></span></a>`).join('')}</div>`;
}
function rankHTML(v) {
  const r = rankOf(v); if (!r) return '';
  const cls = r.pos <= 10 ? 'gold' : r.pos <= 50 ? 'hot' : '';
  return `<a class="rt-rank ${cls}" href="#ratings" data-goshows="${SHOW_DAY[v.category] != null ? 'Щотижневі' : 'PLE'}">
    <span class="rk-n">${r.pos <= 3 ? ['🥇', '🥈', '🥉'][r.pos - 1] : '🏅'} #${r.pos}</span>
    <span class="rk-t">${r.label} <small>з ${r.total}</small>${r.sub ? `<br><small>${r.sub}</small>` : ''}</span></a>`;
}
function ratingsHTML(v) {
  const r = ratingsOf(v); if (!r) return '';
  const hid = !ratingsOpen(v);
  const cell = (label, x, main) => { const t = tierOf(x);
    return main
      ? `<div class="rt-cell main rt ${t[1]}"><span class="rt-num">${fmtR(x)}</span><div><b>Глядачі</b><div class="rt-lbl">${t[2]}${r.votes ? ` · ${r.votes} ${plVotes(r.votes)}` : ''}</div></div></div>`
      : `<div class="rt-cell rt ${t[1]}"><small>${esc(label)}</small><span class="rt-num">${Number.isInteger(x) ? x : fmtR(x)}</span></div>`; };
  const authAvg = r.authors.length ? r.authors.reduce((s, a) => s + a[1], 0) / r.authors.length : null;
  return `<div class="rt-box ${hid ? 'hid' : ''}" data-rt>
    <div class="rt-h"><span>⭐ Оцінки</span>${hid ? '<span class="rt-open">🙈 натисни, щоб відкрити</span>' : authAvg != null ? `<span class="rt-open">Автори в середньому: ${fmtR(authAvg)}</span>` : ''}</div>
    <div class="rt-body">
      ${r.viewers != null ? cell('Глядачі', r.viewers, true) : ''}
      ${r.viewers != null ? rankHTML(v) : ''}
      ${r.authors.map(a => cell(a[0], a[1])).join('')}
      ${r.matches.length ? `<div class="rt-ml"><div class="rt-mlh">Оцінки матчів від глядачів</div>${r.matches.map(m =>
        `<div class="rt-mi"><span>${linkUA(m[0])}</span><span class="rt rt-chip ${tierOf(m[1] * 2)[1]}">★ ${fmtR(m[1])}/5</span></div>`).join('')}</div>` : ''}
    </div>
  </div>`;
}
function ratingChip(v) {
  if (!saved.showRatings) return '';
  const r = ratingsOf(v); if (!r || r.viewers == null) return '';
  return ` <span class="rt rt-chip ${tierOf(r.viewers)[1]}" title="Оцінка глядачів">★ ${fmtR(r.viewers)}</span>`;
}

// колір підсвітки картки при наведенні — за брендом (r,g,b)
const CAT_GLOW = { Raw: '226,59,59', SmackDown: '58,160,255', PLE: '155,77,255', NXT: '242,194,48', AEW: '170,176,184', 'Безкоштовно': '47,191,113', 'Спецвипуски': '234,120,40', 'Lucha Underground': '200,40,40' };
/* Найкращий матч випуску за оцінкою глядачів (з 5). Своя назва з адмінки (bestMatch) — важливіша.
   На картці — лише коли спойлери не ховаються: випуск переглянуто або увімкнено «Оцінки». */
const segShort = s => plainText(String(s).replace(TIME_RE, '').replace(/^[^\p{L}#]*/u, '').replace(/^\(\d[\d:]*\)\s*/, '')
  .replace(/^[^:#]{0,60}\bMatch:\s*/i, '').split(' — ')[0].replace(/\s*\((w\/|[^)]*[,&])[^)]*\)/g, '').trim());   // без «(w/…)» і складу команд у дужках
const BEST_M = new Map();
function bestMatch(v) {
  if (BEST_M.has(v)) return BEST_M.get(v);
  let best = null;
  if (v.bestMatch) best = { n: plainText(v.bestMatch, v), r: null };
  else {
    const mr = v.matchRatings || byDateR(v).matches;
    if (mr && mr.length) { let mi = 0; for (const s of v.segments || []) if (IS_MATCH.test(s)) { const x = mr[mi++]; if (x != null && (!best || x > best.r)) best = { n: segShort(s), r: +x }; } }
    else for (const [n, x] of matchList(v)) if (!best || x > best.r) best = { n, r: +x };
  }
  BEST_M.set(v, best);
  return best;
}
function bestMatchHTML(v) {
  if (!(saved.showRatings || isWatched(v))) return '';
  const b = bestMatch(v); if (!b || !b.n) return '';
  return `<div class="bm" title="Найкращий матч за оцінками глядачів">Найкращий матч: <b>${esc(b.n)}</b>${b.r != null ? ` · ★ ${fmtR(b.r)}/5` : ''}</div>`;
}
function card(v) {
  const w = isWatched(v), s = isStarted(v);
  const bc = (v.category === FREE_CAT && freeShowCat(v)) || v.category;   // безкоштовний RAW — плашка «Raw», а FREE внизу
  const st = w || s || isLater(v);
  return `
    <a class="item ${w ? 'watched' : ''}" href="#v-${esc(v._id)}"${CAT_GLOW[v.category] ? ` style="--glow:${CAT_GLOW[v.category]}"` : ''}>
      <div class="poster">
        ${posterHTML(v)}
        ${bc ? `<div class="badge"${CAT_GLOW[bc] ? ` style="--bc:${CAT_GLOW[bc]}"` : ''}>${esc(bc)}${isPPV(v) ? '<b class="ppvb">PPV</b>' : ''}</div>` : ''}
        ${v.draft ? '<div class="new draftb">ЧЕРНЕТКА</div>' : isNew(v) && !w ? '<div class="new">НОВЕ</div>' : ''}
        ${v.pick ? '<div class="pickb" title="Вибір авторів">🔥 Вибір авторів</div>' : ''}
        ${isFree(v) ? `<div class="freeb${st ? ' up' : ''}">FREE</div>` : ''}
        ${w ? '<div class="state w">✓ Переглянуто</div>' : s ? '<div class="state s">▶ Почато</div><div class="bar"></div>' : isLater(v) ? '<div class="state s">🔖 Потім</div>' : ''}
        <div class="hover">Дивитися</div>
      </div>
      <div class="title">${titleHTML(v)}</div>
      <div class="meta">${vDate(v)}${ratingChip(v)}</div>
      ${bestMatchHTML(v) || mainMatchHTML(v)}
    </a>`;
}
/* Компактний список на телефоні (кнопка в панелі «Випусків», saved.compact): рядок = мала обкладинка, назва, дата, головний матч.
   Головний матч — останній у карді; де кард сховано від спойлерів — без нього. Блоки й стрічки лишаються картками. */
const compactOn = () => PHONE.matches && !!saved.compact;
function mainMatch(v) {
  if (cardHidden(v)) return '';
  const ms = (v.segments || []).filter(s => IS_MATCH.test(s));
  const t = ms.length ? segShort(ms[ms.length - 1]) : '';
  return /vs|проти/i.test(t) ? t : '';   // лише умова матчу без імен («Non Title Match») — нічого не каже
}
// той самий рядок на великій картці; коли видно «Найкращий матч», головний не дублюємо
function mainMatchHTML(v) { const mm = mainMatch(v); return mm ? `<div class="it-m">${esc(mm)}</div>` : ''; }
function rowCard(v) {
  const w = isWatched(v), mm = mainMatch(v);
  const st = [v.draft ? '<b>ЧЕРНЕТКА</b>' : isNew(v) && !w ? '<b class="n">НОВЕ</b>' : '', isPPV(v) ? '<b class="p">PPV</b>' : '', isFree(v) ? '<b class="f">FREE</b>' : '',
    w ? '<b class="w">✓ Переглянуто</b>' : isStarted(v) ? '<b>▶ Почато</b>' : isLater(v) ? '<b>🔖 Потім</b>' : ''].join('');
  return `
    <a class="item it-r ${w ? 'watched' : ''}" href="#v-${esc(v._id)}"${CAT_GLOW[v.category] ? ` style="--glow:${CAT_GLOW[v.category]}"` : ''}>
      <div class="poster">${posterHTML(v)}</div>
      <div class="it-b"><div class="title">${titleHTML(v)}</div>
        <div class="meta">${vDate(v)}${ratingChip(v)}${st}</div>
        ${mm ? `<div class="it-m">${esc(mm)}</div>` : ''}</div>
    </a>`;
}
const listCard = v => compactOn() ? rowCard(v) : card(v);
const gridCls = () => 'grid' + (compactOn() ? ' rows' : '');
function section(title, items, more, sub) {
  if (!items.length) return '';
  return `<section class="sec">
    <div class="sec-h"><h2>${title}${sub ? ` <small>${sub}</small>` : ''}</h2>${more ? `<button class="sec-more" data-more="${esc(more)}">Усі →</button>` : ''}</div>
    <div class="row4">${items.map(card).join('')}</div>
  </section>`;
}
/* ---------- Стрічка випусків (блоки у «Випусках») ----------
   Кадри лежать пірамідкою: передній найбільший, решта під ним — менші й темніші. Прокрутка справжня (свайп, стрілки, мишка),
   а .reel-v приклеєна до екрана: положення кожного кадру рахує draw() за scrollLeft; дальні наздоганяють із запізненням — «хвиля». */
const REEL_N = 14;
const NO_REEL = ['Останні випуски', 'Спецвипуски', 'Безкоштовно'];   // без стрічки — звичайний ряд із 4 (рішення власника, 23.12.2026)
function reelSection(title, items, more, sub) {
  if (items.length <= 4 || NO_REEL.includes(title)) return section(title, items.slice(0, 4), more, sub);
  return `<section class="sec">
    <div class="sec-h"><h2>${title}${sub ? ` <small>${sub}</small>` : ''}</h2>${more ? `<button class="sec-more" data-more="${esc(more)}">Усі →</button>` : ''}</div>
    <div class="reel" data-reel="${esc(more || title)}"><button class="reel-a l" aria-label="Назад" disabled>‹</button><button class="reel-a r" aria-label="Далі">›</button>
      <div class="reel-s"><div class="reel-t"><div class="reel-v">${items.slice(0, REEL_N).map(v => `<div class="fr">${card(v)}<i class="fr-d"></i></div>`).join('')}${more ? `<div class="fr"><button class="fr-all" data-more="${esc(more)}">Усі випуски →</button><i class="fr-d"></i></div>` : ''}</div></div></div></div>
  </section>`;
}
const REEL_POS = {}, reelSizer = new ResizeObserver(es => es.forEach(e => e.target._size && e.target._size()));
const CALM = matchMedia('(prefers-reduced-motion: reduce)'), MOUSE = matchMedia('(hover: hover) and (pointer: fine)');
function initReels(root) {
  reelSizer.disconnect();
  root.querySelectorAll('.reel').forEach(el => {
    const S = el.querySelector('.reel-s'), T = el.querySelector('.reel-t'), V = el.querySelector('.reel-v'), [L, R] = el.querySelectorAll('.reel-a'), key = el.dataset.reel;
    const cards = [...V.children].map(a => ({ a, f: -1, h: 0 })), n = cards.length;
    let W = 0, w = 0, step = 1, raf = 0, hov = -1, an = 0, drag = null;
    const K = .08, MIN = .68, M = (1 - MIN) / K;
    const dist = u => w * .76 * (u < M ? u - K * u * u / 2 : M - K * M * M / 2 + (u - M) * MIN);   // що далі від переднього, то щільніше
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    function draw() {
      raf = 0; if (!el.isConnected || !W) return;
      const f = Math.max(0, Math.min(n - 1, S.scrollLeft / step)), calm = CALM.matches, pad = W <= 600 ? 14 : 0; let busy = false;
      REEL_POS[key] = f;
      cards.forEach((c, i) => {
        if (c.f < 0) c.f = f;
        c.f += (f - c.f) * (calm ? 1 : Math.max(.1, .42 - .055 * Math.abs(i - f)));
        if (Math.abs(f - c.f) > .002) busy = true; else c.f = f;
        const ht = hov < 0 || calm ? 0 : i === hov ? 1 : -1; c.h += (ht - c.h) * .2;
        if (Math.abs(ht - c.h) > .01) busy = true; else c.h = ht;
        const d = i - c.f, u = Math.abs(d), up = Math.max(0, c.h), st = c.a.style;
        const k = Math.max(MIN, 1 - K * u) * (1 + (c.h > 0 ? .09 : .035) * c.h);
        const x = pad + (W - w - 2 * pad) * (c.f / (n - 1)) + Math.sign(d) * dist(u), y = u * u * 1.2 - 6 * up + (1 - k) * w * .28;
        const off = x > W + w || x < -2 * w;
        st.visibility = off ? 'hidden' : ''; if (off) return;
        st.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${k.toFixed(4)})`;
        st.zIndex = i === hov ? 200 : 100 - Math.round(u * 10);
        st.setProperty('--dim', Math.max(0, Math.min(.55, u * .13) - up * .6).toFixed(3));   // що далі, то темніший увесь кадр
        st.setProperty('--cap', Math.max(up, 1 - u * 1.6).toFixed(3));
      });
      L.disabled = f < .2; R.disabled = f > n - 1.2;
      if (busy) kick();
    }
    el._size = () => {
      const nw = el.clientWidth; if (!nw || nw === W) return; W = nw;
      const at = REEL_POS[key] || 0, ph = W <= 600;
      w = Math.round(ph ? W * .72 : Math.min(360, W * .3)); step = Math.round(w * (ph ? .62 : .5));
      el.style.setProperty('--w', w + 'px'); V.style.width = W + 'px'; T.style.width = W + step * (n - 1) + 'px';
      V.style.height = Math.max(...cards.map(c => c.a.offsetHeight)) + 52 + 'px';
      T.querySelectorAll('.reel-p').forEach(x => x.remove());
      T.insertAdjacentHTML('beforeend', cards.map((_, i) => `<i class="reel-p" style="left:${i * step}px"></i>`).join(''));
      S.scrollLeft = at * step; cards.forEach(c => { c.f = -1; }); kick();
    };
    const go = i => {
      i = Math.max(0, Math.min(n - 1, i)); cancelAnimationFrame(an);
      const a = S.scrollLeft, b = i * step, t0 = performance.now(), D = CALM.matches ? 1 : 650; S.classList.add('free');
      an = requestAnimationFrame(function k(t) { const p = Math.max(0, Math.min(1, (t - t0) / D)); S.scrollLeft = a + (b - a) * (1 - Math.pow(1 - p, 3)); if (p < 1) an = requestAnimationFrame(k); else S.classList.remove('free'); });
    };
    const cur = () => Math.round(S.scrollLeft / step), page = () => W > 900 ? 4 : 3;
    L.onclick = () => go(cur() - page()); R.onclick = () => go(cur() + page());
    S.addEventListener('scroll', kick, { passive: true });
    cards.forEach((c, i) => { c.a.addEventListener('mouseenter', () => { if (MOUSE.matches && !drag) { hov = i; kick(); } }); c.a.addEventListener('focusin', () => { if (!drag && c.a.querySelector(':focus-visible')) go(i); }); });
    V.addEventListener('mouseleave', () => { hov = -1; kick(); });
    // перетягування мишкою
    S.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button) return;
      cancelAnimationFrame(an); drag = { x: e.clientX, l: S.scrollLeft, on: false };
      const mv = e => { const dx = e.clientX - drag.x; if (!drag.on && Math.abs(dx) > 5) { drag.on = true; hov = -1; S.classList.add('free'); } if (drag.on) S.scrollLeft = drag.l - dx * .7; };
      const end = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); const on = drag.on; drag = null; if (on) { window._hsMoved = Date.now(); go(cur()); } };
      addEventListener('pointermove', mv); addEventListener('pointerup', end); addEventListener('pointercancel', end);
    });
    V.addEventListener('dragstart', e => e.preventDefault());
    reelSizer.observe(el); el._size();
  });
}
/* ---------- «Вибір авторів»: випадковий порядок ----------
   Щоразу, як відкривають «Випуски» (або «Перемішати»), картки тасуються, і перша — більша: «твій переможець».
   Порядок тримається, доки людина у «Випусках»: позначки, фільтри й перегляд його не міняють. */
let PICKS = null, pickWin = '';            // { r: id → випадкове число, spun: чи вже показали тасування }
const newPicks = now => { PICKS = { r: {}, spun: false, now: !!now, pool: [] }; };   // now — натиснули «Перемішати»: чекати, доки догортають, не треба
function picksSection(items, more) {
  if (!items.length) return '';
  if (!PICKS) newPicks();
  const r = PICKS.r, fresh = !Object.keys(r).length;
  items.forEach(v => { r[v._id] ??= Math.random(); });
  const by = () => [...items].sort((a, b) => r[a._id] - r[b._id]);
  if (fresh) { if (items.length > 1 && by()[0]._id === pickWin) r[pickWin] = 1 + Math.random(); pickWin = by()[0]._id; }   // двічі поспіль той самий не випадає
  const l = by().slice(0, 4), one = l.length < 2; PICKS.pool = by().slice(4, 15).concat(l);      // обкладинки, що миготять під час тасування: до 15 різних
  return `<section class="sec pk-sec">
    <div class="sec-h"><h2>🔥 Вибір авторів <small>маст вотч</small></h2><span class="pk-b">${one ? '' : `<button class="sec-more" data-shuffle>🔀 Перемішати</button>`}${more ? `<button class="sec-more" data-more="${esc(more)}">Усі →</button>` : ''}</span></div>
    <div class="row4 pk" style="--n:${Math.max(2, l.length - 1)}">${l.map((v, i) => i || one ? card(v) : card(v).replace(/(<div class="pickb"[^>]*>)[^<]*/, '$1<span class="pk-w">👑 Твій переможець</span><span class="pk-o">🔥 Вибір авторів</span>')).join('')}</div>
  </section>`;
}
let pickSeen = null;
const PK_FRAMES = [110, 110, 110, 110, 110, 120, 130, 140, 160, 180, 210, 250, 300];   // скільки мс видно кожну обкладинку: наприкінці — повільніше
function initPicks(root) {
  if (pickSeen) { pickSeen(); pickSeen = null; }
  const el = root.querySelector('.pk'); if (!el || PICKS.spun) return;
  const C = [...el.children], P = PICKS, n = C.length;
  if (n < 2 || CALM.matches || !C[0].animate) { P.spun = true; return; }
  el.style.minHeight = el.offsetHeight + 'px'; el.classList.add('roll');      // до тасування всі однакові; висота — кінцева, щоб сторінка не стрибала
  // поверх кожної картки — стос обкладинок з добірки; до початку його не видно (картки звичайні), назви ховаються лише на час тасування
  const F = P.pool.length > n ? C.map((c, i) => {
    const s = document.createElement('div'); s.className = 'pk-sl'; s.innerHTML = P.pool.map((v, j) => `<div class="pk-f${j === i ? ' on' : ''}">${posterHTML(v)}</div>`).join('');
    c.querySelector('.poster').append(s); return [...s.children];
  }) : null;
  const ready = f => { const m = f.querySelector('img'); return !m || m.complete && m.naturalWidth > 0; };
  let started = false, seenAt = 0, near = false, moved = P.now, timer = 0;
  const stop = () => { clearInterval(timer); io.disconnect(); removeEventListener('scroll', onScroll); };
  const onScroll = () => { moved = true; };
  const spin = () => {
    if (started) return; started = true; stop(); pickSeen = null; el.scrollLeft = 0; el.classList.add('spin');
    const X = C.map(c => c.offsetLeft), T = 8, rows = C.map(() => []), total = PK_FRAMES.reduce((a, b) => a + b, 0);
    let prev = [];
    for (let t = 0; t < T; t++) {
      let o; do { o = X.map((_, i) => i).sort(() => Math.random() - .5); } while (o.every((x, i) => x === prev[i])); prev = o;
      o.forEach((to, i) => rows[i].push({ transform: `translateX(${X[to] - X[i]}px) scale(${t % 2 ? .94 : .98})`, easing: 'ease-in-out' }));
    }
    if (F) {      // у кожен момент усі картки показують різні обкладинки; незавантажені пропускаються
      const ok = P.pool.map((_, j) => j).filter(j => F.every(f => ready(f[j])));
      let s = 0; const next = () => { if (!el.isConnected || s >= PK_FRAMES.length) return; if (ok.length > n) F.forEach((f, i) => { const j = ok[(s * n + i) % ok.length]; f.forEach((x, k) => x.classList.toggle('on', k === j)); }); setTimeout(next, PK_FRAMES[s++]); }; next();
    }
    const an = C.map((c, i) => { c.style.zIndex = n - i; return c.animate([{ transform: 'none', easing: 'ease-in-out' }, ...rows[i], { transform: 'none' }], { duration: total, easing: 'cubic-bezier(.3,.1,.35,1)' }); });
    Promise.all(an.map(a => a.finished)).then(() => { P.spun = true; C.forEach(c => { c.style.zIndex = ''; const s = c.querySelector('.pk-sl'); if (s) { s.classList.add('bye'); setTimeout(() => s.remove(), 350); } }); el.classList.remove('roll', 'spin'); C[0].classList.add('pk-pop'); }).catch(() => {});
  };
  // починаємо, лише коли людина гортала сторінку, блок видно майже весь і він не тікає (поки сторінка завантажується, він на мить буває вгорі)
  const io = new IntersectionObserver(es => { near = es[es.length - 1].intersectionRatio >= .8; if (!near) seenAt = 0; }, { threshold: [0, .5, .8, 1] });
  io.observe(el); addEventListener('scroll', onScroll, { passive: true });
  timer = setInterval(() => {
    if (!el.isConnected) return stop();
    if (!near || document.hidden || detail.classList.contains('open')) { seenAt = 0; return; }
    const now = performance.now(); seenAt ||= now; const w = now - seenAt;
    if (!moved || w < (P.now ? 0 : 300)) return;                    // блок буває видно вже на першому екрані — без гортання не починаємо
    if (F && w < 1800 && !F[0].every(ready)) return;               // обкладинки ще вантажаться — трохи зачекати
    spin();
  }, 80);
  pickSeen = stop;
}
/* ---------- Цей день в історії ---------- */
const MONTHS_GEN = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
const agoTxt = n => n === 0 ? 'сьогодні' : `${n} ${pYears(n)} тому`;
function todayItems(d = new Date()) {
  const md = String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'), Y = d.getFullYear();
  const hit = x => x && x.slice(5, 10) === md && +x.slice(0, 4) <= Y;
  const out = [];
  for (const k in WRESTLERS) {
    const w = WRESTLERS[k], p = PEOPLE[k.toLowerCase()];
    if (!p) continue;
    if (hit(w.died)) out.push({ ord: 0, ic: '🕯', p, n: Y - +w.died.slice(0, 4), txt: n => n ? `${n} ${pYears(n)} тому пішов з життя` : 'сьогодні пішов з життя', y: w.died });
    if (hit(w.born)) out.push({ ord: w.died ? 2 : 1, ic: w.died ? '🕯' : '🎂', p, n: Y - +w.born.slice(0, 4),
      txt: n => w.died ? `${n} ${pYears(n)} від дня народження` : `день народження — ${n} ${pYears(n)}` });
    if (hit(w.debut) && Y > +w.debut.slice(0, 4)) out.push({ ord: 3, ic: '🎬', p, n: Y - +w.debut.slice(0, 4), txt: n => `${n} ${pYears(n)} тому дебютував у WWE` });
  }
  const seen = new Set();
  for (const v of VIDEOS) if (hit(v.date) && +v.date.slice(0, 4) < Y) { seen.add(v.date); out.push({ ord: 4, ic: '📺', v, n: Y - +v.date.slice(0, 4) }); }
  for (const dt in PLE_VIEWERS) if (hit(dt.slice(0, 10)) && +dt.slice(0, 4) < Y && !seen.has(dt.slice(0, 10))) out.push({ ord: 5, ic: '🏟', ple: PLE_VIEWERS[dt], n: Y - +dt.slice(0, 4) });
  for (const dt in MATCH_LIST) if (hit(dt) && +dt.slice(0, 4) < Y) {
    const top = [...MATCH_LIST[dt]].sort((a, b) => b[1] - a[1])[0];   // найкращий матч дня, без показу оцінки
    if (top) out.push({ ord: 6, ic: '⚔', match: top[0], d: dt, n: Y - +dt.slice(0, 4) });
  }
  // «круглі» річниці — вище
  const round = n => n > 0 && (n % 5 === 0) ? 0 : 1;
  return out.sort((a, b) => a.ord - b.ord || round(a.n) - round(b.n) || b.n - a.n);
}
function upcomingBirthdays(d = new Date(), days = 14, max = 8) {
  const out = [], base = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  for (const k in WRESTLERS) {
    const w = WRESTLERS[k], p = PEOPLE[k.toLowerCase()];
    if (!w.born || w.died || !p) continue;
    let nx = new Date(base.getFullYear(), +w.born.slice(5, 7) - 1, +w.born.slice(8, 10));
    if (nx <= base) nx.setFullYear(nx.getFullYear() + 1);
    const inDays = Math.round((nx - base) / 864e5);
    if (inDays >= 1 && inDays <= days) out.push({ p, inDays, age: nx.getFullYear() - +w.born.slice(0, 4), nx });
  }
  return out.sort((a, b) => a.inDays - b.inDays).slice(0, max);
}
function todayHTML() {
  const d = new Date(), items = todayItems(d);
  const soon = upcomingBirthdays(d, 14, items.length ? 4 : 8);
  if (!items.length && !soon.length) return '';
  const row = it => {
    const badge = it.n > 0 && it.n % 5 === 0 ? ' td-round' : '';
    if (it.p) { const nm = nameLabel(it.p.raw);
      return `<a class="td-item${badge}" href="#w-${esc(it.p.raw)}"><div class="td-av">${avatarHTML(it.p, nm)}</div><div><b>${it.ic} ${esc(nm)}</b><small>${esc(it.txt(it.n))}</small></div></a>`; }
    if (it.v) return `<a class="td-item${badge}" href="#v-${esc(it.v._id)}"><div class="td-av td-post">${it.v.poster ? `<img src="${esc(smallPoster(it.v.poster))}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : '📺'}</div><div><b>${it.ic} ${esc(it.v.title)}</b><small>${agoTxt(it.n)} · є в каталозі</small></div></a>`;
    if (it.ple) return `<a class="td-item${badge}" href="#ratings" data-goshows="PLE"><div class="td-av td-ic">🏟</div><div><b>${esc(it.ple[1].replace(/\s+/g, ' '))}</b><small>${agoTxt(it.n)} · ${esc(it.ple[2])}</small></div></a>`;
    return `<div class="td-item${badge}"><div class="td-av td-ic">⚔</div><div><b>${linkUA(it.match)}</b><small>${agoTxt(it.n)} · найкращий матч того дня</small></div></div>`;
  };
  return `<section class="sec td"><div class="sec-h"><h2>${items.length ? '📅 Цей день в історії' : '🎂 Скоро дні народження'} <small>${items.length ? 'сьогодні, ' : ''}${d.getDate()} ${MONTHS_GEN[d.getMonth()]}</small></h2></div>
    <div class="td-wrap"><button class="td-ar l" data-td="-1" aria-label="Гортати назад" hidden>‹</button><button class="td-ar r" data-td="1" aria-label="Гортати далі" hidden>›</button><div class="td-list">${items.slice(0, 12).map(row).join('')}${soon.map(x => { const nm = nameLabel(x.p.raw);
      return `<a class="td-item td-soon" href="#w-${esc(x.p.raw)}"><div class="td-av">${avatarHTML(x.p, nm)}</div><div><b>🎂 ${esc(nm)}</b><small>${x.inDays === 1 ? 'завтра' : `через ${x.inDays} ${plural(x.inDays, 'день', 'дні', 'днів')}`} · ${x.nx.getDate()} ${MONTHS_GEN[x.nx.getMonth()]} · ${x.age} ${pYears(x.age)}</small></div></a>`; }).join('')}</div></div></section>`;
}
/* ---------- Де проходило шоу: арени й міста ----------
   Довідник — js/places-data.js, правки з адмінки — data.js (arenas, cities). Шоу посилається на ключ арени, а не на назву,
   тому перейменована арена лишається однією. base — назва, яку мають на увазі старі шоу без власної назви; to — «це дубль такої-то арени». */
const ARENA = { ...ARENAS, ...CAT.arenas };
const CITY = Object.fromEntries(Object.entries({ ...CITIES, ...CAT.cities }).map(([k, c]) => [k, Array.isArray(c) ? { ua: c[0], reg: c[1], en: c[2] } : c]));
const arenaBase = a => a.base || a.name;
const arenaId = id => { for (let i = 0; i < 5 && ARENA[id] && ARENA[id].to && ARENA[ARENA[id].to]; i++) id = ARENA[id].to; return id; };
function parsePlace(s) {                     // 'арена=назва' | 'арена' | '@місто' → { arena, name, city }
  if (!s) return null;
  if (s[0] === '@') return CITY[s.slice(1)] ? { arena: null, name: '', city: s.slice(1) } : null;
  const i = s.indexOf('='), k = i < 0 ? s : s.slice(0, i), a = ARENA[k]; if (!a) return null;
  const id = arenaId(k); return { arena: id, name: i < 0 ? arenaBase(a) : s.slice(i + 1), city: ARENA[id].city };
}
const placeRaw = v => v.place != null ? v.place : EP_PLACES[v._id] || '';
const placeOf = v => v._pl !== undefined ? v._pl : (v._pl = parsePlace(placeRaw(v)));
const showPlace = s => parsePlace(s.loc) || (s.place ? parsePlace(Object.keys(ARENA).find(k => s.place.toLowerCase().startsWith(arenaBase(ARENA[k]).toLowerCase() + ','))) : null);
const cityName = (id, full) => CITY[id] ? CITY[id].ua + (full && CITY[id].reg && CITY[id].reg !== CITY[id].ua ? ', ' + CITY[id].reg : '') : '';
const arenaNames = a => [...new Set([a.name, ...(a.old || []), arenaBase(a)])];
// штат / країна — теж посилання: #g-<назва>, усі шоу, міста й арени звідти
const regLink = id => CITY[id] && CITY[id].reg && CITY[id].reg !== CITY[id].ua ? `<a class="name" href="#g-${encodeURIComponent(CITY[id].reg)}" title="Усі шоу звідси">${esc(CITY[id].reg)}</a>` : '';
const placeHTML = p => `${p.arena ? `<a class="name" href="#a-${esc(p.arena)}" title="Усі шоу на цій арені">${esc(p.name)}</a>, ` : ''}<a class="name" href="#c-${esc(p.city)}" title="Усі шоу в цьому місті">${esc(cityName(p.city))}</a>${regLink(p.city) ? ', ' + regLink(p.city) : ''}`;
const pShow = n => plural(n, 'шоу', 'шоу', 'шоу');
let PLACE_CNT = null;                        // скільки шоу на кожній арені / в кожному місті
function placeCounts() {
  if (PLACE_CNT) return PLACE_CNT;
  const c = { a: {}, c: {} };
  for (const v of VIDEOS) { const p = placeOf(v); if (!p) continue; if (p.arena) c.a[p.arena] = (c.a[p.arena] || 0) + 1; c.c[p.city] = (c.c[p.city] || 0) + 1; }
  return PLACE_CNT = c;
}
function openPlace(kind, id) {               // kind: 'a' — арена, 'c' — місто
  current = null;
  const isA = kind === 'a', a = isA && ARENA[id], city = isA ? a.city : id, hit = p => p && (isA ? p.arena === id : p.city === id);
  const list = VIDEOS.filter(v => hit(placeOf(v))).sort((x, y) => byDate(y, x)), cnt = placeCounts().a, now = Date.now();
  const soon = SHOWS.filter(s => showStart(s) > now && hit(showPlace(s)));
  const others = isA ? arenaNames(a).filter(n => n !== a.name) : [];
  const arenas = Object.keys(ARENA).filter(k => arenaId(k) === k && ARENA[k].city === city && cnt[k] && k !== id).sort((x, y) => cnt[y] - cnt[x]);
  const years = [...new Set(list.map(yearOf))];
  detail.innerHTML = `<div class="panel">
      <div class="t-head"><div class="t-icon">${isA ? '🏟' : '📍'}</div>
        <div class="t-name">${esc(isA ? a.name : cityName(id))}</div>
        <div class="t-sub">${isA ? `<a class="name" href="#c-${esc(city)}">${esc(cityName(city))}</a>${regLink(city) ? ', ' + regLink(city) : ''}` : regLink(id)}<br>${list.length} ${pShow(list.length)} у каталозі</div>
        <button class="close" aria-label="Закрити">×</button></div>
      <div class="body">
        ${others.length ? `<div class="d-hint">Інші назви: ${others.map(esc).join(', ')}</div>` : ''}
        ${isAdmin() ? `<a class="alt adm-edit" href="#edit-${kind}-${esc(id)}">✏️ Редагувати ${isA ? 'арену' : 'місто'}</a>` : ''}
        ${arenas.length ? `<div class="d-h">${isA ? 'Інші арени міста' : 'Арени'}</div><div class="belts">${arenas.map(k => `<a class="belt aw" href="#a-${esc(k)}">${esc(ARENA[k].name)}<b>${cnt[k]}</b></a>`).join('')}</div>` : ''}
        ${isA ? '' : countrymenHTML(id).replace('Родом з міста, де проходить шоу', 'Рестлери, родом звідси')}
        ${soon.length ? `<div class="d-h">Незабаром</div><ul class="apps">${soon.map(s => `<li><a class="ep" style="padding-bottom:10px" href="#s-${esc(s.id)}"><span>${esc(s.title)}</span><small>${kyivWhen(showStart(s))}</small></a></li>`).join('')}</ul>` : ''}
        ${years.map(y => `<div class="d-h">${esc(y)}</div><div class="grid pl-grid">${list.filter(v => yearOf(v) === y).map(card).join('')}</div>`).join('')}
        ${list.length ? '' : '<div class="muted-note">Шоу звідси в каталозі поки немає.</div>'}
      </div></div>`;
  showOverlay();
}

/* Сторінка штату / країни (CITIES[].reg): міста й арени, рестлери родом звідти, усі шоу за роками */
const regCities = reg => Object.keys(CITY).filter(k => CITY[k].reg === reg);
function openRegion(reg) {
  current = null;
  const cs = new Set(regCities(reg)), pc = placeCounts(), now = Date.now(), hit = p => p && cs.has(p.city);
  const list = VIDEOS.filter(v => hit(placeOf(v))).sort((x, y) => byDate(y, x));
  const cities = [...cs].filter(k => pc.c[k]).sort((x, y) => pc.c[y] - pc.c[x] || cityName(x).localeCompare(cityName(y), 'uk'));
  const arenas = Object.keys(pc.a).filter(k => cs.has(ARENA[k].city)).sort((x, y) => pc.a[y] - pc.a[x]);
  const soon = SHOWS.filter(s => showStart(s) > now && hit(showPlace(s)));
  const apps = k => { const p = PEOPLE[k.toLowerCase()]; return p ? countApps(p).eps : 0; };
  const home = Object.keys(WRESTLERS).filter(k => placesOf(WRESTLERS[k]).some(x => PLACE_UA[x] === reg)).sort((a, b) => apps(b) - apps(a) || WRESTLERS[a].name.localeCompare(WRESTLERS[b].name));
  const rel = k => { const w = WRESTLERS[k], p = PEOPLE[k.toLowerCase()] || { low: k.toLowerCase(), raw: k, apps: [] };
    return `<a class="rel" href="#w-${esc(k)}"><div class="td-av">${avatarHTML(p, w.name)}</div><div><b>${esc(w.name)}</b><small>${esc(w.brand || '')}</small></div></a>`; };
  const TOP = 12, chips = (h, l, f) => l.length ? `<div class="d-h">${h} · ${l.length}</div><div class="belts">${l.slice(0, TOP).map(f).join('')}</div>${l.length > TOP ? `<details class="more-l"><summary>Показати всі</summary><div class="belts">${l.slice(TOP).map(f).join('')}</div></details>` : ''}` : '';
  detail.innerHTML = `<div class="panel">
      <div class="t-head"><div class="t-icon">📍</div><div class="t-name">${esc(reg)}</div>
        <div class="t-sub">${list.length} ${pShow(list.length)} у каталозі</div><button class="close" aria-label="Закрити">×</button></div>
      <div class="body">
        ${chips('Міста', cities, k => `<a class="belt aw" href="#c-${esc(k)}">${esc(cityName(k))}<b>${pc.c[k]}</b></a>`)}
        ${chips('Арени', arenas, k => `<a class="belt aw" href="#a-${esc(k)}">${esc(ARENA[k].name)}<b>${pc.a[k]}</b></a>`)}
        ${soon.length ? `<div class="d-h">Незабаром</div><ul class="apps">${soon.map(s => `<li><a class="ep" style="padding-bottom:10px" href="#s-${esc(s.id)}"><span>${esc(s.title)}</span><small>${kyivWhen(showStart(s))}</small></a></li>`).join('')}</ul>` : ''}
        ${home.length ? `<div class="d-h">Рестлери, родом звідси · ${home.length}</div><div class="rels">${home.slice(0, TOP).map(rel).join('')}</div>${home.length > TOP ? `<details class="more-l"><summary>Показати всіх</summary><div class="rels">${home.slice(TOP).map(rel).join('')}</div></details>` : ''}` : ''}
        ${[...new Set(list.map(yearOf))].map(y => `<div class="d-h">${esc(y)}</div><div class="grid pl-grid">${list.filter(v => yearOf(v) === y).map(card).join('')}</div>`).join('')}
        ${list.length ? '' : '<div class="muted-note">Шоу звідси в каталозі поки немає.</div>'}
      </div></div>`;
  showOverlay();
}

/* ---------- Розклад і майбутні великі шоу ----------
   Редагується вручну в адмінці (#edit-sched, #edit-s-…) і зберігається в data.js:
     schedule: [{ name, cat, day: 1 (пн) … 7 (нд), time: 'ГГ:ХХ' за Києвом, link }]   — щотижневі, повторюються самі
     shows: { id: { title, subtitle, cat, date, time, tz: 'ny' | 'kyiv', loc: 'арена=назва' (або place — просто текст), poster, link, desc, matches: [рядки], video } } — null = видалено
   Нижче — початкові значення, поки в адмінці нічого не змінено. Час великих шоу за замовчуванням — 20:00 за Нью-Йорком. */
const WEEKLY_DEFAULT = [
  { name: 'RAW', cat: 'Raw', day: 2, time: '20:00', link: 'https://t.me/TheWWELooks' },
  { name: 'AEW Dynamite', cat: 'AEW', day: 4, time: '21:00', link: 'https://t.me/aewlooks' },
  { name: 'SmackDown', cat: 'SmackDown', day: 6, time: '12:00', link: 'https://t.me/TheWWELooks' },
];
const SHOWS_DEFAULT = {
  'aew-worlds-end-2026': { title: 'AEW Worlds End 2026', cat: 'AEW', date: '2026-12-19', time: '20:00', tz: 'ny', loc: 'target' },
};
const weeklyShows = () => CAT.schedule || WEEKLY_DEFAULT;
const SHOWS = Object.entries({ ...SHOWS_DEFAULT, ...CAT.shows }).filter(([, s]) => s && s.date).map(([id, s]) => ({ ...s, id }));
const TZ = { ny: 'America/New_York', kyiv: 'Europe/Kiev' }, TZ_FMT = {};
function tzParts(ms, z) {                    // який час показує годинник у поясі z
  const f = TZ_FMT[z] ||= new Intl.DateTimeFormat('en-US', { timeZone: TZ[z], hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const o = {}; for (const p of f.formatToParts(ms)) o[p.type] = +p.value;
  return { date: `${o.year}-${String(o.month).padStart(2, '0')}-${String(o.day).padStart(2, '0')}`, h: o.hour, m: o.minute, utc: Date.UTC(o.year, o.month - 1, o.day, o.hour, o.minute, o.second) };
}
function zonedMs(date, time, z) {            // «дата + час у поясі z» → момент часу (літній / зимовий час враховано)
  const [y, mo, d] = date.split('-').map(Number), [h, mi] = (time || '20:00').split(':').map(Number), want = Date.UTC(y, mo - 1, d, h, mi);
  let t = want; for (let i = 0; i < 2; i++) t = want - (tzParts(t, z).utc - t);
  return t;
}
const showStart = s => zonedMs(s.date, s.time, s.tz || 'ny');
const addDays = (date, n) => new Date(Date.parse(date + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const wdOf = date => new Date(date + 'T00:00:00Z').getUTCDay();      // 0 — неділя
const WD = ['нд', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'], WD_FULL = ['Неділя', 'Понеділок', 'Вівторок', 'Середа', 'Четвер', "П'ятниця", 'Субота'];
const WEEKLY_LIVE = 2 * 36e5, SHOW_LIVE = 4 * 36e5, SHOW_WAIT = 4 * 864e5;   // скільки «в етері»; скільки чекаємо на випуск після шоу
function kyivWhen(ms, now = Date.now()) {    // «сьогодні · 21:00», «в ніч на нд, 20 грудня · 03:00»
  const p = tzParts(ms, 'kyiv'), today = tzParts(now, 'kyiv').date, hm = `${String(p.h).padStart(2, '0')}:${String(p.m).padStart(2, '0')}`;
  const day = `${WD[wdOf(p.date)]}, ${+p.date.slice(8)} ${MONTHS_GEN[+p.date.slice(5, 7) - 1]}`;
  return `${p.date === today ? 'сьогодні' : p.h < 6 ? 'в ніч на ' + day : p.date === addDays(today, 1) ? 'завтра' : day} · ${hm}`;
}
function nextWeekly(s, now = Date.now()) {   // найближчий етер (або той, що йде просто зараз)
  const today = tzParts(now, 'kyiv').date;
  for (let i = -1; i < 9; i++) { const d = addDays(today, i); if (wdOf(d) !== s.day % 7) continue;
    const t = zonedMs(d, s.time, 'kyiv'); if (t + WEEKLY_LIVE > now) return t; }
  return null;
}
/* Випуск великого шоу: вказаний в адмінці або знайдений за датою шоу (у США) і категорією чи назвою */
function showVideo(s) {
  if (s.video) return VIDEOS.find(v => v._id === s.video) || null;
  const d = tzParts(showStart(s), 'ny').date, key = t => String(t || '').toLowerCase().replace(/\b(aew|wwe|nxt|19\d\d|20\d\d)\b/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const same = VIDEOS.filter(v => v.date === d), k = key(s.title);
  return same.find(v => k && (key(v.title).includes(k) || key(v.subtitle).includes(k))) || (s.cat === 'PLE' && same.find(v => v.category === 'PLE')) || null;
}
function cdText(ms) {
  const s = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), p = n => String(n).padStart(2, '0');
  return d ? `${d} ${plural(d, 'день', 'дні', 'днів')} ${h} год ${m} хв` : `${p(h)}:${p(m)}:${p(s % 60)}`;
}
const cdBoxes = ms => { const s = Math.max(0, Math.floor(ms / 1000)), v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
  return [['день', 'дні', 'днів'], ['година', 'години', 'годин'], ['хвилина', 'хвилини', 'хвилин'], ['секунда', 'секунди', 'секунд']].map((w, i) => `<div><b>${i ? String(v[i]).padStart(2, '0') : v[i]}</b><small>${plural(v[i], ...w)}</small></div>`).join(''); };
setInterval(() => {                          // відлік; коли шоу почалося — перемальовуємо
  let over = false; const now = Date.now();
  document.querySelectorAll('[data-cd]').forEach(el => { const left = +el.dataset.cd - now; if (left <= 0) over = true; else if (el.dataset.big) el.innerHTML = cdBoxes(left); else el.textContent = cdText(left); });
  if (over) { const m = location.hash.match(/^#s-(.+)$/), s = m && SHOWS.find(x => x.id === decHash(m[1])); if (s) openShow(s); if (tab === 'home') renderHome(); }
}, 1000);
const schColor = c => c === 'AEW' ? '#aab0b8' : (BRAND_BTN[c] || ['#e23b3b'])[0];   // чорний AEW на темному фоні не видно
function scheduleHTML(now = Date.now()) {
  const L = [];
  for (const s of weeklyShows()) { const t = nextWeekly(s, now); if (t) L.push({ t, live: t <= now, name: s.name, cat: s.cat, weekly: s }); }
  for (const s of SHOWS) { const t = showStart(s); if (t + SHOW_WAIT < now) continue;
    const v = showVideo(s); if (v && t <= now) continue;                       // випуск уже є — він у «Останніх випусках»
    L.push({ t, live: t <= now && now < t + SHOW_LIVE, past: now >= t + SHOW_LIVE, name: s.title, cat: s.cat, show: s }); }
  if (!L.length) return '';
  L.sort((a, b) => a.t - b.t);
  const row = x => {
    const n = x.show && (x.show.matches || []).length, has = x.weekly && VIDEOS.some(v => v.category === x.cat);
    const open = x.show ? `href="#s-${esc(x.show.id)}"` : has ? `href="#videos" data-brand="${esc(x.cat)}"` : x.weekly.link ? `href="${esc(x.weekly.link)}" target="_blank" rel="noopener" data-ext` : '';
    return `<a class="sch-i${x.show ? ' big' : ''}" ${open} style="--c:${schColor(x.cat)}">
      <div><b>${esc(x.name)}</b><small>${kyivWhen(x.t, now)}</small>${x.show ? `<small class="sch-k">Велике шоу · ${n ? `${n} ${plural(n, 'матч', 'матчі', 'матчів')}` : 'подробиці'} ›</small>` : ''}</div>
      ${x.live ? '<span class="sch-live">Зараз в етері</span>' : x.past ? '<span class="sch-cd wait">Чекаємо на випуск</span>' : `<span class="sch-cd"><small>через</small><span data-cd="${x.t}">${cdText(x.t - now)}</span></span>`}</a>`; };
  return `<section class="sec" id="schedule"><div class="sec-h"><h2>📅 Розклад шоу <small>час за Києвом</small></h2>${isAdmin() ? '<a class="sec-more" href="#edit-sched" style="text-decoration:none">✏️ Змінити</a>' : ''}</div>
    <div class="sch">${L.map(row).join('')}</div></section>`;
}
/* Сторінка великого шоу до виходу випуску. Коли випуск є в каталозі — те саме посилання відкриває його */
function openShow(s) {
  const v = showVideo(s), t = showStart(s), now = Date.now();
  if (v && t <= now) { replacing = true; location.replace('#v-' + v._id); return; }
  current = null; gcHit('/s/' + s.id, 'Анонс: ' + (s.title || s.id));
  const ms = (s.matches || []).map(vsFix), fake = { date: s.date, _id: '' };
  const line = m => /#/.test(m) ? linkTypes(withNames(m, fake), m) : linkUA(m);
  detail.innerHTML = `
    <div class="panel">
      <div class="poster">${posterHTML({ title: s.title, poster: s.poster }, true)}<button class="close" aria-label="Закрити">×</button></div>
      <div class="body">
        <div class="d-title">${esc(s.title)}</div>
        ${s.subtitle ? `<div class="d-sub">${esc(s.subtitle)}</div>` : ''}
        <div class="d-meta">${s.cat ? (VIDEOS.some(x => x.category === s.cat) ? brandBtnHTML(s.cat) : `<span class="tag br" style="--b:${(BRAND_BTN[s.cat] || ['#4a4e5a'])[0]};--f:${(BRAND_BTN[s.cat] || [0, '#fff'])[1]};cursor:default">${esc(s.cat)}</span>`) : ''}<span>${t > now ? 'Майбутнє шоу' : 'Випуску ще немає'}</span></div>
        ${t > now ? `<div class="cd-h">До початку шоу</div><div class="cd" data-cd="${t}" data-big="1">${cdBoxes(t - now)}</div>`
          : `<div class="cd-now">${now < t + SHOW_LIVE ? '<b>Шоу вже йде</b>' : '<b>Шоу відбулося</b>'}<br>Щойно випуск вийде в каналі, він відкриється за цим самим посиланням.</div>`}
        <dl class="info"><dt>Коли</dt><dd>${kyivWhen(t, now)} <small style="opacity:.7">за Києвом</small></dd>${showPlace(s) ? `<dt>Де</dt><dd>${placeHTML(showPlace(s))}</dd>` : s.place ? `<dt>Де</dt><dd>${esc(s.place)}</dd>` : ''}</dl>
        ${s.link ? `<div class="actions"><a class="watch" href="${esc(s.link)}" target="_blank" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg>Дивитися в Telegram</a></div>` : ''}
        ${isAdmin() ? `<a class="alt adm-edit" href="#edit-s-${esc(s.id)}">✏️ Редагувати шоу</a>` : ''}
        ${s.desc ? `<div class="d-desc">${withNames(s.desc, fake)}</div>` : ''}
        <div class="d-h">Заявлений кард${ms.length ? ` · ${ms.length}` : ''}</div>
        ${ms.length ? `<ul class="seg">${ms.map((m, i) => `<li class="match"><span class="n">${plainCmp(m)}${i + 1}.</span><span class="txt">${line(m)}</span></li>`).join('')}</ul><div class="d-hint" style="margin-top:8px">Кард може змінитися до початку шоу.</div>`
          : '<div class="muted-note">Матчі ще не додані.</div>'}
        ${showPlace(s) ? countrymenHTML(showPlace(s).city) : ''}
      </div>
    </div>`;
  showOverlay();
}

/* ---------- Вкладка «Головна» ---------- */
/* Фони плиток: свої картинки клади в posters/ з такими назвами (brand-raw.webp …), далі — python tools/light_images.py (notes): сайт бере легкі копії з posters/site/tiles/.
   Поки картинки немає — показується кольоровий градієнт. Затемнення знизу — щоб текст читався. */
const HOME_BRANDS = [
  { c: 'Raw', bg: 'linear-gradient(135deg,#b3121b,#4a0508)', sub: 'щовівторка', img: 'posters/site/tiles/brand-raw.webp' },
  { c: 'SmackDown', bg: 'linear-gradient(135deg,#1747c9,#0a1a4d)', sub: 'щосуботи', img: 'posters/site/tiles/brand-smackdown.webp' },
  { c: 'AEW', bg: 'linear-gradient(135deg,#2a2a2a,#000)', sub: 'All Elite Wrestling', img: 'posters/site/tiles/brand-aew.webp' },
  { c: 'Класика', label: 'Класика', bg: 'linear-gradient(135deg,#8a5a2b,#2a1808)', sub: 'шоу до 2010 року', img: 'posters/site/tiles/brand-classic.webp' },
  { c: 'PLE', label: 'PLE / Супершоу', bg: 'linear-gradient(135deg,#7a2bd1,#250b45)', sub: 'преміальні шоу', wide: true, img: 'posters/site/tiles/brand-ple.webp' },
  { c: 'Безкоштовно', label: '🆓 Безкоштовно', bg: 'linear-gradient(135deg,#1f9d5c,#0a3320)', sub: 'відкритий доступ для всіх', wide: true, img: 'posters/site/tiles/brand-free.webp' },
  { c: 'Спецвипуски', label: '🎞 Спецвипуски', bg: 'linear-gradient(135deg,#c2410c,#3b1204)', sub: 'документалки, найкраще', third: true, img: 'posters/site/tiles/brand-special.webp' },
  { c: 'Lucha Underground', label: 'Lucha Underground', bg: 'linear-gradient(135deg,#9a1c1c,#1a0505)', sub: 'перший сезон', third: true, img: 'posters/site/tiles/brand-lucha.webp' },
  { c: 'NXT', bg: 'linear-gradient(135deg,#c9a227,#3d3206)', sub: 'нове покоління', third: true, img: 'posters/site/tiles/brand-nxt.webp' },
];
/* «З чого почати» — для новачка: зникає, щойно людина щось почала чи переглянула */
const START_PATHS = ['RomanReigns', 'CodyRhodes'];
function startHTML() {
  if (VIDEOS.some(v => isWatched(v) || isStarted(v)) || Object.keys(saved.paths || {}).length || Object.keys(saved.stories || {}).length) return '';
  const all = VIDEOS.filter(v => !v.draft).sort((a, b) => byDate(b, a)), by = bestYear(all), n = c => all.filter(v => inCat(v, c));
  const best = by && bestOf(all.filter(v => yearOf(v) === by))[0], ple = all.find(v => v.category === 'PLE'), free = n(FREE_CAT), picks = n(PICK_CAT);
  const it = (href, pic, head, sub, cls = '') => `<a class="sf ${cls}" href="${esc(href)}"><div class="sf-p">${pic}</div><div class="sf-t"><b>${head}</b><small>${sub}</small></div></a>`;
  const l = [
    best && it('#v-' + best._id, posterHTML(best), `Найкращий випуск ${by}`, titleHTML(best)),
    ple && it('#v-' + ple._id, posterHTML(ple), 'Останнє велике шоу', titleHTML(ple)),
    free.length && it(videosHash({ show: FREE_CAT }), posterHTML(free[0]), 'Дивитися безкоштовно', `${free.length} ${pEp(free.length)} без підписки`),
    picks.length && it(videosHash({ show: PICK_CAT }), posterHTML(picks[0]), 'Вибір авторів', `${picks.length} ${pEp(picks.length)}`),
    ...START_PATHS.map(k => { const p = PEOPLE[aliasLow(k)], c = p ? pathList(p).length : 0; return c && it(pathHash(p), avatarHTML(p, nameLabel(p.raw)), `Шлях: ${esc(nameLabel(p.raw))}`, `${c} ${pEp(c)} по порядку`, 'who'); }),
  ].filter(Boolean);
  return l.length ? `<section class="sec"><div class="sec-h"><h2>З чого почати</h2></div><div class="sf-g">${l.join('')}</div></section>` : '';
}
function renderHome() {
  const counts = {}, seen = {};   // seen — скільки з них глядач уже переглянув
  VIDEOS.forEach(v => { const w = isWatched(v) ? 1 : 0;
    counts[v.category] = (counts[v.category] || 0) + 1; seen[v.category] = (seen[v.category] || 0) + w;
    if (isClassic(v)) { counts[CLASSIC_CAT] = (counts[CLASSIC_CAT] || 0) + 1; seen[CLASSIC_CAT] = (seen[CLASSIC_CAT] || 0) + w; } });
  const extra = Object.keys(counts).filter(c => !HOME_BRANDS.some(b => b.c === c)).map(c => ({ c, bg: 'linear-gradient(135deg,#3a3a3a,#141414)', sub: '' }));
  const tiles = [...HOME_BRANDS, ...extra].map(b => `<button class="hb-tile${counts[b.c] ? '' : ' empty'}${b.wide ? ' wide' : ''}${b.third ? ' third' : ''}" data-brand="${esc(b.c)}" style="background:linear-gradient(to top, rgba(0,0,0,.65), rgba(0,0,0,.05) 60%)${b.img ? `, url('${esc(b.img)}') center / cover no-repeat` : ''}, ${b.bg}">
      <span class="hb-name">${esc(b.label || b.c)}</span><span class="hb-sub">${counts[b.c] ? `${counts[b.c]} ${pEp(counts[b.c])}` : 'скоро'}${seen[b.c] ? ` · <span class="prog">переглянуто ${seen[b.c]}</span>` : b.sub ? ' · ' + esc(b.sub) : ''}</span></button>`).join('');
  const newest = [...VIDEOS].sort((a, b) => byDate(b, a));
  const cont = VIDEOS.filter(isStarted).sort((a, b) => saved.started[b._id] - saved.started[a._id]);
  const later = laterList();
  $('homeBody').innerHTML = `
    <section class="sec"><div class="hb-grid">${tiles}</div></section>
    ${section('Продовжити дивитися', cont.slice(0, 4), '', '')}
    ${section('🔖 Подивитися потім', later.slice(0, 4), later.length > 4 ? 'cat:' + LATER_CAT : '', later.length > 4 ? `${later.length} ${pEp(later.length)}` : '')}
    ${startHTML()}
    ${section('🆕 Останні випуски', newest.slice(0, 8), 'all', 'за датою шоу')}
    ${pathsHomeHTML()}
    ${storiesHomeHTML()}
    ${bestHomeHTML()}
    ${champsHomeHTML()}
    ${scheduleHTML()}
    ${todayHTML()}`;
  tdWatch();
}
/* «Цей день в історії», «Найкращі матчі»: стрілки для миші; видно лише ту, куди ще є що гортати */
function tdArrows(l) {
  const max = l.scrollWidth - l.clientWidth, [a, b] = l.parentElement.querySelectorAll('.td-ar');
  a.hidden = l.scrollLeft < 4; b.hidden = l.scrollLeft > max - 4;
}
const tdSize = new ResizeObserver(E => E.forEach(e => tdArrows(e.target)));
function tdWatch() { tdSize.disconnect(); document.querySelectorAll('main .td-list').forEach(l => tdSize.observe(l)); }
for (const box of [$('homeBody'), grid]) {
  box.addEventListener('scroll', e => { if (e.target.matches('.td-list')) tdArrows(e.target); }, true);
  box.addEventListener('click', e => { const ar = e.target.closest('[data-td]'); if (ar) { const l = ar.parentElement.querySelector('.td-list'); l.scrollBy({ left: +ar.dataset.td * l.clientWidth * .8, behavior: 'smooth' }); } });
}
$('homeBody').addEventListener('click', e => {
  const ex = e.target.closest('a[data-ext]'); if (ex) { if (inTelegram) { e.preventDefault(); tg.openTelegramLink(ex.href); } return; }
  const b = e.target.closest('[data-brand]'); if (b) e.preventDefault();
  if (b) { activeCat = b.dataset.brand; activeYear = ALL_YEARS; activeName = null; activeHost = null; showAll = false; vq = ''; goTab(videosHash()); if (!(window.lkTab && window.lkTab.ok())) window.scrollTo(0, 0); return; }
  const m = e.target.closest('[data-more]');
  if (m) { const all = m.dataset.more === 'all'; activeCat = all ? 'Усі' : m.dataset.more.slice(4); activeYear = ALL_YEARS; activeName = null; activeHost = null; vq = ''; showAll = all; goTab(videosHash()); if (!(window.lkTab && window.lkTab.ok())) window.scrollTo(0, 0); return; }
  const gs = e.target.closest('[data-goshows]'); if (gs) { kSec = 'shows'; kShow = gs.dataset.goshows; }
});
const isBlocks = () => !vq.trim() && !showAll && activeCat === 'Усі' && activeYear === ALL_YEARS && !activeHost && !activeName;
/* Стрілочки внизу списку року: сусідні роки, де є випуски за тими ж фільтрами */
function yearNavHTML() {
  if (activeYear === ALL_YEARS) return '';
  const q = vq.trim().toLowerCase();
  const ys = [...new Set(VIDEOS.filter(v => baseFilter(v, true) && (!q || qEp(v, q))).map(yearOf))].sort();
  const prev = ys.filter(y => y < activeYear).pop(), next = ys.find(y => y > activeYear);
  if (!prev && !next) return '';
  return `<nav class="y-nav" aria-label="Сусідні роки">${prev ? `<button data-goyear="${esc(prev)}" aria-label="Попередній рік: ${esc(prev)}">← ${esc(prev)}</button>` : '<i></i>'}
    <b>${esc(activeYear)}</b>${next ? `<button data-goyear="${esc(next)}" aria-label="Наступний рік: ${esc(next)}">${esc(next)} →</button>` : '<i></i>'}</nav>`;
}
/* У межах вибраного року кожен місяць — під тоненькою пунктирною лінією з назвою.
   Місяці з 1–2 випусками стають поруч в одному ряду, щоб не лишати порожнечі */
function monthsHTML(items) {
  const ms = [];
  for (const v of items) {
    const x = (v.date || '').slice(5, 7);
    if (!ms.length || ms[ms.length - 1].x !== x) ms.push({ x, items: [] });
    ms[ms.length - 1].items.push(v);
  }
  return ms.map(m => `<div class="mg${m.items.length < 3 ? ' m' + m.items.length : ''}"><div class="mon"><span>${MONTHS_UA[+m.x - 1] || 'Без дати'}</span></div>${m.items.map(listCard).join('')}</div>`).join('');
}
/* Сортування випусків: нові / старі / найкращі й найгірші за рік (топ за оцінкою глядачів, з 10) */
const V_SORT = [['new', 'Нові спочатку', 'Нові'], ['old', 'Старі спочатку', 'Старі'], ['best', 'Найкращі за рік', 'Найкращі'], ['worst', 'Найгірші за рік', 'Найгірші']];   // третє — коротко, для телефона
const BEST_N = 10;
const sortMode = () => viewSort || saved.sortMode || (saved.sortOld ? 'old' : 'new');
function setSort(m) { viewSort = null; saved.sortMode = m; saved.sortOld = m === 'old'; persist(); }
// найкращі випуски року: лише ті, що мають оцінку глядачів, від вищої до нижчої
const bestOf = items => items.map(v => [v, viewerRating(v)]).filter(x => x[1] != null)
  .sort((a, b) => b[1] - a[1] || byDate(b[0], a[0])).slice(0, BEST_N).map(x => x[0]);
// найгірші випуски року: від нижчої оцінки глядачів до вищої
const worstOf = items => items.map(v => [v, viewerRating(v)]).filter(x => x[1] != null)
  .sort((a, b) => a[1] - b[1] || byDate(b[0], a[0])).slice(0, BEST_N).map(x => x[0]);
// для головної «Випусків»: найсвіжіший рік, де оцінено хоча б 5 випусків
function bestYear(list) {
  const ys = [...new Set(list.map(yearOf))].sort().reverse();
  return ys.find(y => list.filter(v => yearOf(v) === y && viewerRating(v) != null).length >= 5) || null;
}
function render() { if (window.lkSwap) window.lkSwap.cancel(); renderHeader(); syncHash(); drawList(); }
function drawList() {
  const q = vq.trim().toLowerCase();
  const list = VIDEOS
    .filter(v => baseFilter(v) && (!q || qEp(v, q)))
    .sort((a, b) => sortMode() === 'old' ? byDate(a, b) : byDate(b, a));
  const home = isBlocks();
  let html = '';
  if (home) {
    // головна: секції по центру, як на стрімінгах
    const newest = [...list].sort((a, b) => byDate(b, a));
    const cont = VIDEOS.filter(isStarted).sort((a, b) => saved.started[b._id] - saved.started[a._id]);
    html += section('Продовжити дивитися', cont.slice(0, 4), '', '');
    const later = laterList();
    html += section('🔖 Подивитися потім', later.slice(0, 4), later.length > 4 ? 'cat:' + LATER_CAT : '', later.length > 4 ? `${later.length} ${pEp(later.length)}` : '');
    html += reelSection('Останні випуски', newest, 'all', '');
    const picks = newest.filter(v => v.pick);
    html += picksSection(picks, picks.length > 4 ? 'cat:' + PICK_CAT : '');
    const by = bestYear(newest);
    if (by) html += reelSection(`⭐ Найкраще за ${by}`, bestOf(newest.filter(v => yearOf(v) === by)), 'best:' + by, 'за оцінками глядачів');
    for (const c of [...KEY_CATS, ...moreCats().filter(c => c !== LATER_CAT && c !== PICK_CAT)]) {
      const items = newest.filter(v => inCat(v, c));
      const sn = items.filter(isWatched).length;
      html += reelSection(esc(c), items, 'cat:' + c, `${items.length} ${pEp(items.length)}${sn ? ` · <span class="prog">переглянуто ${sn} з ${items.length}</span>` : ''}`);
      if (c === 'AEW') html += whosePathsHTML();
    }
  } else if (sortMode() === 'best' || sortMode() === 'worst') {
    const worst = sortMode() === 'worst', pick = worst ? worstOf : bestOf;
    const ys = [...new Set(list.map(yearOf))].sort().reverse();
    html += ys.map(y => { const top = pick(list.filter(v => yearOf(v) === y)); return top.length ? `
      <div class="section-h">${esc(y)} <small>${worst ? 'найгірші' : 'найкращі'} ${top.length} за оцінками глядачів</small></div>
      <div class="${gridCls()}">${top.map(listCard).join('')}</div>` : ''; }).join('')
      || '<div class="section-h"><small>Для цих випусків ще немає оцінок глядачів</small></div>';
  } else {
    const groups = [];
    for (const v of list) {
      const y = yearOf(v);
      if (!groups.length || groups[groups.length - 1].y !== y) groups.push({ y, items: [] });
      groups[groups.length - 1].items.push(v);
    }
    html += groups.map(g => `
      <div class="section-h">${esc(g.y)} <small>${g.items.length} ${pEp(g.items.length)}</small></div>
      <div class="${gridCls()}">${activeYear !== ALL_YEARS ? monthsHTML(g.items) : g.items.map(listCard).join('')}</div>`).join('') + yearNavHTML();
  }
  const lb = home ? '' : lineBlocks(q);
  grid.innerHTML = lb + (lb && list.length ? `<div class="section-h lq-e">Випуски <small>${list.length}</small></div>` : '') + html;
  if (!home && list.length) grid.querySelector('.section-h')?.insertAdjacentHTML('beforeend', shareBtnHTML(videosHash(), 'Випуски: ' + ([activeCat !== 'Усі' && activeCat, activeYear !== ALL_YEARS && activeYear, activeName && nameLabel(PEOPLE[activeName].raw), q && vq.trim()].filter(Boolean).join(' · ') || 'усі'), 'tool l-sh'));
  initReels(grid); initPicks(grid); tdWatch();
  empty.style.display = list.length || lb ? 'none' : 'block';
}
grid.addEventListener('click', e => {
  const gs = e.target.closest('[data-goshows]'); if (gs) { kSec = 'shows'; kShow = gs.dataset.goshows; return; }
  const gy = e.target.closest('[data-goyear]'); if (gy) { activeYear = gy.dataset.goyear; render(); window.scrollTo(0, 0); return; }
  const sl = e.target.closest('[data-share]'); if (sl) { doShare(sl); return; }
  const la = e.target.closest('[data-lqall]'); if (la) { lqOpen = la.dataset.lqall + vq.trim().toLowerCase(); drawList(); return; }
  if (e.target.closest('[data-shuffle]')) { newPicks(true); render(); return; }
  const m = e.target.closest('[data-more]'); if (!m) return;
  const v = m.dataset.more;
  if (v === 'all') showAll = true;
  else if (v.startsWith('best:')) { showAll = true; activeYear = v.slice(5); setSort('best'); }
  else activeCat = v.slice(4);
  render(); window.scrollTo({ top: 0, behavior: 'smooth' });
});
$('filters').addEventListener('click', e => {
  const b = e.target.closest('[data-cat]'); if (!b) return;
  const from = activeCat; activeCat = b.dataset.cat; if (activeCat === 'Усі') showAll = false;
  if (window.lkSwap && window.lkSwap(grid, from, activeCat, drawList)) { renderHeader(); syncHash(); }   // «Засвітка»: старі картки гаснуть, список міняється на піку світла (js/leak.js)
  else render();
});
$('yearBox').addEventListener('click', e => {
  const b = e.target.closest('[data-year]'); if (!b) return;
  activeYear = b.dataset.year; render(); window.scrollTo({ top: 0, behavior: 'smooth' });
});
$('activeBar').addEventListener('click', e => {
  const b = e.target.closest('[data-clear]'); if (!b) return;
  if (b.dataset.clear === 'name') activeName = null;
  if (b.dataset.clear === 'host') activeHost = null;
  if (b.dataset.clear === 'all') showAll = false;
  render();
});
$('sortDd').addEventListener('click', e => { const b = e.target.closest('[data-vs]'); if (b) { setSort(b.dataset.vs); render(); window.scrollTo(0, 0); } });
$('hideBtn').addEventListener('click', () => { saved.hideWatched = !saved.hideWatched; persist(); render(); });
$('rowsBtn').addEventListener('click', () => { saved.compact = !saved.compact; persist(); render(); });
$('ppvBtn').addEventListener('click', () => { ppvOnly = !ppvOnly; render(); });
$('rateBtn').addEventListener('click', () => { saved.showRatings = !saved.showRatings; persist(); render(); if (current) openVideo(current); });
/* пошук-іконка: відкрити / закрити поле; червона крапка — якщо пошук активний */
function sDot() { const i = document.getElementById('search'); if (i) document.querySelectorAll('#searchBtn, #botNav [data-nb="search"]').forEach(b => b.classList.toggle('has-q', !!i.value && !sOver())); }
// телефон: пошук відкрито поверх сторінки випуску чи рестлера — лише підказки, список під нею не міняється; Enter — усі результати у «Випусках»
const sOver = () => PHONE.matches && detail.classList.contains('open');
const sOpen = () => { (window.requestIdleCallback || setTimeout)(() => LQ || lqBuild());   // рядки для пошуку готуються, поки людина починає писати
  if (sOver() && !$('topbar').classList.contains('searching')) search.value = '';
  $('topbar').classList.add('searching'); setTimeout(() => search.focus(), 30); };
const sClose = (clear) => { if (sOver()) search.value = tab === 'roster' ? $('rSearch').value : tab === 'ratings' ? kq : vq; else if (clear && search.value) { search.value = ''; search.dispatchEvent(new Event('input')); } $('topbar').classList.remove('searching'); sDot(); };
$('searchBtn').addEventListener('click', sOpen);
$('searchClose').addEventListener('click', e => { e.preventDefault(); sClose(true); });
search.addEventListener('keydown', e => { if (e.key === 'Escape') sClose(true); if (e.key === 'Enter') search.blur(); });
document.addEventListener('pointerdown', e => {
  if ($('topbar').classList.contains('searching') && !e.target.closest('#searchBox, #searchBtn, #botNav [data-nb="search"]')) sClose(false);
});
document.addEventListener('keydown', e => {      // «/» на ПК — швидко відкрити пошук
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); sOpen(); }
});
search.addEventListener('input', sDot);
search.addEventListener('input', () => {
  if (sOver()) return;
  if (tab === 'roster') { $('rSearch').value = search.value; renderRoster(); }
  else if (tab === 'ratings') { kq = search.value; renderRatings(); }
  else if (tab === 'home') { vq = search.value; showAll = false; location.hash = videosHash(); }
  else { vq = search.value; render(); }
});

/* ---------- Ростер ---------- */
let rCat = 'Усі', advOpen = false;
const rTitles = new Set(), rPlaces = new Set(), rStatus = new Set();
let rSort = 'titles';
const R_STATUS = [
  ['active', '🟢 Діючі', w => !!w && /\b(Raw|SmackDown|NXT|AEW|TNA|AAA|NJPW|CMLL|MLW|Stardom|WOW)\b/.test(w.brand || '') && !/Помер/.test(w.brand || '') && !w.brand.split(', ').some(isState)],
  ['free', '🆓 Вільний агент', w => !!w && /Вільний агент/.test(w.brand || '')],
  ['legend', '👑 Легенда', w => !!w && /Легенда/.test(w.brand || '')],
  ['hof', '🏛 Зала слави', w => !!w && /Зала слави/.test(w.brand || '')],
  ['super', '🌟 Суперзірка', w => !!w && /Суперзірка/.test(w.brand || '')],
  ['star', '⭐ Зірка', w => !!w && /Зірка/.test(w.brand || '')],
  ['idle', '⏸ Не виступає', w => !!w && (w.brand || '').includes(ST_IDLE)],
  ['done', "🏁 Кар'єру завершено", w => !!w && (w.brand || '').includes(ST_DONE)],
  ['dead', '🕯 Померлі', w => !!w && (/Помер/.test(w.brand || '') || !!w.died)],
];
/* «Найбільше титулів» — за замовчуванням (27.12.2026): Hardcore, 24/7 і WCW Hardcore — щонайбільше по одному разу; досягнення не рахуються */
const R_ONCE = new Set(['24/7 Championship', 'Hardcore Championship', 'WCW Hardcore Championship']);
const titleSum = (w, once) => Object.entries((w && w.titles) || {}).reduce((s, [t, n]) => s + (n > 0 ? once && R_ONCE.has(t) ? 1 : n : 0), 0);
const R_SORT = [
  ['titles', '🏆 Найбільше титулів', (w, p) => GROUP_SET.has(p.low) || STAFF_SET.has(p.low) ? null : titleSum(w, true) || null, -1],
  ['name', '🔤 За ім\'ям'],
  ['tall', '📏 Найвищі', w => w && w.height, -1],
  ['short', '📏 Найнижчі', w => w && w.height, 1],
  ['heavy', '⚖️ Найважчі', w => w && w.weight, -1],
  ['light', '⚖️ Найлегші', w => w && w.weight, 1],
  ['matches', '🤼 Найбільше матчів', (w, p) => countApps(p).matches || null, -1],   // матчі в наших випусках
];   // розширений пошук: усі умови разом (І)
// «Washington, D.C.» / «Washington, District Of Columbia» — одне місце (столиця США), а не місто + штат Вашингтон
const placesOf = w => (w && w.from ? w.from.replace(/\bWashington,\s*(?:D\.?\s?C\.?|District of Columbia)(?=,|$)/i, 'Washington D.C.').split(', ') : []);
const ROSTER_CATS = ['Усі', 'Raw', 'SmackDown', 'NXT', 'AEW', 'Легенди', 'Зала слави', 'Інші', 'Команди', 'Персонал'];
function personCats(p) {             // рестлер може бути одразу в кількох (Raw + Легенди)
  if (GROUP_SET.has(p.low)) return ['Команди'];
  if (STAFF_SET.has(p.low)) return ['Персонал'];
  const w = WRESTLERS[WKEY[p.low]];
  const b = ((w && w.brand) || '').split(', ');
  const c = [];
  for (const x of ['Raw', 'SmackDown', 'NXT', 'AEW']) if (b.includes(x)) c.push(x);
  if (b.includes('Легенда')) c.push('Легенди');   // вибір каналу (27.12.2026); «Помер» сам по собі сюди не веде
  if (b.includes('Зала слави')) c.push('Зала слави');
  if (!c.length) c.push('Інші');                 // TNA, AAA, CMLL, вільні агенти, без бренду
  return c;
}
function initials(name) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
}
/* Кольори фону під фото за брендом. Кілька брендів — фон ділиться по діагоналі. */
/* Фони під фото рестлерів: колір бренду + «фірмовий» малюнок, намальований CSS (0 КБ, без картинок). */
const BRAND_STYLE = {
  'Raw':        { c: ['#e23b3b', '#5a0f1a'], tex: 'repeating-linear-gradient(115deg, rgba(0,0,0,.22) 0 3px, transparent 3px 17px), radial-gradient(circle at 25% 15%, rgba(255,255,255,.28), transparent 55%)' },
  'SmackDown':  { c: ['#2f6be2', '#0d1f5c'], tex: 'repeating-conic-gradient(from 0deg at 50% -15%, rgba(255,255,255,.11) 0 3deg, transparent 3deg 11deg), radial-gradient(circle at 50% 0%, rgba(140,190,255,.35), transparent 60%)' },
  'NXT':        { c: ['#d9b52b', '#2b2405'], tex: 'repeating-linear-gradient(45deg, rgba(0,0,0,.32) 0 9px, transparent 9px 18px), radial-gradient(circle at 70% 10%, rgba(255,255,255,.25), transparent 55%)' },
  'AEW':        { c: ['#3a3a3a', '#050505'], tex: 'repeating-linear-gradient(135deg, rgba(212,175,55,.38) 0 1px, transparent 1px 13px), radial-gradient(circle at 50% 0%, rgba(212,175,55,.3), transparent 60%)' },
  'Легенда':    { c: ['#f0b545', '#6e3f07'], tex: 'linear-gradient(112deg, transparent 22%, rgba(255,244,205,.6) 38%, rgba(255,244,205,.08) 47%, transparent 60%, rgba(255,232,170,.28) 78%, transparent 92%), repeating-linear-gradient(112deg, rgba(90,45,0,.1) 0 1px, transparent 1px 5px)' },   // метал; «Легенда» і «Зірка» — суцільні, без поділу фону
  'Суперзірка': { c: ['#e0163f', '#3a0612'], tex: 'linear-gradient(112deg, transparent 22%, rgba(255,190,205,.5) 38%, rgba(255,190,205,.08) 47%, transparent 60%, rgba(255,150,175,.28) 78%, transparent 92%), repeating-linear-gradient(112deg, rgba(50,0,12,.14) 0 1px, transparent 1px 5px)' },   // червоний — під фон власника (02.01.2027), до того платина з блакитним
  'Зірка':      { c: ['#35c3da', '#07404c'], tex: 'linear-gradient(112deg, transparent 22%, rgba(255,255,255,.62) 38%, rgba(255,255,255,.08) 47%, transparent 60%, rgba(255,255,255,.3) 78%, transparent 92%), repeating-linear-gradient(112deg, rgba(20,28,40,.12) 0 1px, transparent 1px 5px)' },
  'Зала слави': { c: ['#8a3be2', '#2c0f5a'], tex: 'radial-gradient(rgba(255,255,255,.22) 1px, transparent 1.6px) 0 0 / 12px 12px, radial-gradient(circle at 50% 0%, rgba(255,255,255,.3), transparent 60%)' },
};
const BRAND_COLORS = Object.fromEntries(Object.entries(BRAND_STYLE).map(([k, v]) => [k, v.c]));
const OTHER_COLORS = ['#24614a', '#0b1d17'];   // без категорії й інші компанії — зелені (прохання власника, 02.01.2027: сірого фону не лишати)
const OTHER_TEX = 'repeating-linear-gradient(0deg, rgba(255,255,255,.045) 0 1px, transparent 1px 9px), radial-gradient(circle at 50% 0%, rgba(255,255,255,.18), transparent 60%)';
const SHADE = 'linear-gradient(to top, rgba(0,0,0,.35), transparent 45%)';
/* Ступінь: «Легенда» — золотий профіль, «Суперзірка» — червоний, «Зірка» — блакитний (02.01.2027, під фони власника); клас для сторінок */
const TIER_OF = { 'Легенда': 'legend', 'Суперзірка': 'super', 'Зірка': 'star' }, tierTag = b => Object.keys(TIER_OF).find(t => b.includes(t));
const tierName = p => { const b = ((WRESTLERS[WKEY[p.low]] || {}).brand || '').split(', '); return TIER_OF[tierTag(b)] || ''; };
const tierCls = p => tierName(p) ? ' rk-' + tierName(p) : '';
/* Який статус дає фон (рішення власника, 02.01.2027). Список (картки, аватарки): чинний бренд (Raw, SmackDown, NXT, AEW) — завжди його фон, ступінь видно лише рамкою й кольором імені.
   Відкритий профіль (page): Легенда → Зала слави (вищим за неї може бути лише фон легенди) → Суперзірка, Зірка → бренд */
const ROSTERS = ['Raw', 'SmackDown', 'NXT', 'AEW'], HOF_TAG = 'Зала слави';
function lookTag(bs, page) {
  const own = bs.filter(b => b && !isState(b) && b !== 'Помер' && b !== 'Вільний агент');
  return !page && ROSTERS.find(b => own.includes(b)) || ['Легенда', HOF_TAG].find(b => own.includes(b)) || tierTag(own) || own[0] || '';
}
/* Сторінка рестлера із Зали слави, хто не легенда, — у кольорах Зали слави: без рамки й імені кольору ступеня (позначка лишається) */
const pageCls = p => lookTag(((WRESTLERS[WKEY[p.low]] || {}).brand || '').split(', '), true) === HOF_TAG ? '' : tierCls(p);
function brandBg(p, page) {
  const w = WRESTLERS[WKEY[p.low]];
  const bs = ((w && w.brand) || '').split(', '), tag = lookTag(bs, page), two = ROSTERS.filter(b => bs.includes(b)), st = (!page && two.length > 1 ? two : [tag]).map(b => BRAND_STYLE[b]).filter(Boolean);
  if (!st.length) return `${SHADE}, ${OTHER_TEX}, linear-gradient(160deg,${OTHER_COLORS[0]},${OTHER_COLORS[1]})`;
  if (st.length === 1) return `${SHADE}, ${st[0].tex}, linear-gradient(160deg,${st[0].c[0]},${st[0].c[1]})`;
  const [a, b] = st;   // два бренди — діагональний спліт кольорів, спільна легка текстура
  return `${SHADE}, repeating-linear-gradient(135deg, rgba(255,255,255,.06) 0 2px, transparent 2px 14px), linear-gradient(135deg,${a.c[0]} 0%,${a.c[1]} 50%,${b.c[1]} 50%,${b.c[0]} 100%)`;
}
/* Картинки-фони під фото (від власника, 29.12.2026): posters/brands/bg-*.webp, 720×960; super, star, retro, green (02.01.2027) — 1440×1920, для карток і списків — копії 720×960 у posters/brands/s. Котрий — lookTag вище; без бренду й ступеня — retro або green (oldSchool нижче).
   AEW, інші компанії та ініціали (без фото) — намальований фон brandBg. Кут 175° — щоб не чіплялись правила [style*="(160deg…"] у css */
const BG_IMG = { 'Легенда': 'legend', 'Суперзірка': 'super', 'Зірка': 'star', 'Raw': 'raw', 'SmackDown': 'smackdown', 'NXT': 'nxt', 'Зала слави': 'hof' };
/* Без категорії (ні бренду WWE чи AEW, ні ступеня, ні «Зали слави»; TNA, AAA, NJPW тощо — теж; рішення власника, 02.01.2027): хто виступав до 1995 року — retro, решта — green.
   Саме видно за дебютом у WWE до 1995 або народженням до 1960; решта — за роком дебюту (Вікіпедія), списком */
const OLD_SCHOOL = new Set(`8Ball BerthaFaye JimCornette JesusCastillo PirataMorgan Skull Sniper TracySmothers VelvetMcIntyre AhmedJohnson JerryLynn SteveBlackman BrianKnobbs JerrySags RockinRobin ElPantera HenryOGodwinn LeilaniKai Samu 2ColdScorpio MikeAwesome TheSinisterMinister BillDeMott Chainz KensukeSasaki MensTeioh MiguelPerez TomBrandi ChrisBenoit GaryWolfe JTSmith Mo Funaki Mideon SimonDiamond JimmyCicero Kurrgan PimpinelaEscarlata Thrasher Mosh Headbangers AxlRotten Psicosis TigerAliSingh BallsMahoney BrianChristopher ChrisCandido Nunzio SimonDean BlueMeanie JoseEstrada JustinCredible MasatoTanaka MikeyWhipwreck SteveCorino SuperCrazy TakaMichinoku JuventudGuerrera MaxMini MascaritaSagrada BigGuido EssaRios ChrisKanyon AbismoNegro Atlantis AjaKong Luther`.toLowerCase().split(' ')), NOT_OLD = new Set(['lindamcmahon', 'stevemcmichael', 'yamaguchisan']);
const oldSchool = (p, w) => !NOT_OLD.has(p.low) && (OLD_SCHOOL.has(p.low) || !!w && (!!w.debut && w.debut < '1995' || !!w.born && w.born < '1960'));
function photoBg(p, page) {
  const w = WRESTLERS[WKEY[p.low]] || TEAM_INFO[p.low] || {};
  const bs = (w.brand || '').split(', ').filter(b => b && !isState(b) && b !== 'Помер' && b !== 'Вільний агент');
  const b = lookTag(bs, page), img = BRAND_STYLE[b] ? BG_IMG[b] : oldSchool(p, w) ? 'retro' : 'green'; if (!img) return brandBg(p, page);
  const c = (BRAND_STYLE[b] || { c: OTHER_COLORS }).c;
  return `${SHADE}, url(posters/brands/bg-${img}.webp) var(--bp, 50% 0 / cover) no-repeat, linear-gradient(175deg,${c[0]},${c[1]})`;
}
/* Без категорії: 'retro' чи 'green' — за ним leak.js фарбує і сторінку профілю */
const plainLook = p => (/bg-(retro|green)\./.exec(photoBg(p, true)) || [])[1] || '';
/* Українські слова для титулів (пошук, фільтри, сторінка титулу) — тут, бо потрібні вже під час відкриття за прямим посиланням */
const SG_TITLE_UA = [[/championship/i, 'чемпіонство титул пояс'], [/\bUFC\b/, 'юфс юфсі'], [/intercontinental/i, 'інтерконтинентальний'], [/united states/i, 'сша юес сполучених штатів америки'], [/tag team/i, 'командний командні'],
  [/women/i, 'жіночий женский'], [/divas/i, 'діва дівас дів'], [/royal rumble/i, 'королівська битва'], [/money in the bank/i, 'гроші банк кейс'], [/elimination chamber/i, 'камера знищення клітка ліквідація'], [/king of the ring/i, 'король рингу'], [/triple crown/i, 'потрійна корона'], [/grand slam/i, 'гранд слем великий шолом'], [/world/i, 'світу світовий мировой'], [/heavyweight/i, 'важка вага'], [/north american/i, 'північноамериканський'], [/universal/i, 'універсальний'], [/european/i, 'європейський'], [/hardcore/i, 'хардкорний'], [/international/i, 'міжнародний'], [/million dollar/i, 'мільйон доларів'], [/\bNXT\b/, 'нхт нікст некст'], [/\bAEW\b/, 'аев'], [/cruiserweight/i, 'крузервейт'], [/speed/i, 'спід швидкість']];
const EXTRA_LOW = {}; for (const k in EXTRA_PHOTOS) EXTRA_LOW[k.toLowerCase()] = EXTRA_PHOTOS[k];
/* Кілька фото рестлера (PHOTO_YEARS): роки — середина року, головне без року — сьогодні або день смерті (рік головного — PHOTO_MAIN_YEAR) */
const CUT_RE = /\.png(\?|$)|^posters\/wrestlers\/.+\.webp/i;   // фото без фону
for (const k in PHOTO_YEARS) { const w = WRESTLERS[k]; if (w && !w.photo) w.photo = yearPhoto(k, PROFILE_PHOTO[k] ?? PHOTO_YEARS[k].reduce((a, b) => parseInt(b) > parseInt(a) ? b : a)); }
for (const k in BUILTIN_W) { const w = WRESTLERS[k], o = BUILTIN_W[k].photo || ''; if (w && !w.photo && o.startsWith('posters/wrestlers/')) w.photo = o; }   // фото стерли в адмінці, а за роками нема — лишається наше з каталогу
for (const k in WRESTLERS) { const n = PHOTO_SWAP[WRESTLERS[k].photo]; if (n) WRESTLERS[k].photo = n; }
function yearPhoto(k, y) { return `posters/wrestlers/${k}-${y}.webp`; }
function photosOf(k) {
  const w = WRESTLERS[k]; if (!w) return [];
  const L = (PHOTO_YEARS[k] || []).map(v => { const y = parseInt(v); return { src: yearPhoto(k, v), y, d: (PHOTO_DAY[k] || {})[v] || (y ? `${y}-07-01` : '') }; });   // '2025b' — друге фото за рік; 0 — рік невідомий
  if (w.photo && !L.some(x => x.src === w.photo)) {
    const y = PHOTO_MAIN_YEAR[k] || 0;   // рік відомий — стає серед інших за порядком
    L.push({ src: w.photo, y, d: y ? `${y}-07-01` : w.died || new Date().toISOString().slice(0, 10) }); if (y) L.sort((a, b) => a.y - b.y); }
  return L;
}
/* Фото, найближче до дати (коли виграно титул); однаково близькі — раніше */
function photoAt(k, d) {
  const own = (DATE_PHOTO[k] || {})[String(d).slice(0, 10)]; if (own) return yearPhoto(k, own);
  const L = photosOf(k); if (L.length < 2 || !d) return (WRESTLERS[k] || {}).photo || '';
  const far = x => x.d ? Math.abs(new Date(x.d) - new Date(d)) : Infinity;
  return L.reduce((a, b) => far(b) < far(a) ? b : a).src;
}
/* Фото, яким відкривається профіль: своє з архіву, навіть коли в списку стоїть фото з wwe.com чи AEW (PROFILE_PHOTO) */
const profilePhoto = k => { const m = (WRESTLERS[k] || {}).photo || '', y = PROFILE_PHOTO[k]; return y == null || /^posters\/wrestlers\//.test(m) ? m : yearPhoto(k, y); };
/* Маленька копія свого фото — для карток і списків (tools/photo_small.py); велике — лише в профілі */
const thumb = src => src.replace(/^posters\/wrestlers\/(?!s\/)/, 'posters/wrestlers/s/');
const photoYearsHTML = k => { const L = photosOf(k); if (L.length < 2) return '';
  const cur = profilePhoto(k);
  return `<b class="wp-year" aria-hidden="true">${(L.find(x => x.src === cur) || {}).y || ''}</b><div class="wp-yrs" role="group" aria-label="Фото за роками">${L.map(x => `<button type="button" data-wphoto="${esc(x.src)}" aria-pressed="${x.src === cur}">${x.y || (x.src === WRESTLERS[k].photo ? 'Головне' : 'Без року')}</button>`).join('')}</div>
    <div class="wp-nav">${[[-1, 'Попереднє фото', 'M15 5l-7 7 7 7'], [1, 'Наступне фото', 'M9 5l7 7-7 7']].map(([d, t, path]) => `<button type="button" data-wstep="${d}" aria-label="${t}"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg></button>`).join('')}</div>`; };
/* Рік фото (02.01.2027): маленький, у верхньому кутку, поверх усього й весь час, поки видно фото (.wp-year). Раніше великі цифри спливали позаду рестлера, і він їх закривав. Рік невідомий — порожньо */
const photoYear = b => /^\d{4}$/.test(b.textContent) ? b.textContent : '';
function yearShow(wp, wait = 0) {
  const el = wp.querySelector('.wp-year'), now = () => photoYear(wp.querySelector('[data-wphoto][aria-pressed="true"]')); if (!el || el.textContent === now()) return;
  clearTimeout(el._t); el._t = setTimeout(() => { el.classList.add('off'); el._t = setTimeout(() => { el.textContent = now(); el.classList.remove('off'); }, 220); }, wait);
}
/* Гортання фото (26.12.2026): стрілки по краях, на телефоні ще й свайп; по колу. Стан — кнопки з роками (.wp-yrs), самі вони не показуються */
function stepPhoto(wp, d) {
  const L = [...wp.querySelectorAll('[data-wphoto]')]; if (L.length < 2) return;
  const i = L.findIndex(x => x.getAttribute('aria-pressed') === 'true'); L[(i + d + L.length) % L.length].click();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-wstep]'); if (b) stepPhoto(b.closest('.wp'), +b.dataset.wstep); });
{
  let wp = null, x0 = 0, y0 = 0;
  detail.addEventListener('touchstart', e => {
    const w = e.target.closest('.wp'), t = e.touches[0]; wp = null;
    if (!w || e.touches.length !== 1 || !w.querySelector('.wp-nav') || t.clientY > w.querySelector('.wp-photo').getBoundingClientRect().bottom) return;
    wp = w; x0 = t.clientX; y0 = t.clientY;
    if (!w._pre) { w._pre = 1; w.querySelectorAll('[data-wphoto]').forEach(b => { const im = new Image(); im.referrerPolicy = 'no-referrer'; im.src = b.dataset.wphoto; }); }   // решта фото — наперед, щоб мінялись без паузи
  }, { passive: true });
  detail.addEventListener('touchend', e => {
    if (!wp) return; const t = e.changedTouches[0], x = t.clientX - x0, y = t.clientY - y0, w = wp; wp = null;
    if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.4) stepPhoto(w, x < 0 ? 1 : -1);
  }, { passive: true });
  detail.addEventListener('touchcancel', () => { wp = null; }, { passive: true });
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-wphoto]'); if (!b || b.getAttribute('aria-pressed') === 'true') return;
  const box = b.closest('.wp').querySelector('.wp-photo'), auto = wAuto;
  b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
  const ready = box._next && box._next.src === b.dataset.wphoto ? box._next : slidePrep(box, b);   // кадр слайд-шоу вже намальовано, кадр після свайпу — ще ні
  ready.done.then(() => { if (b.getAttribute('aria-pressed') === 'true' && box._next === ready) { slideGo(box, auto); yearShow(b.closest('.wp'), auto && papOn() ? PAP_AT - 220 : 0); } });   // встигли натиснути інший рік — цей кадр уже не потрібен
});
/* Телефон: сцена фото — два canvas, що стоять від першої зміни фото й до закриття профілю (31.12.2026).
   Раніше кожне фото було окремим великим шаром (фон, світіння, віддзеркалення), шари додавались і видалялись, і Telegram на Android викидав їх із пам'яті: зникав фон, проскакував зайвий кадр.
   Тепер обидва полотна непрозорі й містять готову картинку цілком — фон, світіння, рестлер. Рухається одне-єдине: opacity верхнього (.wp-cv.up); це робить відеопроцесор, без js щокадру.
   Домовленість, на якій усе тримається: малюємо лише туди, де зараз не видно, — у верхнє, коли воно прозоре, у нижнє, коли його закрито верхнім. Тож запізнілий кадр нічого не покаже.
   Розміри й місце фото беруться з css (stageSpot), макет міняти тільки там. Щось пішло не так (фото не відкрилось, екран повернули, пам'ять canvas забрали) — stagePlain повертає звичайне фото */
const STAGE_MS = 1500, STAGE_FAST = 340, stageOn = box => PHONE.matches && !box.closest('.pt');
const canvasOf = (w, h) => { const c = document.createElement('canvas'), x = (c.width = Math.max(1, Math.round(w)), c.height = Math.max(1, Math.round(h)), c.getContext('2d')); x.imageSmoothingQuality = 'high'; return [c, x]; };
const stageImg = async src => { const i = new Image(); i.referrerPolicy = 'no-referrer'; i.src = src; await i.decode(); return i; };
const frames = n => new Promise(r => { const f = () => n-- > 0 ? requestAnimationFrame(f) : r(); f(); }), pause = ms => new Promise(r => setTimeout(r, ms));
const photoHTML = (box, src) => { const p = PEOPLE[box.dataset.low]; return avatarHTML(p, nameLabel(p.raw), src, true); };
function stageStop(box) { const s = box._st; if (s) { s.ro.disconnect(); box._st = null; } }
function stagePlain(box, src) { stageStop(box); box._next = null; box.classList.add('calm'); box.innerHTML = photoHTML(box, src).replaceAll(' loading="lazy"', ' decoding="sync"'); }
/* Де css ставить це фото: невидима копія розмітки, лише щоб зняти розміри, — на екран не потрапляє */
function stageSpot(host, html, im) {
  const t = document.createElement('div'); t.innerHTML = html; const el = t.firstElementChild; el.style.cssText += ';position:absolute;inset:0;visibility:hidden';
  const m = [...el.querySelectorAll('img')].pop(); el.querySelectorAll('img').forEach(x => { x.removeAttribute('onerror'); x.style.animation = 'none'; }); host.parentNode.append(el);
  const a = el.getBoundingClientRect(), r = m.getBoundingClientRect(), c = getComputedStyle(el), d = devicePixelRatio || 1, px = n => Math.round(n * d) / d;
  const x = px(r.left - a.left), y = px(r.top - a.top), h = m.matches('.own') ? r.width * im.naturalHeight / im.naturalWidth : r.height;   // браузер ставить фото по цілих пікселях — так само й тут, щоб підміна була непомітна
  const v = { x, y, w: px(r.left - a.left + r.width) - x, h: px(r.top - a.top + h) - y, fit: m.matches('.fit'), glow: (/ g-(\w+)/.exec(el.className) || [])[1] || '', gw: parseFloat(c.getPropertyValue('--gw')) || 0, gc: c.getPropertyValue('--gc').trim(),
    bg: (/url\(([^)]+)\)/.exec(el.getAttribute('style')) || [])[1], bs: c.backgroundSize.split(', ')[1] || '', bp: c.backgroundPosition.split(', ')[1] || '', css: ['image', 'size', 'position', 'repeat', 'color'].map(n => `background-${n}:${c.getPropertyValue('background-' + n)}`).join(';') };
  el.remove(); return v;
}
/* Фон картинкою: файл posters/brands — як його ставить css; намальований градієнтами (AEW, інші компанії) — тим самим css через svg */
async function stageBack(s, v) {
  const { W, H, k } = s, [c, x] = canvasOf(W * k, H * k); x.scale(k, k);
  if (!v.bg) { x.drawImage(await stageImg('data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="height:${H}px;${esc(v.css)}"></div></foreignObject></svg>`)), 0, 0, W, H); return c; }
  const im = await stageImg(v.bg), num = (t, all) => /%/.test(t) ? parseFloat(t) / 100 * all : (parseFloat(t) || 0), iw = im.naturalWidth, ih = im.naturalHeight;
  const h = v.bs === 'cover' ? ih * Math.max(W / iw, H / ih) : num(v.bs.split(' ')[1], H), w = h * iw / ih, [px, py] = v.bp.split(' '); x.drawImage(im, num(px, W - w), num(py, H - h), w, h);
  const g = x.createLinearGradient(0, H, 0, H * .55); g.addColorStop(0, 'rgba(0,0,0,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);   // SHADE
  return c;
}
/* Внутрішня тінь на рестлері (зелений фон) — те саме, що svg-фільтр #gIn. Тіло за краєм екрана теж рахується (поле M), тож біля країв тіні нема */
function greenIn(cut, body, W, H, k) {
  const M = 64, q = k / 2, w = W + 2 * M, h = H + 2 * M, [a, x] = canvasOf(w * q, h * q), c = cut.getContext('2d'); x.scale(q, q); x.translate(M, M); body(x, M);
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-atop';
  for (const [blur, y, color, power] of GREEN_IN) {
    const [b, z] = canvasOf(a.width, a.height), far = a.width * 2; z.fillStyle = color; z.fillRect(0, 0, b.width, b.height); z.globalCompositeOperation = 'destination-out';
    z.shadowColor = '#000'; z.shadowBlur = blur * q * 2; z.shadowOffsetX = far; z.shadowOffsetY = y * q; z.drawImage(a, -far, 0);
    c.globalAlpha = power; c.drawImage(b, -M * k, -M * k, w * k, h * k);
  }
  c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
}
/* Готовий кадр: back — фон зі світінням, cut — рестлер. Рахується, поки на екрані нічого не рухається */
async function stageFrame(s, src) {
  const im = await stageImg(src), v = stageSpot(s.host, photoHTML(s.box, src), im), { W, H, k } = s, [cut, x] = canvasOf(W * k, H * k);
  const nw = im.naturalWidth, nh = im.naturalHeight, z = Math.max(v.w / nw, v.h / nh), sw = v.w / z, sh = v.h / z, put = x => x.drawImage(im, (nw - sw) / 2, 0, sw, sh, v.x, v.y, v.w, v.h);   // object-fit: cover, top center
  const body = (x, m = 0) => { put(x); if (v.fit && v.y + v.h < H) { x.translate(0, 2 * (v.y + v.h) - 1); x.scale(1, -1); x.beginPath(); x.rect(-m, v.y, W + 2 * m, v.h - 1); x.clip(); put(x); } };
  x.scale(k, k); body(x);   // як -webkit-box-reflect: тіло продовжується до низу кадру
  const bg = s.bg = s.bg || await stageBack(s, v); if (!v.glow) return { src, cut, back: bg };
  await frames(1); if (v.glow === 'green') { greenIn(cut, body, W, H, k); return { src, cut, back: bg }; }
  const q = k / 4, [lit, l] = canvasOf(W * q, H * q), far = lit.width * 2;   // саме лише розмиття, тому вчетверо менша картинка: швидко, а на око те саме
  if (!SOFT[v.glow]) l.fillRect(0, 0, lit.width, lit.height);
  l.shadowBlur = v.gw * q * 2; l.shadowOffsetX = far; l.shadowColor = v.gc; l.drawImage(cut, -far, 0, lit.width, lit.height); l.shadowColor = 'transparent';   // drop-shadow міряє розмиття в сигмах, canvas — удвічі більшим числом
  if (!SOFT[v.glow]) { const f = l.createLinearGradient(0, lit.height, 0, lit.height * .7); f.addColorStop(0, '#000'); f.addColorStop(.45, '#000'); f.addColorStop(1, 'rgba(0,0,0,0)'); l.fillStyle = f; l.fillRect(0, 0, lit.width, lit.height); }
  const [back, y] = canvasOf(W * k, H * k); y.drawImage(bg, 0, 0); y.globalCompositeOperation = { hof: 'color-dodge', legend: 'lighter' }[v.glow] || 'source-over'; y.drawImage(lit, 0, 0, back.width, back.height);
  return { src, cut, back };
}
/* Кадр на полотно: фон, рестлер */
function stagePut(cv, f) { const x = cv.getContext('2d'); x.drawImage(f.back, 0, 0); x.drawImage(f.cut, 0, 0); }
async function stageMake(box, src) {
  const host = box.querySelector('.photo-bg'), r = host.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 2), s = { box, host, k, W: r.width, H: r.height };   // фото — 900×1200, щільніше за 2 немає сенсу
  const f = await stageFrame(s, src); if (!box.isConnected || !host.isConnected) throw 0;
  [s.lo, s.up] = [0, 1].map(i => { const c = document.createElement('canvas'); c.width = Math.round(s.W * k); c.height = Math.round(s.H * k); c.getContext('2d', { alpha: false }); c.className = i ? 'wp-cv up' : 'wp-cv'; c.setAttribute('aria-hidden', 'true'); stagePut(c, f); return c; });
  s.fl = canvasOf(s.W, s.H)[0]; s.fl.className = 'wp-fl'; s.burst = document.createElement('i'); s.burst.className = 'wp-fl wp-burst'; s.cut = f.cut;
  s.src = src; host.append(s.lo, s.up, s.fl, s.burst); await frames(3); host.classList.add('cv');   // полотно з тим самим фото вже на екрані — лише тепер ховаємо звичайне
  const plain = () => { if (box._st === s) stagePlain(box, s.src); };
  s.ro = new ResizeObserver(() => { const q = host.getBoundingClientRect(); if (!stageOn(box) || Math.abs(q.width - s.W) > 2 || Math.abs(q.height - s.H) > 2) plain(); }); s.ro.observe(host);
  for (const c of [s.lo, s.up]) c.addEventListener('contextlost', plain);
  return box._st = s;
}
/* «Папараці» (02.01.2027, вибір власника): коли фото міняються самі, позаду рестлера тричі клацають спалахи, четвертий засвічує весь кадр — під ним фото й підміняється.
   Стрілки й свайп — швидкі, без спалахів. З вимкненими ефектами — м'який перехід, як раніше. Частіше за 3 спалахи на секунду не робити: небезпечно для людей з епілепсією */
const PAP = [[.12, .2], [.88, .13], [.1, .36]], PAP_GAP = 380, PAP_AT = 1210, PAP_OUT = 750, papOn = () => document.documentElement.dataset.look === 'leak' && !CALM.matches;
const PAP_GLOW = [[0, 1], [.16, 1], [.3, .92], [.55, .5], [1, 0]];   // світло спалаху: від центру до краю
const papPop = (el, peak, delay) => el.animate([{ opacity: .001 }, { opacity: peak, offset: .16 }, { opacity: .001 }], { duration: 330, delay, easing: 'ease-out' });
/* Засвітка всього кадру: слабко разом із кожним спалахом, наприкінці — повністю */
function papBurst(el) { return [...PAP.map((_, i) => papPop(el, .13, i * PAP_GAP)), el.animate([{ opacity: .001 }, { opacity: 1, offset: .1 }, { opacity: .55, offset: .28 }, { opacity: .001 }], { duration: 80 + PAP_OUT, delay: PAP_AT - 80, easing: 'ease-out' })]; }
/* Телефон: спалахи — одне прозоре полотно (.wp-fl), з якого вирізано рестлера; стоїть завжди, перемальовується, лише поки його не видно */
function papDraw(s, cut, [px, py]) {
  const x = s.fl.getContext('2d'), w = s.fl.width, h = s.fl.height, r = w * .62; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, w, h);
  const g = x.createRadialGradient(px * w, py * h, 0, px * w, py * h, r); PAP_GLOW.forEach(([t, a]) => g.addColorStop(t, `rgba(236,244,255,${a})`)); x.fillStyle = g; x.fillRect(0, 0, w, h);
  x.globalCompositeOperation = 'destination-out'; x.drawImage(cut, 0, 0, w, h);
}
function papStage(s) {   // минає, коли кадр повністю засвічено; гортнули посеред спалахів (hurry) — одразу
  return s.fade = new Promise(r => {
    let end = 0; const A = papBurst(s.burst), T = PAP.map((p, i) => setTimeout(() => { papDraw(s, s.cut, p); A.push(papPop(s.fl, 1, 0)); }, i * PAP_GAP));
    const fin = () => { if (end) return; end = 1; s.fade = s.hurry = null; r(); }, t = setTimeout(fin, PAP_AT);
    s.hurry = () => { clearTimeout(t); T.forEach(clearTimeout); A.forEach(a => a.cancel()); fin(); };
  });
}
/* ПК: спалахи — в кадрі, що йде, між фоном і рестлером; на сенсорному екрані — поверх, бо в шарі фото там нічого міняти не можна (див. slidePrep) */
function papPC(box, old, fl) {
  const host = old && old.matches('.photo-bg') ? old : null, last = host && MOUSE.matches ? [...host.children].filter(x => x.matches('img')).pop() : null; papBurst(fl);
  PAP.forEach(([x, y], i) => { const e = document.createElement('i'); e.className = 'wp-bulb'; e.style.left = x * 100 + '%'; e.style.top = y * 100 + '%'; last ? host.insertBefore(e, last) : box.insertBefore(e, fl); papPop(e, 1, i * PAP_GAP).onfinish = () => e.remove(); });
}
const stageFade = (s, on, ms) => { const go = ms => { s.up.style.transition = ms ? `opacity ${ms}ms cubic-bezier(.4,0,.6,1)` : 'none'; s.up.style.opacity = on ? 1 : .001; }; go(ms); if (!ms) return Promise.resolve();
  return s.fade = new Promise(r => { const end = () => { s.fade = s.hurry = null; r(); }, t = setTimeout(end, ms + 50); s.hurry = () => { s.hurry = null; clearTimeout(t); s.up.style.opacity = getComputedStyle(s.up).opacity; s.up.offsetWidth; go(160); setTimeout(end, 210); }; }); };   // hurry — гортнули посеред переходу: він швидко доходить кінця
async function stageRun(s, f, auto) {
  const calm = CALM.matches, ms = calm ? 0 : auto ? STAGE_MS : STAGE_FAST, live = () => s.box._st === s && s.box.isConnected; if (!live()) return;
  stagePut(s.up, f); await frames(2); s.src = f.src; s.up.dataset.src = f.src;
  if (auto && papOn()) { await papStage(s); if (!live()) return; await stageFade(s, true, 0); await frames(2); } else await stageFade(s, true, ms);
  if (!live()) return; s.cut = f.cut;
  stagePut(s.lo, f); await frames(3); stageFade(s, false, 0); await frames(2);   // під верхнім — те саме фото; верхнє звільняється для наступного
}
const stageReady = box => box._st ? Promise.resolve() : box._mk = box._mk || stageMake(box, [...box.querySelectorAll('.photo-bg img')].pop().getAttribute('src')).finally(() => { box._mk = null; });
/* Одразу після появи профілю: сцена готова до першого свайпу */
function stageWarm(wp) { const box = wp && wp.querySelector('.wp-photo'); if (box && wp.querySelector('.wp-nav') && stageOn(box)) setTimeout(() => { if (box.isConnected && stageOn(box) && box.querySelector('.photo-bg img')) stageReady(box).catch(() => {}); }, 1700); }
function stagePrep(box, b) {
  const src = b.dataset.wphoto, n = { src, els: [] };
  n.done = (async () => {
    await stageReady(box); const s = box._st; if (s.hurry) s.hurry(); while (s.fade) await s.fade;   // поки щось рухається, нічого не рахуємо
    if (box._next === n) n.f = await stageFrame(s, src);
  })().catch(() => {});   // без n.f — stageGo покаже фото звичайним способом
  return box._next = n;
}
function stageGo(box, auto) {
  const n = box._next, s = box._st; box._next = null; if (!n.f || !s) return stagePlain(box, n.src);
  s.want = n; s.run = (s.run || Promise.resolve()).then(() => s.want === n && box._st === s ? stageRun(s, n.f, auto) : 0).catch(() => { if (box._st === s) stagePlain(box, n.src); });   // гортають швидко — переходи йдуть один за одним, проміжні пропускаються
}
/* ПК: кадр фото — окремий шар поверх попереднього. Спершу стоїть майже прозорим (.001, а не 0 — інакше браузер його не малює), поки фон, світіння й фото розкодуються і намалюються, і лише тоді проступає.
   Шар лишається шаром і після переходу (will-change), нічого не перемальовується: інакше в Telegram на Android фон зникав і фото домальовувалось квадратами (відео власника, 29.12.2026) */
function slidePrep(box, b) {
  if (stageOn(box)) return stagePrep(box, b); stageStop(box);
  if (box._next) box._next.els.forEach(x => x.remove());
  const p = PEOPLE[box.dataset.low], src = b.dataset.wphoto, t = document.createElement('div');
  t.innerHTML = avatarHTML(p, nameLabel(p.raw), src, true).replaceAll(' loading="lazy"', ' decoding="sync"') + '<i class="wp-flash" aria-hidden="true"></i>';
  const [nw, fl] = t.children, bg = /url\(["']?([^"')]+)/.exec(nw.style.backgroundImage || ''), imgs = [...nw.querySelectorAll('img')];
  if (bg) { const i = new Image(); i.src = bg[1]; imgs.push(i); }
  nw.classList.add('wp-dis');
  box.append(nw, fl);
  return box._next = { src, els: [nw, fl], done: Promise.race([Promise.all(imgs.map(i => i.decode().catch(() => {}))), new Promise(r => setTimeout(r, 4000))]).then(() => frames(4)) };
}
function slideGo(box, auto) {
  if (!box._next.els.length) return stageGo(box, auto);
  let [nw, fl] = box._next.els; if (!nw.isConnected) { nw = fl.previousElementSibling; nw.classList.add('wp-dis'); }   // фото не відкрилось — на його місці вже ініціали (onerror)
  const old = [...box.children].filter(x => x !== nw && x !== fl); box._next = null;
  if (auto && papOn()) {   // «Папараці»: нове фото стає на місце під засвіткою
    nw.classList.add('cutin'); papPC(box, old[old.length - 1], fl); setTimeout(() => nw.classList.add('on'), PAP_AT); setTimeout(() => { old.forEach(x => x.remove()); fl.remove(); }, PAP_AT + PAP_OUT + 150); return; }
  nw.classList.toggle('fast', !auto); nw.classList.add('on'); if (auto) fl.classList.add('on'); else fl.remove();
  setTimeout(() => { old.forEach(x => x.remove()); fl.remove(); }, auto ? 2900 : 700);
}
/* Слайд-шоу в профілі, телефон і ПК (прохання власника, 28–29.12.2026): фото міняються самі — нове м'яко проступає поверх старого, упоперек проходить світло.
   Стоїть, поки палець на фото, фото не видно чи сторінку згорнуто; свайп і стрілки — як були, відлік після них починається знову. «Зменшити рух» у телефоні — без слайд-шоу */
const SHOW_MS = 5000, SHOW_PREP = 1500; let wAuto = false, showT = 0, showHold = false;
function photoShow(wp, wait = SHOW_MS) {
  clearTimeout(showT); const L = wp ? [...wp.querySelectorAll('[data-wphoto]')] : []; if (L.length < 2 || CALM.matches) return;
  showT = setTimeout(async () => {
    if (!wp.isConnected) return;
    const box = wp.querySelector('.wp-photo'), q = box.getBoundingClientRect();
    if (document.hidden || showHold || !q.height || q.bottom < q.height * .35 || !wp.contains(document.elementFromPoint(q.left + q.width / 2, Math.max(q.top, 0) + 70))) return photoShow(wp, 900);
    const i = L.findIndex(x => x.getAttribute('aria-pressed') === 'true'), b = L[(i + 1) % L.length], on = () => wp.isConnected && L[i].getAttribute('aria-pressed') === 'true', im = new Image(); im.referrerPolicy = 'no-referrer'; im.src = b.dataset.wphoto;
    try { await im.decode(); } catch (e) { if (navigator.onLine !== false) b.remove(); return photoShow(wp, 300); }   // бите фото пропускаємо
    if (!on() || showHold) return photoShow(wp, 900);
    const nx = slidePrep(box, b); await Promise.all([nx.done, new Promise(r => setTimeout(r, SHOW_PREP))]);   // кадр домальовується непомітно, поки видно попередній
    if (!on() || box._next !== nx) return;   // за цей час гортнули самі — відлік уже почався знову
    if (showHold || document.hidden) return photoShow(wp, 900);
    wAuto = true; b.click(); wAuto = false; photoShow(wp, SHOW_MS);
  }, wait);
}
document.addEventListener('click', e => { if (!wAuto && e.target.closest('[data-wphoto]')) photoShow(e.target.closest('.wp'), SHOW_MS + 1500); });
detail.addEventListener('touchstart', e => { if (e.target.closest('.wp-photo, .wp-nav')) showHold = true; }, { passive: true });
for (const t of ['touchend', 'touchcancel']) document.addEventListener(t, () => { showHold = false; }, { passive: true });
/* Маківки в один рівень: PHOTO_TOP (js/photo-tops.js) — скільки % порожнечі над головою у файлі; фото росте від нижнього краю, доки над головою не лишиться 1,5 %.
   Діє там, де в css є var(--z): вкладка «Рестлери» й профіль на ПК. Своє фото, ще не виміряне, — за стандартом 5 % */
function topZoom(src) {
  const k = src.split('?')[0].split('/').pop().replace(/\.\w+$/, ''), t = k in PHOTO_TOP ? PHOTO_TOP[k][0] : /^posters\/wrestlers\//.test(src) ? 5 : 0;
  return t > 1.6 ? Math.min(1.12, 1 + (t - 1.5) / (100 - t)).toFixed(3) : 0;
}
/* Велике фото профілю на телефоні (макет власника, 29.12.2026): тіло й очі — на лінії центру екрана, очі — на 23 % висоти кадру.
   Дані — PHOTO_TOP: [над головою, центр, лінія очей, зрізані краї]. Розмір і зсув рахує css (.wp-photo .fit) з цих змінних; фото з власним фоном (AEW) лишається на весь кадр */
function fitVars(src, card) {
  const k = src.split('?')[0].split('/').pop().replace(/\.\w+$/, ''), v = PHOTO_TOP[k] || (/^posters\/wrestlers\//.test(src) ? [5, 50, 25, 3] : 0);
  if (!v) return '';
  const [t, c, e, cut] = v, L = cut & 1, R = cut & 2;
  const zoom = Math.min(1.12, Math.max(1, L ? 48.5 / c : 1, R ? 48.5 / (100 - c) : 1));   // зрізаний край ховаємо за екран: фото трохи більше
  // low — очі у файлі низько (капелюх або короткий оригінал): лишаємо їх трохи нижче, а не збільшуємо людину
  // up — від очей до маківки мало місця (низький лоб, коротка стрижка): піднімаємо, інакше голова здається нижчою за сусідні
  // кадр 3:4 (картка в «Рестлерах», профіль на ПК): ті самі правила, але рахуємо тут — у відсотках кадру; фото завжди дістає до низу
  const low = Math.max(0, e / 100 - .26), up = low || t < 1.2 ? 0 : Math.min(.03, Math.max(0, .175 - (e - t) / 100) * .85), E = .235 + low - up, e1 = e / 100, t1 = t / 100, P = x => +(x * 100).toFixed(1);
  const S = Math.max(zoom, Math.min((1 - E) / (1 - e1), .985 / (1 - t1))), left = Math.min(L ? 0 : 9, Math.max(R ? 1 - S : -9, .5 - S * c / 100));
  const top = Math.min(t < 1.2 ? 0 : 9, Math.max(E - S * e1, .015 - S * t1)), box = `--s:${P(S)}%;--l:${P(left)}%;--t:${P(top)}%`;   // фото, зрізане згори, вниз не з'їжджає
  if (card) return box;
  return `${box};--dy:${(low * .45 - up * .75).toFixed(3)};--mt:${t < 1.2 ? 0 : 999}px;--cx:${c / 100};--ey:${e / 100};--hd:${((e - t) / 100).toFixed(3)};--fz:${zoom.toFixed(3)};--mn:${R ? 0 : -9};--mx:${L ? 0 : 9}`;
}
/* retro: світіння — звичайна тінь кольору --gc; hof, legend — розпалюють фон.
   green: позаду нічого, лише на самому рестлері — темна внутрішня тінь по контуру, щоб він не здавався наклеєним; світіння на ньому власник пробував і прибрав (02.01.2027). GREEN_IN: [розмиття, зсув униз, колір, сила до 1];
   картинка (ПК і перша мить на телефоні) — svg-фільтр #gIn, сцена на телефоні — greenIn на полотні: ті самі числа */
const SOFT = { retro: 1, green: 1 }, GREEN_IN = [[30, 8, '#030d08', 1], [10, 3, '#030d08', .85]];
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="gIn" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feComponentTransfer in="SourceAlpha" result="o"><feFuncA type="table" tableValues="1 0"/></feComponentTransfer>${GREEN_IN.map(([b, y, c, a], i) => `<feGaussianBlur in="o" stdDeviation="${b}"/><feOffset dy="${y}"/><feComponentTransfer result="b${i}"><feFuncA type="linear" slope="${a}"/></feComponentTransfer><feFlood flood-color="${c}"/><feComposite in2="b${i}" operator="in"/><feComposite in2="SourceAlpha" operator="in"/><feBlend in2="${i ? 'r' + (i - 1) : 'SourceGraphic'}" result="r${i}"/>`).join('')}</filter></svg>`);
function avatarHTML(p, name, src, big, page = big === true) {
  const w = WRESTLERS[WKEY[p.low]];
  const bg = brandBg(p, page);
  const ini = `<div class="initials" style="background:${plainLook(p) ? photoBg(p, page).replace(SHADE, /bg-retro/.test(photoBg(p, page)) ? 'linear-gradient(rgba(4,8,34,.66),rgba(4,8,34,.66))' : SHADE).replace(/\/(bg-(?:retro|green)\.)/, '/s/$1') : bg}">${esc(initials(name))}</div>`;
  const full = src || (w || TEAM_INFO[p.low] || {}).photo || EXTRA_LOW[p.low], photo = full && big !== true ? thumb(full) : full;
  const z = photo && topZoom(photo);
  if (!photo) return ini;
  const bg2 = page ? photoBg(p, true) : photoBg(p).replace(/brands\/(bg-(?:super|star|retro|green)\.)/, 'brands/s/$1'), card = big === 'card', own = /^posters\/wrestlers\//.test(photo) ? ' own' : '', fv = big ? fitVars(photo, card) : '', glow = fv && (/bg-(retro|green|hof|legend)\./.exec(bg2) || [])[1] || '', st = fv || (z ? `--z:${z}` : ''), lit = glow && !card;   // у списку карток світіння нема: сотні розмиттів гальмували б телефон
  const im = `<img src="${esc(photo)}" alt="${esc(name)}" ${fv && !card ? '' : 'loading="lazy"'} referrerpolicy="no-referrer" onerror="const b=this.closest('.photo-bg');b.outerHTML=b.dataset.fb"${st ? ` style="${st}"` : ''}${fv ? ` class="fit${own}"` : ''}>`;
  // світіння за рестлером (css .wp-glow): ретро — салатове (#9affa1), зелений фон — без світіння; Зала слави — блакитне («жорстке змішення» в макеті), легенди — жовте («лінійне світло»): вони розпалюють сам фон, тому окремим шаром під фото. Фільтр рахується один раз, а не щокадру
  return `<div class="photo-bg${glow ? ' g-' + glow : ''}" data-fb="${esc(ini)}" style="background:${bg2}">${lit && !SOFT[glow] ? `<span class="wp-glow" aria-hidden="true"><img src="${esc(photo)}" alt="" referrerpolicy="no-referrer" class="fit${own}" style="${st}"></span>${im}` : lit ? `<span class="wp-glow">${im}</span>` : im}</div>`;
}
function countApps(p) {
  const A = appsOf(p), eps = new Set(A.map(a => a.v));
  const matches = A.filter(a => a.match).length;
  return { eps: eps.size, matches, seen: A.length - matches };     // seen — появи без матчу: сегменти, менеджер, рефері, втручання
}
function holds(w, t) { return !!w && (((w.titles || {})[t] || 0) + ((w.awards || {})[t] || 0)) > 0; }
/* Фільтри рестлерів: одразу видно лише 5 головних титулів і 5 найчастіших місць, решта — через пошук у самому фільтрі */
const ADV_TOP = 5, ADV_MAX = 8;
const TOP_TITLES = ['WWE Championship', 'World Heavyweight Championship', 'Intercontinental Championship', 'United States Championship', "WWE Women's Championship"];
const advQ = { t: '', p: '' };
// українські назви місць (у базі — англійською): для пошуку й підказки
const PLACE_UA = { USA: 'США', Canada: 'Канада', UK: 'Велика Британія', England: 'Англія', Scotland: 'Шотландія', Ireland: 'Ірландія', 'Northern Ireland': 'Північна Ірландія', Japan: 'Японія', Mexico: 'Мексика',
  Australia: 'Австралія', 'New Zealand': 'Нова Зеландія', Germany: 'Німеччина', France: 'Франція', Italy: 'Італія', Spain: 'Іспанія', Austria: 'Австрія', Switzerland: 'Швейцарія', Netherlands: 'Нідерланди', Poland: 'Польща',
  Russia: 'Росія', Moldova: 'Молдова', Bulgaria: 'Болгарія', Croatia: 'Хорватія', Israel: 'Ізраїль', Egypt: 'Єгипет', Iran: 'Іран', India: 'Індія', Samoa: 'Самоа', Fiji: 'Фіджі', Cuba: 'Куба', 'Puerto Rico': 'Пуерто-Рико',
  Nigeria: 'Нігерія', Ghana: 'Гана', Guinea: 'Гвінея', Guyana: 'Гаяна', Chile: 'Чилі', Malta: 'Мальта', Belgium: 'Бельгія', 'South Africa': 'Південна Африка', Iraq: 'Ірак', China: 'Китай', Tonga: 'Тонга', Ukraine: 'Україна', Wales: 'Уельс',
  California: 'Каліфорнія', 'New York': 'Нью-Йорк', 'New York City': 'Нью-Йорк (місто)', Texas: 'Техас', Florida: 'Флорида', Minnesota: 'Міннесота', Georgia: 'Джорджія', Michigan: 'Мічиган', 'North Carolina': 'Північна Кароліна',
  'South Carolina': 'Південна Кароліна', Pennsylvania: 'Пенсильванія', 'New Jersey': 'Нью-Джерсі', Ohio: 'Огайо', Illinois: 'Іллінойс', Washington: 'Вашингтон', 'Washington D.C.': 'Вашингтон (округ Колумбія)', Tennessee: 'Теннессі', Massachusetts: 'Массачусетс', Indiana: 'Індіана',
  Oklahoma: 'Оклахома', Hawaii: 'Гаваї', Virginia: 'Вірджинія', Alabama: 'Алабама', Missouri: 'Міссурі', Connecticut: 'Коннектикут', Iowa: 'Айова', Nebraska: 'Небраска', Maryland: 'Меріленд', Nevada: 'Невада', Louisiana: 'Луїзіана',
  Arizona: 'Аризона', Arkansas: 'Арканзас', Kansas: 'Канзас', Kentucky: 'Кентуккі', Colorado: 'Колорадо', Mississippi: 'Міссісіпі', Oregon: 'Орегон', Wisconsin: 'Вісконсин', Utah: 'Юта', Idaho: 'Айдахо', 'New Mexico': 'Нью-Мексико',
  'New Hampshire': 'Нью-Гемпшир', 'South Dakota': 'Південна Дакота', Maine: 'Мен', Delaware: 'Делавер', 'Rhode Island': 'Род-Айленд', 'New Brunswick': 'Нью-Брансвік', 'Newfoundland and Labrador': 'Ньюфаундленд і Лабрадор', Victoria: 'Вікторія', 'South Australia': 'Південна Австралія', Ontario: 'Онтаріо', Quebec: 'Квебек', Alberta: 'Альберта', 'British Columbia': 'Британська Колумбія', Manitoba: 'Манітоба', 'Nova Scotia': 'Нова Шотландія',
  Queensland: 'Квінсленд', 'New South Wales': 'Новий Південний Уельс', 'Western Australia': 'Західна Австралія',
  Chicago: 'Чикаго', Cleveland: 'Клівленд', Minneapolis: 'Міннеаполіс', Detroit: 'Детройт', Atlanta: 'Атланта', Dallas: 'Даллас', 'San Francisco': 'Сан-Франциско', Orlando: 'Орландо', Calgary: 'Калгарі', 'San Diego': 'Сан-Дієго',
  'Los Angeles': 'Лос-Анджелес', Honolulu: 'Гонолулу', Pittsburgh: 'Піттсбург', Montreal: 'Монреаль', Seattle: 'Сіетл', Austin: 'Остін', 'Las Vegas': 'Лас-Вегас', Houston: 'Г\'юстон', Glasgow: 'Глазго', Columbus: 'Колумбус',
  Monterrey: 'Монтеррей', Cincinnati: 'Цинциннаті', Sacramento: 'Сакраменто', Tokyo: 'Токіо', Dublin: 'Дублін', Knoxville: 'Ноксвілл', Tampa: 'Тампа', 'Kansas City': 'Канзас-Сіті', Auckland: 'Окленд', Charlotte: 'Шарлотт',
  Philadelphia: 'Філадельфія', London: 'Лондон', Memphis: 'Мемфіс', Miami: 'Маямі', Birmingham: 'Бірмінгем', Rome: 'Рим', Osaka: 'Осака', Madrid: 'Мадрид', Toronto: 'Торонто', Jacksonville: 'Джексонвілл', 'Mexico City': 'Мехіко',
  'St. Louis': 'Сент-Луїс', Sydney: 'Сідней', Buffalo: 'Баффало', 'San Antonio': 'Сан-Антоніо', Edmonton: 'Едмонтон', Amsterdam: 'Амстердам', Kobe: 'Кобе', Yokohama: 'Йокогама', 'San Jose': 'Сан-Хосе', Manchester: 'Манчестер',
  Oakland: 'Окленд', Vancouver: 'Ванкувер', 'San Juan': 'Сан-Хуан', Boston: 'Бостон', Winnipeg: 'Вінніпег', Hollywood: 'Голлівуд', Paris: 'Париж', Vienna: 'Відень', Wien: 'Відень', Moscow: 'Москва', Krakow: 'Краків',
  Baltimore: 'Балтимор', Edinburgh: 'Единбург', Hiroshima: 'Хіросіма', Kyoto: 'Кіото', Fukuoka: 'Фукуока', Portland: 'Портленд', Perth: 'Перт', 'Tel Aviv': 'Тель-Авів', Lagos: 'Лагос', Nashville: 'Нашвілл', 'New Orleans': 'Новий Орлеан',
  Havana: 'Гавана', Plovdiv: 'Пловдив', Queens: 'Квінз', 'Salt Lake City': 'Солт-Лейк-Сіті', 'Long Island': 'Лонг-Айленд', 'Jersey City': 'Джерсі-Сіті', Louisville: 'Луїсвілл', Split: 'Спліт', Kyiv: 'Київ', Melbourne: 'Мельбурн', 'Cape Town': 'Кейптаун', Brooklyn: 'Бруклін', Nottingham: 'Ноттінгем' };
// «ІК титул», «інтерконтинентальне чемпіонство» → зайві слова відкидаємо, скорочення розгортаємо
const ADV_NOISE = /^(титул|чемпион|пояс|champion|title|belt)/;
const ADV_ABBR = { 'ик': 'ic', 'юс': 'us', 'вгц': 'whc', 'митб': 'mitb', 'котр': 'kotr', 'рр': 'rr' };
const advWords = t => normQ(String(t || '').replace(/['’ʼ`]/g, '').replace(/[-–—.,()/]/g, ' ')).split(/\s+/).filter(Boolean);
function advHit(q, w) {                      // початок слова або та сама основа з іншим закінченням
  if (w.startsWith(q)) return w === q ? 3 : 2;
  let i = 0; while (i < q.length && q[i] === w[i]) i++;
  return q.length >= 5 && i >= Math.max(4, q.length - 3) ? 1 : 0;
}
function advFind(q, items) {                 // items: [{ id, n, words, abbr?, main? }] → найкращі збіги
  let qs = advWords(q); const core = qs.filter(x => !ADV_NOISE.test(x)); if (core.length) qs = core;
  if (!qs.length) return [];
  const ab = qs.length === 1 ? ADV_ABBR[qs[0]] || qs[0] : '', out = [];
  for (const it of items) {
    let sc = 0, ok = true, weak = false;
    for (const x of qs) { const b = Math.max(0, ...it.words.map(w => advHit(x, w))); if (!b) { ok = false; break; } if (b === 1) weak = true; sc += b; }
    if (ab && it.abbr && it.abbr.includes(ab)) { ok = true; weak = false; sc += 20; }
    if (ok) out.push({ it, weak, sc: sc + (it.main ? 2 : 0) - it.id.split(' ').length * .1 });
  }
  const good = out.some(x => !x.weak) ? out.filter(x => !x.weak) : out;      // є точні збіги — приблизні не показуємо
  return good.sort((a, b) => b.sc - a.sc || b.it.n - a.it.n).slice(0, ADV_MAX).map(x => x.it);
}
let ADV = null;
function advData() {
  if (ADV) return ADV;
  const ab = {}; for (const [k, refs] of Object.entries(SG_ABBR)) for (const r of refs) if (r.startsWith('t:')) (ab[r.slice(2)] ||= []).push(k);
  Object.assign(ab, { 'Royal Rumble': ['rr'], 'Money in the Bank': ['mitb'], 'King of the Ring': ['kotr'], 'Elimination Chamber': ['ec'] });
  const titles = Object.entries(ALL_TITLES).map(([id, m]) => ({ id, n: m.holders, award: m.award, main: MAIN_TITLES.WWE.includes(id), abbr: ab[id],
    words: advWords([id, lat2cyr(id), ...SG_TITLE_UA.filter(([re]) => re.test(id)).map(x => x[1])].join(' ')) }));
  const pc = {}; for (const k in WRESTLERS) for (const pl of placesOf(WRESTLERS[k])) pc[pl] = (pc[pl] || 0) + 1;
  const places = Object.entries(pc).map(([id, n]) => ({ id, n, ua: PLACE_UA[id], words: advWords([id, lat2cyr(id), PLACE_UA[id] || ''].join(' ')) }))
    .sort((a, b) => b.n - a.n || a.id.localeCompare(b.id));
  return ADV = { titles, places };
}
// обрані — завжди першими; далі головні, а коли щось написано — знайдене
function advChips(kind) {
  const { titles, places } = advData(), T = kind === 't', all = T ? titles : places, sel = T ? rTitles : rPlaces, q = advQ[kind].trim();
  const base = q ? advFind(q, all) : T ? TOP_TITLES.map(t => titles.find(x => x.id === t)).filter(Boolean) : places.slice(0, ADV_TOP);
  const list = [...all.filter(x => sel.has(x.id)), ...base.filter(x => !sel.has(x.id))];
  return list.map(x => `<button class="chip ${sel.has(x.id) ? 'active' : ''}" data-a${kind}="${esc(x.id)}">${T ? (x.award ? '⭐ ' : '🏆 ') : ''}${esc(x.id)}${q && x.ua ? ` · ${esc(x.ua)}` : ''} <small>${x.n}</small></button>`).join('')
    + (q && !base.length ? '<span class="adv-none">Нічого не знайшлося</span>' : !q && all.length > list.length ? `<span class="adv-none">та ще ${all.length - list.length} — через пошук</span>` : '');
}
const advSearchHTML = (kind, ph) => `<input class="search adv-q" type="search" data-aq="${kind}" value="${esc(advQ[kind])}" placeholder="${ph}" aria-label="${ph}" autocomplete="off" enterkeyhint="search">
    <div class="adv-chips" id="advC_${kind}">${advChips(kind)}</div>`;
function renderAdv() {
  const n = rTitles.size + rPlaces.size + rStatus.size;
  $('advBtn').textContent = n ? `⚙ Фільтри · ${n}` : '⚙ Фільтри';
  $('advBtn').classList.toggle('on', n > 0 || advOpen);
  const box = $('rAdv');
  box.hidden = !advOpen;
  if (!advOpen) return;
  const sc = {};
  for (const [id, , f] of R_STATUS) sc[id] = Object.values(WRESTLERS).filter(f).length;
  box.innerHTML = `
    <div class="adv-h">🏷 Статус <small>(можна кілька — мають бути всі)</small></div>
    <div class="adv-chips">${R_STATUS.map(([id, l]) =>
      `<button class="chip ${rStatus.has(id) ? 'active' : ''}" data-ast="${id}">${l} <small>${sc[id]}</small></button>`).join('')}</div>
    <div class="adv-h">🏆 Має титул <small>(можна кілька — мають бути всі)</small></div>
    ${advSearchHTML('t', 'Пошук: ІК, інтерконтинентальний…')}
    <div class="adv-h">📍 Звідки</div>
    ${advSearchHTML('p', 'Пошук: Чикаго, Техас, Канада…')}
    ${n ? '<button class="tool reset" data-reset>Скинути фільтри</button>' : ''}`;
}
/* Список рестлерів — частинами: перші R_STEP карток, решта — коли до кінця лишилось пару екранів. Усі одразу — понад 800 карток, телефон гортає ривками.
   Ті самі фільтри й порядок — показане лишається (повернення з профілю не збиває місце) */
const R_STEP = 60;
let rRest = [], rShown = 0, rSig = '';
const rIO = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) rosterMore(); }, { rootMargin: '1600px 0px' });
function rosterMore(n = R_STEP) {
  const box = document.querySelector('#rosterGrid .roster'), end = $('rosterEnd'); if (!box || !end) return;
  const part = rRest.splice(0, n); rShown += part.length;
  box.insertAdjacentHTML('beforeend', part.map(x => x()).join(''));
  rIO.unobserve(end); if (rRest.length) rIO.observe(end); else end.remove();      // знову observe — щоб спрацювало, навіть коли кінець і далі видно
}
function renderRoster() {
  chipsRow($('rFilters'), ROSTER_CATS.map(c =>
    `<button class="chip ${c === rCat ? 'active' : ''}" data-rcat="${esc(c)}">${esc(c)}</button>`));
  renderAdv();
  $('rSortBox').innerHTML = ddHTML('↕ ' + R_SORT.find(x => x[0] === rSort)[1].replace(/^\S+\s/, ''), R_SORT.map(([id, l]) =>
    `<button class="dd-i ${rSort === id ? 'active' : ''}" data-as="${id}">${l}</button>`).join(''), '', 'sort-b');
  const q = $('rSearch').value.trim().toLowerCase();
  const adv = rTitles.size + rPlaces.size + rStatus.size > 0;
  const list = Object.values(PEOPLE).filter(p => p.apps.length || !p.hid.length || WKEY[p.low] || appsOf(p).length)      // лише прихована поява й профілю нема — у списку не показуємо
    .map(p => ({ p, name: nameLabel(p.raw) }))
    .filter(({ p, name }) => {
      if (rCat !== 'Усі' && !personCats(p).includes(rCat)) return false;
      if (!adv && rCat === 'Усі' && (GROUP_SET.has(p.low) || STAFF_SET.has(p.low))) return false;
      const w = WRESTLERS[WKEY[p.low]];
      for (const t of rTitles) if (!holds(w, t)) return false;
      const pls = placesOf(w);
      for (const pl of rPlaces) if (!pls.includes(pl)) return false;
      for (const st of rStatus) if (!R_STATUS.find(x => x[0] === st)[2](w)) return false;
      return !q || qMatch(personHay(p.low), q) || p.low.includes(q.replace(/\s/g, ''));
    });
  // з одним титулом — сортуємо за кількістю, інакше за ім'ям
  const one = rTitles.size === 1 ? [...rTitles][0] : null;
  const cnt = w => one && w ? ((w.titles || {})[one] || (w.awards || {})[one] || 0) : 0;
  const srt = one && rSort === 'titles' ? [] : R_SORT.find(x => x[0] === rSort) || R_SORT[0];   // вибрано один титул — за кількістю саме його
  const mt = !one && rSort === 'titles' ? new Map(list.map(x => [x.p, countApps(x.p).matches])) : null;   // порівну титулів або без них — за матчами в наших випусках
  const sv = srt[2] ? (p => srt[2](WRESTLERS[WKEY[p.low]], p) || null) : null;
  list.sort((a, b) => {
    if (sv) {                                   // без даних — у кінець
      const x = sv(a.p), y = sv(b.p);
      if (x == null || y == null) { if (x != y) return x == null ? 1 : -1; }
      else if (x !== y) return (x - y) * srt[3];
    }
    return cnt(WRESTLERS[WKEY[b.p.low]]) - cnt(WRESTLERS[WKEY[a.p.low]]) || (mt ? mt.get(b.p) - mt.get(a.p) : 0) || a.name.localeCompare(b.name);
  });

  const pills = [
    ...[...rTitles].map(t => `<span class="pill">${ALL_TITLES[t] && ALL_TITLES[t].award ? '⭐' : '🏆'} <b>${esc(t)}</b><button data-rt="${esc(t)}" aria-label="Прибрати">×</button></span>`),
    ...[...rPlaces].map(pl => `<span class="pill">📍 <b>${esc(pl)}</b><button data-rp="${esc(pl)}" aria-label="Прибрати">×</button></span>`),
    ...[...rStatus].map(st => `<span class="pill"><b>${R_STATUS.find(x => x[0] === st)[1]}</b><button data-rs="${st}" aria-label="Прибрати">×</button></span>`),
  ];
  $('rActive').innerHTML = pills.length ? pills.join(' ') + ` <span class="found">Знайдено: <b>${list.length}</b></span>` : '';
  $('rActive').classList.toggle('show', pills.length > 0);
  const sig = JSON.stringify([rCat, rSort, q, [...rTitles], [...rPlaces], [...rStatus]]), keep = sig === rSig ? rShown : 0; rSig = sig; rShown = 0;
  rRest = list.map(({ p, name }) => () => {
    const w = WRESTLERS[WKEY[p.low]];
    const c = countApps(p);
    const ts = srt[0] === 'titles' ? srt[2](w, p) : 0, tAll = ts ? titleSum(w) : 0;
    const extra = ts ? `🏆 ${ts}` : one && w ? `${ALL_TITLES[one].award ? '⭐' : '🏆'}×${cnt(w)}` : '';
    const hw = !w ? '' : /tall|short/.test(rSort) ? (w.height ? w.height + ' см' : 'зріст ?') : /heavy|light/.test(rSort) ? (w.weight ? w.weight + ' кг' : 'вага ?') : '';
    const meta = [hw, extra, w && w.brand, c.matches ? `${c.matches} ${plural(c.matches, 'матч', 'матчі', 'матчів')}` : c.eps ? `${c.eps} ${pEp(c.eps)}` : 'ще немає у випусках']
      .filter(Boolean).join(' · ');
    return `<a class="wcard ${w ? '' : 'nodata'}${tierCls(p)}" href="#w-${esc(p.raw)}"${tAll > ts ? ` title="Чемпіонств усього ${tAll}; Hardcore і 24/7 тут рахуються по одному разу"` : ''}>
      <div class="avatar">${avatarHTML(p, name, '', 'card')}</div>
      <div class="title">${esc(name)}</div>
      <div class="meta">${esc(meta)}</div>
    </a>`;
  });
  rIO.disconnect();
  $('rosterGrid').innerHTML = list.length ? '<div class="roster"></div><i id="rosterEnd" style="display:block;height:1px"></i>' : '<div class="empty" style="display:block">Нікого не знайдено 🤷<br><small>Спробуй прибрати якийсь фільтр</small></div>';
  rosterMore(Math.max(R_STEP, keep));
}
$('rFilters').addEventListener('click', e => {
  const b = e.target.closest('[data-rcat]'); if (!b) return;
  rCat = b.dataset.rcat; renderRoster();
});
$('rSearch').addEventListener('input', renderRoster);
$('advBtn').addEventListener('click', () => { advOpen = !advOpen; renderRoster(); });
$('rAdv').addEventListener('click', e => {
  const t = e.target.closest('[data-at]'), pl = e.target.closest('[data-ap]');
  const st = e.target.closest('[data-ast]');
  if (st) { rStatus.has(st.dataset.ast) ? rStatus.delete(st.dataset.ast) : rStatus.add(st.dataset.ast); }
  else if (t) { rTitles.has(t.dataset.at) ? rTitles.delete(t.dataset.at) : rTitles.add(t.dataset.at); }
  else if (pl) { rPlaces.has(pl.dataset.ap) ? rPlaces.delete(pl.dataset.ap) : rPlaces.add(pl.dataset.ap); }
  else if (e.target.closest('[data-reset]')) { rTitles.clear(); rPlaces.clear(); rStatus.clear(); }
  else return;
  if (t) advQ.t = ''; if (pl) advQ.p = '';          // вибрали — поле знову чисте
  renderRoster();
});
$('rAdv').addEventListener('input', e => {         // оновлюємо лише підказки, щоб не губити фокус і клавіатуру
  const k = e.target.dataset.aq; if (!k) return;
  advQ[k] = e.target.value; $('advC_' + k).innerHTML = advChips(k);
});
if (matchMedia('(pointer: coarse)').matches) $('rAdv').addEventListener('focusin', e => {      // телефон: поле — вгору, щоб клавіатура не закрила підказки
  if (e.target.dataset.aq) setTimeout(() => e.target.scrollIntoView({ block: 'start', behavior: 'smooth' }), 300);
});
$('rAdv').addEventListener('keydown', e => {       // Enter — вибрати перше знайдене
  const k = e.target.dataset.aq; if (!k || e.key !== 'Enter') return;
  e.preventDefault(); const b = advQ[k].trim() && $('advC_' + k).querySelector('.chip:not(.active)'); if (b) b.click();
});
$('rSortBox').addEventListener('click', e => { const b = e.target.closest('[data-as]'); if (b) { rSort = b.dataset.as; renderRoster(); } });
$('rActive').addEventListener('click', e => {
  const t = e.target.closest('[data-rt]'), pl = e.target.closest('[data-rp]');
  const st = e.target.closest('[data-rs]');
  if (st) rStatus.delete(st.dataset.rs);
  else if (t) rTitles.delete(t.dataset.rt);
  else if (pl) rPlaces.delete(pl.dataset.rp);
  else return;
  renderRoster();
});

/* ---------- Типи матчів (Hell in a Cell, Ladder, Steel Cage…) ----------
   Тип береться з підпису матчу в таймлайні. Новий тип — новий рядок: [адреса, назва, опис, вираз для пошуку в підписі]. */
const QT = "(?:'|’|&#39;)?";
const MATCH_TYPES = [
  ['hell-in-a-cell', 'Hell in a Cell', 'Клітка з дахом навколо рингу', 'hell in a cell'],
  ['elimination-chamber', 'Elimination Chamber', 'Шестеро в сталевій конструкції, виходять по черзі', 'elimination chamber(?= match)'],
  ['wargames', 'WarGames', 'Дві команди, два ринги, одна клітка', 'war ?games(?= (?:[\\w-]+ man tag team )?match)'],
  ['royal-rumble', 'Royal Rumble', 'Королівська битва з виходом за таймером', 'royal rumble(?= match)|корол\\S*ська битва'],
  ['money-in-the-bank', 'Money in the Bank', 'Матч із драбинами за кейс', 'money in the bank(?= (?:ladder )?match)'],
  ['ladder', 'Ladder Match', 'Трофей висить над рингом, дістати — драбиною', '\\bladder\\b|money in the bank(?= (?:ladder )?match)'],
  ['ultimate-x', 'Ultimate X', 'Трофей висить на схрещених канатах над рингом', 'ultimate x\\b'],
  ['tables', 'Tables Match', 'Перемагає той, хто проб’є суперником стіл', '\\btables?(?= match)'],
  ['tlc', 'Tables, Ladders & Chairs', 'Столи, драбини й стільці — усе дозволено', 'tables?,? ladders?,?(?: and| &amp;| &)? (?:chairs|scares)|\\btlc\\b'],
  ['steel-cage', 'Steel Cage', 'Бій у сталевій клітці', '(?:barbed wire )?steel cage'],
  ['last-man-standing', 'Last Man Standing', 'Програє той, хто не встане на рахунок десять', 'last (?:(?:wo)?man|luchador) standing'],
  ['iron-man', 'Iron Man', 'Хто набере більше перемог за відведений час', '(?:\\d+[- ]minute )?iron (?:wo)?man'],
  ['iron-survivor', 'Iron Survivor Challenge', 'П’ятеро, очки й штрафний бокс', 'iron survivor(?: challenge)?'],
  ['survivor-series', 'Survivor Series Elimination', 'Командний бій на вибування', 'survivor series (?:style )?(?:[\\w-]+ man tag team )?elimination'],
  ['street-fight', 'Street Fight', 'Бійка без правил', '(?:(?:sin city|boyle heights|long island|chicago|philadelphia|miracle on (?:\\S+ )?34th) )?street fight|(?:bakersfield|beach) brawl|вулична бійка'],
  ['no-dq', 'No Disqualification', 'Без дискваліфікацій', 'no disqualification|no dq'],
  ['no-holds-barred', 'No Holds Barred', 'Дозволено все', 'no hold' + QT + 's?' + QT + ' barred'],
  ['extreme-rules', 'Extreme Rules', 'Правил немає, предмети дозволено', 'extreme rules(?= match)'],
  ['ecw-rules', 'ECW Rules', 'Хардкорні правила в стилі ECW', 'ecw rules(?= match)'],
  ['hardcore', 'Hardcore Match', 'Без правил, у хід іде будь-що', 'hardcore(?= (?:rules )?match)'],
  ['falls-count-anywhere', 'Falls Count Anywhere', 'Утримання зараховується будь-де', 'falls count anywhere'],
  ['2-out-of-3-falls', '2 out of 3 Falls', 'Бій до двох перемог', '(?:best )?(?:two|2) out of (?:three|3) falls'],
  ['three-stages-of-hell', 'Three Stages of Hell', 'До двох перемог, кожен етап — за своїми правилами', 'three stages of hell'],
  ['submission', 'Submission Match', 'Перемога лише больовим або удушливим прийомом', 'submission(?= match)'],
  ['i-quit', 'I Quit', 'Програє той, хто скаже «Я здаюся»', '\\bi quit\\b'],
  ['gauntlet', 'Gauntlet', 'Суперники виходять один за одним', 'gauntlet'],
  ['tag-team-turmoil', 'Tag Team Turmoil', 'Команди виходять одна за одною', 'tag team turmoil'],
  ['battle-royal', 'Battle Royal', 'Вибування через верхній канат', 'battle ?royal|батл.?ро[яіє]\\S*'],
  ['handicap', 'Handicap Match', 'Нерівні сторони', '(?:\\w+ on \\w+ )?handicap'],
  ['aztec-warfare', 'Aztec Warfare', 'Королівська битва Lucha Underground', 'aztec warfare(?= match)'],
  ['casket', 'Casket Match', 'Суперника треба закрити в труні', 'casket'],
  ['buried-alive', 'Buried Alive', 'Суперника треба поховати', 'buried alive'],
  ['ambulance', 'Ambulance Match', 'Суперника треба закрити в швидкій', 'ambulance'],
  ['stretcher', 'Stretcher Match', 'Суперника треба вивезти на ношах', 'stretcher'],
  ['inferno', 'Inferno Match', 'Ринг у вогні, програє той, хто загорівся', 'inferno'],
  ['first-blood', 'First Blood', 'Програє той, у кого першого піде кров', 'first blood'],
  ['lumberjack', 'Lumberjack Match', 'Навколо рингу — рестлери, які не дають утекти', 'lumberjack'],
  ['special-referee', 'Special Referee', 'Матч судить запрошений рефері — рестлер або знаменитість', 'special (?:guest )?referee|запрошений рефері'],
  ['mask-vs-mask', 'Mask vs Mask', 'Переможений знімає маску', 'mask vs\\.? mask'],
  ['chain', 'Chain Match', 'Суперники скуті ланцюгом', '\\bchain\\b'],
  ['strap', 'Strap Match', 'Суперники зв’язані ременем', '\\bstrap\\b'],
  ['dog-collar', 'Dog Collar Match', 'Суперники з’єднані ланцюгом за нашийники', 'dog collar'],
  ['bullrope', 'Bullrope Match', 'Суперники зв’язані ковбойською мотузкою', 'bull ?rope'],
  ['pole', 'On a Pole', 'Предмет висить на жердині в кутку рингу', '(?:human monies )?on a pole'],
  ['dumpster', 'Dumpster Match', 'Суперників треба закинути в сміттєвий контейнер', 'dumpster(?: rules)?'],
  ['monsters-ball', 'Monster’s Ball', 'Хардкорний бій TNA: перед ним суперників добу тримають у темряві', 'monster' + QT + 's ball'],
  ['donnybrook', 'Donnybrook', 'Бійка в стилі ірландського пабу', '(?:good ol' + QT + ' fashioned )?donnybrook'],
  ['demon-rules', 'Demon Rules', 'Бій за правилами Демона Фінна Балора', 'demon rules'],
  ['double-jeopardy', 'Double Jeopardy', 'Один проти двох із подвійним ризиком', 'double jeopardy'],
  ['brawl-for-all', 'Brawl for All', 'Турнір зі справжніх боїв 1998 року', 'brawl (?:4|for) all'],
  ['evening-gown', 'Evening Gown Match', 'Зірвати із суперниці вечірню сукню', 'evening gown'],
  ['bra-and-panties', 'Bra and Panties', 'Роздягнути суперницю до білизни', 'bra (?:and|&(?:amp;)?|&#38;) panties'],
  ['kimono', 'Kimono Match', 'Зірвати із суперниці кімоно', 'kimono'],
  ['lingerie-pillow-fight', 'Lingerie Pillow Fight', 'Бій подушками', 'lingerie pillow fight'],
  ['cat-fight', 'Cat Fight', 'Жіноча бійка без рестлінгових правил', 'cat fight'],
].map(([id, name, about, re]) => ({ id, name, about, re: new RegExp(`(?:${re})(?:\\s+match\\b)?`, 'i') }));
// «Money In The Bank Qualifying Match» — це ще не сам Money in the Bank
const typesOf = raw => { let t = String(raw).replace(TAG_RE, '#');
  if (/qualif|advantage|кваліф/i.test(t)) t = t.replace(/elimination chamber|money in the bank|royal rumble|war ?games|gauntlet(?= (?:match )?qualif)/gi, '');
  return MATCH_TYPES.filter(x => x.re.test(t)); };
function linkTypes(html, raw) {
  for (const t of typesOf(raw)) {
    let done = false;
    html = html.split(/(<a\b[^>]*>.*?<\/a>|<[^>]+>)/).map(x => done || x.startsWith('<') ? x
      : x.replace(t.re, m => { done = true; return `<a class="mtype" href="#m-${t.id}" title="Усі матчі: ${esc(t.name)}">${m}</a>`; })).join('');
  }
  return html;
}
let TYPE_ROWS = null;                      // id → [{v, text, time}]
function typeRows(id) {
  if (!TYPE_ROWS) {
    TYPE_ROWS = {};
    for (const v of VIDEOS) for (const s of v.segments || []) if (IS_MATCH.test(s)) {
      const tm = s.match(TIME_RE);
      for (const t of typesOf(s)) (TYPE_ROWS[t.id] ||= []).push({ v, text: tm ? s.slice(tm[0].length) : s, time: tm ? tm[1] : '' });
    }
    for (const k in TYPE_ROWS) TYPE_ROWS[k].sort((a, b) => byDate(b.v, a.v));
  }
  return TYPE_ROWS[id] || [];
}
const pMatch = n => plural(n, 'матч', 'матчі', 'матчів');
/* Уся історія типу — js/types-data.js (генерує tools/h2h/build.py): матчі, яких у каталозі нема, і всі їхні учасники, навіть без профілю.
   TYPE_DB.P — «#Ключ профілю» або ім'я; M[тип] — [номер шоу, 0 невідомо | 1 виграла перша сторона | 2 без переможця, сторона, сторона…]; W — переможці матчів, що є лише в наших таймлайнах. Вантажиться лише в «Типах матчів». */
const TYPE_DB_V = '5914583a';
let typeWait = null;
const loadTypes = () => window.TYPE_DB ? Promise.resolve() : typeWait ||= new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = 'js/types-data.js?v=' + TYPE_DB_V; s.onload = () => window.TYPE_DB ? ok() : no(); s.onerror = no; document.head.append(s);
}).catch(() => { typeWait = null; throw new Error('types'); });
const typeWho = low => (low === 'demon' ? 'FinnBalor' : WKEY[low]) || (PEOPLE[low] && WRESTLERS[PEOPLE[low].raw] ? PEOPLE[low].raw : '') || '=' + mnz(PEOPLE[low] ? nameLabel(PEOPLE[low].raw) : low);   // людина: ключ профілю або «=ім'я»
const typeSides = (text, v) => cardSides(text, v).map(S => S.filter(l => !GROUP_SET.has(l) && !STAFF_SET.has(l)));
const dayN = d => Math.round(Date.parse(d) / 864e5);
let SEG_MATCH = null, TYPE_ALL = {};           // SEG_MATCH: день → матчі з наших таймлайнів
/* Матчі типу разом: каталог + база. Рядок: {d, ev, v?, text?, time?, ids: Set, S?: [[ім'я, ключ]…]} — від новіших до старіших */
function typeFull(id) {
  const db = window.TYPE_DB, key = id + (db ? '+' : '');
  if (TYPE_ALL[key]) return TYPE_ALL[key];
  const cat = typeRows(id).map(x => ({ ...x, d: x.v.date || '', ev: x.v.title, ids: new Set(typeSides(x.text, x.v).flat().map(typeWho)) }));
  if (!db) return TYPE_ALL[key] = cat;
  const base = (db.M[id] || []).map(([e, res, ...S]) => {
    const P = S.map(s => s.map(i => { const p = i < 0 ? '' : db.P[i]; return p[0] === '#' ? [WRESTLERS[p.slice(1)]?.name || splitTag(p.slice(1)), p.slice(1)] : [p || 'невідомий', '']; }));
    return { d: db.E[e][0], ev: db.E[e][1], ple: !!(db.E[e][2] & 1), tape: !!(db.E[e][2] & 2), S: P, res, won: res === 1 ? new Set(P[0].map(p => p[1] || '=' + mnz(p[0]))) : null, ids: new Set(P.flat().filter(p => p[0] !== 'невідомий').map(p => p[1] || '=' + mnz(p[0]))) }; });
  for (const b of base) b.day = dayN(b.d);
  const share = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / Math.max(1, Math.min(a.size, b.size)); };
  const put = (b, c) => { Object.assign(b, { v: c.v, text: c.text, time: c.time }); if (c.ids && c.ids.size > b.ids.size) b.ids = c.ids; if (b.tape || dayDiff(c.v.date, b.d) > 2) { b.d = c.v.date; b.tape = false; } };
  const near = (b, g) => g >= -1 && g <= (b.tape ? 30 : 7), old = v => v.category === 'Спецвипуски' || RECAPS.has(v.title), out = [];
  for (const c of cat) {
    if (!c.d) { out.push(c); continue; }
    const D = dayN(c.d), fit = base.filter(b => (old(c.v) ? b.day <= D + 14 : near(b, D - b.day)) && (c.ids.size ? share(c.ids, b.ids) >= .6 && Math.min(c.ids.size, b.ids.size) * 4 >= Math.min(b.ids.size, 8) : Math.abs(D - b.day) <= 1));
    const b = fit.filter(b => near(b, D - b.day)).sort((x, y) => Math.abs(D - x.day) - Math.abs(D - y.day))[0]
      || (old(c.v) ? fit.find(b => share(c.ids, b.ids) === 1) : null);
    if (!b) out.push(c); else if (!b.v) { if (old(c.v)) Object.assign(b, { v: c.v, text: c.text, time: c.time }); else put(b, c); }
  }
  // матч є в наших випусках, але тип у таймлайні не підписано — теж даємо «Дивитися»
  if (!SEG_MATCH) { SEG_MATCH = new Map(); for (const v of VIDEOS) if (v.date && !old(v)) for (const s of v.segments || []) if ((IS_MATCH.test(s) || s.split(' vs ').length > 8) && !NOT_MATCH.test(s)) { const n = dayN(v.date); (SEG_MATCH.get(n) || SEG_MATCH.set(n, []).get(n)).push({ v, s }); } }
  for (const b of base) if (!b.v) {
    let hit = null;
    for (let g = b.ids.size > 1 ? -1 : 99; g <= (b.tape ? 8 : 1) && !hit; g++) hit = (SEG_MATCH.get(b.day + g) || []).find(x => {
      x.ids ||= new Set(typeSides(x.s, x.v).flat().map(typeWho)); return x.ids.size > 1 && x.ids.size >= b.ids.size * .6 && share(x.ids, b.ids) >= (b.ids.size < 3 ? 1 : .8); });
    if (hit) { const tm = hit.s.match(TIME_RE); put(b, { v: hit.v, text: tm ? hit.s.slice(tm[0].length) : hit.s, time: tm ? tm[1] : '' }); }
  }
  for (const c of out) { const w = ((db.W || {})[c.v._id] || []).find(w => (!w[2] || c.ids.has(w[2])) && w[1].every(x => c.ids.has(x))); if (w) { c.res = w[0]; c.won = w[0] === 1 ? new Set(w[1]) : null; } }
  return TYPE_ALL[key] = [...out, ...base].sort((a, b) => b.d.localeCompare(a.d));
}
const typesAll = () => MATCH_TYPES.map(t => ({ ...t, n: window.TYPE_DB ? typeFull(t.id).length : typeRows(t.id).length })).filter(t => t.n);
const TYPE_TOP = {};
function typeLeaders(id) {                 // учасники типу: хто скільки разів (менеджери, рефері й втручання не рахуються)
  const key = id + (window.TYPE_DB ? '+' : ''); if (TYPE_TOP[key]) return TYPE_TOP[key];
  const c = {}, nm = {}, win = {}, lose = {};
  for (const x of typeFull(id)) {
    for (const [n, k] of (x.S || []).flat()) if (!k) nm['=' + mnz(n)] = n;
    for (const w of x.ids) { c[w] = (c[w] || 0) + 1; if (x.res === 1) { const o = x.won.has(w) ? win : lose; o[w] = (o[w] || 0) + 1; } }
  }
  const tag = {}; for (const l in PEOPLE) if (!WKEY[l]) tag['=' + mnz(nameLabel(PEOPLE[l].raw))] ||= PEOPLE[l];
  return TYPE_TOP[key] = Object.entries(c).map(([w, n]) => ({ id: w, w: win[w] || 0, l: lose[w] || 0, ...(w[0] === '=' ? { n, name: nm[w] || (tag[w] ? nameLabel(tag[w].raw) : w.slice(1)), href: tag[w] ? '#w-' + tag[w].raw : '' } : { n, name: WRESTLERS[w]?.name || splitTag(w), href: '#w-' + w }) }))
    .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));
}
/* Рядок матчу, якого в каталозі нема (або повний склад великого матчу). Сторони — за абеткою, щоб порядок не видавав переможця */
function typeNames(S) {
  const one = ([n, k]) => k ? `<a class="name" href="#w-${esc(k)}">${esc(n)}</a>` : `<span>${esc(n)}</span>`, L = S.map(s => [...s].sort((a, b) => a[0].localeCompare(b[0]))).sort((a, b) => a[0][0].localeCompare(b[0][0]));
  return L.map(s => s.map(one).join(L.length > 4 && s.length > 1 ? ' &amp; ' : L.length > 4 ? '' : ' &amp; ')).join(L.length > 4 ? ', ' : ' <i>vs</i> ');
}
function typeRow(x) {
  const n = x.S ? x.S.flat().length : 0, full = n > 6 ? `<div class="ty-all"><b>${n} ${plural(n, 'учасник', 'учасники', 'учасників')}:</b> ${typeNames(x.S)}</div>` : '';
  if (x.v) return appRow({ ...x, match: true }, vDate(x.v), titled(x.text, x.v)).replace(/<\/div><\/li>$/, '') + (full && x.ids.size > typeSides(x.text, x.v).flat().length ? `<div class="${spoilOn(x.v) ? 'spoil' : ''}">${full}</div>` : '') + '</div></li>';
  const ev = x.ev.replace(/^(raw|smackdown)\b/i, t => t.toUpperCase());
  return `<li class="ty-r"><div class="ty-h"><b>${esc(ev)}</b><small>${fmtDate(x.d)}${x.tape ? ' · зйомка' : ''}</small></div>${full || `<div class="ty-m">${typeNames(x.S)}</div>`}</li>`;
}
const TY_STEP = 40;
let tyOnly = false, tyShown = TY_STEP, tyFor = '', tyMan = '';      // tyMan — чиї матчі показано (натиснули в таблиці)
function typeListHTML(id) {
  const man = tyMan && typeLeaders(id).find(x => x.id === tyMan), all = man ? typeFull(id).filter(x => x.ids.has(tyMan)) : typeFull(id), have = all.filter(x => x.v), L = tyOnly ? have : all, part = L.slice(0, tyShown), yr = x => (x.d || '').slice(0, 4) || yearOf(x.v);
  return `<div class="d-h">Матчі${man ? ` — ${esc(man.name)}` : ''} <small>${all.length}</small></div>
    ${man ? `<div class="filters small ty-m1"><button type="button" class="chip active" data-tyman="">✕ Скинути</button>${man.href ? `<a class="chip" href="${esc(man.href)}">Профіль →</a>` : ''}</div>` : ''}
    ${have.length && have.length < all.length ? `<div class="filters small ty-f"><button class="chip ${tyOnly ? '' : 'active'}" data-tyf="0">Усі ${all.length}</button><button class="chip ${tyOnly ? 'active' : ''}" data-tyf="1">Є в каталозі ${have.length}</button></div>` : ''}
    ${[...new Set(part.map(yr))].map(y => `<div class="d-h">${esc(y)}</div><ul class="apps">${part.filter(x => yr(x) === y).map(typeRow).join('')}</ul>`).join('')}
    ${L.length > part.length ? `<button class="rg-b" data-tymore>Показати ще ${Math.min(TY_STEP, L.length - part.length)} із ${L.length - part.length}</button>` : ''}`;
}
/* Учасники типу: матчі, перемоги — поразки, відсоток (без нічиїх і невідомих результатів). За відсотком — лише ті, хто має кілька матчів */
let tySort = 'n', tyAll = false, tySpoil = false;
const TY_TOP = 10, tyHide = () => (saved.noSpoilers || saved.noTitles) && !tySpoil;
function typeWhoHTML(id) {
  const W = typeLeaders(id), hide = tyHide() || !window.TYPE_DB, by = hide ? 'n' : tySort, min = W.filter(x => x.w + x.l >= 5).length >= 5 ? 5 : W.filter(x => x.w + x.l >= 3).length >= 3 ? 3 : 2;
  const pc = x => x.w + x.l ? x.w / (x.w + x.l) : -1, L = by === 'n' ? W : W.filter(x => by === 'w' ? x.w : x.w + x.l >= min).sort((a, b) => by === 'w' ? b.w - a.w || pc(b) - pc(a) || a.name.localeCompare(b.name) : pc(b) - pc(a) || b.w - a.w || a.name.localeCompare(b.name));
  return `<div class="d-h">Учасники <small>${W.length}</small></div>
    ${hide ? (window.TYPE_DB ? '<button type="button" class="chip" data-tyspoil>👁 Показати перемоги</button>' : '') : `<div class="filters small ty-s">${[['n', 'Матчі'], ['w', 'Перемоги'], ['p', 'Відсоток']].map(([k, t]) => `<button class="chip ${by === k ? 'active' : ''}" data-tys="${k}">${t}</button>`).join('')}</div>`}
    <table class="rec ty-t"><tr><th>Рестлер</th><th>Матчі</th>${hide ? '' : '<th>П / Н</th><th>% перемог</th>'}</tr>${(tyAll ? L : L.slice(0, TY_TOP)).map(x => `<tr data-tyman="${esc(x.id)}" class="${x.id === tyMan ? 'on' : ''}" title="Показати лише ці матчі"><td><button type="button" aria-pressed="${x.id === tyMan}">${esc(x.name)}</button></td><td>${x.n}</td>${hide ? '' : x.w + x.l ? `<td><span class="w">${x.w}</span> / <span class="l">${x.l}</span></td><td>${stPct(x.w, x.l)}%<div class="wl"><div style="width:${stPct(x.w, x.l)}%"></div></div></td>` : '<td colspan="2" class="sub">—</td>'}</tr>`).join('')}</table>
    <div class="d-hint">Натисни на рестлера — нижче залишаться лише його матчі.</div>
    ${by === 'p' ? `<div class="d-hint">Лише ті, хто має від ${min} матчів із відомим результатом.</div>` : ''}
    ${L.length > TY_TOP ? `<button class="rg-b" data-tyall>${tyAll ? 'Згорнути' : `Показати всіх (${L.length})`}</button>` : ''}`;
}
detail.addEventListener('click', e => {
  const m = e.target.closest('[data-tyman]');
  if (m) {                                  // ще раз на того самого — знову всі
    tyMan = m.dataset.tyman === tyMan ? '' : m.dataset.tyman; tyShown = TY_STEP; if (tyMan) tyOnly = false;
    $('tyWho').innerHTML = typeWhoHTML(tyFor); $('tyList').innerHTML = typeListHTML(tyFor); if (tyMan) $('tyList').scrollIntoView({ block: 'start', behavior: 'smooth' }); return;
  }
  const s = e.target.closest('[data-tys]'), a = e.target.closest('[data-tyall]'), o = e.target.closest('[data-tyspoil]'); if (!s && !a && !o) return;
  if (s) { tySort = s.dataset.tys; tyAll = false; } else if (a) tyAll = !tyAll; else tySpoil = true;
  $('tyWho').innerHTML = typeWhoHTML(tyFor); if (a && !tyAll) $('tyWho').scrollIntoView({ block: 'start' });
});
detail.addEventListener('click', e => {
  const f = e.target.closest('[data-tyf]'), m = e.target.closest('[data-tymore]'); if (!f && !m) return;
  if (f) { tyOnly = f.dataset.tyf === '1'; tyShown = TY_STEP; } else tyShown += TY_STEP;
  $('tyList').innerHTML = typeListHTML(tyFor);
});
function openMatchType(t, man) {               // man — ключ профілю: одразу лише його матчі (#m-тип~Ключ)
  current = null;
  gcHit('/m/' + t.id, t.name);
  if (tyFor !== t.id) { tyFor = t.id; tyOnly = false; tyShown = TY_STEP; tyAll = false; tySpoil = false; tyMan = ''; }
  if (man) { tyMan = man; tyShown = TY_STEP; tyOnly = false; }
  const draw = err => {
    const rows = typeFull(t.id), who = typeLeaders(t.id), nCat = rows.filter(x => x.v).length;
    detail.innerHTML = `
    <div class="panel" data-type="${t.id}">
      <div class="t-head">
        <div class="t-icon">⚔</div>
        <div class="t-name">${esc(t.name)}</div>
        <div class="t-sub">${esc(t.about)}<br>${rows.length} ${pMatch(rows.length)}${window.TYPE_DB ? (nCat ? ` · ${nCat} у каталозі` : '') : ' у каталозі'}</div>
        <button class="close" aria-label="Закрити">×</button>
      </div>
      <div class="body">
        <div id="tyWho">${who.length ? typeWhoHTML(t.id) : ''}</div>
        <div id="tyList">${typeListHTML(t.id)}</div>
        <div class="d-hint" style="margin-top:14px">${err ? 'Не вдалося завантажити всю історію — показано лише матчі з каталогу.' : window.TYPE_DB ? `Матчі з телешоу й PLE до ${fmtDate(TYPE_DB.hist)}, у яких відомо тип; новіші — з наших таймлайнів. Для AEW, а також TNA 2004–2016, типи відомі не всюди.` : 'Завантажую всю історію…'}</div>
        <div class="d-h">Інші типи матчів</div>
        <div class="belts">${typesAll().filter(x => x.id !== t.id).sort((a, b) => b.n - a.n || a.name.localeCompare(b.name)).map(x => `<a class="belt aw" href="#m-${x.id}">${esc(x.name)}<b>${x.n}</b></a>`).join('')}</div>
      </div>
    </div>`; };
  const go = () => { if (man && window.TYPE_DB) requestAnimationFrame(() => $('tyList') && $('tyList').scrollIntoView({ block: 'start' })); };
  draw(); setTimeout(go, 0);
  if (!window.TYPE_DB) { const here = () => detail.querySelector(`.panel[data-type="${t.id}"]`); loadTypes().then(() => { if (here()) { draw(); go(); } }, () => here() && draw(true)); }
  showOverlay();
}

/* ---------- Сторінка випуску ---------- */
function withNames(text, v) {
  // хештеги шукаємо в сирому тексті (інакше «Інтерв'ю» → «&#39;» ламався), «#1» — не ім'я
  let out = '', last = 0;
  for (const m of String(text).matchAll(TAG_RE)) {
    if (/^\d+$/.test(m[1])) continue;
    const who = tagFor(m[1], v), now = nameLabel(who), then = ringLabel(m[1], v);
    out += esc(text.slice(last, m.index)) + `<a class="name" href="#w-${esc(WKEY[who.toLowerCase()] || m[1])}"${then !== now ? ` title="Профіль: ${esc(now)}"` : ''}>${esc(then)}</a>`;
    last = m.index + m[0].length;
  }
  return out + esc(String(text).slice(last));
}
const spoilOn = v => saved.noSpoilers && !isWatched(v);
/* Кард на сторінці випуску: кнопка ховає / показує його лише тут (cardHid — до закриття сайту),
   галочка «Завжди ховати…» (saved.noSpoilers) — у всіх непереглянутих */
const cardHid = {};
const cardHidden = v => cardHid[v._id] ?? spoilOn(v);
const cardHeadHTML = (v, title) => `<div class="card-h"><div class="d-h">${title}</div>
    <button class="tool" data-cardhide aria-pressed="${cardHidden(v)}">${cardHidden(v) ? '👁 Показати кард' : '🙈 Сховати кард'}</button></div>
  <label class="card-all"><input type="checkbox" data-cardall${saved.noSpoilers ? ' checked' : ''}> Завжди ховати в непереглянутих випусках</label>`;
/* «WWE Intercontinental Title Match» у рядку матчу → посилання на сторінку титулу з рейтингів */
const TITLE_RULES = [
  // інші компанії — перед загальними правилами WWE
  [/british women/, ''], [/cmll.*women/, "CMLL World Women's Championship"], [/strong women/, "NJPW STRONG Women's Championship"],
  [/iwgp.*junior.*tag/, 'IWGP Junior Heavyweight Tag Team Championship'], [/iwgp.*tag/, 'IWGP Tag Team Championship'], [/iwgp.*junior/, 'IWGP Junior Heavyweight Championship'],
  [/iwgp.*women/, "IWGP Women's Championship"], [/iwgp.*intercontinental/, 'IWGP Intercontinental Championship'], [/iwgp.*united states/, 'IWGP United States Heavyweight Championship'],
  [/iwgp.*global/, 'IWGP Global Heavyweight Championship'], [/iwgp/, 'IWGP Heavyweight Championship'],
  [/^(?!.*\baew\b).*\broh\b.*six[- ]man/, 'ROH World Six Man Tag Team Championship'], [/^(?!.*\baew\b).*\broh\b.*tag/, 'ROH World Tag Team Championship'],
  [/^(?!.*\baew\b).*\broh\b.*women.*(television|\btv\b)/, "ROH Women's World Television Championship"], [/^(?!.*\baew\b).*\broh\b.*women/, "ROH Women's World Championship"],
  [/^(?!.*\baew\b).*\broh\b.*(television|\btv\b)/, 'ROH World Television Championship'], [/^(?!.*\baew\b).*\broh\b.*pure/, 'ROH Pure Championship'], [/^(?!.*\baew\b).*\broh\b/, 'ROH World Championship'],
  [/чемпіонк\S*.*\baew\b/, "AEW Women's Championship"], [/wwe у командних/, 'WWE Tag Team Championship'],
  [/\bftw\b/, 'FTW Championship'], [/continental crown|(^|\s)континентальн/, 'AEW Continental Championship'], [/чемпіон\S* тріо/, 'AEW Trios Championship'],
  [/чемпіонок у командн/, "Women's Tag Team Championship"], [/командн.*\bnxt\b/, 'NXT Tag Team Championship'], [/за командні титули\s*$/, ''],   // чиї саме — з підпису не видно
  [/титул чемпіонк\S* nxt/, "NXT Women's Championship"], [/^(wwe |nxt )*north american/, 'NXT North American Championship'],
  [/\baaa\b.*tag/, 'AAA World Tag Team Championship'], [/\baaa\b.*cruiserweight/, 'AAA World Cruiserweight Championship'], [/\baaa\b.*mega/, 'AAA Mega Championship'],
  [/\bnwa\b.*tag/, 'NWA World Tag Team Championship'], [/\btna\b.*tag/, 'TNA World Tag Team Championship'], [/\btna\b.*knockouts/, 'TNA Knockouts World Championship'], [/\btna\b/, 'TNA World Championship'],
  [/lucha underground/, 'Lucha Underground Championship'],
  [/північноамерикан\S* чемпіонк/, "NXT Women's North American Championship"], [/північноамерикан/, 'NXT North American Championship'],
  [/інтерконтинентальн\S* чемпіонк/, "Women's Intercontinental Championship"], [/командн/, 'World Tag Team Championship'], [/чемпіонки світу/, "Women's World Championship"], [/чемпіонк\S* wwe/, "WWE Women's Championship"], [/чемпіонк\S* сша/, "United States Women's Championship"], [/сша/, 'United States Championship'],
  [/nxt women'?s tag/, "NXT Women's Tag Team Championship"], [/nxt women'?s north american/, "NXT Women's North American Championship"],
  [/nxt north american/, 'NXT North American Championship'], [/nxt tag/, 'NXT Tag Team Championship'], [/nxt women'?s/, "NXT Women's Championship"],
  [/nxt cruiserweight/, 'NXT Cruiserweight Championship'], [/heritage cup/, 'NXT Heritage Cup'], [/nxt (united kingdom|uk) title|nxt uk championship/, 'NXT United Kingdom Championship'], [/\bnxt\b/, 'NXT Championship'],
  [/aew women'?s.*\btag\b/, "AEW Women's Tag Team Championship"], [/aew women'?s/, "AEW Women's Championship"], [/aew (world )?tag/, 'AEW Tag Team Championship'], [/aew (world )?trios/, 'AEW Trios Championship'], [/aew unified/, 'AEW Unified Championship'],
  [/\btnt\b/, 'AEW TNT Championship'], [/\btbs\b/, 'AEW TBS Championship'], [/aew international/, 'AEW International Championship'], [/aew continental/, 'AEW Continental Championship'], [/aew national/, 'AEW National Championship'], [/\baew\b/, 'AEW World Championship'],
  [/wcw.*tag/, 'WCW World Tag Team Championship'], [/wcw.*(united states|u\.?s\.? )/, 'WCW United States Championship'], [/wcw.*television|wcw.*\btv\b/, 'WCW World Television Championship'],
  [/wcw.*cruiserweight/, 'WCW Cruiserweight Championship'], [/wcw.*hardcore/, 'WCW Hardcore Championship'], [/wcw/, 'WCW World Heavyweight Championship'],
  [/ecw.*tag/, 'ECW World Tag Team Championship'], [/ecw.*(television|\btv\b)/, 'ECW World Television Championship'], [/\becw\b/, 'ECW Heavyweight Championship'],
  [/women'?s intercontinental|жіноч\S* інтерконтинент/, "Women's Intercontinental Championship"], [/intercontinental|інтерконтинент/, 'Intercontinental Championship'],
  [/women'?s united states|united states women'?s|жіноч\S* .*сша/, "United States Women's Championship"], [/united states|\bu\.?s\.? title|\bсша\b/, 'United States Championship'],
  [/women'?s tag/, "Women's Tag Team Championship"], [/smackdown tag|wwe tag/, 'WWE Tag Team Championship'], [/tag team|tag title/, 'World Tag Team Championship'],
  [/women'?s speed/, "WWE Women's Speed Championship"], [/\bspeed\b/, 'WWE Speed Championship'],
  [/divas/, 'Divas Championship'], [/women'?s world|smackdown women/, "Women's World Championship"], [/women'?s (title|championship)|raw women|wwe women/, "WWE Women's Championship"],
  [/universal/, 'Universal Championship'], [/world heavyweight|у важкій вазі/, 'World Heavyweight Championship'],
  [/european/, 'European Championship'], [/hardcore/, 'Hardcore Championship'], [/light heavyweight/, 'Light Heavyweight Championship'], [/cruiserweight/, 'Cruiserweight Championship'],
  [/24\/7/, '24/7 Championship'], [/million dollar/, 'Million Dollar Championship'],
  [/undisputed|wwe (heavyweight |world )?(title|championship)|wwf (title|championship)|титул wwe|чемпіона wwe/, 'WWE Championship'],
];
/* Одна назва в різні роки — різні титули (лінії — PROJECT.md, «Титули»): титул → [[до якої дати, справжня лінія], …] */
const TITLE_THEN = {
  'World Heavyweight Championship': [['2002-09-02', 'WWE Championship'], ['2013-12-15', 'World Heavyweight Championship 2002–2013'], ['2016-06-27', 'WWE Championship']],
  'World Tag Team Championship': [['2010-08-16', 'World Tag Team Championship 1971–2010']],
  'WWE Tag Team Championship': [['2016-08-23', 'World Tag Team Championship']],
  "WWE Women's Championship": [['2010-09-19', "Women's Championship 1956–2010"]],
};
const titleThen = (t, d) => ((d && TITLE_THEN[t] || []).find(x => d < x[0]) || [0, t])[1];
const titleKey = (phrase, date) => { const p = phrase.toLowerCase().replace(/&#39;|’/g, "'");
  if (NON_TITLE.test(p)) return null;
  for (const [re, t] of TITLE_RULES) if (re.test(p)) { const x = titleThen(t, date); return ALL_TITLES[x] ? x : null; } return null; };
/* Значок титулу в карді — центральна пластина пояса у власній формі, без кружечка (posters/titles/icons/, робить tools/titles_icons.py); без фото — кубок */
const beltIcon = (t, d, ks) => { const u = beltFile(t, beltAt(t, d, ks)); return u ? `<img class="tl-ic" src="${esc(u.replace(/^posters\/titles\//, '$&icons/'))}" alt="" loading="lazy" onerror="this.replaceWith('🏆 ')">` : '🏆 '; };
const TITLE_PHRASE = /([^<>:—–()]*?\b(?:Title|Championship)\b(?:[^<>:—–()]*?\b(?:Match|Street Fight|Battle Royal|Dance|Open Challenge)\b)?|(?:матч|бійка|четвірка|рояль)\s[^<>:—–()]*?(?:титул|пояс)[^<>:—–()]*)(?![^<>]*>)/i;   // не всередині тегу (title="…")
function linkTitle(html, date) {
  return html.replace(TITLE_PHRASE, (m) => {
    const lead = m.match(/^\s*(?:(?:[0-9]️?⃣|🔟)\s*|-\s+)*/u)[0], rest = m.slice(lead.length);
    const ph = rest.replace(/[\s\p{Extended_Pictographic}️‍;]+$/u, ''), tail = rest.slice(ph.length).replace(/[\p{Extended_Pictographic}️‍]/gu, '');
    const t = titleKey(ph, date);
    if (!t) return m;
    const a = x => `<a class="tlink" href="#t-${encodeURIComponent(t)}" title="${esc(t)} — рейтинг">${x.replace(/^\S+/, w => `<span class="tl-nb">${beltIcon(t, date)}${w}</span>`)}</a>`;   // іконка не відривається від назви
    // «World Title Steel Cage Match» → окремо титул, окремо тип матчу (його посилання ставить linkTypes)
    const g = typesOf(ph).map(x => ph.match(x.re)).sort((x, y) => x.index - y.index)[0];
    if (g && /title|championship/i.test(ph.slice(0, g.index))) return `${lead}${a(ph.slice(0, g.index).trim())} ${ph.slice(g.index)}${tail}`;
    return lead + a(ph) + tail; });
}
const hidLine = (v, i) => v && v._hid && v._hid[i] && (isWatched(v) || hidOpen[v._id]) ? `<small class="hid-l">${withNames(v._hid[i].replace(/^./u, x => x.toUpperCase()), v)}</small>` : '';
// кнопка однакова в кожному непереглянутому випуску, навіть коли ховати нічого: інакше вона сама була б спойлером
const hidBtnHTML = v => isWatched(v) ? '' : hidOpen[v._id] ? `<div class="d-hint hid-n">${v._hid ? 'Приховані втручання — під матчами' : 'Прихованих втручань тут не вписано'}</div>` : '<button type="button" class="tool hid-b" data-hidopen>👁 Показати спойлери шоу</button>';
/* Рядок карду → частини картки (Ї8). Формат даних не міняється, розбирається лише для показу:
   «1️⃣ Тип: #A (c) (w/#B) vs #Команда (#C & #D) — примітка». Не розібрали (нема «vs») — null, рядок показується як є */
const PICT_END = /[\s;]*[\p{Extended_Pictographic}][\p{Extended_Pictographic}\p{Emoji_Component}️‍\s;]*$/u;
const TYPE_WORD = /match|title|championship|fight|royal|challenge|brawl|rules|rumble|матч|титул|пояс|чемпіон/i;
function cutTop(s, re) {                     // ділить лише поза дужками; re — з прапорцем y
  const out = []; let d = 0, a = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') d++; else if (s[i] === ')') d = Math.max(0, d - 1);
    else if (!d) { re.lastIndex = i; const m = re.exec(s); if (m) { out.push(s.slice(a, i)); a = i + m[0].length; i = a - 1; } }
  }
  return out.concat(s.slice(a));
}
function matchParts(raw) {
  const M = { num: '', time: '', type: '', note: '', sides: [] };
  let s = String(raw).replace(PICT_END, '');
  s = s.replace(/^\s*((?:[0-9]️?⃣)+|🔟)\s*/u, (_, n) => (M.num = n, '')).replace(/^\(?(\d{1,2}:\d{2}(?::\d{2})?)\)?\s*[—–-]?\s*/, (_, t) => (M.time = t, ''));
  const h0 = /^((?:[^#]|#\d+(?=\s))*):\s+(?=\S)/u.exec(s); if (h0 && h0[1].trim()) { M.type = h0[1].trim(); s = s.slice(h0[0].length); }      // «Hair vs. Title Match: …» — тип забираємо до поділу на сторони
  const VS = /(?<![\p{L}\p{N}_#])(?:vs\.?|проти)(?=\s)/iuy, D = cutTop(s, /\s[—–-]\s+/y), k = D.findIndex(x => cutTop(x, VS).length > 1);      // «— NXT vs TNA …», «— Mask vs Mask Match» після сторін — це вже тип
  if (k < 0) return null;
  let tail = D.slice(k + 1).join(' — ').trim(); if (k && !M.type) M.type = D.slice(0, k).join(' — ').trim();
  const P = cutTop(D[k], VS);
  P[P.length - 1] = P[P.length - 1].replace(/\s*\(((?!\s*w\/)[^()#]*(?:match|title|fight|матч)[^()#]*)\)\s*$/i, (_, x) => (tail = tail ? x + ' — ' + tail : x, ''));
  P[P.length - 1] = P[P.length - 1].replace(/\s*\(([^()]*(?:рефері|referee)[^()]*)\)\s*$/i, (_, x) => (M.note = x, ''));
  if (!tail && !M.type) P[P.length - 1] = P[P.length - 1].replace(/(#[\p{L}\p{N}_]+\)?(?:\s*\([cч]\))?)\s+((?:(?!\bw\/)[^#(])*\b(?:match|title)\b[^#]*)$/iu, (_, a, x) => (tail = x.trim(), a));
  if (tail) { if (!M.type && TYPE_WORD.test(tail)) M.type = tail; else M.note = tail; }
  for (let x of P) {
    const S = { champ: false, w: [], main: '', team: '', mem: '' };
    x = x.replace(/\(\s*[cч]\s*\)/gi, () => (S.champ = true, ' '));
    for (let m; (m = /\(\s*w\/\s*/i.exec(x));) {                                        // (w/#Команда (#A & #B)) — дужки бувають вкладені
      let i = m.index, d = 0; for (; i < x.length; i++) { if (x[i] === '(') d++; else if (x[i] === ')' && !--d) { i++; break; } }
      S.w.push(x.slice(m.index + m[0].length, i).replace(/\)$/, '')); x = x.slice(0, m.index) + ' ' + x.slice(i);
    }
    x = x.replace(/\s&?\s*\bw\/\s*(.*)$/i, (_, y) => (S.w.push(y.replace(/\bw\/\s*/gi, '')), ''));
    S.main = x.replace(/\s+/g, ' ').replace(/\s+([,)])/g, '$1').replace(/\(\s+/g, '(').trim();
    const t = /^([^(),&]+?)\s*\(([^()]*#[^()]*)\)$/.exec(S.main); if (t) { S.team = t[1]; S.mem = t[2]; }
    if (!S.main) return null;
    M.sides.push(S);
  }
  return M;
}
const MC_ALL = 8, MC_FIRST = 6;              // сторін більше за MC_ALL — видно перші MC_FIRST і «ще N»
/* link — як робити посилання з імен, keys — хто на цьому боці (для фото), type — рядок типу й титулу готовим HTML */
function matchCardHTML(M, { date, link, keys, note = link, type, num, star = '', foot = '', time = '', cls = '', i }) {
  const duel = M.sides.length === 2;
  const face = low => { const k = WKEY[low]; return `<span class="mc-f">${avatarHTML(PEOPLE[low] || { low, raw: k || low, apps: [] }, nameLabel(k || low), k && photoAt(k, date))}</span>`; };
  const side = S => { const K = keys(S.main), n = 3, f = K.slice(0, K.length > n ? n - 1 : n);
    return `<div class="mc-s${K.length > 1 ? ' tm' : ''}${K.length > 3 ? ' big' : ''}">${f.length ? `<span class="mc-fs" aria-hidden="true">${f.map(face).join('')}${K.length > f.length ? `<span class="mc-f mc-x">+${K.length - f.length}</span>` : ''}</span>` : ''}
      <span class="mc-nm"><b>${link(S.team || S.main)}${S.champ ? '<i class="mc-c" title="Чемпіон на момент матчу">Ч</i>' : ''}</b>${S.team ? `<small>${link(S.mem)}</small>` : ''}${S.w.length ? `<small class="mc-w">з ${S.w.map(link).join(', ')}</small>` : ''}</span></div>`; };
  const L = M.sides, many = L.length > MC_ALL;
  const body = duel ? `${side(L[0])}<span class="mc-vs">vs</span>${side(L[1])}` : L.slice(0, many ? MC_FIRST : L.length).map(side).join('');
  return `<li class="match mc${cls}"${i == null ? '' : ` data-i="${i}"`}><div class="mc-top"><span class="mc-n">${num}</span><span class="txt mc-ty">${type}</span>${star ? `<span class="txt">${star}</span>` : ''}${time}</div>
    <div class="txt mc-b ${duel ? 'duel' : 'multi'}">${body}</div>${many ? `<details class="txt mc-more"><summary>ще ${L.length - MC_FIRST}</summary><div class="mc-b multi">${L.slice(MC_FIRST).map(side).join('')}</div></details>` : ''}
    ${M.note || foot ? `<div class="txt mc-ft">${M.note ? `<span class="mc-nt">${note(M.note)}</span>` : ''}${foot}</div>` : ''}</li>`;
}
/* Таймкод. TC_LINK — відкривати відео в Telegram з цього моменту (параметр t у посиланні на пост).
   Лише Telegram Desktop на Windows / Linux: перевірено 27.12.2026 — ПК стартує з потрібного моменту, Android параметр ігнорує (відео з 0:00).
   iPhone, Mac і веб-версії не перевірено — там таймкод сірий, без вигляду посилання */
const TC_LINK = inTelegram ? tg.platform === 'tdesktop' : /Windows NT|X11|Linux/.test(navigator.userAgent) && !/Android|Mobile/.test(navigator.userAgent) && matchMedia('(pointer: fine)').matches;
const tcSec = t => t.split(':').reduce((a, x) => a * 60 + +x, 0);
const tcText = t => t.replace(/^0+:(?=\d+:\d)/, '').replace(/^0(?=\d)/, '');
const tcHTML = (t, v) => TC_LINK && v && /^https:\/\/t\.me\//.test(v.link || '') && !(v.dur && tcSec(t) >= v.dur) ? `<a class="t go" href="${esc(v.link + (v.link.includes('?') ? '&' : '?') + 't=' + tcSec(t))}" target="_blank" rel="noopener" title="Дивитися з цього моменту">${esc(tcText(t))}</a>` : `<span class="t">${esc(tcText(t))}</span>`;
function segmentsHTML(list, spoil, v) {
  const mr = (v && (v.matchRatings || byDateR(v).matches)) || [], open = v && ratingsOpen(v);
  let mi = 0;
  return list.map((s, i) => {
    const isM = IS_MATCH.test(s); let star = '';
    if (isM && mr.length) { const x = mr[mi++];
      if (x != null) star = `<span class="rt rt-chip mr ${tierOf(x * 2)[1]} ${open ? '' : 'hid'}" title="Оцінка глядачів матчу">★ ${fmtR(x)}/5</span>`; }
    const m = s.match(TIME_RE), raw = m ? s.slice(m[0].length) : s, P = isM && !NOT_MATCH.test(s) && matchParts(raw);
    const link = x => withNames(x, v), cmp = v ? cardCmp(s, v) : '', time = m ? tcHTML(m[1], v) : P && P.time ? tcHTML(P.time, v) : '';
    if (P) return matchCardHTML(P, { date: v && v.date, link, keys: x => (cardSides(x, v)[0] || []), note: x => linkTypes(link(x), raw), num: cmp + esc(P.num), star, time, i, cls: spoil ? ' spoil' : '',
      type: P.type ? linkTypes(linkTitle(link(P.type), v && v.date), raw) : '', foot: pairSlot(s, v) + hidLine(v, i) });
    const cls = [isM && 'match', spoil && 'spoil'].filter(Boolean).join(' ');
    // у рядку матчу — без смайлика-«значка титулу» в кінці (♐️ 📢 🌍 …)
    const body = link(isM ? raw.replace(PICT_END, '') : raw);
    return `<li${cls ? ` class="${cls}"` : ''} data-i="${i}">${time}<span class="txt">${isM ? linkTypes(linkTitle(body, v && v.date), raw).replace(IS_MATCH, x => cmp + x) : / vs /.test(s) ? linkTitle(body, v && v.date) : body}${star}${pairSlot(s, v)}${hidLine(v, i)}</span></li>`;
  }).join('');
}
/* «Увесь випуск / Лише матчі» — вибір запам'ятовується (saved.onlyMatches); показуємо, коли є і матчі, і розмови */
const segSwHTML = v => { const n = v.segments.filter(s => IS_MATCH.test(s)).length; return n && n < v.segments.length ? `<div class="seg-sw" role="group" aria-label="Що показувати">${[[0, 'Увесь випуск'], [1, `Лише матчі · ${n}`]].map(([k, t]) => `<button type="button" data-segonly="${k}" aria-pressed="${!!saved.onlyMatches === !!k}">${t}</button>`).join('')}</div>` : ''; };
// попередній / наступний — за датою випуску, серед усіх шоу
/* ---------- Шлях рестлера: усі його випуски по порядку, від найстарішого ----------
   #p-<Ключ>[-m|-p][-n] — сторінка шляху (m — лише матчі, p — лише PLE / PPV; n — нові спочатку, звичайний список без номерів; сюди ж веде голе #videos?who=<Ключ>); #pv-<Ключ>-<a|m|p>-<id випуску> — випуск у режимі шляху:
   «Попередній / Наступний» і свайп ведуть до сусіднього випуску з ним. Усе в адресі, тож перезавантаження й «Назад» режим не скидають.
   saved.paths: ключ → { f, v — де зупинились, at }; переглянуте береться зі звичайних позначок. */
let curPath = null;                          // { p, f } — поки випуск відкрито зі шляху, { st } — із сюжету
const cpList = c => c.st ? storyList(c.st) : pathList(c.p, c.f), cpHash = c => c.st ? storyHash(c.st) : pathHash(c.p, c.f), cpVHash = (c, v) => c.st ? storyVHash(c.st, v) : pathVHash(c.p, c.f, v), cpName = c => c.st ? STORIES[c.st].t : nameLabel(c.p.raw);
const PATH_F = { a: 'Усі появи', m: 'Лише матчі', p: 'Лише PLE' };
const pathHash = (p, f = 'a', n) => `#p-${p.raw}${f === 'a' ? '' : '-' + f}${n ? '-n' : ''}`, pathVHash = (p, f, v) => `#pv-${p.raw}-${f}-${v._id}`;
function pathList(p, f = 'a') {
  const seen = new Set(appsOf(p).filter(a => f !== 'm' || a.match).map(a => a.v));
  return [...seen].filter(v => f !== 'p' || v.category === 'PLE' || isPPV(v)).sort((a, b) => byDate(a, b) || a.title.localeCompare(b.title));
}
function pathNext(p, L) {                    // з чого продовжити: де зупинились → перший непереглянутий далі → перший непереглянутий узагалі
  return nextIn(L, (saved.paths || {})[p.raw]);
}
function nextIn(L, st) {
  const i = st ? L.findIndex(v => v._id === st.v) : -1;
  return L.slice(Math.max(0, i)).find(v => !isWatched(v)) || L.find(v => !isWatched(v)) || null;
}
const pathBar = (n, all) => `<div class="pt-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${all}" aria-valuenow="${n}"><i style="width:${all ? n / all * 100 : 0}%"></i></div>`;
// великий шрифт імені та років — лише на цій сторінці, тож вантажиться, коли її відкрили; без мережі — системний
function pathFont() {
  if (document.getElementById('ptFont')) return;
  document.head.insertAdjacentHTML('beforeend', '<link id="ptFont" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@800&display=swap">');
}
function openPath(p, f, nw) {
  current = null; curPath = null; pathFont();
  const was = detail.classList.contains('open') && detail.querySelector('.pt') ? detail.scrollTop : 0;      // перемкнули фільтр чи порядок — лишаємось на місці
  const name = nameLabel(p.raw), L = pathList(p, f), done = L.filter(isWatched).length, nx = pathNext(p, L), st = (saved.paths || {})[p.raw];
  gcHit('/p/' + p.raw, 'Шлях: ' + name);
  const line = v => { const A = appsOf(p).filter(a => a.v === v), M = A.filter(a => a.match), show = (M.length ? M : A).slice(0, 2), more = A.length - show.length;
    return show.map(a => { const h = appText(a); return `<div class="line ${a.match ? 'match' : ''} ${spoilOn(v) ? 'spoil' : isTtl(h) ? 'ttl' : ''}"><span class="txt">${h}</span></div>`; }).join('') + (more ? `<small class="pt-more">і ще ${more} ${plural(more, 'поява', 'появи', 'появ')}</small>` : ''); };
  let y = 0, html = '', years = '';
  const ny = nx && !nw ? +(nx.date || '').slice(0, 4) : 0, num = new Map(L.map((v, i) => [v, i + 1]));
  (nw ? [...L].reverse() : L).forEach(v => { const Y = +(v.date || '').slice(0, 4), w = isWatched(v), h = nw ? '#v-' + v._id : pathVHash(p, f, v), cur = v === nx && !nw;
    if (Y !== y) {
      const lo = Math.min(y, Y) + 1, hi = Math.max(y, Y) - 1, gap = y && hi >= lo ? (lo === hi ? lo : `${lo}–${hi}`) : '';
      if (gap) { html += `<li class="pt-gap">${gap}: появ у каталозі нема</li>`; years += `<span class="pt-yg">${gap} нема</span>`; }
      const n = L.filter(x => (x.date || '').startsWith(Y + '-')).length; html += `<li class="pt-y" id="pty-${Y}"><b>${Y}</b><small>${n} ${pEp(n)}</small></li>`;
      years += `<button type="button" class="pt-yb${Y === ny ? ' active' : ''}" data-pty="${Y}" aria-label="${Y}: ${n} ${pEp(n)}"><b>${Y}</b><small>${n}</small></button>`; y = Y; }
    html += `<li class="ap pt-i${w ? ' seen' : ''}${cur ? ' cur' : ''}"><a class="ap-p" href="${esc(h)}" tabindex="-1" aria-hidden="true">${posterHTML(v)}${w ? '<span class="pt-ok">✓</span>' : ''}</a><div class="ap-b">
      <a class="ep" href="${esc(h)}"><span>${cur ? '<i class="pt-now">Далі</i>' : ''}${nw ? '' : num.get(v) + '. '}${titleHTML(v)}</span><small>${vDate(v)}</small></a>${line(v)}</div></li>`; });
  const ys = L.length ? [L[0], L[L.length - 1]].map(v => v.date.slice(0, 4)) : [];
  const card = nx && `<a class="pt-go" href="${esc(pathVHash(p, f, nx))}"><span class="pt-gp">${posterHTML(nx)}</span>
          <span class="pt-gt"><small>${done || st ? 'Далі за порядком' : 'Почни з цього'} · ${L.indexOf(nx) + 1} із ${L.length}</small><b>${esc(nx.title)}</b><small>${vDate(nx)}</small></span>
          <span class="pt-gb"><svg width="20" height="20" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>${done || st ? 'Продовжити' : 'Почати'}</span></a>`;
  // шапка — та сама, що в профілі (.wp): фото з ім'ям поверх, лого бренду на фоні; на телефоні прогрес і «Продовжити» теж поверх фото
  detail.innerHTML = `<div class="panel wpanel pt${pageCls(p)}${detail.classList.contains('open') && detail.querySelector('.pt') ? ' still' : ''}">
      <div class="wp">
        <a class="wp-photo" href="#w-${esc(p.raw)}" tabindex="-1" aria-hidden="true">${avatarHTML(p, name, '', false, true)}</a>
        <div class="wp-over"><h1 class="w-name${name.trim().split(/\s+/).length > 2 ? ' long' : ''}" style="--n:${Math.max(...name.split(/\s+/).map(x => x.length))}">${esc(name)}</h1><span class="pt-sub">${L.length} ${pEp(L.length)}${ys.length ? ` · ${ys[0] === ys[1] ? ys[0] : ys.join('–')}` : ''}</span><a class="pt-prof" href="#w-${esc(p.raw)}">Відкрити профіль ›</a></div>
        ${brandParts(p).html}
        <div class="wp-mid">
          <div class="pt-pr"><div class="pt-n"><span>Переглянуто <b>${done}</b> із ${L.length}</span><span>${L.length ? Math.round(done / L.length * 100) : 0} %</span></div>${pathBar(done, L.length)}</div>
          <div class="pt-nxt">${card || (L.length ? '<div class="muted-note">✓ Переглянуто все, що є в каталозі.</div>' : '')}</div>
        </div>
        ${shareBtnHTML(pathHash(p, f, nw), (nw ? 'Випуски: ' : 'Дивитися по порядку: ') + name, 'wp-share')}
        <button class="close" aria-label="Закрити">×</button>
      </div>
      <div class="body">
        <div class="pt-tl"><nav class="pt-f" aria-label="Що показувати">${Object.keys(PATH_F).map(k => { const n = pathList(p, k).length; return n ? `<a class="pt-fb${k === f ? ' active' : ''}"${k === f ? ' aria-current="true"' : ''} href="${esc(pathHash(p, k, nw))}" data-pathf><b>${PATH_F[k]}</b><small>${n} ${pEp(n)}</small></a>` : ''; }).join('')}</nav>
          <nav class="pt-o" aria-label="Порядок">${[['По порядку', false], ['Нові спочатку', true]].map(([t, n]) => `<a class="${n === !!nw ? 'active' : ''}"${n === !!nw ? ' aria-current="true"' : ''} href="${esc(pathHash(p, f, n))}" data-patho>${t}</a>`).join('')}</nav></div>
        ${new Set(L.map(v => (v.date || '').slice(0, 4))).size > 1 ? `<nav class="pt-ys" aria-label="Роки">${years}</nav>` : ''}
        <div class="d-hint">Цілі випуски, від ${nw ? 'найновішого' : 'найстарішого'}. Це все, що є в нашому каталозі, а не вся кар'єра.</div>
        <ul class="apps pt-l">${html}</ul>
        ${st ? `<div class="actions"><button type="button" class="alt" data-pathdel="${esc(p.raw)}">Прибрати з головної</button></div>` : ''}
      </div></div>`;
  showOverlay(); if (was) detail.scrollTop = was;
}
/* Випуск у режимі шляху: смужка вгорі й «Переглянуто, далі» */
function pathInfo(v) { if (!curPath) return null; const L = cpList(curPath), i = L.indexOf(v); return i < 0 ? null : { L, i, next: L[i + 1] }; }
function pathBarHTML(v) {
  const x = pathInfo(v); if (!x) return '';
  return `<div class="pt-top"><a href="${esc(cpHash(curPath))}"><small>${curPath.st ? 'Сюжет' : 'По порядку' + (curPath.f === 'a' ? '' : ' · ' + PATH_F[curPath.f].replace('Лише', 'лише'))}</small><b>${esc(cpName(curPath))} · ${x.i + 1} із ${x.L.length}</b></a><button type="button" class="chip" data-pathx>Вийти</button></div>`;
}
function pathNextHTML(v) {
  const x = pathInfo(v); if (!x) return '';
  return `<button type="button" class="alt pt-nx" data-pathnext>✓ ${isWatched(v) ? '' : 'Переглянуто. '}${x.next ? `Далі: ${esc(x.next.title)} →` : 'Це останній випуск'}</button>`;
}
function pathsHomeHTML() {
  const row = (href, pic, t, n, all, go) => `<div class="pt-c"><a class="avatar" href="${esc(href)}">${pic}</a><a class="pt-cb" href="${esc(href)}"><b>${esc(t)}</b><small>${n} із ${all}</small>${pathBar(n, all)}</a><a class="th-w" href="${esc(go)}">▶ Продовжити</a></div>`;
  const l = [...Object.entries(saved.paths || {}), ...Object.entries(saved.stories || {}).map(([k, st]) => [k, { ...st, st: 1 }])].sort((a, b) => b[1].at - a[1].at).map(([k, st]) => {
    if (st.st) { if (!storyShown(k)) return ''; const L = storyList(k), nx = storyNext(k); return nx ? row(storyHash(k), storyPicHTML(k), STORIES[k].t, L.filter(isWatched).length, L.length, storyVHash(k, nx)) : ''; }
    const p = PEOPLE[aliasLow(k)]; if (!p) return '';
    const L = pathList(p, st.f), nx = pathNext(p, L), n = L.filter(isWatched).length; if (!nx) return '';
    return row(pathHash(p, st.f), avatarHTML(p, nameLabel(p.raw)), nameLabel(p.raw), n, L.length, pathVHash(p, st.f, nx)); }).filter(Boolean).slice(0, 3);
  return l.length ? `<section class="sec"><div class="sec-h"><h2>Дивишся по порядку</h2></div><div class="pt-cs">${l.join('')}</div></section>` : '';
}
/* «Чий шлях дивимось?» у «Випусках» (на прохання власника, 01.01.2027; раніше — на головній): зірки, чий шлях ще не почато; початі — на головній, «Дивишся по порядку» */
const WHOSE_PATHS = ['RomanReigns', 'CodyRhodes', 'CMPunk', 'SethRollins', 'RheaRipley', 'JohnCena', 'RandyOrton', 'Undertaker', 'BeckyLynch', 'ShawnMichaels'];
function whosePathsHTML() {
  const skip = new Set(Object.keys(saved.paths || {}).map(aliasLow));
  const l = WHOSE_PATHS.filter(k => !skip.has(aliasLow(k))).map(k => { const p = PEOPLE[aliasLow(k)], n = p ? pathList(p).length : 0, nm = p && nameLabel(p.raw);
    return n > 1 ? `<a class="bm-w${tierCls(p)}" href="${esc(pathHash(p))}"><div class="avatar">${avatarHTML(p, nm)}</div><b>${esc(nm)}</b><small>${n} ${pEp(n)}</small></a>` : ''; }).filter(Boolean);
  return l.length ? `<section class="sec"><div class="sec-h"><h2>Чий шлях дивимось? <small>усі випуски по порядку</small></h2></div><div class="td-wrap"><button class="td-ar l" data-td="-1" aria-label="Гортати назад" hidden>‹</button><button class="td-ar r" data-td="1" aria-label="Гортати далі" hidden>›</button><div class="td-list pt-ws">${l.join('')}</div></div></section>` : '';
}
/* ---------- Сюжети (В6) ----------
   #st-<id> — сторінка сюжету, #sv-<id>-<id випуску> — випуск у режимі сюжету (та сама смужка й «Переглянуто. Далі», що в шляху рестлера).
   Дані: js/stories-data.js, поверх — правки з адмінки (CAT.stories). saved.stories: id → { v — де зупинились, at }. id — без дефісів */
const ST_BASE = window.STORY_DATA || {}, STORIES = { ...ST_BASE }, ST_MIN = 3, stCache = {};
for (const id in CAT.stories || {}) STORIES[id] = { ...(ST_BASE[id] || {}), ...CAT.stories[id] };   // в адмінці зберігаються лише змінені поля: решта й далі оновлюється з коду
const storyHash = id => '#st-' + id, storyVHash = (id, v) => `#sv-${id}-${v._id}`;
const storyList = id => stCache[id] ||= ((STORIES[id] || {}).eps || []).map(e => VIDEOS.find(v => v._id === e)).filter(Boolean);
const storyShown = id => { const s = STORIES[id]; return !!s && (!!s.ok || isAdmin()) && storyList(id).length >= ST_MIN; };
const storyPic = id => { const L = storyList(id); return L.find(v => v._id === STORIES[id].pic) || L[0]; };   // без вибору — перший випуск сюжету
/* Картинка сюжету: своя (img — posters/stories/…, вантажиться в редакторі сюжету), а нема чи не відкрилась — обкладинка випуску.
   Адмін бачить щойно завантажену одразу з GitHub: сайт оновлюється за хвилину-дві */
function storyPicHTML(id) {
  const s = STORIES[id], v = storyPic(id); if (!s.img) return posterHTML(v);
  const A = isAdmin() && adminCfg(), rest = [A && `https://raw.githubusercontent.com/${A.repo}/${A.branch}/${s.img}`, ...(shareInfo('#v-' + v._id) || { imgs: [] }).imgs].filter(Boolean);
  return `<img src="${esc(s.img)}" alt="" loading="lazy" data-alt="${esc(rest.join('|'))}" data-fb="${esc(`<div class="ph" style="background:${grad(s.t)}">${esc(s.t)}</div>`)}" onload="posterFit(this)" onerror="posterNext(this)">`;
}
// своя картинка з телефона чи ПК → 16:9 (зайве обрізається по краях), до 1280×720, WebP (де браузер не вміє — JPEG)
async function storyImage(file) {
  const u = URL.createObjectURL(file), i = new Image(); i.src = u; try { await i.decode(); } catch (e) { throw new Error('Не вдалося відкрити цю картинку. Спробуй JPG, PNG або WebP.'); }
  const W = i.naturalWidth, H = i.naturalHeight, w = Math.min(W, H * 16 / 9), h = w * 9 / 16, c = document.createElement('canvas'); c.width = Math.round(Math.min(1280, w)); c.height = Math.round(c.width * 9 / 16);
  const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, (W - w) / 2, (H - h) / 2, w, h, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
  let url = c.toDataURL('image/webp', .88), webp = url.startsWith('data:image/webp'); if (!webp) url = c.toDataURL('image/jpeg', .9);
  return { url, ext: webp ? 'webp' : 'jpg', small: w < 640 };
}
async function putImage(path, url, message) {
  const A = adminCfg(), r = await fetch(`https://api.github.com/repos/${A.repo}/contents/${path}`, { method: 'PUT', headers: { ...ghHead(A), 'Content-Type': 'application/json' }, body: JSON.stringify({ message, content: url.split(',')[1], branch: A.branch }) });
  if (!r.ok) throw new Error(r.status === 401 ? 'Ключ недійсний або прострочений.' : `Картинку не збережено: GitHub відповів ${r.status}.`);
}
const storyNext = id => nextIn(storyList(id), (saved.stories || {})[id]);
const storyDraft = id => STORIES[id].ok ? '' : ' <span class="tag draftt" title="Бачать лише адміни">ЧЕРНЕТКА</span>';
// заради чого випуск у сюжеті: рядок карду (матч або промо, бекстейдж). Спершу — з головним героєм (перший у who), далі — де героїв більше; матч важливіший за сегмент
function storyMatch(v, who) {
  let best = '', top = 0; if (cardHidden(v)) return '';
  for (const s of v.segments || []) {
    const m = IS_MATCH.test(s) && !NOT_MATCH.test(s), K = m ? segKeys(s, v) : [...s.matchAll(TAG_RE)].map(x => WKEY[aliasLow(tagFor(x[1], v))]), n = who.filter(k => K.includes(k)).length; if (!n || K.length > 12 || m && n < 2 && !K.includes(who[0])) continue;
    const r = m && n < 2 ? 1 : (K.includes(who[0]) ? 100 : 0) + (m ? 50 : 0) + n; if (r >= top + (m ? 0 : 1)) { top = r; best = m ? segShort(s) : plainText(s.replace(TIME_RE, ''), v); }
  }
  return best;
}
function openStory(id) {
  current = null; curPath = null; const s = STORIES[id], L = storyList(id), n = L.filter(isWatched).length, nx = storyNext(id), st = (saved.stories || {})[id], at = nx ? L.indexOf(nx) : L.length;
  gcHit('/story/' + id, 'Сюжет: ' + s.t);
  const play = '<svg width="20" height="20" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  detail.innerHTML = `<div class="panel sy"><button class="close" aria-label="Закрити">×</button><div class="sy-top"><div class="sy-pic">${storyPicHTML(id)}</div>
      <div class="sy-h"><div class="t-sub">Сюжет · ${L.length} ${pEp(L.length)}${storyDraft(id)}</div><h1 class="t-name">${esc(s.t)}</h1><p>${esc(s.i || '')}</p></div></div>
    <div class="body"><div class="pt-n"><span>Переглянуто <b>${n}</b> із ${L.length}</span><span>${Math.round(n / L.length * 100)} %</span></div>${pathBar(n, L.length)}
      <div class="sy-go">${nx ? `<a class="pt-go" href="${esc(storyVHash(id, nx))}"><span class="pt-gp">${posterHTML(nx)}</span><span class="pt-gt"><small>${n || st ? 'Далі за сюжетом' : 'Почни з цього'} · ${at + 1} із ${L.length}</small><b>${esc(nx.title)}</b><small>${vDate(nx)}</small></span><span class="pt-gb">${play}${n || st ? 'Продовжити' : 'Почати'}</span></a>` : '<div class="muted-note">✓ Сюжет переглянуто повністю.</div>'}</div>
      <ul class="apps sy-l">${L.map((v, i) => { const w = isWatched(v), h = esc(storyVHash(id, v)), m = w || i <= at ? storyMatch(v, s.who || []) : '';   // матчі попереду не показуємо: вони видають, куди йде сюжет
        return `<li class="ap pt-i${w ? ' seen' : ''}${v === nx ? ' cur' : ''}"><a class="ap-p" href="${h}" tabindex="-1" aria-hidden="true">${posterHTML(v)}${w ? '<span class="pt-ok">✓</span>' : ''}</a><div class="ap-b"><a class="ep" href="${h}"><span>${v === nx ? '<i class="pt-now">Далі</i>' : ''}${i + 1}. ${titleHTML(v)}</span><small>${vDate(v)}${isFree(v) ? ' · <b class="sy-f">FREE</b>' : ''}</small></a>${m ? `<div class="line"><span class="txt">${esc(m)}</span></div>` : ''}</div></li>`; }).join('')}</ul>
      <div class="actions">${shareBtnHTML(storyHash(id), 'Сюжет: ' + s.t, 'alt')}${st ? `<button type="button" class="alt" data-stdel="${esc(id)}">Прибрати з «Дивишся по порядку»</button>` : ''}${isAdmin() ? `<a class="alt adm-edit" href="#edit-st-${esc(id)}">✏️ Редагувати сюжет і картинку</a>` : ''}</div></div></div>`;
  showOverlay();
}
function storiesHomeHTML() {
  const l = Object.keys(STORIES).filter(storyShown).map(id => { const L = storyList(id), n = L.filter(isWatched).length;
    return `<a class="sy-w" href="${esc(storyHash(id))}"><div class="sy-pic">${storyPicHTML(id)}</div><b>${esc(STORIES[id].t)}</b><small>${n ? `переглянуто ${n} із ${L.length}` : `${L.length} ${pEp(L.length)}`}${storyDraft(id)}</small>${n ? pathBar(n, L.length) : ''}</a>`; });
  return l.length ? `<section class="sec"><div class="sec-h"><h2>Сюжети <small>історії від початку до кінця</small></h2></div><div class="td-wrap"><button class="td-ar l" data-td="-1" aria-label="Гортати назад" hidden>‹</button><button class="td-ar r" data-td="1" aria-label="Гортати далі" hidden>›</button><div class="td-list sy-ws">${l.join('')}</div></div></section>` : '';
}
function openStoryEditor(id) {
  current = null; const isNew = id === 'new'; if (isNew) id = 's' + Date.now().toString(36); const s = STORIES[id] || {}; if (!isNew && !STORIES[id]) { location.hash = '#admin'; return; }
  let E = [...(s.eps || [])], pic = s.pic || '', img = s.img || '', own = null;   // own — нова картинка, ще не збережена
  const vid = e => VIDEOS.find(v => v._id === e), lab = v => `${vDate(v)} · ${v.title}`, all = [...VIDEOS].sort((a, b) => byDate(b, a));
  detail.innerHTML = `<div class="panel"><div class="t-head"><div class="t-icon">📕</div><div class="t-name">${isNew ? 'Новий сюжет' : 'Сюжет: ' + esc(s.t)}</div><div class="t-sub">Глядачі бачать лише затверджений, від ${ST_MIN} випусків</div><button class="close" aria-label="Закрити">×</button></div>
    <div class="body imp"><label class="imp-chk"><input type="checkbox" id="esOk" ${s.ok ? 'checked' : ''}> Затверджено — показувати всім</label>
      <label>Назва<input id="esT" value="${esc(s.t || '')}"></label><label>Вступ — одне-два речення, без результатів<textarea id="esI" rows="3">${esc(s.i || '')}</textarea></label>
      <label>Про кого — імена через кому<input id="esW" value="${esc((s.who || []).map(k => (WRESTLERS[k] || {}).name || k).join(', '))}"></label><div class="d-h">Картинка сюжету</div><div class="sy-pic sy-ed" id="esPic"></div>
      <div class="adm-btns"><button type="button" class="watch" id="esUp"></button><button type="button" class="alt" id="esNoImg">Прибрати свою картинку</button></div><input type="file" id="esFile" accept="image/*" hidden>
      <div class="d-hint">Найкраще 1280×720. Інша форма — зайве обріжеться по краях. Без своєї картинки стоїть обкладинка першого випуску.</div>
      <label>Якщо своєї картинки нема — обкладинка випуску<select id="esP"></select></label><div id="esList"></div>
      <label>Знайти випуск, щоб додати<input id="esQ" placeholder="SmackDown 10.02.2023"></label><div id="esRes"></div>
      <div class="adm-btns"><button class="watch" id="esSave">💾 Зберегти</button></div><div id="esMsg" hidden></div></div></div>`;
  showOverlay();
  const face = () => { const v = vid(pic) || vid(E[0]), has = own || img; $('esPic').innerHTML = own ? `<img src="${own.url}" alt="">` : img ? storyPicHTML(id) : v ? posterHTML(v) : ''; $('esUp').textContent = has ? '🖼 Замінити картинку' : '🖼 Поставити свою картинку'; $('esNoImg').hidden = !has; };
  const draw = () => { if (!E.includes(pic)) pic = '';
    $('esList').innerHTML = E.map((e, i) => `<div class="adm-row"><span>${i + 1}. ${esc(vid(e) ? lab(vid(e)) : e + ' — випуску нема')}</span><button type="button" class="tool" data-esu="${i}" aria-label="Вище"${i ? '' : ' disabled'}>↑</button><button type="button" class="tool" data-esd="${i}" aria-label="Нижче"${i < E.length - 1 ? '' : ' disabled'}>↓</button><button type="button" class="adm-x" data-esx="${i}" title="Прибрати">✕</button></div>`).join('') || '<div class="d-hint">Випусків ще нема</div>';
    $('esP').innerHTML = `<option value="">Перший випуск сюжету</option>` + E.filter(vid).map(e => `<option value="${esc(e)}"${e === pic ? ' selected' : ''}>${esc(lab(vid(e)))}</option>`).join(''); face(); };
  const find = () => { const q = $('esQ').value.trim(); $('esRes').innerHTML = q.length < 2 ? '' : all.filter(v => !E.includes(v._id) && qMatch(videoHay(v) + ' ' + vDate(v), q)).slice(0, 8).map(v => `<div class="adm-row"><span>${esc(lab(v))}</span><button type="button" class="tool" data-esa="${esc(v._id)}">➕ Додати</button></div>`).join('') || '<div class="d-hint">Нічого не знайшлося</div>'; };
  $('esQ').oninput = find; $('esP').onchange = e => { pic = e.target.value; face(); }; $('esUp').onclick = () => $('esFile').click();
  $('esFile').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { own = await storyImage(f); $('esMsg').hidden = true; if (own.small) admMsg($('esMsg'), 'wait', 'Картинка дрібна: на великому екрані буде розмита.'); face(); } catch (x) { admMsg($('esMsg'), 'err', esc(x.message)); } e.target.value = ''; };
  $('esNoImg').onclick = () => { own = null; img = ''; face(); };
  detail.querySelector('.body').onclick = e => { const b = e.target.closest('button'); if (!b) return; const D = b.dataset;
    if (D.esx) { E.splice(+D.esx, 1); draw(); } else if (D.esu || D.esd) { const i = +(D.esu || D.esd), j = D.esu ? i - 1 : i + 1; [E[i], E[j]] = [E[j], E[i]]; draw(); }
    else if (D.esa) { const v = vid(D.esa); let i = E.findIndex(x => vid(x) && byDate(vid(x), v) > 0); if (i < 0) i = E.length; E.splice(i, 0, v._id); draw(); find(); } };
  $('esSave').onclick = () => { const t = $('esT').value.trim(), names = $('esW').value.split(',').map(x => x.trim()).filter(Boolean), key = n => Object.keys(WRESTLERS).find(k => WRESTLERS[k].name.toLowerCase() === n.toLowerCase()) || WKEY[aliasLow(n.replace(/[^\p{L}\p{N}]/gu, ''))], bad = names.filter(n => !key(n));
    if (!t || E.length < ST_MIN || bad.length) return admMsg($('esMsg'), 'err', !t ? 'Впиши назву.' : bad.length ? 'Нема профілю: ' + esc(bad.join(', ')) : `Треба щонайменше ${ST_MIN} випуски.`);
    if (own) img = `posters/stories/${id}-${Date.now().toString(36)}.${own.ext}`;
    const o = { ok: $('esOk').checked ? 1 : 0, t, i: $('esI').value.trim(), who: names.map(key), pic, img, eps: E }, base = ST_BASE[id], up = own;
    for (const k of ['pic', 'img']) if (!o[k] && !(base && base[k])) delete o[k];
    if (base) for (const k in o) if (JSON.stringify(o[k]) === JSON.stringify(base[k])) delete o[k];   // лише змінене: випуски, додані згодом у коді, не загубляться
    runSave($('esSave'), $('esMsg'), d => { d.stories ||= {}; if (Object.keys(o).length) d.stories[id] = o; else delete d.stories[id]; }, `Каталог: сюжет — ${t}`, storyHash(id),
      () => { STORIES[id] = { ...(base || {}), ...o }; delete stCache[id]; return savePage(id, { title: t }, storyHash(id)); }, up && (() => putImage(img, up.url, `Картинка сюжету: ${t}`))); };
  draw();
}
/* ---------- Списки «Найкращі матчі» (Ї9) ----------
   #best-<Ключ>[-r] — сторінка списку (r — найвищі оцінки спочатку). Дані: js/best-data.js (чернетка, робить tools/best/best.py), поверх — правки з адмінки (CAT.best).
   Запис: [id випуску, [ключі учасників], 'L' — наша оцінка | 'C' — класика | 'V' — глядачі, наша оцінка (для 'L')]. Матч шукаємо за випуском і учасниками, а не за номером рядка.
   ok — власник затвердив; без ok список бачать лише адміни. Глядачам — лише списки від BEST_MIN матчів */
const BEST = { ...(window.BEST_LISTS || {}), ...(CAT.best || {}) }, BEST_MIN = 7, BEST_R = 3.8;
const bestHash = (k, r) => `#best-${k}${r ? '-r' : ''}`;
const segKeys = (s, v) => cardSides(s, v).flat().map(l => WKEY[l] || l);
function findMatch(v, keys) {                // → номер рядка в карді або -1
  let best = -1, top = Math.min(2, keys.length) - 1;
  (v.segments || []).forEach((s, i) => { if (!IS_MATCH.test(s) || NOT_MATCH.test(s)) return; const K = segKeys(s, v), n = keys.filter(k => K.includes(k)).length; if (n > top) { top = n; best = i; } });
  return best;
}
const bestCache = {};
function bestRows(key) {
  return bestCache[key] ||= ((BEST[key] || {}).m || []).map(([id, keys, src, own]) => {
    const v = VIDEOS.find(x => x._id === id); if (!v) return null;
    const near = n => { const K = uaKeys(n); return keys.filter(k => K.includes(k)).length >= Math.min(2, keys.length); };
    const x = wrestlerMatches(key).find(x => near(x.n) && episodeFor(x.d, x.n) === v), i = findMatch(v, keys);
    const L = i < 0 ? matchList(v) : [], j = i < 0 ? L.findIndex(m => near(m[0])) : i;
    return { v, i: j, src, own: own || null, r: x ? x.r : null, keys, text: i >= 0 ? v.segments[i].replace(TIME_RE, '') : j >= 0 ? L[j][0] : keys.map(nameLabel).join(' vs '), ua: i < 0 };
  }).filter(Boolean);
}
const bestShown = key => { const b = BEST[key]; return !!b && !!WRESTLERS[key] && (b.ok || isAdmin()) && bestRows(key).length >= BEST_MIN; };
const bestDraft = key => BEST[key].ok ? '' : '<span class="tag draftt" title="Бачать лише адміни">ЧЕРНЕТКА</span>';
const bestDone = R => R.filter(x => isWatched(x.v)).length;
function bestCard(x, key) {
  const { v } = x, P = matchParts(x.text), plain = t => (x.ua ? linkUA(t) : withNames(t, v)).replace(/<[^>]+>/g, ''), low = t => x.ua ? uaKeys(t).map(k => k.toLowerCase()) : cardSides(t, v)[0] || [];
  const mine = S => low(S.main).some(l => WKEY[l] === key), side = P ? [...P.sides].sort((a, b) => mine(b) - mine(a)) : [];
  const face = l => { const k = WKEY[l]; return `<span class="mc-f">${avatarHTML(PEOPLE[l] || { low: l, raw: k || l, apps: [] }, nameLabel(k || l), k && photoAt(k, v.date))}</span>`; };
  const F = side.flatMap(S => low(S.main).slice(0, side.length > 2 ? 1 : 2)), names = side.map(S => plain(S.team || S.main)), many = names.length > 4;
  const tt = x.ua ? null : titleOf(x.text, v);
  return `<a class="bm-i${isWatched(v) ? ' seen' : ''}${tt != null ? ' ttl' : ''}" href="#v-${esc(v._id)}" data-jump="${esc(v._id)}~${x.i}">
    <div class="bm-p">${posterHTML(v)}<span class="bm-b">${x.own ? `<i title="Наша оцінка матчу">★ ${x.own} наша</i>` : ''}${x.r >= BEST_R ? `<i class="v" title="Оцінка глядачів каналу">★ ${fmtR(x.r)} глядачі</i>` : ''}</span>${isWatched(v) ? '<span class="bm-s">✓ Переглянуто</span>' : ''}</div>
    <div class="bm-t"><span class="mc-fs" aria-hidden="true">${F.slice(0, 4).map(face).join('')}${F.length > 4 ? `<span class="mc-f mc-x">+${F.length - 4}</span>` : ''}</span>
      <b>${P ? names.slice(0, many ? 3 : 4).join(' <u>vs</u> ') + (many ? ` <u>і ще ${names.length - 3}</u>` : '') : plain(x.text)}</b>
      ${P && P.type ? `<small class="bm-ty">${tt ? beltIcon(tt, v.date) : ''}${plain(P.type)}</small>` : ''}<small>${titleHTML(v)} · ${vDate(v)}</small></div></a>`;
}
let bestPos = {}, jump = null;               // де були у списку; до якого матчу прокрутити випуск
function openBest(p, byR) {
  const key = WKEY[p.low], name = nameLabel(p.raw), R = bestRows(key), n = bestDone(R), h = location.hash;
  current = null; curPath = null; gcHit('/best/' + key, 'Найкращі матчі: ' + name);
  const L = byR ? [...R].sort((a, b) => Math.max(b.own || 0, b.r || 0) - Math.max(a.own || 0, a.r || 0) || (b.own || 0) - (a.own || 0)) : R;
  detail.innerHTML = `<div class="panel bm"><div class="t-head bm-h"><a class="avatar" href="#w-${esc(key)}">${avatarHTML(p, name)}</a><div><div class="t-sub">Найкращі матчі ${bestDraft(key)}</div><h1 class="t-name">${esc(name)}</h1>
      <div class="bm-n">${n} із ${R.length} переглянуто</div>${pathBar(n, R.length)}</div><button class="close" aria-label="Закрити">×</button></div>
    <div class="body"><div class="bm-top"><nav class="seg-sw" aria-label="Порядок">${[['За роками', false], ['Найвищі оцінки', true]].map(([t, r]) => `<a href="${esc(bestHash(key, r))}"${r === !!byR ? ' aria-current="true"' : ''}>${t}</a>`).join('')}</nav>${shareBtnHTML(bestHash(key), 'Найкращі матчі: ' + name, 'tool')}</div>
      <div class="bm-g">${L.map(x => bestCard(x, key)).join('')}</div>
      ${isAdmin() ? `<a class="alt adm-edit" href="#edit-b-${esc(key)}">✏️ Редагувати список</a>` : ''}</div></div>`;
  showOverlay(); if (bestPos[h]) { detail.scrollTop = bestPos[h]; delete bestPos[h]; }
}
function doJump(v) {
  if (!jump) return; const [id, i] = jump; jump = null; if (id !== v._id) return;
  const li = detail.querySelector(`#cardBox li[data-i="${i}"]`); if (!li) return;
  li.classList.add('hit'); requestAnimationFrame(() => li.scrollIntoView({ block: 'center' }));
}
detail.addEventListener('click', e => { const a = e.target.closest('a[data-jump]'); if (!a) return; bestPos[location.hash] = detail.scrollTop; const s = a.dataset.jump, k = s.lastIndexOf('~'); jump = [s.slice(0, k), s.slice(k + 1)]; });
function bestHomeHTML() {
  const l = Object.keys(BEST).filter(bestShown).map(k => { const R = bestRows(k), n = bestDone(R), nm = WRESTLERS[k].name;
    return `<a class="bm-w${tierCls(PEOPLE[k.toLowerCase()] || { low: k.toLowerCase() })}" href="${esc(bestHash(k))}"><div class="avatar">${avatarHTML(PEOPLE[k.toLowerCase()] || { low: k.toLowerCase(), raw: k, apps: [] }, nm)}</div><b>${esc(nm)}</b><small>${R.length} ${pMatch(R.length)}${n ? ` · ${n} ✓` : ''}</small>${bestDraft(k)}</a>`; });
  return l.length ? `<section class="sec"><div class="sec-h"><h2>Найкращі матчі</h2></div><div class="td-wrap"><button class="td-ar l" data-td="-1" aria-label="Гортати назад" hidden>‹</button><button class="td-ar r" data-td="1" aria-label="Гортати далі" hidden>›</button><div class="td-list bm-ws">${l.join('')}</div></div></section>` : '';
}
// матчі, які глядачі оцінили на 3.8 і вище, а в списку їх нема, — власникові як пропозиція
const bestIdeas = key => wrestlerMatches(key).filter(x => x.r >= BEST_R).map(x => { const v = episodeFor(x.d, x.n); return v && { v, keys: uaKeys(x.n), r: x.r, n: x.n }; })
  .filter(x => x && !((BEST[key] || {}).m || []).some(m => m[0] === x.v._id && x.keys.filter(k => m[1].includes(k)).length >= Math.min(2, x.keys.length)));
const bestKeys = (key, K) => [key, ...K.filter(k => k !== key)].slice(0, 4);
function openBestEditor(key) {
  current = null; const w = WRESTLERS[key], p = PEOPLE[key.toLowerCase()]; if (!w || !p) { location.hash = '#admin'; return; }
  let L = ((BEST[key] || {}).m || []).map(x => [...x]); const label = ([id, K]) => { const v = VIDEOS.find(x => x._id === id), i = v ? findMatch(v, K) : -1; return `${v ? vDate(v) + ' · ' + v.title : id} — ${i >= 0 ? (P => P ? P.sides.map(S => withNames(S.team || S.main, v).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'")).join(' vs ') : '')(matchParts(v.segments[i].replace(TIME_RE, ''))) : K.map(nameLabel).join(', ')}`; };
  const A = appsOf(p).filter(a => a.match && cardSides(a.text, a.v).length > 1), I = bestIdeas(key), date = id => (VIDEOS.find(x => x._id === id) || {}).date || '';
  detail.innerHTML = `<div class="panel"><div class="t-head"><div class="t-icon">🔥</div><div class="t-name">Найкращі матчі: ${esc(w.name)}</div><div class="t-sub">Глядачі бачать список від ${BEST_MIN} матчів і лише затверджений</div><button class="close" aria-label="Закрити">×</button></div>
    <div class="body imp"><label class="imp-chk"><input type="checkbox" id="ebOk" ${(BEST[key] || {}).ok ? 'checked' : ''}> Затверджено — показувати всім</label><div id="ebList"></div>
      <label>Додати матч із наших випусків<select id="ebAdd"><option value="">— вибери —</option>${A.map((a, i) => `<option value="${i}">${esc(`${fmtDate(a.v.date)} · ${a.v.title} — ${a.text}`.slice(0, 170))}</option>`).join('')}</select></label>
      ${I.length ? `<div class="d-h">Пропозиції: глядачі поставили ${BEST_R} і вище</div>${I.map((x, i) => `<div class="adm-row"><span>★ ${fmtR(x.r)} · ${esc(vDate(x.v))} · ${esc(x.n)}</span><button type="button" class="tool" data-ebi="${i}">➕ Додати</button></div>`).join('')}` : ''}
      <div class="adm-btns"><button class="watch" id="ebSave">💾 Зберегти</button></div><div id="ebMsg" hidden></div></div></div>`;
  showOverlay();
  const draw = () => { $('ebList').innerHTML = L.map((x, i) => `<div class="adm-row"><span>${i + 1}. ${esc(label(x))}${x[3] ? ` · наша ${x[3]}` : ''}</span><button type="button" class="tool" data-ebu="${i}" aria-label="Вище"${i ? '' : ' disabled'}>↑</button><button type="button" class="tool" data-ebd="${i}" aria-label="Нижче"${i < L.length - 1 ? '' : ' disabled'}>↓</button><button type="button" class="adm-x" data-ebx="${i}" title="Прибрати">✕</button></div>`).join('') || '<div class="d-hint">Список порожній</div>'; };
  const add = (id, K, src) => { K = bestKeys(key, K); if (L.some(x => x[0] === id && x[1].join() === K.join())) return; let i = L.findIndex(x => date(x[0]) > date(id)); if (i < 0) i = L.length; L.splice(i, 0, [id, K, src]); draw(); };
  $('ebAdd').onchange = e => { const a = A[+e.target.value]; if (e.target.value !== '' && a) add(a.v._id, segKeys(a.text, a.v), 'C'); e.target.value = ''; };
  detail.querySelector('.body').onclick = e => { const b = e.target.closest('button'); if (!b) return; const D = b.dataset;
    if (D.ebx) { L.splice(+D.ebx, 1); draw(); } else if (D.ebu || D.ebd) { const i = +(D.ebu || D.ebd), j = D.ebu ? i - 1 : i + 1; [L[i], L[j]] = [L[j], L[i]]; draw(); }
    else if (D.ebi) { const x = I[+D.ebi]; add(x.v._id, x.keys, 'V'); b.disabled = true; } };
  $('ebSave').onclick = () => { const o = { ok: $('ebOk').checked ? 1 : 0, m: L }; runSave($('ebSave'), $('ebMsg'), d => { (d.best ||= {})[key] = o; }, `Каталог: найкращі матчі — ${w.name}`, bestHash(key)); };
  draw();
}
function neighbours(v) {
  const x = pathInfo(v); if (x) return { prev: x.L[x.i - 1], next: x.next };
  const all = [...VIDEOS].sort((a, b) => byDate(a, b) || a.title.localeCompare(b.title));
  const i = all.indexOf(v);
  return { prev: all[i - 1], next: all[i + 1] };
}
/* «Те саме шоу»: Raw → Raw, Dynamite → Dynamite, PLE → PLE; безкоштовні RAW / SmackDown — разом із платними.
   Спецвипуски — лише серії («Шлях до Реслманії», «Хто вбив WCW?»). Нема серії — повертає null, другої пари кнопок не буде */
const specStem = t => t.split(/\s[—–-]\s|\s*\(|\s*\d{4}/)[0].trim();
function seriesOf(v) {
  const c = (v.category === FREE_CAT && freeShowCat(v)) || v.category, t = v.title || '';
  if (c === 'AEW') {
    if (isPPV(v)) return 'PPV AEW';
    const m = t.match(/^(Dynamite|Collision|Rampage|Кагумага)/i);
    return m ? m[1] : /^(Fyter Fest|Blood & Guts)/i.test(t) ? 'Dynamite' : null;     // тематичні випуски Dynamite
  }
  if (c === 'Спецвипуски') return specStem(t) || null;
  return c && c !== FREE_CAT ? c : null;
}
function seriesNear(v) {
  const s = seriesOf(v); if (!s || pathInfo(v)) return null;
  const l = VIDEOS.filter(x => seriesOf(x) === s).sort((a, b) => byDate(a, b) || a.title.localeCompare(b.title, 'uk', { numeric: true })), i = l.indexOf(v);
  return l.length > 1 ? { name: s, prev: l[i - 1], next: l[i + 1] } : null;
}
function navRow(head, { prev, next }, kind) {
  if (!prev && !next) return '';
  return `<div class="nav-h">${head}</div><div class="nav">
    ${prev ? `<a href="#v-${esc(prev._id)}" data-nav="${kind}"><small><i>← Попередній</i> · <i>${vDate(prev)}</i></small><span>${titleHTML(prev)}</span></a>` : ''}
    ${next ? `<a class="next" href="#v-${esc(next._id)}" data-nav="${kind}"><small><i>${vDate(next)}</i> · <i>Наступний →</i></small><span>${titleHTML(next)}</span></a>` : ''}
  </div>`;
}
let current = null;
// кнопка бренду на сторінці випуску: [фон, колір тексту]; веде в каталог бренду
const BRAND_BTN = { Raw: ['#d42a2a', '#fff'], SmackDown: ['#2460dc', '#fff'], NXT: ['#f2c230', '#1d1600'], AEW: ['#121214', '#fff'], PLE: ['#8136d8', '#fff'] };
const brandBtnHTML = c => { const [bg, fg] = BRAND_BTN[c] || ['#4a4e5a', '#fff'];
  return `<button class="tag br" data-gocat="${esc(c)}" style="--b:${bg};--f:${fg}" title="Усі випуски: ${esc(c)}">${esc(c)} <i>›</i></button>`; };
// таймкодів ще немає — показуємо матчі цієї дати з бази оцінок
const cardBoxHTML = v => !(v.segments && v.segments.length) ? autoMatchesHTML(v) : `${cardHeadHTML(v, 'Що у випуску')}
    ${cardHidden(v) ? '<div class="d-hint">Кард сховано. Натисни на рядок, щоб відкрити лише його</div>' : v._tags.size ? '<div class="d-hint">Натисни на ім\'я, щоб відкрити сторінку рестлера</div>' : ''}
    ${segSwHTML(v)}<ul class="seg cards${saved.onlyMatches && segSwHTML(v) ? ' only' : ''}">${segmentsHTML(v.segments, cardHidden(v), v)}</ul>${hidBtnHTML(v)}`;
function autoMatchesHTML(v) {
  const list = matchList(v); if (!list.length) return '';
  const open = ratingsOpen(v), sp = cardHidden(v);
  return `${cardHeadHTML(v, 'Матчі випуску')}
    <div class="d-hint">Таймкоди ще не додані — список з бази оцінок глядачів${sp ? '. Натисни на рядок, щоб відкрити лише його' : ''}</div>
    <ul class="seg cards">${list.map((m, i) => { const P = matchParts(m[0]), star = `<span class="rt rt-chip mr ${tierOf(m[1] * 2)[1]} ${open ? '' : 'hid'}" title="Оцінка глядачів матчу">★ ${fmtR(m[1])}/5</span>`, num = `${plainCmp(m[0])}<span class="n">${i + 1}.</span>`;
      return P ? matchCardHTML(P, { date: v.date, link: linkUA, keys: x => uaKeys(x).map(k => k.toLowerCase()), num, star, i, cls: sp ? ' spoil' : '', type: P.type ? linkUA(P.type) : '' })
        : `<li class="match${sp ? ' spoil' : ''}" data-i="${i}">${num}<span class="txt">${linkUA(m[0])}${star}</span></li>`; }).join('')}</ul>`;
}
/* «Поділитися»: у Telegram — вікно вибору чату, у браузері — системне «Поділитися» або копія посилання */
const listCode = h => '#l-' + btoa(String.fromCharCode(...new TextEncoder().encode(h.split('?')[1] || ''))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const shareURL = h => SITE.miniApp ? SITE.miniApp + '?startapp=' + (h.startsWith('#videos') ? listCode(h) : h).slice(1).replace(/[^A-Za-z0-9_-]/g, '_') : location.origin + location.pathname + h;
const shareBtnHTML = (h, text, cls = 'mark share') => `<button class="${cls}" data-share="${esc(h)}" data-stext="${esc(text)}">↗ Поділитися</button>`;
/* Сторінки-прев'ю s/<код>.html: Telegram не виконує скриптів і не бачить, що після «#», тож обкладинку й назву бере звідси; людину сторінка одразу веде в застосунок.
   Робить їх tools/share_pages.py (notes), а для випуску, збереженого в адмінці, — savePage. Нема сторінки — звичайне посилання. */
const shareCode = h => h.slice(1).replace(/[^A-Za-z0-9_-]/g, '_');
function shareInfo(h, v) {                   // → { title, desc, imgs, wide } або null
  const m = h.match(/^#(v|w|best|p|st)-(.+)$/); if (!m) return null; const [, t, id] = m;
  if (t === 'st') { const s = STORIES[id], n = s && s.ok ? storyList(id).length : 0, c = n >= ST_MIN && shareInfo('#v-' + storyPic(id)._id); return c ? { title: 'Сюжет: ' + s.t, desc: `${n} ${pEp(n)} по порядку. ${s.i || ''}`.trim(), imgs: [s.img, ...c.imgs].filter(Boolean), wide: true } : null; }
  if (t === 'v') { v = v || VIDEOS.find(x => x._id === id); if (!v || v.draft) return null;
    const auto = !v.poster || v.poster.startsWith(POSTER_AUTO_DIR);
    return { title: v.title, desc: [v.category, vDate(v), hostsOf(v).length && 'Озвучення: ' + hostsOf(v).join(', ')].filter(Boolean).join(' · '), imgs: [...(auto ? datePosters(v) : []), v.poster].filter(Boolean), wide: true }; }
  const k = WKEY[id.toLowerCase()], w = WRESTLERS[k]; if (!w) return null; const imgs = [w.photo].filter(Boolean);
  if (t === 'w') return { title: w.name, desc: 'Профіль, титули й усі випуски — ' + SITE.name, imgs };
  if (t === 'p') return { title: 'Дивитися по порядку: ' + w.name, desc: 'Усі появи в каталозі від першої до останньої', imgs };
  const n = BEST[k] && BEST[k].ok ? bestRows(k).length : 0; return n >= BEST_MIN ? { title: 'Найкращі матчі: ' + w.name, desc: `${n} ${pMatch(n)} — з випусками, які можна подивитися`, imgs } : null;
}
function sharePage(h, x, img) {              // img — картинка, яка точно є (або '')
  const app = shareURL(h), site = SITE.url + h, pic = new URL(img || 'posters/site/preview.jpg', SITE.url).href, T = esc(x.title), D = esc(x.desc), wide = x.wide || !img;
  return `<!DOCTYPE html>
<html lang="uk"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>${T}</title><meta name="description" content="${D}">
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(SITE.name)}"><meta property="og:title" content="${T}"><meta property="og:description" content="${D}"><meta property="og:image" content="${esc(pic)}"><meta name="twitter:card" content="${wide ? 'summary_large_image' : 'summary'}">
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;justify-items:center;gap:14px;padding:20px;box-sizing:border-box;background:#0e0f13;color:#fff;font:16px/1.4 system-ui,sans-serif;text-align:center}img{max-width:min(100%,480px);max-height:50vh;border-radius:14px}h1{font-size:22px;margin:0}p{margin:0;color:#aaa}a{color:#fff;text-decoration:none;padding:13px 24px;border-radius:99px;background:#d42a2a;font-weight:700}a+a{background:#2a2c34}</style></head>
<body><img src="${esc(pic)}" alt="" referrerpolicy="no-referrer"><h1>${T}</h1><p>${D}</p><a href="${esc(app)}">Відкрити в Telegram</a><a href="${esc(site)}">Відкрити на сайті</a>
<script>location.href=${JSON.stringify(app)}</script></body></html>
`;
}
async function shareLink(h) {              // на телефоні — завжди t.me, без адреси github.io (прохання власника, 31.12.2026); обкладинки в повідомленні тоді нема
  const url = shareURL(h); if (PHONE.matches || !MOUSE.matches || !shareInfo(h) || !/^https?:$/.test(location.protocol)) return url;
  const p = 's/' + shareCode(h) + '.html';
  try { const c = new AbortController(), t = setTimeout(() => c.abort(), 1500), r = await fetch(p, { method: 'HEAD', signal: c.signal }); clearTimeout(t); return r.ok ? SITE.url + p : url; } catch (e) { return url; }
}
async function savePage(id, o, h = '#v-' + id) {             // адмінка: прев'ю щойно збереженого випуску чи сюжету; не вийшло — не біда, зробить share_pages.py
  const A = adminCfg(), x = shareInfo(h, { ...o, _id: id }); if (!x) return;
  let img = ''; for (const u of x.imgs) { if (/^https?:|^posters\/stories\//.test(u)) { img = u; break; } try { if ((await fetch(u, { method: 'HEAD' })).ok) { img = u; break; } } catch (e) {} }
  const url = `https://api.github.com/repos/${A.repo}/contents/s/${shareCode(h)}.html`, r = await fetch(`${url}?ref=${encodeURIComponent(A.branch)}&t=${Date.now()}`, { headers: ghHead(A), cache: 'no-store' });
  const j = r.ok ? await r.json() : {}, page = sharePage(h, x, img); if (j.content && b64dec(j.content) === page) return;
  await fetch(url, { method: 'PUT', headers: { ...ghHead(A), 'Content-Type': 'application/json' }, body: JSON.stringify({ message: `Прев'ю посилання: ${o.title}`, content: b64enc(page), branch: A.branch, ...(j.sha ? { sha: j.sha } : {}) }) });
}
async function doShare(b) {
  const url = await shareLink(b.dataset.share), text = b.dataset.stext || SITE.name;
  if (inTelegram) { tg.openTelegramLink('https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(text)); return; }
  if (navigator.share) { try { await navigator.share({ title: text, url }); } catch (e) {} return; }
  try { await navigator.clipboard.writeText(url); b.textContent = '✓ Посилання скопійовано'; setTimeout(() => { b.textContent = '↗ Поділитися'; }, 2500); }
  catch (e) { window.prompt('Посилання', url); }
}
const laterBtnHTML = v => `<button class="mark later ${isLater(v) ? 'on' : ''}" id="laterBtn">🔖 ${isLater(v) ? 'У списку' : 'Подивитися потім'}</button>`;
const is480 = l => /480p/i.test(l.label);
/* Вбудований плеєр Telegram — тільки для постів ПУБЛІЧНОГО каналу (t.me/назва/123); приватні t.me/c/… вбудувати не можна */
const tgPostId = s => { const m = String(s || '').trim().match(/^(?:https?:\/\/)?(?:t\.me\/|telegram\.me\/)?(?!c\/)([A-Za-z][A-Za-z0-9_]{3,})\/(\d+)\/?(?:\?.*)?$/); return m ? m[1] + '/' + m[2] : ''; };
const EMBED_ON = false;   // вимкнено: Telegram не програє у віджеті великі відео («Media is too big») — лише для коротких кліпів
const tgEmbedOf = v => EMBED_ON ? (tgPostId(v.embed) || tgPostId(v.link)) : '';
function mountTgEmbed(box, post) {
  box.innerHTML = '<div class="tg-load">Завантажуємо плеєр…</div>';
  const sc = document.createElement('script');
  sc.async = true; sc.src = 'https://telegram.org/js/telegram-widget.js?22';
  sc.dataset.telegramPost = post; sc.dataset.width = '100%'; sc.dataset.dark = '1'; sc.dataset.userpic = 'false';
  sc.onload = () => setTimeout(() => box.querySelector('.tg-load')?.remove(), 1500);
  box.appendChild(sc);
}
function openVideo(v) {
  current = v;
  gcHit('/v/' + v._id, v.title);
  const w = isWatched(v);
  const { prev, next } = neighbours(v), series = seriesNear(v);
  const hosts = hostsOf(v);
  detail.innerHTML = `
    <div class="panel">
      <div class="poster">
        ${posterHTML(v, true)}
        ${tgEmbedOf(v) ? `<button class="p-play p-embed" data-embed="${esc(tgEmbedOf(v))}" aria-label="Дивитися тут"><span>▶</span><small>Дивитися тут</small></button>`
          : `<a class="p-play" href="${esc(v.link)}" target="_blank" rel="noopener" aria-label="Дивитися в Telegram"><span>▶</span></a>`}
        <button class="close" aria-label="Закрити">×</button>
      </div>
      <div class="body">
        ${pathBarHTML(v)}
        <div class="d-top"><div class="d-title">${titleHTML(v)}</div>
          <button class="tool eye ${w ? 'seen' : ''}" id="markBtn" aria-pressed="${w}" aria-label="${w ? 'Переглянуто — зняти позначку' : 'Позначити переглянутим'}" title="${w ? 'Переглянуто — зняти позначку' : 'Позначити переглянутим'}">👁</button></div>
        ${v.subtitle ? `<div class="d-sub">${esc(v.subtitle)}</div>` : ''}
        <div class="d-meta">
          ${v.category === FREE_CAT && freeShowCat(v) ? brandBtnHTML(freeShowCat(v)) : ''}${v.category ? brandBtnHTML(v.category) : ''}${(v.freeLink || v.free480) && v.category !== FREE_CAT ? brandBtnHTML(FREE_CAT) : ''}
          ${v.draft ? '<span class="tag draftt" title="Бачать лише адміни">ЧЕРНЕТКА · лише для адмінів</span>' : isNew(v) ? '<span class="tag">НОВЕ</span>' : ''}
          ${isPPV(v) ? '<span class="tag ppvt" title="Pay-per-view">PPV</span>' : ''}
          ${v.pick ? '<span class="tag pick">🔥 Вибір авторів</span>' : ''}
          ${w ? '<span class="tag ok">✓ Переглянуто</span>' : ''}
          <span>${vDate(v)}</span>
          ${v.dur ? `<span>⏱ ${fmtDur(v.dur)}</span>` : ''}
        </div>
        ${showAwardsHTML(v)}
        ${(hosts.length || v.quality || v.age || placeOf(v)) ? `<dl class="info">
          ${placeOf(v) ? `<dt>Де</dt><dd>${placeHTML(placeOf(v))}</dd>` : ''}
          ${hosts.length ? `<dt>Ведучі</dt><dd>${hosts.map(h => esc(h)).join(', ')}</dd>` : ''}
          ${v.quality ? `<dt>Якість</dt><dd>${esc(v.quality)}</dd>` : ''}
          ${v.age ? `<dt>Вік</dt><dd>${esc(ageNorm(v.age))}${AGE_HINT[ageNorm(v.age)] ? ` <small style="opacity:.7">· ${AGE_HINT[ageNorm(v.age)]}</small>` : ''}</dd>` : ''}
        </dl>` : ''}
        <div class="actions">
          <div class="w-col">
            ${v.freeLink && v.category !== FREE_CAT ? `<div class="watch split">
              <a class="w-free" href="${esc(v.freeLink)}" target="_blank" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg>Дивитися безкоштовно</a>
              <span class="w-sl" aria-hidden="true">/</span>
              <a class="w-paid" href="${esc(v.link)}" target="_blank" rel="noopener">Дивитися в Бандерштаті</a>
            </div>` : `<a class="watch" href="${esc(v.link)}" target="_blank" rel="noopener">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg>
              Дивитися в Telegram
            </a>`}
            ${v.free480 ? `<a class="alt q480 free480" href="${esc(v.free480)}" target="_blank" rel="noopener">▶ 480p · безкоштовно</a>`
              : (v.extraLinks || []).filter(is480).map(l => `<a class="alt q480" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}
          </div>
          ${SITE.channel && (v.category !== FREE_CAT && !v.freeLink) ? `<a class="sub-hint" href="${esc(SITE.channel)}" target="_blank" rel="noopener" data-ext>Не відкривається? <b>Оформи підписку</b></a>` : ''}
          ${pathNextHTML(v)}
          <div class="two">${laterBtnHTML(v)}${shareBtnHTML('#v-' + v._id, v.title)}</div>
        </div>
        ${isAdmin() ? `<a class="alt adm-edit" href="#edit-v-${esc(v._id)}">✏️ Редагувати випуск</a>` : ''}
        ${(v.extraLinks || []).filter(l => !is480(l)).map(l => `<a class="alt" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}
        ${typeof v.pick === 'string' && v.pick ? `<div class="pick-note"><b>🔥 Автори радять:</b> ${withNames(v.pick, v)}</div>` : ''}
        ${ratingsHTML(v)}
        ${v.description ? `<div class="d-desc">${withNames(v.description, v)}</div>` : ''}
        <div id="cardBox">${cardBoxHTML(v)}</div>
        ${placeOf(v) ? countrymenHTML(placeOf(v).city) : ''}
        ${navRow(curPath ? `${curPath.st ? 'Сюжет' : 'По порядку'}: ${esc(cpName(curPath))}` : 'За датою · усі шоу', { prev, next }, 'date')}
        ${(prev || next) ? `<div class="swipe-hint">← гортай пальцем між випусками →</div>` : ''}
        ${series ? navRow(`Лише ${esc(series.name)}`, series, 'show') : ''}
      </div>
    </div>`;
  if (enterDir) { detail.querySelector('.panel').classList.add('in-' + enterDir); enterDir = ''; }
  showOverlay(); doJump(v);
}

/* ---------- Свайп між випусками (телефон) ---------- */
let enterDir = '';            // звідки «заїжджає» новий випуск: 'l' або 'r'
function goNeighbour(dir, kind) {   // dir: 'next' | 'prev'; kind 'show' — у межах того самого шоу
  if (!current) return false;
  const nb = (kind === 'show' ? seriesNear(current) || {} : neighbours(current))[dir];
  if (!nb) return false;
  enterDir = dir === 'next' ? 'r' : 'l';
  replacing = true;
  location.replace(curPath && pathInfo(nb) ? cpVHash(curPath, nb) : '#v-' + nb._id);
  return true;
}
(() => {
  let sx = 0, sy = 0, dx = 0, axis = '', panel = null;
  detail.addEventListener('touchstart', e => {
    if (!current || e.touches.length !== 1 || e.target.closest('input, textarea')) { axis = 'none'; return; }
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; axis = '';
    panel = detail.querySelector('.panel');
  }, { passive: true });
  detail.addEventListener('touchmove', e => {
    if (axis === 'none' || !panel) return;
    const x = e.touches[0].clientX - sx, y = e.touches[0].clientY - sy;
    if (!axis) { if (Math.abs(x) < 10 && Math.abs(y) < 10) return; axis = Math.abs(x) > Math.abs(y) * 1.2 ? 'x' : 'none'; }
    if (axis !== 'x') return;
    e.preventDefault();
    const nb = neighbours(current);
    const can = x < 0 ? nb.next : nb.prev;
    dx = can ? x : x * 0.25;                       // нема куди — пружинить
    panel.style.transition = 'none';
    panel.style.transform = `translateX(${dx}px) rotate(${dx / 60}deg)`;
    panel.style.opacity = String(1 - Math.min(Math.abs(dx) / 600, .4));
  }, { passive: false });
  detail.addEventListener('touchend', () => {
    if (axis !== 'x' || !panel) { axis = ''; return; }
    const p = panel; axis = ''; panel = null;
    const dir = dx < 0 ? 'next' : 'prev';
    if (Math.abs(dx) > 70 && neighbours(current)[dir]) {
      p.style.transition = 'transform .18s ease-in, opacity .18s';
      p.style.transform = `translateX(${dx < 0 ? -110 : 110}%)`;
      p.style.opacity = '0';
      setTimeout(() => goNeighbour(dir), 170);
    } else {
      p.style.transition = 'transform .25s cubic-bezier(.2,.9,.3,1.2), opacity .25s';
      p.style.transform = ''; p.style.opacity = '';
    }
  });
})();

/* ---------- Родина та зв'язки ----------
   Поле links: «Ім'я — хто; Ім'я — хто». Якщо зв'язок записано лише в одного, у другого він з'являється сам, у зворотному вигляді. */
const parseLinks = t => String(t || '').split(/[;\n]/).map(x => x.trim().match(/^(.+?)\s+[—–-]\s+(.+)$/)).filter(Boolean).map(m => ({ name: m[1].trim(), role: m[2].trim() }));
// роль → [зворотна, якщо друга людина чоловік; якщо жінка]
const REL_BACK = { 'батько': ['син', 'дочка'], 'мати': ['син', 'дочка'], 'син': ['батько', 'мати'], 'дочка': ['батько', 'мати'], 'брат': ['брат', 'сестра'], 'сестра': ['брат', 'сестра'],
  'брат-близнюк': ['брат-близнюк', 'сестра-близнючка'], 'сестра-близнючка': ['брат-близнюк', 'сестра-близнючка'], 'двоюрідний брат': ['двоюрідний брат', 'двоюрідна сестра'], 'двоюрідна сестра': ['двоюрідний брат', 'двоюрідна сестра'],
  'дядько': ['племінник', 'племінниця'], 'тітка': ['племінник', 'племінниця'], 'племінник': ['дядько', 'тітка'], 'племінниця': ['дядько', 'тітка'],
  'дід': ['онук', 'онука'], 'бабуся': ['онук', 'онука'], 'онук': ['дід', 'бабуся'], 'онука': ['дід', 'бабуся'], 'чоловік': ['чоловік', 'дружина'], 'дружина': ['чоловік', 'дружина'],
  'колишній чоловік': ['колишній чоловік', 'колишня дружина'], 'колишня дружина': ['колишній чоловік', 'колишня дружина'], 'колишній наречений': ['колишній наречений', 'колишня наречена'], 'колишня наречена': ['колишній наречений', 'колишня наречена'],
  'наречений': ['наречений', 'наречена'], 'наречена': ['наречений', 'наречена'], 'свояк': ['свояк', 'своячка'], 'своячка': ['свояк', 'своячка'],
  'тесть': ['зять', 'невістка'], 'теща': ['зять', 'невістка'], 'свекор': ['зять', 'невістка'], 'свекруха': ['зять', 'невістка'], 'зять': ['тесть', 'теща'], 'невістка': ['свекор', 'свекруха'] };
const REL_FEM = /(^|\s)(мати|дочка|сестра|тітка|племінниця|бабуся|онука|дружина|наречена|своячка|теща|свекруха|невістка|подруга)(?!\p{L})/iu;
let REL = null;                            // ключ → [{k, name, role}]
function relationsOf(key) {
  if (!REL) {
    REL = {}; const byName = {}, fem = new Set();
    for (const k in WRESTLERS) { byName[WRESTLERS[k].name.toLowerCase()] = k; if (/women|divas|knockouts/i.test(Object.keys({ ...WRESTLERS[k].titles, ...WRESTLERS[k].awards }).join())) fem.add(k); }
    const find = n => byName[n.toLowerCase()] || (x => WRESTLERS[x] ? x : null)(WKEY[aliasLow(n.replace(/[^\p{L}\p{N}]/gu, ''))]);
    for (const k in WRESTLERS) if (WRESTLERS[k].links) REL[k] = parseLinks(WRESTLERS[k].links).map(x => { const to = find(x.name); if (to && REL_FEM.test(x.role)) fem.add(to); return { ...x, k: to }; }).filter(x => x.k !== k);
    for (const k of Object.keys(REL)) for (const x of [...REL[k]]) {
      if (!x.k || (REL[x.k] || []).some(y => y.k === k)) continue;
      const m = x.role.match(/^([^(,]+?)(\s*[(,].*)?$/), b = m && REL_BACK[m[1].toLowerCase()];
      (REL[x.k] ||= []).push({ k, name: WRESTLERS[k].name, role: b ? b[fem.has(k) ? 1 : 0] + (m[2] || '') : x.role });
    }
  }
  return REL[key] || [];
}
function relationsHTML(key) {
  const l = relationsOf(key); if (!l.length) return '';
  return `<div class="d-h">Родина та зв'язки</div>
    <div class="rels">${l.map(x => { const p = x.k && PEOPLE[x.k.toLowerCase()], nm = p ? nameLabel(p.raw) : x.name;
      const body = `<div class="td-av">${p ? avatarHTML(p, nm) : `<div class="initials" style="background:linear-gradient(160deg,#24614a,#0b1d17)">${esc(initials(nm))}</div>`}</div><div><b>${esc(nm)}</b><small>${esc(x.role)}</small></div>`;
      return p ? `<a class="rel" href="#w-${esc(p.raw)}">${body}</a>` : `<div class="rel">${body}</div>`; }).join('')}</div>`;
}

/* «Земляки»: рестлери, родом з міста шоу (поле «Звідки»). Місто шоу — CITY (українською, en — англійські назви для пошуку),
   «Звідки» — англійською («Minneapolis, Minnesota, USA»): місто має бути серед en-назв, а штат / країна — збігатися з CITY.reg через PLACE_UA. */
let HOME_REG = null;                        // штати / країни — те, що в «Звідки» стоїть не першим
function wHome(w) {                         // { city, rest }: «Minneapolis, Minnesota, USA» → Minneapolis; «Scotland, Glasgow, UK» → Glasgow
  if (!HOME_REG) { HOME_REG = new Set(); for (const k in WRESTLERS) placesOf(WRESTLERS[k]).slice(1).forEach(x => HOME_REG.add(x)); }
  const c = placesOf(w), i = c.length > 2 && HOME_REG.has(c[0]) && !HOME_REG.has(c[1]) ? 1 : 0;
  return { city: c[i] || '', rest: c.filter((_, j) => j !== i) };
}
function fromCity(cid, w) {
  const C = CITY[cid]; if (!C || !w || !w.from) return false;
  const { city, rest } = wHome(w); if (!city) return false;
  const en = String(C.en || '').toLowerCase().trim(), c = city.toLowerCase();
  if (en === c && rest.length <= 1) return true;              // «Washington D.C., USA», «Dublin, Ireland» — штату нема, звіряти нічого
  if (!(' ' + en + ' ').includes(' ' + c + ' ')) return false;
  return rest.some(r => PLACE_UA[r] === C.reg);               // Columbus, Ohio ≠ Columbus, Georgia; York, PA ≠ New York City
}
const HOME_CACHE = {};
function countrymen(cid) {
  if (HOME_CACHE[cid]) return HOME_CACHE[cid];
  const apps = k => { const p = PEOPLE[k.toLowerCase()]; return p ? countApps(p).eps : 0; };
  return HOME_CACHE[cid] = Object.keys(WRESTLERS).filter(k => fromCity(cid, WRESTLERS[k]))
    .sort((a, b) => apps(b) - apps(a) || WRESTLERS[a].name.localeCompare(WRESTLERS[b].name));
}
function countrymenHTML(cid) {
  const l = cid ? countrymen(cid) : []; if (!l.length) return '';
  return `<div class="d-h">Земляки · ${l.length}</div>
    <div class="d-hint">Родом з міста, де проходить шоу${CITY[cid] ? ` (${esc(cityName(cid))})` : ''}</div>
    <div class="rels">${l.map(k => { const w = WRESTLERS[k], p = PEOPLE[k.toLowerCase()] || { low: k.toLowerCase(), raw: k, apps: [] };
      return `<a class="rel" href="#w-${esc(k)}"><div class="td-av">${avatarHTML(p, w.name)}</div><div><b>${esc(w.name)}</b><small>${esc(w.brand || placesOf(w).map(x => PLACE_UA[x] || x).join(', '))}</small></div></a>`; }).join('')}</div>`;
}

/* Титульний матч у списках (профіль, порівняння, команда, тип матчу, пошук, рейтинги): значок титулу й золота смужка (.ttl) — прохання власника, 30.12.2026.
   titleOf → null — матч не титульний; '' — титульний, але сторінки титулу нема (кубок); інакше — назва титулу */
const NON_TITLE = /money in the bank|#1 contender|contendership|№ ?1|no\.? ?1 contender|\bqualif(?:ying|ication)\b|eliminator|tournament|non[- ]title|winner received|претендент/;
function heldBy(text, v) {                   // у підписі титулу нема, але є (c) — чий це пояс на день шоу
  const S = fightersText(text).split(/\s+vs\.?\s+/i).find(s => /\((c|ч)\)/i.test(s)); if (!S) return null;
  const K = [...S.matchAll(TAG_RE)].map(m => WKEY[tagFor(m[1], v).toLowerCase()]).filter(Boolean), d = showDate(v);
  const T = Object.keys(TITLE_HISTORY).filter(t => { const r = TITLE_HISTORY[t].filter(x => x[0] < d).pop(), H = r && Array.isArray(r[1]) ? r[1].map(n => (TITLE_PEOPLE[n] || [])[0]) : [];
    return H.length && (H.length > 1) === (K.length > 1) && H.every(k => K.includes(k)); });
  return T.length === 1 ? T[0] : null;
}
function titleOf(text, v) {
  const p = String(text).toLowerCase(); if (NON_TITLE.test(p)) return null;
  const a = linkTitle(withNames(text, v), v.date).match(/class="tlink" href="#t-([^"]+)"/); if (a) return decodeURIComponent(a[1]);
  const said = /heritage cup/.test(p) || TITLE_PHRASE.test(p);
  if (!said && /singles match/.test(p)) return null;
  return heldBy(text, v) || (said ? '' : null);
}
const titleMark = (t, d) => t ? `<a class="tlink tl-nb" href="#t-${encodeURIComponent(t)}" title="${esc(t)}">${beltIcon(t, d)}</a>` : '<span class="tl-nb" title="Титульний матч">🏆 </span>';
function titled(text, v) {                   // рядок матчу з титулом: підпис стає посиланням зі значком, а без підпису значок — на початку
  const h = withNames(text, v), t = titleOf(text, v); if (t == null) return h;
  const l = linkTitle(h, v.date); return l.includes('class="tlink"') ? l : titleMark(t, v.date) + h;
}
const isBout = a => a.match || (IS_MATCH.test(a.text || '') && !NOT_MATCH.test(a.text));      // і матч, де людина була лише менеджером
const isTtl = html => html.includes('tl-nb');
const epTitle = (v, keys) => { const i = v ? findMatch(v, keys) : -1, t = i < 0 ? null : titleOf(v.segments[i], v); return t == null ? '' : titleMark(t, v.date); };   // рядок рейтингу: матч шукаємо в карді випуску
/* Рядок списку матчів / появ: маленька обкладинка ліворуч, назва випуску й текст із таймлайну (профіль, команда, тип матчу, порівняння) */
const appRow = (a, date, body) => `<li class="ap${!spoilOn(a.v) && isTtl(body) ? ' ttl' : ''}"><a class="ap-p" href="#v-${esc(a.v._id)}" tabindex="-1" aria-hidden="true">${posterHTML(a.v)}</a><div class="ap-b">
        <a class="ep" href="#v-${esc(a.v._id)}"><span>${esc(a.v.title)}</span><small>${date}</small></a>
        <div class="line ${a.match ? 'match' : ''} ${spoilOn(a.v) ? 'spoil' : ''}">${a.time ? `<span class="t">${esc(a.time)}</span>` : ''}<span class="txt">${body}</span></div>
      </div></li>`;
/* Обкладинка випуску в рядку рейтингу («Матчі», «Шоу», «Найкращі матчі» в профілі); випуску в каталозі нема — порожнє місце, щоб рядки були рівні */
const epPic = v => v ? `<a class="ap-p" href="#v-${esc(v._id)}" tabindex="-1" aria-hidden="true">${posterHTML(v)}</a>` : '<span class="ap-p no"></span>';
const appText = a => { const h = isBout(a) ? titled(a.text, a.v) : withNames(a.text, a.v); return a.line ? linkTypes(h, a.text) : h; };
const APPS_SHOWN = 9;                       // у профілі — лише найновіші появи, решта — кнопкою в каталозі
/* Остання поява в наших випусках: окремо матч і будь-яка згадка в таймлайні. apps — від новіших до старіших */
function lastSeenHTML(apps) {
  const any = apps[0], match = apps.find(a => a.match); if (!any) return '';
  const row = (l, a) => `<a class="last-i" href="#v-${esc(a.v._id)}"><div class="last-p">${posterHTML(a.v)}</div><div><small>${l}</small><b>${titleHTML(a.v)}</b><span>${vDate(a.v)}</span></div><i>›</i></a>`;
  return `<div class="d-h">Востаннє в нашому каталозі</div><div class="last">${match && match.v === any.v ? row('Останній матч і поява в каталозі', any) : (match ? row('Останній матч у каталозі', match) : '') + row('Остання поява в каталозі', any)}</div>`;
}

/* ---------- Сторінка рестлера ---------- */
const BRAND_LOGO = { Raw: 'raw', SmackDown: 'smackdown', NXT: 'nxt', AEW: 'aew', 'Зала слави': 'hof' };   // posters/brands/*.webp — tools/brand_logos.py (notes)
// бренд — прозорим лого на фоні шапки (профіль і «Дивитися по порядку»); бренд без лого (TNA, AAA…) — так само назвою. Під фото лишаються тільки статуси (Легенда, Команда…)
function brandParts(p) {
  const w = WRESTLERS[WKEY[p.low]], HOF = 'Зала слави', tags = [GROUP_SET.has(p.low) ? 'Команда' : '', STAFF_SET.has(p.low) ? 'Персонал' : '', ...((w || TEAM_INFO[p.low] || {}).brand || '').split(', ')].filter(Boolean);
  const brand = tags.find(b => BRAND_LOGO[b] && b !== HOF) || tags.find(b => /^[A-Z]{2,5}$|^Stardom$/.test(b)) || tags.find(b => b === HOF);   // лого Зали слави — коли нема діючого бренду; позначка — лише коли на фоні лого іншого бренду
  const top = b => TIER_OF[b] ? 0 : isState(b) ? 2 : 1;
  return { marks: tags.filter(b => b !== brand).sort((a, b) => top(a) - top(b)), html: !brand ? '' : `<div class="wp-brand${brand === HOF ? ' hof' : ''}" role="img" aria-label="${brand === HOF ? '' : 'Бренд: '}${esc(brand)}">${BRAND_LOGO[brand] ? `<img src="posters/brands/${BRAND_LOGO[brand]}.webp" alt="">` : `<span>${esc(brand)}</span>`}</div>` };
}
function openWrestler(p) {
  current = null;
  gcHit('/w/' + p.raw, nameLabel(p.raw));
  const name = nameLabel(p.raw);
  const w = WRESTLERS[WKEY[p.low]];
  const isGroup = GROUP_SET.has(p.low);
  const c = countApps(p);
  const apps = [...appsOf(p)].sort((a, b) => byDate(b.v, a.v));
  const first = [...appsOf(p)].sort((a, b) => byDate(a.v, b.v))[0];

  let info = '', facts = '', who = '';      // who — вік: разом з іменем поверх фото
  if (w) {
    const age = yearsSince(w.born), wk = WKEY[p.low];
    if (w.born && w.died) { const a = ageOf(w); who += `<div class="wp-age two"><b>${a} ${pYears(a)}</b><small>${fmtDate(w.born)} — ${fmtDate(w.died)}</small></div>`; }
    else if (w.born && /Помер/.test(w.brand || '')) who += `<div class="wp-age"><b>${fmtDate(w.born)}</b><small>дата народження</small></div>`;
    else if (w.born) { const t = `<b>${age} ${pYears(age)}</b><small>${fmtDate(w.born)}</small>`;
      who += ageList().some(x => x.k === wk) ? `<a class="wp-age" href="#ratings" data-goage="${esc(wk)}" title="Рейтинг за віком">${t}</a>` : `<div class="wp-age">${t}</div>`; }
    if (w.died && !w.born) who += `<div class="wp-age"><b>Помер</b><small>${fmtDate(w.died)}</small></div>`;
    // зріст і вага — рядок, звідки — рядок, дебют — рядок
    const f = (l, v, sub) => v ? `<div class="wp-f"><small>${l}</small><b>${v}</b>${sub ? `<span>${sub}</span>` : ''}</div>` : '';
    const nums = f('Зріст', w.height && `${w.height} см`) + f('Вага', w.weight && `${w.weight} кг`), dy = w.debut ? yearsSince(w.debut) : 0;
    if (nums) facts += `<div class="wp-nums">${nums}</div>`;
    facts += f('Звідки', w.from && placesOf(w).map(pl => `<button class="wp-pl" data-place="${esc(pl)}" title="Усі рестлери звідси">${esc(pl)}</button>`).join(', '));
    facts += f('Дебют у WWE', w.debut && fmtDate(w.debut), dy > 0 ? `${dy} ${pYears(dy)} тому` : 'менше року тому');
    info += titleFamiliesHTML(w.titles, WKEY[p.low]);
    info += reignsHTML(wk);
    info += recordsHTML(wk);
    info += achievementsHTML(w.awards, TOOK_PART[wk], wk);
    info += youngProfileHTML(wk);
    // усе, що видає результати, — в одному блоці, який ховає кнопка «Спойлери» (клас .no-t на панелі)
    if (info) info = `<div class="t-sp">${info}</div><div class="t-sp-n muted-note">Титули, рекорди й статистику сховано, щоб не було спойлерів. <button type="button" class="chip" data-notitles>👁 Показати</button></div>`;
  } else if (TEAM_LOW[p.low]) {               // команда: склад із TEAMS (хто був лише певний час — з роками)
    info = `<div class="d-h">${STABLE_LOW.has(p.low) ? 'У різний час у складі' : 'Склад'}</div><div class="rels">${TEAM_LOW[p.low].map(m => { const [k, a, b, role] = [].concat(m), q = person(k), nm = nameLabel(q.raw);
      return `<a class="rel" href="#w-${esc(q.raw)}"><div class="td-av">${avatarHTML(q, nm)}</div><div><b>${esc(nm)}</b>${a || b || role ? `<small>${role ? `${role} ` : ''}${a ? `з ${a.slice(0, 4)}` : ''} ${b ? `до ${b.slice(0, 4)}` : ''}</small>` : ''}</div></a>`; }).join('')}</div>`;
  } else if (!isGroup && !STAFF_SET.has(p.low)) {
    info = `<div class="muted-note">Даних про цього рестлера поки немає.</div>`;
  }

  const tm = TEAM_INFO[p.low];                 // команда з профілем із адмінки
  if (tm) for (const [l, v] of [['Звідки', esc(tm.from || '')], ['Дебют у WWE', tm.debut && fmtDate(tm.debut)]]) if (v) facts += `<div class="wp-f"><small>${l}</small><b>${v}</b></div>`;
  if (w) info += `<div id="stBox" data-k="${esc(WKEY[p.low])}"></div>`;
  if (w) info += `<div id="rvBox" data-k="${esc(WKEY[p.low])}"></div>`;
  if (w) info += bestMatchesHTML(WKEY[p.low] || p.raw);
  if (isAdmin()) info += `<a class="alt adm-edit" href="#edit-w-${esc(w ? WKEY[p.low] : tm ? tm.key : 'new~' + p.raw)}">${w || tm ? '✏️ Редагувати профіль' : '➕ Створити профіль'}</a>`;
  if (w && w.cagematch) info += `<a class="alt" href="${esc(w.cagematch)}" target="_blank" rel="noopener">📖 Повний профіль на Cagematch ↗</a>`;
  if (w && w.updated) info += `<div class="d-hint" style="margin-top:8px;text-align:center">Дані оновлено ${fmtDate(w.updated)}</div>`;
  const appsHTML = apps.length ? `
    <div class="d-h">У каталозі</div>
    <div class="stats">
      <div class="stat"><small>Матчів</small><b>${c.matches}</b></div>
      <div class="stat" title="Сегменти, вихід менеджером, рефері, втручання"><small>Появ без матчу</small><b>${c.seen}</b></div>
      <div class="stat"><small>Випусків</small><b>${c.eps}</b></div>
      ${first ? `<div class="stat"><small>Перша поява</small><b style="font-size:14px">${esc(first.v.title)}</b><span>${fmtDate(first.v.date)}</span></div>` : ''}
    </div>
    <div class="d-h">${apps.length > APPS_SHOWN ? 'Останні матчі та появи' : 'Матчі та появи'}</div>
    <ul class="apps">${apps.slice(0, APPS_SHOWN).map(a => appRow(a, fmtDate(a.v.date), appText(a))).join('')}</ul>
    <a class="alt" href="${esc(pathHash(p, 'a', true))}">Показати всі випуски в каталозі · ${c.eps}</a>`
    : '<div class="muted-note">У каталозі поки немає випусків з цим рестлером.</div>';

  let pathBtn = '';   // «Дивитися по порядку»: на ПК — під брендом, на телефоні — під фактами
  if (c.eps > 1) { const n = pathList(p).filter(isWatched).length;
    pathBtn = `<a class="wp-path" href="${esc(pathHash(p))}"><svg width="18" height="18" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>Дивитися по порядку<small>${c.eps} ${pEp(c.eps)}${n ? ` · переглянуто ${n}` : ''}</small></span></a>`; }
  const bk = WKEY[p.low];                     // «Найкращі матчі» — поруч із «Дивитися по порядку»
  if (bk && bestShown(bk)) pathBtn = `<div class="wp-path2">${pathBtn}<a class="wp-path wp-best" href="${esc(bestHash(bk))}"><span aria-hidden="true">🔥</span><span>Найкращі матчі<small>${bestRows(bk).length} ${pMatch(bestRows(bk).length)}</small></span></a></div>`;
  // шапка: фото плавно темніє знизу, ім'я й вік — поверх нього; решта даних на ПК праворуч, на телефоні теж поверх фото на всю ширину (css .wp)
  const rel = w ? relationsHTML(WKEY[p.low]) : '', relN = w ? relationsOf(WKEY[p.low]).length : 0;
  const { html: brandHTML, marks } = brandParts(p);
  const hasT = !!w || info.includes('class="t-sp"');
  // телефон (макет власника, 29.12.2026): над іменем — позначки, під ним одним рядком зріст і вага, вік, звідки; на ПК сховано (css .wp-mt, .wp-row)
  const mTags = marks.length ? `<div class="wp-mt">${marks.map(b => `<span class="tag${TIER_OF[b] ? ' t-' + TIER_OF[b] : isState(b) ? ' t-state' : ''}">${esc(b)}</span>`).join('')}</div>` : '';
  const plc = w ? placesOf(w).map((pl, i, L) => `<button class="wp-pl" data-place="${esc(pl)}" title="Усі рестлери звідси">${esc(pl)}${i < L.length - 1 ? ',' : ''}</button>`).join(' ') : TEAM_INFO[p.low] ? esc(TEAM_INFO[p.low].from || '') : '';
  const mNums = w ? [['Зріст', w.height && `${w.height} см`], ['Вага', w.weight && `${w.weight} кг`]].filter(x => x[1]).map(([l, v]) => `<div><small>${l}</small><b>${v}</b></div>`).join('') : '';
  const mRow = `<div class="wp-row${hasT ? ' has-t' : ''}">${mNums ? `<div class="wr-n">${mNums}</div>` : ''}${who.replace('class="wp-age', 'class="wr-a')}${plc ? `<div class="wr-p">${plc}</div>` : ''}</div>`;
  detail.innerHTML = `
    <div class="panel wpanel${saved.noTitles ? ' no-t' : ''}${pageCls(p)}">
      <div class="wp${rel ? relN <= 2 ? ' has-rel' : ' many-rel' : ''}">
        <div class="wp-photo" data-low="${esc(p.low)}">${avatarHTML(p, name, w ? profilePhoto(WKEY[p.low]) : '', true)}</div>
        ${photoYearsHTML(WKEY[p.low])}
        <div class="wp-over">${mTags}<h1 class="w-name">${esc(name)}</h1>${who}${mRow}</div>
        <div class="wp-mid"><div class="wp-info">${facts}</div>${w ? awardsHTML(WKEY[p.low] || p.raw) : ''}${rel && relN <= 2 ? `<div class="wp-rel">${rel}</div>` : ''}</div>
        ${brandHTML}
        ${marks.length || pathBtn ? `<div class="wp-side">${marks.length ? `<div class="wp-tags">${marks.map(b => `<span class="tag${TIER_OF[b] ? ' t-' + TIER_OF[b] : isState(b) ? ' t-state' : ''}">${esc(b)}</span>`).join('')}</div>` : ''}${pathBtn}</div>` : ''}
        ${rel && relN > 2 ? `<div class="wp-rel">${rel}</div>` : ''}
        <div class="wp-last">${lastSeenHTML(apps)}</div>
        <div class="wp-bar">
          ${hasT ? `<button type="button" class="wp-share wp-spoil" data-notitles title="Сховати або показати титули, рекорди й статистику"><span class="on">🙈 <span class="l">Сховати </span>спойлери</span><span class="off">👁 <span class="l">Показати </span>спойлери</span></button>` : ''}
          ${w ? `<a class="wp-share wp-cmp" href="#vs-${esc(WKEY[p.low])}~" title="Порівняти з іншим рестлером" aria-label="Порівняти з іншим рестлером">⚔ Порівняти</a>` : ''}
          ${shareBtnHTML('#w-' + (WKEY[p.low] || p.raw), name + ' — ' + SITE.name, 'wp-share')}
        </div>
        <button class="close" aria-label="Закрити">×</button>
      </div>
      <div class="body">${info}${appsHTML}</div>
    </div>`;
  showOverlay(); photoShow(detail.querySelector('.wp')); stageWarm(detail.querySelector('.wp'));
  if (w) { fillStats(WKEY[p.low]); fillRivals(WKEY[p.low]); fillDefenses(); }
}


/* ---------- Рейтинг за титулом ---------- */
/* Родини титулів (TITLE_FAMILIES у catalog-data.js): у профілі — сума чемпіонств у кожній родині, розгортається в усі титули */
const TITLE_FAM_OF = {}, TITLE_ORDER = {};
TITLE_FAMILIES.forEach(f => f.titles.forEach((t, i) => { TITLE_FAM_OF[t] = f.id; TITLE_ORDER[t] = i; }));
const famOf = t => TITLE_FAM_OF[t] || 'other';
/* Порядок груп і розмір поясів у профілі (рішення власника, 01.01.2027): WWE → WCW → AEW → IWGP → TNA → ROH → NXT → інші компанії → UFC; усередині WWE, WCW й AEW — світові, другорядні, командні. Пояси до кінця списку трохи меншають */
const FAM_ORDER = ['world', 'wworld', 'mid', 'wmid', 'tag', 'wtag', 'cworld', 'cmid', 'ctag', 'aworld', 'awworld', 'amid', 'awmid', 'atag', 'awtag', 'iwgp', 'wiwgp', 'tna', 'wtna', 'roh', 'wroh', 'nxt', 'wnxt', 'oworld', 'owworld', 'other', 'otag', 'owtag', 'ufc'];
const FAM_SIZE = { world: 1, wworld: 1, mid: .95, wmid: .95, tag: .9, wtag: .9, cworld: .9, cmid: .87, ctag: .84, aworld: .9, awworld: .9, amid: .87, awmid: .87, atag: .84, awtag: .84, iwgp: .84, wiwgp: .84, tna: .81, wtna: .81, roh: .81, wroh: .81 }, FAM_REST = .78;
const famRank = id => { const i = FAM_ORDER.indexOf(id); return i < 0 ? 99 : i; };
/* Титули WCW, виграні вже після купівлі компанії (23.03.2001 — до об'єднання з титулами WWF), WWE рахує як свої: ці чемпіонства — у групах WWE, решта (часів WCW) — у групах WCW.
   title → [родина WWE, { рестлер: скільки }]. У даних титул один, сума не міняється.
   Світовий — wwe.com/titlehistory/wcw-world-championship: Booker T 26.03 і 30.07, Kurt Angle 24.07, The Rock 19.08 і 05.11, Chris Jericho 21.10 і 09.12
   Командний: Undertaker & Kane 07.08, Booker T & Test 25.09, Hardy Boyz 08.10, Dudley Boyz 23.10
   США: Kanyon 24.07, Tajiri 10.09, Rhyno 23.09, Kurt Angle 22.10, Edge 12.11 (Booker T виграв 18.03, ще за WCW)
   Cruiserweight тут нема навмисно: усі чемпіонства з 2001-го в базі вже в колонці WWE «Cruiserweight Championship» */
const WCW_IN_WWE = {
  'WCW World Heavyweight Championship': ['world', { BookerT: 2, KurtAngle: 1, TheRock: 2, ChrisJericho: 2 }],
  'WCW World Tag Team Championship': ['tag', { Undertaker: 1, Kane: 1, BookerT: 1, Test: 1, JeffHardy: 1, MattHardy: 1, BubbaRayDudley: 1, DVonDudley: 1 }],
  'WCW United States Championship': ['mid', { ChrisKanyon: 1, Tajiri: 1, Rhyno: 1, KurtAngle: 1, Edge: 1 }],
};
function titleFamilies(titles, key) {
  const rows = [];                                              // [родина, титул, скільки]
  for (const [t, n] of Object.entries(titles || {})) {
    if (!(n > 0)) continue;
    const [fam, who] = WCW_IN_WWE[t] || [], own = Math.min((who && who[key]) || 0, n);
    if (own) rows.push([fam, t, own]);
    if (n > own) rows.push([famOf(t), t, n - own]);
  }
  return TITLE_FAMILIES.map(f => {
    const last = t => WCW_IN_WWE[t] && WCW_IN_WWE[t][0] === f.id ? 1 : 0;      // титули WCW у групах WWE — після власних
    const list = rows.filter(r => r[0] === f.id).map(r => [r[1], r[2]]).sort((a, b) => last(a[0]) - last(b[0]) || (TITLE_ORDER[a[0]] ?? 99) - (TITLE_ORDER[b[0]] ?? 99) || b[1] - a[1]);
    return { f, list, n: list.reduce((s, [, x]) => s + x, 0) };
  }).filter(g => g.n).sort((a, b) => famRank(a.f.id) - famRank(b.f.id));
}
/* Велика картинка титулу; якщо фото нема або не завантажилось — кубок (клас noimg) */
const beltPic = (t, u = TITLE_IMAGES[t]) => u ? `<img src="${esc(u)}" alt="" loading="lazy" onerror="this.closest('a').classList.add('noimg');this.remove()">` : '';
function titleFamiliesHTML(titles, key) {
  const groups = titleFamilies(titles, key);
  if (!groups.length) return '';
  const total = groups.reduce((s, g) => s + g.n, 0);
  // пояси, з якими він справді був чемпіоном: найдовший — великий, решта — маленькими під ним
  // титул США до 2003-го — це WCW: у профілі він іде окремим титулом, тож на плитку США ті чемпіонства не беремо
  const mine = t => BELT_DESIGNS[t] ? beltsOf(t, (titleReigns(t) || []).filter(r => (t !== 'United States Championship' || r.d >= '2003-07-27') && r.who && r.who.some(w => w.id === key)).map(r => [r.d, r.now ? isoDay(today) : r.to]), key) : [];
  const big = ([t, n]) => { const B = mine(t); return `<a class="tb" href="#t-${encodeURIComponent(t)}" title="Рейтинг за цим титулом"><span class="tb-img"${B[0] && B[0][1].size ? ` title="${esc([...B[0][1]].join(', '))}"` : ''}>${beltPic(t, B[0] && B[0][0])}<i>🏆</i></span>${B.length > 1 ? `<span class="tb-old">${B.slice(1).map(x => `<img src="${esc(x[0])}" alt="" title="${esc([...x[1]].join(', ') || 'сучасний пояс')}" loading="lazy">`).join('')}</span>` : ''}<b>${esc(t).replace(/\d{4}–\d{4}/, '<span class="nw">$&</span>')} <span class="tb-n">×${n}</span></b></a>`; };
  const chip = ([t, n]) => `<a class="belt" href="#t-${encodeURIComponent(t)}" title="Рейтинг за цим титулом">🏆 ${esc(t)}<b>×${n}</b></a>`;
  // родина — рядок: пояси з фото великими, по три в ряд і по центру (телефон — по два), титули без фото — плашками під ними, над поясами сума родини
  return `<div class="d-h">Чемпіонства · ${total}</div>
    <div class="d-hint">Натисни на титул — побачиш, у кого їх найбільше</div>
    <div class="tfs">${groups.map(g => { const im = g.list.filter(([t]) => TITLE_IMAGES[t]), no = g.list.filter(([t]) => !TITLE_IMAGES[t]);
      return `<section class="tf"><div class="tf-s"><b>${g.n}</b><small>${esc(g.f.name)}</small></div>
        ${im.length ? `<div class="tbs" style="--k:${FAM_SIZE[g.f.id] || FAM_REST}">${im.map(big).join('')}</div>` : ''}${no.length ? `<div class="belts">${no.map(chip).join('')}</div>` : ''}</section>`; }).join('')}</div>`;
}
/* Досягнення: з картинкою (Royal Rumble, кейс) — картинка й «×N», решта — плашками */
const awardNote = (t, k) => (AWARD_NOTES[t] || {})[k] || '';   // «сезон 3 (2010)», «з 04.09.2022»
const seasonNo = (t, k) => +(awardNote(t, k).match(/^сезон (\d+)/) || [0, 0])[1];
function achievementsHTML(awards, part = [], key = '') {
  const aw = Object.entries(awards || {}).filter(([, n]) => n > 0); if (!aw.length && !part.length) return '';
  const link = t => `href="#t-${encodeURIComponent(t)}" title="${esc(t)}" aria-label="${esc(t)}"`;
  return `<div class="d-h">Досягнення</div>
    ${aw.length ? `<div class="achs">${aw.filter(([t]) => TITLE_IMAGES[t]).map(([t, n]) => `<a class="ach${/тіпочка$/.test(t) ? ' hard' : ''}" ${link(t)}>${beltPic(t)}<i>⭐ ${esc(t)}</i><span class="ach-n"><b>×${n}</b>${awardNote(t, key) ? `<small>${esc(awardNote(t, key))}</small>` : ''}</span></a>`).join('')}${aw.filter(([t]) => !TITLE_IMAGES[t]).map(([t, n]) =>
      `<a class="belt aw" ${link(t)}>⭐ ${esc(t)}<b>${n === 1 && awardNote(t, key) ? esc(awardNote(t, key)) : '×' + n + (awardNote(t, key) ? ' · ' + esc(awardNote(t, key)) : '')}</b></a>`).join('')}</div>` : ''}${part.length ? `<ul class="ach-part">${part.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`;
}
const ALL_TITLES = {};   // назва -> { award: bool, holders: n }
for (const k in WRESTLERS) {
  const w = WRESTLERS[k];
  for (const t in (w.titles || {})) (ALL_TITLES[t] ||= { award: false, holders: 0 }).holders++;
  for (const t in (w.awards || {})) (ALL_TITLES[t] ||= { award: true, holders: 0 }).holders++;
}
/* Історія титулу (js/title-history.js): від нинішнього чемпіона до першого + рекорди. Вік — на день перемоги. */
const TH_SHOWN = 25;
let thDraw = null;       // перемальовує список «Історії» відкритого титулу: 'date' | 'def'
const thUTC = d => Date.parse(d + 'T00:00:00Z'), thDays = (a, b) => Math.max(0, Math.round((thUTC(b) - thUTC(a)) / 864e5));
const pDays = n => plural(n, 'день', 'дні', 'днів');
function thAge(born, d) { let y = +d.slice(0, 4) - +born.slice(0, 4); let last = born.slice(5) > d.slice(5) ? --y : y; const b = `${+born.slice(0, 4) + last}${born.slice(4)}`; return [y, thDays(b, d)]; }
function titleReigns(t) {
  const rows = typeof TITLE_HISTORY === 'object' && TITLE_HISTORY[t]; if (!rows) return null;
  const n = {}, out = [], same = {}; let no = 0;
  rows.forEach((x, i) => {
    const next = rows[i + 1], end = next ? next[0] : isoDay(today);
    if (!Array.isArray(x[1])) { out.push({ d: x[0], gap: x[1] === 2 ? 'wwe' : x[1] ? 'end' : 'vac', days: next ? thDays(x[0], end) : null, open: !next }); return; }
    const who = x[1].map(nm => { const [k, b] = TITLE_PEOPLE[nm] || ['', '']; const id = k || nm; n[id] = (n[id] || 0) + 1;
      return { nm, k, id, born: (k && WRESTLERS[k] && WRESTLERS[k].born) || b, n: n[id] }; });
    same[x[0]] = (same[x[0]] ?? -1) + 1;
    out.push({ d: x[0], i: same[x[0]], ev: x[2] || '', who, no: ++no, days: thDays(x[0], end), to: end, now: !next });
  });
  return out;
}
/* Захисти за кожне чемпіонство (29.12.2026): js/defenses-data.js — титул → день перемоги → число, генерує tools/titles/defenses.py (notes).
   Вантажиться лише на сторінці титулу й у профілі, число дописується біля днів (.th-df). Не знаємо — не пишемо нічого, а не «0». */
const DEFENSES_V = '1c81816f';
let defWait = null;
const loadDefenses = () => window.TITLE_DEFENSES ? Promise.resolve() : defWait ||= new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = 'js/defenses-data.js?v=' + DEFENSES_V; s.onload = ok; s.onerror = no; document.head.append(s);
}).catch(() => { defWait = null; throw new Error('defenses'); });
const DEF_HINT = 'Захисти — на ТБ, PLE і PPV, без house shows. Де даних бракує, число не показуємо.';
function defCount(t, d, i) { const x = ((window.TITLE_DEFENSES || {})[t] || {})[d], n = Array.isArray(x) ? x[i] : i ? null : x; return n >= 0 && n != null ? n : null; }
const defText = n => n == null ? '' : `<i> · </i><span class="nw">${n ? `${n} ${plural(n, 'захист', 'захисти', 'захистів')}` : 'без захистів'}</span>`;
const defSpan = (t, r) => `<span class="th-df" title="${DEF_HINT}" data-t="${esc(t)}" data-d="${r.d}" data-i="${r.i}">${defText(defCount(t, r.d, r.i))}</span>`;
function fillDefenses() {
  if (!detail.querySelector('.th-df')) return;
  loadDefenses().then(() => { let any = false; detail.querySelectorAll('.th-df').forEach(x => { x.innerHTML = defText(defCount(x.dataset.t, x.dataset.d, +x.dataset.i)); any ||= !!x.innerHTML; });
    detail.querySelectorAll('.th-dh').forEach(x => { x.hidden = !any; }); const by = detail.querySelector('.th-by'); if (by) by.hidden = !any; }).catch(() => {});
}
/* Зміна титулу → випуск у каталозі: та сама дата, те саме шоу (два шоу в один день не плутаються) бажано — новий чемпіон є в карді */
const TITLE_ORG = t => /^NXT/.test(t) ? 'NXT' : /^AEW/.test(t) ? 'AEW' : /^TNA/.test(t) ? 'TNA' : 'WWE';
let V_BY_DATE = null;
function reignEpisode(t, r) {
  if (!r.who) return null;
  if (!V_BY_DATE) { V_BY_DATE = {}; VIDEOS.forEach(v => { if (v.category !== 'Спецвипуски') (V_BY_DATE[v.date] ||= []).push(v); }); }
  const ev = r.ev || '', org = TITLE_ORG(t), weekly = /^(raw|smackdown|dynamite|collision|rampage|nxt)\b/i;
  if (/nitro|thunder|wcw/i.test(ev)) return null;
  const same = v => { const b = (ev.match(weekly) || [])[1], tl = v.title || '';
    if (b && /^nxt$/i.test(b)) return v.category === 'NXT';
    if (b) return new RegExp('^' + b + '\\b', 'i').test(tl);
    return org === 'WWE' ? v.category === 'PLE' : v.category === org && !/^(dynamite|collision|rampage) —/i.test(tl); };
  const L = (V_BY_DATE[r.d] || []).filter(same), named = v => weekly.test(ev) || norm0(v.title).includes(norm0(ev));
  return L.find(v => r.who.some(w => v._tags.has(w.id.toLowerCase()))) || (ev && L.find(named)) || null;   // нема в карді (кейс, заміна) — досить того самого шоу
}
const watchLink = v => v ? `<a class="th-w" href="#v-${esc(v._id)}" title="${esc(v.title)}">▶ Дивитися</a>` : '';
const thName = w => w.k && WRESTLERS[w.k] ? `<a class="name" href="#w-${esc(w.k)}">${esc(w.nm)}</a>` : `<span>${esc(w.nm)}</span>`;
// наймолодший / найстарший — лише коли дати народження відомі майже для всіх чемпіонів, інакше це неправда
const agesKnown = rs => { const w = rs.flatMap(r => r.who); return w.filter(x => x.born).length >= w.length * .9; };
/* Дизайни пояса на сторінці титулу (31.12.2026): кожна картинка — раз, з роками; натиск лишає в історії тільки чемпіонства з нею */
function beltsIn(t, r) {                     // картинки, з якими було чемпіонство r; іменний пояс — замість звичайного
  const L = (BELT_DESIGNS[t] || []).filter(x => x.file), own = L.find(x => x.who && r.who.some(w => w.id === x.who) && x.from <= r.d && r.d < x.to);
  if (own) return [own.file];
  const G = (BELT_DESIGNS[t] || []).filter(x => !x.who), mid = L.filter(x => x.who && r.who.some(w => w.id === x.who) && x.from > r.d && x.from < r.to);   // іменний, що з'явився посеред чемпіонства, — разом зі звичайним
  return [...G.filter((x, i) => x.file && (x.from <= r.d || x.from < r.to) && (!G[i + 1] || G[i + 1].from > r.d)), ...mid].map(x => x.file);
}
function beltDesigns(t, all) {               // → [{file, names, spans: [[з, до | '']], who}], від нинішнього до першого
  const G = (BELT_DESIGNS[t] || []).filter(x => !x.who), M = new Map(), end = all[all.length - 1].gap && all[all.length - 1].gap !== 'vac' ? all[all.length - 1].d : '', first = all[0].d;
  G.forEach((x, i) => { const to = G[i + 1] ? G[i + 1].from : end, from = x.from < first ? first : x.from; if (!x.file) return;
    const m = M.get(x.file) || { file: x.file, names: [], spans: [] }, s = m.spans[m.spans.length - 1]; M.set(x.file, m);
    if (!m.names.includes(x.name)) m.names.push(x.name); if (s && s[1] === from) s[1] = to; else m.spans.push([from, to]); });
  for (const x of BELT_DESIGNS[t] || []) if (x.who && x.file) { const m = M.get(x.file); if (m) m.spans.push([x.from, x.to]); else M.set(x.file, { file: x.file, names: [x.name], spans: [[x.from, x.to]], who: x.who }); }
  const L = [...M.values()].filter(m => all.some(r => r.who && beltsIn(t, r).includes(m.file)));
  return L.sort((a, b) => b.spans[b.spans.length - 1][0].localeCompare(a.spans[a.spans.length - 1][0]));
}
const beltYears = s => s.map(([a, b]) => { const x = a.slice(0, 4), y = b.slice(0, 4); return !b ? `з ${x}` : x === y ? x : `${x}–${y}`; }).join(', ');
const beltName = m => m.names.length > 1 ? [...new Set(m.names.map(n => n.replace(/\s*[(,].*/, '')))].join(' / ') : m.names[0];
function beltDesignsHTML(t, all) {          // без історії (all нема) — BELT_LOOKS: натиск лише міняє велику картинку
  const L = all ? beltDesigns(t, all) : BELT_LOOKS[t] || []; if (L.length < 2) return '';
  return `<div class="d-h">Дизайни пояса · ${L.length}</div><div class="d-hint">${all ? 'Натисни на пояс — у списку вгорі лишаться тільки чемпіонства з ним' : 'Натисни на пояс, щоб побачити його великим'}</div>
    <div class="bds" role="group" aria-label="Дизайни пояса">${L.map(m => `<button type="button" class="bd" data-bd="${esc(m.file)}" aria-pressed="false"><img src="posters/titles/${esc(m.file)}" alt="" loading="lazy"><b>${esc(beltName(m))}</b><small>${beltYears(m.spans)}${m.who && WRESTLERS[m.who] ? ` · лише ${esc(WRESTLERS[m.who].name)}` : ''}</small></button>`).join('')}</div>`;
}
function titleHistoryHTML(t) {
  const all = titleReigns(t); if (!all) return '';
  const rs = all.filter(r => r.who), max = rs.reduce((a, b) => b.days > a.days ? b : a), done = rs.filter(r => !r.now), min = done.length && done.reduce((a, b) => b.days < a.days ? b : a);
  let young = null, old = null;
  if (agesKnown(rs)) for (const r of rs) for (const w of r.who) { if (!w.born) continue; const a = thAge(w.born, r.d), v = a[0] * 366 + a[1], x = { w, r, a, v }; if (!young || v < young.v) young = x; if (!old || v > old.v) old = x; }
  const fem = /women|divas|tbs|knockouts/i.test(t), duo = /tag team|trios/i.test(t);
  const names = r => r.who.map(thName).join(' & '), dn = r => r.days ? `${r.days.toLocaleString('uk-UA')} ${pDays(r.days)}` : 'менше доби';
  const st = (h, b, s) => `<div class="stat"><small>${h}</small><b>${b}</b><span>${s}</span></div>`;
  const ageS = x => `${x.a[0]} ${pYears(x.a[0])} ${x.a[1]} ${pDays(x.a[1])}`;
  const uniq = new Set(rs.flatMap(r => r.who.map(w => w.id))).size;
  const hasOld = new Set((BELT_DESIGNS[t] || []).filter(x => x.file).map(x => x.file)).size > 1;   // є картинки старих поясів — іконка того пояса біля дати
  let pick = '';                             // обраний дизайн: лише його чемпіонства, без вакантних періодів
  const row = (r, _, __, no = r.no) => {
    if (r.gap === 'vac') { const n = r.days ?? thDays(r.d, isoDay(today));      // вакантний період: силует замість фото, без номера; триває досі — дні до сьогодні
      return `<li class="th-vac${r.open ? ' th-now' : ''}"><span class="th-no"></span><div class="avatar"><img src="posters/titles/vacant/${fem ? 'woman' : 'man'}${duo ? '-2' : ''}.webp" alt="" loading="lazy"></div>
      <div class="th-b"><div class="nm">Титул вакантний</div><small>${fmtDate(r.d)}</small></div><div class="th-d"><span><b>${n ? `${n.toLocaleString('uk-UA')} ${pDays(n)}` : 'менше доби'}</b>${r.open ? '<small>зараз</small>' : ''}</span></div></li>`; }
    if (r.gap) return `<li class="th-gap"><span>${r.gap === 'wwe' ? 'Далі — титул WWE' : 'Титул скасовано'}</span><small>${fmtDate(r.d)}</small></li>`;
    const w0 = r.who[0], p = w0.k && PEOPLE[w0.k.toLowerCase()];
    const again = r.who.filter(w => w.n > 1).map(w => r.who.length > 1 ? `${esc(w.nm)} — ${w.n}-й раз` : `${w.n}-й раз`).join(', ');
    return `<li class="${r.now ? 'th-now' : ''}"><span class="th-no">${no}</span><div class="avatar">${avatarHTML(p || { low: norm0(w0.nm), raw: w0.nm, apps: [] }, w0.nm, w0.k && photoAt(w0.k, r.d))}</div>
      <div class="th-b"><div class="nm">${names(r)}</div><small>${hasOld ? `<span class="th-ob">${pick ? `<img class="tl-ic" src="posters/titles/icons/${esc(pick)}" alt="" loading="lazy">` : beltIcon(t, r.d, r.who.map(w => w.id))}</span>` : ''}${fmtDate(r.d)}${r.ev ? ` · ${esc(r.ev)}` : ''}${again ? ` · ${again.replace(/(\d+-й) раз/g, '<span class="nw">$1 раз</span>')}` : ''}</small></div>
      <div class="th-d"><span><b>${dn(r)}${defSpan(t, r)}</b>${r.now ? '<small>зараз</small>' : ''}</span>${watchLink(reignEpisode(t, r))}</div></li>`;
  };
  // «За датою» — від новіших, з вакантними періодами; «За захистами» — від найбільшого числа, порівну — спершу довше чемпіонство, номер стає місцем
  const ul = (L, more) => `<ul class="th">${L.slice(0, TH_SHOWN).join('')}</ul>${L.length > TH_SHOWN ? `<details class="more-l"><summary>${more} (ще ${L.length - TH_SHOWN})</summary><ul class="th">${L.slice(TH_SHOWN).join('')}</ul></details>` : ''}`;
  thDraw = (by, file = '') => {
    pick = file; const all1 = file ? all.filter(r => r.who && beltsIn(t, r).includes(file)) : all, rs1 = all1.filter(r => r.who);
    const ds = file && beltDesigns(t, all).find(m => m.file === file), top = ds ? `<button type="button" class="bd-x" data-bd="${esc(file)}" aria-pressed="true"><b>${esc(beltName(ds))}</b> · показати всіх ✕</button>` : '';
    if (by !== 'def') return top + ul(all1.slice().reverse().map(r => row(r)), 'Показати всю історію');
    const L = rs1.map(r => [r, defCount(t, r.d, r.i)]).filter(x => x[1] != null).sort((a, b) => b[1] - a[1] || b[0].days - a[0].days || b[0].no - a[0].no), miss = rs1.length - L.length;
    let pos = 0; const rows = L.map(([r, n], i) => { if (!i || n !== L[i - 1][1]) pos = i + 1; return row(r, 0, 0, pos); });
    return top + ul(rows, 'Показати всі') + (miss ? `<div class="d-hint">Ще ${miss} ${plural(miss, 'чемпіонства', 'чемпіонств', 'чемпіонств')} тут нема: бракує даних про захисти.</div>` : '');
  };
  return `<div class="stats th-stats">
      ${st('Найдовше', dn(max), names(max) + ' · ' + max.d.slice(0, 4) + (max.now ? ', триває' : ''))}
      ${min ? st('Найкоротше', dn(min), names(min) + ' · ' + min.d.slice(0, 4)) : ''}
      ${young ? st(fem ? 'Наймолодша' : 'Наймолодший', ageS(young), thName(young.w) + ' · ' + young.r.d.slice(0, 4)) : ''}
      ${old ? st(fem ? 'Найстарша' : 'Найстарший', ageS(old), thName(old.w) + ' · ' + old.r.d.slice(0, 4)) : ''}
    </div>
    <div class="d-hint">${rs.length} ${plural(rs.length, 'чемпіонство', 'чемпіонства', 'чемпіонств')}, ${uniq} ${fem ? plural(uniq, 'чемпіонка', 'чемпіонки', 'чемпіонок') : plural(uniq, 'чемпіон', 'чемпіони', 'чемпіонів')}. ${young ? 'Вік — на день перемоги.' : ''}<span class="th-dh" hidden> ${DEF_HINT}</span></div>
    <div class="seg-sw th-by" role="group" aria-label="Порядок" hidden><button type="button" data-thby="date" aria-pressed="true">За датою</button><button type="button" data-thby="def" aria-pressed="false">За захистами</button></div>
    <div class="th-l">${thDraw('date')}</div>
    ${beltDesignsHTML(t, all)}`;
}
/* Профіль: коли й на якому шоу виграв кожен титул (з історії титулів), від новіших. WCW US окремо не йде — він уже в історії титулу США */
function reignsHTML(k) {
  const L = [];
  for (const t of Object.keys(TITLE_HISTORY)) if (t !== 'WCW United States Championship') for (const r of titleReigns(t)) if (r.who && r.who.some(w => w.id === k)) L.push([t, r]);
  if (!L.length) return '';
  L.sort((a, b) => b[1].d.localeCompare(a[1].d));
  const row = ([t, r], i) => { const mates = r.who.filter(w => w.id !== k);
    return `<li class="${r.now ? 'th-now' : ''}"${i ? ' inert' : ''}>${beltImg(t, 'th-bg', beltFile(t, beltAt(t, r.d, [k])))}<span class="th-belt">${beltIcon(t, r.d, [k])}</span><div class="th-b"><div class="nm"><a class="name" href="#t-${encodeURIComponent(t)}">${esc(t)}</a></div>
      <small>${fmtDate(r.d)}${r.ev ? ` · ${esc(r.ev)}` : ''}${mates.length ? ` · разом з ${mates.map(thName).join(', ')}` : ''}</small></div>
      <div class="th-d"><span><b>${r.days ? `${r.days.toLocaleString('uk-UA')} ${pDays(r.days)}` : 'менше доби'}${defSpan(t, r)}</b>${r.now ? '<small>зараз</small>' : ''}</span>${watchLink(reignEpisode(t, r))}</div></li>`; };
  // згорнуто: перша плашка повністю (посилання в ній працюють) і верх другої; натиск на них чи на кнопку відкриває весь список. Один титул — без кнопки
  return `<div class="d-h">Коли ${FEMALE.has(k) ? 'виграла' : 'виграв'} титули · ${L.length}</div><div class="d-hint th-dh" hidden>${DEF_HINT}</div>${L.length < 2 ? `<ul class="th">${L.map(row).join('')}</ul>` : `<div class="rg" data-rg><ul class="th" id="rgList">${L.map(row).join('')}</ul>
    <button type="button" class="rg-b" aria-expanded="false" aria-controls="rgList">Показати всі · ${L.length}</button></div>`}`;
}

/* ---------- Чинні чемпіони ----------
   Основа — останній рядок історії кожного титулу. Щоб нові чемпіони з'являлись самі, сайт раз на 6 годин читає дві сторінки
   англійської Вікіпедії й дописує зміну в пам'яті (файли не міняються): лише якщо дата новіша за нашу, всі імена є серед наших
   профілів і їх стільки, скільки має бути (1 / 2 / 3). Старіше чи незрозуміле — пропускається, лишаються наші дані.
   Коли зміну дописано в tools/titles/history/, рядок з Вікіпедії сам стає зайвим. */
const CHAMP_ORGS = {
  WWE: ['WWE Championship', 'World Heavyweight Championship', 'WWE Women\'s Championship', 'Women\'s World Championship', 'Intercontinental Championship', 'United States Championship',
    'Women\'s Intercontinental Championship', 'United States Women\'s Championship', 'World Tag Team Championship', 'WWE Tag Team Championship', 'Women\'s Tag Team Championship'],
  NXT: ['NXT Championship', 'NXT Women\'s Championship', 'NXT North American Championship', 'NXT Women\'s North American Championship', 'NXT Tag Team Championship'],
  AEW: ['AEW World Championship', 'AEW Women\'s Championship', 'AEW International Championship', 'AEW Continental Championship', 'AEW National Championship', 'AEW TNT Championship', 'AEW TBS Championship',
    'AEW Tag Team Championship', 'AEW Women\'s Tag Team Championship', 'AEW Trios Championship'],
  TNA: ['TNA World Championship', 'TNA Knockouts World Championship', 'TNA International Championship', 'TNA X-Division Championship', 'TNA Knockouts Television Championship', 'TNA World Tag Team Championship', 'TNA Knockouts World Tag Team Championship'],   // без Вікіпедії: там зміни до ефіру
};
const WIKI_CHAMPS = ['List_of_current_champions_in_WWE', 'List_of_current_champions_in_All_Elite_Wrestling'], WIKI_LS = 'champsWiki1', WIKI_TTL = 6 * 36e5;
const WIKI_TITLE = { 'Undisputed WWE Championship': 'WWE Championship', 'WWE Intercontinental Championship': 'Intercontinental Championship', 'WWE United States Championship': 'United States Championship',
  'WWE Women\'s Intercontinental Championship': 'Women\'s Intercontinental Championship', 'WWE Women\'s United States Championship': 'United States Women\'s Championship', 'WWE Women\'s Tag Team Championship': 'Women\'s Tag Team Championship',
  'WWE World Heavyweight Championship': 'World Heavyweight Championship', 'WWE Women\'s World Championship': 'Women\'s World Championship', 'WWE World Tag Team Championship': 'World Tag Team Championship',
  'AEW World Tag Team Championship': 'AEW Tag Team Championship', 'AEW World Trios Championship': 'AEW Trios Championship', 'AEW Women\'s World Championship': 'AEW Women\'s Championship', 'AEW Women\'s World Tag Team Championship': 'AEW Women\'s Tag Team Championship' };
let champsAt = 0;                            // коли востаннє вдалося звірити з Вікіпедією
const champName = (() => { let M = null; const n = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]/g, '');
  return s => { if (!M) { M = {}; for (const [a, k] of Object.entries(UA_NAMES)) if (typeof k === 'string' && WRESTLERS[k] && !/[а-яіїєґ]/i.test(a)) M[n(a)] ||= k;
      for (const a in NAME_ALIASES) if (WRESTLERS[NAME_ALIASES[a]]) M[n(a)] = NAME_ALIASES[a];
      for (const a in TITLE_PEOPLE) if (TITLE_PEOPLE[a][0]) M[n(a)] = TITLE_PEOPLE[a][0];
      for (const k in WRESTLERS) { M[n(k)] = k; M[n(WRESTLERS[k].name)] = k; } }
    const x = n(s); return x.length > 1 && M[x] || ''; }; })();   // порожнє (посилання на фото) — не ім'я
function wikiRows(html) {                    // таблиці сторінки → [[титул, дата, [ключі] | 0, шоу]]
  const out = [], MON = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
  const txt = c => c.textContent.replace(/\[[^\]]*\]/g, '').replace(/\s+/g, ' ').trim();
  new DOMParser().parseFromString(html, 'text/html').querySelectorAll('table.wikitable tr').forEach(tr => {
    tr.querySelectorAll('style, sup, .sortkey').forEach(x => x.remove());
    const c = [...tr.children]; if (c.length < 5) return;
    const raw = txt(c[0]), t = WIKI_TITLE[raw] || raw; if (!Object.values(CHAMP_ORGS).some(l => l.includes(t))) return;
    const di = c.findIndex((x, i) => i && /^[A-Z][a-z]+ \d{1,2}, \d{4}/.test(txt(x))), m = di > 0 && txt(c[di]).match(/^([A-Z][a-z]+) (\d{1,2}), (\d{4})/), mo = m ? MON.indexOf(m[1].toLowerCase()) + 1 : 0;
    const d = mo ? `${m[3]}-${String(mo).padStart(2, '0')}-${String(m[2]).padStart(2, '0')}` : '', cells = c.slice(1, di > 0 ? di : 4);
    if (cells.some(x => /^vacant\b|^vacated\b/i.test(txt(x)))) { if (d) out.push([t, d, 0, '']); return; }
    if (!d) return;
    const who = []; cells.forEach(x => x.querySelectorAll('a').forEach(a => { const k = champName(a.textContent) || champName(a.getAttribute('title') || ''); if (k && !who.includes(k)) who.push(k); }));
    const need = /Trios/.test(t) ? 3 : /Tag Team/.test(t) ? 2 : 1; if (who.length !== need) return;
    const ev = (c.slice(di + 1).map(txt).join(' ').match(/\b(?:at|on) (?:the )?((?:Raw|SmackDown|NXT|Dynamite|Collision|Rampage)\b|[A-Z][\w'’:&. -]*?)(?=,| to | by | on | in | after | when |\.(?:\s|$)|;|\(|$)/) || [])[1] || '';
    out.push([t, d, who, ev.trim()]);
  });
  return out;
}
/* Коли результат уже можна показувати — лише після показу в каналі (правило власника, 02.01.2027). Звідси ж час беруть скрипти (notes, tools/aired.py).
   Щотижневі: шоу → [день етеру в США (0 — нд), час показу наступного дня за Києвом]; зняте наперед чекає на свій етер.
   Великі шоу — одразу після закінчення: початок із розкладу (SHOWS) або 20:00 за Нью-Йорком, плюс SHOW_LIVE. */
const SHOWN = {"Raw": [1, "21:30"], "SmackDown": [5, "13:30"], "Dynamite": [3, "23:30"]};
const AIRS = { "United States Women's Championship|2026-12-28": ['2027-01-02', '13:30'] };   // винятки: титул|дата матчу → коли можна, за Києвом
function shownAt(t, d, ev = '') {
  const x = AIRS[t + '|' + d]; if (x) return zonedMs(...x, 'kyiv');
  const org = Object.keys(CHAMP_ORGS).find(o => CHAMP_ORGS[o].includes(t)), wd = wdOf(d), aew = org === 'AEW';
  const big = SHOWS.filter(s => (s.cat === 'AEW') === aew && tzParts(showStart(s), 'ny').date === d).map(showStart);
  let k = Object.keys(SHOWN).find(k => new RegExp('^' + k + '\\b', 'i').test(ev)), air = k && SHOWN[k][0];
  if (!k && /^NXT\b/.test(ev) && wd > 0 && wd < 6) air = 2; else if (!k && /^Collision\b/.test(ev)) air = 6;
  else if (!k && !big.length && org !== 'NXT') { k = Object.keys(SHOWN).find(k => SHOWN[k][0] === wd && (k === 'Dynamite') === aew); air = k && wd; }   // шоу не назване або спецвипуск щотижневого
  const day = air == null ? d : addDays(d, (air - wd + 7) % 7);
  if (k) return zonedMs(addDays(day, 1), SHOWN[k][1], 'kyiv');
  return (air == null && big.length ? Math.max(...big) : zonedMs(day, '20:00', 'ny')) + SHOW_LIVE;
}
let champsT = 0;                             // таймер до найближчого показу: сторінка оновиться сама
function applyChamps(rows) {
  let n = 0, next = Infinity; const now = Date.now();
  for (const [t, d, who, ev] of rows) {
    const h = TITLE_HISTORY[t], last = h && h[h.length - 1]; if (!last || last[1] === 1 || last[1] === 2 || !/^\d{4}-\d\d-\d\d$/.test(d) || d <= last[0]) continue;
    const at = shownAt(t, d, ev); if (now < at) { next = Math.min(next, at); continue; }
    if (!who) { if (last[1]) { h.push([d, 0]); n++; } continue; }
    if (who.some(k => !WRESTLERS[k])) continue;
    const had = Array.isArray(last[1]) ? last[1].map(x => (TITLE_PEOPLE[x] || [x])[0]).sort().join() : '';
    if (had === [...who].sort().join()) continue;
    h.push([d, who.map(k => { const nm = WRESTLERS[k].name; TITLE_PEOPLE[nm] ||= [k, '']; return nm; }), ev]); n++;
    if (!isAdmin()) who.forEach(k => { const T = WRESTLERS[k].titles ||= {}; T[t] = (T[t] || 0) + 1; });   // адміну — без цього, щоб число не потрапило в правку
  }
  if (n) { REC_BY = null; calcCrowns(); }
  clearTimeout(champsT); if (next - now < 864e5) champsT = setTimeout(() => champsShow(rows), next - now + 1000);
  return n;
}
async function loadChamps() {
  let c = null; try { c = JSON.parse(localStorage.getItem(WIKI_LS) || 'null'); } catch (e) {}
  if (!c || !(Date.now() - c.at < WIKI_TTL)) try {
    const pages = await Promise.all(WIKI_CHAMPS.map(p => fetch(`https://en.wikipedia.org/w/api.php?action=parse&page=${p}&prop=text&redirects=1&format=json&formatversion=2&origin=*`).then(r => r.json())));
    const rows = pages.flatMap(p => wikiRows(p.parse.text));
    if (rows.length > 10) { c = { at: Date.now(), rows }; try { localStorage.setItem(WIKI_LS, JSON.stringify(c)); } catch (e) {} }
  } catch (e) {}                             // нема мережі чи сторінка змінилась — лишаються наші дані
  if (!c || !Array.isArray(c.rows)) return;
  champsAt = c.at; champsShow(c.rows);
}
function champsShow(rows) {
  const n = applyChamps(rows);
  if (tab === 'ratings' && (kSec === 'champs' || kSec === 'stats')) renderRatings();
  if (n) drawHomeChamps();
  if (n && /^#[wt]-/.test(location.hash) && detail.classList.contains('open')) { const y = detail.scrollTop; route(); detail.scrollTop = y; }
}
/* Блок на головній: на ПК — вузькі плитки з фото, під мишкою плитка розсувається (ім'я, титул, дні); на телефоні й планшеті — стрічка вже розгорнутих. */
const HOME_CHAMPS = ['WWE Championship', 'World Heavyweight Championship', "WWE Women's Championship", "Women's World Championship", 'Intercontinental Championship', 'United States Championship',
  'AEW World Championship', "AEW Women's Championship", 'AEW TNT Championship', 'NXT Championship', "NXT Women's Championship"];   // лише головні титули, у такому порядку
function champTile(t) {
  const all = titleReigns(t), r = all && all[all.length - 1]; if (!r || r.gap === 'end') return '';
  const hid = saved.noTitles, who = hid ? [] : r.who || [], photo = w => photoAt(w.k, r.d), cut = w => CUT_RE.test(photo(w));
  const ph = who.map(w => { const ini = `<span class="ch-ini">${esc(initials(w.nm))}</span>`;
    return `<span class="ch-ph${cut(w) ? '' : ' solid'}">${photo(w) ? `<img src="${esc(photo(w))}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.outerHTML=this.dataset.fb" data-fb="${esc(ini)}">` : ini}</span>`; }).join('');
  const nms = who.map(w => who.length > 2 ? w.nm.split(' ').pop() : w.nm), nm = nms.length > 1 ? nms.slice(0, -1).join(', ') + ' & ' + nms[nms.length - 1] : nms[0] || (hid ? 'Сховано' : 'Вакантний');
  const ttl = (CHAMP_UA[t] || t).replace(/^Північноамериканськ(ий|а)/, 'Північноамер.').replace(/^Інтерконтинентальн(ий|а)/, 'Інтерконт.');
  return `<a class="hc-i${who.length ? '' : ' vac'}" href="#t-${encodeURIComponent(t)}">${beltImg(t, 'hc-b')}
    ${ph ? `<span class="hc-f ch-p${who.length > 1 ? (who.length === 2 && who.every(cut) ? ' two' : ' cols') + (who.length > 2 ? ' tri' : '') : ''}">${ph}</span>` : ''}
    <span class="hc-t"><small>${esc(ttl)}</small><b>${esc(nm)}</b>${who.length ? `<i>${r.days ? `${r.days} ${pDays(r.days)}` : 'щойно'}</i>` : ''}</span></a>`;
}
function champsHomeHTML() {
  return `<section class="sec" id="homeChamps"><div class="sec-h hc-h"><h2>Чинні чемпіони</h2>
      <button type="button" class="hc-s" data-notitles>${saved.noTitles ? 'Показати' : 'Сховати'}</button>
      <a class="sec-more" href="#champions">Усі →</a></div>
    <div class="hc">${HOME_CHAMPS.map(champTile).join('')}</div></section>`;
}
function drawHomeChamps() { const x = $('homeChamps'); if (x) x.outerHTML = champsHomeHTML(); }
const spoilBtn = () => `<button type="button" class="chip sp-btn" data-notitles>${saved.noTitles ? '👁 Показати чемпіонів' : '🙈 Сховати чемпіонів'}</button>`;
/* Картки-плакати. WWE і NXT — фото чемпіона без фону (PNG) поверх розмитого пояса; AEW — фото з власним фоном на всю картку (solid), команди й тріо — стовпчиками (cols). */
const CHAMP_UA = {
  'WWE Championship': 'Беззаперечний WWE чемпіон', 'World Heavyweight Championship': 'Чемпіон світу у важкій вазі', "WWE Women's Championship": 'Чемпіонка WWE', "Women's World Championship": 'Чемпіонка світу',
  'Intercontinental Championship': 'Інтерконтинентальний чемпіон', 'United States Championship': 'Чемпіон США', "Women's Intercontinental Championship": 'Інтерконтинентальна чемпіонка', "United States Women's Championship": 'Чемпіонка США',
  'World Tag Team Championship': 'Командні чемпіони світу', 'WWE Tag Team Championship': 'Командні чемпіони WWE', "Women's Tag Team Championship": 'Командні чемпіонки WWE',
  'NXT Championship': 'Чемпіон NXT', "NXT Women's Championship": 'Чемпіонка NXT', 'NXT North American Championship': 'Північноамериканський чемпіон NXT', "NXT Women's North American Championship": 'Північноамериканська чемпіонка NXT', 'NXT Tag Team Championship': 'Командні чемпіони NXT',
  'AEW World Championship': 'Чемпіон світу AEW', "AEW Women's Championship": 'Чемпіонка світу AEW', 'AEW International Championship': 'Міжнародний чемпіон AEW', 'AEW Continental Championship': 'Континентальний чемпіон AEW',
  'AEW National Championship': 'Національний чемпіон AEW', 'AEW TNT Championship': 'Чемпіон TNT', 'AEW TBS Championship': 'Чемпіонка TBS', 'AEW Tag Team Championship': 'Командні чемпіони AEW',
  "AEW Women's Tag Team Championship": 'Командні чемпіонки AEW', 'AEW Trios Championship': 'Чемпіони тріо AEW',
  'TNA World Championship': 'Чемпіон світу TNA', 'TNA Knockouts World Championship': 'Чемпіонка світу TNA', 'TNA International Championship': 'Міжнародний чемпіон TNA', 'TNA X-Division Championship': 'Чемпіон X-Division', 'TNA Knockouts Television Championship': 'Телевізійна чемпіонка TNA',
  'TNA World Tag Team Championship': 'Командні чемпіони TNA', 'TNA Knockouts World Tag Team Championship': 'Командні чемпіонки TNA',
};
function champPoster(t, r) {
  const hid = saved.noTitles, who = hid ? [] : r.who || [], belt = TITLE_IMAGES[t], cut = w => CUT_RE.test(photoAt(w.k, r.d));
  const ph = who.map(w => { const u = photoAt(w.k, r.d), ini = `<span class="ch-ini">${esc(initials(w.nm))}</span>`;
    return `<a class="ch-ph${cut(w) ? '' : ' solid'}" href="${w.k ? '#w-' + esc(w.k) : '#t-' + encodeURIComponent(t)}" tabindex="-1" aria-hidden="true">${u ? `<img src="${esc(u)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.outerHTML=this.dataset.fb" data-fb="${esc(ini)}">` : ini}</a>`; }).join('');
  const nm = who.length ? who.map(w => w.k ? `<a class="ch-w" href="#w-${esc(w.k)}">${esc(w.nm)}</a>` : `<span class="ch-w">${esc(w.nm)}</span>`).reduce((a, x, i) => a + (i === who.length - 1 ? ' <i>&amp;</i> ' : ', ') + x) : `<span class="ch-vac">${hid ? 'Чемпіона сховано' : 'Титул вакантний'}</span>`;
  return `<div class="ch-c ch-p${who.length > 1 ? (who.length === 2 && who.every(cut) ? ' two' : ' cols') + (who.length > 2 ? ' tri' : '') : ''}">
    ${belt ? `<div class="ch-bg"><img src="${esc(belt)}" alt="" loading="lazy"></div>` : ''}${ph || (belt ? `<a class="ch-belt" href="#t-${encodeURIComponent(t)}" tabindex="-1" aria-hidden="true">${beltImg(t, '')}</a>` : '')}
    ${hid ? '' : `<div class="ch-go">${watchLink(reignEpisode(t, r))}</div>`}
    <div class="ch-cap"><div class="ch-n">${nm}</div><div class="ch-l"><a href="#t-${encodeURIComponent(t)}" title="${esc(t)}${hid ? '' : ` · з ${fmtDate(r.d)}${r.ev ? ` · ${esc(r.ev)}` : ''}`}">${esc(CHAMP_UA[t] || t)}</a>${who.length ? `<b>${r.days ? `${r.days} ${pDays(r.days)}` : 'щойно'}</b>` : ''}</div></div></div>`;
}
function champsHTML(org, q) {
  const cards = CHAMP_ORGS[org].filter(t => TITLE_HISTORY[t] && (!q || t.toLowerCase().includes(q))).map(t => {
    const all = titleReigns(t), r = all[all.length - 1]; if (!r || r.gap === 'end') return ''; return champPoster(t, r);
  }).join('');
  const at = champsAt && new Date(champsAt);
  return `<section class="sec"><div class="sec-h"><h2>Чинні чемпіони <small>${org}</small></h2>${spoilBtn()}</div>
    <div class="k-note">Обережно, спойлери: тут може бути чемпіон із шоу, яке ми ще не переклали. ${org === 'TNA' ? 'Зміни додаємо після ефіру' : 'Список оновлюється сам'}${org !== 'TNA' && at ? `, звірено ${fmtDate(isoDay(at))} о ${String(at.getHours()).padStart(2, '0')}:${String(at.getMinutes()).padStart(2, '0')}` : ''}.</div>
    <div class="${cards ? 'ch-grid' : 'k-titles'}">${cards || '<div class="muted-note">Нічого не знайдено</div>'}</div></section>`;
}
/* Рекорди за титулами в профілі: рахуються самі з історії титулів (js/title-history.js) і кількості чемпіонств у базі.
   Дні й «найбільше» — лише де закінчених чемпіонств щонайменше REC_MIN; нічия — до REC_TIE рестлерів / команд, більше — рекорду нема.
   Титул США — окремо WCW (до 18.11.2001) і WWE (з 2003), хоча в TITLE_HISTORY для сторінки титулу це одна історія. */
const REC_MIN = 5, REC_TIE = 3, REC_ONCE = new Set(['24/7 Championship', 'Hardcore Championship']);
const REC_FAMS = { world: 'світових титулів WWE', wworld: 'жіночих світових титулів WWE', tag: 'командних титулів WWE', wtag: 'жіночих командних титулів WWE', mid: 'другорядних титулів WWE', wmid: 'жіночих другорядних титулів WWE', nxt: 'титулів NXT', wnxt: 'жіночих титулів NXT' };
let REC_BY = null;
function buildRecords() {
  const by = {}, US = 'United States Championship', US_WWE = '2001-11-18';
  const put = (id, r) => { if (WRESTLERS[id]) (by[id] ||= []).push(r); };
  // рекордсмени: [значення, ...]; best = 1 — найбільше, −1 — найменше
  const tops = (list, val, best = 1) => { if (!list.length) return []; const m = list.reduce((a, x) => best * val(x) > best * a ? val(x) : a, val(list[0])); const t = list.filter(x => val(x) === m); return t.length <= REC_TIE ? t : []; };
  const days = n => n ? `${n.toLocaleString('uk-UA')} ${pDays(n)}` : 'менше доби';
  const reign = (r, type, t, sub, more) => r.who.forEach(w => put(w.id, { type, t, sub, team: r.who.length > 1, mates: r.who.filter(x => x !== w).map(x => x.nm), ...more }));
  for (const t of Object.keys(typeof TITLE_HISTORY === 'object' ? TITLE_HISTORY : {})) {
    const all = titleReigns(t).filter(r => t !== US || r.d >= US_WWE), rs = all.filter(r => r.who), end = all[all.length - 1], y = r => r.d.slice(0, 4);
    if (!rs.length) continue;
    if (end.gap === 'end') reign(rs[rs.length - 1], 'last', t, `титул існував до ${fmtDate(end.d)}`);
    reign(rs[0], 'first', t, `з ${fmtDate(rs[0].d)}`);
    const done = rs.filter(r => !r.now); if (done.length < REC_MIN) continue;
    tops(rs, r => r.days).forEach(r => reign(r, 'long', t, `${days(r.days)} · ${y(r)}${r.now ? ', триває' : ''}`));
    tops(done, r => r.days, -1).forEach(r => reign(r, 'short', t, `${days(r.days)} · ${y(r)}`));
    const P = {};
    for (const r of rs) for (const w of r.who) { const p = P[w.id] ||= { id: w.id, d: 0, n: 0, gap: 0 }; if (p.n && thDays(p.end, r.d) > p.gap) { p.gap = thDays(p.end, r.d); p.g = `${p.end.slice(0, 4)} → ${y(r)}`; }
      p.d += r.days; p.n++; p.end = isoDay(new Date(thUTC(r.d) + r.days * 864e5 + 432e5)); }
    const ps = Object.values(P);
    tops(ps, p => p.d).forEach(p => p.n > 1 && put(p.id, { type: 'total', t, sub: `${days(p.d)} за ${p.n} ${plural(p.n, 'чемпіонство', 'чемпіонства', 'чемпіонств')}` }));
    tops(ps, p => p.gap).forEach(p => p.gap > 365 && put(p.id, { type: 'gap', t, sub: `${Math.floor(p.gap / 365.25)} ${pYears(Math.floor(p.gap / 365.25))} · ${p.g}` }));
    const old = []; if (agesKnown(rs)) for (const r of rs) for (const w of r.who) if (w.born) { const a = thAge(w.born, r.d); old.push({ w, r, a, v: a[0] * 366 + a[1] }); }
    tops(old, x => x.v).forEach(x => put(x.w.id, { type: 'old', t, sub: `${x.a[0]} ${pYears(x.a[0])} · ${y(x.r)}` }));
    const cnt = Object.keys(WRESTLERS).map(k => ({ k, n: (WRESTLERS[k].titles || {})[t] || 0 })), top = tops(cnt, x => x.n);
    top.forEach(x => x.n > 1 && put(x.k, { type: 'most', t, sub: `×${x.n}`, tie: top.filter(o => o !== x).map(o => WRESTLERS[o.k].name) }));
  }
  // 24/7 і Hardcore переходили по кілька разів на день — у «Найбільше другорядних» кожен рахується один раз (просив власник 25.12.2026)
  const once = t => Object.fromEntries(Object.entries(t || {}).map(([x, n]) => [x, REC_ONCE.has(x) ? Math.min(n, 1) : n]));
  const fam = Object.keys(WRESTLERS).map(k => ({ k, f: Object.fromEntries(titleFamilies(once(WRESTLERS[k].titles), k).map(g => [g.f.id, g.n])) }));
  for (const f in REC_FAMS) { const top = tops(fam, x => x.f[f] || 0);
    top.forEach(x => x.f[f] > 1 && !(by[x.k] || []).some(r => r.type === 'most' && famOf(r.t) === f && r.sub === `×${x.f[f]}`) && put(x.k, { type: 'fam', fam: f, sub: `×${x.f[f]}`, once: f === 'mid' && [...REC_ONCE].some(t => (WRESTLERS[x.k].titles || {})[t] > 1), tie: top.filter(o => o !== x).map(o => WRESTLERS[o.k].name) })); }
  const T = ['fam', 'most', 'long', 'first', 'total', 'last', 'old', 'gap', 'short'], fr = r => r.fam ? -1 : famRank(famOf(r.t));
  for (const k in by) by[k].sort((a, b) => T.indexOf(a.type) - T.indexOf(b.type) || fr(a) - fr(b) || (TITLE_ORDER[a.t] ?? 99) - (TITLE_ORDER[b.t] ?? 99));
  return by;
}
const titleRecords = k => (REC_BY ||= buildRecords())[k] || [];
const REC_SHOWN = 6;
function recordsHTML(k) {
  const L = titleRecords(k); if (!L.length) return '';
  const f = FEMALE.has(k), ch = r => r.team ? (f ? 'чемпіонки' : 'чемпіони') : f ? 'чемпіонка' : 'чемпіон', adj = (r, m, w, p) => r.team ? p : f ? w : m;
  const head = r => ({ fam: `Найбільше ${REC_FAMS[r.fam]}`, most: 'Найбільше чемпіонств', long: 'Найдовше чемпіонство', total: 'Найбільше днів з титулом', gap: 'Найдовша перерва між чемпіонствами', short: 'Найкоротше чемпіонство',
    first: `${adj(r, 'Найперший', 'Найперша', 'Найперші')} ${ch(r)}`, last: `${adj(r, 'Останній', 'Остання', 'Останні')} ${ch(r)}`, old: `${f ? 'Найстарша чемпіонка' : 'Найстарший чемпіон'}` })[r.type];
  const card = r => { const w = [...(r.mates || []), ...(r.tie || [])];
    const body = `<span class="rec-i">${r.t ? beltIcon(r.t) : '🏆'}</span><div><b>${head(r)}</b>${r.t ? `<small>${esc(r.t)}</small>` : ''}<span>${esc(r.sub)}${w.length ? ` · разом з ${esc(w.join(', '))}` : ''}${r.once ? ' · 24/7 і Hardcore — по одному разу' : ''}</span></div>`;
    return r.t ? `<a class="yg-i rec" href="#t-${encodeURIComponent(r.t)}">${body}</a>` : `<div class="yg-i rec">${body}</div>`; };
  return `<div class="d-h">Рекорди за титулами · ${L.length}</div><div class="yg">${L.slice(0, REC_SHOWN).map(card).join('')}</div>${L.length > REC_SHOWN
    ? `<details class="more-l"><summary>Показати всі рекорди (ще ${L.length - REC_SHOWN})</summary><div class="yg">${L.slice(REC_SHOWN).map(card).join('')}</div></details>` : ''}`;
}
const norm0 = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
/* «Інші титули й досягнення» внизу сторінки титулу (26.12.2026): пошук і згорнуті групи (ті самі родини, що в профілі) замість суцільного списку.
   Група цього титулу — перша; розгорнута, якщо невелика */
const OT_OPEN = 12;
const otHay = (n, m, fam) => ' ' + advWords([n, lat2cyr(n), fam, CHAMP_UA[n], ...SG_TITLE_UA.filter(([re]) => re.test(n)).map(x => x[1]), /\bNXT\b/.test(n) ? 'нхт некст' : '', m.award ? 'досягнення нагорода' : ''].join(' ')).join(' ');
function otherTitlesHTML(t) {
  const AW = 'award', own = ALL_TITLES[t] && ALL_TITLES[t].award ? AW : famOf(t), G = {};
  for (const [n, m] of Object.entries(ALL_TITLES)) if (n !== t) (G[m.award ? AW : famOf(n)] ||= []).push([n, m]);
  const name = id => id === AW ? 'Досягнення' : TITLE_FAMILIES.find(f => f.id === id).name, co = id => name(id).replace(/^.* в (WWE|WCW|AEW)$/, '$1').replace(/^Жіночі /, ''), rank = id => id === own ? -100 : id === AW ? 100 : famRank(id) - (own !== AW && co(id) === co(own) ? 50 : 0);   // спершу ця група, далі решта груп тієї самої компанії
  const ids = Object.keys(G).sort((a, b) => rank(a) - rank(b)); if (!ids.length) return '';
  const chip = (n, m, id) => `<a class="belt ${m.award ? 'aw' : ''} ${TITLE_IMAGES[n] ? 'has-img' : ''}" href="#t-${encodeURIComponent(n)}" data-q="${esc(otHay(n, m, name(id)))}">${TITLE_IMAGES[n] ? beltImg(n, 'bimg') : (m.award ? '⭐ ' : '🏆 ')}${esc(n)}<b>${m.holders}</b></a>`;
  return `<div class="d-h">Інші титули й досягнення</div>
    <input class="search ot-q" type="search" placeholder="Знайти титул чи досягнення…" aria-label="Знайти титул чи досягнення" autocomplete="off">
    <div class="tfams">${ids.map(id => { const L = G[id].sort((a, b) => id === AW ? b[1].holders - a[1].holders : (TITLE_ORDER[a[0]] ?? 99) - (TITLE_ORDER[b[0]] ?? 99)), open = id === own && L.length <= OT_OPEN;
      return `<details class="tfam"${open ? ' open data-o="1"' : ''}><summary><span>${esc(name(id))}</span><b>${L.length}</b></summary><div class="belts">${L.map(([n, m]) => chip(n, m, id)).join('')}</div></details>`; }).join('')}</div>
    <div class="muted-note ot-no" hidden>Нічого не знайдено</div>`;
}
detail.addEventListener('input', e => {
  if (!e.target.matches('.ot-q')) return;
  const q = advWords(e.target.value); let any = false;
  detail.querySelectorAll('.tfam').forEach(g => {
    let n = 0; g.querySelectorAll('.belt').forEach(a => { a.hidden = !q.every(w => a.dataset.q.includes(' ' + w)); if (!a.hidden) n++; });
    g.hidden = !n; g.open = q.length ? n > 0 : !!g.dataset.o; g.querySelector('summary b').textContent = n; any ||= n > 0;
  });
  detail.querySelector('.ot-no').hidden = any;
});
detail.addEventListener('keydown', e => {      // Enter — перший знайдений
  if (e.key !== 'Enter' || !e.target.matches('.ot-q') || !e.target.value.trim()) return;
  const a = detail.querySelector('.tfam:not([hidden]) .belt:not([hidden])'); if (a) location.hash = a.getAttribute('href');
});
/* Спільний топ (joint у TITLE_FAMILIES, напр. UFC): сторінка будь-якого титулу групи показує чемпіонів усієї групи, під іменем — який саме титул */
const jointFam = t => TITLE_FAMILIES.find(f => f.joint && f.titles.includes(t));
function crownNearHTML(t) {                  // «супер жорсткий тіпочок»: хто вже закрив коло, а в наступному бракує одного титулу
  const L = /тіпочка$/.test(t) ? CROWN_NEAR[t] || [] : []; if (!L.length) return '';
  return `<div class="d-h">Кому бракує одного титулу</div><div class="rels">${L.map(([k, no]) => { const p = PEOPLE[k.toLowerCase()] || { low: k.toLowerCase(), raw: k, apps: [] };
    return `<a class="rel" href="#w-${esc(k)}"><div class="td-av">${avatarHTML(p, WRESTLERS[k].name)}</div><div><b>${esc(WRESTLERS[k].name)}</b><small>${esc(no)}</small></div></a>`; }).join('')}</div>`;
}
function openTitle(t) {
  current = null; gcHit('/t/' + t, t);
  const jf = jointFam(t), own = w => jf ? jf.titles.filter(x => (w.titles || {})[x] > 0) : [];
  const meta = ALL_TITLES[t] || { award: false };
  const list = Object.keys(WRESTLERS)
    .map(k => { const w = WRESTLERS[k]; return { k, w, n: jf ? own(w).reduce((s, x) => s + w.titles[x], 0) : (w.titles || {})[t] || (w.awards || {})[t] || 0 }; })
    .filter(x => x.n > 0)
    .sort((a, b) => b.n - a.n || seasonNo(t, a.k) - seasonNo(t, b.k) || a.w.name.localeCompare(b.w.name));   // реаліті — за сезонами
  const max = list.length ? list[0].n : 1;
  const total = list.reduce((s, x) => s + x.n, 0);
  let pos = 0, prev = null;
  const rows = list.map((x, i) => {
    if (x.n !== prev) { pos = i + 1; prev = x.n; }
    const medal = pos === 1 ? '🥇' : pos === 2 ? '🥈' : pos === 3 ? '🥉' : pos;
    const p = PEOPLE[x.k.toLowerCase()], ty = (jf ? own(x.w) : [t]).map(o => (TITLE_PHOTO[o] || {})[x.k]).find(Boolean);   // фото саме з цим титулом
    return `<li class="${pos <= 3 ? 'top' + pos : ''}"><a href="#w-${esc(x.k)}">
      <span class="pos">${medal}</span>
      <div class="avatar">${avatarHTML(p, x.w.name, ty && yearPhoto(x.k, ty))}</div>
      <div><div class="nm">${esc(x.w.name)}</div>${own(x.w).map(o => `<div class="br">🏆 ${esc(o)}</div>`).join('')}${awardNote(t, x.k) ? `<div class="br">⭐ ${esc(awardNote(t, x.k))}</div>` : ''}${x.w.brand ? `<div class="br">${esc(x.w.brand)}</div>` : ''}
        <div class="bar2"><div style="width:${Math.round(x.n / max * 100)}%"></div></div></div>
      <span class="cnt">×${x.n}</span>
    </a></li>`;
  }).join('');
  const hist = titleHistoryHTML(t);
  detail.innerHTML = `
    <div class="panel">
      <div class="t-head t-big">
        ${TITLE_IMAGES[t] ? `<div class="t-belt">${beltImg(t, '')}</div>` : `<div class="t-icon">${meta.award ? '⭐' : '🏆'}</div>`}
        <div class="t-name">${esc(t)}</div>
        <div class="t-sub">${jf ? `Усі чемпіони ${esc(jf.name)}: ` : ''}${list.length} ${plural(list.length, 'рестлер', 'рестлери', 'рестлерів')} у каталозі · разом ${total} ${plural(total, 'раз', 'рази', 'разів')}</div>
        <button class="close" aria-label="Закрити">×</button>
      </div>
      <div class="body">
        ${CROWN_INFO[t] ? `<div class="muted-note crown-i">${esc(CROWN_INFO[t])}</div>` : ''}
        ${hist ? `<div class="th-tabs" role="tablist"><button class="on" data-th="h">Історія</button><button data-th="r">У кого найбільше</button></div><div data-thp="h">${hist}</div>` : ''}
        <div data-thp="r"${hist ? ' hidden' : ''}>
        ${list.length ? `<ul class="rank ${meta.award ? 'aw' : ''}">${rows}</ul>` : '<div class="muted-note">Ні в кого в каталозі немає цього титулу.</div>'}
        <div class="d-hint" style="margin-top:14px">Рахуються тільки рестлери, які є в каталозі.</div></div>
        ${hist ? '' : beltDesignsHTML(t)}
        ${crownNearHTML(t)}
        ${otherTitlesHTML(t)}
      </div>
    </div>`;
  fillDefenses();
  showOverlay();
}

detail.addEventListener('click', e => {        // сторінка титулу: дизайн пояса — велика картинка й лише його чемпіонства; ще раз — усі
  const b = e.target.closest('[data-bd]'); if (!b) return;
  const on = b.getAttribute('aria-pressed') !== 'true', by = detail.querySelector('[data-thby][aria-pressed="true"]'), big = detail.querySelector('.t-belt img');
  detail.querySelectorAll('.bd').forEach(x => x.setAttribute('aria-pressed', on && x === b));
  if (big) { big.dataset.src ||= big.getAttribute('src'); big.src = on ? 'posters/titles/' + b.dataset.bd : big.dataset.src; }
  if (!detail.querySelector('.th-l')) { if (on && big) big.scrollIntoView({ block: 'center' }); return; }   // титул без історії
  detail.querySelector('.th-l').innerHTML = thDraw(by ? by.dataset.thby : 'date', on ? b.dataset.bd : '');
  if (on) detail.querySelector('.th-l').scrollIntoView({ block: 'start' });   // дизайни — під списком, тож повертаємо до нього
});
detail.addEventListener('click', e => {        // профіль: «Коли виграв титули» — розгорнути / згорнути
  const g = e.target.closest('[data-rg]'); if (!g || e.target.closest('a')) return;
  const open = g.classList.contains('open'), b = g.querySelector('.rg-b'); if (open && !e.target.closest('.rg-b')) return;
  b.dataset.t ||= b.textContent; g.classList.toggle('open', !open); g.querySelectorAll('.th > li').forEach((li, i) => { li.inert = open && i > 0; });
  b.setAttribute('aria-expanded', !open); b.textContent = open ? b.dataset.t : 'Згорнути';
  if (open) g.previousElementSibling.scrollIntoView({ block: 'nearest' });
});
document.addEventListener('click', e => {
  if (!e.target.closest('[data-notitles]')) return;
  saved.noTitles = !saved.noTitles; persist();
  const p = detail.querySelector('.wpanel'); if (p) p.classList.toggle('no-t', saved.noTitles);
  if (tab === 'ratings' && (kSec === 'champs' || kSec === 'stats')) renderRatings();
  drawHomeChamps();
});
detail.addEventListener('click', e => {        // історія титулу: за датою / за захистами
  const b = e.target.closest('[data-thby]'); if (!b || b.getAttribute('aria-pressed') === 'true') return;
  b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); const pk = detail.querySelector('.bd[aria-pressed="true"]'); detail.querySelector('.th-l').innerHTML = thDraw(b.dataset.thby, pk ? pk.dataset.bd : '');
});
detail.addEventListener('click', e => {
  const b = e.target.closest('[data-th]'); if (!b) return;
  b.parentNode.querySelectorAll('[data-th]').forEach(x => x.classList.toggle('on', x === b));
  detail.querySelectorAll('[data-thp]').forEach(x => { x.hidden = x.dataset.thp !== b.dataset.th; });
});

/* ---------- «Матчі між собою» в «Порівняти» ----------
   База js/matches-data.js (генерує tools/h2h/build.py у notes) важить ~0,5 МБ стиснутою, тому вантажиться лише тут.
   MATCH_DB: P — люди («Ім'я|інші імена»; «?» — тезка, за іменем не шукати), E — шоу [дата, назва, 1 — PLE / 2 — запис], T — підписи,
   M — [шоу, результат (0 — перемога, 1 — DQ, 2 — CO, 3 — здача, 4 — без переможця; +8 — титул змінив власника), тип, титул, переможці, решта сторін…].
   Матчі з наших кардів, яких у базі нема, додаються самі — поки без переможця. */
const MATCH_DB_V = '144706f8';
let mdbWait = null, mdbIdx = null;
const mnz = s => String(s || '').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g, '');
function loadMatchDB() {
  if (window.MATCH_DB) return Promise.resolve(window.MATCH_DB);
  return mdbWait ||= new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = 'js/matches-data.js?v=' + MATCH_DB_V;
    s.onload = () => window.MATCH_DB ? ok(window.MATCH_DB) : no(); s.onerror = no; document.head.append(s);
  }).catch(() => { mdbWait = null; throw new Error('db'); });
}
function mdbPerson(k) {                       // профіль → людина в базі; нові профілі знаходяться за іменем
  const D = window.MATCH_DB, w = WRESTLERS[k] || {};
  if (!mdbIdx) { mdbIdx = new Map(); D.P.forEach((p, i) => p.split('|').forEach(n => { const x = n[0] === '?' ? '' : mnz(n); if (x && !mdbIdx.has(x)) mdbIdx.set(x, i); })); }
  const find = n => { const x = mnz(n); return x ? mdbIdx.get(x) ?? mdbIdx.get('the' + x) ?? mdbIdx.get(x.replace(/^the/, '')) : null; };
  if (w.mdb) return find(w.mdb) ?? null;
  if (D.who[k] != null) return D.who[k] < 0 ? null : D.who[k];
  for (const n of [w.name, k, ...Object.keys(NAME_ALIASES).filter(a => NAME_ALIASES[a] === k)]) { const i = find(n); if (i != null) return i; }
  return null;
}
/* Те саме з наших кардів: рядки, де вони по різні боки «vs» */
function cardSides(s, v) {
  return fightersText(s).replace(/#[\p{L}\p{N}_]+\s*\((?=[^()]*#)/gu, ' (').split(/\bvs\b\.?|проти/i).map(x => {   // «#Команда (#A & #B)» — лише A і B
    const o = new Set();
    for (const m of x.matchAll(TAG_RE)) { if (/^\d$/.test(m[1])) continue;   // «#1 Contender» — не ім'я
      const l = aliasLow(tagFor(m[1], v)), t = teamOn(l, v.date); if (t.length) t.forEach(y => y[1] || o.add(y[0].toLowerCase())); else o.add(l); }
    return [...o];
  }).filter(x => x.length);
}
function cardDuels(a, b, same) {             // same — вони в одній команді, інакше по різні боки
  const A = a.toLowerCase(), B = b.toLowerCase(), out = [];
  for (const v of VIDEOS) {
    if (!v.date || !v._tags.has(A) || !v._tags.has(B)) continue;
    for (const s of v.segments || []) {
      if (!IS_MATCH.test(s) || !/\bvs\b|проти/i.test(s)) continue;
      if (NOT_MATCH.test(s)) continue;
      const S = cardSides(s, v), i = S.findIndex(x => x.includes(A)), j = S.findIndex(x => x.includes(B));
      if (i < 0 || j < 0 || (i === j) !== !!same || S.length < 2 || S.flat().length > 16) continue;
      out.push({ v, S, one: S.length === 2 && S[0].length === 1 && S[1].length === 1 });
    }
  }
  return out;
}
const RECAPS = new Set(['RAW — 26.12.2022']);   // випуски-огляди: матчі в карді — повтори за рік
const dayDiff = (a, b) => (Date.parse(a) - Date.parse(b)) / 864e5;
function duels(a, b, same) {
  const D = window.MATCH_DB, ia = mdbPerson(a), ib = mdbPerson(b), L = [];
  if (ia != null && ib != null && ia !== ib) for (const m of D.M) {
    let sa = -1, sb = -1;
    for (let i = 4; i < m.length; i++) { if (m[i].includes(ia)) sa = i; if (m[i].includes(ib)) sb = i; }
    if (sa < 0 || sb < 0 || (sa === sb) !== !!same) continue;
    const [d, ev, fl] = D.E[m[0]], S = m.slice(4), win = m[1] & 7;
    L.push({ d, ev, ple: !!(fl & 1), tape: !!(fl & 2), win, chg: !!(m[1] & 8), type: D.T[m[2]], title: D.T[m[3]], S: S.map(s => s.map(i => i === ia ? a : i === ib ? b : D.P[i].split('|')[0].replace(/^\?/, ''))),
      one: S.length === 2 && S[0].length === 1 && S[1].length === 1, who: win === 7 ? '?' : win === 4 ? '' : sa === 4 ? 'a' : sb === 4 ? 'b' : 'x' });
  }
  // наші випуски: підставляємо кнопку й дату ефіру; нема в базі — додаємо рядок
  const link = (c, r) => { r.v = c.v; if (r.tape || dayDiff(c.v.date, r.d) > 2) { r.d = c.v.date; r.tape = false; } return true; }, close = (c, L) => L.sort((x, y) => Math.abs(dayDiff(c.v.date, x.d)) - Math.abs(dayDiff(c.v.date, y.d)));
  const left = cardDuels(a, b, same).filter(c => {
    const near = close(c, L.filter(x => !x.v && dayDiff(c.v.date, x.d) >= -1 && dayDiff(c.v.date, x.d) <= (x.tape ? 30 : 2)));
    // спершу — такий самий матч; інакше той самий день: у карді менеджер буває записаний як учасник («#TripleH /w #RicFlair»)
    const r = near.find(x => x.one === c.one) || near.find(x => Math.abs(dayDiff(c.v.date, x.d)) <= 1);
    return !(r && link(c, r)); });
  for (const c of left) {
    if (c.v.category === 'Спецвипуски' || RECAPS.has(c.v.title)) continue;                                                   // повтори старих матчів
    if (L.some(x => x.v && x.v !== c.v && x.one === c.one && Math.abs(dayDiff(c.v.date, x.v.date)) <= 1)) continue;     // той самий матч у двох наших випусках
    // записане наперед шоу без позначки в базі (Dynamite / Collision 2024–2025) або неточна дата випуску
    const r = close(c, L.filter(x => !x.v && x.one === c.one && (Math.abs(dayDiff(c.v.date, x.d)) <= 5 || Math.abs(dayDiff(c.v.date, x.d)) <= 60 && mnz(x.ev) === mnz(c.v.title))))[0];
    if (r) link(c, r);
    else L.push({ d: c.v.date, ev: '', v: c.v, ple: c.v.category === 'PLE' || isPPV(c.v), win: -1, type: '', title: '', S: c.S.map(s => s.map(x => x === a.toLowerCase() ? a : x === b.toLowerCase() ? b : x)), one: c.one, who: '?' });
  }
  return L.sort((x, y) => y.d.localeCompare(x.d));
}
const HOW = ['', 'дискваліфікація', 'відлік', 'здача'];
/* Бренд шоу для кольору назви: PLE — фіолетовий, тижневі — кольором бренду */
const showBrand = (n, ple) => ple ? 'ple' : /^raw\b/i.test(n) ? 'raw' : /^smackdown/i.test(n) ? 'sd' : /^nxt/i.test(n) ? 'nxt' : /^(aew|dynamite|collision|rampage)/i.test(n) ? 'aew' : /nitro|thunder|^wcw|^worldwide|^power hour|^world championship wrestling|^saturday night$|^clash of the champions/i.test(n) ? 'wcw' : /impact|^tna/i.test(n) ? 'tna' : '';
/* Картка матчу: зверху шоу й дата, посередині сторони (a — ліворуч, b — праворуч, як у шапці), унизу титул, тип і «Дивитися».
   Зелений градієнт — з боку переможця. same — вони в одній команді: зліва вони, справа суперники */
function duelRow(r, a, b, same) {
  const nm = x => WRESTLERS[x] ? WRESTLERS[x].name : PEOPLE[x] ? nameLabel(PEOPLE[x].raw) : x;
  const names = s => s.map(x => x === a || x === b ? `<b>${esc(nm(x))}</b>` : esc(nm(x))).join(', ');
  const L = r.S.findIndex(x => x.includes(a)), R = same ? r.S.findIndex((x, i) => i !== L) : r.S.findIndex(x => x.includes(b)), W = r.who === '?' || r.win === 4 ? -1 : 0;
  const how = HOW[r.win] ? `<small>${HOW[r.win]}</small>` : '', won = `<span class="h2-w">Перемога${how}</span>`;
  const side = (i, c) => `<div class="h2-s ${c}${W === i ? ' win' : W >= 0 ? ' lose' : ''}"><div>${names(r.S[i])}</div>${W === i ? won : ''}</div>`;
  const rest = r.S.map((x, i) => i).filter(i => i !== L && i !== R);
  const show = (r.v ? r.v.title.replace(/\s*[—–-]\s*\d\d\.\d\d\.\d{4}$/, '') : r.ev).replace(/^(raw|smackdown)\b/i, x => x.toUpperCase());
  const foot = [r.title ? `<span class="h2-t gold">🏆 ${r.title === '*' ? 'Титульний матч' : esc(r.title)}${r.chg ? '<b>новий чемпіон</b>' : ''}</span>` : '', r.type ? `<span class="h2-t">${esc(r.type)}</span>` : '', r.v ? watchLink(r.v) : ''].join('');
  const cls = W < 0 ? 'n' : W === L ? 'a' : W === R ? (same ? 'l' : 'b') : 'n';
  return `<li class="h2-r ${cls}"><div class="h2-h"><span class="h2-e ${showBrand(show, r.ple)}">${esc(show)}</span><time>${r.ple ? '<em>PLE</em> · ' : ''}${fmtDate(r.d)}${r.tape ? '<small title="Дата зйомки: в ефір вийшло пізніше">зйомка</small>' : ''}</time></div>
    <div class="h2-m">${side(L, 'l')}<i>vs</i>${side(R, 'r')}</div>
    ${rest.length ? `<div class="h2-o">${rest.map(i => `<span>vs ${names(r.S[i])}${W === i ? ' ' + won : ''}</span>`).join('')}</div>` : ''}
    ${W < 0 ? `<div class="h2-nr">${r.who === '?' ? 'Результат невідомий' : 'Без переможця'}</div>` : ''}${foot ? `<div class="h2-f">${foot}</div>` : ''}</li>`;
}
const H2_SHOWN = 6;
let cmpFresh = false;                          // порівняння відкрито з непереглянутого випуску: там може бути результат цього ж матчу — переможці під кнопкою
function duelsHTML(a, b, open) {
  const L = duels(a, b), T = duels(a, b, true), one = L.filter(r => r.one), rest = L.filter(r => !r.one), n = w => one.filter(r => r.who === w).length, wa = n('a'), wb = n('b');
  const D = window.MATCH_DB, none = [a, b].filter(k => mdbPerson(k) == null), dr = one.filter(r => r.win === 4).length, un = n('?');
  const note = `<div class="h2-n">За нашими даними: телешоу й PLE WWE (з 1958 року), NXT, AEW, WCW, ECW і TNA, без хаус-шоу. Повна історія — до ${fmtDate(D.hist)}, далі дописуємо.</div>`;
  const head = '<div class="d-h">Матчі між собою</div>';
  if (!L.length && !T.length) return `${head}<div class="muted-note">${none.length ? `Не знайшли в базі матчів: ${esc(none.map(k => WRESTLERS[k].name).join(', '))}.` : 'На ТБ і PLE вони не билися між собою і не виступали в одній команді.'}</div>${note}`;
  if (!open && (saved.noTitles || saved.noSpoilers || cmpFresh)) return `${head}<div class="muted-note">Між собою: ${L.length} · В одній команді: ${T.length}</div><button type="button" class="chip h2-open">👁 Показати рахунок і переможців</button>`;
  const list = (R, id, same) => `<ul class="h2-l" data-n="${id}">${R.map((r, i) => duelRow(r, a, b, same).replace('<li ', i >= H2_SHOWN ? '<li hidden ' : '<li ')).join('')}</ul>${R.length > H2_SHOWN ? `<button type="button" class="chip h2-all">Показати всі · ${R.length}</button>` : ''}`;
  return `${head}
    ${one.length ? `<div class="cmp-score h2-sc"><b class="${wa > wb ? 'lead' : ''}">${wa}</b><span>сам на сам${dr ? `<small>без переможця: ${dr}</small>` : ''}${un ? `<small>ще не вписано: ${un}</small>` : ''}</span><b class="${wb > wa ? 'lead' : ''}">${wb}</b></div>${list(one, 'one')}`
      : `<div class="muted-note">Сам на сам на ТБ і PLE не билися${T.length ? ', але виступали в одній команді' : ''}.</div>`}
    ${rest.length ? `<details class="h2-x"><summary>Один проти одного у командних та на трьох і більше · ${rest.length}</summary><div class="h2-n">У рахунок не входять.</div>${list(rest, 'rest')}</details>` : ''}
    ${T.length ? togetherHTML(T, one, list(T, 'team', true)) : ''}${note}`;
}
/* «В одній команді»: якщо сам на сам не билися — одразу розгорнуто */
function togetherHTML(T, one, list) {
  const n = w => T.filter(r => w(r)).length, win = n(r => r.who === 'a'), lose = n(r => r.who === 'x'), dr = n(r => r.win === 4), un = n(r => r.who === '?');
  const first = T[T.length - 1].d, y0 = first.slice(0, 4), y1 = T[0].d.slice(0, 4), duel = one.length ? one[one.length - 1].d : '';
  const story = !duel ? '' : first < duel ? `Спершу були в одній команді (з ${fmtDate(first)}), а сам на сам уперше зійшлися ${fmtDate(duel)}.` : `Спершу билися сам на сам (${fmtDate(duel)}), а в одній команді — з ${fmtDate(first)}.`;
  return `<details class="h2-x h2-tm"${one.length ? '' : ' open'}><summary>В одній команді · ${T.length} ${pMatch(T.length)} · ${y0 === y1 ? y0 : y0 + '–' + y1}</summary>
    <div class="h2-n">Разом: ${[`${win} ${plural(win, 'перемога', 'перемоги', 'перемог')}`, `${lose} ${plural(lose, 'поразка', 'поразки', 'поразок')}`, dr && `без переможця: ${dr}`, un && `ще не вписано: ${un}`].filter(Boolean).join(' · ')}.${story ? ' ' + story : ''}</div>${list}</details>`;
}
function fillDuels(a, b, open) {
  const put = h => { const x = $('h2h'); if (x && x.dataset.a === a && x.dataset.b === b) x.innerHTML = h; };
  loadMatchDB().then(() => put(duelsHTML(a, b, open))).catch(() => put('<div class="d-h">Матчі між собою</div><div class="muted-note">Не вдалося завантажити матчі. Перевір інтернет і відкрий порівняння ще раз.</div>'));
}
document.addEventListener('click', e => {
  const x = e.target.closest('#h2h'); if (!x) return;
  if (e.target.closest('.h2-open')) fillDuels(x.dataset.a, x.dataset.b, true);
  const all = e.target.closest('.h2-all'); if (all) { all.previousElementSibling.querySelectorAll('li[hidden]').forEach(l => { l.hidden = false; }); all.remove(); }
});

/* ---------- Статистика з бази матчів: «Кар'єра на ТБ і PLE» в профілі й «Рейтинги → Перемоги» ----------
   js/stats-data.js (генерує tools/h2h/build.py). STATS[ключ] = [серія, з, по, перший матч, [[рік, компанія, П, Н, б/п, П1, Н1, б/п1, серія року], …]]
   Це не те саме, що record у профілі (Cagematch: ще й онлайн-шоу та інші компанії), — числа не змішувати. */
const STATS_V = 'e7af9a38', ST_ORGS = ['WWE', 'AEW', 'TNA', 'WCW', 'ECW', 'Lucha Underground'];
let statWait = null;
const loadStats = () => window.STATS ? Promise.resolve() : statWait ||= new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = 'js/stats-data.js?v=' + STATS_V; s.onload = ok; s.onerror = no; document.head.append(s);
}).catch(() => { statWait = null; throw new Error('stats'); });
const stPct = (w, l) => w + l ? Math.round(w / (w + l) * 100) : 0;
function stSum(k, year, org) {               // сума за рік (0 — уся кар'єра) і компанію (-1 — усі)
  const S = window.STATS[k], t = [0, 0, 0, 0, 0, 0, 0];
  for (const r of S[4]) if ((!year || r[0] === year) && (org < 0 || r[1] === org)) { for (let i = 0; i < 6; i++) t[i] += r[i + 2]; t[6] = Math.max(t[6], r[8]); }
  if (!year && org < 0) t[6] = S[0];
  return t;
}
const recTable = L => `<table class="rec"><tr><th>Рік</th><th>Усі матчі</th><th>% перемог</th><th>1 на 1</th><th>%</th></tr>${L.map(([y, w, l, w1, l1]) => {
  const c = (a, b) => a + b ? `<td><span class="w">${a}</span> / <span class="l">${b}</span></td><td>${stPct(a, b)}%<div class="wl"><div style="width:${stPct(a, b)}%"></div></div></td>` : '<td colspan="2" class="sub">—</td>';
  return `<tr><td class="y">${y}</td>${c(w, l)}${c(w1, l1)}</tr>`; }).join('')}</table>`;
/* Роки в компанії: перерва понад рік — новий відрізок. 1965, 1969, 1970 і 1973 — записів майже нема, за перерву не рахуються */
const THIN = [1965, 1969, 1970, 1973], gapY = (a, b) => b - a - THIN.filter(y => y > a && y < b).length;
function stints(k) {
  const by = {}, out = [];
  for (const r of window.STATS[k][4]) (by[r[1]] ||= []).push(r);
  for (const o in by) { let c = null; for (const r of by[o]) { if (!c || gapY(c.b, r[0]) > 1) out.push(c = { o: +o, a: r[0], b: r[0], n: 0, w: 0, l: 0 }); c.b = r[0]; c.n += r[2] + r[3] + r[4]; c.w += r[2]; c.l += r[3]; } }
  return out.sort((x, y) => x.a - y.a || x.b - y.b);
}
/* «Фірмовий тип матчу»: 1–2 місце за кількістю таких матчів, найбільше перемог (від двох) або всі виграно (більше ніж один). Рахує build.py тими ж signTypes() → SIGN у stats-data.js */
function signTypes() {
  const out = {};
  for (const t of typesAll()) { const L = typeLeaders(t.id), top = Math.max(2, ...L.map(x => x.w)); for (const x of L) { if (!WRESTLERS[x.id] || x.n < 2) continue;
    const pl = 1 + L.filter(y => y.n > x.n).length; if (pl <= 2 || x.w === top || (x.w > 1 && !x.l)) (out[x.id] ||= []).push([t.id, x.n, x.w, x.l, pl <= 2 ? pl : 0, x.w === top ? 1 : 0]); } }
  for (const k in out) out[k].sort((a, b) => (a[4] || 9) - (b[4] || 9) || b[5] - a[5] || b[1] - a[1]);
  return out;
}
const SIGN_SHOWN = 4;
function signHTML(k) {
  const L = ((window.SIGN || {})[k] || []).map(x => [MATCH_TYPES.find(t => t.id === x[0]), ...x.slice(1)]).filter(x => x[0]); if (!L.length) return '';
  const perfect = x => x[2] > 1 && !x[3], many = x => !!x[4] + !!x[5] + perfect(x); L.sort((a, b) => many(b) - many(a));   // що більше відзнак, то вище
  const row = x => { const [t, n, w, l, pl, top] = x, c = many(x);
    return `<li><a${c > 1 ? ' class="both"' : ''} href="#m-${t.id}~${esc(k)}" title="Усі ці матчі"><span class="sg-n"><b>${esc(t.name)}</b><span class="sg-b">${pl ? `<em class="p${pl}">${medalOf(pl)} ${pl === 1 ? 'Найбільше матчів' : '2 місце за матчами'}</em>` : ''}${top ? '<em class="tw">🏆 Найбільше перемог</em>' : ''}${perfect(x) ? '<em class="pf">100% перемог</em>' : ''}</span></span>
    <span class="sg-r"><b>${n} ${pMatch(n)}</b><small>${w + l ? `<i>${w}</i> – <u>${l}</u> · ${stPct(w, l)}%` : ''}</small></span></a></li>`; };
  return `<div class="d-h">Фірмовий тип матчу</div><ul class="sg">${L.slice(0, SIGN_SHOWN).map(row).join('')}</ul>${L.length > SIGN_SHOWN ? `<details class="more-l"><summary>Показати ще ${L.length - SIGN_SHOWN}</summary><ul class="sg">${L.slice(SIGN_SHOWN).map(row).join('')}</ul></details>` : ''}`;
}
/* Єдиний блок статистики в профілі: підсумок, роки, шлях кар'єри — усе з бази матчів. record (Cagematch) — лише якщо людини в базі нема */
function statsHTML(k) {
  const S = window.STATS && window.STATS[k];
  if (!S) { const L = Object.entries(WRESTLERS[k].record || {}).filter(([, r]) => r.some(x => x)).sort((a, b) => b[0].localeCompare(a[0]));
    return L.length ? `<div class="d-h">Статистика</div>${recTable(L.map(([y, r]) => [esc(y), ...[0, 1, 2, 3].map(i => r[i] || 0)]))}<div class="d-hint">Перемоги / поразки</div>` : ''; }
  const T = stSum(k, 0, -1), n = T[0] + T[1] + T[2], ys = [...new Set(S[4].map(r => r[0]))].reverse();
  const tile = (l, v, sub, u) => `<div class="stat"><small>${l}</small><b>${v}</b><span>${sub}</span>${u == null ? '' : `<div class="wl"><div style="width:${u}%"></div></div>`}</div>`;
  const rows = ys.map(y => { const r = stSum(k, y, -1); return [`<a href="#ratings" data-gostats="${y}~${esc(k)}" title="Рейтинг за ${y} рік">${y}</a>`, r[0], r[1], r[3], r[4]]; });
  const way = stints(k), seen = new Set(), yy = (a, b) => a === b ? a : a + '–' + b;
  const first = o => { const f = S[5].find(x => x[0] === o); if (!f || seen.has(o)) return ''; seen.add(o); const [, d, ev, res, x] = f, own = WRESTLERS[x];
    const vs = x ? (own ? `<a class="name" href="#w-${esc(x)}">${esc(own.name)}</a>` : esc(x.replace(/^=/, ''))) : '';
    return `<small>Перший матч: ${fmtDate(d)}, ${esc(ev.replace(/^(raw|smackdown)\b/i, t => t.toUpperCase()))}${vs ? ` — ${{ w: 'перемога над', l: 'поразка від', d: 'без переможця з' }[res]} ${vs}` : ` — ${{ w: 'перемога', l: 'поразка', d: 'без переможця' }[res]} в матчі на кількох`}</small>`; };
  return `${signHTML(k)}<div class="d-h">Статистика</div>
    <div class="stats st-t">${tile('Матчів', n.toLocaleString('uk-UA'), yy(ys[ys.length - 1], ys[0]))}
      ${tile('Перемог', `${stPct(T[0], T[1])}%`, `${T[0]} – ${T[1]}`, stPct(T[0], T[1]))}
      ${T[3] + T[4] ? tile('Сам на сам', `${stPct(T[3], T[4])}%`, `${T[3]} – ${T[4]}`, stPct(T[3], T[4])) : ''}
      ${S[0] > 2 ? tile('Найдовша серія', `${S[0]} ${plural(S[0], 'перемога', 'перемоги', 'перемог')}`, `сам на сам, ${yy(S[1].slice(0, 4), S[2].slice(0, 4))}`) : ''}</div>
    ${rows.length > 4 ? `${recTable(rows.slice(0, 3))}<details class="more-l"><summary>Попередні роки (${rows.length - 3})</summary>${recTable(rows.slice(3))}</details>` : recTable(rows)}
    <div class="d-h">Шлях кар'єри</div>
    <ol class="way">${way.map(x => `<li><span class="h2-e ${['ple', 'aew', 'tna', 'wcw'][x.o] && x.o ? ['', 'aew', 'tna', 'wcw'][x.o] : x.o ? '' : 'raw'}">${ST_ORGS[x.o]}</span><div><b>${yy(x.a, x.b)}</b> · ${x.n} ${pMatch(x.n)}, <span class="w">${x.w}</span> – <span class="l">${x.l}</span>${first(x.o)}</div></li>`).join('')}</ol>
    <div class="d-hint">Перемоги / поразки на ТБ і PLE: WWE разом із NXT, AEW, TNA, WCW, ECW. Без онлайн-шоу, Royal Rumble і Battle Royal.${T[2] ? ` Ще ${T[2]} ${pMatch(T[2])} — без переможця.` : ''}${ys[ys.length - 1] < 1980 ? ' До 1980 року відома лише частина випусків.' : ''}</div>`;
}
function fillStats(k) {
  loadStats().then(() => { const x = $('stBox'); if (x && x.dataset.k === k) x.innerHTML = statsHTML(k); }).catch(() => {});
}
/* «Рейтинги → Перемоги»: рік або вся кар'єра, усі матчі або сам на сам, за перемогами / відсотком / серією */
let kSY = null, kSO = -1, kSOne = false, kSBy = 'win', kSG = 'Усі', kSHl = '';
function statsRating(q) {
  if (!window.STATS) { loadStats().then(() => { if (tab === 'ratings' && kSec === 'stats') renderRatings(); }).catch(() => { $('ratingsBody').innerHTML = '<div class="muted-note">Не вдалося завантажити статистику. Перевір інтернет і відкрий ще раз.</div>'; }); return { yrs: null, html: '<div class="muted-note">Завантажуємо статистику…</div>' }; }
  const years = [...new Set(Object.values(window.STATS).flatMap(s => s[4].map(r => r[0])))].filter(y => y > 1985).sort((a, b) => b - a);
  if (kSY == null) kSY = years[0];
  const min = kSOne ? (kSY ? 8 : 50) : kSY ? 12 : 100, o = kSOne ? 3 : 0, all = [];
  const orgs = ST_ORGS.map((_, i) => i).filter(i => Object.values(window.STATS).some(s => s[4].some(r => r[1] === i && (!kSY || r[0] === kSY)))); if (kSO >= 0 && !orgs.includes(kSO)) kSO = -1;
  for (const k in window.STATS) { const w = WRESTLERS[k]; if (!w || kSG !== 'Усі' && FEMALE.has(k) !== (kSG === 'Жінки')) continue;
    const t = stSum(k, kSY, kSO), W = t[o], L = t[o + 1], n = W + L + t[o + 2]; if (!n || kSBy === 'pct' && n < min || kSBy === 'run' && t[6] < 2 || kSBy === 'win' && !W) continue;
    all.push({ k, w, W, L, n, run: t[6], v: kSBy === 'win' ? W : kSBy === 'pct' ? W / (W + L || 1) : kSBy === 'run' ? t[6] : n }); }
  all.sort((a, b) => b.v - a.v || stPct(b.W, b.L) - stPct(a.W, a.L) || b.n - a.n || a.w.name.localeCompare(b.w.name));
  let pos = 0, prev = null; for (const [i, x] of all.entries()) { if (x.v !== prev) { pos = i + 1; prev = x.v; } x.p = pos; }
  const list = all.filter(x => !q || qMatch(personHay(x.k.toLowerCase()), q)), hl = kSHl ? list.findIndex(x => x.k === kSHl) : -1, lim = Math.max(kLimit, hl + 6);
  const chip = (on, d, t) => `<button class="chip ${on ? 'active' : ''}" data-kst="${d}">${t}</button>`;
  const dd = (t, L) => `<div class="dd">${ddHTML(t, L.map(([d, l, on]) => `<button class="dd-i ${on ? 'active' : ''}" data-kst="${d}">${l}</button>`).join(''), '', 'chip')}</div>`;
  const html = `<section class="sec k-ages"><div class="sec-h"><h2>${{ win: 'Найбільше перемог', pct: 'Найвищий відсоток перемог', run: 'Найдовша серія перемог', n: 'Найбільше матчів' }[kSBy]} <small>${kSY || 'за всю кар\'єру'}</small></h2></div>
    <div class="chips yg-tabs">${[['win', 'Перемоги'], ['pct', 'Відсоток'], ['run', 'Серія'], ['n', 'Матчі']].map(([d, t]) => chip(kSBy === d, 'by~' + d, t)).join('')}</div>
    <div class="chips yg-tabs">${kSBy === 'run' ? '' : chip(!kSOne, 'one~', 'Усі матчі') + chip(kSOne, 'one~1', 'Сам на сам')}
      ${dd(kSG === 'Усі' ? 'Усі рестлери' : kSG, ['Усі', 'Чоловіки', 'Жінки'].map(g => ['g~' + g, g === 'Усі' ? 'Усі рестлери' : g, kSG === g]))}
      ${orgs.length > 1 ? dd(kSO < 0 ? 'Усі компанії' : ST_ORGS[kSO], [-1, ...orgs].map(i => ['org~' + i, i < 0 ? 'Усі компанії' : ST_ORGS[i], kSO === i])) : ''}</div>
    <div class="k-note">Телешоу й PLE з нашої бази, разом із Superstars, Heat, Velocity, Main Event. ⚠️ Можливі спойлери.${kSBy === 'pct' ? ` Щонайменше ${min} матчів.` : ''}${kSBy === 'run' ? ' Перемоги поспіль у матчах сам на сам.' : ''}${!kSY || kSO === 2 ? ' TNA 2002–03, 2017–23 і 2025 у базі нема.' : ''}</div>
    ${saved.noTitles ? '<div class="muted-note">Статистику сховано, щоб не було спойлерів. <button type="button" class="chip" data-notitles>👁 Показати</button></div>' : `<ul class="k-list">${list.slice(0, lim).map(x => `<li class="${x.p <= 3 ? 'top' + x.p : ''}${x.k === kSHl ? ' k-hl' : ''}" ${x.k === kSHl ? 'id="kStatHl"' : ''}><span class="k-pos">${medalOf(x.p)}</span>
      <div class="k-who"><div class="k-av">${avatarHTML(person(x.k), x.w.name)}</div><div class="st-w"><div class="k-nm"><a class="name" href="#w-${esc(x.k)}">${esc(x.w.name)}</a></div><div class="k-sub">${kSBy === 'run' ? `${x.n} ${pMatch(x.n)}${kSOne ? ' сам на сам' : ''} за ${kSY ? 'рік' : 'кар\'єру'}` : `<span class="w">${x.W}</span> – <span class="l">${x.L}</span>${kSBy === 'pct' ? '' : ` · ${stPct(x.W, x.L)}%`}`}</div>${kSBy === 'run' ? '' : `<div class="wl"><div style="width:${stPct(x.W, x.L)}%"></div></div>`}</div></div>
      <span class="k-cnt">${kSBy === 'pct' ? stPct(x.W, x.L) + '%' : kSBy === 'run' ? `${x.run} поспіль` : `${x.v} <small>${kSBy === 'win' ? plural(x.v, 'перемога', 'перемоги', 'перемог') : pMatch(x.v)}</small>`}</span></li>`).join('') || '<li class="k-empty">Нікого не знайдено</li>'}</ul>
    ${list.length > lim ? `<button class="tool k-more" data-kmore>Показати ще (${list.length - lim})</button>` : ''}`}</section>`;
  return { yrs: [[0, 'Уся кар\'єра'], years, kSY, 'data-ksy'], html };
}

/* ---------- «Головні суперники» й «Головні партнери» в профілі ----------
   js/rivals-data.js — готові підсумки з бази матчів (генерує tools/h2h/build.py), щоб не вантажити в профілі всю базу.
   RIVALS: { ключ: [суперники сам на сам, партнери] }, рядок — [ключ профілю або «=Ім'я» без профілю, матчів, перемог, поразок] */
const RIVALS_V = '01eb6c17';
let rivWait = null;
const loadRivals = () => window.RIVALS ? Promise.resolve() : rivWait ||= new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = 'js/rivals-data.js?v=' + RIVALS_V; s.onload = ok; s.onerror = no; document.head.append(s);
}).catch(() => { rivWait = null; throw new Error('rivals'); });
function rivalsHTML(k) {
  const R = window.RIVALS[k]; if (!R) return '';
  const block = (L, same) => {
    if (!L.length) return '';
    const fem = L.every(([x]) => FEMALE.has(x));
    return `<section><div class="d-h">${same ? (fem ? 'Головні партнерки' : 'Головні партнери') : fem ? 'Головні суперниці' : 'Головні суперники'}</div>
      <div class="d-hint">${same ? 'Матчі в одній команді' : 'Матчі сам на сам'}</div><div class="rv-l">${L.map(([x, n, w, l]) => {
      const own = WRESTLERS[x], nm = own ? own.name : x.replace(/^=/, ''), c = own ? cardDuels(k, x, same).filter(d => same || d.one).length : 0;
      const body = `<div class="td-av">${avatarHTML(own ? person(x) : { low: norm0(nm), raw: nm, apps: [] }, nm)}</div><div><b>${esc(nm)}</b><small>${n} ${pMatch(n)}${c ? ` · у нас ${c}` : ''}</small></div>
        ${saved.noSpoilers ? '' : `<span class="rv-s" title="Перемоги — поразки"><i>${w}</i>:<u>${l}</u></span>`}`;
      return own ? `<a class="rv" href="#vs-${esc(k)}~${esc(x)}" title="Усі матчі: ${esc(WRESTLERS[k].name)} і ${esc(nm)}">${body}</a>` : `<div class="rv">${body}</div>`; }).join('')}</div></section>`;
  };
  const h = block(R[0], false) + block(R[1], true);
  return h && `<div class="rvs">${h}</div><div class="d-hint">За відомими телематчами й PLE. Рахунок: перемоги — поразки, решта матчів — без переможця. Натисни на ім'я — побачиш усі матчі.</div>`;
}
function fillRivals(k) {
  loadRivals().then(() => { const x = $('rvBox'); if (x && x.dataset.k === k) x.innerHTML = rivalsHTML(k); }).catch(() => {});   // без цього блоку профіль повний
}

/* ---------- Історія суперництва в карді випуску ----------
   Під матчем сам на сам — скільки разів вони вже билися ДО цього випуску й хто веде; не билися — чи були в одній команді; нічого не було — порожньо.
   js/pairs-data.js (генерує tools/h2h/build.py): PAIRS['A~B'] = 'бої|команда'; бій — РРРРММДД + a / b (хто виграв), n — без переможця, u — не вписано; команда — дати до першого бою. */
const PAIRS_V = '90140f37';
let pairWait = null;
const loadPairs = () => pairWait ||= new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = 'js/pairs-data.js?v=' + PAIRS_V; s.onload = ok; s.onerror = no; document.head.append(s);
}).then(() => document.querySelectorAll('.h2-was[data-p]').forEach(x => { x.outerHTML = pairHTML(x.dataset.p, x.dataset.d, x.dataset.l); })).catch(() => { pairWait = null; });
const isDuel = S => S.length === 2 && S[0].length === 1 && S[1].length === 1 && !!WKEY[S[0][0]] && !!WKEY[S[1][0]] && S[0][0] !== S[1][0];
function pairSlot(s, v) {
  if (!v || !v.date || !IS_MATCH.test(s) || NOT_MATCH.test(s) || !/\bvs\b|проти/i.test(s)) return '';
  const S = cardSides(s, v); if (!isDuel(S)) return '';
  const k = [WKEY[S[0][0]], WKEY[S[1][0]]].sort().join('~');
  const l = WKEY[S[0][0]];                    // ліворуч — той, хто перший у карді
  if (window.PAIRS) return pairHTML(k, v.date, l);
  loadPairs(); return `<span class="h2-was" data-p="${esc(k)}" data-d="${esc(v.date)}" data-l="${esc(l)}" hidden></span>`;
}
function pairHTML(k, date, l) {
  const x = window.PAIRS[k]; if (!x) return '';
  const [a, b] = k.split('~'), d = date.replace(/-/g, ''), [one, team] = x.split('|'), was = (one.match(/\d{8}[abnu]/g) || []).filter(m => m.slice(0, 8) < d), n = was.length;
  const go = (t, same) => `<details class="h2-was" data-a="${esc(l)}" data-b="${esc(l === a ? b : a)}" data-d="${esc(date)}"${same ? ' data-same="1"' : ''}><summary title="Їхні попередні матчі" aria-label="Їхні попередні матчі"></summary><div class="h2-wi">${t}</div><div class="h2-wb"></div></details>`;
  if (!n) { const t = (team.match(/\d{8}/g) || []).filter(m => m < d).length; return t ? go(`Раніше були в одній команді: ${t} ${pMatch(t)}`, true) : ''; }
  const c = w => was.filter(m => m[8] === w).length, wa = c('a'), wb = c('b'), nr = c('n'), un = c('u');
  const lead = wa === wb ? (wa ? `рахунок ${wa}:${wb}` : '') : `веде ${esc(WRESTLERS[wa > wb ? a : b].name)} ${Math.max(wa, wb)}:${Math.min(wa, wb)}`;
  const L = was[n - 1], last = `востаннє ${L.slice(6, 8)}.${L.slice(4, 6)}.${L.slice(0, 4)}`;
  return go([`Раніше сам на сам: ${n} ${pMatch(n)}`, ...(saved.noTitles ? [] : [lead, nr && `без переможця: ${nr}`, un && `результат невідомий: ${un}`]), last].filter(Boolean).join(' · '));
}

/* У карді видно лише галочку вниз (просив власник 25.12.2026); розгорнули — рахунок і картки тих самих матчів, що й у «Порівняти», але лише до дати випуску. Повна база вантажиться тільки тут, за натиском */
function fillWas(x, open) {
  const box = x.querySelector('.h2-wb'), { a, b, d, same } = x.dataset, all = `<a class="chip" href="#vs-${esc(a)}~${esc(b)}">Порівняти рестлерів</a>`;
  if (!open && saved.noTitles) { box.innerHTML = '<button type="button" class="chip h2-show">👁 Показати матчі й переможців</button>'; return; }
  box.innerHTML = '<div class="h2-n">Завантажуємо матчі…</div>';
  loadMatchDB().then(() => {
    const L = duels(a, b, !!same).filter(r => (same || r.one) && (r.v ? r.v.date : r.d) < d);
    box.innerHTML = `<ul class="h2-l">${L.map((r, i) => duelRow(r, a, b, !!same).replace('<li ', i >= H2_SHOWN ? '<li hidden ' : '<li ')).join('')}</ul><div class="h2-wf">${L.length > H2_SHOWN ? `<button type="button" class="chip h2-more">Показати всі · ${L.length}</button>` : ''}${all}</div>`;
    x.dataset.ok = 1;
  }).catch(() => { box.innerHTML = '<div class="h2-n">Не вдалося завантажити матчі. Перевір інтернет, згорни й розгорни ще раз.</div>'; });
}
document.addEventListener('toggle', e => { const x = e.target; if (x.matches && x.matches('details.h2-was') && x.open && !x.dataset.ok) fillWas(x); }, true);
document.addEventListener('click', e => {
  const x = e.target.closest('details.h2-was'); if (!x) return;
  if (e.target.closest('.h2-show')) fillWas(x, true);
  const more = e.target.closest('.h2-more'); if (more) { x.querySelectorAll('li[hidden]').forEach(l => { l.hidden = false; }); more.remove(); }
});

/* ---------- Порівняння 1 на 1 ---------- */
function cmpPicker(a, b, side) {
  const other = side === 'a' ? b : a;
  return `
    <div class="d-h">${side === 'a' ? 'Обери першого рестлера' : 'Обери, з ким порівняти'}</div>
    <input class="search" id="cmpSearch" type="search" placeholder="Пошук рестлера…" style="width:100%;margin-top:8px">
    <div class="cmp-pick" id="cmpPick" data-side="${side}" data-a="${esc(a)}" data-b="${esc(b)}">${cmpPickList('', other)}</div>`;
}
function cmpPickList(q, exclude) {
  // той самий пошук, що й угорі сайту: українські імена, прізвиська, неточне написання; найкращий збіг — перший
  const keys = q.length > 1 ? sgFind(q).filter(x => x.kind === 'Рестлер').map(x => x.href.slice(3))
    : Object.keys(WRESTLERS).filter(k => !q || qMatch(personHay(k.toLowerCase()), q)).sort((x, y) => WRESTLERS[x].name.localeCompare(WRESTLERS[y].name));
  return keys.filter(k => k !== exclude)
    .map(k => `<button class="cmp-opt" data-k="${esc(k)}">
      <div class="avatar">${avatarHTML(PEOPLE[k.toLowerCase()], WRESTLERS[k].name)}</div><span>${esc(WRESTLERS[k].name)}</span></button>`).join('')
    || '<div class="muted-note">Нікого не знайдено</div>';
}
/* Спільне для порівняння двох і кількох */
const CMP = (() => {
  const times = n => n ? '×' + n : '—', tlink = t => `href="#t-${encodeURIComponent(t)}"`;
  const sec = (h, body) => `<section class="cmp-s"><h3>${h}</h3>${body}</section>`;
  const deb = w => { const y = w.debut ? yearsSince(w.debut) : null; return y == null ? '—' : y ? `${y} ${pYears(y)}` : '< року'; };
  const old = w => { const y = ageOf(w); return y == null ? '—' : `${y} ${pYears(y)}${w.died ? ' †' : ''}`; };
  const body2 = w => [w.height && w.height + ' см', w.weight && w.weight + ' кг'].filter(Boolean).map(x => `<span class="nw">${x}</span>`).join(' · ') || '—';
  const home = w => { const id = Object.keys(CITY).find(c => fromCity(c, w)); return id ? esc(cityName(id)) : esc(placesOf(w).slice(0, 2).join(', ')) || '—'; };
  return { times, tlink, sec, deb, old, body2, home };
})();
/* ---------- Порівняння 3–4 учасників матчу: #vs-А~Б~В[~Г] (26.12.2026) ----------
   Ті самі показники й бали, що й для двох: бал — тому, хто сам має найбільше. У кожного своя колонка й колір (a–d), під числами — спільна шкала */
function openCompareMany(K) {
  current = null;
  const W = K.map(k => WRESTLERS[k]), N = K.length, C = 'abcd', pts = K.map(() => 0), { times, tlink, sec, deb, old, body2, home } = CMP;
  const best = X => { const V = X.filter(x => x != null), m = Math.max(...V); return V.length > 1 && V.filter(x => x === m).length === 1 ? X.indexOf(m) : -1; };
  const win = X => { const i = best(X); if (i >= 0) pts[i]++; };
  const row = (label, X, { tx = x => x ?? '—', cls = '', score = true, bar = true, sub } = {}) => {
    if (score) win(X);
    const m = Math.max(...X.map(x => x ?? -1)), one = best(X), sum = X.reduce((s, x) => s + (x || 0), 0);
    return `<div class="cmp-r many ${cls}"><span class="cl">${label}</span><div class="cg">${X.map((x, i) => `<b class="cn ${C[i]}${one === i ? ' win' : x === m ? '' : ' off'}">${tx(x)}${sub ? `<small>${sub(i)}</small>` : ''}</b>`).join('')}</div>${bar && sum ? `<i class="cb" aria-hidden="true">${X.map((x, i) => x ? `<u class="${C[i]}${x === m ? '' : ' dim'}" style="flex:${x}"></u>` : '').join('')}</i>` : ''}</div>`;
  };
  let rows = `<div class="cmp-f">${[['Вік', old], ['Зріст, вага', body2], ['У WWE', deb], ['Звідки', home]].map(([l, f]) => `<div><span>${l}</span><div class="cg">${W.map(w => `<b>${f(w)}</b>`).join('')}</div></div>`).join('')}</div>`;

  const T = W.map(w => w.titles || {}), all = T.map(o => Object.values(o).reduce((s, n) => s + n, 0)), keys = L => [...new Set(L.flatMap(o => Object.keys(o)))];
  const G = K.map((k, i) => Object.fromEntries(titleFamilies(T[i], k).map(g => [g.f.id, g])));
  keys(T).forEach(x => win(T.map(o => o[x] || 0)));
  const fams = TITLE_FAMILIES.filter(f => G.some(g => g[f.id])).sort((x, y) => famRank(x.id) - famRank(y.id)).map(f => {
    const L = G.map(g => Object.fromEntries(g[f.id] ? g[f.id].list : []));
    return `<details class="cmp-d"><summary>${row(esc(f.name), G.map(g => g[f.id] ? g[f.id].n : 0), { score: false })}</summary>
      <div class="cmp-in">${keys(L).sort((x, y) => (TITLE_ORDER[x] ?? 99) - (TITLE_ORDER[y] ?? 99)).map(x => row(`<a ${tlink(x)}>${beltIcon(x)}${esc(x)}</a>`, L.map(o => o[x] || 0), { tx: times, cls: 'sm', score: false })).join('')}</div></details>`; }).join('');
  rows += sec('Чемпіонства', all.some(Boolean) ? row('Усього', all, { cls: 'big' }) + fams : '<div class="d-hint">Титулів у базі нема.</div>');

  const A = W.map(w => w.awards || {}), an = keys(A);
  if (an.length) rows += sec('Досягнення', an.map(x => row(`<a class="cmp-aw1" ${tlink(x)} title="${esc(x)}" aria-label="${esc(x)}"><span>${beltPic(x)}<i>${esc(x)}</i></span></a>`, A.map(o => o[x] || 0), { tx: times, bar: false, cls: 'aw' })).join(''));

  const S = window.STATS;
  if (!S) loadStats().then(() => { const x = $('h2many'); if (x && x.dataset.k === K.join('~')) openCompareMany(K); }).catch(() => {});
  if (S && K.every(k => S[k])) {
    const Y = K.map(k => new Set(S[k][4].map(r => r[0]))), years = [0, ...[...Y[0]].filter(y => Y.every(s => s.has(y))).sort((x, y) => y - x).slice(0, 3)];
    const view = y => { const R = K.map(k => stSum(k, y, -1)), one = (l, o) => row(l, R.map(r => r[o] || r[o + 1] ? Math.round(r[o] / (r[o] + r[o + 1]) * 100) : null), { tx: p => p == null ? '—' : p + '%', sub: i => `<i class="w">${R[i][o]}</i> – <i class="l">${R[i][o + 1]}</i>` }); return one('Відсоток перемог', 0) + one('Сам на сам', 3); };
    rows += sec('Статистика <small>ТБ і PLE</small>', `${years.length > 1 ? `<div class="cmp-y">${years.map((y, i) => `<button type="button" class="chip${i ? '' : ' active'}" data-cy="${y}">${y || 'Уся кар\'єра'}</button>`).join('')}</div>` : ''}${years.map((y, i) => `<div data-cyp="${y}"${i ? ' hidden' : ''}>${view(y)}</div>`).join('')}`);
  }
  const P = K.map(k => PEOPLE[k.toLowerCase()]), Q = P.map(countApps);
  rows += sec('У каталозі', row('Матчів', Q.map(q => q.matches)) + row('Появ без матчу', Q.map(q => q.seen), { score: false }) + row('Випусків', Q.map(q => q.eps)));

  const shared = P[0].apps.filter(x => K.every(k => x.tags.has(k.toLowerCase()))).sort((x, y) => byDate(y.v, x.v)), SH = 3;
  const li = l => `<ul class="apps">${l.map(x => appRow(x, fmtDate(x.v.date), appText(x))).join('')}</ul>`, top = Math.max(...pts);
  detail.innerHTML = `
    <div class="panel cmp">
      <div class="cmp-head on many" style="--n:${N}">
        ${K.map((k, i) => `<a class="cmp-side ${C[i]}" href="#w-${esc(k)}"><div class="avatar">${avatarHTML(P[i], W[i].name)}</div><div class="cmp-nm">${esc(W[i].name)}</div><b class="${pts[i] === top ? 'top' : ''}" title="Балів за показниками">${pts[i]}</b></a>`).join('')}
        <button class="close" aria-label="Закрити">×</button>
      </div>
      <div class="body" style="--n:${N}">
        ${shared.length ? `<div class="d-h">Разом у випусках · ${shared.length}</div>${li(shared.slice(0, SH))}${shared.length > SH ? `<details class="more-l"><summary>Показати всі (ще ${shared.length - SH})</summary>${li(shared.slice(SH))}</details>` : ''}` : ''}
        <section id="h2many" class="h2h" data-k="${esc(K.join('~'))}"><div class="d-h">Матчі між собою</div><div class="muted-note">Завантажую матчі…</div></section>
        <div class="d-h">Показники</div>
        <div class="d-hint">Числа під іменами вгорі — бали: по одному за кожен показник, де рестлер попереду всіх.</div>
        <div class="cmp-t">${rows}</div>
      </div>
    </div>`;
  showOverlay();
  const put = h => { const x = $('h2many'); if (x && x.dataset.k === K.join('~')) x.innerHTML = `<div class="d-h">Матчі між собою</div>${h}`; };
  loadMatchDB().then(() => put(`<div class="d-hint">Сам на сам на ТБ і PLE. Натисни на пару, щоб порівняти лише їх${cmpFresh ? '. Рахунок сховано: випуск ще не переглянуто' : ''}</div><div class="cmp-pairs">${K.flatMap((a, i) => K.slice(i + 1).map((b, j) => {
    const L = duels(a, b).filter(r => r.one), n = w => L.filter(r => r.who === w).length, x = n('a'), y = n('b'), hide = saved.noTitles || saved.noSpoilers || cmpFresh;
    return `<a href="#vs-${esc(a)}~${esc(b)}"><span class="${C[i]}">${esc(W[i].name)}</span><b>${!L.length ? 'не билися' : hide ? `${L.length} ${pMatch(L.length)}` : `${x} : ${y}`}</b><span class="${C[i + j + 1]}">${esc(WRESTLERS[b].name)}</span></a>`; })).join('')}</div>`))
    .catch(() => put('<div class="muted-note">Не вдалося завантажити матчі. Перевір інтернет і відкрий порівняння ще раз.</div>'));
}
/* Значок ⚔ перед номером матчу: порівняння його учасників. Лише коли їх 2–4 (менеджери не рахуються) і хоч у двох є профіль.
   S — сторони матчу (cardSides або plainSides) */
const CMP_MAX = 4;
function cmpIcon(S) {
  const all = [...new Set(S.flat().map(x => WKEY[x.toLowerCase()] || x))], K = all.filter(k => WRESTLERS[k]);
  if (S.length < 2 || all.length > CMP_MAX || K.length < 2 || all.some(k => GROUP_SET.has(k.toLowerCase()))) return '';
  const no = all.filter(k => !WRESTLERS[k]).map(nameLabel);
  return `<a class="cmp-m" href="#vs-${K.map(esc).join('~')}" title="Порівняти учасників матчу${no.length ? ` (без профілю: ${esc(no.join(', '))})` : ''}" aria-label="Порівняти учасників матчу">⚔</a>`;
}
const cardCmp = (s, v) => IS_MATCH.test(s) && !NOT_MATCH.test(s) && /\bvs\b|проти/i.test(s) ? cmpIcon(cardSides(s, v)) : '';
// карди без хештегів («Титул — Orange Cassidy vs. Hangman Page»): назва матчу — до « — » чи «:», імена — за словником; когось не впізнали — без значка
function plainCmp(s) {
  if (/#[\p{L}]/u.test(s)) return cmpIcon(cardSides(s, { date: '' }));
  const S = String(s).split(/\bvs\b\.?|\sпроти\s/i); S[0] = S[0].replace(/^.*(?:\s[—–]\s|:\s)/, '');
  const L = S.map(uaKeys); return L.every(x => x.length) ? cmpIcon(L) : '';
}
function openCompare(a, b) {
  current = null; gcHit('/vs', 'Порівняти');
  const A = WRESTLERS[a], B = WRESTLERS[b];
  const side = k => {
    const w = WRESTLERS[k];
    if (!w) return `<div class="cmp-side empty"><div class="avatar"><div class="initials" style="background:linear-gradient(160deg,#24614a,#0b1d17)">?</div></div><div class="cmp-nm">Не вибрано</div></div>`;
    return `<a class="cmp-side" href="#w-${esc(k)}"><div class="avatar">${avatarHTML(PEOPLE[k.toLowerCase()], w.name)}</div><div class="cmp-nm">${esc(w.name)}</div>${w.brand ? `<div class="br">${esc(w.brand)}</div>` : ''}</a>`;
  };
  let body = '', score = '<div class="vs">VS</div>';
  if (!A || !B) {
    body = cmpPicker(a, b, !A ? 'a' : 'b');
  } else {
    // Кожен показник — рядок «число · шкала · число»: чия частка більша, видно зі шкали; сильніша сторона яскрава, слабша приглушена.
    // score: false — без бала (родини титулів, приховані «×0»); нема обох чисел — без шкали
    let sa = 0, sb = 0;
    const win = (x, y) => { if (x > y) sa++; else if (y > x) sb++; };
    const row = (label, x, y, { ta, tb, cls = '', score = true, plain = false } = {}) => {
      const has = x != null && y != null; if (score && has) win(x, y);
      const s = has && !plain ? Math.sign(x - y) : 0, sum = (x || 0) + (y || 0), w = sum ? (x || 0) / sum * 100 : 50;
      const num = (v, txt, c, on) => `<b class="cn ${c}${on > 0 ? ' win' : on < 0 ? ' off' : ''}">${txt ?? v ?? '—'}</b>`;
      return `<div class="cmp-r ${cls}">${num(x, ta, 'a', s)}<div class="cm"><span class="cl">${label}</span>${has && sum ? `<i class="cb" aria-hidden="true">${x ? `<u class="a${s < 0 ? ' dim' : ''}" style="flex:${w}"></u>` : ''}${y ? `<u class="b${s > 0 ? ' dim' : ''}" style="flex:${100 - w}"></u>` : ''}</i>` : ''}</div>${num(y, tb, 'b', -s)}</div>`;
    };
    const { times, tlink, sec, deb, old, body2, home } = CMP;
    // тіло, вік і стаж — не заслуга: окремою карткою, без шкали й бала
    let rows = `<div class="cmp-f">${[['Вік', old], ['Зріст, вага', body2], ['У WWE', deb], ['Звідки', home]].map(([l, f]) => `<div><b>${f(A)}</b><span>${l}</span><b>${f(B)}</b></div>`).join('')}</div>`;

    // чемпіонства: сума й родини, титули — у розгортанні своєї родини. Бал — за суму й за кожен титул
    const sum = o => Object.values(o || {}).reduce((s, n) => s + n, 0), ta = sum(A.titles), tb = sum(B.titles);
    const ga = Object.fromEntries(titleFamilies(A.titles, a).map(g => [g.f.id, g])), gb = Object.fromEntries(titleFamilies(B.titles, b).map(g => [g.f.id, g]));
    for (const t of new Set([...Object.keys(A.titles || {}), ...Object.keys(B.titles || {})])) win((A.titles || {})[t] || 0, (B.titles || {})[t] || 0);
    const fams = TITLE_FAMILIES.filter(f => ga[f.id] || gb[f.id]).sort((x, y) => famRank(x.id) - famRank(y.id)).map(f => {
      const la = Object.fromEntries(ga[f.id] ? ga[f.id].list : []), lb = Object.fromEntries(gb[f.id] ? gb[f.id].list : []), ts = [...new Set([...Object.keys(la), ...Object.keys(lb)])].sort((x, y) => (TITLE_ORDER[x] ?? 99) - (TITLE_ORDER[y] ?? 99));
      return `<details class="cmp-d"><summary>${row(esc(f.name), ga[f.id] ? ga[f.id].n : 0, gb[f.id] ? gb[f.id].n : 0, { score: false })}</summary>
        <div class="cmp-in">${ts.map(t => row(`<a ${tlink(t)}>${beltIcon(t)}${esc(t)}</a>`, la[t] || 0, lb[t] || 0, { ta: times(la[t]), tb: times(lb[t]), cls: 'sm', score: false })).join('')}</div></details>`; }).join('');
    rows += sec('Чемпіонства', ta + tb ? row('Усього', ta, tb, { cls: 'big' }) + fams : '<div class="d-hint">Титулів у базі нема.</div>');

    const an = [...new Set([...Object.keys(A.awards || {}), ...Object.keys(B.awards || {})])];
    if (an.length) rows += sec('Досягнення', `<div class="cmp-aw">${an.map(t => { const x = (A.awards || {})[t] || 0, y = (B.awards || {})[t] || 0; win(x, y);
      return `<a class="cmp-a" ${tlink(t)} title="${esc(t)}" aria-label="${esc(t)}"><b class="cn a${x > y ? ' win' : x < y ? ' off' : ''}">${times(x)}</b><span>${beltPic(t)}<i>${esc(t)}</i></span><b class="cn b${y > x ? ' win' : y < x ? ' off' : ''}">${times(y)}</b></a>`; }).join('')}</div>`);

    // ті самі числа, що й у профілі: уся кар'єра й роки, коли виступали обоє (видно один період, решта — кнопками)
    const both = window.STATS && window.STATS[a] && window.STATS[b], yrs = k => new Set(window.STATS[k][4].map(r => r[0]));
    if (!window.STATS) loadStats().then(() => { const x = $('h2h'); if (x && x.dataset.a === a && x.dataset.b === b) openCompare(a, b); }).catch(() => {});
    const years = both ? [0, ...[...yrs(a)].filter(y => yrs(b).has(y)).sort((x, y) => y - x).slice(0, 3)] : [];
    if (years.length) {
      const pc = (w, l) => w || l ? Math.round(w / (w + l) * 100) : null, tx = p => p == null ? '—' : p + '%';
      const wl = (w, l) => `<span><i class="w">${w}</i> – <i class="l">${l}</i></span>`;
      const pair = (l, x, y, o) => row(l, pc(x[o], x[o + 1]), pc(y[o], y[o + 1]), { ta: tx(pc(x[o], x[o + 1])), tb: tx(pc(y[o], y[o + 1])) }) + `<div class="cmp-wl">${wl(x[o], x[o + 1])}<em>перемоги – поразки</em>${wl(y[o], y[o + 1])}</div>`;
      rows += sec('Статистика <small>ТБ і PLE</small>', `${years.length > 1 ? `<div class="cmp-y">${years.map((y, i) => `<button type="button" class="chip${i ? '' : ' active'}" data-cy="${y}">${y || 'Уся кар\'єра'}</button>`).join('')}</div>` : ''}${years.map((y, i) => { const x = stSum(a, y, -1), z = stSum(b, y, -1); return `<div data-cyp="${y}"${i ? ' hidden' : ''}>${pair('Відсоток перемог', x, z, 0)}${pair('Сам на сам', x, z, 3)}</div>`; }).join('')}`);
    }
    const pa = PEOPLE[a.toLowerCase()], pb = PEOPLE[b.toLowerCase()], ca = countApps(pa), cb = countApps(pb);
    rows += sec('У каталозі', row('Матчів', ca.matches, cb.matches) + row('Появ без матчу', ca.seen, cb.seen, { score: false, plain: true }) + row('Випусків', ca.eps, cb.eps));
    score = `<div class="cmp-sc"><b class="${sa > sb ? 'a' : ''}">${sa}</b><i>:</i><b class="${sb > sa ? 'b' : ''}">${sb}</b><small>за показниками</small></div>`;

    const shared = pa.apps.filter(x => x.tags.has(b.toLowerCase())).sort((x, y) => byDate(y.v, x.v));
    // спершу те, що можна дивитися: кілька найновіших, решта — згорнуто, щоб не відсувати рахунок
    const SH = 3, shLi = l => `<ul class="apps">${l.map(x => appRow(x, fmtDate(x.v.date), appText(x))).join('')}</ul>`;
    const sharedHTML = shared.length ? `
      <div class="d-h">Разом у випусках · ${shared.length}</div>
      ${shLi(shared.slice(0, SH))}
      ${shared.length > SH ? `<details class="more-l"><summary>Показати всі (ще ${shared.length - SH})</summary>${shLi(shared.slice(SH))}</details>` : ''}`
      : `<div class="muted-note">У каталозі поки немає сегментів, де вони разом.</div>`;

    body = `
      ${shared.length ? sharedHTML : ''}
      <section id="h2h" class="h2h" data-a="${esc(a)}" data-b="${esc(b)}"><div class="d-h">Матчі між собою</div><div class="muted-note">Завантажую матчі…</div></section>
      <div class="d-h">Показники</div>
      <div class="cmp-t">${rows}</div>
      ${shared.length ? '' : sharedHTML}`;
  }
  detail.innerHTML = `
    <div class="panel cmp">
      <div class="cmp-head${A && B ? ' on' : ''}">
        <div class="cmp-col">${side(a)}${A ? `<button class="cmp-chg" data-chg="a">змінити</button>` : ''}</div>
        ${score}
        <div class="cmp-col">${side(b)}${B ? `<button class="cmp-chg" data-chg="b">змінити</button>` : ''}</div>
        <button class="close" aria-label="Закрити">×</button>
      </div>
      <div class="body">${body}</div>
    </div>`;
  showOverlay();
  if (A && B) fillDuels(a, b);
  const inp = $('cmpSearch');
  if (inp) inp.addEventListener('input', () => {
    const box = $('cmpPick');
    box.innerHTML = cmpPickList(inp.value.trim().toLowerCase(), box.dataset.side === 'a' ? box.dataset.b : box.dataset.a);
  });
}

detail.addEventListener('click', e => {        // «Порівняти»: період статистики
  const b = e.target.closest('[data-cy]'); if (!b) return;
  b.parentNode.querySelectorAll('[data-cy]').forEach(x => x.classList.toggle('active', x === b));
  detail.querySelectorAll('[data-cyp]').forEach(x => { x.hidden = x.dataset.cyp !== b.dataset.cy; });
});

/* ---------- Для авторів: випуск із поста ---------- */
const MONTHS = { 'січ': '01', 'лют': '02', 'берез': '03', 'квіт': '04', 'трав': '05', 'черв': '06', 'лип': '07', 'серп': '08', 'верес': '09', 'жовт': '10', 'листоп': '11', 'груд': '12' };
// вікові позначки каналу: 🟢 10+ · ⚠️ 14+ · 🫦/🔴 16+
const AGE_EMOJI = [[/🔞/u, '18+'], [/🫦|🔴/u, '16+'], [/⚠/u, '14+'], [/🟢/u, '10+']];
/* Повних років: для померлих — на день смерті; помер, а дати нема — невідомо */
function ageOf(w) {
  if (!w.born || (!w.died && /Помер/.test(w.brand || ''))) return null;
  return w.died ? w.died.slice(0, 4) - w.born.slice(0, 4) - (w.died.slice(5) < w.born.slice(5) ? 1 : 0) : yearsSince(w.born);
}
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
  const body0 = lines.slice(1);
  // таймкоди є хоч у якомусь рядку — тоді все як раніше
  const hasTime = body0.some(l => TIME_RE.test(l) || /^[\p{Extended_Pictographic}️‍]+\s*\(\d{1,2}(?::\d{2}){1,2}\)/u.test(l));
  // є матчі з номерами (1️⃣, 2️⃣…) — матч лише рядок з номером
  const numbered = body0.some(l => /^(?:[0-9]️?⃣)+|^🔟/u.test(l.replace(TIME_RE, '').replace(/^[—–-]\s*/, '')));
  // пост без таймкодів, але з кардом — рядки після полів ідуть у таймлайн у порядку поста
  const seqPost = !hasTime && (numbered || body0.some(l => /^#[\p{L}\p{N}_]+.{0,80}?(\bvs\.?|\sпроти)\s+#/u.test(l)));
  const ANCHOR_RE = /^WWE\b.*#\d+\s*\(\d{2}\.\d{2}\.\d{4}\)\s*$/;   // «WWE SmackDown #1199 (12.08.2022)» — в опис
  const LABEL_RE = /^[\p{L}][\p{L}'’]*(?:\s+[\p{L}'’]+){0,2}\s*[\p{Extended_Pictographic}️‍\s]*:\s/u;   // «Озвучка ⚡️: …» — поле, не сегмент
  let fieldsSeen = false, seqEnd = false;   // після розділювача «———» — підпис каналу, в опис
  const asMatch = b0 => {                 // «🤩 …», «🟥 …», «2️⃣#…» → «N️⃣ …»
    let body = /\bvs\.?|проти/i.test(b0) ? b0.replace(/[\s;]*[\p{Extended_Pictographic}][\p{Extended_Pictographic}\p{Emoji_Component}️‍\s;]*$/u, '') : b0;
    body = body.replace(/\bvs,\s*/gi, 'vs ');   // (тіло вже без смайлика в кінці)
    const k = body.match(/^\s*((?:[0-9]️?⃣)+|🔟)\s*/u);
    if (k) return `${keycap(++mn)} ${body.slice(k[0].length)}`;
    const e = body.match(/^\s*[\p{Extended_Pictographic}️‍]+\s*/u);
    if (!numbered && e && VS_RE.test(body)) return `${keycap(++mn)} ${body.slice(e[0].length)}`;
    // без позначки, але «#А vs/проти #Б» на початку рядка — теж матч
    if (!numbered && /^#[\p{L}\p{N}_]+.{0,80}?(\bvs\.?|\sпроти)\s+#/u.test(body)) return `${keycap(++mn)} ${body}`;
    return body;
  };
  for (const l of lines.slice(1)) {
    const tm = l.match(TIME_RE);
    if (tm) { out.segments.push(`${tm[1]} — ${asMatch(l.slice(tm[0].length).replace(/^[—–-]\s*/, ''))}`); continue; }
    // «🟥 (5:55) #А vs. #Б» — позначка + час у дужках
    const pt = l.match(/^([\p{Extended_Pictographic}️‍]+)\s*\((\d{1,2}(?::\d{2}){1,2})\)\s*(.+)$/u);
    if (pt) { const t = pt[2].split(':'); while (t.length < 3) t.unshift('0');
      out.segments.push(`${t.map(x => x.padStart(2, '0')).join(':')} — ${asMatch(pt[1] + ' ' + pt[3])}`); continue; }
    if (/^(?:[0-9]️?⃣)+|^🔟/u.test(l) || (!numbered && /^[\p{Extended_Pictographic}️‍]+\s*\S/u.test(l) && VS_RE.test(l) && !JUNK_RE.test(l))) { out.segments.push(asMatch(l)); continue; }   // матчі без таймкодів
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
    if (!isField) {
      if (/^[—–\-_=~·.\s]{3,}$/.test(l)) seqEnd = true;
      if (seqPost && fieldsSeen && !seqEnd && /#[\p{L}\p{N}_]/u.test(l) && !ANCHOR_RE.test(l) && !LABEL_RE.test(l)) out.segments.push(asMatch(l)); else out.desc.push(l); continue; }
    fieldsSeen = true;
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
    else if (label.startsWith('якість')) out.quality = cleanQuality(val.replace(/#/g, '').split(/\s+/).filter(Boolean).join(' · '));
    else if (/^(дивит|завантаж|одним)/.test(label)) { /* посилання на fex не потрібні */ }
    else if (label.startsWith('рейтинг')) out.age = ageNorm(rawVal);
  }
  // «#StoneCold #SteveAustin» — два хештеги однієї людини підряд → один
  out.segments = out.segments.map(s => s.replace(/#([\p{L}\p{N}_]+)\s+#([\p{L}\p{N}_]+)/gu, (m, x, y) =>
    typeof aliasLow === 'function' && aliasLow(x) === aliasLow(y) ? '#' + y : m));
  if (!out.date) out.warn.push('Не знайшов дату — допиши її в поле date (РРРР-ММ-ДД).');
  return out;
}
const js = v => JSON.stringify(v);
function buildBlock(p, f) {
  const L = ['  {'];
  L.push(`    title: ${js(f.title || p.title || '')},`);
  if (p.subtitle) L.push(`    subtitle: ${js(p.subtitle)},`);
  L.push(`    category: ${js(f.category || p.category)},`);
  L.push(`    date: ${js(p.date || '')},`);
  L.push(`    poster: ${js(f.poster || '')},`);
  L.push(`    link: ${js(f.link || '')},`);
  if (f.pick) L.push(`    pick: true,`);
  if (p.hosts) L.push(`    hosts: ${js(p.hosts)},`);
  if (p.quality) L.push(`    quality: ${js(p.quality)},`);
  if (p.age) L.push(`    age: ${js(p.age)},`);
  if (p.desc.length) L.push(`    description: ${js(p.desc.join('\n'))},`);
  if (p.segments.length) { L.push(`    segments: [`); p.segments.forEach(s => L.push(`      ${js(s)},`)); L.push(`    ],`); }
  L.push('  },');
  return L.join('\n');
}
function openImport() {
  current = null;
  detail.innerHTML = `
    <div class="panel">
      <div class="t-head">
        <div class="t-icon">🛠</div>
        <div class="t-name">Додати випуск із поста</div>
        <div class="t-sub">Встав текст поста з каналу — внизу з'явиться готовий блок для списку VIDEOS.</div>
        <button class="close" aria-label="Закрити">×</button>
      </div>
      <div class="body imp">
        <label>Текст поста<textarea id="impText" rows="9" placeholder="📕 : #RAW (2026.12.07) 🇺🇦&#10;Ведучі 🔥 : #Андрєєв, #Нікіфоров&#10;00:00:03 — Інтро&#10;…"></textarea></label>
        <div class="imp-grid">
          <label>Посилання на пост у Telegram<input id="impLink" placeholder="https://t.me/c/…/1234"></label>
          <label>Постер (пряме посилання)<input id="impPoster" placeholder="https://i.ibb.co/…/poster.jpg"></label>
          <label>Назва (якщо треба змінити)<input id="impTitle" placeholder="береться з поста"></label>
          <label>Категорія<select id="impCat"><option value="">авто</option>${[...new Set(['Raw', 'SmackDown', 'NXT', 'PLE', ...VIDEOS.map(v => v.category)])].map(c => `<option>${esc(c)}</option>`).join('')}</select></label>
        </div>
        <label class="imp-chk"><input type="checkbox" id="impPick"> 🔥 Вибір авторів</label>
        <div id="impInfo"></div>
        <label>Готовий блок<textarea id="impOut" rows="12" readonly></textarea></label>
        <button class="watch" id="impCopy">📋 Скопіювати блок</button>
        <div class="d-hint" style="margin-top:10px">Встав його в index.html одразу після рядка <code>const VIDEOS = [</code>.</div>
      </div>
    </div>`;
  showOverlay();
  const upd = () => {
    const p = parsePost($('impText').value);
    const f = { link: $('impLink').value.trim(), poster: $('impPoster').value.trim(), title: $('impTitle').value.trim(), category: $('impCat').value, pick: $('impPick').checked };
    $('impOut').value = $('impText').value.trim() ? buildBlock(p, f) : '';
    const tags = [...new Set(p.segments.flatMap(s => [...s.matchAll(TAG_RE)].map(m => m[1])))];
    const fresh = tags.filter(t => !WKEY[t.toLowerCase()] && !PEOPLE[t.toLowerCase()] && !GROUP_SET.has(t.toLowerCase()) && !STAFF_SET.has(t.toLowerCase()));
    const warn = [...p.warn];
    if (!f.link) warn.push('Не забудь посилання на пост.');
    $('impInfo').innerHTML = !$('impText').value.trim() ? '' : `
      <div class="imp-info">
        ✅ Сегментів: <b>${p.segments.length}</b> · матчів: <b>${p.segments.filter(s => IS_MATCH.test(s)).length}</b> · імен: <b>${tags.length}</b>
        ${fresh.length ? `<div>🆕 Нові в каталозі (поки без профілю): ${fresh.map(t => `<b>${esc(nameLabel(t))}</b>`).join(', ')}</div>` : ''}
        ${warn.map(w => `<div class="imp-warn">⚠️ ${esc(w)}</div>`).join('')}
      </div>`;
  };
  ['impText', 'impLink', 'impPoster', 'impTitle', 'impCat', 'impPick'].forEach(id => $(id).addEventListener('input', upd));
  $('impCat').addEventListener('change', upd); $('impPick').addEventListener('change', upd);
  $('impCopy').addEventListener('click', async () => {
    const t = $('impOut').value; if (!t) return;
    try { await navigator.clipboard.writeText(t); } catch (e) { $('impOut').select(); document.execCommand('copy'); }
    $('impCopy').textContent = '✅ Скопійовано!'; setTimeout(() => $('impCopy').textContent = '📋 Скопіювати блок', 1500);
  });
}

/* ---------- Режим адміна: редагування прямо в застосунку ----------
   Ключ GitHub (fine-grained token, тільки цей репозиторій, Contents: Read and write) зберігається
   лише на пристрої адміна. Кожне збереження — коміт у data.js; глядачі бачать зміни за кілька хвилин (до 10). */
function adminCfg() { try { return JSON.parse(localStorage.getItem(ADMIN_LS) || 'null'); } catch (e) { return null; } }
const isAdmin = () => !!(adminCfg() || {}).token;
const b64enc = str => btoa(unescape(encodeURIComponent(str)));
const b64dec = b => decodeURIComponent(escape(atob(b.replace(/\s/g, ''))));
const ghHead = A => ({ Authorization: 'Bearer ' + A.token, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' });
const DATA_PATH = 'data.js';
function parseCat(txt) { const a = txt.indexOf('{'), b = txt.lastIndexOf('}'); const d = a >= 0 ? JSON.parse(txt.slice(a, b + 1)) : {};
  return { ...d, updatedAt: d.updatedAt || 0, wrestlers: d.wrestlers || {}, videos: d.videos || {}, videosDeleted: d.videosDeleted || [] }; }
const serializeCat = d => `/* Правки каталогу з режиму адміна (✏️ у застосунку). Файл перезаписується автоматично. */\nwindow.CAT_DATA = ${JSON.stringify(d, null, 1)};\n`;
async function saveCat(mutate, message) {
  const A = adminCfg(); if (!A || !A.token) throw new Error('Режим адміна не ввімкнено.');
  const url = `https://api.github.com/repos/${A.repo}/contents/${DATA_PATH}`;
  const r = await fetch(`${url}?ref=${encodeURIComponent(A.branch)}&t=${Date.now()}`, { headers: ghHead(A), cache: 'no-store' });
  let sha, data = { updatedAt: 0, wrestlers: {}, videos: {}, videosDeleted: [] };
  if (r.ok) { const j = await r.json(); sha = j.sha; data = parseCat(b64dec(j.content)); }
  else if (r.status !== 404) throw new Error(r.status === 401 ? 'Ключ недійсний або прострочений.' : `GitHub відповів ${r.status}.`);
  mutate(data); data.updatedAt = Date.now();
  const p = await fetch(url, { method: 'PUT', headers: { ...ghHead(A), 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, content: b64enc(serializeCat(data)), branch: A.branch, ...(sha ? { sha } : {}) }) });
  if (!p.ok) { const t = await p.text(); throw new Error(p.status === 403 || p.status === 404 ? 'Ключ не має права запису в репозиторій (Contents: Read and write).' : p.status === 409 ? 'Конфлікт — спробуй ще раз.' : `GitHub відповів ${p.status}: ${t.slice(0, 120)}`); }
  try { localStorage.setItem(CAT_LS, JSON.stringify(data)); } catch (e) {}
  return data;
}
function admMsg(el, kind, html) { el.className = 'adm-msg ' + kind; el.innerHTML = html; el.hidden = false; }
async function runSave(btn, msgEl, mutate, message, goHash, after, before) {
  btn.disabled = true; const t = btn.textContent; btn.textContent = '⏳ Зберігаю…';
  admMsg(msgEl, 'wait', 'Записую зміни в GitHub…');
  try {
    if (before) await before(); await saveCat(mutate, message); if (after) try { await after(); } catch (e) {}
    admMsg(msgEl, 'ok', '✅ Збережено! У тебе вже видно, у глядачів оновиться за кілька хвилин (до 10).');
    setTimeout(() => { if (goHash) location.hash = goHash; location.reload(); }, 900);
  } catch (e) { admMsg(msgEl, 'err', '❌ ' + esc(e.message || String(e))); btn.disabled = false; btn.textContent = t; }
}
const extLink = (href, text) => `<a href="${esc(href)}" target="_blank" rel="noopener" class="ext">${text}</a>`;
function openAdmin() {
  current = null;
  const A = adminCfg();
  const head = (icon, t, sub) => `<div class="t-head"><div class="t-icon">${icon}</div><div class="t-name">${t}</div><div class="t-sub">${sub}</div><button class="close" aria-label="Закрити">×</button></div>`;
  if (A && A.token) {
    detail.innerHTML = `<div class="panel">${head('🛠', 'Режим адміна', `Репозиторій: ${esc(A.repo)} · гілка ${esc(A.branch)}`)}
      <div class="body imp">
        <div class="adm-btns">
          <a class="watch" href="#edit-v-new">➕ Новий випуск</a>
          <a class="watch" href="#edit-w-new">➕ Новий рестлер чи команда</a>
          <a class="watch" href="#edit-sched">📅 Розклад і великі шоу</a>
        </div>
        <div class="d-hint" style="margin-top:12px">Щоб змінити існуючий випуск чи профіль — відкрий його і натисни <b>✏️ Редагувати</b>.</div>
        <div class="adm-btns">
          ${extLink(`https://github.com/${A.repo}/commits/${A.branch}`, '<span class="alt" style="display:block;text-align:center">📜 Історія змін на GitHub</span>')}
        </div>
        <div class="d-h">Сюжети</div><div class="adm-bl">${Object.keys(STORIES).map(k => `<a class="tool" href="#edit-st-${esc(k)}">${STORIES[k].ok ? '✅' : '📝'} ${esc(STORIES[k].t)} · ${storyList(k).length}</a>`).join('')}<a class="tool" href="#edit-st-new">➕ Новий сюжет</a></div>
        ${Object.keys(BEST).length ? `<div class="d-h">Списки «Найкращі матчі»</div><div class="adm-bl">${Object.keys(BEST).filter(k => WRESTLERS[k]).map(k => { const n = bestIdeas(k).length; return `<a class="tool" href="#edit-b-${esc(k)}">${BEST[k].ok ? '✅' : '📝'} ${esc(WRESTLERS[k].name)} · ${BEST[k].m.length}${n ? ` · нових ${n}` : ''}</a>`; }).join('')}</div>` : ''}
        <div class="d-hint" style="margin-top:14px">Правок у data.js: рестлерів ${Object.keys(CAT.wrestlers).length}, випусків ${Object.keys(CAT.videos).length}, видалено ${CAT.videosDeleted.length}.</div>
        <div class="adm-btns"><button class="adm-del" id="admOff">🚪 Вийти з режиму адміна на цьому пристрої</button></div>
      </div></div>`;
    showOverlay();
    $('admOff').onclick = () => { localStorage.removeItem(ADMIN_LS); location.hash = ''; location.reload(); };
    return;
  }
  // як отримати ключ — у PROJECT.md (notes); тут навмисно без підказок
  detail.innerHTML = `<div class="panel">${head('🔐', 'Вхід', '')}
    <div class="body imp">
      <label>Ключ<input id="admTok" type="password" autocomplete="off"></label>
      <div class="imp-grid">
        <label>Репозиторій сайту<input id="admRepo" value="${esc(SITE.repo || '')}" placeholder="нік/назва"></label>
        <label>Гілка<input id="admBr" value="${esc(SITE.branch || 'main')}"></label>
      </div>
      <button class="watch" id="admOn">Увійти</button>
      <div id="admMsg" hidden></div>
    </div></div>`;
  showOverlay();
  $('admOn').onclick = async () => {
    const A2 = { token: $('admTok').value.trim(), repo: $('admRepo').value.trim().replace(/^https?:\/\/github\.com\//, '').replace(/\/$/, ''), branch: $('admBr').value.trim() || 'main' };
    const m = $('admMsg');
    if (!A2.token || !/^[\w.-]+\/[\w.-]+$/.test(A2.repo)) return admMsg(m, 'err', 'Встав ключ і репозиторій у форматі <code>нік/назва</code>.');
    admMsg(m, 'wait', 'Перевіряю…');
    try {
      const r = await fetch(`https://api.github.com/repos/${A2.repo}`, { headers: ghHead(A2) });
      if (r.status === 401) throw new Error('Ключ недійсний — перевір, чи скопіював повністю.');
      if (!r.ok) throw new Error(`Не бачу репозиторій ${A2.repo} (${r.status}). Перевір назву і чи дав ключу доступ саме до нього.`);
      const j = await r.json();
      if (j.permissions && !j.permissions.push) throw new Error('Ключ бачить репозиторій, але не має права запису. Постав Contents → Read and write.');
      const ix = await fetch(`https://api.github.com/repos/${A2.repo}/contents/index.html?ref=${encodeURIComponent(A2.branch)}`, { headers: ghHead(A2) });
      if (!ix.ok) throw new Error(`У гілці «${A2.branch}» немає index.html — схоже, сайт лежить в іншому репозиторії чи гілці.`);
      localStorage.setItem(ADMIN_LS, JSON.stringify(A2));
      admMsg(m, 'ok', '✅ Готово! Режим адміна ввімкнено.');
      setTimeout(() => { location.hash = '#admin'; location.reload(); }, 700);
    } catch (e) { admMsg(m, 'err', '❌ ' + esc(e.message)); }
  };
}
const fval = id => ($(id).value || '').trim();
function openVideoEditor(id) {
  current = null;
  const isNew = id === 'new';
  const v = isNew ? { category: 'Raw', date: new Date().toISOString().slice(0, 10) } : VIDEOS.find(x => x._id === id);
  if (!v) { location.hash = '#admin'; return; }
  const cats = [...new Set(['Raw', 'SmackDown', 'NXT', 'PLE', 'AEW', FREE_CAT, ...VIDEOS.map(x => x.category).filter(Boolean)])];
  detail.innerHTML = `<div class="panel">
    <div class="t-head"><div class="t-icon">${isNew ? '➕' : '✏️'}</div><div class="t-name">${isNew ? 'Новий випуск' : 'Редагування випуску'}</div>
      <div class="t-sub">${isNew ? 'Заповни поля або встав текст поста' : esc(v.title)}</div><button class="close" aria-label="Закрити">×</button></div>
    <div class="body imp">
      <details class="adm-post" ${isNew ? 'open' : ''}><summary>📋 Заповнити з тексту поста</summary>
        <textarea id="evPost" rows="6" placeholder="Встав сюди текст поста з каналу"></textarea>
        <button class="alt" id="evFill" style="margin-top:8px">⬇️ Заповнити поля</button><div id="evFillInfo"></div></details>
      <label>Назва<input id="evTitle" value="${esc(v.title || '')}"></label>
      <label>Підзаголовок (необов'язково)<input id="evSub" value="${esc(v.subtitle || '')}"></label>
      <div class="imp-grid">
        <label>Категорія<input id="evCat" list="evCats" value="${esc(v.category || '')}"><datalist id="evCats">${cats.map(c => `<option value="${esc(c)}">`).join('')}</datalist></label>
        <label>Дата<input id="evDate" type="date" value="${esc(v.date || '')}"></label>
      </div>
      <label>Номер епізоду Raw / SmackDown (необов'язково — інакше рахується сам; вписаний номер стає точкою відліку для сусідніх тижнів)<input id="evEpNo" type="number" min="1" value="${esc(v.epNo || '')}" placeholder="${esc(epNo(v) || '')}"></label>
      <label>Посилання на пост у Telegram<input id="evLink" value="${esc(v.link || '')}" placeholder="https://t.me/c/…/1234"></label>
      <label>Безкоштовно — пост у відкритому каналі (необов'язково: випуск з'явиться і в «Безкоштовно», з плашкою FREE, а кнопка поділиться на «Дивитися безкоштовно / Дивитися в Бандерштаті»)<input id="evFree" value="${esc(v.freeLink || '')}" placeholder="https://t.me/FreeWWELooks/123"></label>
      <label>Безкоштовно — лише 480p (необов'язково: головна кнопка лишається платною, а кнопка 480p веде сюди з підписом «480p · безкоштовно»)<input id="evFree480" value="${esc(v.free480 || '')}" placeholder="https://t.me/FreeWWELooks/124"></label>
      ${EMBED_ON ? `<label>Плеєр на сайті — пост з публічного каналу (необов'язково)<input id="evEmbed" value="${esc(v.embed || '')}" placeholder="https://t.me/назва_каналу/123"></label>` : ''}
      <label>Постер (пряме посилання, 16:9)<input id="evPoster" value="${esc(v.poster || '')}" placeholder="posters/назва.webp або https://…"></label>
      <div class="adm-prev"><img id="evPrev" class="wide" alt=""><span class="d-hint">прев'ю постера</span></div>
      <label class="imp-chk"><input type="checkbox" id="evDraft" ${v.draft ? 'checked' : ''}> Чернетка — бачать лише адміни (шоу ще не викладене; зняти галочку, коли викладете)</label>
      <label class="imp-chk"><input type="checkbox" id="evPick" ${v.pick ? 'checked' : ''}> 🔥 Вибір авторів</label>
      <label>Чому радимо (необов'язково)<input id="evPickNote" value="${esc(typeof v.pick === 'string' ? v.pick : '')}"></label>
      <div class="imp-grid">
        <label>Ведучі<input id="evHosts" value="${esc(v.hosts || '')}" placeholder="Андрєєв, Нікіфоров"></label>
        <label>Якість<input id="evQ" value="${esc(v.quality || '')}" placeholder="1080p · 60fps"></label>
        <label>Вік<input id="evAge" value="${esc(v.age || '')}" placeholder="16+"></label>
        <label>Назва для оцінок (якщо не знаходить)<input id="evRName" value="${esc(v.ratingName || '')}"></label>
      </div>
      <label>Найкращий матч на картці (необов'язково — інакше сам за оцінками глядачів)<input id="evBest" value="${esc(v.bestMatch || '')}" placeholder="#CodyRhodes vs #DrewMcIntyre"></label>
      ${placeFieldsHTML(isNew ? null : placeOf(v))}
      <label>Опис<textarea id="evDesc" rows="3">${esc(v.description || '')}</textarea></label>
      <label>Таймлайн — кожен сегмент з нового рядка (імена через #)<textarea id="evSeg" rows="10" placeholder="00:00:03 — Початок шоу&#10;00:04:53 — 1️⃣ #CMPunk vs #DrewMcIntyre">${esc(segRaw(v).join('\n'))}</textarea></label>
      <div class="d-hint">Втручання й несподівані появи, які не можна видавати, — між ||: «4️⃣ #A vs #B ||втручання: #C, #D||». Глядач побачить їх, коли позначить випуск переглянутим</div>
      <div class="adm-btns"><button class="watch" id="evSave">💾 Зберегти</button>${isNew ? '' : '<button class="adm-del" id="evDel">🗑 Видалити</button>'}</div>
      <div id="evMsg" hidden></div>
    </div></div>`;
  showOverlay();
  const prev = () => { const u = fval('evPoster'); $('evPrev').src = u || ''; $('evPrev').style.visibility = u ? 'visible' : 'hidden'; };
  $('evPoster').addEventListener('input', prev); prev();
  bindPlace();
  $('evFill').onclick = () => {
    const p = parsePost($('evPost').value);
    if (p.title) $('evTitle').value = p.title;
    if (p.subtitle) $('evSub').value = p.subtitle;
    if (p.category) $('evCat').value = p.category;
    if (p.date) $('evDate').value = p.date;
    if (p.hosts) $('evHosts').value = p.hosts;
    if (p.quality) $('evQ').value = p.quality;
    if (p.age) $('evAge').value = p.age;
    if (p.desc.length) $('evDesc').value = noFileLinks(p.desc.join('\n'));
    if (p.segments.length) $('evSeg').value = p.segments.join('\n');
    $('evFillInfo').innerHTML = `<div class="imp-info">✅ Сегментів: <b>${p.segments.length}</b>${p.warn.map(w => `<div class="imp-warn">⚠️ ${esc(w)}</div>`).join('')}</div>`;
  };
  $('evSave').onclick = () => {
    const o = { title: fval('evTitle'), category: fval('evCat'), date: fval('evDate'), poster: fval('evPoster'), link: fval('evLink') };
    if (!o.title || !o.date) return admMsg($('evMsg'), 'err', 'Потрібні щонайменше назва і дата.');
    const add = (k, val) => { if (val) o[k] = val; };
    add('subtitle', fval('evSub')); add('hosts', fval('evHosts')); add('quality', fval('evQ')); add('age', fval('evAge'));
    add('ratingName', fval('evRName')); add('bestMatch', fval('evBest')); if (+fval('evEpNo') > 0) o.epNo = +fval('evEpNo');
    if (fval('evFree')) { if (!/^https:\/\/t\.me\/[A-Za-z0-9_]+\/\d+\/?$/.test(fval('evFree'))) return admMsg($('evMsg'), 'err', 'Безкоштовно: потрібне посилання на пост відкритого каналу, напр. https://t.me/FreeWWELooks/123.'); o.freeLink = fval('evFree'); }
    if (fval('evFree480')) { if (!/^https:\/\/t\.me\/[A-Za-z0-9_]+\/\d+\/?$/.test(fval('evFree480'))) return admMsg($('evMsg'), 'err', 'Безкоштовно 480p: потрібне посилання на пост відкритого каналу, напр. https://t.me/FreeWWELooks/124.'); o.free480 = fval('evFree480'); }
    if (EMBED_ON && fval('evEmbed')) { const pe = tgPostId(fval('evEmbed')); if (!pe) return admMsg($('evMsg'), 'err', 'Плеєр: потрібне посилання на пост публічного каналу, напр. https://t.me/назва/123 (приватні t.me/c/… не вбудовуються).'); o.embed = pe; } add('description', noFileLinks($('evDesc').value));
    if ($('evPick').checked) o.pick = fval('evPickNote') || true;
    if ($('evDraft').checked) o.draft = true;
    const seg = $('evSeg').value.split('\n').map(x => x.trim()).filter(Boolean); if (seg.length) o.segments = seg;
    // зберігаємо службові поля старого запису, яких немає у формі
    if (!isNew) for (const k of ['viewers', 'votes', 'authors', 'matchRatings', 'extraLinks', ...(EMBED_ON ? [] : ['embed'])]) if (v[k] != null) o[k] = v[k];
    const pl = readPlace(); if (pl.err) return admMsg($('evMsg'), 'err', esc(pl.err));
    if (pl.raw !== (isNew ? '' : placeRaw(v))) o.place = pl.raw; else if (v.place != null) o.place = v.place;      // не мінялось — лишається з довідника
    const vid = isNew ? (o.date + '-' + hash(o.title).toString(36)) : v._id;
    runSave($('evSave'), $('evMsg'), d => { savePlace(d, pl); d.videos[vid] = o; d.videosDeleted = d.videosDeleted.filter(x => x !== vid); },
      `Каталог: ${isNew ? 'новий випуск' : 'правка випуску'} «${o.title}»`, '#v-' + vid, () => savePage(vid, o));
  };
  if (!isNew) $('evDel').onclick = () => {
    const b = $('evDel');
    if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = '⚠️ Точно видалити? Натисни ще раз'; return; }
    runSave(b, $('evMsg'), d => { delete d.videos[v._id]; if (!d.videosDeleted.includes(v._id)) d.videosDeleted.push(v._id); },
      `Каталог: видалено випуск «${v.title}»`, '');
  };
}
/* ---------- Адмінка: арени й міста ----------
   Поля «Арена» і «Місто» з підказками: відома арена (за будь-якою своєю назвою) — посилання на неї, нова — створюється одна на всіх */
const plKey = t => String(t || '').toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '');
const plSlug = t => lat2cyr(t) && String(t).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'x' + hash(String(t)).toString(36);
const findCity = t => { const q = plKey(t); return q ? Object.keys(CITY).filter(k => [cityName(k, true), CITY[k].ua, CITY[k].en].some(n => plKey(n) === q)) : []; };
const findArena = t => { const q = plKey(t); return q ? [...new Set(Object.keys(ARENA).filter(k => arenaNames(ARENA[k]).some(n => plKey(n) === q)).map(arenaId))] : []; };
const placeFieldsHTML = p => `<div class="imp-grid">
    <label>Арена<input id="plA" list="plAL" value="${esc(p ? p.name : '')}" placeholder="почни писати — вибери зі списку"></label>
    <label>Місто<input id="plC" list="plCL" value="${esc(p ? cityName(p.city, true) : '')}" placeholder="Місто, штат або країна"></label></div>
  <datalist id="plAL">${Object.keys(ARENA).filter(k => arenaId(k) === k).flatMap(k => arenaNames(ARENA[k]).map(n => `<option value="${esc(n)}">${esc(cityName(ARENA[k].city, true))}</option>`)).join('')}</datalist>
  <datalist id="plCL">${Object.keys(CITY).map(k => `<option value="${esc(cityName(k, true))}">`).join('')}</datalist>
  <div class="d-hint" id="plInfo"></div>`;
// → { raw: 'арена=назва' | '@місто' | '', arena?: [ключ, дані], city?: [ключ, дані], err? }
function readPlace() {
  const at = fval('plA'), ct = fval('plC'); if (!at && !ct) return { raw: '' };
  let cs = findCity(ct), as = findArena(at); const out = {};
  if (as.length > 1 && cs.length) as = as.filter(k => cs.includes(ARENA[k].city));
  if (as.length > 1) return { err: `Арен з назвою «${at}» кілька — вкажи місто.` };
  if (as.length === 1 && ct && !cs.includes(ARENA[as[0]].city)) as = [];           // та сама назва, але в іншому місті — інша арена
  if (as.length === 1) { const a = ARENA[as[0]], n = arenaNames(a).find(x => plKey(x) === plKey(at)) || at; out.raw = as[0] + (n === arenaBase(a) ? '' : '=' + n); return out; }
  if (!ct) return { err: 'Нова арена — вкажи ще й місто.' };
  if (cs.length > 1) return { err: `Міст «${ct}» кілька — вибери зі списку зі штатом чи країною.` };
  let c = cs[0];
  if (!c) { const [ua, ...r] = ct.split(',').map(x => x.trim()); c = plSlug(ct); out.city = [c, { ua, reg: r.join(', '), en: '' }]; }
  if (!at) { out.raw = '@' + c; return out; }
  let k = plSlug(at); if (ARENA[k]) k += '-' + c;
  out.arena = [k, { name: at, city: c }]; out.raw = k; return out;
}
function bindPlace() {
  const info = () => { const r = readPlace(); $('plInfo').textContent = r.err || (r.arena ? `Нова арена «${r.arena[1].name}» додасться в довідник.` : r.city ? `Нове місто «${r.city[1].ua}» додасться в довідник.` : ''); };
  $('plA').addEventListener('input', () => { const as = findArena(fval('plA')); if (as.length === 1 && !fval('plC')) $('plC').value = cityName(ARENA[as[0]].city, true); info(); });
  $('plA').addEventListener('change', () => { const as = findArena(fval('plA')); if (as.length === 1) $('plC').value = cityName(ARENA[as[0]].city, true); info(); });
  $('plC').addEventListener('input', info);
}
const savePlace = (d, r) => { if (r.city) (d.cities ||= {})[r.city[0]] = r.city[1]; if (r.arena) (d.arenas ||= {})[r.arena[0]] = r.arena[1]; };
function openPlaceEditor(kind, id) {
  current = null;
  const isA = kind === 'a', x = isA ? ARENA[id] : CITY[id]; if (!x) { location.hash = '#admin'; return; }
  detail.innerHTML = `<div class="panel"><div class="t-head"><div class="t-icon">✏️</div><div class="t-name">${isA ? 'Редагування арени' : 'Редагування міста'}</div><div class="t-sub">${esc(isA ? x.name : cityName(id, true))}</div><button class="close" aria-label="Закрити">×</button></div>
    <div class="body imp">${isA ? `
      <label>Назва зараз<input id="pnName" value="${esc(x.name)}"></label>
      <div class="d-hint">Якщо арену перейменували — просто впиши нову назву. Стара сама перейде в «Інші назви», а на минулих шоу лишиться та, що була тоді.</div>
      <label>Інші назви — кожна з нового рядка<textarea id="pnOld" rows="4">${esc(arenaNames(x).filter(n => n !== x.name).join('\n'))}</textarea></label>
      <label>Місто<input id="pnCity" list="pnCL" value="${esc(cityName(x.city, true))}"></label><datalist id="pnCL">${Object.keys(CITY).map(k => `<option value="${esc(cityName(k, true))}">`).join('')}</datalist>
      <label>Це дубль іншої арени? Вибери її — і всі шоу об'єднаються<input id="pnTo" list="pnAL" placeholder="зазвичай порожньо"></label><datalist id="pnAL">${Object.keys(ARENA).filter(k => k !== id && arenaId(k) === k).map(k => `<option value="${esc(ARENA[k].name)} — ${esc(cityName(ARENA[k].city, true))}">`).join('')}</datalist>` : `
      <label>Місто українською<input id="pnName" value="${esc(x.ua)}"></label>
      <label>Штат або країна<input id="pnReg" value="${esc(x.reg || '')}"></label>
      <label>Англійські назви (для пошуку)<input id="pnEn" value="${esc(x.en || '')}"></label>`}
      <div class="adm-btns"><button class="watch" id="pnSave">💾 Зберегти</button></div><div id="pnMsg" hidden></div></div></div>`;
  showOverlay();
  $('pnSave').onclick = () => {
    const name = fval('pnName'); if (!name) return admMsg($('pnMsg'), 'err', 'Потрібна назва.');
    if (!isA) return runSave($('pnSave'), $('pnMsg'), d => { (d.cities ||= {})[id] = { ua: name, reg: fval('pnReg'), en: fval('pnEn') }; }, `Каталог: місто ${name}`, '#c-' + id);
    const cs = findCity(fval('pnCity')); if (cs.length !== 1) return admMsg($('pnMsg'), 'err', 'Вибери місто зі списку.');
    const o = { name, city: cs[0] }, old = $('pnOld').value.split('\n').map(t => t.trim()).filter(Boolean), to = fval('pnTo');
    if (name !== x.name && !old.includes(x.name)) old.push(x.name);
    if (old.filter(n => n !== name).length) o.old = [...new Set(old)].filter(n => n !== name);
    if (arenaBase(x) !== name) o.base = arenaBase(x);
    if (to) { const t = Object.keys(ARENA).find(k => k !== id && `${ARENA[k].name} — ${cityName(ARENA[k].city, true)}` === to); if (!t) return admMsg($('pnMsg'), 'err', 'Вибери арену зі списку.'); o.to = t; }
    runSave($('pnSave'), $('pnMsg'), d => { (d.arenas ||= {})[id] = o; }, `Каталог: арена ${name}`, '#a-' + (o.to || id));
  };
}
/* ---------- Адмінка: розклад і великі шоу ---------- */
const timeOk = t => /^([01]?\d|2[0-3]):[0-5]\d$/.test(t), timePad = t => t.padStart(5, '0');
function openScheduleEditor() {
  current = null;
  const cats = ['Raw', 'SmackDown', 'NXT', 'AEW', 'PLE'];
  const row = s => `<div class="sch-row"><input class="sr-n" value="${esc(s.name || '')}" placeholder="Назва" aria-label="Назва">
    <select class="sr-c" aria-label="Бренд">${cats.map(c => `<option${c === s.cat ? ' selected' : ''}>${c}</option>`).join('')}</select>
    <select class="sr-d" aria-label="День">${[1, 2, 3, 4, 5, 6, 7].map(d => `<option value="${d}"${d === s.day ? ' selected' : ''}>${WD_FULL[d % 7]}</option>`).join('')}</select>
    <input class="sr-t" type="time" value="${esc(s.time || '20:00')}" aria-label="Час за Києвом">
    <input class="sr-l" value="${esc(s.link || '')}" placeholder="Посилання на канал (необов'язково)" aria-label="Посилання"><button type="button" class="adm-x" title="Прибрати">✕</button></div>`;
  const big = [...SHOWS].sort((a, b) => showStart(b) - showStart(a));
  detail.innerHTML = `<div class="panel"><div class="t-head"><div class="t-icon">📅</div><div class="t-name">Розклад шоу</div><div class="t-sub">Показується на головній, відлік рахується сам</div><button class="close" aria-label="Закрити">×</button></div>
    <div class="body imp">
      <div class="d-h" style="margin-top:0">Щотижневі шоу · час за Києвом</div>
      <div id="srRows">${weeklyShows().map(row).join('')}</div>
      <button type="button" class="alt adm-add" id="srAdd">➕ Додати щотижневе шоу</button>
      <div class="adm-btns"><button class="watch" id="srSave">💾 Зберегти розклад</button></div><div id="srMsg" hidden></div>
      <div class="d-h">Великі шоу</div>
      ${big.map(s => `<a class="alt" style="text-align:left" href="#edit-s-${esc(s.id)}">✏️ ${esc(s.title)} <small style="color:var(--muted)">· ${kyivWhen(showStart(s))}</small></a>`).join('') || '<div class="d-hint">Поки немає.</div>'}
      <a class="alt" href="#edit-s-new">➕ Додати велике шоу</a>
    </div></div>`;
  showOverlay();
  $('srAdd').onclick = () => $('srRows').insertAdjacentHTML('beforeend', row({ day: 1 }));
  $('srRows').onclick = e => { const x = e.target.closest('.adm-x'); if (x) x.parentElement.remove(); };
  $('srSave').onclick = () => {
    const L = [...$('srRows').children].map(r => { const g = c => r.querySelector(c).value.trim(), o = { name: g('.sr-n'), cat: g('.sr-c'), day: +g('.sr-d'), time: g('.sr-t') }; if (g('.sr-l')) o.link = g('.sr-l'); return o; });
    if (L.some(x => !x.name || !timeOk(x.time))) return admMsg($('srMsg'), 'err', 'У кожного шоу мають бути назва і час.');
    runSave($('srSave'), $('srMsg'), d => { d.schedule = L; }, 'Каталог: розклад щотижневих шоу', '');
  };
}
function openShowEditor(id) {
  current = null;
  const isNew = id === 'new', s = isNew ? { cat: 'PLE', time: '20:00', tz: 'ny' } : SHOWS.find(x => x.id === id);
  if (!s) { location.hash = '#edit-sched'; return; }
  const near = s.date ? VIDEOS.filter(v => Math.abs(Date.parse(v.date) - Date.parse(s.date)) <= 5 * 864e5) : [], linked = s.video && VIDEOS.find(v => v._id === s.video);
  if (linked && !near.includes(linked)) near.push(linked);
  detail.innerHTML = `<div class="panel"><div class="t-head"><div class="t-icon">${isNew ? '➕' : '✏️'}</div><div class="t-name">${isNew ? 'Нове велике шоу' : 'Редагування шоу'}</div><div class="t-sub">${isNew ? 'Обов\'язкові лише назва й дата, решту можна дописати потім' : esc(s.title)}</div><button class="close" aria-label="Закрити">×</button></div>
    <div class="body imp">
      <label>Назва<input id="esTitle" value="${esc(s.title || '')}" placeholder="Royal Rumble 2027"></label>
      <label>Українська назва (необов'язково)<input id="esSub" value="${esc(s.subtitle || '')}" placeholder="Королівська Битва"></label>
      <div class="imp-grid">
        <label>Бренд<select id="esCat">${['PLE', 'NXT', 'AEW'].map(c => `<option${c === s.cat ? ' selected' : ''}>${c}</option>`).join('')}</select></label>
        <label>Дата шоу<input id="esDate" type="date" value="${esc(s.date || '')}"></label>
        <label>Час початку<input id="esTime" type="time" value="${esc(s.time || '20:00')}"></label>
        <label>Дата й час вказані за<select id="esTz"><option value="ny"${s.tz !== 'kyiv' ? ' selected' : ''}>Нью-Йорком (ET)</option><option value="kyiv"${s.tz === 'kyiv' ? ' selected' : ''}>Києвом</option></select></label>
      </div>
      <div class="imp-info" id="esWhen"></div>
      ${placeFieldsHTML(showPlace(s))}
      ${s.place && !showPlace(s) ? `<div class="d-hint">Було текстом: ${esc(s.place)}</div>` : ''}
      <label>Постер (пряме посилання, 16:9)<input id="esPoster" value="${esc(s.poster || '')}" placeholder="posters/назва.webp або https://…"></label>
      <div class="adm-prev"><img id="esPrev" class="wide" alt=""><span class="d-hint">прев'ю постера</span></div>
      <label>Заявлені матчі — кожен з нового рядка (імена через # стануть посиланнями)<textarea id="esMatches" rows="8" placeholder="World Heavyweight Championship: #CMPunk vs #Gunther">${esc((s.matches || []).join('\n'))}</textarea></label>
      <label>Опис (необов'язково)<textarea id="esDesc" rows="3">${esc(s.desc || '')}</textarea></label>
      <label>Посилання на показ / анонс у Telegram (необов'язково)<input id="esLink" value="${esc(s.link || '')}" placeholder="https://t.me/…"></label>
      <label>Випуск у каталозі<select id="esVideo"><option value="">Знайти самому за датою</option>${near.map(v => `<option value="${esc(v._id)}"${v._id === s.video ? ' selected' : ''}>${esc(v.title)} · ${vDate(v)}</option>`).join('')}</select></label>
      <div class="d-hint">Коли випуск з'явиться, сторінка шоу сама почне відкривати його. Якщо не знайшла — вибери тут.</div>
      <div class="adm-btns"><button class="watch" id="esSave">💾 Зберегти</button>${isNew ? '' : '<button class="adm-del" id="esDel">🗑 Видалити</button>'}</div>
      <div id="esMsg" hidden></div>
    </div></div>`;
  showOverlay();
  const upd = () => { const d = fval('esDate'), t = fval('esTime'); $('esWhen').innerHTML = d && timeOk(t) ? `Глядачі побачать: <b>${kyivWhen(zonedMs(d, t, fval('esTz')))}</b> за Києвом` : 'Вкажи дату й час — тут буде київський час.';
    const u = fval('esPoster'); if ($('esPrev').getAttribute('src') !== u) $('esPrev').src = u; $('esPrev').style.visibility = u ? 'visible' : 'hidden'; };
  bindPlace();
  ['esDate', 'esTime', 'esTz', 'esPoster'].forEach(i => $(i).addEventListener('input', upd)); upd();
  $('esSave').onclick = () => {
    const o = { title: fval('esTitle'), cat: fval('esCat'), date: fval('esDate'), time: fval('esTime'), tz: fval('esTz') };
    if (!o.title || !o.date || !timeOk(o.time)) return admMsg($('esMsg'), 'err', 'Потрібні щонайменше назва, дата й час.');
    for (const [k, i] of [['subtitle', 'esSub'], ['poster', 'esPoster'], ['desc', 'esDesc'], ['link', 'esLink'], ['video', 'esVideo']]) if (fval(i)) o[k] = fval(i);
    const m = $('esMatches').value.split('\n').map(x => x.trim()).filter(Boolean); if (m.length) o.matches = m;
    const pl = readPlace(); if (pl.err) return admMsg($('esMsg'), 'err', esc(pl.err));
    if (pl.raw) o.loc = pl.raw; else if (s.place && !showPlace(s)) o.place = s.place;
    const sid = isNew ? o.date + '-' + hash(o.title).toString(36) : s.id;
    runSave($('esSave'), $('esMsg'), d => { savePlace(d, pl); (d.shows ||= {})[sid] = o; }, `Каталог: ${isNew ? 'нове' : 'правка'} велике шоу «${o.title}»`, '#s-' + sid);
  };
  if (!isNew) $('esDel').onclick = () => {
    const b = $('esDel');
    if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = '⚠️ Точно видалити? Натисни ще раз'; return; }
    runSave(b, $('esMsg'), d => { (d.shows ||= {})[s.id] = null; }, `Каталог: видалено велике шоу «${s.title}»`, '#edit-sched');
  };
}
/* «Склад команди» в адмінці: рядок = учасник, після тире — «з 09.01.2024», «до 12.03.2022», роль; формат запису той самий, що в TEAMS */
const teamText = list => (list || []).map(m => { const [k, a, b, role] = [].concat(m), x = [a && 'з ' + fmtDate(a), b && 'до ' + fmtDate(b), role].filter(Boolean).join(', '); return nameLabel(k) + (x ? ' — ' + x : ''); }).join('\n');
function parseTeam(text) {
  const out = [], byName = {}; for (const k in WRESTLERS) byName[WRESTLERS[k].name.toLowerCase()] = k;
  for (const line of text.split('\n').map(x => x.trim()).filter(Boolean)) {
    const [, n, rest] = line.match(/^(.+?)(?:\s+[—–-]\s+(.+))?$/), low = aliasLow(n.replace(/^#/, '').normalize('NFKD').replace(/[^A-Za-z0-9]/g, '')), k = byName[n.toLowerCase()] || WKEY[low] || (PEOPLE[low] || {}).raw;
    if (!k || GROUP_SET.has(k.toLowerCase())) return { err: `Не знайшов рестлера «${n}». Перевір ім'я або спершу створи йому профіль.` };
    if (out.some(m => [].concat(m)[0] === k)) return { err: `«${n}» у складі двічі.` };
    const m = [k, '', '', ''];
    for (const x of (rest || '').split(',').map(y => y.trim()).filter(Boolean)) {
      const d = x.match(/^(з|до)\s+(\d{2})\.(\d{2})\.(\d{4})$/i);
      if (d) m[d[1].toLowerCase() === 'з' ? 1 : 2] = `${d[4]}-${d[3]}-${d[2]}`;
      else if (/\d/.test(x)) return { err: `Не зрозумів «${x}» біля «${n}». Дата — так: з 09.01.2024 або до 12.03.2022.` };
      else m[3] = x;
    }
    while (m.length > 1 && !m[m.length - 1]) m.pop();
    out.push(m.length > 1 ? m : k);
  }
  return { list: out };
}
function openWrestlerEditor(arg) {
  current = null;
  const isNew = arg === 'new' || arg.startsWith('new~');
  const key = isNew ? '' : arg;
  const w = isNew ? { name: arg.startsWith('new~') ? nameLabel(arg.slice(4)) : '' } : WRESTLERS[key] || TEAM_INFO[key.toLowerCase()];
  if (!w) { location.hash = '#admin'; return; }
  const teamKey = n => [...GROUPS, ...Object.keys(TEAMS)].find(t => t.toLowerCase() === aliasLow(n)), ownTeam = TEAMS[teamKey(arg.replace(/^new~/, ''))];
  const brands = ['Raw', 'SmackDown', 'NXT', 'AEW', 'TNA', 'AAA', 'NJPW', 'ROH', 'MLW', 'CMLL', 'Вільний агент', 'Легенда', 'Суперзірка', 'Зірка', 'Зала слави', ST_IDLE, ST_DONE, 'Помер'];
  const titleNames = Object.keys(ALL_TITLES).sort();
  const ownAwards = Object.fromEntries(Object.entries(w.awards || {}).filter(([t]) => !isCrown(t)));   // корони й Гранд-слеми рахуються самі
  const rowsHTML = (obj, list) => Object.entries(obj || {}).map(([t, n]) => rowHTML(t, n, list)).join('');
  const rowHTML = (t, n, list) => `<div class="adm-row"><input list="${list}" value="${esc(t)}" placeholder="назва"><input type="number" min="0" value="${esc(n)}"><button type="button" class="adm-x" title="Прибрати">✕</button></div>`;
  detail.innerHTML = `<div class="panel">
    <div class="t-head"><div class="t-icon">${isNew ? '➕' : '✏️'}</div><div class="t-name">${isNew ? 'Новий рестлер чи команда' : 'Редагування профілю'}</div>
      <div class="t-sub">${isNew ? 'Ключ профілю = ім\'я без пробілів (для #хештегів)' : esc(w.name) + ' · #' + esc(key)}</div><button class="close" aria-label="Закрити">×</button></div>
    <div class="body imp">
      <label>Ім'я<input id="ewName" value="${esc(w.name || '')}"></label>
      ${isNew ? `<div class="d-hint" id="ewKeyInfo"></div>` : ''}
      <label>Склад команди (лише для команд, кожен учасник з нового рядка)<textarea id="ewTeam" rows="3" placeholder="Seth Rollins&#10;Big E — до 12.03.2022&#10;Jaida Parker — з 09.01.2024, менеджерка">${esc(teamText(ownTeam))}</textarea></label>
      <div class="d-hint">Заповнено — профіль стає командою: вкладка «Команди», склад на сторінці, матчі команди зараховуються учасникам. Для рестлера лиши порожнім.</div>
      <label>Фото (пряме посилання)<input id="ewPhoto" value="${esc(w.photo || '')}" placeholder="https://…"></label>
      <div class="adm-prev"><img id="ewPrev" alt=""><span class="d-hint">прев'ю фото</span></div>
      <div class="imp-grid">
        <label>Бренд / статус (через кому)<input id="ewBrand" list="ewBrands" value="${esc(w.brand || '')}"><datalist id="ewBrands">${brands.map(b => `<option value="${b}">`).join('')}</datalist></label>
        <label>Звідки<input id="ewFrom" value="${esc(w.from || '')}" placeholder="Місто, штат, країна"></label>
        <label>Дата народження<input id="ewBorn" type="date" value="${esc(w.born || '')}"></label>
        <label>Дебют у WWE<input id="ewDebut" type="date" value="${esc(w.debut || '')}"></label>
        <label>Дата смерті (якщо помер)<input id="ewDied" type="date" value="${esc(w.died || '')}"></label>
        <label>Зріст, см<input id="ewH" type="number" value="${esc(w.height || '')}"></label>
        <label>Вага, кг<input id="ewW" type="number" value="${esc(w.weight || '')}"></label>
      </div>
      <label>Cagematch<input id="ewCage" value="${esc(w.cagematch || '')}" placeholder="https://www.cagematch.net/…"></label>
      <label>Ім'я в базі матчів (лише якщо «Матчі між собою» не знаходять або плутають з тезкою)<input id="ewMdb" value="${esc(w.mdb || '')}" placeholder="напр. Bob Orton Jr."></label>
      <label>Родина та зв'язки (кожен з нового рядка: Ім'я — хто)<textarea id="ewLinks" rows="4" placeholder="Rey Mysterio — батько">${esc(parseLinks(w.links).map(x => `${x.name} — ${x.role}`).join('\n'))}</textarea></label>
      <div class="d-hint">У другої людини зв'язок з'явиться сам. Щоб прибрати зовсім — прибери в обох профілях.</div>
      <label>Титули (назва · скільки разів)</label>
      <div class="adm-rows" id="ewTitles">${rowsHTML(w.titles, 'ewTList')}</div>
      <button type="button" class="alt adm-add" data-add="ewTitles" data-list="ewTList">➕ Додати титул</button>
      <datalist id="ewTList">${titleNames.map(t => `<option value="${esc(t)}">`).join('')}</datalist>
      <label>Досягнення (Royal Rumble, Money in the Bank…)</label>
      <div class="adm-rows" id="ewAwards">${rowsHTML(ownAwards, 'ewAList')}</div>
      <button type="button" class="alt adm-add" data-add="ewAwards" data-list="ewAList">➕ Додати досягнення</button>
      <datalist id="ewAList">${['Royal Rumble', 'Women Royal Rumble', 'Money in the Bank', 'Women Money in the Bank', 'King of the Ring', 'Queen of the Ring', 'Elimination Chamber', 'Women Elimination Chamber', ...Object.keys(ALL_TITLES).filter(t => ALL_TITLES[t].award && !isCrown(t))].filter((t, i, a) => a.indexOf(t) === i).map(t => `<option value="${t}">`).join('')}</datalist>
      <div class="adm-btns"><button class="watch" id="ewSave">💾 Зберегти</button>${isNew ? '' : '<button class="adm-del" id="ewDel">🗑 Видалити профіль</button>'}</div>
      <div id="ewMsg" hidden></div>
      <div class="d-hint" style="margin-top:10px">Зберігаються лише змінені поля. Ці правки мають перевагу над даними в коді сайту.</div>
    </div></div>`;
  showOverlay();
  const prev = () => { const u = fval('ewPhoto'); $('ewPrev').src = u; $('ewPrev').style.visibility = u ? 'visible' : 'hidden'; };
  $('ewPhoto').addEventListener('input', prev); prev();
  const keyOf = n => n.normalize('NFKD').replace(/[^A-Za-z0-9]/g, '');
  if (isNew) { const ki = () => { const k = keyOf(fval('ewName')); $('ewKeyInfo').innerHTML = k ? `Хештег у таймлайнах: <b>#${esc(k)}</b>${WRESTLERS[k] ? ' — ⚠️ такий профіль уже є' : ''}` : 'Ім\'я латиницею, як у хештегах.'; }; $('ewName').addEventListener('input', ki); ki(); }
  detail.querySelectorAll('[data-add]').forEach(b => b.onclick = () => $(b.dataset.add).insertAdjacentHTML('beforeend', rowHTML('', 1, b.dataset.list)));
  detail.querySelector('.body').addEventListener('click', e => { const x = e.target.closest('.adm-x'); if (x) x.parentElement.remove(); });
  const readRows = id => { const o = {}; $(id).querySelectorAll('.adm-row').forEach(r => { const [a, b] = r.querySelectorAll('input'); const t = a.value.trim(), n = parseInt(b.value, 10); if (t && n > 0) o[t] = n; }); return o; };
  $('ewSave').onclick = () => {
    const name = fval('ewName'); if (!name) return admMsg($('ewMsg'), 'err', 'Потрібне ім\'я.');
    const k = isNew ? teamKey(keyOf(name)) || keyOf(name) : (TEAM_INFO[key.toLowerCase()] || { key }).key;
    if (!k) return admMsg($('ewMsg'), 'err', 'Ім\'я має містити латинські літери — з нього робиться хештег.');
    if (isNew && (WRESTLERS[k] || TEAM_INFO[k.toLowerCase()])) return admMsg($('ewMsg'), 'err', 'Профіль з таким ім\'ям уже є — відкрий його і натисни «Редагувати».');
    const num = id => { const n = parseInt(fval(id), 10); return n > 0 ? n : ''; };
    const f = { name, photo: fval('ewPhoto'), brand: fval('ewBrand'), from: fval('ewFrom'), born: fval('ewBorn'), debut: fval('ewDebut'), died: fval('ewDied'),
      height: num('ewH'), weight: num('ewW'), cagematch: fval('ewCage'), mdb: fval('ewMdb'), links: parseLinks($('ewLinks').value).map(x => `${x.name} — ${x.role}`).join('; '), titles: readRows('ewTitles'), awards: readRows('ewAwards') };
    const badLink = $('ewLinks').value.split(/[;\n]/).find(x => x.trim() && !parseLinks(x).length);
    if (badLink) return admMsg($('ewMsg'), 'err', `Не зрозумів зв'язок «${esc(badLink.trim())}». Потрібно: Ім'я — хто.`);
    const tm = parseTeam($('ewTeam').value); if (tm.err) return admMsg($('ewMsg'), 'err', esc(tm.err));
    if (tm.list.length && (f.born || f.height || Object.keys(f.titles).length)) return admMsg($('ewMsg'), 'err', 'У профілі є дата народження, зріст чи титули — це рестлер. Прибери склад або ці дані.');
    if (!tm.list.length && ownTeam && !w.team) return admMsg($('ewMsg'), 'err', 'Це команда зі списку сайту — порожнім її склад не зробити.');
    // різниця з поточними даними: змінене → значення, очищене → null
    const patch = {};
    for (const [fk, val] of Object.entries(f)) {
      const empty = val === '' || (typeof val === 'object' && !Object.keys(val).length);
      const old = fk === 'awards' ? ownAwards : w[fk], oldEmpty = old == null || old === '' || (typeof old === 'object' && !Object.keys(old).length);
      if (empty) { if (!oldEmpty) patch[fk] = null; continue; }
      if (JSON.stringify(val) !== JSON.stringify(old)) patch[fk] = val;
    }
    if (JSON.stringify(tm.list) !== JSON.stringify(parseTeam(teamText(ownTeam)).list)) patch.team = tm.list.length ? tm.list : null;
    if ('brand' in patch) patch.brandOk = new Date().toISOString().slice(0, 10);   // статус вибрано в адмінці — BRAND_SWAP його вже не міняє
    if (isNew) { patch.name = name; patch.photo = f.photo; }
    if (!Object.keys(patch).length) return admMsg($('ewMsg'), 'ok', 'Нічого не змінено.');
    runSave($('ewSave'), $('ewMsg'), d => { d.wrestlers[k] = { ...(d.wrestlers[k] || {}), ...patch }; delete d.wrestlers[k]._delete; },
      `Каталог: ${tm.list.length ? 'команда' : isNew ? 'новий рестлер' : 'профіль'} ${name}`, '#w-' + k);
  };
  if (!isNew) $('ewDel').onclick = () => {
    const b = $('ewDel');
    if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = '⚠️ Точно видалити? Натисни ще раз'; return; }
    runSave(b, $('ewMsg'), d => { d.wrestlers[key] = { _delete: true }; }, `Каталог: видалено профіль ${w.name}`, '#roster');
  };
}
// посилання назовні з адмінки — через Telegram, якщо всередині нього
document.addEventListener('click', e => {
  const a = e.target.closest('a.ext'); if (!a || !inTelegram) return;
  e.preventDefault(); tg.openLink(a.href);
});

/* ---------- Пошук українською й англійською ---------- */
// назви шоу: оригінал ↔ наша локалізація (з «Народного рейтингу PLE»). Шукається в обидва боки.
const SHOW_ALIASES = [
  ['survivor series', 'Козацькі Серії'], ['summerslam', 'Літня Бавовна'], ['wrestlemania', 'РеслМанія'], ['royal rumble', 'Королівська Битва'],
  ['elimination chamber', 'Шарага Знищення'], ['money in the bank', 'Гривня в Банці'], ['backlash', 'Насол'], ['night of champions', 'Ніч Чемпіонів'],
  ['king and queen of the ring', 'Король і Королева Рингу'], ['crown jewel', 'Арабський Руднічок'], ['crown jewel: perth', 'Австралійський Руднічок'],
  ['bad blood', 'Кровні Чвари'], ['clash in paris', 'Забив у Парижі'], ['clash at the castle', 'Забив на Січі'], ['clash in italy', 'Забив у Італії'],
  ['bash in berlin', 'Дебош у Берліні'], ['payback', 'Габела'], ['fastlane', 'Шмаровоз'], ['wrestlepalooza', 'Респалуза'], ['evolution', 'Еволюція'],
  ['wargames', 'Військові Ігри'], ['war games', 'Воєнні Ігри'], ['vengeance', 'Помста'], ["saturday night's main event", 'Суботня Головна Подія'],
  ['vengeance day', 'День Помсти'], ['stand & deliver', 'Сало & Лівер'], ['stand and deliver', 'Сало і Лівер'], ['deadline', 'Ля Фініта'],
  ['battleground', 'Поле Битви'], ['great american bash', 'Великий Український Дебош'], ['heatwave', "Кип'яток"], ['no mercy', 'Без Жалю'],
  ['halloween havoc', 'Гарбузова Хавка'],
];
function showAliasHay(text) {
  const t = normQ(text), add = [];
  for (const [en, ua] of SHOW_ALIASES) { const u = normQ(ua); if (t.includes(en) || t.includes(u)) add.push(en, u); }
  return add.join(' ');
}
const normQ = t => String(t || '').toLowerCase().replace(/['’ʼ`]/g, '')
  .replace(/ґ/g, 'г').replace(/[іїыйи]/g, 'и').replace(/[єэё]/g, 'е').replace(/х/g, 'г').replace(/щ/g, 'ш').replace(/[ьъ]/g, '');
// латиниця → кирилиця (грубо, як читають у нас: Rob Van Dam → роб ван дам) — для тих, кого нема в словнику
function lat2cyr(t) {
  let s = String(t || '').toLowerCase();
  for (const [a, b] of [['shch', 'щ'], ['sch', 'ш'], ['sh', 'ш'], ['ch', 'ч'], ['zh', 'ж'], ['kh', 'х'], ['ts', 'ц'], ['ph', 'ф'], ['th', 'т'], ['ck', 'к'],
    ['ya', 'я'], ['yu', 'ю'], ['ye', 'є'], ['oo', 'у'], ['ee', 'і'], ['ea', 'і'], ['ou', 'ау'], ['j', 'дж'], ['ce', 'се'], ['ci', 'сі'], ['cy', 'сі']])
    s = s.split(a).join(b);
  const m = { a: 'а', b: 'б', c: 'к', d: 'д', e: 'е', f: 'ф', g: 'г', h: 'г', i: 'і', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', q: 'к', r: 'р', s: 'с', t: 'т', u: 'а', v: 'в', w: 'в', x: 'кс', y: 'і', z: 'з' };
  return s.replace(/[a-z]/g, c => m[c] || c);
}
let UA_BY_KEY = null;
function uaNamesOf(key) {
  if (!UA_BY_KEY) { UA_BY_KEY = {}; for (const [n, k] of Object.entries(UA_NAMES)) if (typeof k === 'string' && /[а-яіїєґ]/i.test(n)) (UA_BY_KEY[k] ||= []).push(n); }
  return UA_SEARCH[key] ? [...(UA_BY_KEY[key] || []), ...UA_SEARCH[key].split('|')] : UA_BY_KEY[key] || [];
}
// усе, за чим можна знайти людину: англ. ім'я, ключ, укр. імена зі словника, транслітерація
const P_HAY = new Map();
function personHay(low) {
  if (P_HAY.has(low)) return P_HAY.get(low);
  const p = PEOPLE[low], key = (p && p.raw) || WKEY[low] || low, name = nameLabel(key);
  const al = Object.keys(NAME_ALIASES).filter(a => NAME_ALIASES[a] === key).map(a => a.replace(/(\p{Ll})(\p{Lu})/gu, '$1 $2'));   // «Dean Ambrose» → Jon Moxley
  const h = normQ([name, key, lat2cyr(name), ...uaNamesOf(key), ...al, ...al.map(lat2cyr)].join(' '));
  P_HAY.set(low, h); return h;
}
const V_HAY = new Map();
function videoHay(v) {
  if (!V_HAY.has(v._id)) V_HAY.set(v._id, normQ(v._hay + ' ' + [...(v._tags || [])].map(personHay).join(' ') + ' ' + lat2cyr(v.title) + ' ' + showAliasHay((v.title || '') + ' ' + (v.subtitle || '')) + (epNo(v) ? ' ' + epNo(v) : '')));
  return V_HAY.get(v._id) + (v._hidTags && hidLevel(v) ? ' ' + [...v._hidTags].map(x => normQ(nameLabel(x)) + ' ' + personHay(x)).join(' ') : '');
}
// пошук «панк» → CM Punk; кілька слів — усі мають знайтися
const qNum = q => String(q || '').replace(/№\s*(?=\d)/g, '');   // «№ 1281», «RAW №1281» — як «1281»
const qMatch = (hay, q) => normQ(qNum(q)).split(/\s+/).filter(Boolean).every(w => hay.includes(w));

/* ---------- Зв'язок матчів з таблиці з рестлерами ---------- */
// англійські імена з профілів — щоб карди анонсів («Orange Cassidy vs. Hangman Page») вели на профілі; короткі (до 3 літер) — лише великими (MJF)
{ const WORDS = new Set(['Test', 'Smash', 'Sunny', 'Earthquake', 'Typhoon', 'Victoria']);   // імена-слова («New Year's Smash») не чіпаємо
  for (const k in WRESTLERS) { const n = WRESTLERS[k].name; if (n && !(n in UA_NAMES) && !WORDS.has(n) && (n.length >= 4 || /^[A-Z0-9]+$/.test(n))) UA_NAMES[n] = k; } }
/* Команди зі складом (TEAMS) у кардах анонсів і таблицях оцінок: «Pretty Deadly», «The Dudley Boyz» → учасники (без тих, хто вже пішов) */
for (const t in TEAMS) {
  if (t in STABLES) continue;
  const l = splitTag(t).replace(/^The /, ''), WORD = /^(Way|Boys|Demand|Inspiration|Righteous|Infantry|Vendetta|Swirl|Dyad|Too Much)$/, who = TEAMS[t].filter(m => !m[2] || !Array.isArray(m)).map(m => [].concat(m)[0]);
  for (const n of [...(WORD.test(l) ? [] : [l]), 'The ' + l, ...(t === 'CageNCope' ? ['Cage & Cope', 'Cage and Cope'] : [])]) if (!(n in UA_NAMES)) UA_NAMES[n] = who.map(k => WKEY[aliasLow(k)] || k);
}
const UA_RE = new RegExp('(?<![\\p{L}\'’])(' + Object.keys(UA_NAMES).sort((a, b) => b.length - a.length)
  .map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\p{L}\'’])', 'gu');
const uaKeys = n => { const out = new Set(); for (const m of n.matchAll(UA_RE)) [].concat(UA_NAMES[m[1]]).forEach(k => out.add(k)); return [...out]; };
function linkUA(n) {                       // назва матчу з посиланнями на рестлерів
  let out = '', last = 0;
  for (const m of n.matchAll(UA_RE)) {
    const k = UA_NAMES[m[1]];
    out += esc(n.slice(last, m.index));
    out += typeof k === 'string' ? `<a class="name" href="#w-${esc(k)}">${esc(m[1])}</a>` : esc(m[1]);
    last = m.index + m[1].length;
  }
  return out + esc(n.slice(last));
}
/* ---------- Пошук матчів і сегментів ----------
   «ная джекс проти тіфані», «nia tiffany», «сіна ортон 2009» → рядки матчів, де ці люди є разом (спершу — по різні боки «vs»);
   «рейнс інтерв'ю», «бійка на парковці» → найближчі за змістом сегменти: назву знати не треба, є відмінки, описки й синоніми (LQ_SYN).
   Видно в підказках і вгорі списку «Випусків» (lineBlocks). Де кард сховано від спойлерів — лише сам випуск, без тексту. */
const lqC = t => normQ(lat2cyr(normQ(t))).replace(/[^а-яa-z0-9]+/g, ' ').replace(/([а-яa-z])\1+/g, '$1').trim();   // спільний вигляд для «Tiffany», «Тіффані» й «тіфані»
const lqW = new Map(), lqCW = t => String(t).toLowerCase().replace(/['’ʼ`]/g, '').split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(w => { let c = lqW.get(w); if (c === undefined) lqW.set(w, c = lqC(w)); return c; }).filter(Boolean);   // те саме пословно, з пам'яттю: рядків тисячі, а різних слів мало
const LQ_SEP = new Set('проти против vs versus v x'.split(' ').map(lqC));
const LQ_STOP = new Set('і й та и and the a of на в у з із зі до від за про для що як коли де це його її він вона вони був була є чи або не мій хто хтось щось якийсь де момент сегмент сегменти сцена епізод випуск матч матчі матчу match матчи segment бій поєдинок'.split(' ').map(lqC));
/* Синоніми: початки слів, що означають те саме */
const LQ_SYN = ['бекстейдж лаштунк закуліс роздягальн backstage', "інтерв'ю interview", 'промо promo мова промов звернен звертаєт висловл', 'напад напал напав атак побит побив накину attack beatdown',
  'бійк бійц сутичк драк brawl fight потасовк', 'сварк сварят сперечаєт сперечают суперечк перепалк конфронтац протистоян confrontation', 'поверн поверт return comeback камбек', 'контракт contract', 'підпис sign',
  'виклик викликає викликають challenge', 'втруч interfere', 'святкув святку celebration', 'допомог допомаг рятує рятують', "поява з'явля з'явив прибува appear", 'відео ролик video', 'ринг ринзі ring',
  'парков стоянк parking', 'кабінет офіс office', 'медпункт лікар medical', "вшанув пам'ят tribute", 'зрад зраджу heelturn гільторн хілтерн', 'оголош анонс заяв announce', 'весіл wedding', 'дебют debut', 'авто машин',
  'приєдн join', 'драфт draft', 'обійм', 'поцілу', 'вогонь вогн підпал fire', 'жалоб помер похорон', 'титул чемпіонств пояс title'].map(g => g.split(' ').map(lqC));
const lqStem = w => w.length >= 8 ? w.slice(0, -3) : w.length >= 6 ? w.slice(0, -2) : w.length === 5 ? w.slice(0, -1) : w;
function lqNear(a, b) {                    // одна описка: зайва, пропущена, інша або переставлена літера
  if (Math.abs(a.length - b.length) > 1 || a === b) return a === b;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const x = a.slice(i), y = b.slice(i);
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2);
}
/* Команди, яких нема в UA_NAMES як одне ім'я: хештег малими → як їх пишуть */
const LQ_TEAMS = { theusos: 'усос брати усо', thenewday: 'нью дей новий день', thebloodline: 'бладлайн родовід', theyoungbucks: 'янг бакс', thestreetprofits: 'стріт профітс', thedeathriders: 'дес райдерс',
  thejudgmentday: 'джаджмент дей судний день', alphaacademy: 'альфа академі академія', thewarraiders: 'вор райдерс', thehurtsyndicate: 'герт синдикат', thewyattsicks: 'ваятт сікс', thebrawlingbrutes: 'броулінг брутс' };
let LQ = null, lqMemo = ['', null];
function lqBuild() {
  const who = new Map(), byWord = new Map(), lines = [], df = new Map();
  for (const low in PEOPLE) { if (!PEOPLE[low].apps.length) continue;
    const ws = new Set(lqCW(personHay(low) + ' ' + (LQ_TEAMS[low] || '')).filter(w => w.length > 1 && !LQ_STOP.has(w))); who.set(low, ws);
    ws.forEach(w => { if (!byWord.has(w)) byWord.set(w, new Set()); byWord.get(w).add(low); }); }
  for (const v of VIDEOS) {
    const ctx = ` ${lqCW([v.title, v.category, v.subtitle, showAliasHay((v.title || '') + ' ' + (v.subtitle || '')), LQ_CATW[v.category] || '', yearOf(v), epNo(v) || ''].join(' ')).join(' ')} `;
    (v.segments || []).forEach(s => {
      const match = IS_MATCH.test(s) && !NOT_MATCH.test(s), tm = s.match(TIME_RE), text = tm ? s.slice(tm[0].length) : s, tags = new Set();
      for (const m of text.matchAll(TAG_RE)) if (!/^\d+$/.test(m[1])) { const l = aliasLow(tagFor(m[1], v)); tags.add(l); teamOn(l, v.date).forEach(t => tags.add(aliasLow(t[0]))); }
      const words = lqCW(text.replace(TAG_RE, ' ')), sides = match && /\bvs\b|проти/i.test(s) ? cardSides(s, v) : [];   // words — без хештегів: люди окремо, у tags
      if (!match) new Set(words).forEach(w => df.set(w, (df.get(w) || 0) + 1));
      lines.push({ v, match, text, time: tm ? tm[1] : '', tags, words, str: ` ${words.join(' ')} `, sides, ctx });
    });
  }
  // назви шоу й типів матчів — цілою фразою: [варіанти]
  const ph = [...SHOW_ALIASES, ...typesAll().map(t => [t.name])].map(a => a.map(x => lqCW(x).join(' ')).filter(x => x.length > 3)).filter(a => a.length);
  return LQ = { who, byWord, lines, df, ph, n: lines.filter(l => !l.match).length, tok: new Map() };
}
const LQ_CATW = { Raw: 'рав ро роу', SmackDown: 'смекдаун смакдаун', NXT: 'нхт некст', AEW: 'аев', PLE: 'пле ппв ppv' };
/* Слово запиту → люди: точний збіг; початок імені; відмінок («рейнса»); описка. Береться лише найкращий рівень */
function lqWho(t) {
  if (LQ.tok.has(t)) return LQ.tok.get(t);
  const lv = [new Set(), new Set(), new Set()];
  const ex = LQ.byWord.get(t);
  let r = { q: 0, s: new Set() };
  if (ex) r = { q: 3, s: ex };
  else if (t.length > 1) {
    for (const [w, set] of LQ.byWord) {
      const i = t.length >= 3 && w.startsWith(t) ? 0 : t.length < 4 || w.length < 3 ? -1
        : t.startsWith(w) && t.length - w.length <= 3 || t.length === w.length && t.slice(0, -1) === w.slice(0, -1) && /[аеиоу]$/.test(t) && /[аеиоу]$/.test(w) || w.length > 4 && Math.abs(t.length - w.length) <= 2 && t.startsWith(w.slice(0, -1)) ? 1
        : t.length >= 5 && lqNear(t, w) ? 2 : -1;
      if (i >= 0) set.forEach(x => lv[i].add(x));
    }
    if (t.length >= 4 && lv[1].size) r = { q: 2, s: new Set([...lv[0], ...lv[1]]) };
    else { const i = lv.findIndex(x => x.size); if (i >= 0) r = { q: i ? 1 : 2, s: lv[i] }; }
  }
  LQ.tok.set(t, r); return r;
}
/* Розбиває слова на людей: сусідні слова одного імені — одна людина. Найменше людей = найкраще прочитання («john cena» — один, а не John Morrison + Cena).
   Повертає всі прочитання з найменшою кількістю: [[множина, множина, …], …] */
function lqSplit(ts) {
  const at = [[[]]];
  for (let j = 1; j <= ts.length; j++) { let best = [];
    for (let i = Math.max(0, j - 4); i < j; i++) { if (!at[i].length || new Set(ts.slice(i, j)).size < j - i) continue;
      let s = null; for (let k = i; k < j; k++) { const x = lqWho(ts[k]).s; s = s ? new Set([...s].filter(y => x.has(y))) : x; if (!s.size) break; }
      if (!s.size) continue;
      const add = at[i].map(p => [...p, s]);
      if (!best.length || add[0].length < best[0].length) best = add; else if (add[0].length === best[0].length) best = [...best, ...add]; }
    at.push(best.slice(0, 24)); }
  return at[ts.length];
}
function lqPick(ws, set) {                 // різні люди для кожної частини запиту; повертає їх або null
  const go = (i, used) => { if (i === ws.length) return used; for (const x of set) if (ws[i].has(x) && !used.includes(x)) { const r = go(i + 1, [...used, x]); if (r) return r; } return null; };
  return go(0, []);
}
/* Слово запиту в тексті сегмента: 1 — те саме чи інша форма, .8 — синонім, .6 — описка, 0 — нема */
function lqWord(t) {
  const st = lqStem(t), syn = LQ_SYN.filter(g => g.some(p => t.startsWith(p) || t.length >= 4 && p.startsWith(t))).flat();
  return ws => { let r = 0;
    for (const w of ws) { if (w === t || st.length >= 3 && w.startsWith(st) && Math.abs(w.length - t.length) <= 4) return 1;
      if (r < .8 && syn.some(p => w.startsWith(p))) r = .8; else if (!r && t.length >= 6 && lqNear(t, w)) r = .6; }
    return r; };
}
function lineFind(q) {
  const none = { m: [], s: [], pair: null, eps: new Set(), n: 0 }, key = q.trim().toLowerCase();
  if (key.length < 3) return none; if (lqMemo[0] === key) return lqMemo[1];
  LQ || lqBuild();
  // фрази: «hell in a cell», «королівська битва» — умова для рядка чи назви шоу, а не імена
  let str = ` ${lqCW(key).join(' ')} `; const ph = [];
  for (const a of LQ.ph) for (const x of a) if (str.includes(` ${x} `)) { ph.push(a); str = str.replace(` ${x} `, ' '); break; }
  const raw = str.split(' ').filter(Boolean), vs = raw.some((w, i) => i && i < raw.length - 1 && LQ_SEP.has(w)), all = raw.filter(w => !LQ_STOP.has(w) && !LQ_SEP.has(w));
  const done = r => { r.n = r.m.length + r.s.length; r.eps = new Set(r.m.map(x => x.v)); lqMemo = [key, r]; return r; };
  if (!all.length || all.length > 12 || all.length < 3 && champQuery(key)) return done(none);
  const year = all.filter(w => /^(19|20)\d\d$/.test(w)), ts = all.filter(w => !year.includes(w)), okY = l => year.every(y => l.v.date && l.v.date.startsWith(y)) && ph.every(a => a.some(x => l.ctx.includes(` ${x} `) || l.str.includes(` ${x} `)));
  const isSyn = w => LQ_SYN.some(g => g.some(x => w.startsWith(x) || w.length >= 4 && x.startsWith(w)));
  const out = { m: [], s: [], pair: null, eps: new Set(), n: 0 };
  // люди: увесь запит або без слів, що є в назві шоу («сіна ортон summerslam»)
  const inCtx = w => LQ.lines.some(l => l.ctx.includes(' ' + w + ' ')), cw = ts.filter(w => lqWho(w).q < 3 && !isSyn(w) && inCtx(w)), ps = ts.filter(w => !cw.includes(w));
  let sp = [];
  if (vs) { const g = [[]]; raw.forEach(w => LQ_SEP.has(w) ? g.push([]) : ps.includes(w) && g[g.length - 1].push(w));
    sp = g.filter(x => x.length).map(lqSplit).reduce((a, b) => a.flatMap(x => b.map(y => [...x, ...y])), [[]]).slice(0, 60); }
  else sp = ps.length > (ph.length ? 0 : 1) && !ps.some(w => isSyn(w) && lqWho(w).q < 3) ? lqSplit(ps) : [];
  const okC = l => cw.every(w => l.ctx.includes(' ' + w + ' '));
  const side = (l, x) => l.sides.findIndex(s => s.includes(x) || teamOn(x, l.v.date).some(t => !t[1] && s.includes(t[0].toLowerCase())));
  if (sp.length && sp[0].length > (ph.length ? 0 : 1)) {
    const cnt = new Map();
    for (const l of LQ.lines) { if (!okY(l) || !okC(l)) continue;
      let hit = null, opp = false;
      for (const p of sp) { const h = lqPick(p, l.tags); if (!h) continue; hit ||= h;
        if (l.match && l.sides.length > 1 && l.sides.flat().length < 17) { const sd = h.map(x => side(l, x)); if (sd.every(i => i >= 0) && (h.length < 2 || new Set(sd).size > 1)) { hit = h; opp = true; break; } } }
      if (!hit) continue;
      // порядок: сам на сам, далі командні й на трьох, Royal Rumble та «в одній команді» — в кінці
      if (l.match) { if (opp || !vs) out.m.push({ ...l, opp, id: hit.join('~'), sc: opp ? l.sides.length === 2 && l.sides.every(x => x.length === 1) ? 2 : 1 : 0 }); } else out.s.push({ ...l, sc: 1 });
      const id = hit.join('~'); cnt.set(id, (cnt.get(id) || 0) + (opp ? 3 : 1));
    }
    const top = [...cnt].sort((a, b) => b[1] - a[1])[0];
    if (top) for (const l of out.m) if (l.id === top[0]) l.sc += .5;       // «джей джиммі» — спершу Usos, а не інший Jey
    const pk = top ? top[0].split('~') : (vs && sp[0].every(s => s.size < 40) ? sp[0].map(s => [...s].sort((a, b) => PEOPLE[b].apps.length - PEOPLE[a].apps.length)[0]) : []);
    if (pk.length > 1 && new Set(pk).size === pk.length && pk.every(x => WKEY[x])) out.pair = pk.map(x => WKEY[x]);
    if (top || out.pair) { const o = (a, b) => b.sc - a.sc || byDate(b.v, a.v); out.m.sort(o); out.s.sort(o); return done(out); }
  }
  // сегменти: імена — обов'язково, слова — що більше й рідкісніших, то вище
  const pw = [], ww = [];
  ts.forEach(w => { const p = lqWho(w), n = LQ.df.get(w) || 0;
    if (p.q && !isSyn(w) && n <= [0, 0, 2, 25][p.q]) pw.push(w); else ww.push(w); });
  const cx = ww.filter(w => !isSyn(w) && inCtx(w)), wo = ww.filter(w => !cx.includes(w));   // слова з назв шоу
  if (!wo.length) return done(out);
  const ppl = pw.length ? lqSplit(pw) : [[]]; if (!ppl.length) return done(out);
  const U = wo.map(w => ({ f: lqWord(w), n: 0 })), rows = [];
  for (const l of LQ.lines) { if (l.match || !okY(l)) continue;
    const h = U.map(u => u.f(l.words)); h.forEach((x, i) => { if (x) U[i].n++; });
    if (!cx.every(w => l.ctx.includes(` ${w} `) || l.words.includes(w)) || !h.some(Boolean)) continue;
    if (pw.length && !ppl.some(p => lqPick(p, l.tags)) && !pw.every(w => l.words.includes(w))) continue;
    rows.push([l, h]);
  }
  const idf = U.map(u => u.n ? Math.log(1 + LQ.n / u.n) : 0), sum = idf.reduce((a, b) => a + b, 0) || 1;
  const miss = U.some(u => !u.n) ? .75 : 1;                       // якогось слова в сегментах нема зовсім
  for (const [l, h] of rows) { const sc = h.reduce((a, x, i) => a + x * idf[i], 0) / sum * miss; if (sc >= .3) out.s.push({ ...l, sc: sc - Math.min(l.words.length, 40) / 400 }); }
  if (!out.s.length && ppl[0].length > 1) return done(lineFind(pw.join(' ')));      // таких слів при цих людях нема — хоча б де вони разом
  const top = Math.max(0, ...out.s.map(x => x.sc)); out.s = out.s.filter(x => x.sc >= top * .62);
  const st = x => Math.round(x.sc * 8); out.s.sort((a, b) => st(b) - st(a) || byDate(b.v, a.v));
  return done(out);
}
const pSeg = n => plural(n, 'сегмент', 'сегменти', 'сегментів');
/* Рядок для підказки: матч — без номера, типу й менеджерів; сегмент — повністю */
function lineText(l) {
  if (cardHidden(l.v)) return 'Є у цьому випуску';
  if (!l.match) return plainText(l.text, l.v);
  let s = l.text; for (let p; p !== s;) { p = s; s = s.replace(/\s*\((?!c\))[^()]*\)/gi, ''); }
  return segShort(s);
}
/* Блоки «Матчі» й «Сегменти» над випусками, коли є пошук */
const LQ_SHOWN = 6; let lqOpen = '';
function lineBlocks(q) {
  if (!q) return ''; const R = lineFind(q), n1 = k => lqOpen === k + q ? 60 : LQ_SHOWN;
  const block = (k, title, L) => { L = L.filter(l => baseFilter(l.v)); if (!L.length) return ''; const n = n1(k);
    return `<section class="sec lq" data-lq="${k}"><div class="sec-h"><h2>${title} <small>${L.length}</small></h2>${k === 'm' && R.pair && R.pair.length < 5 ? `<a class="sec-more" href="#vs-${R.pair.map(esc).join('~')}">Уся історія →</a>` : ''}</div>
      <ul class="apps">${L.slice(0, n).map(l => appRow({ v: l.v, time: cardHidden(l.v) ? '' : l.time, match: l.match }, fmtDate(l.v.date), cardHidden(l.v) ? 'Є у цьому випуску' : l.match ? titled(l.text, l.v) : withNames(l.text, l.v)).replace(' spoil"', '"')).join('')}</ul>
      ${L.length > n ? `<button type="button" class="tool k-more" data-lqall="${k}">Показати ще (${Math.min(L.length, 60) - n})</button>` : ''}</section>`; };
  return block('m', 'Матчі', R.m) + block('s', R.pair || R.s.length < 2 ? 'Сегменти' : 'Схожі сегменти', R.s);
}
const qEp = (v, q) => qMatch(videoHay(v), q) || lineFind(q).eps.has(v);   // випуск підходить: слова є в ньому або там цей матч
const HAY = new Map();                     // для пошуку і українською, і англійською
const matchHay = n => { if (!HAY.has(n)) HAY.set(n, (n + ' ' + uaKeys(n).map(k => (WRESTLERS[k] || {}).name || k).join(' ')).toLowerCase().replace(/ґ/g, 'г')); return HAY.get(n); };
let W_MATCHES = null;                      // ключ рестлера → [{n, r, d}]
function wrestlerMatches(key) {
  if (!W_MATCHES) {
    W_MATCHES = {};
    for (const d in MATCH_LIST) for (const [n, r] of MATCH_LIST[d]) for (const k of uaKeys(n)) (W_MATCHES[k] ||= []).push({ n, r, d });
    for (const k in W_MATCHES) W_MATCHES[k].sort((a, b) => b.r - a.r || b.d.localeCompare(a.d));
  }
  return W_MATCHES[key] || [];
}
function awardsHTML(key) {
  const got = [];
  for (const a of AWARDS) for (const [c, l, ic] of AW_CATS) if (AW_PEOPLE.includes(c) && a[c] && uaKeys(a[c]).includes(key)) got.push({ a, l, ic });
  for (const y of Object.keys(LOOKS_AWARDS).sort()) for (const it of looksItems(y)) {
    if (!/\bp\b/.test(it.f)) continue;
    const gs = it.groups.filter(g => uaKeys(g.text).includes(key)); if (!gs.length) continue;
    const who = [...new Set(gs.flatMap(g => g.who))];
    const lbl = it.picks.length < 2 ? '' : it.unanimous ? 'безперечно' : who.map(w => w === 'Глядачі' ? 'глядачі' : w === 'Команда WWE Looks' ? 'команда' : w).join(', ');
    got.unshift({ a: { y: +y, m: 0 }, l: 'Looks Awards: ' + it.l + (lbl ? ` (${lbl})` : ''), ic: it.ic });
  }
  if (!got.length) return '';
  // однакові нагороди — одним рядком: «Реслер місяця ×3 — вересень, березень 2026 · лютий 2025»
  const by = new Map(); for (const g of got) { const k = g.ic + g.l; by.has(k) ? by.get(k).d.push(g.a) : by.set(k, { ...g, d: [g.a] }); }
  const when = d => [...new Set(d.map(a => a.y))].sort((a, b) => b - a).map(y => { const m = d.filter(a => a.y === y && a.m).sort((a, b) => b.m - a.m).map(a => MONTHS_UA[a.m - 1].toLowerCase()); return (m.length ? m.join(', ') + ' ' : '') + y; }).join(' · ');
  return `<div class="wp-aw"><div class="d-h">🎖 Нагороди каналу · ${got.length}</div>
    <div class="caws">${[...by.values()].map(g => `<a class="caw" href="#ratings" data-goaw><i>${g.ic}</i><div><b>${esc(g.l)}${g.d.length > 1 ? ` <em>×${g.d.length}</em>` : ''}</b><small>${when(g.d)}</small></div></a>`).join('')}</div></div>`;
}
function bestMatchesHTML(key) {
  const list = wrestlerMatches(key); if (!list.length) return '';
  const avg = list.reduce((s, x) => s + x.r, 0) / list.length;
  const row = (x, pos, cls) => { const ep = episodeFor(x.d, x.n), T = epTitle(ep, uaKeys(x.n));
    return `<li class="k-ep ${cls}${T ? ' ttl' : ''}"><span class="k-pos">${pos}</span>${epPic(ep)}
      <div><div class="k-nm">${T}${linkUA(x.n)}</div><div class="k-sub">${fmtDate(x.d)}${ep ? ` · <a href="#v-${esc(ep._id)}">${esc(ep.title)}</a>` : ''}</div></div>
      <span class="rt rt-chip ${tierOf(x.r * 2)[1]}">★ ${fmtR(x.r)}</span></li>`; };
  // найгірші — тільки ті, що не потрапили в найкращі
  const worst = list.slice(Math.max(5, list.length - 5)).reverse();
  return `<div class="d-h">🔥 За оцінками глядачів</div>
    <div class="d-hint">Матчі, які оцінив канал · оцінено ${list.length} ${plural(list.length, 'матч', 'матчі', 'матчів')} · в середньому ${fmtR(avg)}/5</div>
    <ul class="k-list k-mini">${list.slice(0, 5).map((x, i) => row(x, medalOf(i + 1), i < 3 ? 'top' + (i + 1) : '')).join('')}</ul>
    ${worst.length ? `<div class="d-h">💩 Найгірші матчі</div>
    <ul class="k-list k-mini">${worst.map((x, i) => row(x, list.length - i, '')).join('')}</ul>` : ''}`;
}

/* ---------- Вкладка «Рейтинги» ---------- */
// 10 головних титулів кожної компанії (назви як у TITLE_FAMILIES)
const MAIN_TITLES = {
  WWE: ['WWE Championship', 'World Heavyweight Championship', 'Universal Championship', "WWE Women's Championship", "Women's World Championship",
        'Intercontinental Championship', 'United States Championship', 'World Tag Team Championship', 'WWE Tag Team Championship',
        "Women's Tag Team Championship", "Women's Intercontinental Championship", "United States Women's Championship",
        'World Heavyweight Championship 2002–2013', "Women's Championship 1956–2010", 'Divas Championship', 'World Tag Team Championship 1971–2010'],
  AEW: ['AEW World Championship', "AEW Women's Championship", 'AEW International Championship', 'AEW TNT Championship',
        'AEW TBS Championship', 'AEW Tag Team Championship', 'AEW Trios Championship', "AEW Women's Tag Team Championship",
        'AEW National Championship', 'AEW Continental Championship'],
  NXT: ['NXT Championship', "NXT Women's Championship", 'NXT North American Championship', "NXT Women's North American Championship",
        'NXT Tag Team Championship', "NXT Women's Tag Team Championship", 'NXT Heritage Cup', 'NXT Cruiserweight Championship',
        'NXT United Kingdom Championship', 'NXT UK Tag Team Championship'],
  TNA: ['TNA World Championship', 'TNA Knockouts World Championship', 'TNA X-Division Championship', 'TNA World Tag Team Championship',
        'TNA Knockouts World Tag Team Championship', 'TNA King of the Mountain Championship', 'TNA International Championship',
        'TNA Digital Media Championship', 'TNA Grand Championship'],
  ROH: ['ROH World Championship', "ROH Women's World Championship", 'ROH World Tag Team Championship', 'ROH World Television Championship',
        'ROH Pure Championship', 'ROH World Six Man Tag Team Championship', "ROH Women's World Television Championship"],
  AAA: ['AAA Mega Championship', 'AAA Latin American Championship', 'AAA World Tag Team Championship', 'AAA World Trios Championship',
        'AAA World Mixed Tag Team Championship', 'AAA World Cruiserweight Championship', 'AAA Fusion Championship'],
  UFC: ['UFC Heavyweight Championship', "UFC Women's Bantamweight Championship", 'UFC Superfight Championship'],
};
const K_SECTIONS = [['champs', '🏆 Чемпіони'], ['matches', '⚔ Матчі'], ['shows', '📺 Шоу'], ['stats', '📊 Перемоги'], ['titles', '🏆 Титули'], ['young', '👶 Наймолодші чемпіони'], ['long', '⏱ Найдовші матчі'], ['types', '⚔ Типи матчів'], ['ages', '🎂 Вік'], ['awards', '🎖 Нагороди']];
let kChOrg = 'WWE', kSec = 'matches', kYear = 'Усі роки', kComp = 'WWE', kShow = 'PLE', kLimit = 30, kq = '', kAw = 'Лідери', kAgeOld = true, kAgeCat = 'Усі', kAgeHl = '', kYOrg = 'WWE', kYT = 'wwe', kYHl = '';
const MONTHS_UA = ['Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень', 'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'];
// матч → випуск у каталозі (якщо є)
const episodeFor = (date, match) => matchOwners(date, match)[0] || null;
const medalOf = p => p === 1 ? '🥇' : p === 2 ? '🥈' : p === 3 ? '🥉' : p;
function rankRows(items, val, row) {        // однакові оцінки — однакове місце
  let pos = 0, prev = null;
  return items.map((x, i) => { const v = val(x); if (v !== prev) { pos = i + 1; prev = v; } return row(x, pos); }).join('');
}
function titleHolders(t) {
  return Object.keys(WRESTLERS).map(k => ({ k, w: WRESTLERS[k], n: (WRESTLERS[k].titles || {})[t] || 0 }))
    .filter(x => x.n > 0).sort((a, b) => b.n - a.n || a.w.name.localeCompare(b.w.name));
}
function looksWin(it) {
  if (it.picks.length < 2) return linkUA(it.v);
  if (it.unanimous) return `${linkUA(it.v)} <span class="lk-badge">✅ безперечно</span>`;
  const icon = w => w.includes('Глядачі') ? '👥' : '🎙';
  return it.groups.map(g => `<div class="lk-two"><span>${icon(g.who)} ${g.who.join(', ')}:</span> ${linkUA(g.text)}</div>`).join('');
}
function looksCard(y) {
  const items = looksItems(y), groups = [...new Set(items.map(x => x.g))];
  return `<div class="aw-card looks"><div class="aw-m">🏆 Looks Awards ${y}</div>
    ${groups.map(g => `${groups.length > 1 ? `<div class="lk-g">${esc(g)}</div>` : ''}<div class="looks-grid">${items.filter(x => x.g === g).map(it =>
      `<div class="aw-row"><span class="aw-ic">${it.ic}</span><div><small>${esc(it.l)}</small><div>${looksWin(it)}</div></div></div>`).join('')}</div>`).join('')}
    ${items.some(x => x.picks.length > 1) ? '<div class="d-hint" style="margin-top:8px">✅ безперечно — усі, хто голосував, обрали те саме.</div>' : ''}</div>`;
}
function looksBoard() {
  const ys = Object.keys(LOOKS_AWARDS).sort().reverse(); if (!ys.length) return '';
  const rows = ys.map(y => `<li><span class="k-pos">${y}</span><div>${looksItems(y).filter(it => /\btop\b/.test(it.f)).map(it =>
      `<div class="k-sub" style="margin:3px 0">${it.ic} ${esc(it.l)}: <b style="color:var(--text)">${linkUA(it.v)}${it.unanimous ? ' ✅' : ''}</b></div>`).join('')}</div><span></span></li>`).join('');
  return `<div class="d-h" style="margin-top:22px">🏆 Looks Awards — переможці року</div><ul class="k-list">${rows}</ul>
    <div class="d-hint">Усі номінації — у «По роках».</div>`;
}
// живі рестлери з датою народження, від найстаршого
function ageList(cat = 'Усі') {
  const out = [];
  for (const k in WRESTLERS) {
    const w = WRESTLERS[k], p = PEOPLE[k.toLowerCase()];
    if (!w.born || w.died || /Помер/.test(w.brand || '') || !p || GROUP_SET.has(p.low) || STAFF_SET.has(p.low)) continue;
    if (cat !== 'Усі' && !personCats(p).includes(cat)) continue;
    out.push({ k, w, p, age: yearsSince(w.born) });
  }
  return out.sort((a, b) => a.w.born.localeCompare(b.w.born));
}
/* ---------- Наймолодші чемпіони (дані — js/young-data.js, збирає bandershtat-notes/tools/young/build.js) ----------
   Вік — на день першої перемоги. У профілі: місце в топ-15 (рекордсмен — золотом) і «може стати» для чинних рестлерів, які ще не тримали титул. */
const YT = typeof YOUNG === 'object' ? YOUNG : {};
const isoDay = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function ydBetween(a, b) {               // [років, днів] від a до b (дати 'YYYY-MM-DD')
  const [ay, am, ad] = a.split('-').map(Number), [by, bm, bd] = b.split('-').map(Number);
  let y = by - ay; if (bm < am || (bm === am && bd < ad)) y--;
  return [y, Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay + y, am - 1, ad)) / 864e5)];
}
function addYD(d, y, n) { const [a, m, dd] = d.split('-').map(Number); const t = new Date(Date.UTC(a + y, m - 1, dd) + n * 864e5); return t.toISOString().slice(0, 10); }
const ydTxt = (y, d) => [y ? `${y} ${pYears(y)}` : '', d || !y ? `${d} ${plural(d, 'день', 'дні', 'днів')}` : ''].filter(Boolean).join(' ');
const ydShort = (y, d) => `${y} р. ${d} дн.`;
// куди людина «належить»: WWE (Raw / SmackDown / NXT) чи AEW; інакше — підказок немає
function youngOrg(k) {
  const p = PEOPLE[k.toLowerCase()], w = WRESTLERS[k]; if (!w || w.died || /Помер/.test(w.brand || '') || (w.brand || '').includes(ST_DONE)) return '';
  const c = p ? personCats(p) : [w.brand];
  return c.some(x => ['Raw', 'SmackDown', 'NXT'].includes(x)) ? 'WWE' : c.includes('AEW') ? 'AEW' : '';
}
// «може стати»: ще не тримав титул, вік дозволяє обігнати рекорд / топ-5 / топ-10
function youngChances(k) {
  const w = WRESTLERS[k], org = youngOrg(k); if (!org || !w.born || GENDER_UNSURE.has(k) || MANAGERS.has(k)) return [];
  const fem = FEMALE.has(k), now = isoDay(today), out = [];
  for (const id in YT) {
    const t = YT[id]; if (t.org !== org || t.fem !== fem || t.held.includes(k) || t.top.some(r => r[1] === k)) continue;
    for (const [n, lbl] of [[1, 'новий рекорд'], [5, 'топ-5'], [10, 'топ-10']]) {
      const r = t.top[n - 1]; if (!r) continue;
      const until = addYD(w.born, r[4], r[5]);                  // до цього дня треба виграти, щоб бути молодшим
      if (until > now) { const [y, d] = ydBetween(now, until); out.push({ id, n, lbl, y, d }); break; }
    }
  }
  return out.sort((a, b) => a.n - b.n || a.y - b.y || a.d - b.d).slice(0, 4);   // найближчі шанси, не більше 4
}
function youngProfileHTML(k) {
  if (!k || !WRESTLERS[k]) return '';
  const fem = FEMALE.has(k), rows = [];
  for (const id in YT) { const i = YT[id].top.findIndex(r => r[1] === k); if (i >= 0) rows.push({ id, i, r: YT[id].top[i] }); }
  rows.sort((a, b) => a.i - b.i);
  const ch = youngChances(k);
  if (!rows.length && !ch.length) return '';
  let h = '';
  if (rows.length) h += `<div class="d-h">Наймолодші чемпіони</div><div class="yg">${rows.map(({ id, i, r }) => `<a class="yg-i${i === 0 ? ' gold' : ''}" href="#ratings" data-goyoung="${id}~${esc(k)}" title="Рейтинг наймолодших">
      <span class="yg-m">${i === 0 ? '👑' : medalOf(i + 1)}</span><div><b>${i === 0 ? `${fem ? 'Наймолодша' : 'Наймолодший'} в історії` : `№${i + 1} серед наймолодших`}</b><small>${esc(YT[id].label)}</small>
      <span>${ydTxt(r[4], r[5])} · ${fmtDate(r[3])}${i === 0 ? ' · рекорд досі тримається' : ''}</span></div><i>›</i></a>`).join('')}</div>`;
  if (ch.length) h += `<div class="d-h">Може стати одним із наймолодших</div><div class="yg">${ch.map(c => `<a class="yg-i chance" href="#ratings" data-goyoung="${c.id}~" title="Рейтинг наймолодших">
      <span class="yg-m">⏳</span><div><b>${c.n === 1 ? (fem ? 'Може стати наймолодшою' : 'Може стати наймолодшим') : `Може потрапити в ${c.lbl}`}</b><small>${esc(YT[c.id].label)}</small>
      <span>Є ще ${ydTxt(c.y, c.d)}</span></div><i>›</i></a>`).join('')}</div>`;
  return h;
}
/* ---------- Найдовші матчі (дані — js/long-data.js, збирає bandershtat-notes/tools/longest/build.js) ---------- */
const LG = typeof LONGEST === 'undefined' ? [] : LONGEST;
let kLOrg = 'Усі', LG_EP = null;
const lgTime = s => (s >= 3600 ? Math.floor(s / 3600) + ':' + String(Math.floor(s % 3600 / 60)).padStart(2, '0') : Math.floor(s / 60)) + ':' + String(s % 60).padStart(2, '0');
const lgSides = r => r[6].map(S => S.map(p => Array.isArray(p) ? p : p[0] === '#' ? [WRESTLERS[p.slice(1)]?.name || splitTag(p.slice(1)), p.slice(1)] : [p, '']));
/* випуск каталогу, де є цей матч: той самий день (або наступний) і більшість учасників у карді */
function lgEpisode(r) {
  if (!LG_EP) LG_EP = new Map(LG.map(r => {
    const D = dayN(r[1]), ids = new Set(lgSides(r).flat().map(p => p[1]).filter(Boolean));
    return [r, VIDEOS.find(v => v.date && [0, 1].includes(dayN(v.date) - D) && !RECAPS.has(v.title) && (v.segments || []).some(s => {
      if (!IS_MATCH.test(s) || NOT_MATCH.test(s)) return false;
      const got = new Set(typeSides(s, v).flat().map(typeWho)); let n = 0; for (const x of got) if (ids.has(x)) n++;
      return got.size > 1 && n >= 2 && n >= got.size * .6 && got.size >= Math.min(ids.size, 8) * .5; })) || null]; }));
  return LG_EP.get(r);
}
/* випуску в каталозі нема — замість обкладинки фото двох учасників (з різних сторін, за абеткою, щоб не видавати переможця) */
function lgPic(r, S) {
  const pic = ([, k]) => k && PEOPLE[aliasLow(k.toLowerCase())], two = S.map(s => s.find(pic) || s[0]).sort((a, b) => !pic(a) - !pic(b)).slice(0, 2).sort((a, b) => a[0].localeCompare(b[0]));   // без профілю — ініціали
  return `<span class="ap-p lg-av" aria-hidden="true">${two.map(([n, k]) => `<i>${pic([n, k]) ? avatarHTML(pic([n, k]), n, photoAt(k, r[1])) : `<div class="initials" style="background:linear-gradient(160deg,#24614a,#0b1d17)">${esc(initials(n))}</div>`}</i>`).join('')}</span>`;
}
function longestHTML(q) {
  const hay = r => normQ(lgSides(r).flat().map(([n, k]) => n + ' ' + (k ? personHay(aliasLow(k.toLowerCase())) : lat2cyr(n))).join(' ') + ' ' + r[2] + ' ' + r[3] + ' ' + r[4] + ' ' + r[5] + ' ' + r[1].slice(0, 4));
  const list = LG.filter(r => (kLOrg === 'Усі' || r[2] === kLOrg) && (!q || qMatch(hay(r), q)));
  return `<section class="sec k-long"><div class="sec-h"><h2>Найдовші матчі <small>топ-${LG.length}</small></h2></div>
      <div class="k-note">Телешоу й PLE: WWE, NXT, WCW, ECW, AEW і TNA. Без Royal Rumble, батл-роялів, Iron Man і матчів не для телебачення. Час у різних джерелах може різнитися на кілька секунд.</div>
      <ul class="k-list">${list.map(r => { const p = LG.findIndex(x => x[0] === r[0]) + 1, ep = lgEpisode(r), S = lgSides(r), ty = r[4][0] === '#' && MATCH_TYPES.find(t => t.id === r[4].slice(1));
        return `<li class="k-ep ${p <= 3 ? 'top' + p : ''}${r[5] ? ' ttl' : ''}"><span class="k-pos">${medalOf(p)}</span>${ep ? epPic(ep) : lgPic(r, S)}
          <div><div class="k-nm">${r[5] ? titleMark(r[5], r[1]) : ''}${typeNames(S)}</div><div class="k-sub">${ep ? `<a href="#v-${esc(ep._id)}">${esc(r[3])}</a>` : esc(r[3])} · ${fmtDate(r[1])}${ty ? ` · <a href="#m-${ty.id}">${esc(ty.name)}</a>` : r[4] ? ' · ' + esc(r[4]) : ''}</div></div>
          <span class="k-cnt">${lgTime(r[0])}</span></li>`; }).join('') || '<li class="k-empty">Нічого не знайдено</li>'}</ul></section>`;
}
function renderRatings() {
  gcHit('/ratings/' + kSec, 'Рейтинги: ' + ((K_SECTIONS.find(x => x[0] === kSec) || [])[1] || kSec).replace(/^[^А-яA-z]+/, ''));
  const q = kq.trim().toLowerCase();
  chipsRow($('kFilters'), K_SECTIONS.map(([k, l]) => `<button class="chip ${k === kSec ? 'active' : ''}" data-ks="${k}">${l}</button>`));
  if (!$('kFilters').matches('.has-more')) $('kFilters').children[4].insertAdjacentHTML('afterend', '<i class="k-br"></i>');   // ПК: розділи — рівно у два ряди
  let sub = [], yrs = null, html = '';
  $('kSortZ').hidden = kSec !== 'ages';
  if (kSec === 'champs') {
    sub = Object.keys(CHAMP_ORGS).map(o => `<button class="chip ${o === kChOrg ? 'active' : ''}" data-kch="${o}">${o}</button>`);
    html = champsHTML(kChOrg, q);
  } else if (kSec === 'stats') {
    ({ yrs, html } = statsRating(q));
  } else if (kSec === 'matches') {
    yrs = [['Усі роки', 'Усі роки'], [...new Set(Object.keys(MATCH_LIST).map(d => d.slice(0, 4)))].sort().reverse(), kYear, 'data-ky'];
    const all = [];
    for (const d in MATCH_LIST) if (kYear === 'Усі роки' || d.startsWith(kYear))
      for (const [n, r] of MATCH_LIST[d]) if (!q || qMatch(normQ(matchHay(n)), q)) all.push({ n, r, d });
    all.sort((a, b) => b.r - a.r || b.d.localeCompare(a.d));
    const shown = all.slice(0, kLimit);
    html = `<section class="sec"><div class="sec-h"><h2>Рейтинг матчів <small>${all.length} ${plural(all.length, 'матч', 'матчі', 'матчів')}</small></h2></div>
      <div class="k-note">Оцінки підписників каналу, з 5. ⚠️ Тут видно результати оцінювання — можливі спойлери.</div>
      <ul class="k-list">${rankRows(shown, x => x.r, (x, p) => { const ep = episodeFor(x.d, x.n), T = epTitle(ep, uaKeys(x.n));
        return `<li class="k-ep ${p <= 3 ? 'top' + p : ''}${T ? ' ttl' : ''}"><span class="k-pos">${medalOf(p)}</span>${epPic(ep)}
          <div><div class="k-nm">${T}${linkUA(x.n)}</div><div class="k-sub">${fmtDate(x.d)}${ep ? ` · <a href="#v-${esc(ep._id)}">${esc(ep.title)}</a>` : ''}</div></div>
          <span class="rt rt-chip ${tierOf(x.r * 2)[1]}">★ ${fmtR(x.r)}</span></li>`; })}</ul>
      ${all.length > kLimit ? `<button class="tool k-more" data-kmore>Показати ще (${all.length - kLimit})</button>` : ''}</section>`;
  } else if (kSec === 'shows') {
    sub = ['PLE', 'Щотижневі', 'Raw', 'SmackDown'].map(x => `<button class="chip ${x === kShow ? 'active' : ''}" data-kshow="${x}">${x}</button>`);
    let list = [];
    if (kShow === 'PLE') list = Object.entries(PLE_VIEWERS).map(([k, [r, n, b]]) => ({ k, d: k.slice(0, 10), r, n: n.replace(/\s+/g, ' '), b }));
    else if (kShow === 'Щотижневі') list = [...weeklyList('Raw'), ...weeklyList('SmackDown')];
    else list = weeklyList(kShow);
    if (q) list = list.filter(x => qMatch(normQ(x.n + ' ' + showAliasHay(x.n)), q));
    list.sort((a, b) => b.r - a.r);
    html = `<section class="sec"><div class="sec-h"><h2>Рейтинг шоу <small>${kShow}</small></h2></div>
      <div class="k-note">Оцінки підписників каналу, з 10.</div>
      <ul class="k-list">${rankRows(list, x => x.r, (x, p) => {
        const ep = VIDEOS.find(v => (kShow === 'PLE' ? pleViewers(v) === PLE_VIEWERS[x.k] : v.category === x.show && showDate(v) === x.d));
        return `<li class="k-ep ${p <= 3 ? 'top' + p : ''}"><span class="k-pos">${medalOf(p)}</span>${epPic(ep)}
          <div><div class="k-nm">${ep ? `<a href="#v-${esc(ep._id)}" style="color:inherit">${esc(x.n)}</a>` : esc(x.n)}</div><div class="k-sub">${fmtDate(x.d)}${x.b ? ' · ' + esc(x.b) : ''}${ep ? ' · є в каталозі' : ''}</div></div>
          <span class="rt rt-chip ${tierOf(x.r)[1]}">★ ${fmtR(x.r)}</span></li>`; })}</ul></section>`;
  } else if (kSec === 'ages') {
    sub = ['Усі', 'Raw', 'SmackDown', 'NXT', 'AEW', 'Легенди', 'Зала слави'].map(c => `<button class="chip ${c === kAgeCat ? 'active' : ''}" data-kagecat="${c}">${c}</button>`);
    $('kSortBox').innerHTML = ddHTML(`↕ ${kAgeOld ? 'Найстаріші' : 'Наймолодші'}`, `<button class="dd-i ${kAgeOld ? 'active' : ''}" data-kage="old">👴 Найстаріші</button><button class="dd-i ${!kAgeOld ? 'active' : ''}" data-kage="young">👶 Наймолодші</button>`, '', 'sort-b');
    const all = ageList(kAgeCat);
    const list = kAgeOld ? all : [...all].reverse();
    const shown = list.filter(x => !q || qMatch(personHay(x.p.low), q));
    const hlIdx = kAgeHl ? shown.findIndex(x => x.k === kAgeHl) : -1;
    const lim = Math.max(kLimit, hlIdx + 6);
    html = `<section class="sec k-ages"><div class="sec-h"><h2>${kAgeOld ? 'Найстаріші' : 'Наймолодші'} рестлери <small>${shown.length}</small></h2></div>
      <div class="k-note">За датою народження. Лише живі${kAgeCat !== 'Усі' ? ' · ' + esc(kAgeCat) : ''}.</div>
      <ul class="k-list">${shown.slice(0, lim).map((x, i) => `<li class="${i < 3 ? 'top' + (i + 1) : ''}${x.k === kAgeHl ? ' k-hl' : ''}" ${x.k === kAgeHl ? 'id="kAgeHl"' : ''}><span class="k-pos">${medalOf(i + 1)}</span>
          <div class="k-who"><div class="k-av">${avatarHTML(x.p, x.w.name)}</div><div><div class="k-nm"><a class="name" href="#w-${esc(x.k)}">${esc(x.w.name)}</a></div><div class="k-sub">${fmtDate(x.w.born)}${x.w.brand ? ' · ' + esc(x.w.brand) : ''}</div></div></div>
          <span class="k-cnt">${x.age} ${pYears(x.age)}</span></li>`).join('')}</ul>
      ${shown.length > lim ? `<button class="tool k-more" data-kmore>Показати ще (${shown.length - lim})</button>` : ''}</section>`;
  } else if (kSec === 'young') {
    sub = ['WWE', 'AEW'].map(o => `<button class="chip ${o === kYOrg ? 'active' : ''}" data-kyorg="${o}">${o}</button>`);
    const ids = Object.keys(YT).filter(id => YT[id].org === kYOrg);
    if (!ids.includes(kYT)) kYT = ids[0];
    const t = YT[kYT], list = t ? t.top.filter(r => !q || qMatch(normQ(r[0]), q)) : [];
    html = `<section class="sec k-ages k-young"><div class="sec-h"><h2>Наймолодші чемпіони</h2></div>
      <div class="chips yg-tabs">${ids.map(id => `<button class="chip ${id === kYT ? 'active' : ''}" data-kyt="${id}">${esc(YT[id].label)}</button>`).join('')}</div>
      <div class="k-note">Вік у день першої перемоги, топ-15.${t && t.note ? ' ' + esc(t.note) : ''} Історія титулів — з Вікіпедії, дати народження — з нашої бази й Wikidata.</div>
      <ul class="k-list">${list.map(r => { const i = t.top.indexOf(r), k = r[1], p = k && PEOPLE[k.toLowerCase()], hl = k && k === kYHl;
        const nm = k && p ? `<a class="name" href="#w-${esc(k)}">${esc(r[0])}</a>` : esc(r[0]);
        return `<li class="${i < 3 ? 'top' + (i + 1) : ''}${hl ? ' k-hl' : ''}" ${hl ? 'id="kYoungHl"' : ''}><span class="k-pos">${medalOf(i + 1)}</span>
          <div class="k-who"><div class="k-av">${p ? avatarHTML(p, r[0], photoAt(k, r[3])) : `<div class="initials" style="background:linear-gradient(160deg,#24614a,#0b1d17)">${esc(initials(r[0]))}</div>`}</div><div><div class="k-nm">${nm}</div><div class="k-sub">чемпіон${t.fem ? 'ка' : ''} з ${fmtDate(r[3])} · нар. ${fmtDate(r[2])}</div></div></div>
          <span class="k-cnt">${ydShort(r[4], r[5])}</span></li>`; }).join('') || '<li class="k-empty">Нікого не знайдено</li>'}</ul></section>`;
  } else if (kSec === 'long') {
    sub = ['Усі', 'WWE', 'NXT', 'AEW', 'TNA', 'WCW', 'ECW'].map(o => `<button class="chip ${o === kLOrg ? 'active' : ''}" data-klorg="${o}">${o}</button>`);
    html = longestHTML(q);
  } else if (kSec === 'types') {
    if (!window.TYPE_DB) loadTypes().then(() => { if (tab === 'ratings' && kSec === 'types') renderRatings(); }).catch(() => {});
    const list = typesAll().filter(t => !q || qMatch(normQ(t.name + ' ' + t.about + ' ' + lat2cyr(t.name)), q)).sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));
    html = `<section class="sec"><div class="sec-h"><h2>Типи матчів <small>${list.length}</small></h2></div>
      <div class="k-note">Натисни на тип — відкриються всі такі матчі й усі їхні учасники. Під назвою — хто бився в них найчастіше.</div>
      <div class="k-titles">${list.map(t => `<a class="k-title" href="#m-${t.id}">
        <div class="k-th k-ty"><div><b>${esc(t.name)}</b><small>${esc(t.about)}</small></div></div>
        ${typeLeaders(t.id).filter(x => x.n > 1).slice(0, 3).map((x, i) => `<div class="k-row"><span class="m">${['🥇', '🥈', '🥉'][i]}</span><span class="n">${esc(x.name)}</span><span class="c">×${x.n}</span></div>`).join('')}
        <div class="k-all">${t.n} ${pMatch(t.n)} · дивитися всі →</div></a>`).join('')}</div></section>`;
  } else if (kSec === 'titles') {
    sub = Object.keys(MAIN_TITLES).map(c => `<button class="chip ${c === kComp ? 'active' : ''}" data-kc="${c}">${c}</button>`);
    const cards = MAIN_TITLES[kComp].filter(t => !q || t.toLowerCase().includes(q)).map(t => {
      const h = titleHolders(t), top = h.slice(0, 3);
      return `<a class="k-title${TITLE_IMAGES[t] ? '' : ' noimg'}" href="#t-${encodeURIComponent(t)}">
        <div class="k-tw">${beltPic(t)}<span class="ic">🏆</span></div><div class="k-tn">${esc(t)}</div>
        ${top.length ? top.map((x, i) => `<div class="k-row"><span class="m">${['🥇', '🥈', '🥉'][i]}</span><span class="n">${esc(x.w.name)}</span><span class="c">×${x.n}</span></div>`).join('')
          : '<div class="k-row"><span class="n" style="color:var(--muted)">Поки немає чемпіонів у базі</span></div>'}
        <div class="k-all">${h.length} ${plural(h.length, 'чемпіон', 'чемпіони', 'чемпіонів')} · весь рейтинг →</div></a>`;
    }).join('');
    html = `<section class="sec"><div class="sec-h"><h2>Рекорди чемпіонств <small>${kComp}</small></h2></div>
      <div class="k-note">Хто найбільше разів тримав титул. Рахуються рестлери з бази каталогу.</div>
      <div class="k-titles">${cards}</div></section>`;
  } else {
    sub = ['Лідери', 'По місяцях', 'По роках'].map(x => `<button class="chip ${x === kAw ? 'active' : ''}" data-kaw="${x}">${x}</button>`);
    const qq = q.replace(/ґ/g, 'г');
    const hit = t => !qq || matchHay(t).includes(qq);
    if (kAw === 'Лідери') {
      const tally = (cats, byTeam) => {
        const c = {};
        for (const a of AWARDS) for (const cat of cats) {
          const t = a[cat]; if (!t) continue;
          const ks = uaKeys(t);
          if (byTeam) {                               // команда: однаковий склад = одна команда
            const id = ks.length >= 2 ? ks.slice().sort().join('+') : t.replace(/\s*\(.*\)\s*/, '').trim();
            (c[id] ||= { label: t.replace(/\s*\(.*\)\s*/, '').trim(), keys: ks, n: 0, when: [] });
            c[id].n++; c[id].when.push(a);
          } else for (const k of (ks.length ? ks : [t])) {
            (c[k] ||= { label: (WRESTLERS[k] || {}).name || k, key: WRESTLERS[k] ? k : null, n: 0, when: [] });
            c[k].n++; c[k].when.push(a);
          }
        }
        return Object.values(c).filter(x => hit(x.label + ' ' + (x.keys || []).map(k => (WRESTLERS[k] || {}).name || '').join(' ')))
          .sort((a, b) => b.n - a.n || a.label.localeCompare(b.label));
      };
      const mon = a => MONTHS_UA[a.m - 1].slice(0, 3).toLowerCase() + ' ' + String(a.y).slice(2);
      const board = (title, list, max = 10) => list.length ? `<div class="d-h" style="margin-top:22px">${title}</div>
        <ul class="k-list">${rankRows(list.slice(0, max), x => x.n, (x, p) => `<li class="${p <= 3 ? 'top' + p : ''}"><span class="k-pos">${medalOf(p)}</span>
          <div><div class="k-nm">${x.key ? `<a class="name" href="#w-${esc(x.key)}">${esc(x.label)}</a>` : linkUA(x.label)}</div>
          <div class="k-sub">${x.when.map(mon).join(' · ')}</div></div>
          <span class="k-cnt">🎖×${x.n}</span></li>`)}</ul>` : '';
      html = `<section class="sec"><div class="sec-h"><h2>Нагороди <small>${AWARDS.length} ${plural(AWARDS.length, 'місяць', 'місяці', 'місяців')}</small></h2></div>
        <div class="k-note">Переможці щомісячних опитувань каналу. Хто збирав нагороди найчастіше.</div>
        ${looksBoard()}
        ${board('🎖 Найбільше нагород загалом <small style="font-weight:600;color:var(--muted)">(реслер/реслерка + команди)</small>', tally(AW_PEOPLE, false), 15)}
        ${board('🧔 Реслер місяця', tally(['wrestler'], false))}
        ${board('👩 Реслерка місяця', tally(['woman'], false))}
        ${board('👥 Команда місяця <small style="font-weight:600;color:var(--muted)">(усі роки)</small>', tally(['team', 'mteam', 'wteam'], true))}
        ${board('👬 Команда місяця серед чоловіків <small style="font-weight:600;color:var(--muted)">(2024)</small>', tally(['mteam'], true))}
        ${board('👭 Команда місяця серед жінок <small style="font-weight:600;color:var(--muted)">(2024)</small>', tally(['wteam'], true))}
      </section>`;
    } else if (kAw === 'По роках') {
      const ys = Object.keys(LOOKS_AWARDS).sort().reverse();
      html = `<section class="sec"><div class="sec-h"><h2>Looks Awards <small>підсумки року</small></h2></div>
        <div class="k-note">Річні нагороди за голосуванням глядачів і команди WWE Looks. Глядачі завжди першими.</div>
        ${ys.map(y => looksCard(y)).join('')}</section>`;
    } else {
      const years = [...new Set(AWARDS.map(a => a.y))].sort((a, b) => b - a);
      html = years.map(y => `<section class="sec"><div class="sec-h"><h2>Нагороди ${y}</h2></div>
        <div class="aw-grid">${AWARDS.filter(a => a.y === y && AW_CATS.some(([c]) => hit(a[c] || ''))).sort((a, b) => b.m - a.m).map(a => `
          <div class="aw-card"><div class="aw-m">${MONTHS_UA[a.m - 1]}</div>
            ${AW_CATS.filter(([c]) => a[c]).map(([c, l, ic]) => `<div class="aw-row"><span class="aw-ic">${ic}</span><div><small>${l}</small><div>${linkUA(a[c])}</div></div></div>`).join('')}
          </div>`).join('')}</div></section>`).join('');
    }
  }
  yrs ? yearsRow($('kFilters2'), ...yrs) : chipsRow($('kFilters2'), sub);
  $('kFilters2').hidden = !yrs && !sub.length;
  $('ratingsBody').className = ['matches', 'stats', 'shows', 'ages', 'young', 'long'].includes(kSec) || kSec === 'awards' && kAw === 'Лідери' ? 'k-lists' : 'k-cards';   // розміри на ПК — у style.css
  $('ratingsBody').innerHTML = html;
}
$('headRatings').addEventListener('click', e => {
  const b = e.target.closest('.chip, .dd-i'); if (!b || b.matches('.dd-b')) return;
  if (b.dataset.ks) { kSec = b.dataset.ks; kLimit = 30; }
  if (b.dataset.kch) kChOrg = b.dataset.kch;
  if (b.dataset.ks || b.dataset.kch) try { history.replaceState(history.state, '', kSec === 'champs' ? champsHash() : '#ratings'); } catch (e) {}   // своя адреса — щоб «Назад» і «Поділитися» вели сюди ж
  if (b.dataset.ksy) { kSY = +b.dataset.ksy; kLimit = 30; kSHl = ''; }
  if (b.dataset.ky) { kYear = b.dataset.ky; kLimit = 30; }
  if (b.dataset.kc) kComp = b.dataset.kc;
  if (b.dataset.kshow) kShow = b.dataset.kshow;
  if (b.dataset.kaw) kAw = b.dataset.kaw;
  if (b.dataset.kage) { kAgeOld = b.dataset.kage === 'old'; kLimit = 30; kAgeHl = ''; }
  if (b.dataset.kagecat) { kAgeCat = b.dataset.kagecat; kLimit = 30; kAgeHl = ''; }
  if (b.dataset.klorg) kLOrg = b.dataset.klorg;
  if (b.dataset.kyorg) { kYOrg = b.dataset.kyorg; kYHl = ''; }
  renderRatings();
});
$('ratingsBody').addEventListener('click', e => {
  if (e.target.closest('[data-kmore]')) { kLimit += 50; renderRatings(); }
  const st = e.target.closest('[data-kst]'); if (st) { const [a, v] = st.dataset.kst.split('~'); kLimit = 30; kSHl = ''; if (a === 'by') kSBy = v; if (a === 'one') kSOne = !!v; if (a === 'g') kSG = v; if (a === 'org') kSO = +v; renderRatings(); }
  const yt = e.target.closest('[data-kyt]'); if (yt) { kYT = yt.dataset.kyt; kYHl = ''; renderRatings(); }
});

/* ---------- Оверлей і навігація ---------- */
// «Назад»: рідна стрілка Telegram угорі + маленька кнопка внизу на телефоні. На Головній — немає.
function updateBack() {
  const can = detail.classList.contains('open') || tab !== 'home';
  if (inTelegram) can ? tg.BackButton.show() : tg.BackButton.hide();
  // маленька кнопка внизу — лише на відкритій сторінці (випуск, рестлер…), на вкладках вона не потрібна
  const op = detail.classList.contains('open'), f = document.getElementById('backFab'); if (f) f.hidden = !op;
  $('botNav').classList.toggle('has-back', op);      // до 600 px замість неї — перша кнопка нижньої панелі
}
function showOverlay() {
  detail.classList.add('open'); detail.classList.toggle('full', !!detail.querySelector('.pt'));      // шлях рестлера — ціла сторінка під шапкою сайту, решта — віконце
  detail.scrollTop = 0;
  document.body.classList.add('locked');
  updateBack();
}
function closeOverlay() {
  current = null;
  detail.classList.remove('open');
  document.body.classList.remove('locked');
  updateBack();
}
// номер кроку в історії — щоб «Назад» не виводив за межі сайту
let idx = history.state && history.state.i || 0, replacing = false;      // після перезавантаження номер лишається
try { history.replaceState({ i: idx }, ''); } catch (e) {}
function goBack() {
  if (subClose()) return;
  const open = detail.classList.contains('open');
  if (idx > 0) history.back();
  else location.hash = open ? (TAB_HASH[tab] || '') : '';
}
/* Хрестик, Esc і клік повз сторінку закривають усе одразу — до вкладки, з якої почали (Головна, Випуски…), скільки б сторінок не відкрили;
   крок назад — кнопка «← Назад» і стрілка Telegram / браузера. steps[i] — чи була на кроці i відкрита сторінка. Редактори адміна — крок назад, до того, що правили. */
const steps = [];
const markStep = () => { steps[idx] = detail.classList.contains('open'); steps.length = idx + 1; };
function closeAll() {
  if (!detail.classList.contains('open')) return;
  if (/^#(edit-|import)/.test(location.hash)) return goBack();
  let j = idx - 1; while (j >= 0 && steps[j] !== false) j--;
  if (j >= 0) return history.go(j - idx);
  replacing = true;                          // прийшли одразу за посиланням — вкладки під сторінкою в історії нема
  location.replace(tab === 'ratings' && kSec === 'champs' ? champsHash() : TAB_HASH[tab] || '#');
}
function route() {
  const h = decHash(location.hash);
  let m;
  if (!/^#vs-/.test(h)) cmpFresh = false;
  if ((m = h.match(/^#v-(.+)$/))) {
    const v = VIDEOS.find(x => x._id === m[1]);
    if (v) { curPath = null; return openVideo(v); }
  }
  if ((m = h.match(/^#pv-([^-]+)-([amp])-(.+)$/))) {
    const p = PEOPLE[aliasLow(m[1])], v = VIDEOS.find(x => x._id === m[3]);
    if (v) { curPath = p && pathList(p, m[2]).includes(v) ? { p, f: m[2] } : null;
      if (curPath) { (saved.paths ||= {})[p.raw] = { f: m[2], v: v._id, at: Date.now() }; persist(); }
      return openVideo(v); }
  }
  if ((m = h.match(/^#p-([^-]+)(?:-([mp]))?(-n)?$/))) { const p = PEOPLE[aliasLow(m[1])]; if (p && appsOf(p).length) return openPath(p, m[2] || 'a', !!m[3]); }
  // «Випуски» лише з одним рестлером і без інших фільтрів — та сама сторінка, нові спочатку
  if ((m = h.match(/^#videos\?who=([^&]+)$/))) { const p = PEOPLE[aliasLow(m[1])]; if (p && appsOf(p).length) { activeName = null; try { history.replaceState(history.state, '', pathHash(p, 'a', true)); } catch (e) {} return openPath(p, 'a', true); } }
  if ((m = h.match(/^#best-([^-]+)(-r)?$/))) { const p = PEOPLE[aliasLow(m[1])]; if (p && bestShown(WKEY[p.low])) return openBest(p, !!m[2]); }
  if ((m = h.match(/^#st-([^-]+)$/)) && storyShown(m[1])) return openStory(m[1]);
  if ((m = h.match(/^#sv-([^-]+)-(.+)$/))) { const v = VIDEOS.find(x => x._id === m[2]);
    if (v) { curPath = storyShown(m[1]) && storyList(m[1]).includes(v) ? { st: m[1] } : null;
      if (curPath) { (saved.stories ||= {})[m[1]] = { v: v._id, at: Date.now() }; persist(); }
      return openVideo(v); } }
  if ((m = h.match(/^#edit-st-(.+)$/))) return isAdmin() ? openStoryEditor(m[1]) : openAdmin();
  if ((m = h.match(/^#edit-b-(.+)$/))) return isAdmin() ? openBestEditor(m[1]) : openAdmin();
  if (h === '#import') return openImport();
  if (h === '#admin') return openAdmin();
  if ((m = h.match(/^#edit-v-(.+)$/))) return isAdmin() ? openVideoEditor(m[1]) : openAdmin();
  if ((m = h.match(/^#s-(.+)$/))) { const s = SHOWS.find(x => x.id === m[1]); if (s) return openShow(s); }
  if ((m = h.match(/^#a-(.+)$/)) && ARENA[m[1]]) return openPlace('a', arenaId(m[1]));
  if ((m = h.match(/^#c-(.+)$/)) && CITY[m[1]]) return openPlace('c', m[1]);
  if ((m = h.match(/^#g-(.+)$/)) && regCities(m[1]).length) return openRegion(m[1]);
  if ((m = h.match(/^#edit-([ac])-(.+)$/))) return isAdmin() ? openPlaceEditor(m[1], m[2]) : openAdmin();
  if (h === '#edit-sched') return isAdmin() ? openScheduleEditor() : openAdmin();
  if ((m = h.match(/^#edit-s-(.+)$/))) return isAdmin() ? openShowEditor(m[1]) : openAdmin();
  if ((m = h.match(/^#edit-w-(.+)$/))) return isAdmin() ? openWrestlerEditor(m[1]) : openAdmin();
  if (current) cmpFresh = !isWatched(current);
  if ((m = h.match(/^#vs-([^~]*)~([^~]*)$/))) return openCompare(m[1], m[2]);
  if ((m = h.match(/^#vs-([^~]+(?:~[^~]+){2,3})$/))) { const K = [...new Set(m[1].split('~'))].filter(k => WRESTLERS[k]); return K.length > 2 ? openCompareMany(K) : openCompare(K[0] || '', K[1] || ''); }
  if ((m = h.match(/^#t-(.+)$/))) {
    if (ALL_TITLES[m[1]]) return openTitle(m[1]);
  }
  if ((m = h.match(/^#m-(.+)$/))) {
    const [id, man] = decHash(m[1]).split('~'), t = MATCH_TYPES.find(x => x.id === id);
    if (t) return openMatchType(t, man);
  }
  if ((m = h.match(/^#w-(.+)$/))) {
    const p = PEOPLE[aliasLow(m[1])];
    if (p) return openWrestler(p);
  }
  if ((m = h.match(/^#champions(?:-(wwe|nxt|aew|tna))?$/i))) { kSec = 'champs'; kChOrg = (m[1] || 'wwe').toUpperCase(); }
  const over = detail.classList.contains('open');
  closeOverlay();
  readFilters(location.hash);
  setTab(tabOfHash(h), over);
}
if (isAdmin()) document.body.insertAdjacentHTML('beforeend', '<div class="adm-bar"><a href="#admin">🛠 Адмін</a><a href="#edit-v-new">➕ Випуск</a></div>');
window.addEventListener('hashchange', () => {
  const st = history.state;
  if (replacing) { replacing = false; try { history.replaceState({ i: idx }, ''); } catch (e) {} }
  else if (st && typeof st.i === 'number') idx = st.i;
  else { idx++; try { history.replaceState({ i: idx }, ''); } catch (e) {} }
  tabDrawn = false; route(); markStep();
  if (!detail.classList.contains('open') && !tabDrawn) renderTab();   // setTab щойно намалював вкладку — удруге не треба
});

detail.addEventListener('click', e => {
  if (e.target === detail || e.target.closest('.close')) { e.preventDefault(); closeAll(); return; }

  if (current && e.target.closest('[data-pathnext]')) {
    const x = pathInfo(current); if (!isWatched(current)) { setWatched(current, true); render(); }
    if (!x || !x.next || !goNeighbour('next')) openVideo(current);
    return;
  }
  if (current && e.target.closest('[data-pathx]')) { replacing = true; location.replace('#v-' + current._id); return; }
  const py = e.target.closest('[data-pty]'); if (py) { const t = document.getElementById('pty-' + py.dataset.pty); if (t) t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); return; }
  const pf = e.target.closest('[data-pathf], [data-patho]'); if (pf) { e.preventDefault(); if (!pf.classList.contains('active')) { replacing = true; location.replace(pf.getAttribute('href')); } return; }
  const sd = e.target.closest('[data-stdel]'); if (sd) { delete saved.stories[sd.dataset.stdel]; persist(); sd.remove(); return; }
  const pd = e.target.closest('[data-pathdel]'); if (pd) { delete saved.paths[pd.dataset.pathdel]; persist(); pd.remove(); return; }
  const opt = e.target.closest('.cmp-opt');
  if (opt) {
    const box = $('cmpPick'); const k = opt.dataset.k;
    replacing = true;
    location.replace(box.dataset.side === 'a' ? `#vs-${k}~${box.dataset.b}` : `#vs-${box.dataset.a}~${k}`);
    return;
  }
  const chg = e.target.closest('[data-chg]');
  if (chg) {
    const m = decHash(location.hash).match(/^#vs-([^~]*)~([^~]*)$/);
    if (m) { replacing = true; location.replace(chg.dataset.chg === 'a' ? `#vs-~${m[2]}` : `#vs-${m[1]}~`); }
    return;
  }
  // спойлери: перший клік по рядку лише відкриває його
  const sp = e.target.closest('.spoil:not(.shown)');
  if (sp) { e.preventDefault(); e.stopPropagation(); sp.classList.add('shown'); return; }
  const so = current && e.target.closest('[data-segonly]');
  if (so) { saved.onlyMatches = so.dataset.segonly === '1'; persist(); so.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === so)); detail.querySelector('#cardBox .seg').classList.toggle('only', saved.onlyMatches); return; }
  if (current && e.target.closest('[data-hidopen]')) { hidOpen[current._id] = true; $('cardBox').innerHTML = cardBoxHTML(current); return; }
  if (current && e.target.closest('[data-cardhide]')) {
    cardHid[current._id] = !cardHidden(current); $('cardBox').innerHTML = cardBoxHTML(current); return;
  }
  if (current && e.target.matches('[data-cardall]')) {
    saved.noSpoilers = e.target.checked; persist(); delete cardHid[current._id]; $('cardBox').innerHTML = cardBoxHTML(current); return;
  }

  const gc = e.target.closest('[data-gocat]');
  if (gc) {
    activeCat = gc.dataset.gocat; activeYear = ALL_YEARS; activeName = null; activeHost = null; showAll = false; vq = ''; search.value = ''; sDot();
    location.hash = videosHash(); window.scrollTo(0, 0); return;
  }
  const host = e.target.closest('[data-host]');
  if (host) {
    activeHost = host.dataset.host; activeCat = 'Усі'; activeYear = ALL_YEARS; activeName = null;
    location.hash = ''; window.scrollTo(0, 0); return;
  }
  const place = e.target.closest('[data-place]');
  if (place) {
    rPlaces.clear(); rTitles.clear(); rPlaces.add(place.dataset.place); rCat = 'Усі'; $('rSearch').value = '';
    location.hash = '#roster'; window.scrollTo(0, 0); return;
  }
  if (e.target.closest('[data-goaw]')) { kSec = 'awards'; kAw = 'Лідери'; }
  const gt = e.target.closest('[data-gostats]'); if (gt) { const [y, k] = gt.dataset.gostats.split('~'); kSec = 'stats'; kSY = +y; kSHl = k; kSBy = 'win'; kSO = -1; kSOne = false; kSG = 'Усі'; kLimit = 30; setTimeout(() => { const el = document.getElementById('kStatHl'); if (el) el.scrollIntoView({ block: 'center' }); }, 350); }
  const ga = e.target.closest('[data-goage]'); if (ga) { kSec = 'ages'; kAgeOld = true; kAgeCat = 'Усі'; kAgeHl = ga.dataset.goage; kLimit = 30; setTimeout(() => { const el = document.getElementById('kAgeHl'); if (el) el.scrollIntoView({ block: 'center' }); }, 350); }
  const gy = e.target.closest('[data-goyoung]'); if (gy) { const [id, k] = gy.dataset.goyoung.split('~'); kSec = 'young'; kYT = id; kYOrg = YT[id].org; kYHl = k || ''; setTimeout(() => { const el = document.getElementById('kYoungHl'); if (el) el.scrollIntoView({ block: 'center' }); }, 350); }
  if (e.target.closest('[data-goaw-years]')) { kSec = 'awards'; kAw = 'По роках'; }
  const gs = e.target.closest('[data-goshows]'); if (gs) { kSec = 'shows'; kShow = gs.dataset.goshows; }
  const rt = e.target.closest('.rt-box.hid');
  if (rt && current) {
    openedRatings.add(current._id);
    rt.classList.remove('hid'); rt.querySelector('.rt-open').textContent = '';
    detail.querySelectorAll('.mr.hid').forEach(el => el.classList.remove('hid'));
    return;
  }
  if (e.target.closest('#markBtn')) {
    setWatched(current, !isWatched(current)); openVideo(current); render(); return;
  }
  const shb = e.target.closest('[data-share]'); if (shb) { doShare(shb); return; }
  const lb = e.target.closest('#laterBtn');
  if (lb) { setLater(current, !isLater(current)); lb.outerHTML = laterBtnHTML(current); render(); return; }
  const nav = e.target.closest('[data-nav]');
  if (nav) { e.preventDefault(); goNeighbour(nav.classList.contains('next') ? 'next' : 'prev', nav.dataset.nav); return; }

  const sh = e.target.closest('a.sub-hint'); if (sh) { if (inTelegram) { e.preventDefault(); tg.openTelegramLink(sh.href); } return; }
  const emb = e.target.closest('.p-embed');
  if (emb) {
    if (current) { markStarted(current); render(); }
    const box = document.createElement('div'); box.className = 'tg-embed';
    const close = emb.parentElement.querySelector('.close');
    emb.parentElement.replaceWith(box); if (close) box.appendChild(close);
    mountTgEmbed(box, emb.dataset.embed); return;
  }
  const watch = e.target.closest('a.watch, a.p-play, a.t.go');
  if (watch) {
    if (current) { markStarted(current); render(); }
    if (inTelegram) { e.preventDefault(); tg.openTelegramLink(watch.href); }
    return;
  }
  const alt = e.target.closest('a.alt[target]');
  if (alt) {
    if (current) { markStarted(current); render(); }
    if (inTelegram) { e.preventDefault(); tg.openLink(alt.href); }
  }
});
document.addEventListener('keydown', e => {
  if (subDlg || !detail.classList.contains('open')) return;   // Esc у вікні «для підписників» закриває лише його
  if (e.key === 'Escape') closeAll();
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    if (current) goNeighbour(e.key === 'ArrowLeft' ? 'prev' : 'next');
  }
});
if (inTelegram) tg.BackButton.onClick(goBack);
$('backFab').addEventListener('click', goBack);

readFilters(location.hash);
setTab(tabOfHash(location.hash));
route(); markStep();
gcLast = ''; gcHit('/', SITE.name); gcStart();
loadChamps();
loadCloud(() => { renderTab(); if (current) openVideo(current); else if (/^#[pw]-/.test(location.hash)) route(); });



/* ---------- Миттєві підказки пошуку: рестлери, титули, шоу, бренди, місця, випуски.
   Ключові слова, абревіатури (US, IC, WM, MITB…), початок слова; українською, російською чи латиницею ---------- */
const SG_ABBR = {
  us: ['t:United States Championship'], ic: ['t:Intercontinental Championship'], whc: ['t:World Heavyweight Championship'], wh: ['t:World Heavyweight Championship'],
  'ік': ['t:Intercontinental Championship'], 'юс': ['t:United States Championship'],
  na: ['t:NXT North American Championship'], tt: ['t:World Tag Team Championship', 't:WWE Tag Team Championship'], wwe: ['t:WWE Championship', 'c:Raw', 'c:SmackDown'], uni: ['t:Universal Championship'],
  wm: ['s:wrestlemania'], rr: ['s:royal rumble'], ss: ['s:summerslam', 's:survivor series'], mitb: ['s:money in the bank'], ec: ['s:elimination chamber'],
  kotr: ['s:king of the ring', 's:king & queen of the ring'], noc: ['s:night of champions'], snme: ["s:saturday night's main event"], cj: ['s:crown jewel'],
  hiac: ['s:hell in a cell'], er: ['s:extreme rules'], iyh: ['s:in your house'], sd: ['c:SmackDown'], lu: ['c:Lucha Underground'],
};
const SG_CAT_WORDS = { Raw: 'ро рав роу', SmackDown: 'смекдаун смакдаун смэкдаун', NXT: 'нхт некст нікст', AEW: 'аев ей и дабл ю', PLE: 'пле суперш ппв супершоу',
  'Класика': 'класика классика олдскул', 'Спецвипуски': 'спецвипуски документалки спецвыпуски', 'Lucha Underground': 'луча андеграунд', 'Безкоштовно': 'безкоштовно бесплатно free' };
let SG = null;
/* Запити про чемпіонів: «чемпіон WWE», «хто зараз чемпіон», «чемпіонка AEW», «чемпіон США» → слова для пошуку серед титулів */
const SG_ORG = { wwe: 'WWE', 'вве': 'WWE', aew: 'AEW', 'аев': 'AEW', nxt: 'NXT', 'нгт': 'NXT', 'некст': 'NXT', 'никст': 'NXT', tna: 'TNA', 'тна': 'TNA' };
function champQuery(q) {
  const ws = normQ(q.replace(/[?!.,]/g, ' ')).split(/\s+/).filter(Boolean); if (!ws.some(w => /^чемпион|^champions?$/.test(w))) return null;
  const out = [];
  for (const w of ws) { if (/^(гто|зараз|е|who|is|the|now)$|^(теперишн|чинн|нинишн|поточн|действуюш|current)/.test(w)) continue;
    if (/^чемпионк|^чемпионок/.test(w)) out.push('чемпион', normQ('жіночий')); else if (/^чемпион|^champions?$/.test(w)) out.push('чемпион'); else out.push(w); }
  return out;
}
const champPos = t => { let i = Object.values(CHAMP_ORGS).findIndex(l => l.includes(t)); return i < 0 ? -1 : i * 20 + Object.values(CHAMP_ORGS)[i].indexOf(t); };
function sgBuild() {
  const L = [], low = t => String(t || '').toLowerCase(), cy = t => normQ(lat2cyr(t));
  const words = t => low(t).replace(/[^a-z0-9&' ]/g, ' ').split(/\s+/).filter(Boolean);
  for (const k in WRESTLERS) { const w = WRESTLERS[k]; if (!w || !w.name) continue;
    const al = Object.entries(NAME_ALIASES || {}).filter(([, v]) => v === k).map(([a]) => a.replace(/([a-z])([A-Z])/g, '$1 $2'));
    L.push({ kind: 'Рестлер', ic: 'user', img: w.photo && thumb(w.photo), label: w.name, sub: (w.brand || '').replace(/,\s*/g, ' · '), href: '#w-' + k,
      keys: [low(w.name), low(k), cy(w.name), ...uaNamesOf(k).map(normQ), ...al.map(low), ...al.map(cy)], w: (w.photo ? 3 : 1) + Math.min(((PEOPLE[k.toLowerCase()] || {}).apps || []).length, 900) / 1000 }); }   // за рівних — хто частіше у випусках («reigns» → Roman, а не Luther)
  for (const [t, m] of Object.entries(ALL_TITLES || {})) {
    const ua = SG_TITLE_UA.filter(([re]) => re.test(t)).map(([, u]) => normQ(u)).join(' ');
    L.push({ kind: m.award ? 'Нагорода' : 'Титул', ic: m.award ? 'star' : 'trophy', icc: 'gold', label: t, sub: m.holders ? `${m.holders} ${m.award ? plural(m.holders, 'переможець', 'переможці', 'переможців') : plural(m.holders, 'чемпіон', 'чемпіони', 'чемпіонів')}` : '',
      href: '#t-' + encodeURIComponent(t), keys: [low(t), cy(t), ua], id: 't:' + t, w: 2,
      ch: m.award ? '' : ` ${normQ(low(t))} ${ua} ${champPos(t) >= 0 ? { WWE: 'wwe вве', NXT: 'nxt нгт', AEW: 'aew аев', TNA: 'tna тна' }[TITLE_ORG(t)] : ''}`, pos: champPos(t) }); }
  for (const o of ['', ...Object.keys(CHAMP_ORGS)]) L.push({ kind: 'Чемпіони', ic: 'trophy', icc: 'gold', label: 'Чинні чемпіони' + (o ? ' ' + o : ''), sub: o ? 'Хто тримає титули зараз' : 'WWE · NXT · AEW · TNA', href: '#champions' + (!o || o === 'WWE' ? '' : '-' + o.toLowerCase()), keys: [normQ('чинні чемпіони ' + o).trim()], org: o || '*', w: 3 });
  for (const id of Object.keys(STORIES).filter(storyShown)) L.push({ kind: 'Сюжет', ic: 'book', label: STORIES[id].t, sub: `${storyList(id).length} ${pEp(storyList(id).length)} по порядку`, href: storyHash(id), keys: [low(STORIES[id].t), normQ('сюжети ' + STORIES[id].t)], w: 2.5 });
  for (const t of typesAll()) L.push({ kind: 'Тип матчу', ic: 'swords', label: t.name, sub: `${t.n} ${pMatch(t.n)}`, href: '#m-' + t.id, keys: [low(t.name), cy(t.name)], id: 'm:' + t.id, w: 1.5 });
  const shows = {};
  for (const v of VIDEOS) if (v.category === 'PLE' || /^NXT [A-Z]/.test(v.title) && !/^NXT( 2300)? —/.test(v.title)) {
    const base = v.title.replace(/\s+—.*$/, '').replace(/\s+(19|20)\d\d.*$/, '').replace(/\s+\d+$/, '').trim(); if (base.length < 3) continue;
    (shows[low(base)] ||= { base, n: 0 }).n++; }
  for (const [lk, x] of Object.entries(shows)) { const ua = (SHOW_ALIASES.find(([en]) => lk.includes(en)) || [])[1] || '';
    L.push({ kind: 'Шоу', ic: 'stadium', label: x.base, sub: `${x.n} ${plural(x.n, 'випуск', 'випуски', 'випусків')}${ua ? ' · ' + ua : ''}`, q: x.base, keys: [lk, cy(x.base), normQ(ua)], id: 's:' + lk, w: 2 + Math.min(x.n, 10) / 10 }); }
  const cnt = {}; VIDEOS.forEach(v => { cnt[v.category] = (cnt[v.category] || 0) + 1; if (isClassic(v)) cnt[CLASSIC_CAT] = (cnt[CLASSIC_CAT] || 0) + 1; });
  for (const c of Object.keys(SG_CAT_WORDS)) L.push({ kind: 'Розділ', ic: 'tv', label: c, sub: cnt[c] ? `${cnt[c]} ${plural(cnt[c], 'випуск', 'випуски', 'випусків')}` : 'скоро', cat: c,
    keys: [low(c), cy(c), ...normQ(SG_CAT_WORDS[c]).split(' ')], id: 'c:' + c, w: 2.5 });
  const pc = {}; for (const k in WRESTLERS) for (const pl of placesOf(WRESTLERS[k])) pc[pl] = (pc[pl] || 0) + 1;
  for (const [pl, n] of Object.entries(pc)) L.push({ kind: 'Місце', ic: 'pin', label: pl, sub: `${n} ${plural(n, 'рестлер', 'рестлери', 'рестлерів')} звідси`, place: pl, keys: [low(pl), cy(pl), ...(PLACE_UA[pl] ? [normQ(PLACE_UA[pl]), normQ(PLACE_UA[pl].replace(/-/g, ' '))] : [])], w: 1 });
  const pn = placeCounts();
  for (const k in pn.a) { const a = ARENA[k], ns = arenaNames(a); L.push({ kind: 'Арена', ic: 'stadium', label: a.name, sub: `${cityName(a.city)} · ${pn.a[k]} ${pShow(pn.a[k])}`, href: '#a-' + k, keys: [...ns.map(low), ...ns.map(cy)], w: 1 }); }
  for (const k in pn.c) L.push({ kind: 'Місто', ic: 'pin', label: cityName(k), sub: `${CITY[k].reg ? CITY[k].reg + ' · ' : ''}${pn.c[k]} ${pShow(pn.c[k])} тут`, href: '#c-' + k, keys: [low(CITY[k].en), normQ(CITY[k].ua), normQ(CITY[k].ua.replace(/-/g, ' '))], w: 1.2 });
  const rc = {}; for (const k in pn.c) if (CITY[k].reg && CITY[k].reg !== CITY[k].ua) rc[CITY[k].reg] = (rc[CITY[k].reg] || 0) + pn.c[k];
  for (const k in rc) L.push({ kind: 'Регіон', ic: 'pin', label: k, sub: `${rc[k]} ${pShow(rc[k])} тут`, href: '#g-' + encodeURIComponent(k), keys: [normQ(k), normQ(k.replace(/-/g, ' '))], w: 1.1 });
  for (const v of VIDEOS) L.push({ kind: 'Випуск', ic: 'play', label: v.title + (epNo(v) ? ' · ' + epLabel(v) : ''), sub: vDate(v), href: '#v-' + v._id, ep: 1,
    keys: [low(v.title), cy(v.title), normQ(showAliasHay(v.title || '')), ...(epNo(v) ? [String(epNo(v)), `${low(v.title.split(' ')[0])} ${epNo(v)}`] : [])], w: 0 });
  for (const it of L) it.words = it.keys.join(' ').split(/\s+/).filter(Boolean);
  return SG = L;
}
const sgSkel = t => t.replace(/[аеиоуюяaeiouy\s'-]/g, '');   // «кістяк» з приголосних — для неточного написання
function sgFind(q) {
  q = qNum(q);
  const ql = q.toLowerCase().trim(), qn = normQ(q).trim(); if (!ql) return [];
  const L = SG || sgBuild(), out = new Map(), add = (it, sc) => { const p = out.get(it); if (!p || p < sc) out.set(it, sc); };
  for (const ref of SG_ABBR[ql.replace(/\s+/g, '')] || []) { const it = L.find(x => x.id === ref); if (it) add(it, 200); }
  if (ql.length < 2) return [...out.keys()];
  const cq = champQuery(q);
  if (cq) { const org = cq.map(w => SG_ORG[w]).find(Boolean) || '*', rest = cq.filter(w => w !== 'чемпион' && !SG_ORG[w]);
    for (const it of L) {
      if (it.org === org && !rest.length) add(it, 260);
      else if (it.ch && cq.every(w => it.ch.includes(' ' + w))) add(it, it.pos >= 0 ? 240 - it.pos : 100);
    } }
  const parts = qn.split(/\s+/), sk = qn.length >= 4 ? sgSkel(qn) : '';
  for (const it of L) {
    let sc = 0;
    for (const k of it.keys) { if (!k) continue;
      const kn = normQ(k);
      if (kn === qn) { sc = Math.max(sc, 120); break; }
      if (qn.length >= 3 && parts.every(p => (' ' + kn + ' ').includes(' ' + p + ' '))) sc = Math.max(sc, 95);   // ціле слово («панк» → CM Punk) важливіше за початок іншого
      else if (kn.startsWith(qn)) sc = Math.max(sc, 90);
      else if (parts.every(p => (' ' + kn).includes(' ' + p))) sc = Math.max(sc, 70);
      else if (qn.length >= 3 && kn.includes(qn)) sc = Math.max(sc, 35);
      else if (sk && sk.length >= 3 && sgSkel(kn).startsWith(sk)) sc = Math.max(sc, 22);   // «Андертейкер» ≈ «андертакер»
    }
    if (sc) add(it, sc + it.w - (it.ep ? 25 : 0));
  }
  return [...out.entries()].sort((a, b) => b[1] - a[1]).map(x => x[0]);
}
let sgList = [], sgOn = -1;
/* Матчі й сегменти в підказках: порівняння пари, до 3 матчів, до 3 сегментів, «Усі результати» */
function sgLines(q) {
  const R = lineFind(q); if (!R.n && !R.pair) return [];
  const row = l => ({ kind: l.match ? 'Матч' : 'Сегмент', ic: l.match ? 'swords' : 'mic', label: lineText(l), sub: `${l.v.title.replace(/\s*[—–-]\s*\d\d\.\d\d\.\d{4}$/, '')} · ${fmtDate(l.v.date)}`, href: '#v-' + l.v._id, ln: 1 });
  const nm = R.pair && R.pair.length < 5 ? R.pair.map(k => WRESTLERS[k].name).join(' vs ') : '', o = R.m.filter(l => l.opp).length;
  const out = [...(nm ? [{ kind: 'Порівняти', ic: 'swords', icc: 'gold', label: nm, sub: o ? `${o} ${pMatch(o)} у каталозі · уся історія` : 'у каталозі матчу між ними нема · уся історія', href: '#vs-' + R.pair.join('~'), pair: 1 }] : []),
    ...R.m.slice(0, 3).map(row), ...R.s.slice(0, R.m.length ? 2 : 3).map(row)];
  const more = [R.m.length && `${R.m.length} ${pMatch(R.m.length)}`, R.s.length && `${R.s.length} ${pSeg(R.s.length)}`].filter(Boolean).join(' · ');
  if (R.n > 1) out.push({ kind: 'Пошук', ic: 'tv', label: 'Усі результати', sub: more, q });
  return out;
}
function sgRender() {
  const box = $('sugg'), q = search.value.trim();
  if (!q || !$('topbar').classList.contains('searching')) { box.hidden = true; return; }
  const all = sgFind(q), ln = sgLines(q), room = Math.max(ln.length ? 3 : 8, 8 - ln.length), eps = all.filter(x => x.ep).slice(0, Math.min(3, room - 1));
  const rest = [...all.filter(x => !x.ep).slice(0, room - eps.length), ...eps];
  sgList = ln.length && ln[0].pair ? [...ln, ...rest] : [...rest, ...ln];
  sgOn = -1; box.hidden = false;
  if (!sgList.length) { box.innerHTML = `<div class="sugg-empty">Нічого не знайшлося — натисни Enter, щоб шукати у випусках</div>`; return; }
  const ql = normQ(q);
  const hl = t => { const i = normQ(t).indexOf(ql); return i >= 0 && t.length === normQ(t).length ? esc(t.slice(0, i)) + '<mark>' + esc(t.slice(i, i + ql.length)) + '</mark>' + esc(t.slice(i + ql.length)) : esc(t); };
  box.innerHTML = sgList.map((it, i) => `<a class="sg" data-sg="${i}"${it.href ? ` href="${esc(it.href)}"` : ''}><span class="sg-ic">${icon(it.ic, it.icc)}${it.img ? `<img src="${esc(it.img)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}</span>
    <span><b>${hl(it.label)}</b>${it.sub ? `<small>${esc(it.sub)}</small>` : ''}</span><span class="sg-k">${it.kind}</span></a>`).join('');
}
function sgGo(it) {
  if (!it) return;
  if (it.href) { sClose(true); location.hash = it.href; return; }
  if (it.place) { sClose(true); rPlaces.clear(); rTitles.clear(); rPlaces.add(it.place); rCat = 'Усі'; $('rSearch').value = ''; location.hash = '#roster'; window.scrollTo(0, 0); return; }
  if (it.cat) { sClose(true); activeCat = it.cat; activeYear = ALL_YEARS; activeName = null; vq = ''; location.hash = videosHash(); render(); window.scrollTo(0, 0); return; }
  if (it.q) { search.value = it.q; $('sugg').hidden = true; vq = it.q; showAll = false; activeCat = 'Усі'; activeYear = ALL_YEARS; if (tab !== 'videos' || sOver()) location.hash = videosHash(); render(); sClose(false); window.scrollTo(0, 0); }
}
search.addEventListener('input', sgRender); search.addEventListener('input', gcSearch);
$('sugg').addEventListener('pointerdown', e => e.preventDefault());       // не губимо фокус поля
$('sugg').addEventListener('click', e => { const a = e.target.closest('[data-sg]'); if (!a) return; e.preventDefault(); sgGo(sgList[+a.dataset.sg]); });
search.addEventListener('keydown', e => {
  if (e.key === 'Enter' && sOver() && sgOn < 0 && search.value.trim()) { e.preventDefault(); e.stopImmediatePropagation(); const q = search.value.trim(); search.blur(); sgGo({ q }); return; }
  const box = $('sugg'); if (box.hidden || !sgList.length) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sgOn = (sgOn + (e.key === 'ArrowDown' ? 1 : -1) + sgList.length) % sgList.length;
    box.querySelectorAll('.sg').forEach((a, i) => a.classList.toggle('on', i === sgOn)); box.querySelector('.sg.on')?.scrollIntoView({ block: 'nearest' }); }
  else if (e.key === 'Enter' && (sgOn >= 0 || champQuery(search.value) || (tab === 'home' || tab === 'videos') && !lineFind(search.value).n && !VIDEOS.some(v => qMatch(videoHay(v), search.value)))) { e.preventDefault(); e.stopImmediatePropagation(); sgGo(sgList[Math.max(0, sgOn)]); }   // нічого не вибрано й випусків нема — перша підказка
}, true);
new MutationObserver(() => { if (!$('topbar').classList.contains('searching')) $('sugg').hidden = true; }).observe($('topbar'), { attributes: true, attributeFilter: ['class'] });

/* ---------- Без емодзі: відомі значки → SVG-іконки, решта емодзі прибирається; «1️⃣» → номер у рамці ---------- */
const IC_P = {
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  star: '<path fill="currentColor" stroke="none" d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/>',
  flame: '<path d="M12 22c4 0 7-2.7 7-7 0-4-3-6.5-4-9.5-.6 2.5-2 3.8-3.5 4.5C11 7 10 4.5 8.5 2.5 8 7 5 9.5 5 14.5 5 19 8 22 12 22z"/>',
  check: '<path d="M4 12.5l5 5L20 6.5"/>',
  'eye-off': '<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c5 0 9 4.5 10 7-.4 1-1.2 2.3-2.4 3.5M6.6 6.6C4.4 8 2.8 10.2 2 12c1 2.5 5 7 10 7 1.8 0 3.4-.5 4.8-1.3M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  swords: '<path d="M14.5 17.5L3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2M9.5 10.5L14 6l3-3h4v4l-3 3-4.5 4.5M5 14l4 4M7 21l-2-2-2 2"/>',
  maximize: '<path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5"/>',
  minimize: '<path d="M8 3v5H3M16 3v5h5M21 16h-5v5M3 16h5v5"/>',
  megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h3l7 4V6L7 10H4a1 1 0 0 0-1 1zM17 9a3 3 0 0 1 0 6M7 14l1.5 5h2.5l-1-5"/>',
  heart: '<path fill="currentColor" stroke="none" d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.7 3.3 5 7 5c2 0 3.5 1.2 5 3 1.5-1.8 3-3 5-3 3.7 0 5.8 3.7 4.5 6.8C19.5 16.4 12 21 12 21z"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0 5 5l2.1-2.1a6 6 0 0 1-7.9 7.9L7 23 1 17l6-6.9a6 6 0 0 1 7.9-7.9z"/>',
  tv: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 3l4 4 4-4"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 7M18 20a6 6 0 0 0-2.5-5"/>',
  ticket: '<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 7v10"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  medal: '<path d="M8 2l3 7M16 2l-3 7"/><circle cx="12" cy="15" r="6"/>',
  candle: '<path d="M9 10h6v12H9zM12 7c1.2-1 1.2-2.5 0-4.5-1.2 2-1.2 3.5 0 4.5z"/>',
  cake: '<path d="M4 21h16v-8H4zM4 16.5c2 1.5 4 1.5 6 0s4-1.5 6 0 2.8 1 4 0M12 13V9M12 6.5c.9-.8.9-1.8 0-3.2-.9 1.4-.9 2.4 0 3.2z"/>',
  clapper: '<rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M3 9l1.5-5h15L21 9M8.5 4l2 5M14.5 4l2 5"/>',
  stadium: '<path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  film: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  dot: '<circle cx="12" cy="12" r="5" fill="currentColor" stroke="none"/>',
  landmark: '<path d="M3 21h18M4 10h16M12 3l8 5H4zM6 10v8M10 10v8M14 10v8M18 10v8"/>',
  crown: '<path d="M3 19h18M3 7l4.5 5L12 5l4.5 7L21 7l-2 9H5z"/>',
  type: '<path d="M3 18l4-12 4 12M4.5 14h5M14 7h6l-6 11h6"/>',
  ruler: '<path d="M3 17L17 3l4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2"/>',
  scale: '<path d="M12 3v18M7 21h10M4 7h16M6 7l-3 6a3 3 0 0 0 6 0zM18 7l-3 6a3 3 0 0 0 6 0z"/>',
  tag: '<path d="M3 12V3h9l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  pin: '<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  'arrows-v': '<path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4"/>',
  'arrows-h': '<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5zM4 19.5A1.5 1.5 0 0 0 5.5 21H20v-3"/>',
  pencil: '<path d="M4 20h4L20 8l-4-4L4 16zM14 6l4 4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>',
  'thumbs-down': '<path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H6.7a2 2 0 0 0-2 1.7l-1.4 9a2 2 0 0 0 2 2.3zM17 2h3v11h-3"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  'trend-up': '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  'trend-down': '<path d="M3 7l6 6 4-4 8 8M15 17h6v-6"/>',
  hourglass: '<path d="M6 2h12M6 22h12M7 2v4l5 6 5-6V2M7 22v-4l5-6 5 6v4"/>',
  sprout: '<path d="M12 22V11M12 11C12 6.5 8.5 4 4 4c0 4.5 3.5 7 8 7zM12 13.5c0-4 3-6.5 8-6.5 0 4-3 6.5-8 6.5z"/>',
  clipboard: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4V2h6v2"/>',
  alert: '<path d="M12 3l10 18H2zM12 10v5M12 18v.01"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  save: '<path d="M5 3h11l5 5v13H3V3zM7 3v6h9M7 21v-7h10v7"/>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2"/>',
  logout: '<path d="M9 21H5V3h4M16 17l5-5-5-5M21 12H9"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>',
  file: '<path d="M14 2H6v20h12V6zM14 2v4h4M9 13h6M9 17h6"/>',
  download: '<path d="M12 3v13M7 11l5 5 5-5M4 21h16"/>',
  play: '<path fill="currentColor" stroke="none" d="M7 4l13 8-13 8z"/>',
  external: '<path d="M7 17L17 7M8 7h9v9"/>',
  skull: '<path d="M12 3a8 8 0 0 0-5 14.2V21h10v-3.8A8 8 0 0 0 12 3z"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14a5 5 0 0 0 8 0M9 9.5v.01M15 9.5v.01"/>',
  zap: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  bookmark: '<path d="M6 3h12v18l-6-4.5L6 21z"/>',
  shuffle: '<path d="M3 6h4l10 12h4M3 18h4l3-3.6M14 9.6L17 6h4M18 3l3 3-3 3M18 15l3 3-3 3"/>',
  back: '<path d="M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3"/>',
};
const EMO_IC = {
  '🏆': 'trophy gold', '⭐': 'star gold', '★': 'star', '🌟': 'star gold', '🔥': 'flame fire', '✅': 'check ok', '🙈': 'eye-off', '⚙': 'sliders', '⚔': 'swords',
  '🗗': 'minimize', '⛶': 'maximize', '📢': 'megaphone mega', '📣': 'megaphone mega', '💛': 'heart heart', '🛠': 'wrench', '👁': 'eye', '🆓': 'tag free',
  '📼': 'film', '🎞': 'film', '📺': 'tv', '🎙': 'mic', '🎤': 'mic', '🧔': 'user', '👩': 'user', '👥': 'users', '👬': 'users', '👭': 'users', '🎟': 'ticket gold',
  '🗑': 'trash bad', '🥇': 'medal gold', '🥈': 'medal silver', '🥉': 'medal bronze', '🏅': 'medal', '🕯': 'candle', '🎂': 'cake', '🎬': 'clapper',
  '🏟': 'stadium', '📅': 'calendar', '🆕': 'sparkle new', '🟢': 'dot ok', '🏛': 'landmark', '👑': 'crown gold', '🔤': 'type', '📏': 'ruler', '⚖': 'scale',
  '🏷': 'tag', '🔀': 'shuffle', '📍': 'pin', '↕': 'arrows-v', '↔': 'arrows-h', '⏱': 'clock', '📖': 'book', '✏': 'pencil', '➕': 'plus', '🎖': 'award gold',
  '💩': 'thumbs-down bad', '📊': 'chart', '📈': 'trend-up ok', '📉': 'trend-down bad', '👴': 'hourglass', '👶': 'sprout', '📋': 'clipboard', '⚠': 'alert warn',
  '⏳': 'hourglass', '❌': 'x bad', '💾': 'save', '📜': 'history', '🚪': 'logout', '🔐': 'lock', '🔓': 'unlock', '🧾': 'file', '⬇': 'download', '▶': 'play',
  '↗': 'external', '💀': 'skull', '😇': 'sparkle', '😈': 'zap', '😱': 'zap', '😬': 'alert', '🤣': 'smile', '🔙': 'back', '🔖': 'bookmark',
};
function icon(name, cls) { return `<svg class="ic${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC_P[name] || ''}</svg>`; }
const EMO_RE = /([0-9#*])\uFE0F?\u20E3|🔟|★|[\u{1F1E6}-\u{1F1FF}]{2}|\p{Extended_Pictographic}(?:\uFE0F|[\u{1F3FB}-\u{1F3FF}]|\u200D\p{Extended_Pictographic}\uFE0F?)*\uFE0F?/gu;
const EMO_TEST = /\p{Extended_Pictographic}|★|\u20E3|[\u{1F1E6}-\u{1F1FF}]/u;
const EMO_SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'svg', 'SVG', 'CODE']);
function emoHTML(m, d) {
  if (d) return `<span class="numb">${d}</span>`;
  if (m === '🔟') return '<span class="numb">10</span>';
  const base = m.replace(/[\uFE0F\u200D\u{1F3FB}-\u{1F3FF}]/gu, '');
  const k = EMO_IC[base] || EMO_IC[[...base][0]];
  if (!k) return '';
  const [n, c] = k.split(' '); return icon(n, c);
}
function deEmojiNode(t) {
  const txt = t.nodeValue, p = t.parentNode;
  if (!p || !EMO_TEST.test(txt)) return;
  if (p.nodeName === 'OPTION' || p.nodeName === 'TITLE') { t.nodeValue = txt.replace(EMO_RE, '').replace(/\s{2,}/g, ' ').trim(); return; }
  EMO_RE.lastIndex = 0;
  let html = '', last = 0;
  for (const m of txt.matchAll(EMO_RE)) { html += esc(txt.slice(last, m.index)) + emoHTML(m[0], m[1]); last = m.index + m[0].length; }
  html = (html + esc(txt.slice(last))).replace(/^ (?=<svg)|(?<=^)\s+(?=\S)/, '');
  const span = document.createElement('span'); span.innerHTML = html.replace(/ {2,}/g, ' ');
  const frag = document.createDocumentFragment(); while (span.firstChild) frag.appendChild(span.firstChild);
  p.replaceChild(frag, t);
}
function deEmoji(root) {
  if (!root) return;
  if (root.nodeType === 3) return deEmojiNode(root);
  if (root.nodeType !== 1 || EMO_SKIP.has(root.nodeName) || root.closest && root.closest('svg')) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => { for (let e = n.parentNode; e && e !== root.parentNode; e = e.parentNode) if (EMO_SKIP.has(e.nodeName)) return NodeFilter.FILTER_REJECT; return EMO_TEST.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP; } });
  const list = []; while (w.nextNode()) list.push(w.currentNode);
  list.forEach(deEmojiNode);
}
deEmoji(document.body);
new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') deEmojiNode(m.target); else m.addedNodes.forEach(deEmoji); } })
  .observe(document.body, { childList: true, subtree: true, characterData: true });
// підказки (title) теж без емодзі
document.addEventListener('mouseover', e => { const el = e.target.closest && e.target.closest('[title]'); if (el && EMO_TEST.test(el.title)) el.title = el.title.replace(EMO_RE, '').trim(); });

/* Фото й посилання не тягнуться: під час перетягування видно адресу на GitHub. Довгий натиск на телефоні меню з адресою теж не відкриває;
   на ПК меню правої кнопки на фото й посиланнях — теж (26.12.2026: «Open image in new tab» показувало адресу). Виділений текст і поля не чіпаємо */
document.addEventListener('dragstart', e => { const t = e.target; if (t.nodeType === 1 && t.closest('a, img') && !t.closest('[draggable="true"]')) e.preventDefault(); });
document.addEventListener('contextmenu', e => { const t = e.target; if (t.closest && t.closest('a, img, .poster, .photo-bg, .wp-photo, .t-big') && !t.closest('input, textarea, [contenteditable]')) e.preventDefault(); });
/* ПК: під час наведення браузер пише внизу адресу посилання (github.io). Поки мишка на внутрішньому посиланні — воно без href; на сам натиск (і коліщатком) href повертається, тож усе відкривається як завжди */
{ let cur = null, href = '';
  const back = () => { if (cur) { cur.setAttribute('href', href); cur.classList.remove('nl'); cur = null; } };
  const hide = a => { back(); const h = a.getAttribute('href'); if (!h || a.origin !== location.origin) return; cur = a; href = h; a.classList.add('nl'); a.removeAttribute('href'); };
  addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const a = e.target.closest && e.target.closest('a'); if (a !== cur || !a) a ? hide(a) : back(); }, true);
  document.documentElement.addEventListener('pointerleave', back);
  let mid = null;   // коліщатко: без href браузер на натисканні вмикає прокрутку, тож адреса потрібна вже тоді
  addEventListener('pointerdown', e => { if (e.button === 1 && cur) { mid = cur; back(); } }, true);
  ['click', 'auxclick'].forEach(t => addEventListener(t, () => { const a = cur || mid; mid = null; if (!a) return; back(); setTimeout(() => { if (!cur && a.isConnected && a.matches(':hover')) hide(a); }, 0); }, true));
}

/* ПК: рядки-вкладки (фільтри, роки, «Цей день») гортаються коліщатком миші та перетягуванням */
(function hScroll() {
  const SEL = '.filters, .td-list, .tb-nav, .row4';
  const can = el => el && el.scrollWidth > el.clientWidth + 2;
  document.addEventListener('wheel', e => {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const el = e.target.closest && e.target.closest(SEL);
    if (!can(el)) return;
    const max = el.scrollWidth - el.clientWidth;
    if ((e.deltaY < 0 && el.scrollLeft <= 0) || (e.deltaY > 0 && el.scrollLeft >= max - 1)) return;   // на краю — гортаємо сторінку
    el.scrollLeft += e.deltaY * (e.deltaMode === 1 ? 30 : 1);
    e.preventDefault();
  }, { passive: false });
  let drag = null;
  document.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = e.target.closest && e.target.closest(SEL);
    if (can(el)) drag = { el, x: e.clientX, left: el.scrollLeft, moved: false };
  });
  document.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 5) { drag.moved = true; drag.el.classList.add('dragging'); }
    if (drag.moved) drag.el.scrollLeft = drag.left - dx;
  });
  document.addEventListener('pointerup', () => { if (drag) { const d = drag; setTimeout(() => d.el.classList.remove('dragging'), 0); if (d.moved) window._hsMoved = Date.now(); } drag = null; });
  // після перетягування не «клацаємо» по вкладці, на якій відпустили мишу
  document.addEventListener('click', e => { if (window._hsMoved && Date.now() - window._hsMoved < 80) { e.stopPropagation(); e.preventDefault(); } }, true);
})();
