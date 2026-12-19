// Onglet Coran : lecture hors ligne (www/quran.json), reprise, objectif de khatma, signets, recherche, écoute verset par verset
// ctx : { store, esc, svg, render, ramStart(), today(), addDays(), arDigits(), frDay(date) }
const RECS = [['ar.alafasy', 'Mishary Alafasy'], ['ar.husary', 'Mahmoud Al-Husary'], ['ar.minshawi', 'Muhammad Al-Minshawi']];
const AUDIO = (rec, gid) => `https://cdn.islamic.network/quran/audio/128/${rec}/${gid}.mp3`;
const BISM = 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ';

export function createCoran(ctx) {
  const { store, esc, svg } = ctx;
  const Q = Object.assign({ pos: null, kp: null, goal: null, log: null, bm: [], tr: true, fs: 27, rec: RECS[0][0], mode: 'lire', list: 's', rd: false }, store.get('quran', {}));
  const save = () => store.set('quran', { pos: Q.pos, kp: Q.kp, goal: Q.goal, log: Q.log, bm: Q.bm, tr: Q.tr, fs: Q.fs, rec: Q.rec, mode: Q.mode, list: Q.list, rd: Q.rd });
  const V = { view: 'home', rs: 1, ra: 1, q: '', sel: null, goalOpen: false, err: null, auto: false, flash: null };
  let D = null, OFF = null, loadingP = null;
  const A = { el: null, nxt: null, s: 0, a: 0, on: false, err: null };

  // ---------- données ----------
  function load() {
    if (D || loadingP) return loadingP;
    loadingP = fetch('quran.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((j) => {
      D = j; OFF = [0]; for (const s of D.S) OFF.push(OFF[OFF.length - 1] + s[4].length);
      if (!Q.kp) { Q.kp = Q.pos ? page(Q.pos.s, Q.pos.a) : 1; save(); }
      ctx.render();
    }).catch(() => { V.err = 'Le texte du Coran est introuvable dans cette version de l\'application.'; loadingP = null; ctx.render(); });
    return loadingP;
  }
  const gid = (s, a) => OFF[s - 1] + a;
  const fromGid = (g) => { let s = 1; while (s < 114 && OFF[s] < g) s++; return { s, a: g - OFF[s - 1] }; };
  const findIn = (L, g) => { let lo = 0, hi = L.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (L[m] <= g) lo = m; else hi = m - 1; } return lo + 1; };
  const page = (s, a) => findIn(D.P, gid(s, a));
  const juz = (s, a) => findIn(D.J, gid(s, a));
  const sur = (s) => D.S[s - 1];
  const norm = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ٰٟۖ-ۭـ]/g, '').replace(/[ٱأإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/['’\-]/g, '');

  // ---------- journal du jour (pages lues) et objectif ----------
  function log() {
    const t = ctx.today();
    if (!Q.log || Q.log.date !== t) { Q.log = { date: t, pages: [], startPage: kpage() }; save(); }
    return Q.log;
  }
  // page de la khatma : avance seulement en lisant la page suivante (ouvrir Ya-Sin ou Al-Kahf ne la change pas)
  const kpage = () => Q.kp || (Q.pos && D ? page(Q.pos.s, Q.pos.a) : 1);
  const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
  function goalInfo() {
    if (!Q.goal || !D) return null;
    const L = log(), left = daysBetween(ctx.today(), Q.goal.end) + 1;
    if (kpage() >= 604) return { done: true };
    if (left <= 0) return { over: true };
    const per = Math.max(1, Math.ceil((604 - L.startPage + 1) / left));
    return { per, left, todayN: L.pages.length };
  }
  function goalOptions() {
    const t = ctx.today(), O = [], rs = ctx.ramStart();
    if (rs) { const n = daysBetween(t, rs); if (n > 3) O.push(['ram', `Avant le Ramadan`, `${n} jours`, ctx.addDays(rs, -1)]); }
    O.push(['30', 'En 30 jours', 'environ 20 pages par jour', ctx.addDays(t, 29)], ['60', 'En 60 jours', 'environ 10 pages par jour', ctx.addDays(t, 59)], ['120', 'En 4 mois', 'environ 5 pages par jour', ctx.addDays(t, 119)]);
    return O;
  }

  // ---------- écrans ----------
  function view() {
    if (V.err) return `<div class="top"><h1 class="h1">Coran</h1></div><div class="empty">${esc(V.err)}</div>`;
    if (!D) { load(); return `<div class="top"><h1 class="h1">Coran</h1></div><div class="empty" style="padding-top:120px">Ouverture du Coran…</div>`; }
    // Reprise automatique : le fidèle retrouve le verset où il s'était arrêté (même après avoir fermé l'application)
    if (V.view === 'home' && !V.auto && Q.rd && Q.pos && D.S[Q.pos.s - 1]) { V.auto = true; V.view = 'read'; V.rs = Q.pos.s; V.ra = Q.pos.a; V.scrollTo = Q.pos.a; V.flash = Q.pos.a; }
    V.auto = true;
    return V.view === 'read' ? reader() : home();
  }
  function home() {
    const p = Q.pos, gi = goalInfo();
    let o = `<div class="top"><div class="row sb"><div><h1 class="h1">Coran</h1><div class="mut t12">Disponible hors ligne · 604 pages</div></div><div class="qseg"><button class="${Q.mode === 'lire' ? 'on' : ''}" data-act="qmode" data-v="lire">${svg('book', 16)} Lire</button><button class="${Q.mode === 'ecouter' ? 'on' : ''}" data-act="qmode" data-v="ecouter">${svg('head', 16)} Écouter</button></div></div></div>`;
    if (Q.mode === 'ecouter') o += `<div class="card pad14 mt10"><div class="lbl">Récitateur</div><div class="chips mt8">${RECS.map(([k, n]) => `<button class="pill sm ${Q.rec === k ? 'on' : ''}" data-act="qrec" data-v="${k}">${esc(n)}</button>`).join('')}</div><div class="mut t12 mt8">Touchez une sourate pour l'écouter. L'écoute demande une connexion internet.</div></div>`;
    if (p) {
      const S = sur(p.s), pg = page(p.s, p.a), kp = kpage(), pct = Math.max(1, Math.round(kp / 604 * 100)), kst = fromGid(D.P[kp - 1]), away = Math.abs(kp - pg) > 2;
      o += `<div class="card qres mt10"><button class="row sb w100 tl" data-act="qopen" data-s="${p.s}" data-a="${p.a}"><div class="mw0"><div class="mut t12">Reprendre</div><div class="t20 b5">${esc(S[1])} · v. ${p.a}</div><div class="mut t12">Page ${pg} · Juz ${juz(p.s, p.a)}</div></div><div class="qarn">${esc(S[0])}</div></button>
      <div class="qbar"><b style="width:${pct}%"></b></div><div class="row sb">${away ? `<button class="mut t12 tl" data-act="qopen" data-s="${kst.s}" data-a="${kst.a}">Khatma : ${pct} % · <span class="g">page ${kp} ›</span></button>` : `<span class="mut t12">Khatma : ${pct} %</span>`}<button class="qgo" data-act="qopen" data-s="${p.s}" data-a="${p.a}">${Q.mode === 'ecouter' ? 'Écouter' : 'Continuer'}</button></div></div>`;
    } else o += `<button class="card qres mt10 row sb tl" data-act="qopen" data-s="1" data-a="1"><div><div class="mut t12">Commencer la lecture</div><div class="t20 b5">Al-Fatiha</div><div class="mut t12">Page 1 · Juz 1</div></div><div class="qarn">الفاتحة</div></button>`;
    o += `<button class="card pad14 mt10 row g10 tl w100" data-act="qgoal">${svg('target', 22, 'var(--t)')}<div class="f1">${gi && gi.per ? `<div class="t14 b5">Objectif : finir ${esc(Q.goal.label || '')}</div><div class="mut t12">${gi.per} page${gi.per > 1 ? 's' : ''} par jour · ${gi.left} jour${gi.left > 1 ? 's' : ''} restant${gi.left > 1 ? 's' : ''}</div>` : gi && gi.done ? '<div class="t14 b5">Khatma terminée</div><div class="mut t12">Qu\'Allah l\'accepte. Touchez pour un nouvel objectif.</div>' : gi && gi.over ? '<div class="t14 b5">Objectif dépassé</div><div class="mut t12">Touchez pour choisir un nouvel objectif.</div>' : '<div class="t14 b5">Fixer un objectif de khatma</div><div class="mut t12">Finir le Coran avant une date, page par page</div>'}</div>${gi && gi.per ? `<div class="g t20 b5">${Math.min(gi.todayN, 999)}/${gi.per}</div>` : '<span class="g">›</span>'}</button>`;
    if (V.goalOpen) o += `<div class="card pad14 mt8">${goalOptions().map(([k, l, s, end]) => `<button class="row sb w100 tl qopt" data-act="qsetgoal" data-v="${k}" data-end="${end}"><div><div class="t14">${l}</div><div class="mut t12">${s}</div></div><span class="g">›</span></button>`).join('')}${Q.goal ? '<button class="row w100 tl qopt" data-act="qsetgoal" data-v="none"><div class="t14" style="color:#ff9f8a">Retirer l\'objectif</div></button>' : ''}</div>`;
    o += `<div class="sbox">${svg('search', 18, '#a9b8dc')}<input id="qq" placeholder="Sourate, verset (2:255), mot…" value="${esc(V.q)}" autocomplete="off" enterkeyhint="search"></div>`;
    o += `<div id="qlist">${listHtml()}</div>`;
    return o;
  }
  function listHtml() {
    const q = V.q.trim();
    if (q) return searchHtml(q);
    let o = `<div class="seg">${[['s', 'Sourates'], ['j', 'Juz'], ['b', 'Signets']].map(([k, l]) => `<button data-act="qlist" data-v="${k}" class="${Q.list === k ? 'on' : ''}">${l}</button>`).join('')}</div>`;
    if (Q.list === 'j') o += `<div class="card qlst mt10">${D.J.map((g, i) => { const { s, a } = fromGid(g); return `<button class="qrow" data-act="qopen" data-s="${s}" data-a="${a}"><span class="qnum">${i + 1}</span><div class="f1 mw0 tl"><div class="t15">Juz ${i + 1}</div><div class="mut t12">${esc(sur(s)[1])} ${s}:${a} · page ${page(s, a)}</div></div><span class="qarn sm">${esc(sur(s)[0])}</span></button>`; }).join('')}</div>`;
    else if (Q.list === 'b') o += Q.bm.length ? `<div class="card qlst mt10">${Q.bm.map((b) => `<button class="qrow" data-act="qopen" data-s="${b.s}" data-a="${b.a}">${svg('bookmark', 20, 'var(--g)')}<div class="f1 mw0 tl"><div class="t15">${esc(sur(b.s)[1])} · v. ${b.a}</div><div class="mut t12 ell">${esc(sur(b.s)[4][b.a - 1][1])}</div></div></button>`).join('')}</div>` : '<div class="empty">Aucun signet. Touchez un verset pendant la lecture pour l\'ajouter.</div>';
    else o += `<div class="card qlst mt10">${D.S.map((S, i) => surRow(i + 1)).join('')}</div>`;
    return o;
  }
  const surRow = (s) => { const S = sur(s); return `<button class="qrow" data-act="qopen" data-s="${s}" data-a="1"><span class="qnum">${s}</span><div class="f1 mw0 tl"><div class="t15">${esc(S[1])}</div><div class="mut t12">${esc(S[2])} · ${S[4].length} versets · ${S[3] ? 'Mecquoise' : 'Médinoise'}</div></div><span class="qarn sm">${esc(S[0])}</span></button>`; };
  function searchHtml(q) {
    const m = /^(\d{1,3})\s*[:.\s]\s*(\d{1,3})$/.exec(q);
    if (m) { const s = +m[1], a = +m[2]; if (s >= 1 && s <= 114 && a >= 1 && a <= sur(s)[4].length) return `<div class="card qlst mt10">${verseHit(s, a)}</div>`; return '<div class="empty">Ce verset n\'existe pas.</div>'; }
    if (/^\d{1,3}$/.test(q)) { const s = +q; return s >= 1 && s <= 114 ? `<div class="card qlst mt10">${surRow(s)}</div>` : '<div class="empty">Il y a 114 sourates.</div>'; }
    const n = norm(q), surs = [];
    D.S.forEach((S, i) => { if (norm(S[1]).includes(n) || norm(S[2]).includes(n) || norm(S[0]).includes(n)) surs.push(i + 1); });
    let o = surs.length ? `<div class="lbl mt16">Sourates</div><div class="card qlst mt8">${surs.slice(0, 10).map(surRow).join('')}</div>` : '';
    if (n.length >= 3) {
      const hits = []; let total = 0;
      for (let s = 1; s <= 114 && total < 400; s++) sur(s)[4].forEach((v, i) => { if (norm(v[1]).includes(n) || norm(v[0]).includes(n)) { total++; if (hits.length < 40) hits.push([s, i + 1]); } });
      if (hits.length) o += `<div class="lbl mt16">Versets · ${total >= 400 ? '400+' : total}</div><div class="card qlst mt8">${hits.map(([s, a]) => verseHit(s, a)).join('')}</div>`;
    }
    return o || '<div class="empty">Aucun résultat.</div>';
  }
  const verseHit = (s, a) => `<button class="qrow" data-act="qopen" data-s="${s}" data-a="${a}"><span class="qnum">${s}:${a}</span><div class="f1 mw0 tl"><div class="t14">${esc(sur(s)[1])}</div><div class="mut t12 clamp3">${esc(sur(s)[4][a - 1][1])}</div></div></button>`;

  function reader() {
    const s = V.rs, S = sur(s);
    let o = `<header class="hdr qhdr"><button class="ib" data-act="qback">${svg('back')}</button><div class="f1 mw0"><div class="t17 b5 ell">${esc(S[1])}</div><div class="mut t12" id="qpgi">Page ${page(s, V.ra)} · Juz ${juz(s, V.ra)}</div></div><button class="ib" data-act="qfs" aria-label="Taille du texte"><span class="t15 b5">Aa</span></button><button class="ib ${Q.tr ? '' : 'dim'}" data-act="qtr" aria-label="Traduction"><span class="t13 b5">FR</span></button><button class="ib" data-act="qplay" data-s="${s}" data-a="1" aria-label="Écouter">${svg(A.on && A.s === s ? 'pause' : 'play', 22)}</button></header>`;
    o += `<div class="card qhead"><div class="qcal">${esc(S[0])}</div><div class="mut t13">${esc(S[2])} · ${S[4].length} versets · ${S[3] ? 'Mecquoise' : 'Médinoise'}</div></div>`;
    if (s !== 1 && s !== 9) o += `<div class="qbism">${BISM}</div>`;
    let lastPg = 0;
    S[4].forEach((v, i) => {
      const a = i + 1, pg = page(s, a);
      if (pg !== lastPg) { if (lastPg) o += `<div class="qpg"><span>Page ${pg} · Juz ${juz(s, a)}</span></div>`; lastPg = pg; }
      const bm = Q.bm.some((b) => b.s === s && b.a === a);
      o += `<div class="qv ${A.on && A.s === s && A.a === a ? 'play' : ''}" id="qv${s}-${a}" data-qv="${s}:${a}" data-pg="${pg}" data-act="qsel"><div class="qar" style="font-size:${Q.fs}px">${esc(v[0])} <span class="qn">﴿${ctx.arDigits(a)}﴾</span>${bm ? ` <span class="qbm">${svg('bookmark', 14, 'var(--g)')}</span>` : ''}</div>${Q.tr ? `<div class="qfr"><b>${a}.</b> ${esc(v[1])}</div>` : ''}</div>`;
    });
    o += `<div class="row g8 mt16">${s > 1 ? `<button class="btn ghost f1" data-act="qopen" data-s="${s - 1}" data-a="1">‹ ${esc(sur(s - 1)[1])}</button>` : ''}${s < 114 ? `<button class="btn f1" data-act="qopen" data-s="${s + 1}" data-a="1">${esc(sur(s + 1)[1])} ›</button>` : ''}</div><div class="mut t11 mt16 ctr" style="line-height:1.5">${esc(D.src)}</div>`;
    return o;
  }
  function selBar(s, a) {
    const bm = Q.bm.some((b) => b.s === s && b.a === a);
    return `<div class="qsel" id="qselbar"><button data-act="qbm" data-s="${s}" data-a="${a}">${svg('bookmark', 18)} ${bm ? 'Retirer le signet' : 'Signet'}</button><button data-act="qplay" data-s="${s}" data-a="${a}">${svg('play', 18)} Écouter d'ici</button><button data-act="qshare" data-s="${s}" data-a="${a}">${svg('share', 18)} Partager</button></div>`;
  }

  // ---------- suivi de lecture (défilement) ----------
  let scT = null;
  function track() {
    const sc = document.getElementById('scr'); if (!sc) return;
    const top = sc.getBoundingClientRect().top + 70, bot = window.innerHeight - 80;
    const els = sc.querySelectorAll('.qv'); let first = null; const L = log(); let ch = false;
    const kp0 = kpage();
    for (const el of els) { const r = el.getBoundingClientRect(); if (r.bottom < top) continue; if (r.top > bot) break; if (!first) first = el; const pg = +el.dataset.pg; if (!L.pages.includes(pg)) { L.pages.push(pg); ch = true; } if (pg > kpage() && pg <= kp0 + 2) { Q.kp = pg; ch = true; } }
    if (first) { const [s, a] = first.dataset.qv.split(':').map(Number); if (!Q.pos || Q.pos.s !== s || Q.pos.a !== a) { Q.pos = { s, a, t: Date.now() }; ch = true; const pi = document.getElementById('qpgi'); if (pi) pi.textContent = `Page ${page(s, a)} · Juz ${juz(s, a)}`; } }
    if (ch) save();
  }
  function afterRender() {
    if (!D) return;
    const qq = document.getElementById('qq');
    if (qq) { let t = null; qq.addEventListener('input', () => { V.q = qq.value; clearTimeout(t); t = setTimeout(() => { const el = document.getElementById('qlist'); if (el) el.innerHTML = listHtml(); }, 250); }); }
    if (V.view !== 'read') return;
    const sc = document.getElementById('scr'); if (!sc) return;
    const target = V.scrollTo || (Q.pos && Q.pos.s === V.rs ? Q.pos.a : null), flash = V.flash;
    V.scrollTo = null; V.flash = null;
    let moved = false;
    if (target) {
      goVerse(sc, V.rs, target);
      // le texte arabe (police Amiri Quran) peut finir de charger après : on recale tant que le fidèle n'a pas bougé
      const again = () => { if (!moved && document.getElementById('scr') === sc) goVerse(sc, V.rs, target); };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
      setTimeout(again, 300); setTimeout(again, 900);
      if (flash) showResume(V.rs, flash);
    }
    const mark = () => { moved = true; };
    sc.addEventListener('touchstart', mark, { passive: true, once: true }); sc.addEventListener('wheel', mark, { passive: true, once: true });
    sc.addEventListener('scroll', () => { clearTimeout(scT); scT = setTimeout(track, 350); }, { passive: true });
    setTimeout(track, 1200);
  }
  // place le verset juste sous l'en-tête du lecteur
  function goVerse(sc, s, a) {
    const el = document.getElementById(`qv${s}-${a}`); if (!el) return;
    if (a <= 1) { sc.scrollTop = 0; return; }
    const h = document.querySelector('.qhdr'), hh = h ? h.getBoundingClientRect().bottom - sc.getBoundingClientRect().top : 64;
    sc.scrollTop += el.getBoundingClientRect().top - sc.getBoundingClientRect().top - hh - 6;
  }
  // repère doré sur le verset retrouvé + petit message « Reprise »
  function showResume(s, a) {
    const el = document.getElementById(`qv${s}-${a}`); if (el) { el.classList.add('qresume'); setTimeout(() => el.classList.remove('qresume'), 4000); }
    let t = document.getElementById('qtoast'); if (t) t.remove();
    t = document.createElement('div'); t.id = 'qtoast'; t.className = 'qtoast';
    t.innerHTML = `${svg('bookmark', 16, 'var(--g)')}<span>Reprise · <b>${esc(sur(s)[1])}</b>, verset ${a}</span>`;
    document.body.appendChild(t); setTimeout(() => t.classList.add('out'), 2800); setTimeout(() => t.remove(), 3400);
  }
  function open(s, a) { V.view = 'read'; V.rs = s; V.ra = a; V.scrollTo = a; V.sel = null; Q.rd = true; save(); if (Q.mode === 'ecouter') play(s, a, true); ctx.render(); }

  // ---------- écoute ----------
  function mark() {
    document.querySelectorAll('.qv.play').forEach((e) => e.classList.remove('play'));
    if (!A.on) return;
    const el = document.getElementById(`qv${A.s}-${A.a}`); if (el) { el.classList.add('play'); if (V.view === 'read' && V.rs === A.s) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    const mp = document.getElementById('qmini'); if (mp) mp.outerHTML = mini();
  }
  function play(s, a, silent) {
    stop(true); A.s = s; A.a = a; A.on = true; A.err = null;
    const go = () => {
      const g = gid(A.s, A.a); A.el = new Audio(AUDIO(Q.rec, g));
      A.el.onended = () => { if (!A.on) return; if (A.a < sur(A.s)[4].length) { A.a++; go(); mark(); } else stop(); };
      A.el.onerror = () => { A.err = 'Écoute impossible : vérifiez la connexion internet.'; stop(); };
      A.el.play().catch(() => {});
      if (g < 6236) { A.nxt = new Audio(AUDIO(Q.rec, g + 1)); A.nxt.preload = 'auto'; }
    };
    go(); if (!silent) { mark(); refreshChrome(); }
  }
  function stop(keep) { A.on = false; try { if (A.el) { A.el.onended = null; A.el.onerror = null; A.el.pause(); } } catch {} A.el = null; A.nxt = null; if (!keep) { mark(); refreshChrome(); } }
  function toggle() { if (!A.el) return; if (A.el.paused) A.el.play().catch(() => {}); else A.el.pause(); refreshChrome(); }
  function refreshChrome() { const mp = document.getElementById('qmini'); const html = mini(); if (mp) mp.outerHTML = html; else if (html) { const t = document.querySelector('.tab'); if (t) t.insertAdjacentHTML('beforebegin', html); } const pb = document.querySelector('.qhdr [data-act="qplay"]'); if (pb) pb.innerHTML = svg(A.on && A.s === V.rs ? 'pause' : 'play', 22); }
  function mini() {
    if (A.err) { const e = A.err; setTimeout(() => { if (A.err === e) { A.err = null; refreshChrome(); } }, 5000); return `<div class="qmini" id="qmini"><div class="f1 t13">${esc(e)}</div></div>`; }
    if (!A.on || !D) return '';
    const paused = A.el && A.el.paused;
    return `<div class="qmini" id="qmini"><button class="ib" data-act="qtoggle">${svg(paused ? 'play' : 'pause', 22)}</button><button class="f1 mw0 tl" data-act="qopen" data-s="${A.s}" data-a="${A.a}"><div class="t14 b5 ell">${esc(sur(A.s)[1])} · v. ${A.a}</div><div class="mut t12 ell">${esc((RECS.find((r) => r[0] === Q.rec) || RECS[0])[1])}</div></button><button class="ib" data-act="qstop" aria-label="Arrêter">${svg('x', 20)}</button></div>`;
  }

  // ---------- actions ----------
  function act(a, t) {
    const S = +t.dataset.s, AY = +t.dataset.a;
    switch (a) {
      case 'qmode': Q.mode = t.dataset.v; save(); ctx.render(); return true;
      case 'qrec': Q.rec = t.dataset.v; save(); if (A.on) play(A.s, A.a); ctx.render(); return true;
      case 'qlist': Q.list = t.dataset.v; save(); { const el = document.getElementById('qlist'); if (el) el.innerHTML = listHtml(); } return true;
      case 'qopen': if (V.view === 'read' && V.rs === S) { V.ra = AY; const el = document.getElementById(`qv${S}-${AY}`); if (el) el.scrollIntoView({ block: 'start' }); if (Q.mode === 'ecouter' && !A.on) play(S, AY); return true; } open(S, AY); return true;
      case 'qback': track(); Q.rd = false; save(); V.view = 'home'; V.sel = null; ctx.render(); return true;
      case 'qgoal': V.goalOpen = !V.goalOpen; ctx.render(); return true;
      case 'qsetgoal': {
        const k = t.dataset.v, gi0 = goalInfo();
        if (k === 'none') Q.goal = null;
        else { if (gi0 && gi0.done) Q.kp = 1; Q.goal = { end: t.dataset.end, label: k === 'ram' ? 'avant le Ramadan' : 'le ' + ctx.frDay(t.dataset.end) }; const L = log(); L.startPage = kpage(); }
        V.goalOpen = false; save(); ctx.render(); return true;
      }
      case 'qfs': Q.fs = Q.fs >= 35 ? 22 : Q.fs + 4; save(); document.querySelectorAll('.qar').forEach((e) => { e.style.fontSize = Q.fs + 'px'; }); return true;
      case 'qtr': { Q.tr = !Q.tr; save(); const sc = document.getElementById('scr'), y = sc ? sc.scrollTop : 0, first = Q.pos; ctx.render(); if (first && first.s === V.rs) { V.scrollTo = first.a; afterRender(); } else if (sc) document.getElementById('scr').scrollTop = y; return true; }
      case 'qsel': {
        const old = document.getElementById('qselbar'); const [s, ay] = t.dataset.qv.split(':').map(Number);
        if (old) old.remove();
        if (V.sel === t.dataset.qv) { V.sel = null; return true; }
        V.sel = t.dataset.qv; t.insertAdjacentHTML('afterend', selBar(s, ay)); return true;
      }
      case 'qbm': {
        const i = Q.bm.findIndex((b) => b.s === S && b.a === AY);
        if (i >= 0) Q.bm.splice(i, 1); else Q.bm.unshift({ s: S, a: AY, t: Date.now() });
        save(); V.sel = null; const sc = document.getElementById('scr'), y = sc ? sc.scrollTop : 0; ctx.render(); const s2 = document.getElementById('scr'); if (s2) s2.scrollTop = y; return true;
      }
      case 'qshare': { const v = sur(S)[4][AY - 1], txt = `${v[0]}\n\n« ${v[1]} »\n— ${sur(S)[1]} (${S}:${AY})\n\nApplication Nidaa`; if (navigator.share) navigator.share({ text: txt }).catch(() => {}); else ctx.open('https://wa.me/?text=' + encodeURIComponent(txt)); return true; }
      case 'qplay': if (A.on && A.s === S && (t.closest('.qhdr'))) { stop(); return true; } play(S, AY); { const b = document.getElementById('qselbar'); if (b) b.remove(); V.sel = null; } return true;
      case 'qtoggle': toggle(); return true;
      case 'qstop': stop(); return true;
    }
    return false;
  }
  function back() { if (V.view === 'read') { track(); Q.rd = false; save(); V.view = 'home'; V.sel = null; ctx.render(); return true; } return false; }
  // sauvegarde immédiate quand l'application passe en arrière-plan ou se ferme
  const flush = () => { if (V.view === 'read' && D) { clearTimeout(scT); track(); } };
  document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
  window.addEventListener('pagehide', flush);
  return { view, act, afterRender, mini, back, load };
}
