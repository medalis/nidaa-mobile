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
`;
export function injectStyles() { try { const el = document.createElement('style'); el.id = 'nidaa-v11'; el.textContent = CSS; document.head.appendChild(el); } catch {} }
