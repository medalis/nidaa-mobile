// Styles des écrans Coran, Qibla, Réglages et des thèmes (v1.1) — injectés par le code pour rester à jour avec lui
const CSS = `
@font-face{font-family:QA;font-weight:400;src:url(fonts/amiri-quran-arabic-400-normal.woff2)}
:root{--t:#5fd3c6}
.dim{opacity:.45}.ib.dim{opacity:.45}
.qseg{display:flex;gap:2px;background:rgba(255,255,255,.07);border-radius:999px;padding:3px}
.qseg button{display:flex;align-items:center;gap:5px;padding:7px 12px;border-radius:999px;font-size:13px;color:var(--mut)}
.qseg button.on{background:var(--g);color:#2a1903;font-weight:600}
.qres{padding:14px;border:1.5px solid var(--g)!important}
.qarn{font-family:QA,serif;font-size:30px;color:var(--g2);direction:rtl;flex:none;line-height:1.3}
.qarn.sm{font-size:21px;color:var(--g)}
.qbar{height:6px;border-radius:4px;background:rgba(0,0,0,.3);margin:12px 0 8px;overflow:hidden}.qbar b{display:block;height:100%;background:linear-gradient(90deg,var(--t),var(--g));border-radius:4px}
.qgo{background:var(--g);color:#2a1903;font-weight:600;font-size:13px;padding:7px 16px;border-radius:999px}
.qopt{padding:10px 2px;border-bottom:1px solid var(--l2)}.qopt:last-child{border:0}
.qlst{padding:4px 12px}
.qrow{display:flex;align-items:center;gap:12px;width:100%;padding:11px 0;border-bottom:1px solid var(--l2)}.qrow:last-child{border:0}
.qnum{min-width:34px;height:34px;padding:0 4px;border-radius:10px;background:rgba(233,185,85,.12);color:var(--g);display:flex;align-items:center;justify-content:center;font-size:13px;flex:none}
.qhdr{position:sticky;top:calc(-10px - var(--sat));z-index:5;margin:calc(-10px - var(--sat)) -18px 0;padding:calc(6px + var(--sat)) 10px 6px;background:rgba(6,12,32,.94);backdrop-filter:blur(10px);border-bottom:1px solid var(--l2)}
.qhead{margin-top:12px;padding:14px;text-align:center}
.qcal{font-family:RQ,serif;font-weight:700;font-size:42px;line-height:1.4;color:var(--g2)}
.qbism{font-family:QA,serif;font-size:28px;text-align:center;color:var(--g2);margin:16px 0 4px;direction:rtl}
.qpg{display:flex;align-items:center;gap:10px;margin:14px 0 4px;color:var(--g);font-size:11px;letter-spacing:.12em;text-transform:uppercase}.qpg:before,.qpg:after{content:"";flex:1;height:1px;background:var(--ln)}
.qv{padding:14px 4px;border-bottom:1px solid var(--l2);border-radius:12px;transition:background .3s}
.qv.play{background:rgba(95,211,198,.12)}
.qv.qresume{background:rgba(233,185,85,.14);box-shadow:inset 3px 0 0 var(--g);transition:background 1.2s,box-shadow 1.2s}
.qtoast{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:50;display:flex;align-items:center;gap:8px;padding:10px 16px;border-radius:99px;background:rgba(6,12,32,.94);border:1px solid rgba(233,185,85,.45);color:#f4f6ff;font-size:13px;white-space:nowrap;box-shadow:0 10px 30px rgba(0,0,0,.4);animation:qtIn .35s ease-out;transition:opacity .5s,transform .5s}
.qtoast b{color:var(--g);font-weight:600}.qtoast.out{opacity:0;transform:translate(-50%,10px)}
@keyframes qtIn{from{opacity:0;transform:translate(-50%,10px)}}
.qar{font-family:QA,serif;direction:rtl;text-align:right;line-height:2.05;color:var(--fg)}
.qn{color:var(--g);font-size:.8em;white-space:nowrap}
.qbm{vertical-align:middle}
.qfr{font-size:14.5px;line-height:1.6;color:#cfd8f0;margin-top:6px}.qfr b{color:var(--g);font-weight:500}
.qsel{display:flex;gap:6px;margin:6px 0 4px}.qsel button{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11.5px;color:var(--g2);padding:9px 4px;border-radius:12px;border:1px solid var(--ln);background:rgba(0,0,0,.2)}
.qmini{position:fixed;left:10px;right:10px;bottom:calc(80px + var(--sab));z-index:999;display:flex;align-items:center;gap:6px;padding:6px 6px 6px 8px;border-radius:18px;background:rgba(14,30,72,.97);border:1px solid var(--t);box-shadow:0 6px 20px rgba(0,0,0,.4)}
.scr.withmini{bottom:calc(136px + var(--sab))}
.kdeg{font-weight:300;font-size:64px;line-height:1;color:var(--g2);font-variant-numeric:tabular-nums}
.kwrap{margin:10px auto 0;width:290px;border-radius:50%}.kwrap svg{display:block}
.kwrap.ok circle:first-of-type{stroke:var(--t)}
.kok{margin-top:10px;padding:12px;text-align:center}
.kok.on{border-color:var(--t)!important;background:linear-gradient(160deg,rgba(40,130,120,.45),rgba(10,50,48,.6))!important}.kok.on #kmsg{color:var(--t)}
.kok svg{vertical-align:-3px}
.kacc{display:flex;justify-content:space-between;gap:8px;margin-top:8px;font-size:12px;color:var(--mut)}.kacc svg{vertical-align:-3px}
.kaabapin i{display:block;width:26px;height:26px;border-radius:5px;background:#0b0b0b;border:2px solid #e9b955;box-shadow:inset 0 7px 0 -3px #0b0b0b,inset 0 10px 0 -3px #e9b955}
.ngrid{display:grid;grid-template-columns:1fr 64px 76px;align-items:center;justify-items:center;padding:7px 0;border-bottom:1px solid var(--l2)}.ngrid>:first-child{justify-self:start}
.ngrid.nh{font-size:12px;color:var(--mut);padding-top:0}
.sw{display:inline-block;vertical-align:middle}.ngrid button{display:flex;align-items:center;justify-content:center}.ngrid .sw{transform:scale(.9)}
.srow2{padding:10px 0;border-bottom:1px solid var(--l2)}.srow2:last-child{border:0;padding-bottom:0}
.slist{padding:2px 14px}
.srow{display:flex;align-items:center;gap:12px;width:100%;padding:12px 0;border-bottom:1px solid var(--l2)}.srow:last-child{border:0}
.swatch{width:28px;height:28px;border-radius:50%;border:2px solid rgba(255,255,255,.25)}.swatch.on{border-color:var(--g);box-shadow:0 0 0 3px rgba(233,185,85,.3)}
.pill.dim{opacity:.4}
body[data-th=emeraude]{background:radial-gradient(600px 560px at 50% 12%,#1b6a52,#0b3a2d 55%,#03150f) fixed;--cA:rgba(30,110,84,.5);--cB:rgba(8,46,35,.6)}
body[data-th=bordeaux]{background:radial-gradient(600px 560px at 50% 12%,#7a2742,#3f1022 55%,#14040a) fixed;--cA:rgba(122,40,68,.5);--cB:rgba(56,12,28,.6)}
body[data-th=amethyste]{background:radial-gradient(600px 560px at 50% 12%,#5b2e8c,#2c1248 55%,#0f0619) fixed;--cA:rgba(96,50,140,.5);--cB:rgba(40,16,68,.6)}
body[data-th=emeraude] .hero,body[data-th=emeraude] .tasb,body[data-th=emeraude] .dph{background:linear-gradient(180deg,rgba(30,120,92,.6),rgba(8,46,35,.6))}
body[data-th=bordeaux] .hero,body[data-th=bordeaux] .tasb,body[data-th=bordeaux] .dph{background:linear-gradient(180deg,rgba(130,42,72,.6),rgba(56,12,28,.6))}
body[data-th=amethyste] .hero,body[data-th=amethyste] .tasb,body[data-th=amethyste] .dph{background:linear-gradient(180deg,rgba(100,52,150,.6),rgba(40,16,68,.6))}
body[data-th=emeraude] .tab,body[data-th=emeraude] .qhdr{background:rgba(3,24,18,.95)}
body[data-th=bordeaux] .tab,body[data-th=bordeaux] .qhdr{background:rgba(26,6,13,.95)}
body[data-th=amethyste] .tab,body[data-th=amethyste] .qhdr{background:rgba(18,8,32,.95)}
body[data-th=emeraude] .qmini{background:rgba(8,50,38,.97)}body[data-th=bordeaux] .qmini{background:rgba(60,14,30,.97)}body[data-th=amethyste] .qmini{background:rgba(42,18,72,.97)}

/* améliorations de l'app actuelle (déc. 2026) */
.mini{position:relative;padding:12px 4px 9px}
.mini .miq{font-size:10.5px;color:var(--mut);margin-top:1px;white-space:nowrap}
.mini.now .miq{color:var(--g2)}
.mini .nxt{position:absolute;top:-8px;left:50%;transform:translateX(-50%);font-size:8.5px;font-weight:600;letter-spacing:.12em;padding:2px 7px;border-radius:8px;background:var(--g);color:#1a1306;white-space:nowrap}
.hpg{width:190px;height:3px;border-radius:2px;background:rgba(255,255,255,.12);margin:12px auto 8px;overflow:hidden}.hpg b{display:block;height:100%;border-radius:2px;background:linear-gradient(90deg,#a87a2c,#ffd98a)}
.hrem svg{vertical-align:-2px}
.med{width:52px;height:52px}
.pnar{font-size:14px;color:var(--mut);margin-left:8px;font-weight:400}
.prow.now .pnar{color:var(--g2)}
.ptt{text-align:right}.pdans{font-size:11px;font-weight:600;letter-spacing:.06em;color:var(--g);margin-top:-2px}

/* barre du bas flottante (style pilule) */
body .tab.nv{background:transparent!important;border:0;height:calc(86px + var(--sab));padding:0 14px calc(var(--sab) + 12px);align-items:flex-end;gap:10px;backdrop-filter:none;-webkit-backdrop-filter:none;pointer-events:none}
body .tab.nv:before{content:'';position:absolute;left:0;right:0;bottom:0;height:calc(118px + var(--sab));background:linear-gradient(180deg,rgba(4,9,26,0),rgba(4,9,26,.85) 45%,rgba(4,9,26,.97));z-index:-1}
body .tab.nv>*{pointer-events:auto}
body .tab.nv .tlg{flex:none;width:62px;height:62px;border-radius:50%;background:radial-gradient(circle at 50% 35%,#1f3c8a,#0a1840);border:2px solid rgba(233,185,85,.45);box-shadow:0 10px 26px rgba(0,0,0,.45);display:grid;place-items:center;transition:.2s}
body .tab.nv .tlg.on{border-color:#e9b955;box-shadow:0 0 0 4px rgba(233,185,85,.16),0 10px 26px rgba(0,0,0,.45)}
body .tab.nv .tpill{flex:1;height:62px;border-radius:31px;background:rgba(14,26,64,.9);border:1px solid rgba(233,185,85,.2);display:flex;align-items:center;justify-content:space-around;box-shadow:0 10px 30px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.06);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}
body .tab.nv .tpill button{position:relative;height:100%;color:#7e8db8;gap:0}
body .tab.nv .tpill button.on{color:#e9b955}
body .tab.nv .tpill button i{position:absolute;bottom:9px;width:4px;height:4px;border-radius:50%;background:#e9b955;opacity:0}
body .tab.nv .tpill button.on i{opacity:1}
body[data-th=emeraude] .tab.nv .tpill{background:rgba(6,40,30,.9)}body[data-th=emeraude] .tab.nv .tlg{background:radial-gradient(circle at 50% 35%,#16614c,#052b20)}
body[data-th=bordeaux] .tab.nv .tpill{background:rgba(44,10,22,.9)}body[data-th=bordeaux] .tab.nv .tlg{background:radial-gradient(circle at 50% 35%,#6e2340,#2a0812)}
body[data-th=amethyste] .tab.nv .tpill{background:rgba(32,14,56,.9)}body[data-th=amethyste] .tab.nv .tlg{background:radial-gradient(circle at 50% 35%,#563090,#1e0b38)}

/* logo Nidaa animé : les ondes de l'appel partent l'une après l'autre, halo doré qui respire */
body .tab.nv .tlg svg g path{opacity:.15;animation:nwave 2.6s ease-in-out infinite}
body .tab.nv .tlg svg g path:nth-child(2){animation-delay:.35s}
body .tab.nv .tlg svg g path:nth-child(3){animation-delay:.7s}
@keyframes nwave{0%,100%{opacity:.15}25%,55%{opacity:1}}
body .tab.nv .tlg:after{content:'';position:absolute;inset:-2px;border-radius:50%;border:2px solid #e9b955;opacity:0;animation:nhalo 2.6s ease-out infinite;pointer-events:none}
body .tab.nv .tlg{position:relative}
@keyframes nhalo{0%{transform:scale(1);opacity:.55}70%,100%{transform:scale(1.32);opacity:0}}

body .tab.nv .tlg svg{margin-left:5px}
body .scr{bottom:0;padding-bottom:calc(108px + var(--sab))}
body .qmini{bottom:calc(96px + var(--sab))}
body .qtoast{bottom:calc(160px + env(safe-area-inset-bottom))}

/* onglet actif : rond doré plein (comme la pilule Mawaqit) */
body .tab.nv .tpill button{flex:1}
body .tab.nv .tpill button svg{position:relative;z-index:1;transition:.2s}
body .tab.nv .tpill button.on{color:#1a1306}
body .tab.nv .tpill button.on:before{content:'';position:absolute;left:50%;top:50%;width:48px;height:48px;margin:-24px 0 0 -24px;border-radius:50%;background:linear-gradient(180deg,#ffd98a,#e9b955);box-shadow:0 4px 14px rgba(233,185,85,.35)}
body .tab.nv .tpill button i{display:none}
/* Azkar */
.azq{display:flex;align-items:center;gap:10px;margin-top:12px;height:48px;padding:0 16px;border-radius:24px;background:rgba(255,255,255,.06);border:1px solid var(--ln)}
.azq input{flex:1;background:none;border:0;outline:0;color:inherit;font:inherit;font-size:15px}
.azg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
.azc{position:relative;display:flex;flex-direction:column;align-items:center;gap:7px;padding:16px 6px 12px;border-radius:22px;background:rgba(255,255,255,.045);border:1px solid var(--ln);color:inherit;text-align:center;min-height:142px}
.azc .azst{position:absolute;top:7px;right:7px;padding:2px}
.azi{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 50% 35%,rgba(233,185,85,.22),rgba(233,185,85,.06));border:1px solid rgba(233,185,85,.3)}
.azi.big{width:72px;height:72px}
.azt{font-size:13px;font-weight:500;line-height:1.25}
.aza{font-size:13px;color:var(--g2);line-height:1.2}
.azh{display:flex;flex-direction:column;align-items:center;gap:6px;margin:6px 0 14px;text-align:center}
.azd{padding:18px 16px 14px;margin-top:10px;border-radius:22px}
.azd.done{border-color:rgba(233,185,85,.55);background:linear-gradient(180deg,rgba(233,185,85,.1),rgba(233,185,85,.02))}
.azar{font-size:23px;line-height:2;text-align:right}
.azfr{color:#c9d3ef;line-height:1.5;margin-top:8px}
.azn{flex:none;white-space:nowrap;display:flex!important;align-items:baseline;justify-content:center;gap:1px;min-width:62px;height:40px;padding:0 14px;border-radius:20px;border:1.5px solid var(--g);color:var(--g2);font-size:16px;font-weight:500;display:grid;place-items:center;line-height:40px}
.azn i{font-style:normal;font-size:12px;opacity:.7}
.azd.done .azn{background:var(--g);border-color:var(--g)}
`;
export function injectStyles() { try { const el = document.createElement('style'); el.id = 'nidaa-v11'; el.textContent = CSS; document.head.appendChild(el); } catch {} }
