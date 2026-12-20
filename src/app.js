import * as E from './engine.js';
import * as API from './api.js';
import * as N from './native.js';
import { createCoran } from './coran.js';
import { createAzkar } from './azkar.js';
import { setLang } from './i18n.js';
import { injectStyles } from './style-v11.js';
import L from 'leaflet';

const S = API.store, $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const JOURS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
const JAR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const SERV = { women_space: 'Salle femmes', accessible: 'Accès PMR', parking: 'Parking', ablutions: "Salle d'ablutions", classes: 'Cours', library: 'Bibliothèque', funeral: 'Prière mortuaire', quran_school: 'École coranique', iftar: 'Iftar' };

const st = {
  tab: 'home', sub: null, main: S.get('main', null), favs: S.get('favs', []), m: null, days: null,
  timesView: 'day', evFilter: 'all', notif: S.get('notif', {}), tasbih: S.get('tasbih', 0), heading: null, pos: S.get('pos', null),
  search: { q: '', list: S.get('lastSearch', []), loading: false }, detail: null, monthOff: 0, ramPreview: S.get('ramPreview', false), ramOdd: false,
  theme: S.get('theme', 'nuit'), lang: S.get('lang', 'fr'), lay: ((v) => (v === 'liste' ? 'ligne' : v))(S.get('lay2', 'ligne')), layOpen: false, kMode: 'compass', hdRaw: [], kOk: false,
};
const THEMES = [['nuit', 'Nuit', '#16225a'], ['emeraude', 'Émeraude', '#1d6b55'], ['bordeaux', 'Bordeaux', '#7a2440'], ['amethyste', 'Améthyste', '#5a2c86']];

// ---------- icônes ----------
const LOGO = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 64 64"><path d="M20 4l7 11H13z" fill="#e9b955"/><rect x="14" y="15" width="12" height="44" rx="1.5" fill="#e9b955"/><rect x="18" y="24" width="4" height="9" rx="2" fill="#0b1430"/><g fill="none" stroke="#4fb3a6" stroke-width="3.2" stroke-linecap="round"><path d="M34 26a9 9 0 0 1 0 14"/><path d="M40 20a17 17 0 0 1 0 26"/><path d="M46 14a25 25 0 0 1 0 38" opacity=".7"/></g></svg>`;
function pic(k, s, c = '#e9b955') {
  const rays = (cx, cy, r1, r2, a0, a1, n) => { let q = ''; for (let i = 0; i < n; i++) { const a = (a0 + (a1 - a0) * i / (n - 1)) * Math.PI / 180; q += `<line x1="${cx + r1 * Math.cos(a)}" y1="${cy + r1 * Math.sin(a)}" x2="${cx + r2 * Math.cos(a)}" y2="${cy + r2 * Math.sin(a)}"/>`; } return q; };
  const o = { fajr: `<path d="M22 58a20 20 0 0 1 40 0" fill="${c}"/>${rays(42, 58, 26, 34, -160, -20, 5)}<line x1="8" y1="64" x2="76" y2="64"/>`, shuruq: `<path d="M24 56a18 18 0 0 1 36 0" fill="${c}"/>${rays(42, 56, 24, 34, -180, 0, 7)}<line x1="6" y1="62" x2="78" y2="62"/>`, dhuhr: `<circle cx="42" cy="40" r="15" fill="${c}"/>${rays(42, 40, 22, 32, 0, 315, 8)}`, asr: `<circle cx="42" cy="44" r="14" fill="${c}"/>${rays(42, 44, 21, 30, -180, 0, 7)}`, maghrib: `<path d="M26 58a16 16 0 0 1 32 0" fill="${c}"/>${rays(42, 58, 22, 30, -170, -10, 5)}<line x1="6" y1="64" x2="78" y2="64"/>`, isha: `<path d="M50 14a28 28 0 1 0 22 42a22 22 0 1 1-22-42z" fill="${c}"/>` }[k];
  return `<svg width="${s}" height="${s}" viewBox="0 0 84 84" fill="none" stroke="${c}" stroke-width="3.6" stroke-linecap="round">${o}</svg>`;
}
const I = { home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>', ev: '<path d="M5 4h14v17l-7-4-7 4z"/>', map: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>', more: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M7 12h10"/>', bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>', belloff: '<path d="M6 16V11a6 6 0 0 1 9-5.2M18 11v5l2 2H4"/><path d="M10 20a2 2 0 0 0 4 0M3 3l18 18"/>', back: '<path d="M15 5l-7 7 7 7"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', loc: '<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>', star: '<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4 6.4 20.3l1.1-6.2L3 9.7l6.2-.9z"/>', route: '<path d="M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/><path d="M6 15V9a4 4 0 0 1 4-4h6M18 9v6a4 4 0 0 1-4 4H8"/>', heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>', compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>', beads: '<circle cx="12" cy="5" r="2"/><circle cx="17" cy="9" r="2"/><circle cx="17" cy="15" r="2"/><circle cx="7" cy="9" r="2"/><circle cx="7" cy="15" r="2"/><path d="M12 17v4"/>', moon: '<path d="M15 3a9 9 0 1 0 6 13A7 7 0 1 1 15 3z"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>', phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>', sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', book: '<path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5z"/><path d="M12 6v14"/>', head: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>', target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>', play: '<path d="M7 4l13 8-13 8z"/>', pause: '<path d="M7 4v16M17 4v16"/>', share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.9l7.6-3.8M8.2 13.1l7.6 3.8"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>', kaaba: '<path d="M4 8l8-4 8 4v10l-8 3-8-3z"/><path d="M4 8l8 3 8-3M12 11v10M4 11.5l8 3 8-3"/>', mosque: '<path d="M6 21V12a6 6 0 0 1 12 0v9z"/><path d="M12 6V3M3 21h18M10 21v-4a2 2 0 0 1 4 0v4"/>', refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>', check: '<path d="M5 12l5 5 9-10"/>', chev: '<path d="M9 5l7 7-7 7"/>' };
const svg = (k, s = 22, c = 'currentColor') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;
function moonPhase(d) { const r = 16, k = Math.cos(2 * Math.PI * ((d || 15) - 1) / 29.53), rx = Math.abs(k) * r, wax = (d || 15) <= 15; const p = wax ? `M20 4A16 16 0 0 1 20 36A${rx.toFixed(1)} 16 0 0 ${k > 0 ? 0 : 1} 20 4Z` : `M20 4A16 16 0 0 0 20 36A${rx.toFixed(1)} 16 0 0 ${k > 0 ? 1 : 0} 20 4Z`; return `<svg width="34" height="34" viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#e9b955" opacity=".16"/><path d="${p}" fill="#ffd98a"/></svg>`; }

// ---------- données ----------
const tz = () => (st.m && st.m.timezone) || 'Africa/Djibouti';
const today = () => E.ymd(new Date(), tz());
function frDate(date) { const [y, m, d] = date.split('-').map(Number); return { wd: JOURS[E.weekday(date)], wa: JAR[E.weekday(date)], txt: `${d} ${MOIS[m - 1]} ${y}`, d, m }; }
async function loadMain(force) {
  if (!st.main) return;
  const c = API.cached(st.main.slug);
  if (c && !st.m) { st.m = c; recompute(); render(); }
  if (!force && st.m && !st.m.offline && Date.now() - (st.m.fetchedAt || 0) < 5 * 60e3) return;
  try { st.m = await API.mosque(st.main.slug, E.addDays(today(), -1)); recompute(); render(); reschedule(); } catch { if (st.m) { st.m.offline = true; render(); } }
}
function recompute() { if (!st.m) return; st.days = E.computeDays(st.m, E.addDays(E.ymd(new Date(), tz()), -1), 62); }
function pushWidgets() {
  if (!st.m || !st.days) return;
  const im = imsakMin(), t0 = E.addDays(today(), -1);
  const days = st.days.filter((d) => d.date >= t0).slice(0, 40).map((d) => ({ date: d.date, t: d.times, iq: d.iqama, fri: !!d.friday, hd: d.hijri.day, hy: d.hijri.year, hAr: d.hijri.ar, ram: d.hijri.month === 9 || st.ramPreview, imsak: E.addMin(d.times.fajr, -im), tw: tarawih(d.date) }));
  N.widgets({ name: st.m.name, nameAr: st.m.nameAr || '', tz: tz(), days });
}
function reschedule() { pushWidgets(); N.schedule(st.m, st.days && st.days.filter((d) => d.date >= today()), st.notif, { imsakMin: imsakMin(), ramadan: (D) => D.hijri && D.hijri.month === 9 }); }
// ---------- Ramadan ----------
const hOff = () => (st.m && st.m.prayerConfig && st.m.prayerConfig.hijriOffsetDays) || 0;
const imsakMin = () => { const r = st.m && st.m.screenSettings && st.m.screenSettings.ramadan; const v = r && Number(r.imsakMin); return Number.isFinite(v) && v >= 0 && v <= 30 ? v : 10; };
const isRamadan = () => E.hijri(today(), hOff()).month === 9;
const ramOn = () => isRamadan() || st.ramPreview;
function ramStart() { const t = today(), h = E.hijri(t, hOff()); if (h.month === 9) return E.addDays(t, 1 - h.day); for (let i = 1; i < 400; i++) { const d = E.addDays(t, i), x = E.hijri(d, hOff()); if (x.month === 9 && x.day === 1) return d; } return null; }
function ramDays() {
  const s0 = ramStart(); if (!s0 || !st.m) return [];
  return E.computeDays(st.m, s0, 30).map((d) => st.days && st.days.find((x) => x.date === d.date) || d).filter((d) => d.hijri.month === 9);
}
function tarawih(date) {
  const L = (st.m && st.m.specialPrayers || []).filter((p) => /tarawi|تراويح/i.test((p.kind || '') + ' ' + (p.label || '')) && p.time).sort((a, b) => a.date.localeCompare(b.date));
  const ex = L.find((p) => p.date === date); if (ex) return ex.time;
  const prev = L.filter((p) => p.date <= date).pop(); return prev ? prev.time : null;
}
function setMain(m) { st.main = { slug: m.slug, name: m.name, nameAr: m.nameAr || null }; S.set('main', st.main); if (!st.favs.find((f) => f.slug === m.slug)) { st.favs.unshift(st.main); S.set('favs', st.favs); } st.m = null; st.days = null; st.tab = 'home'; st.sub = null; render(); loadMain(true); }

// ---------- écrans ----------
function tabbar() {
  const T = [['home', 'Horaires', 'clock'], ['coran', 'Coran', 'book'], ['azkar', 'Azkar', 'hands'], ['mosques', 'Mosquées', 'mosque'], ['qibla', 'Qibla', 'kaaba'], ['more', 'Réglages', 'gear']];
  const cur = ['times', 'events', 'ramadan'].includes(st.tab) ? 'home' : st.tab;
  // barre flottante : logo rond = Horaires, puis une pilule avec les icônes pleines
  const FI = {
    book: '<path d="M2.5 5.2c3.2-1 6.3-.6 8.8 1.2v14.1c-2.5-1.5-5.6-1.9-8.8-1.1z"/><path d="M21.5 5.2c-3.2-1-6.3-.6-8.8 1.2v14.1c2.5-1.5 5.6-1.9 8.8-1.1z"/>',
    mosque: '<path d="M12 2.5c.3 1 1.2 1.6 1.4 1.7C17 5.4 19.2 8.2 19.2 11.3H4.8c0-3.1 2.2-5.9 5.8-7.1.2-.1 1.1-.7 1.4-1.7z"/><path d="M3.8 12.6h16.4V21h-5.4v-3.8a2.8 2.8 0 0 0-5.6 0V21H3.8z"/>',
    kaaba: '<path d="M12 2.3l8 4.3-8 2.8-8-2.8z"/><path d="M3.4 7.9l7.9 2.8v11L3.4 19z"/><path d="M20.6 7.9l-7.9 2.8v11l7.9-2.7z"/>',
    hands: '<g><rect x="2.6" y="7.2" width="1.8" height="7" rx=".9"/><rect x="4.7" y="4.6" width="1.8" height="9" rx=".9"/><rect x="6.8" y="4" width="1.8" height="9.5" rx=".9"/><rect x="8.9" y="5.6" width="1.8" height="8" rx=".9"/><path d="M2.6 12.2h8.1v4.3c0 2.5-1.7 4.4-4.05 4.4S2.6 19 2.6 16.5z"/><path d="M10 14.2l1.5-3.4c.3-.7 1.3-.45 1.2.3l-.55 4.6z"/></g><g transform="matrix(-1 0 0 1 24 0)"><rect x="2.6" y="7.2" width="1.8" height="7" rx=".9"/><rect x="4.7" y="4.6" width="1.8" height="9" rx=".9"/><rect x="6.8" y="4" width="1.8" height="9.5" rx=".9"/><rect x="8.9" y="5.6" width="1.8" height="8" rx=".9"/><path d="M2.6 12.2h8.1v4.3c0 2.5-1.7 4.4-4.05 4.4S2.6 19 2.6 16.5z"/><path d="M10 14.2l1.5-3.4c.3-.7 1.3-.45 1.2.3l-.55 4.6z"/></g>',
    gear: '<path fill-rule="evenodd" d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.4 7.4 0 0 0-1.7-1L15 3.3h-4l-.4 2.6a7.4 7.4 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1c.5.4 1.1.7 1.7 1l.4 2.6h4l.4-2.6c.6-.3 1.2-.6 1.7-1l2.5 1 2-3.5zM12 15.4a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8z"/>',
  };
  const ic = (i) => `<svg width="27" height="27" viewBox="0 0 24 24" fill="currentColor">${FI[i === 'clock' ? 'book' : i]}</svg>`;
  return `<nav class="tab nv"><button data-tab="home" class="tlg ${cur === 'home' ? 'on' : ''}" aria-label="Horaires">${LOGO(40)}</button><div class="tpill">${T.slice(1).map(([k, l, i]) => `<button data-tab="${k}" class="${cur === k ? 'on' : ''}" aria-label="${l}">${ic(i)}<em>${l}</em><i></i></button>`).join('')}</div></nav>`;
}
function header(title, back) { return `<header class="hdr">${back ? `<button class="ib" data-act="back">${svg('back')}</button>` : ''}<h1>${esc(title)}</h1></header>`; }
function onboarding() {
  return `<div class="onb"><div class="onb-top">${LOGO(76)}<div class="brand">Nidaa</div><div class="ar g2" style="font-size:26px">نداء</div><p>Les horaires de prière <b>de votre mosquée</b>, ses annonces et ses événements.</p></div>
  <div class="card pad16"><div class="lbl">Choisissez votre mosquée</div>${searchBox()}<button class="btn ghost w100" data-act="near">${svg('loc', 18)} Autour de moi</button></div>
  <div id="res">${resultList(st.search.list)}</div></div>`;
}
function searchBox() { return `<div class="sbox">${svg('search', 18, '#a9b8dc')}<input id="q" placeholder="Nom, quartier, ville…" value="${esc(st.search.q)}" autocomplete="off" enterkeyhint="search"></div>`; }
// Coordonnées par défaut du back-office (centre de Djibouti) : la mosquée n'a pas encore été placée
const noPos = (m) => m && Math.abs(Number(m.latitude) - 11.588) < 1e-5 && Math.abs(Number(m.longitude) - 43.145) < 1e-5;
function resultList(list) {
  if (st.search.loading) return '<div class="empty">Recherche…</div>';
  if (st.search.error) return `<div class="empty">${esc(st.search.error)}</div>`;
  if (!list || !list.length) return '<div class="empty">Tapez le nom d\'une mosquée ou utilisez « Autour de moi ».</div>';
  return list.map((m) => { const fav = st.favs.some((f) => f.slug === m.slug), main = st.main && st.main.slug === m.slug; return `<div class="card mrow" data-act="open" data-slug="${esc(m.slug)}">${LOGO(34)}<div class="f1"><div class="t15">${esc(m.name)}${main ? ' <span class="chip sm">Principale</span>' : ''}</div><div class="mut t12">${esc([m.address || m.city, noPos(m) ? (m.distanceKm != null ? 'position à préciser' : null) : m.distanceKm != null ? (m.distanceKm < 1 ? Math.round(m.distanceKm * 1000) + ' m' : m.distanceKm.toFixed(1).replace('.', ',') + ' km') : null].filter(Boolean).join(' · '))}</div></div><button class="ib star ${fav ? 'on' : ''}" data-act="fav" data-slug="${esc(m.slug)}" data-name="${esc(m.name)}" data-namear="${esc(m.nameAr || '')}">${svg('star', 22, fav ? '#e9b955' : '#a9b8dc')}</button></div>`; }).join('');
}
function loading() { return `<div class="empty" style="padding-top:140px">${LOGO(56)}<div style="margin-top:14px">Chargement des horaires…</div></div>`; }
// barre d'avancement : du dernier adhan passé jusqu'à l'échéance affichée
function heroBar(now, nx) {
  if (!nx) return '';
  const z = tz(); let pa = null;
  for (const d of st.days) { if (d.date > nx.day.date) break; for (const k of E.PRAYERS) { const a = E.at(d.date, d.times[k], z); if (a <= now && (!pa || a > pa)) pa = a; } }
  const to = nx.phase === 'before' ? nx.adhan : nx.iqama, from = nx.phase === 'before' ? pa : nx.adhan;
  if (!from || to <= from) return '';
  return `<div class="hpg"><b style="width:${(Math.max(0, Math.min(1, (now - from) / (to - from))) * 100).toFixed(1)}%"></b></div>`;
}
const dansTxt = (ms) => { const m = Math.max(1, Math.ceil(ms / 60e3)); return m >= 60 ? `dans ${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` : `dans ${m} min`; };
const LAYI = {
  grid: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#e9b955"><rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2"/><rect x="13" y="3.5" width="7.5" height="7.5" rx="2"/><rect x="3.5" y="13" width="7.5" height="7.5" rx="2"/><rect x="13" y="13" width="7.5" height="7.5" rx="2"/></svg>',
  arche: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 21V11c0-4 3.5-6.5 7-8.5 3.5 2 7 4.5 7 8.5v10"/><path d="M3 21h18"/></svg>',
  cercle: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="3.5" r="1.6" fill="currentColor"/><circle cx="19.4" cy="16.2" r="1.6" fill="currentColor"/><circle cx="4.6" cy="16.2" r="1.6" fill="currentColor"/></svg>',
  ligne: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2" fill="currentColor"/><circle cx="4.5" cy="12" r="1.2" fill="currentColor"/><circle cx="4.5" cy="18" r="1.2" fill="currentColor"/></svg>',
};
function layMenu() {
  return `<div class="laym"><div class="lbl">Disposition</div>${[['ligne', 'Ligne du jour'], ['arche', 'Arche'], ['cercle', 'Cercle 360°']].map(([k, l]) => `<button class="${st.lay === k ? 'on' : ''}" data-act="lay" data-v="${k}"><span>${LAYI[k]}</span>${l}</button>`).join('')}</div>`;
}
// disposition « Cercle 360° » : la journée sur un cadran (midi en haut, minuit en bas)
function dial360(D, nx, now, nar, nfr, cd, jum) {
  const W = 354, H = 344, cx = W / 2, cy = 172, R = 112, z = tz();
  const min = (d) => { const p = new Intl.DateTimeFormat('en-GB', { timeZone: z, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(d).split(':'); return +p[0] * 60 + +p[1]; };
  const hm = (t) => { const [a, b] = t.split(':').map(Number); return a * 60 + b; };
  const P = (r, m) => { const a = Math.PI / 2 + (2 * Math.PI * m) / 1440; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
  const arc = (r, m0, m1) => { let d = (m1 - m0 + 1440) % 1440; const a = P(r, m0), b = P(r, m0 + d); return `M${a[0].toFixed(1)} ${a[1].toFixed(1)}A${r} ${r} 0 ${d > 720 ? 1 : 0} 1 ${b[0].toFixed(1)} ${b[1].toFixed(1)}`; };
  const nm = min(now);
  let prev = null; for (const k of E.PRAYERS) { const m = hm(D.times[k]); if (m <= nm) prev = m; }
  let g = `<svg class="d360" viewBox="0 0 ${W} ${H}" width="100%"><defs><linearGradient id="dg3" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a87a2c"/><stop offset="1" stop-color="#ffd98a"/></linearGradient><radialGradient id="dh3"><stop offset="0" stop-color="#2a4aa0" stop-opacity=".55"/><stop offset="1" stop-color="#0b1c46" stop-opacity="0"/></radialGradient></defs>`;
  g += `<circle cx="${cx}" cy="${cy}" r="${R - 6}" fill="url(#dh3)"/>`;
  for (let i = 0; i < 96; i++) { const big = i % 4 === 0, a = P(R + (big ? 9 : 10), i * 15), b = P(R + 14, i * 15); g += `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="#e9b955" stroke-opacity="${big ? 0.45 : 0.15}"/>`; }
  g += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(233,185,85,.25)"/>`;
  if (prev != null) g += `<path d="${arc(R, prev, nm)}" fill="none" stroke="url(#dg3)" stroke-width="3" stroke-linecap="round"/>`;
  for (const k of E.ORDER) {
    const m = hm(D.times[k]), p = P(R, m), l = P(R + 36, m), on = nx && nx.day.date === D.date && nx.key === k, past = m < nm && !on;
    g += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${on ? 6 : 4}" fill="${on ? '#ffd98a' : past ? '#e9b955' : '#0b1c46'}" stroke="#e9b955" stroke-width="1.5"/>`;
    g += `<text x="${l[0].toFixed(1)}" y="${(l[1] - 3).toFixed(1)}" text-anchor="middle" font-size="12.5" font-family="Amiri,serif" font-weight="700" fill="${on ? '#ffd98a' : past ? '#6f7da3' : '#c9d3ef'}">${k === 'dhuhr' && D.friday ? 'الجمعة' : E.NAMES[k].ar}</text><text x="${l[0].toFixed(1)}" y="${(l[1] + 12).toFixed(1)}" text-anchor="middle" font-size="12" fill="${on ? '#ffd98a' : past ? '#6f7da3' : '#fff'}">${D.times[k]}</text>`;
  }
  const n = P(R, nm); g += `<circle cx="${n[0].toFixed(1)}" cy="${n[1].toFixed(1)}" r="10" fill="#ffd98a" opacity=".25"/><circle cx="${n[0].toFixed(1)}" cy="${n[1].toFixed(1)}" r="4" fill="#fff6dc"/></svg>`;
  const iq = nx ? (jum ? `prière ${nx.day.iqama.dhuhr}` : `iqama ${nx.day.iqama[nx.key]}`) : '';
  return `<div class="w360">${g}<div class="c360"><div class="lbl">${nx && nx.phase === 'iqama' ? 'Iqama dans' : 'Prochaine prière'}</div><div class="cal">${nar}</div><div class="cd" id="cd">${E.fmtDur(cd)}</div><div class="mut t13">${nfr} ${nx ? (nx.phase === 'iqama' ? '' : nx.day.times[nx.key]) : ''} · ${iq}</div></div></div>`;
}
function home() {
  if (!st.m || !st.days) return loading();
  const now = new Date(), D = st.days.find((d) => d.date === today()), nx = E.nextPrayer(st.days, now, tz());
  const f = frDate(D.date), h = D.hijri;
  const jum = nx && nx.key === 'dhuhr' && nx.day.friday;
  const nar = nx ? (jum ? 'الجمعة' : E.NAMES[nx.key].ar) : '', nfr = nx ? (jum ? "Jumu'a" : E.NAMES[nx.key].fr) : '';
  const cd = nx ? (nx.phase === 'before' ? nx.adhan - now : nx.iqama - now) : 0;
  let o = `<div class="top"><div class="row g10 hrow"><div class="f1 mw0"><div class="t17 b5 hnm">${esc(st.m.name)}</div>${st.m.nameAr ? `<div class="ar g t17 hnm">${esc(st.m.nameAr)}</div>` : ''}</div><button class="ib ring ${st.layOpen ? 'on' : ''}" data-act="layp" aria-label="Disposition">${LAYI.grid}</button><button class="ib ring" data-tab="more" data-sub="notif">${svg('bell', 20, '#e9b955')}</button></div>${st.layOpen ? layMenu() : ''}
  <div class="dline"><span><b class="g">${f.wd}</b> ${f.txt}</span><span class="ar g2">${E.arDigits(h.day)} ${h.ar} ${E.arDigits(h.year)}</span></div>${st.m.offline ? '<div class="off">Hors ligne · horaires enregistrés</div>' : ''}</div>`;
  const heroA = `<div class="hero"><div class="lbl">${nx && nx.phase === 'iqama' ? 'Iqama dans' : 'Prochaine prière'}</div><div class="cal">${nar}</div><div class="t17">${nfr} · ${nx && nx.phase === 'iqama' ? 'iqama à' : 'adhan à'} <b class="g2">${nx ? (nx.phase === 'iqama' ? nx.day.iqama[nx.key] : nx.day.times[nx.key]) : ''}</b></div><div class="cd" id="cd">${E.fmtDur(cd)}</div>${heroBar(now, nx)}<div class="mut t13 hrem">${nx ? (jum ? `prière ${nx.day.iqama.dhuhr}` : `iqama ${nx.day.iqama[nx.key]}`) : ''}${st.notif[nx && nx.key] && st.notif[nx.key].on === false ? '' : ` · ${svg('bell', 13, '#e9b955')} rappel activé`}</div></div>`;
  const gridA = `<div class="grid3">${E.ORDER.map((k) => { const n = nx && nx.day.date === D.date && nx.key === k, past = !n && E.at(D.date, D.times[k], tz()) < now && !(nx && nx.day.date === D.date && E.ORDER.indexOf(k) > E.ORDER.indexOf(nx.key)); const j = k === 'dhuhr' && D.friday; return `<div class="card mini ${n ? 'now' : ''} ${past ? 'past' : ''}">${n ? '<span class="nxt">PROCHAINE</span>' : ''}${pic(k, 22)}<div class="ar t18">${j ? 'الجمعة' : E.NAMES[k].ar}</div><div class="tt t22">${D.times[k]}</div><div class="miq">${k === 'shuruq' ? 'lever du soleil' : (j ? 'prière ' : 'iqama ') + D.iqama[k]}</div></div>`; }).join('')}</div>`;
  const listA = () => { const past = (k) => E.at(D.date, D.times[k], tz()) < now && !(nx && nx.day.date === D.date && nx.key === k); const rem = nx && nx.day.date === D.date ? (nx.phase === 'before' ? dansTxt(nx.adhan - now) : 'iqama ' + dansTxt(nx.iqama - now)) : ''; return `<div class="lay-l">${E.ORDER.map((k) => prayerRow(D, k, { now: nx && nx.day.date === D.date ? nx.key : null, past, rem })).join('')}</div>`; };
  const jc = lgJumua(now);
  if (ramOn()) o += ramHome(D, now) + (st.lay === 'arche' || st.lay === 'cercle' ? gridA : lgList(D, nx, now));
  else if (st.lay === 'cercle') o += dial360(D, nx, now, nar, nfr, cd, jum);
  else if (st.lay === 'arche') o += heroA + gridA;
  else o += lgHero(nx, nar, nfr, cd, jum) + lgList(D, nx, now) + jc;
  if (st.lay !== 'ligne' || ramOn() || !jc) o += `<button class="card pad14 mt10 row sb tl w100" data-tab="times"><span class="row g10">${svg('cal', 20, '#e9b955')}<span class="t14">Horaires de la semaine et du mois</span></span><span class="g">›</span></button>`;
  if (ramOn()) o += `<button class="card pad14 mt8 row sb tl w100" data-tab="more" data-sub="ram"><span class="row g10">${svg('moon', 20, '#e9b955')}<span class="t14">Imsakiya du Ramadan</span></span><span class="g">›</span></button>`;
  const ev = events().filter((e) => e.date <= E.addDays(today(), 7)).slice(0, 3);
  o += `<div class="row sb mt16"><div class="lbl">Cette semaine</div><button class="lnk" data-tab="events">Tout voir</button></div>${ev.length ? ev.map(evCard).join('') : '<div class="card pad14 mut t13 mt8">Aucun événement cette semaine.</div>'}`;
  if (st.m.donationUrl) o += `<button class="card don mt12" data-act="don">${svg('heart', 22, '#e9b955')}<div class="f1"><div class="t15 b5">Soutenir la mosquée</div><div class="mut t12">Faire un don à ${esc(st.m.name)}</div></div><span class="g">›</span></button>`;
  return o;
}
// ---------- disposition « Ligne du jour » ----------
const two = (n) => String(n).padStart(2, '0');
// compte à rebours en heures/minutes (secondes seulement dans la dernière heure)
function lgDur(ms) {
  const t = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
  return h > 0 ? `<b>${h}</b><u>h</u><b>${two(m)}</b><u>min</u>` : `<b>${m}</b><u>min</u><b>${two(s)}</b><u>s</u>`;
}
function lgHero(nx, nar, nfr, cd, jum) {
  if (!nx) return '';
  const k = nx.key, iq = nx.phase === 'iqama', on = !st.notif[k] || st.notif[k].on !== false;
  return `<div class="lgh"><div class="lgh-l"><div class="lbl">${iq ? `<span>Iqama dans</span>` : `<span>Prochaine prière</span>`}</div><div class="lgh-cd" id="cd2">${lgDur(cd)}</div><div class="lgh-s"><span>adhan</span> <b>${nx.day.times[k]}</b> · <span>${jum ? 'prière' : 'iqama'}</span> <b>${nx.day.iqama[k]}</b></div><button class="lgh-r ${on ? '' : 'off'}" data-tab="more" data-sub="notif">${svg(on ? 'bell' : 'belloff', 14, on ? '#e9b955' : '#8f9bc2')}<span>${on ? 'Rappel activé' : 'Rappel désactivé'}</span></button></div><div class="lgh-w"><span class="cal">${nar}</span><span class="lgh-fr">${nfr}</span></div></div>`;
}
function lgList(D, nx, now) {
  const z = tz(), cur = nx && nx.day.date === D.date ? nx.key : null;
  const hm = new Intl.DateTimeFormat('fr-FR', { timeZone: z, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now);
  const here = `<div class="lgx"><span class="lgx-d"></span><span class="tt">${hm}</span><span>vous êtes ici</span></div>`;
  let o = '<div class="lgl">';
  for (const k of E.ORDER) {
    const n = cur === k, past = !n && E.at(D.date, D.times[k], z) < now, j = k === 'dhuhr' && D.friday;
    if (n) o += here;
    o += `<div class="lgr ${n ? 'lnx' : ''} ${past ? 'past' : ''} ${k === 'shuruq' ? 'sun' : ''}"><span class="lgr-d">${past ? '✓' : ''}</span><span class="lgr-i">${pic(k, 22)}</span><span class="lgr-n"><b>${j ? "Jumu'a" : E.NAMES[k].fr}</b><i class="ar">${j ? 'الجمعة' : E.NAMES[k].ar}</i></span><span class="lgr-t"><b class="tt">${D.times[k]}</b><small>${k === 'shuruq' ? 'lever du soleil' : (j ? 'prière ' : 'iqama ') + D.iqama[k]}</small></span></div>`;
  }
  if (!cur) o += here;
  return o + '</div>';
}
// carte du prochain Jumu'a (jusqu'à la fin de Asr le vendredi), ouvre les horaires
function lgJumua(now) {
  if (!st.days) return '';
  const z = tz(), F = st.days.find((d) => d.friday && d.date >= today() && E.at(d.date, d.times.asr, z) > now);
  if (!F) return '';
  const f = frDate(F.date), auj = F.date === today();
  return `<button class="card lgj w100 tl" data-tab="times"><span class="lgj-d"><small>${auj ? "AUJ." : 'VEN'}</small><b>${f.d}</b></span><span class="f1 mw0"><b class="t15">Jumu'a · <span>adhan</span> ${F.times.dhuhr}</b><span class="mut t13"><span>prière</span> ${F.iqama.dhuhr}</span></span><span class="lnk">Semaine ›</span></button>`;
}
function prayerRow(D, k, opts = {}) {
  const j = k === 'dhuhr' && D.friday, n = opts.now === k, past = opts.past && opts.past(k), on = !st.notif[k] || st.notif[k].on !== false;
  return `<div class="card prow ${n ? 'now' : ''} ${past ? 'past' : ''}"><div class="med">${pic(k, 24)}</div><div class="f1"><div class="t15 b5">${j ? "Jumu'a" : E.NAMES[k].fr}<span class="ar pnar">${j ? 'الجمعة' : E.NAMES[k].ar}</span></div><div class="acc t12">${k === 'shuruq' ? 'lever du soleil' : (j ? 'prière ' : 'iqama ') + D.iqama[k]}</div></div><div class="ptt"><div class="tt t32">${D.times[k]}</div>${n && opts.rem ? `<div class="pdans">${opts.rem}</div>` : ''}</div>${k === 'shuruq' ? '<span class="bw"></span>' : `<button class="ib bw" data-act="bell" data-k="${k}">${svg(on ? 'bell' : 'belloff', 20, on ? '#e9b955' : '#6f7da3')}</button>`}</div>`;
}
function times() {
  if (!st.m || !st.days) return loading();
  const v = st.timesView, now = new Date(), D = st.days.find((d) => d.date === today()), nx = E.nextPrayer(st.days, now, tz());
  let o = `<div class="top"><div class="row sb"><div class="row g8"><button class="ib" data-tab="home" aria-label="Retour">${svg('back')}</button><h1 class="h1">Horaires</h1></div><button class="pill" data-tab="mosques">${esc(st.m.name)} ▾</button></div><div class="seg">${[['day', "Aujourd'hui"], ['week', 'Semaine'], ['month', 'Mois']].map(([k, l]) => `<button data-act="tv" data-v="${k}" class="${v === k ? 'on' : ''}">${l}</button>`).join('')}</div></div>`;
  if (v === 'day') {
    const past = (k) => E.at(D.date, D.times[k], tz()) < now && !(nx && nx.day.date === D.date && nx.key === k);
    const rem = nx && nx.day.date === D.date ? (nx.phase === 'before' ? dansTxt(nx.adhan - now) : 'iqama ' + dansTxt(nx.iqama - now)) : '';
    o += E.ORDER.map((k) => prayerRow(D, k, { now: nx && nx.day.date === D.date ? nx.key : null, past, rem })).join('');
    const j = (st.m.jumua || [])[0], F = j && st.days.find((d) => d.friday && d.date >= D.date);
    if (j) o += `<div class="card pad14 row sb mt10"><div><div class="lbl">Jumu'a · ${F ? (F.date === D.date ? "aujourd'hui" : `ven. ${frDate(F.date).d} ${MOIS[frDate(F.date).m - 1].slice(0, 4)}.`) : 'vendredi'}</div><div class="t14 mt4">${F ? `Adhan <b>${F.times.dhuhr}</b> · prière <b class="g2">${F.iqama.dhuhr}</b>` : `Prière ${E.jumuaDelay(j)} min après l'adhan de Dhuhr`}</div></div><div class="ar g2 t24">الجمعة</div></div>`;
  } else if (v === 'week') {
    const days = st.days.filter((d) => d.date >= D.date).slice(0, 7);
    o += `<div class="card tbl"><div class="tr th"><span>Jour</span>${E.ORDER.map((k) => `<span class="ar">${E.NAMES[k].ar}</span>`).join('')}</div>${days.map((d) => { const f = frDate(d.date); return `<div class="tr ${d.date === D.date ? 'cur' : ''}"><span><b>${f.wd.slice(0, 3)}</b> ${f.d}</span>${E.ORDER.map((k) => `<span>${d.times[k]}</span>`).join('')}</div>`; }).join('')}</div><div class="mut t12 mt8 ctr">Iqama et Jumu'a dans la vue « Aujourd'hui ».</div>`;
  } else {
    const [y, m] = D.date.split('-').map(Number), base = new Date(Date.UTC(y, m - 1 + st.monthOff, 1, 12)), ym = `${base.getUTCFullYear()}-${String(base.getUTCMonth() + 1).padStart(2, '0')}`;
    const first = `${ym}-01`, n = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth() + 1, 0)).getUTCDate();
    const days = E.computeDays(st.m, first, n).map((d) => { const s = st.days.find((x) => x.date === d.date); return s || d; });
    o += `<div class="row sb mt8"><button class="ib" data-act="mo" data-d="-1">‹</button><div class="t17 b5">${MOIS[base.getUTCMonth()][0].toUpperCase() + MOIS[base.getUTCMonth()].slice(1)} ${base.getUTCFullYear()}</div><button class="ib" data-act="mo" data-d="1">›</button></div>
    <div class="card tbl"><div class="tr th"><span>Jour</span>${E.ORDER.map((k) => `<span class="ar">${E.NAMES[k].ar}</span>`).join('')}</div>${days.map((d) => `<div class="tr ${d.date === D.date ? 'cur' : ''} ${d.friday ? 'fri' : ''}"><span><b>${d.date.slice(8)}</b> <i class="ar">${E.arDigits(d.hijri.day)}</i></span>${E.ORDER.map((k) => `<span>${d.times[k]}</span>`).join('')}</div>`).join('')}</div>`;
  }
  return o;
}
function events() {
  if (!st.m) return [];
  const out = [], t = today(), nowIso = new Date().toISOString();
  for (const a of st.m.announcements || []) {
    if (a.isActive === false) continue; if (a.targets && !a.targets.some((x) => x === 'app' || x === 'web')) continue;
    if (a.endsAt && a.endsAt < nowIso) continue;
    const date = a.startsAt ? E.ymd(new Date(a.startsAt), tz()) : t;
    out.push({ kind: a.level === 'urgent' ? 'URGENT' : 'ANNONCE', date: date < t ? t : date, title: a.title, titleAr: a.titleAr, body: a.body, img: a.type === 'image' ? a.mediaUrl : null, ends: a.endsAt });
  }
  for (const p of st.m.specialPrayers || []) if (p.date >= t) out.push({ kind: /eid|aid|aïd/i.test(p.kind + p.label) ? 'AÏD' : 'PRIÈRE', date: p.date, title: p.label || 'Prière spéciale', body: `Prière à ${p.time}${p.locationNote ? ' · ' + p.locationNote : ''}` });
  if (st.days) for (const d of st.days) if (d.friday && d.date >= t && d.date <= E.addDays(t, 13)) out.push({ kind: 'JUMU\'A', date: d.date, title: "Prière du vendredi", titleAr: 'صلاة الجمعة', body: `Adhan ${d.times.dhuhr} · prière ${d.iqama.dhuhr}` });
  return out.sort((a, b) => a.date.localeCompare(b.date));
}
const KC = { ANNONCE: '#86b2ff', URGENT: '#ff9f8a', 'AÏD': '#7fe3bb', PRIÈRE: '#7fe3bb', "JUMU'A": '#e9b955' };
function evCard(e) {
  const [, m, d] = e.date.split('-').map(Number);
  return `<div class="card ev mt8"><div class="evd"><div class="g t11 ls">${MOIS[m - 1].slice(0, 3).toUpperCase()}</div><div class="t22 b5">${d}</div></div><div class="f1 mw0"><span class="tag" style="color:${KC[e.kind]};border-color:${KC[e.kind]}">${e.kind}</span><div class="t15 b5 mt4">${esc(e.title)}</div>${e.titleAr ? `<div class="ar g t17">${esc(e.titleAr)}</div>` : ''}${e.body ? `<div class="mut t12 mt2 clamp3">${esc(e.body)}</div>` : ''}${e.img ? `<img class="evimg" src="${esc(e.img)}" alt="">` : ''}</div></div>`;
}
function eventsView() {
  if (!st.m) return loading();
  const all = events(), F = [['all', 'Tous'], ['ANNONCE', 'Annonces'], ["JUMU'A", "Jumu'a"], ['AÏD', 'Aïd & prières']];
  const list = st.evFilter === 'all' ? all : all.filter((e) => e.kind === st.evFilter || (st.evFilter === 'AÏD' && e.kind === 'PRIÈRE') || (st.evFilter === 'ANNONCE' && e.kind === 'URGENT'));
  let o = `<div class="top"><div class="row g8"><button class="ib" data-tab="home" aria-label="Retour">${svg('back')}</button><h1 class="h1">Événements</h1></div><div class="mut t13">${esc(st.m.name)}</div><div class="chips mt10">${F.map(([k, l]) => `<button class="pill ${st.evFilter === k ? 'on' : ''}" data-act="evf" data-v="${k}">${l}</button>`).join('')}</div></div>`;
  const flash = st.m.flash && st.m.flash.isActive !== false && (st.m.flash.text || st.m.flash.textAr);
  if (flash) o += `<div class="card feat"><div class="lbl" style="color:#fff">Message de la mosquée</div><div class="t17 b5 mt6">${esc(st.m.flash.text || '')}</div>${st.m.flash.textAr ? `<div class="ar t20 mt4">${esc(st.m.flash.textAr)}</div>` : ''}</div>`;
  o += list.length ? list.map(evCard).join('') : '<div class="empty">Aucun événement pour le moment.</div>';
  return o;
}
let map = null;
function mosquesView() {
  if (st.sub === 'detail') return detailView();
  const favs = st.favs;
  return `<div class="top"><h1 class="h1">Mosquées</h1>${searchBox()}<div class="row g8 mt10"><button class="btn ghost f1" data-act="near">${svg('loc', 18)} Autour de moi</button></div></div><div id="map" class="map"></div>
  ${favs.length ? `<div class="lbl mt16">Mes mosquées</div>${resultList(favs)}` : ''}<div class="lbl mt16">${st.search.near ? 'Autour de moi' : 'Résultats'}</div><div id="res">${resultList(st.search.list)}</div>`;
}
function initMap() {
  const el = $('#map'); if (!el) return;
  try {
    if (map) { map.remove(); map = null; }
    const c = st.search.center || st.pos || { lat: 11.588, lng: 43.145 };
    map = L.map(el, { zoomControl: false, attributionControl: true }).setView([c.lat, c.lng], 13);
    { const esri = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', { maxZoom: 16, attribution: '© Esri · © OpenStreetMap' }).addTo(map); let bad = 0; esri.on('tileerror', () => { if (++bad === 4) { map.removeLayer(esri); L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map); } }); }
    const icon = (main) => L.divIcon({ className: 'pin' + (main ? ' main' : ''), html: '<i></i>', iconSize: [30, 30], iconAnchor: [15, 15] });
    const seen = new Set();
    [...st.search.list, ...st.favs].forEach((m) => { if (seen.has(m.slug) || m.latitude == null || noPos(m)) return; seen.add(m.slug); L.marker([m.latitude, m.longitude], { icon: icon(st.main && st.main.slug === m.slug) }).addTo(map).on('click', () => openDetail(m.slug)); });
    if (st.pos) L.circleMarker([st.pos.lat, st.pos.lng], { radius: 7, color: '#fff', weight: 3, fillColor: '#4fb3ff', fillOpacity: 1 }).addTo(map);
  } catch {}
}
async function openDetail(slug) {
  st.tab = 'mosques'; st.sub = 'detail'; st.detail = { slug, m: API.cached(slug) }; render();
  try { const m = await API.mosque(slug, E.addDays(today(), -1)); if (st.detail && st.detail.slug === slug) { st.detail.m = m; render(); } } catch { if (st.detail && !st.detail.m) { st.detail.err = 'Impossible de charger cette mosquée (pas de connexion ?).'; render(); } }
}
function detailView() {
  const d = st.detail, m = d && d.m;
  if (!m) return `${header('Mosquée', true)}<div class="empty">${d && d.err ? esc(d.err) : 'Chargement…'}</div>`;
  const days = E.computeDays(m, E.ymd(new Date(), m.timezone), 1)[0], main = st.main && st.main.slug === m.slug, fav = st.favs.some((f) => f.slug === m.slug);
  const photo = (m.photos || [])[0];
  return `${header('', true)}<div class="dhero">${photo ? `<img src="${esc(photo.url || photo)}" alt="">` : `<div class="dph">${LOGO(70)}</div>`}</div>
  <div class="t22 b5 mt12">${esc(m.name)}</div>${m.nameAr ? `<div class="ar g t24">${esc(m.nameAr)}</div>` : ''}<div class="mut t13">${esc([m.address, m.city].filter(Boolean).join(', '))}</div>
  <div class="row g8 mt12">${main ? '<div class="btn f1 dis">Mosquée principale</div>' : `<button class="btn f1" data-act="setmain">Choisir comme principale</button>`}<button class="btn ghost sq" data-act="fav" data-slug="${esc(m.slug)}" data-name="${esc(m.name)}" data-namear="${esc(m.nameAr || '')}">${svg('star', 20, fav ? '#e9b955' : '#a9b8dc')}</button></div>
  <div class="row g8 mt8"><button class="btn ghost f1" data-act="route">${svg('route', 18)} Itinéraire</button>${m.phone ? `<button class="btn ghost f1" data-act="call">${svg('phone', 18)} Appeler</button>` : ''}${m.donationUrl ? `<button class="btn ghost f1" data-act="don2">${svg('heart', 18)} Don</button>` : ''}</div>
  <div class="lbl mt16">Aujourd'hui</div><div class="grid3 mt8">${E.ORDER.map((k) => `<div class="card mini">${pic(k, 20)}<div class="ar t17">${E.NAMES[k].ar}</div><div class="tt t20">${days.times[k]}</div><div class="acc t11">${k === 'shuruq' ? 'lever' : 'iqama ' + days.iqama[k]}</div></div>`).join('')}</div>
  ${(m.services || []).length ? `<div class="lbl mt16">Services</div><div class="chips mt8">${m.services.map((s) => `<span class="pill">${esc(SERV[s] || s)}</span>`).join('')}</div>` : ''}
  ${m.description ? `<div class="lbl mt16">À propos</div><div class="card pad14 mt8 t14">${esc(m.description)}</div>` : ''}`;
}
// ---------- Ramadan : accueil, imsakiya ----------
const LANT = '<svg class="lant" width="24" height="56" viewBox="0 0 26 60"><path d="M13 0v14" stroke="#e9b955" stroke-width="1.2"/><path d="M6 18h14l-2 22H8z" fill="rgba(233,185,85,.25)" stroke="#e9b955"/><circle cx="13" cy="29" r="4" fill="#ffd98a"/></svg>';
function ramHome(D, now) {
  const real = isRamadan(), h = E.hijri(D.date, hOff()), im = imsakMin(), z = tz();
  const T = st.days.find((d) => d.date === E.addDays(D.date, 1));
  const imsak = E.addMin(D.times.fajr, -im), aIm = E.at(D.date, imsak, z), aIf = E.at(D.date, D.times.maghrib, z);
  const tImsak = T ? E.addMin(T.times.fajr, -im) : null, aIm2 = T ? E.at(T.date, tImsak, z) : null;
  let lab, to, sub;
  if (now < aIm) { lab = 'Fin du suhoor dans'; to = aIm; sub = `<span class="ar g">الإمساك</span> · ${imsak}`; }
  else if (now < aIf) { lab = 'Iftar dans'; to = aIf; sub = `<span class="ar g">الإفطار</span> · ${D.times.maghrib}`; }
  else { lab = 'Imsak demain dans'; to = aIm2; sub = `<span class="ar g">الإمساك</span> · ${tImsak || ''}`; }
  const pct = Math.max(0, Math.min(1, (now - aIm) / (aIf - aIm))), fasting = now >= aIm && now < aIf;
  const rs = ramStart(), dleft = real ? null : rs ? Math.round((Date.parse(rs) - Date.parse(D.date)) / 864e5) : null;
  const ban = real ? `<b class="g2">Ramadan ${h.year} · Jour ${h.day}</b><div class="mut t12">${h.day < 20 ? `Encore ${30 - h.day} jours · Dernière décade dans ${20 - h.day} jour${20 - h.day > 1 ? 's' : ''}` : h.day < 30 ? 'Dernière décade · nuits impaires : 21, 23, 25, 27, 29' : 'Dernier jour'}</div>`
    : `<b class="g2">Aperçu du mode Ramadan</b><div class="mut t12">${dleft != null ? `Le vrai Ramadan commence dans ${dleft} jours (vers le ${frDate(rs).d} ${MOIS[frDate(rs).m - 1]})` : 'Horaires du jour utilisés pour l\'aperçu'}</div>`;
  const tw = tarawih(D.date);
  let o = `<div class="rban mt10"><svg width="34" height="34" viewBox="0 0 40 40"><path d="M26 6a15 15 0 1 0 8 25A13 13 0 0 1 26 6z" fill="#e9b955"/><circle cx="31" cy="11" r="1.6" fill="#ffd98a"/></svg><div class="f1">${ban}</div>${real ? '' : '<button class="pill sm" data-act="rprev">Quitter</button>'}</div>`;
  o += `<div class="card rhero">${LANT}${LANT.replace('lant', 'lant r')}<div class="lbl" style="color:var(--mut)">${lab}</div><div class="cd" data-to="${to ? to.getTime() : 0}">${to ? E.fmtDur(to - now) : '--:--:--'}</div><div class="t17">${sub}</div>
  <div class="rbar"><b style="width:${(pct * 100).toFixed(1)}%"></b><i style="left:${(pct * 100).toFixed(1)}%"></i></div><div class="row sb mut t12"><span>Imsak ${imsak}</span><span>${fasting ? Math.round(pct * 100) + ' % du jeûne' : now >= aIf ? 'Jeûne accompli' : 'Avant le jeûne'}</span><span>Iftar ${D.times.maghrib}</span></div></div>`;
  o += `<div class="grid3"><div class="card mini"><div class="lbl" style="color:var(--mut);letter-spacing:.1em">Imsak</div><div class="tt t22 mt4">${imsak}</div><div class="mut t11">fin du suhoor</div></div><div class="card mini now"><div class="lbl" style="letter-spacing:.1em">Iftar</div><div class="tt t22 mt4">${D.times.maghrib}</div><div class="mut t11">adhan Maghrib</div></div><div class="card mini"><div class="lbl" style="color:var(--mut);letter-spacing:.1em">Tarawih</div><div class="tt t22 mt4">${tw || '—'}</div><div class="mut t11">${tw ? 'à la mosquée' : 'heure non publiée'}</div></div></div>`;
  o += `<div class="card pad14 mt10 ctr"><div class="lbl" style="color:var(--mut);letter-spacing:.12em">Invocation de la rupture du jeûne</div><div class="ar g2 t20 mt8" style="line-height:1.75">ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ</div><div class="t13 mt4" style="color:#cfd8f0">« La soif est partie, les veines sont humectées, et la récompense est acquise, si Allah le veut. »</div><div class="mut t11 mt4 ls">ABOU DAOUD · 2357</div></div>`;
  return o;
}
function ramadanView() {
  if (!st.m || !st.days) return loading();
  const L = ramDays(), t = today(), tw = L.some((d) => tarawih(d.date)), im = imsakMin();
  if (!L.length) return `${header('Ramadan', st.tab !== 'ramadan')}<div class="empty">Dates du Ramadan indisponibles.</div>`;
  const y = L[0].hijri.year, rows = st.ramOdd ? L.filter((d) => d.hijri.day >= 21 && d.hijri.day % 2) : L;
  const WD = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
  let o = st.tab === 'ramadan' ? `<div class="top"><h1 class="h1">Ramadan ${y}</h1>` : `${header('Ramadan ' + y, true)}<div class="top">`;
  o += `<div class="mut t13">${esc(st.m.name)}${st.m.city ? ' · ' + esc(st.m.city) : ''}${t < L[0].date ? ` · commence le ${frDate(L[0].date).d} ${MOIS[frDate(L[0].date).m - 1]} (date indicative)` : ''}</div>
  <div class="chips mt10"><button class="pill ${st.ramOdd ? '' : 'on'}" data-act="rodd" data-v="0">Imsakiya</button><button class="pill ${st.ramOdd ? 'on' : ''}" data-act="rodd" data-v="1">Nuits impaires</button><button class="pill" data-act="rshare">⤴ Partager</button></div></div>`;
  o += `<div class="card tbl"><div class="tr th rtr ${tw ? '' : 'n4'}"><span>Jour</span><span>Imsak</span><span>Fajr</span><span>Iftar</span>${tw ? '<span>Tarawih</span>' : ''}</div>${rows.map((d) => { const g = d.date.split('-').map(Number); return `<div class="tr rtr ${tw ? '' : 'n4'} ${d.date === t ? 'cur' : ''}"><span><b>${d.hijri.day}</b> · ${WD[E.weekday(d.date)]} ${g[2]}${d.hijri.day >= 21 && d.hijri.day % 2 ? ' <i>✦</i>' : ''}</span><span>${E.addMin(d.times.fajr, -im)}</span><span>${d.times.fajr}</span><span class="g2">${d.times.maghrib}</span>${tw ? `<span>${tarawih(d.date) || '—'}</span>` : ''}</div>`; }).join('')}</div>
  <div class="mut t11 mt10">✦ Nuits impaires de la dernière décade. Imsak = ${im} min avant le Fajr. Dates selon le calendrier Umm al-Qura : la mosquée annonce le début confirmé.${tw ? '' : ' L\'heure des Tarawih apparaîtra quand la mosquée la publiera.'}</div>`;
  if (st.tab === 'ramadan') o += `<button class="lnk mt12" data-tab="events">Voir les événements de la mosquée ›</button>`;
  return o;
}
function ramText() {
  const L = ramDays(), im = imsakMin(); if (!L.length) return '';
  return `🌙 Ramadan ${L[0].hijri.year} — ${st.m.name}\nJour · Imsak · Fajr · Iftar\n` + L.map((d) => `${d.hijri.day} (${d.date.slice(8)}/${d.date.slice(5, 7)}) · ${E.addMin(d.times.fajr, -im)} · ${d.times.fajr} · ${d.times.maghrib}${tarawih(d.date) ? ' · Tarawih ' + tarawih(d.date) : ''}`).join('\n') + '\n\nApplication Nidaa';
}
// ---------- Son de l'adhan ----------
let audio = null, playing = null;
function playVoice(k) {
  try { if (audio) { audio.pause(); audio = null; } } catch {}
  if (playing === k) { playing = null; keepRender(); return; }
  if (k === 'vibreur') { if (navigator.vibrate) navigator.vibrate([300, 150, 300]); return; }
  const f = N.SOUNDS[k]; if (!f) return;
  audio = new Audio(f); playing = k; audio.onended = () => { playing = null; keepRender(); }; audio.play().catch(() => { playing = null; keepRender(); }); keepRender();
}
function soundView() {
  const n = st.notif, g = n.voice || N.defaultVoice(), V = N.VOICES, voiceCount = V.filter((v) => !v.always && v.k !== 'discret').length;
  const opt = (k, cur) => { const L = [['auto', k === 'fajr' && N.SOUNDS.fajr ? 'Adhan du Fajr' : 'Voix générale'], ...V.map((v) => [v.k, v.n])]; return L.map(([v, l]) => `<option value="${v}" ${cur === v ? 'selected' : ''}>${esc(l)}</option>`).join(''); };
  let o = `${header("Son de l'adhan", true)}<div class="lbl mt8">Voix</div>`;
  o += V.map((v) => `<div class="card voice ${g === v.k ? 'on' : ''}"><button class="row g12 f1 tl" data-act="voice" data-v="${v.k}"><span class="rd"></span><div class="f1"><div class="t15 b5">${esc(v.n)}</div><div class="mut t12">${esc(v.d)}</div></div></button>${v.k !== 'defaut' ? `<button class="play" data-act="play" data-v="${v.k}">${playing === v.k ? '❚❚' : '▶'}</button>` : ''}</div>`).join('');
  if (!voiceCount) o += `<div class="off mt8">Les voix d'adhan (La Mecque, Médine…) apparaîtront dès que leurs enregistrements seront ajoutés à l'application.</div>`;
  o += `<div class="lbl mt16">Par prière</div><div class="card pad14 mt8">${E.PRAYERS.map((k) => { const s = n[k] || {}; return `<div class="row g10 vrow"><span class="ar g t18" style="width:56px">${E.NAMES[k].ar}</span><span class="f1 t14">${E.NAMES[k].fr}</span>${s.on === false ? '<span class="mut t12">désactivé</span>' : `<select class="vsel" data-k="${k}">${opt(k, s.voice || 'auto')}</select>`}</div>`; }).join('')}</div>`;
  o += `<div class="lbl mt16">Ramadan</div><div class="card pad14 mt8"><div class="row g10 vrow" style="border:0"><span class="f1 t14">Réveil pour le suhoor</span><select class="vsel" data-k="suhoor">${[[0, 'Désactivé'], [30, '30 min avant l\'imsak'], [45, '45 min avant l\'imsak'], [60, '1 h avant l\'imsak'], [90, '1 h 30 avant l\'imsak']].map(([v, l]) => `<option value="${v}" ${(n.suhoor ?? 45) === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div></div>
  <div class="mut t11 mt10">Le volume suit celui des notifications du téléphone. Sur certains téléphones, il faut aussi autoriser le son dans Réglages › Notifications › Nidaa.</div>`;
  return o;
}
function more() {
  if (st.sub === 'notif') return notifView();
  if (st.sub === 'qibla') return qiblaView();
  if (st.sub === 'cal') return calView();
  if (st.sub === 'tasbih') return tasbihView();
  if (st.sub === 'sound') return soundView();
  if (st.sub === 'ram') return ramadanView();
  return settingsView();
}
function ago(ms) { const m = Math.max(0, Math.round((Date.now() - ms) / 60e3)); return m < 1 ? "à l'instant" : m < 60 ? `il y a ${m} min` : m < 1440 ? `il y a ${Math.round(m / 60)} h` : `il y a ${Math.round(m / 1440)} j`; }
const remAll = () => st.notif.remAll ?? 10;
function settingsView() {
  const n = st.notif, voice = N.voiceFor('dhuhr', n), vName = (N.VOICES.find((v) => v.k === voice) || { n: 'Son du téléphone' }).n;
  let rama = '';
  for (let i = 0; i < 400; i++) { const x = E.hijri(E.addDays(today(), i), hOff()); if (x.month === 9 && x.day === 1) { rama = i === 0 ? "C'est le 1er jour" : `dans ${i} jours`; break; } }
  const row = (sub, icon, t, s) => `<button class="srow" data-tab="more" data-sub="${sub}">${svg(icon, 20, '#e9b955')}<div class="f1 tl"><div class="t14">${t}</div>${s ? `<div class="mut t12">${s}</div>` : ''}</div><span class="g">›</span></button>`;
  let o = `<div class="top"><h1 class="h1">Réglages</h1></div>`;
  o += `<button class="card pad14 mt10 row g12 tl w100" data-tab="mosques">${svg('mosque', 24, '#e9b955')}<div class="f1 mw0"><div class="mut t12">Mosquée principale</div><div class="t15 b5 ell">${esc(st.main ? st.main.name : 'Choisir')}</div></div><span class="g">›</span></button>`;
  o += `<div class="lbl mt16">Notifications</div><div class="card pad14 mt8"><div class="ngrid nh"><span></span><span>Adhan</span><span>Iqama −${remAll()}</span></div>`;
  o += E.PRAYERS.map((k) => { const s = n[k] || {}, on = s.on !== false, iq = on && (s.reminder ?? 10) > 0; return `<div class="ngrid"><span class="t14">${E.NAMES[k].fr} <span class="ar g t15">${E.NAMES[k].ar}</span></span><button data-act="non" data-k="${k}" aria-label="Adhan ${E.NAMES[k].fr}">${sw(on)}</button><button data-act="iqon" data-k="${k}" aria-label="Rappel iqama ${E.NAMES[k].fr}" ${on ? '' : 'class="dim"'}>${sw(iq)}</button></div>`; }).join('');
  o += `<div class="row sb srow2"><span class="t13 mut">Rappel avant l'iqama</span><span class="chips">${[5, 10, 15].map((v) => `<button class="pill sm ${remAll() === v ? 'on' : ''}" data-act="remall" data-v="${v}">${v} min</button>`).join('')}</span></div>`;
  o += `<button class="row sb srow2 w100 tl" data-act="kahf"><span class="t14">Al-Kahf le vendredi <span class="mut t12">· 9:00</span></span>${sw(n.kahf !== false)}</button>`;
  o += `<div class="row sb srow2"><button class="row g8 f1 tl" data-tab="more" data-sub="sound">${svg('sound', 20, 'var(--t)')}<span class="t14">Voix de l'adhan</span></button><button class="row g8" data-tab="more" data-sub="sound"><span class="g t14">${esc(vName)}</span></button>${N.SOUNDS[voice] ? `<button class="play" style="margin-left:8px" data-act="play" data-v="${voice}">${playing === voice ? '❚❚' : '▶'}</button>` : ''}</div></div>`;
  o += `<div class="lbl mt16">Apparence</div><div class="card pad14 mt8"><div class="row sb"><span class="t14">Langue</span><span class="chips">${[['fr', 'Français'], ['ar', 'عربي'], ['en', 'English']].map(([k, l]) => `<button class="pill sm ${st.lang === k ? 'on' : ''}" data-act="lang" data-v="${k}" data-noi18n>${l}</button>`).join('')}</span></div>
  <div class="row sb mt12"><span class="t14">Thème</span><span class="row g8">${THEMES.map(([k, l, c]) => `<button class="swatch ${st.theme === k ? 'on' : ''}" style="background:${c}" data-act="theme" data-v="${k}" aria-label="${l}"></button>`).join('')}</span></div><div class="mut t12 mt4" style="text-align:right">${(THEMES.find((x) => x[0] === st.theme) || THEMES[0])[1]}</div></div>`;
  o += `<div class="lbl mt16">Outils</div><div class="card mt8 slist">${row('ram', 'moon', 'Ramadan', rama ? `Imsakiya du mois · ${rama}` : 'Imsakiya du mois')}${row('cal', 'cal', 'Calendrier hégirien', 'Aïd et dates clés')}${row('tasbih', 'beads', 'Tasbih', 'Compteur')}${row('notif', 'bell', 'Notifications en détail', "Rappel d'iqama par prière")}
  ${isRamadan() ? '' : `<button class="srow" data-act="rprev">${svg('moon', 20, 'var(--t)')}<div class="f1 tl"><div class="t14">Aperçu du mode Ramadan</div><div class="mut t12">Découvrir l'écran avant le mois</div></div>${sw(st.ramPreview)}</button>`}</div>`;
  if (st.m && st.m.donationUrl) o += `<button class="card don mt12" data-act="don">${svg('heart', 22, '#e9b955')}<div class="f1"><div class="t15 b5">Faire un don</div><div class="mut t12">${esc(st.m.name)}</div></div><span class="g">›</span></button>`;
  const fresh = st.m && st.m.fetchedAt;
  o += `<div class="lbl mt16">Hors ligne et vie privée</div><div class="card pad14 mt8"><div class="row sb"><span class="row g8">${svg(st.m && st.m.offline ? 'info' : 'check', 18, st.m && st.m.offline ? '#ffcf8a' : 'var(--t)')}<span class="t14">${st.m && st.m.offline ? 'Hors ligne · horaires enregistrés' : 'Horaires à jour'}</span></span><button class="row g8 mut t12" data-act="refresh">${fresh ? ago(fresh) : ''} ${svg('refresh', 16)}</button></div>
  <div class="row g8 mt10">${svg('check', 18, 'var(--t)')}<span class="t14">Coran disponible sans internet</span></div>
  <div class="row g8 mt10">${svg('check', 18, 'var(--t)')}<span class="t14">Aucune donnée personnelle collectée</span></div>
  <div class="mut t12 mt8">Aucune publicité, aucun suivi. Votre position sert seulement à la Qibla et aux mosquées proches, sur votre téléphone.</div></div>`;
  o += `<div class="card pad14 mt12 row g12">${LOGO(30)}<div class="f1"><div class="t14 b5">Nidaa</div><div class="mut t12">Les horaires réels de votre mosquée.</div></div><div class="mut t12">v1.1</div></div>`;
  return o;
}
function sw(on) { return `<span class="sw ${on ? 'on' : ''}"><i></i></span>`; }
function notifView() {
  const n = st.notif;
  return `${header('Notifications', true)}<div class="mut t13">${st.m ? esc(st.m.name) + ' · ' : ''}réglez chaque prière</div>${N.native ? '' : '<div class="off mt8">Les notifications fonctionnent dans l\'application installée.</div>'}
  ${E.PRAYERS.map((k) => { const s = n[k] || {}, on = s.on !== false, rem = s.reminder ?? 10; return `<div class="card pad14 mt10"><button class="row g10 w100" data-act="non" data-k="${k}">${pic(k, 26)}<div class="f1 t15 b5 tl">${E.NAMES[k].fr} <span class="ar g">${E.NAMES[k].ar}</span></div>${sw(on)}</button>${on ? `<div class="chips mt8"><span class="mut t12">Rappel avant l'iqama :</span>${[0, 5, 10, 15].map((v) => `<button class="pill sm ${rem === v ? 'on' : ''}" data-act="rem" data-k="${k}" data-v="${v}">${v ? v + ' min' : 'non'}</button>`).join('')}</div>` : ''}</div>`; }).join('')}
  <div class="card pad14 mt10"><button class="row g10 w100" data-act="kahf"><div class="f1 tl"><div class="t15 b5">Al-Kahf le vendredi</div><div class="mut t12">Rappel à 9:00</div></div>${sw(n.kahf !== false)}</button></div>`;
}
// ---------- Qibla ----------
const MECCA = [21.4225, 39.8262];
function qPos() {
  if (st.pos) return { lat: st.pos.lat, lng: st.pos.lng, src: 'Position du téléphone' };
  if (st.m && st.m.latitude != null && !noPos(st.m)) return { lat: +st.m.latitude, lng: +st.m.longitude, src: st.m.name };
  return { lat: 11.588, lng: 43.145, src: 'Djibouti' };
}
const angDiff = (a, b) => ((a - b + 540) % 360) - 180;
function qState() {
  const p = qPos(), q = E.qibla(p.lat, p.lng), hd = st.heading;
  if (hd == null) return { q, hd, ok: false, msg: 'Boussole indisponible : orientez-vous avec l\'angle depuis le nord.', cls: '' };
  const d = angDiff(q, hd), ok = Math.abs(d) < 4;
  return { q, hd, ok, msg: ok ? `${svg('check', 18)} Vous êtes face à la Qibla` : `Tournez ${Math.abs(Math.round(d))}° vers la ${d > 0 ? 'droite' : 'gauche'}`, sub: ok ? 'Gardez le téléphone à plat' : 'Le téléphone à plat, haut vers l\'avant' };
}
function qAcc() {
  const H = st.hdRaw; if (st.heading == null) return '';
  if (st.hdAcc != null) { const a = st.hdAcc; return a < 0 ? accTxt(99) : accTxt(a / 2); }
  if (H.length < 6) return accTxt(0);
  let sx = 0, sy = 0; for (const h of H) { sx += Math.cos(h * Math.PI / 180); sy += Math.sin(h * Math.PI / 180); }
  const R = Math.sqrt(sx * sx + sy * sy) / H.length, sd = Math.sqrt(-2 * Math.log(Math.max(R, 1e-6))) * 180 / Math.PI;
  return accTxt(sd);
}
function accTxt(sd) { const lv = sd <= 4 ? ['bonne', 'var(--t)'] : sd <= 10 ? ['moyenne', '#ffcf8a'] : ['faible', '#ff9f8a']; return `<span>${svg('compass', 16, lv[1])} Précision : <b style="color:${lv[1]};font-weight:500">${lv[0]}</b></span><span>${lv[0] === 'bonne' ? 'Loin du métal et des aimants' : 'Calibrer : faites un « 8 » avec le téléphone'}</span>`; }
function qiblaTab() {
  const p = qPos(), q = E.qibla(p.lat, p.lng), dist = Math.round(E.distKm(p.lat, p.lng, MECCA[0], MECCA[1]) / 10) * 10, S = qState();
  let o = `<div class="top"><div class="row sb"><div class="mw0"><h1 class="h1">Qibla</h1><div class="mut t12 ell">${svg('map', 14)} ${esc(p.src)}</div></div><div class="qseg"><button class="${st.kMode === 'compass' ? 'on' : ''}" data-act="kmode" data-v="compass">Boussole</button><button class="${st.kMode === 'map' ? 'on' : ''}" data-act="kmode" data-v="map">Carte</button></div></div></div>`;
  o += `<div class="ctr mt8"><div class="kdeg">${Math.round(q)}°</div><div class="mut t13">vers La Mecque · ${dist.toLocaleString('fr-FR')} km</div></div>`;
  if (st.kMode === 'map') o += `<div id="qmap" class="map" style="height:320px"></div><div class="mut t12 mt8 ctr">La ligne dorée montre la direction de la Kaaba depuis votre position.</div>`;
  else {
    let ticks = ''; for (let i = 0; i < 72; i++) { const a = i * 5, big = a % 30 === 0; ticks += `<line x1="150" y1="${big ? 30 : 33}" x2="150" y2="40" stroke="${big ? 'rgba(255,255,255,.45)' : 'rgba(255,255,255,.16)'}" stroke-width="${big ? 2 : 1}" transform="rotate(${a} 150 150)"/>`; }
    o += `<div class="kwrap ${S.ok ? 'ok' : ''}" id="kwrap"><svg width="290" height="290" viewBox="0 0 300 300"><path d="M150 4 L158 18 L142 18Z" fill="var(--t)" id="ktop"/><g id="rose" transform="rotate(${S.hd == null ? 0 : -S.hd} 150 150)"><circle cx="150" cy="150" r="126" fill="rgba(6,14,36,.55)" stroke="rgba(233,185,85,.35)" stroke-width="2"/>${ticks}${['N', 'E', 'S', 'O'].map((t, i) => `<text x="${150 + [0, 88, 0, -88][i]}" y="${156 + [-88, 0, 88, 0][i]}" fill="${t === 'N' ? '#ff9f8a' : '#a9b8dc'}" font-size="16" font-weight="600" text-anchor="middle">${t}</text>`).join('')}<g transform="rotate(${q} 150 150)"><path d="M150 52 L163 150 L150 162 L137 150Z" fill="#e9b955"/><path d="M150 248 L163 150 L137 150Z" fill="rgba(255,255,255,.14)"/><g transform="translate(136 6)"><rect width="28" height="28" rx="4" fill="#0b0b0b" stroke="#e9b955" stroke-width="2"/><rect y="8" width="28" height="4" fill="#e9b955"/></g></g></g><circle cx="150" cy="150" r="9" fill="#0b1c46" stroke="#e9b955" stroke-width="2.5"/></svg></div>`;
    o += `<div class="card kok ${S.ok ? 'on' : ''}" id="kok"><div class="t15 b5" id="kmsg">${S.msg}</div>${S.sub ? `<div class="mut t12 mt2" id="ksub">${S.sub}</div>` : ''}</div><div class="kacc" id="kacc">${qAcc()}</div>`;
  }
  if (st.m && st.days) {
    const nx = E.nextPrayer(st.days, new Date(), tz());
    if (nx) { const jum = nx.key === 'dhuhr' && nx.day.friday; o += `<button class="card pad14 mt10 row sb tl w100" data-tab="home"><div class="mw0"><div class="mut t12 ell">Prochaine prière · ${esc(st.m.name)}</div><div class="t15 mt2">${jum ? "Jumu'a" : E.NAMES[nx.key].fr} <b class="g2">${nx.day.times[nx.key]}</b> <span class="mut t12">· iqama ${nx.day.iqama[nx.key]}</span></div></div><div class="g t15" data-to="${(nx.phase === 'before' ? nx.adhan : nx.iqama).getTime()}">${E.fmtDur((nx.phase === 'before' ? nx.adhan : nx.iqama) - new Date())}</div></button>`; }
  }
  return o;
}
let qmap = null;
function initQMap() {
  const el = $('#qmap'); if (!el) return;
  try {
    if (qmap) { qmap.remove(); qmap = null; }
    const p = qPos(); qmap = L.map(el, { zoomControl: false, attributionControl: true });
    const esri = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', { maxZoom: 16, attribution: '© Esri · © OpenStreetMap' }).addTo(qmap);
    let bad = 0; esri.on('tileerror', () => { if (++bad === 4) { qmap.removeLayer(esri); L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(qmap); } });
    const r = Math.PI / 180, la1 = p.lat * r, lo1 = p.lng * r, la2 = MECCA[0] * r, lo2 = MECCA[1] * r, dd = 2 * Math.asin(Math.sqrt(Math.sin((la2 - la1) / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin((lo2 - lo1) / 2) ** 2)), pts = [];
    for (let i = 0; i <= 48; i++) { const f = i / 48, A = Math.sin((1 - f) * dd) / Math.sin(dd || 1e-9), B = Math.sin(f * dd) / Math.sin(dd || 1e-9), x = A * Math.cos(la1) * Math.cos(lo1) + B * Math.cos(la2) * Math.cos(lo2), y = A * Math.cos(la1) * Math.sin(lo1) + B * Math.cos(la2) * Math.sin(lo2), z = A * Math.sin(la1) + B * Math.sin(la2); pts.push([Math.atan2(z, Math.sqrt(x * x + y * y)) / r, Math.atan2(y, x) / r]); }
    L.polyline(pts, { color: '#e9b955', weight: 3, dashArray: '8 8' }).addTo(qmap);
    L.circleMarker([p.lat, p.lng], { radius: 7, color: '#fff', weight: 3, fillColor: '#4fb3ff', fillOpacity: 1 }).addTo(qmap);
    L.marker(MECCA, { icon: L.divIcon({ className: 'kaabapin', html: '<i></i>', iconSize: [26, 26], iconAnchor: [13, 13] }) }).addTo(qmap);
    qmap.fitBounds(L.latLngBounds(pts), { padding: [30, 30] });
  } catch {}
}
function calView() {
  const off = (st.m && st.m.prayerConfig && st.m.prayerConfig.hijriOffsetDays) || 0, t = today(), h = E.hijri(t, off);
  const EV = [[1, 1, 'Nouvel an hégirien', 'رأس السنة'], [1, 10, 'Achoura', 'عاشوراء'], [3, 12, 'Mawlid', 'المولد'], [7, 27, "Isra' wal-Mi'raj", 'الإسراء والمعراج'], [8, 15, "Mi-Cha'ban", 'ليلة النصف'], [9, 1, 'Début du Ramadan', 'رمضان'], [9, 27, 'Laylat al-Qadr (27)', 'ليلة القدر'], [10, 1, 'Aïd al-Fitr', 'عيد الفطر'], [12, 9, 'Jour de Arafat', 'يوم عرفة'], [12, 10, 'Aïd al-Adha', 'عيد الأضحى']];
  const found = []; for (let i = 0; i < 380 && found.length < EV.length; i++) { const dt = E.addDays(t, i), x = E.hijri(dt, off); const e = EV.find((v) => v[0] === x.month && v[1] === x.day); if (e && !found.some((f) => f.e === e)) found.push({ e, dt, i }); }
  return `${header('Calendrier hégirien', true)}<div class="card hero2"><div class="ar g2" style="font-size:40px">${E.arDigits(h.day)} ${h.ar}</div><div class="t17">${h.day} ${h.fr} ${h.year}</div><div class="mut t12 mt4">${frDate(t).wd} ${frDate(t).txt}</div></div>
  <div class="lbl mt16">Prochaines dates</div>${found.map(({ e, dt, i }) => { const f = frDate(dt); return `<div class="card ev mt8"><div class="evd"><div class="g t11 ls">${MOIS[f.m - 1].slice(0, 3).toUpperCase()}</div><div class="t22 b5">${f.d}</div></div><div class="f1"><div class="t15 b5">${e[2]}</div><div class="ar g t17">${e[3]}</div><div class="mut t12">${i === 0 ? "aujourd'hui" : 'dans ' + i + ' jour' + (i > 1 ? 's' : '')} · ${e[1]} ${E.HIJRI_FR[e[0] - 1]}</div></div></div>`; }).join('')}<div class="mut t11 mt10 ctr">Dates indicatives (calendrier Umm al-Qura). La mosquée annonce les dates confirmées.</div>`;
}
function tasbihView() {
  const n = st.tasbih, step = n < 33 ? 0 : n < 66 ? 1 : n < 100 ? 2 : 3, W = [['سُبْحَانَ اللّٰه', 'Gloire à Allah'], ['الْحَمْدُ لِلّٰه', 'Louange à Allah'], ['اللّٰهُ أَكْبَر', 'Allah est le plus grand'], ['لَا إِلٰهَ إِلَّا اللّٰه', "Pas de divinité sauf Allah"]][step];
  const goal = [33, 66, 100, 100][step], base = [0, 33, 66, 100][step];
  return `${header('Tasbih', true)}<button class="tasb" data-act="tap"><div class="ar g2" style="font-size:44px">${W[0]}</div><div class="t15 mt4">${W[1]}</div><div class="tt" style="font-size:96px;margin-top:10px">${n}</div><div class="mut t13">${step < 3 ? `${n - base} / ${goal - base}` : 'Terminé · 100'}</div><div class="mut t12 mt10">Touchez n'importe où</div></button><button class="btn ghost w100 mt12" data-act="treset">Remettre à zéro</button>`;
}

// ---------- rendu & évènements ----------
const coran = createCoran({ store: S, esc, svg, render: () => render(), ramStart, today, addDays: E.addDays, arDigits: E.arDigits, frDay: (d) => { const f = frDate(d); return `${f.d} ${MOIS[f.m - 1]}`; }, open: N.open });
const azkar = createAzkar({ S, svg, esc, render: () => keepRender() });
function keepRender() { const sc = $('#scr'), y = sc ? sc.scrollTop : 0; render(); const s2 = $('#scr'); if (s2) s2.scrollTop = y; }
function render() {
  const app = $('#app');
  document.body.dataset.th = st.theme;
  if (!st.main) { app.className = 'onbw'; app.innerHTML = onboarding(); bindSearch(); return; }
  const V = { home, times, events: eventsView, ramadan: ramadanView, mosques: mosquesView, coran: coran.view, azkar: azkar.view, qibla: qiblaTab, more }[st.tab] || home;
  app.className = '';
  const mini = coran.mini();
  app.innerHTML = `<main class="scr ${mini ? 'withmini' : ''}" id="scr">${V()}</main>${mini}${tabbar()}`;
  if (st.tab === 'mosques' && st.sub !== 'detail') { bindSearch(); setTimeout(initMap, 0); }
  if (st.tab === 'coran') coran.afterRender();
  if (st.tab === 'azkar') azkar.afterRender();
  if (st.tab === 'qibla') { startCompass(); if (st.kMode === 'map') setTimeout(initQMap, 0); }
}
let qT = null;
function bindSearch() {
  const q = $('#q'); if (!q) return;
  q.addEventListener('input', () => { st.search.q = q.value; clearTimeout(qT); qT = setTimeout(() => doSearch({ q: q.value.trim() || null }), 350); });
}
async function doSearch(args) {
  st.search.loading = true; st.search.error = null; st.search.near = !!args.lat; updRes();
  try { st.search.list = await API.search(args); if (args.lat) st.search.list.sort((x, y) => noPos(x) - noPos(y)); if (args.lat) st.search.center = { lat: args.lat, lng: args.lng }; }
  catch { st.search.error = 'Pas de connexion. Réessayez dans un instant.'; }
  st.search.loading = false; updRes(); if (st.tab === 'mosques') initMap();
}
function updRes() { const r = $('#res'); if (r) r.innerHTML = resultList(st.search.list); }
document.addEventListener('click', async (ev) => {
  const t = ev.target.closest('[data-tab],[data-act]'); if (!t) return;
  const a = t.dataset.act;
  if (a && a.startsWith('az')) { const r = azkar.click(a, t); if (r) { if (r === 'keep') keepRender(); else render(); return; } }
  if (a && a[0] === 'q') { if (a === 'qopen' && st.tab !== 'coran') { st.tab = 'coran'; st.sub = null; } if (coran.act(a, t)) return; }
  if (t.dataset.tab) { st.tab = t.dataset.tab; st.sub = t.dataset.sub || null; if (st.sub === 'qibla') { st.tab = 'qibla'; st.sub = null; } render(); if (st.tab !== 'coran') $('#scr') && ($('#scr').scrollTop = 0); return; }
  if (a === 'lang') { st.lang = t.dataset.v; S.set('lang', st.lang); setLang(st.lang); keepRender(); return; }
  if (a === 'layp') { st.layOpen = !st.layOpen; keepRender(); return; }
  if (a === 'lay') { st.lay = t.dataset.v; st.layOpen = false; S.set('lay2', st.lay); keepRender(); return; }
  if (a === 'kmode') { st.kMode = t.dataset.v; render(); return; }
  if (a === 'theme') { st.theme = t.dataset.v; S.set('theme', st.theme); const y = $('#scr') ? $('#scr').scrollTop : 0; render(); $('#scr') && ($('#scr').scrollTop = y); return; }
  if (a === 'refresh') { loadMain(true); return; }
  if (a === 'iqon') { const k = t.dataset.k, s = st.notif[k] || {}; if (s.on === false) return; s.reminder = (s.reminder ?? 10) > 0 ? 0 : remAll(); st.notif[k] = s; S.set('notif', st.notif); keepRender(); reschedule(); return; }
  if (a === 'remall') { const v = +t.dataset.v; st.notif.remAll = v; for (const k of E.PRAYERS) { const s = st.notif[k] || {}; if ((s.reminder ?? 10) > 0) s.reminder = v; st.notif[k] = s; } S.set('notif', st.notif); keepRender(); reschedule(); return; }
  if (a === 'back') { st.sub = null; st.detail = null; render(); return; }
  if (a === 'near') { const p = await N.position(); if (!p) { st.search.error = 'Position indisponible. Autorisez la localisation ou cherchez par nom.'; updRes(); return; } st.pos = p; S.set('pos', p); doSearch({ lat: p.lat, lng: p.lng, radiusKm: 15 }); return; }
  if (a === 'fav') { ev.stopPropagation(); const s = t.dataset.slug, i = st.favs.findIndex((f) => f.slug === s); if (i >= 0) st.favs.splice(i, 1); else st.favs.push({ slug: s, name: t.dataset.name, nameAr: t.dataset.namear || null }); S.set('favs', st.favs); if (!st.main) { const m = st.search.list.find((x) => x.slug === s) || { slug: s, name: t.dataset.name }; setMain(m); } else render(); return; }
  if (a === 'open') { if (!st.main) { const m = st.search.list.find((x) => x.slug === t.dataset.slug); if (m) setMain(m); return; } openDetail(t.dataset.slug); return; }
  if (a === 'setmain' && st.detail && st.detail.m) { setMain(st.detail.m); return; }
  if (a === 'route' && st.detail && st.detail.m) { const m = st.detail.m; N.open(`https://www.google.com/maps/dir/?api=1&destination=${m.latitude},${m.longitude}`); return; }
  if (a === 'call' && st.detail && st.detail.m) { location.href = 'tel:' + st.detail.m.phone; return; }
  if (a === 'don') { N.open(st.m && st.m.donationUrl); return; }
  if (a === 'don2') { N.open(st.detail && st.detail.m && st.detail.m.donationUrl); return; }
  if (a === 'tv') { st.timesView = t.dataset.v; st.monthOff = 0; render(); return; }
  if (a === 'mo') { st.monthOff += +t.dataset.d; render(); return; }
  if (a === 'evf') { st.evFilter = t.dataset.v; render(); return; }
  if (a === 'bell' || a === 'non') { const k = t.dataset.k, s = st.notif[k] || {}; s.on = s.on === false; st.notif[k] = s; S.set('notif', st.notif); keepRender(); reschedule(); return; }
  if (a === 'rem') { const k = t.dataset.k, s = st.notif[k] || {}; s.reminder = +t.dataset.v; st.notif[k] = s; S.set('notif', st.notif); render(); reschedule(); return; }
  if (a === 'kahf') { st.notif.kahf = st.notif.kahf === false; S.set('notif', st.notif); keepRender(); reschedule(); return; }
  if (a === 'tap') { st.tasbih = st.tasbih >= 100 ? 0 : st.tasbih + 1; S.set('tasbih', st.tasbih); if (navigator.vibrate) navigator.vibrate([33, 66, 100].includes(st.tasbih) ? 120 : 12); render(); return; }
  if (a === 'treset') { st.tasbih = 0; S.set('tasbih', 0); render(); return; }
  if (a === 'rprev') { st.ramPreview = !st.ramPreview; S.set('ramPreview', st.ramPreview); pushWidgets(); if (!ramOn() && st.tab === 'ramadan') st.tab = 'home'; keepRender(); return; }
  if (a === 'rodd') { st.ramOdd = t.dataset.v === '1'; render(); return; }
  if (a === 'rshare') { const txt = ramText(); if (navigator.share) { navigator.share({ text: txt }).catch(() => {}); } else N.open('https://wa.me/?text=' + encodeURIComponent(txt)); return; }
  if (a === 'voice') { st.notif.voice = t.dataset.v; S.set('notif', st.notif); render(); reschedule(); return; }
  if (a === 'play') { playVoice(t.dataset.v); return; }
});
document.addEventListener('change', (ev) => {
  const t = ev.target; if (!t.classList || !t.classList.contains('vsel')) return;
  const k = t.dataset.k;
  if (k === 'suhoor') st.notif.suhoor = +t.value; else { const s = st.notif[k] || {}; s.voice = t.value; st.notif[k] = s; }
  S.set('notif', st.notif); reschedule();
});
let compassOn = false;
function startCompass() {
  if (compassOn) return; compassOn = true;
  N.position().then((p) => { if (p) { st.pos = p; S.set('pos', p); if (st.tab === 'qibla') keepRender(); } });
  let lastUi = 0, firstSeen = false;
  const h = (e) => {
    const v = e.webkitCompassHeading != null ? e.webkitCompassHeading : (e.absolute || e.type === 'deviceorientationabsolute') && e.alpha != null ? 360 - e.alpha : null; if (v == null) return;
    if (e.webkitCompassAccuracy != null) st.hdAcc = e.webkitCompassAccuracy;
    st.hdRaw.push(v); if (st.hdRaw.length > 20) st.hdRaw.shift();
    // lissage circulaire : l'aiguille ne tremble pas
    st.heading = st.heading == null ? v : (st.heading + angDiff(v, st.heading) * 0.25 + 360) % 360;
    if (st.tab !== 'qibla') return;
    if (!firstSeen) { firstSeen = true; if (!$('#rose') || !$('#kmsg')) { keepRender(); return; } }
    const r = $('#rose'); if (r) r.setAttribute('transform', `rotate(${-st.heading} 150 150)`);
    const now = Date.now(); if (now - lastUi < 250) return; lastUi = now;
    const Sx = qState(), w = $('#kwrap'), k = $('#kok'), m = $('#kmsg'), sb = $('#ksub'), ac = $('#kacc');
    if (w) w.classList.toggle('ok', Sx.ok); if (k) k.classList.toggle('on', Sx.ok); if (m) m.innerHTML = Sx.msg; if (sb && Sx.sub) sb.textContent = Sx.sub; if (ac) ac.innerHTML = qAcc();
    if (Sx.ok && !st.kOk && navigator.vibrate) navigator.vibrate([60, 60, 60]);
    st.kOk = Sx.ok;
  };
  window.addEventListener('deviceorientationabsolute', h); window.addEventListener('deviceorientation', h);
}
// Tick : compte à rebours chaque seconde sans tout redessiner
let lastMin = -1;
setInterval(() => {
  if (!st.days || !st.m) return;
  const now = new Date(), nx = E.nextPrayer(st.days, now, tz()), cd = $('#cd');
  if (cd && nx) cd.textContent = E.fmtDur(nx.phase === 'before' ? nx.adhan - now : nx.iqama - now);
  const cd2 = $('#cd2'); if (cd2 && nx) cd2.innerHTML = lgDur(nx.phase === 'before' ? nx.adhan - now : nx.iqama - now);
  document.querySelectorAll('[data-to]').forEach((el) => { const v = +el.dataset.to; if (v) el.textContent = E.fmtDur(v - now); });
  const m = now.getMinutes();
  if (m !== lastMin) { if (lastMin !== -1 && (st.tab === 'home' || st.tab === 'times') && !st.sub) { const sc = $('#scr'), y = sc ? sc.scrollTop : 0; if (!st.days.some((d) => d.date === E.addDays(today(), 1))) recompute(); render(); const s2 = $('#scr'); if (s2) s2.scrollTop = y; } lastMin = m; }
}, 1000);
// Mise à jour : à l'ouverture, au retour dans l'app, et toutes les 2 min si la version change
N.onResume(() => loadMain(true));
N.onBack(() => { if (st.tab === 'coran' && coran.back()) return; if (st.tab === 'azkar' && azkar.back()) return; if (st.sub) { st.sub = null; st.detail = null; render(); } else if (st.tab !== 'home') { st.tab = 'home'; render(); } });
let ver = null;
setInterval(async () => { if (!st.main || document.hidden) return; const v = await API.version(st.main.slug); if (v != null && ver != null && v !== ver) loadMain(true); if (v != null) ver = v; }, 120000);
// Styles du mode Ramadan et du son intégrés ici : l'écran reste correct même si app.css n'est pas à jour
(() => { try { const el = document.createElement('style'); el.textContent = '.rban{display:flex;align-items:center;gap:10px;background:linear-gradient(90deg,rgba(233,185,85,.22),rgba(233,185,85,.06));border:1px solid rgba(233,185,85,.35);border-radius:16px;padding:9px 12px;font-size:14px}.rhero{margin-top:12px;text-align:center;padding:18px 16px 14px;position:relative;overflow:hidden;border-radius:26px}.rhero .lant{position:absolute;top:-4px;left:20px;width:24px}.rhero .lant.r{left:auto;right:20px;top:4px}.rhero .cd{margin-top:2px}.rhero .ar{font-size:19px}.rbar{height:8px;border-radius:5px;background:rgba(255,255,255,.1);margin:12px 4px 6px;position:relative}.rbar b{position:absolute;left:0;top:0;bottom:0;border-radius:5px;background:linear-gradient(90deg,#86b2ff,#e9b955)}.rbar i{position:absolute;top:-5px;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:#ffd98a;box-shadow:0 0 12px #e9b955}.rtr{grid-template-columns:96px repeat(4,1fr)}.rtr.n4{grid-template-columns:110px repeat(3,1fr)}.rtr span:first-child{white-space:nowrap}.voice{display:flex;align-items:center;gap:8px;padding:9px 12px;margin-top:8px}.voice.on{border-color:var(--g);background:linear-gradient(160deg,rgba(233,185,85,.18),rgba(14,30,72,.5))}.rd{width:20px;height:20px;border-radius:50%;border:2px solid #6c7ca8;flex:none}.voice.on .rd{border-color:var(--g);box-shadow:inset 0 0 0 4px #0b1c46;background:var(--g)}.play{width:34px;height:34px;border-radius:50%;background:rgba(233,185,85,.15);border:1px solid rgba(233,185,85,.4);display:flex;align-items:center;justify-content:center;color:var(--g);font-size:12px;flex:none}.vrow{padding:8px 0;border-bottom:1px solid var(--l2)}.vrow:last-child{border:0}.vsel{background:rgba(6,14,36,.8);color:var(--g2);border:1px solid var(--ln);border-radius:10px;padding:6px 8px;font:inherit;font-size:12.5px;max-width:170px}'; document.head.appendChild(el); } catch {} })();
injectStyles();
setLang(st.lang);
// écran d'ouverture : logo Nidaa animé, puis fondu vers l'app
(function splash() {
  try {
    const el = document.createElement('div'); el.id = 'splash';
    el.innerHTML = `<div class="spl-glow"></div><div class="spl-pat"></div><div class="spl-c"><div class="spl-logo"><i></i><i></i>${LOGO(96)}</div><div class="spl-ar">نداء</div><div class="spl-fr">NIDAA</div><div class="spl-t">L'appel de votre mosquée</div></div>`;
    document.body.appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 600); }, 1900);
  } catch {}
})();
window.__nidaa = st;
render(); loadMain(true);
if (st.main) API.version(st.main.slug).then((v) => { ver = v; });
