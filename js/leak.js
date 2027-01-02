/* «Засвітка»: світло кольору відкритого шоу, поява карток і кнопка вимкнення внизу. Стилі — кінець css/style.css, картинки — posters/site/leak.
   Стан бере з app.js (tab, activeCat, VIDEOS, WRESTLERS…); якщо чогось нема — лишається темно-червоне світло. */
(() => {
  const R = document.documentElement, $q = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)'), on = () => R.dataset.look === 'leak', lite = matchMedia('(max-width: 600px), (pointer: coarse) and (max-height: 600px)');
  // [колір світла r,g,b, бік: l — зліва, r — справа, b — з обох]
  const T = { home: ['178,16,18', 'l'], Raw: ['226,26,22', 'l'], SmackDown: ['44,146,240', 'r'], 'Безкоштовно': ['26,168,88', 'r'], PLE: ['136,52,236', 'b'], NXT: ['236,158,16', 'l'],
    AEW: ['158,164,176', 'r'], 'Класика': ['222,98,18', 'l'], legend: ['236,168,44', 'l'], hof: ['128,48,214', 'l'], super: ['240,16,66', 'l'], star: ['22,166,190', 'l'], retro: ['44,84,255', 'l'], green: ['34,122,90', 'l'], 'Спецвипуски': ['230,92,36', 'b'], 'Lucha Underground': ['214,34,84', 'r'], roster: ['168,14,20', 'r'], ratings: ['190,20,18', 'l'] };
  document.body.insertAdjacentHTML('beforeend', '<div class="lk-fx" aria-hidden="true"><div class="lk-side lk-sl"><u></u></div><div class="lk-side lk-sr"><u></u></div><div class="lk-film"></div><div class="lk-burn"><u></u></div></div><div class="lk-top" aria-hidden="true"></div>');
  // телефон: верхня смуга — поверх стрічки, картки заходять під неї, а поки гортаєш, жар під нею розгоряється. ПК — смуга на фоні, за картками
  const burn = $q('.lk-burn'), topL = $q('.lk-top'), place = () => (lite.matches ? topL : $q('.lk-fx')).append(burn); place(); lite.addEventListener('change', place);
  let hotT = 0; document.addEventListener('scroll', e => { if (!lite.matches || e.target !== document && e.target !== detail) return; topL.classList.toggle('over', e.target === detail && detail.scrollTop > 120); if (!hotT) topL.classList.add('hot'); clearTimeout(hotT); hotT = setTimeout(() => { hotT = 0; topL.classList.remove('hot'); }, 160); }, { passive: true, capture: true });
  const byBrand = b => T[b] ? b : /легенд/i.test(b || '') ? 'legend' : /зала слави/i.test(b || '') ? 'hof' : /суперзірка/i.test(b || '') ? 'super' : /зірка/i.test(b || '') ? 'star' : null;   // порядок — як у lookTag (app.js)
  function page() {   // що видно у списку під відкритою карткою
    if (tab === 'videos') return T[activeCat] ? activeCat : 'home';
    if (tab === 'roster') { const c = $q('#rFilters .chip.active'); return byBrand(c && c.textContent.trim()) || 'roster'; }
    if (tab === 'ratings') return kSec === 'champs' && T[kChOrg] ? kChOrg : 'ratings';
    return 'home';
  }
  function open() {   // бренд відкритого випуску чи рестлера
    if (!detail.classList.contains('open')) return null;
    let h = location.hash, m; try { h = decodeURIComponent(h); } catch (e) {}
    if ((m = h.match(/^#(?:pv-[^-]+-[amp]|sv-[^-]+|v)-(.+)$/))) { const v = VIDEOS.find(x => x._id === m[1]); return v ? T[v.category] ? v.category : byBrand((v.categories || [])[0]) || page() : null; }
    if ((m = h.match(/^#(?:p|best)-([^-]+)/) || h.match(/^#w-(.+)$/))) { const p = PEOPLE[aliasLow(m[1])], w = p && WRESTLERS[WKEY[p.low]]; return byBrand(w && w.brand) || p && plainLook(p) || 'home'; }
    return null;
  }
  let cur = '', base = '', raf = 0, late = 0;
  let away = false; const still = () => R.classList.toggle('lk-still', away);
  try { tg.onEvent('deactivated', () => { away = true; still(); }); tg.onEvent('activated', () => { away = false; still(); }); } catch (e) {}   // Telegram: застосунок згорнуто
  function sweep(t) {
    if (!on() || calm.matches) return;
    document.querySelectorAll('.lk-sweep').forEach(x => x.remove());
    const d = document.createElement('div'); d.setAttribute('aria-hidden', 'true'); d.className = 'lk-sweep' + (t[1] === 'r' ? ' rev' : ''); d.innerHTML = '<u></u>'; document.body.append(d); R.classList.add('lk-still');   // фон на телефоні стоїть, поки йде смуга
    d.addEventListener('animationend', e => { if (e.animationName === 'lkHold') { d.remove(); if (!$q('.lk-sweep')) still(); } });
  }
  function apply() {
    raf = 0; let b, k; try { b = page(); k = open() || b; } catch (e) { b = k = 'home'; }
    const pageKey = tab + '|' + b, moved = base && pageKey !== base && !detail.classList.contains('open'); base = pageKey;
    if (k !== cur) { cur = k; const t = T[k]; R.style.setProperty('--lk', t[0]); R.dataset.side = t[1]; R.dataset.light = k; }
    if (moved) { if (lite.matches) { cancelAnimationFrame(late); late = requestAnimationFrame(() => { late = requestAnimationFrame(() => sweep(T[k])); }); } else sweep(T[k]); }   // телефон: смуга рушає, коли нову вкладку вже намальовано
    document.querySelectorAll('.hb-tile').forEach(x => { if (x._g) return; x._g = 1; const n = (x.querySelector('.hb-name') || x).textContent.trim().toLowerCase(), g = Object.keys(T).find(z => n.startsWith(z.toLowerCase())); if (g) x.style.setProperty('--glow', T[g][0]); });
  }
  // телефон: сторінка відкривається нерухомо, а спалах — окремий шар поверх неї. Один раз на адресу, а не за кожного перемальовування тієї самої сторінки
  let shown = null;
  function flash() {
    const h = detail.classList.contains('open') ? location.hash : null; if (h === shown) return; shown = h;
    if (h === null || !on() || calm.matches || !lite.matches || detail.querySelector('.panel.still')) return;
    let t = T.home; try { t = T[open() || page()]; } catch (e) {}
    document.querySelectorAll('.lk-flash').forEach(x => x.remove());
    const d = document.createElement('div'); d.setAttribute('aria-hidden', 'true'); d.className = 'lk-flash' + (t[1] === 'r' ? ' rev' : ''); d.style.setProperty('--f', t[0]); d.addEventListener('animationend', () => d.remove()); document.body.append(d);
  }
  const ask = () => { raf = raf || requestAnimationFrame(apply); };
  // «Випуски», зміна бренду: старі картки гаснуть услід за світлом, на його піку міняється список (draw), нові з'являються, поки смуга сходить.
  // false — світло не міняється або ефекти вимкнено: список міняє сам app.js, одразу. Кілька натисків поспіль — одна заміна, після останнього
  const PEAK = () => lite.matches ? 380 : 620, lightOf = c => T[c] ? c : 'home', along = e => { const r = e.getBoundingClientRect(), x = Math.min(1, Math.max(0, (r.left + r.width / 2) / innerWidth)); return dir === 'r' ? 1 - x : x; };
  const fade = e => { if (lite.matches || e.matches('.lk-out, .lk-w')) return; const r = e.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return; e.classList.remove('lk-a'); e.style.setProperty('--d', Math.round(along(e) * (lite.matches ? 160 : 240)) + 'ms'); e.classList.add('lk-out'); };
  let swapT = 0, tabT = 0, fresh = false, dir = 'l';
  window.lkSwap = (box, from, to, draw) => {
    if (!on() || calm.matches || document.hidden || !swapT && lightOf(from) === lightOf(to)) return false;
    dir = T[lightOf(to)][1]; box.querySelectorAll('.item, .sf, .sec-h, .section-h, .mon, .reel-a, .y-nav').forEach(fade);
    clearTimeout(swapT); swapT = setTimeout(() => { swapT = 0; draw(); fresh = true; scan(); fresh = false; }, PEAK()); ask();
    return true;
  };
  window.lkSwap.cancel = () => { clearTimeout(swapT); swapT = 0; };
  /* Вкладки на ПК (Головна, Випуски, Рестлери, Рейтинги; 26.12.2026) — так само: усе видиме на старій гасне за світлом, на піку draw показує нову.
     over — поверх старої щойно була відкрита сторінка: стару не показуємо зовсім. cancel — вкладку вже міняє хтось інший, без ефекту */
  const parts = (e, out = []) => { if (e.matches(SEL) || !e.querySelector(SEL)) out.push(e); else [...e.children].forEach(x => parts(x, out)); return out; };
  const panes = () => [...document.querySelectorAll('.pane:not([hidden])')], tidy = () => { document.querySelectorAll('.pane').forEach(p => { p.style.visibility = ''; }); document.querySelectorAll('.pane.lk-out, .pane .lk-out').forEach(e => e.classList.remove('lk-out')); };
  window.lkTab = (over, draw) => {
    if (!window.lkTab.ok()) return false;
    window.lkSwap.cancel(); dir = T[page()][1];
    if (over) panes().forEach(p => { p.style.visibility = 'hidden'; }); else panes().flatMap(p => parts(p)).forEach(fade);
    clearTimeout(tabT); tabT = setTimeout(() => {
      tabT = 0; tidy(); draw(); const P = panes(); P.forEach(p => p.querySelectorAll(SEL).forEach(e => { e._lk = 0; e.classList.remove('lk-a'); })); fresh = true; scan(); fresh = false;
      P.flatMap(p => parts(p)).forEach(e => { if (e.matches(SEL)) return; const r = e.getBoundingClientRect(); if (!r.width || r.top > innerHeight) return;
        e.style.setProperty('--d', Math.round(along(e) * 320) + 'ms'); e.classList.add('lk-a'); e.addEventListener('animationend', function f(ev) { if (ev.target === e) { e.classList.remove('lk-a'); e.removeEventListener('animationend', f); } }); });
    }, PEAK()); ask();
    return true;
  };
  window.lkTab.ok = () => on() && !calm.matches && !document.hidden && innerWidth > 600;
  window.lkTab.cancel = () => { if (tabT) { clearTimeout(tabT); tabT = 0; tidy(); } };
  // картки з'являються, коли до них догортали
  const SEL = '.hb-tile, .sf, .item, .hc-i, .sch-i, .td-item, .sec-h, .section-h, .k-list li, .roster > *, .pt-i, .pt-y';
  let seen = new Set(), n = 0, t0 = 0;
  const key = e => e.className.split(' ')[0] + (e.closest('.pane, #detail') || {}).id + e.textContent.slice(0, 70);
  const io = new IntersectionObserver(es => es.forEach(x => {
    if (!x.isIntersecting) return; const e = x.target, now = performance.now(); io.unobserve(e); if (now - t0 > 120) n = 0; t0 = now;
    e.style.setProperty('--d', (e._sw ? Math.round(along(e) * 320) : Math.min(n++, 14) * 45) + 'ms'); e.classList.replace('lk-w', 'lk-a');
    e.addEventListener('animationend', ev => { if (ev.target === e) e.classList.remove('lk-a'); });
  }), { rootMargin: '0px 0px -20px' });
  function scan() {
    if (!on() || calm.matches || lite.matches) return;   // телефон: картки видно одразу
    document.querySelectorAll(SEL).forEach(e => { if (e._lk) return; e._lk = 1; const k = key(e); if (seen.has(k) && !fresh) return; seen.add(k); e._sw = fresh; e.classList.add('lk-w'); io.observe(e); });
  }
  // кнопка внизу сторінки: вимикає оформлення й рух, вибір запам'ятовується
  $('footer').insertAdjacentHTML('beforeend', '<div class="lk-off"><button type="button"></button></div>');
  const off = $q('.lk-off button'), mark = () => { off.textContent = on() ? 'Вимкнути ефекти' : 'Увімкнути ефекти'; };
  off.addEventListener('click', () => {
    const v = on() ? 'off' : 'leak'; if (v === 'off') delete R.dataset.look; else R.dataset.look = v; try { localStorage.setItem('look', v); } catch (e) {} mark();
    seen = new Set(); document.querySelectorAll('.lk-w').forEach(x => { io.unobserve(x); x.classList.remove('lk-w'); }); document.querySelectorAll(SEL).forEach(x => { x._lk = 0; }); scan();
  });
  addEventListener('hashchange', ask); addEventListener('click', () => setTimeout(ask, 0));
  new MutationObserver(ask).observe($q('main'), { childList: true, subtree: true }); new MutationObserver(() => { flash(); ask(); }).observe(detail, { attributes: true, attributeFilter: ['class'], childList: true });
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  // пил і верхня смуга стрибають в один такт, як кадри плівки
  try { const A = document.getAnimations(), f = k => A.find(x => x.animationName === k), d = f('lkDust') || f('lkDustS'), b = f('lkBurn'); if (d && b) b.startTime = d.startTime = document.timeline.currentTime; } catch (e) {}
  mark(); apply(); scan();
})();
