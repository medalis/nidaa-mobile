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

/* dispositions de l'accueil */
.top{position:relative}
.ib.ring.on{background:rgba(233,185,85,.18);border-color:var(--g)}
.top .row.g10>.ib.ring+.ib.ring{margin-left:-2px}
.laym{position:absolute;right:0;top:52px;z-index:50;width:176px;padding:14px 12px 10px;border-radius:24px;background:rgba(14,26,64,.97);border:1px solid rgba(233,185,85,.3);box-shadow:0 18px 40px rgba(0,0,0,.5);backdrop-filter:blur(16px);animation:lmIn .18s ease-out}
@keyframes lmIn{from{opacity:0;transform:translateY(-6px) scale(.97)}}
.laym .lbl{margin:0 0 8px 6px}
.laym button{display:flex;align-items:center;gap:12px;width:100%;padding:7px 6px;border-radius:16px;color:#c9d3ef;font-size:14px;text-align:left}
.laym button span{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.06);color:#e9b955}
.laym button.on{color:#fff;font-weight:500}.laym button.on span{background:linear-gradient(180deg,#ffd98a,#e9b955);color:#1a1306}
.w360{position:relative;margin-top:8px}
.d360 text{font-family:inherit}
.c360{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;pointer-events:none}
.c360 .cal{font-size:40px;line-height:1.25}.c360 .cd{font-size:36px;margin:0}
.hl{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;margin-top:14px;border-color:rgba(233,185,85,.5)}
.hl .cd{margin:0}
.lay-l{margin-top:4px}

/* écran d'ouverture */
#splash{position:fixed;inset:0;z-index:5000;display:grid;place-items:center;overflow:hidden;background:radial-gradient(90% 60% at 15% 55%,#2a3fb0 0%,rgba(42,63,176,0) 60%),radial-gradient(80% 50% at 90% 85%,#3a2a8a 0%,rgba(58,42,138,0) 60%),linear-gradient(180deg,#070d2a 0%,#0b1c46 50%,#050a1e 100%);transition:opacity .55s ease,transform .55s ease}
#splash.out{opacity:0;transform:scale(1.04);pointer-events:none}
#splash .spl-pat{position:absolute;inset:-20%;opacity:.07;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cg fill='none' stroke='%23e9b955' stroke-width='.8'%3E%3Crect x='16' y='16' width='24' height='24'/%3E%3Crect x='16' y='16' width='24' height='24' transform='rotate(45 28 28)'/%3E%3C/g%3E%3C/svg%3E");animation:splP 12s linear infinite}
@keyframes splP{to{transform:translate(56px,56px)}}
#splash .spl-glow{position:absolute;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(233,185,85,.22),rgba(233,185,85,0) 65%);animation:splG 2.4s ease-in-out infinite}
@keyframes splG{50%{transform:scale(1.12);opacity:.7}}
#splash .spl-c{position:relative;text-align:center;animation:splIn .7s cubic-bezier(.2,.8,.2,1) both}
@keyframes splIn{from{opacity:0;transform:translateY(14px) scale(.92)}}
#splash .spl-logo{position:relative;width:164px;height:164px;margin:0 auto;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 50% 35%,#1f3c8a,#0a1840);border:2.5px solid #e9b955;box-shadow:0 0 0 8px rgba(233,185,85,.1),0 20px 50px rgba(0,0,0,.5)}
#splash .spl-logo svg{margin-left:10px}
#splash .spl-logo svg g path{opacity:.15;animation:nwave 1.6s ease-in-out infinite}
#splash .spl-logo svg g path:nth-child(2){animation-delay:.25s}#splash .spl-logo svg g path:nth-child(3){animation-delay:.5s}
#splash .spl-logo i{position:absolute;inset:-3px;border-radius:50%;border:2px solid #e9b955;opacity:0;animation:nhalo 1.6s ease-out infinite}
#splash .spl-logo i+i{animation-delay:.8s}
#splash .spl-ar{font-family:Amiri,serif;font-weight:700;font-size:44px;line-height:1.4;margin-top:22px;background:linear-gradient(180deg,#fff3cc,#e9b955 60%,#a87a2c);-webkit-background-clip:text;background-clip:text;color:transparent}
#splash .spl-fr{font-size:22px;font-weight:500;letter-spacing:.42em;margin:-4px 0 0 .42em;color:#fff}
#splash .spl-t{font-size:13px;color:#a9b8dc;margin-top:12px;letter-spacing:.04em}

/* arabe : pas d'espacement entre lettres (sinon les lettres se détachent), police lisible, sens de lecture */
body[data-lang=ar]{font-family:'Noto Sans Arabic','Segoe UI',Tahoma,sans-serif}
body[data-lang=ar] *{letter-spacing:0!important}
body[data-lang=ar] .lbl,body[data-lang=ar] .k{text-transform:none;font-size:13px}
body[data-lang=ar] .pnar,body[data-lang=ar] .arx{display:none}
body[data-lang=ar] .aza{font-size:15px;font-family:Amiri,serif;font-weight:700}
body[data-lang=ar] .cd,body[data-lang=ar] .tt,body[data-lang=ar] #cd,body[data-lang=ar] .azn{direction:ltr;unicode-bidi:isolate}
body[data-lang=ar] .back svg,body[data-lang=ar] [data-act=back] svg,body[data-lang=ar] [data-act=azback] svg,body[data-lang=ar] [data-act=qback] svg{transform:scaleX(-1)}
body[data-lang=ar] .laym{right:auto;left:0}
body[data-lang=ar] .laym button{text-align:right}
body[data-lang=ar] .mini .nxt{font-size:10px}
body[data-lang=ar] .tab.nv .tlg svg{margin-left:5px}

/* cases des prières dans l'ordre arabe (Fajr à droite), quelle que soit la langue */
.grid3{direction:rtl}
.grid3>*{direction:ltr}

/* ---------- Accueil « Ligne du jour » (20 déc. 2026) ---------- */
.hnm{white-space:normal;overflow:visible;line-height:1.25}
.top .hrow{align-items:flex-start}
.top .hrow .ar.hnm{line-height:1.55;margin-top:2px}
.lgh{display:flex;align-items:stretch;margin-top:12px;border-radius:24px;overflow:hidden;border:1px solid rgba(233,185,85,.45);background:linear-gradient(135deg,rgba(44,80,170,.75),rgba(14,32,84,.75));box-shadow:0 0 40px rgba(233,185,85,.07)}
.lgh-l{flex:1;min-width:0;padding:16px 0 14px 18px}
.lgh-cd{display:flex;align-items:baseline;gap:3px;margin-top:8px;font-variant-numeric:tabular-nums}
.lgh-cd b{font-size:50px;font-weight:300;line-height:1;letter-spacing:-.02em}
.lgh-cd u{text-decoration:none;font-size:16px;color:var(--mut);margin-right:7px}
.lgh-s{font-size:13px;color:var(--mut);margin-top:8px}.lgh-s b{color:var(--g2);font-weight:500}
.lgh-r{display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:6px 11px;border-radius:999px;border:1px solid rgba(233,185,85,.55);background:rgba(5,12,34,.35);color:var(--g);font-size:12px}
.lgh-r.off{border-color:rgba(255,255,255,.18);color:var(--mut)}
.lgh-w{flex:none;width:112px;margin:14px 14px 0 0;border-radius:56px 56px 0 0;border:1px solid rgba(233,185,85,.5);border-bottom:0;background:linear-gradient(180deg,rgba(5,12,34,.55),rgba(30,60,140,.25));display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px 4px 0}
.lgh-w .cal{font-size:42px;line-height:1.3}
.lgh-fr{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--g);margin-top:-2px}
.lgl{margin-top:10px;border-radius:22px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.09);padding:4px 12px 4px 8px}
.lgr,.lgx{position:relative;display:flex;align-items:center}
.lgr{gap:10px;min-height:52px}
.lgr+.lgr{border-top:1px solid rgba(255,255,255,.06)}
.lgr:before,.lgx:before{content:'';position:absolute;left:13px;top:0;bottom:0;width:2px;background:rgba(255,255,255,.14)}
.lgl>:first-child:before{top:50%}.lgl>:last-child:before{bottom:50%}
.lgr.past:before{background:#7fd3a6}
.lgr-d{position:relative;z-index:1;flex:none;width:28px;height:28px;display:grid;place-items:center}
.lgr-d:after{content:'';width:10px;height:10px;border-radius:50%;background:#14275e;border:2px solid rgba(255,255,255,.35)}
.lgr.past .lgr-d{font-size:11px;font-weight:700;color:#0a1236}
.lgr.past .lgr-d:after{display:none}
.lgr.past .lgr-d{background:#7fd3a6;border-radius:50%;width:18px;height:18px;margin:0 5px}
.lgr.lnx .lgr-d:after{width:13px;height:13px;background:var(--g2);border-color:var(--g2);box-shadow:0 0 0 5px rgba(233,185,85,.2),0 0 12px var(--g2);animation:lgp 2.4s ease-in-out infinite}
@keyframes lgp{50%{box-shadow:0 0 0 8px rgba(233,185,85,.08),0 0 16px var(--g2)}}
.lgr-i{flex:none;width:24px;display:grid;place-items:center}
.lgr-n{flex:1;min-width:0;display:flex;align-items:baseline;gap:8px}
.lgr-n b{font-size:16px;font-weight:500}.lgr-n i{font-style:normal;font-family:SH,serif;font-weight:700;font-size:17px;color:var(--g)}
.lgr-t{text-align:right;display:flex;flex-direction:column;align-items:flex-end}
.lgr-t b{font-size:21px;font-weight:400}.lgr-t small{font-size:11px;color:var(--mut);margin-top:2px}
.lgr.past{opacity:.5}
.lgr.sun .lgr-n b{font-weight:300}.lgr.sun .lgr-t b{font-size:18px}
.lgr.lnx{margin:3px -6px 3px -2px;padding:0 6px 0 2px;border-radius:16px;background:linear-gradient(90deg,rgba(233,185,85,.2),rgba(233,185,85,.05));border:1px solid rgba(233,185,85,.6)}
.lgr.lnx+.lgr{border-top-color:transparent}
.lgr.lnx .lgr-t b{color:var(--g2)}
.lgx{gap:8px;height:24px;font-size:11px;color:var(--g)}
.lgx:before{background:linear-gradient(#7fd3a6,var(--g))}
.lgx-d{position:relative;z-index:1;width:28px;display:grid;place-items:center}
.lgx-d:after{content:'';width:9px;height:9px;border-radius:50%;border:2px solid var(--g);background:#0b1c46}
.lgx .tt{font-weight:500}
.lgj{display:flex!important;align-items:center;gap:12px;margin-top:10px;padding:10px 14px}
.lgj-d{flex:none;width:44px;height:44px;border-radius:12px;background:rgba(233,185,85,.12);border:1px solid rgba(233,185,85,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
.lgj-d small{font-size:9.5px;color:var(--g);letter-spacing:.08em}.lgj-d b{font-size:18px;font-weight:500;margin-top:2px}
.lgj .f1{display:flex;flex-direction:column;gap:2px}
body[data-th=emeraude] .lgh{background:linear-gradient(135deg,rgba(30,120,92,.75),rgba(8,46,35,.75))}
body[data-th=bordeaux] .lgh{background:linear-gradient(135deg,rgba(130,42,72,.75),rgba(56,12,28,.75))}
body[data-th=amethyste] .lgh{background:linear-gradient(135deg,rgba(100,52,150,.75),rgba(40,16,68,.75))}
body[data-th=emeraude] .lgr-d:after,body[data-th=emeraude] .lgx-d:after{background:#0b3a2c}
body[data-th=bordeaux] .lgr-d:after,body[data-th=bordeaux] .lgx-d:after{background:#3a0f1e}
body[data-th=amethyste] .lgr-d:after,body[data-th=amethyste] .lgx-d:after{background:#2a1248}
body[data-lang=ar] .lgr-n i{display:none}
body[data-lang=ar] .lgh-cd,body[data-lang=ar] .lgr-t b,body[data-lang=ar] .lgx .tt{direction:ltr;unicode-bidi:isolate}
body[data-lang=ar] .lgh-l{padding:16px 18px 14px 0}
body[data-lang=ar] .lgh-w{margin:14px 0 0 14px}
body[data-lang=ar] .lgr:before,body[data-lang=ar] .lgx:before{left:auto;right:13px}
body[data-lang=ar] .lgl{padding:4px 8px 4px 12px}
body[data-lang=ar] .lgr-t{text-align:left;align-items:flex-start}

/* menu du bas : libellé sous chaque icône, onglet actif = pastille dorée derrière l'icône */
body .tab.nv .tpill button{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:9px}
body .tab.nv .tpill button svg{width:23px;height:23px}
body .tab.nv .tpill button em{position:relative;z-index:1;font-style:normal;font-size:10px;line-height:1;margin-top:5px;color:#8c9ac2;white-space:nowrap}
body .tab.nv .tpill button.on{color:#1a1306}
body .tab.nv .tpill button.on em{color:var(--g);font-weight:600}
body .tab.nv .tpill button.on:before{top:5px;width:46px;height:29px;margin:0 0 0 -23px;border-radius:15px}
`;
export function injectStyles() { try { const el = document.createElement('style'); el.id = 'nidaa-v11'; el.textContent = CSS; document.head.appendChild(el); } catch {} }
