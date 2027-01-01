// Reel H110 (1110) — Roommate moment · style A (illustrated) · unvoiced, loops. Idea L26 (the dishwasher is clean, the sink is full), cut to one day.
// 09:00, 14:00, 20:00: a different roommate puts one dirty thing on the sink tower (plate, mug, pot), looks down at the dishwasher's blue "נקי" light, and walks off.
// 22:00: someone finally opens the dishwasher, takes ONE clean mug out and closes it. Punch: "ספל אחד. / המדיח עדיין מלא."
// Loop: tomorrow 09:00, that same mug lands on top of the tower: "…והספל לכיור."
// Cover (white, light kitchen panel): "המדיח נקי. / הכיור מלא." + the closed dishwasher with its blue light and the full sink tower.
// Prompt pill "שלחו למי שלא / מרוקנים את המדיח." at 1.4 s, returns on the brand ending.
const DUR=10.6;
const COVER_END=0.4,P0=1.4,P1=3.9,B2=1.9,B2b=3.2,B3=4.6,PUNCH=6.6,B5=8.3,E0=9.7;
const SCENES=[['a',0,B3],['b',B3,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C',WALL='#EEF3FB';

/* ---------- small static wordmark, frame 0 until the brand ending ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(smallWM,0,E0,{anim:'none',fo:0});

/* ---------- the kitchen, 900 x 690 ---------- */
const CT=350;                          // counter top
const TX=662,TB=CT+6;                  // tower x and base
const RM=[{hair:'curly',shirt:BLUE},{hair:'bun',shirt:'#fff'},{hair:'short',shirt:PALE}];
// the tower: type, drop time (null = already there), who carries it
const DISH=[
  {k:'plate',dx:-6},{k:'bowl',dx:8},{k:'plate',dx:-10},
  {k:'plate',dx:12,t:0.95,who:0},
  {k:'mug',dx:-14,t:2.35,who:1},
  {k:'pot',dx:6,t:3.65,who:2},
  {k:'mugc',dx:-4,t:8.85,who:0}];
const HT={plate:22,bowl:46,mug:60,mugc:60,pot:84};
// who is at the counter and when: [in, out, roommate, looks at the dishwasher from]
const VIS=[[0.4,1.85,0,1.2],[1.9,3.15,1,2.6],[3.2,4.55,2,3.9],[4.65,9.6,0,99]];
const OPEN0=5.0,OPEN1=5.35,TAKE=5.55,CLOSE0=5.85,CLOSE1=6.15;

function itemSVG(k,x,y,r){ // x = centre, y = bottom of the item
  let s='';
  if(k==='plate')s=`<rect x="-100" y="-22" width="200" height="22" rx="11" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M-60 -11 H40" stroke="${PALE}" stroke-width="6" stroke-linecap="round"/>`;
  else if(k==='bowl')s=`<path d="M-78 -46 H78 Q74 0 0 0 Q-74 0 -78 -46Z" fill="${PALE}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-40 -30 q10 8 20 0 q10 -8 20 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  else if(k==='mug'||k==='mugc'){const f=k==='mug'?'#fff':'#fff';s=`<path d="M34 -46 Q64 -46 64 -28 Q64 -10 34 -12" fill="none" stroke="${INK}" stroke-width="8"/><rect x="-40" y="-60" width="76" height="60" rx="12" fill="${f}" stroke="${INK}" stroke-width="6"/><rect x="-40" y="-44" width="76" height="14" fill="${BLUE}"/><rect x="-40" y="-60" width="76" height="60" rx="12" fill="none" stroke="${INK}" stroke-width="6"/>`;
    if(k==='mug')s+=`<path d="M-24 -8 q6 -10 12 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`}
  else if(k==='pot')s=`<rect x="-118" y="-62" width="40" height="16" rx="8" fill="${INK}"/><rect x="78" y="-62" width="40" height="16" rx="8" fill="${INK}"/><rect x="-86" y="-84" width="172" height="84" rx="14" fill="${DARK2}" stroke="${INK}" stroke-width="6"/><path d="M-60 -60 q14 12 28 0 q14 -12 28 0 q14 12 28 0" fill="none" stroke="${PALE}" stroke-width="6" stroke-linecap="round"/>`;
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(r||0).toFixed(2)})">${s}</g>`}
const landed=(it,t,cv)=>cv?it.k!=='mugc':(it.t==null||t>=it.t);
function wobble(t){let a=0;for(const it of DISH){if(it.t==null||t<it.t)continue;const d=t-it.t,A=it.k==='pot'?7:it.k==='plate'?4:5;a+=A*Math.exp(-d*2.6)*Math.sin(d*13)}
  if(t>PUNCH&&t<PUNCH+1.2)a+=2.5*Math.exp(-(t-PUNCH)*2)*Math.sin((t-PUNCH)*11);return a}
function towerTop(t,cv){let y=TB;for(const it of DISH)if(landed(it,t,cv))y-=HT[it.k];return y}
function towerSVG(t,cv){const a=cv?0:wobble(t);let y=TB,s=`<g transform="rotate(${a.toFixed(2)} ${TX} ${TB})">`;
  for(const it of DISH){if(!landed(it,t,cv))continue;
    const fall=!cv&&it.t!=null&&t<it.t+.12?(1-(t-it.t)/.12)*34:0;
    s+=itemSVG(it.k,TX+it.dx,y-fall,(it.dx%3)*.6);y-=HT[it.k]}
  return s+`</g>`}

/* the roommate behind the counter */
function who(t,cv){if(cv)return {i:2,up:1,look:1,mood:'cover'};
  for(const [a,b,i,lk] of VIS){if(t>=a-.02&&t<b){const up=outBack(clamp((t-a)/.22))*(1-clamp((t-b+.2)/.2));return {i,up,look:t>=lk&&t<lk+.55?1:0,a,b}}}return null}
function face(w,t){
  if(w.mood==='cover')return {eyes:'narrow',brow:'sus',mouth:'flat',look:1,lookY:0};
  if(w.look)return {eyes:'open',brow:'flat',mouth:'flat',look:-1,lookY:1};
  if(w.i===0&&w.a>4){ // the 22:00 roommate
    if(t<OPEN0)return {eyes:'open',brow:'up',mouth:'smile',look:-1,lookY:1};
    if(t<CLOSE1)return {eyes:'wide',brow:'up',mouth:'o',look:-1,lookY:1};
    if(t<B5)return {eyes:'closed',mouth:'smile',hearts:t<PUNCH};
    return {eyes:'open',brow:'flat',mouth:'smile',look:1,lookY:-1}}
  return {eyes:'open',brow:'flat',mouth:'smile',look:1,lookY:-.5}}
function carrying(t){ // the item in the hand: [item, x, y]
  for(const it of DISH){if(it.t==null)continue;const a=it.t-.42;if(t>=a&&t<it.t){const k=inOut(clamp((t-a)/.38));
    const top=towerTop(it.t-.001,0)-34;return [it,330+(TX-330)*k,310+(top-310)*k-Math.sin(k*Math.PI)*60]}}
  if(t>=TAKE&&t<8.43){ // the clean mug, from the dishwasher into the hand, held until the loop
    const k=inOut(clamp((t-TAKE)/.3));return [{k:'mugc'},300+(360-300)*k,480+(330-480)*k]}
  return null}

function dishwasher(t,cv){const o=cv?0:clamp((t-OPEN0)/(OPEN1-OPEN0))*(1-clamp((t-CLOSE0)/(CLOSE1-CLOSE0)));
  let s=`<rect x="50" y="${CT+24}" width="360" height="${664-CT-24}" fill="${DARK2}"/>`;
  // racks full of clean dishes (seen only when open)
  if(o>0){for(let r=0;r<2;r++){const y=CT+80+r*80;s+=`<path d="M70 ${y+40} H390" stroke="${GREY}" stroke-width="5"/>`;
      for(let j=0;j<8;j++){const x=88+j*38;const gone=r===0&&j===5&&t>=TAKE;if(gone)continue;
        s+=r===0&&j===5?`<rect x="${x-14}" y="${y}" width="30" height="40" rx="6" fill="#fff" stroke="${INK}" stroke-width="4"/>`:`<rect x="${x-6}" y="${y-8}" width="12" height="48" rx="6" fill="#fff" stroke="${INK}" stroke-width="4"/>`}}
    s+=`<path d="M120 ${CT+58} l8 -8 l8 8 l-8 8z M330 ${CT+150} l8 -8 l8 8 l-8 8z" fill="${BLUE}"/>`}
  const dh=(664-CT-24)*(1-.9*o),dy=664-dh;
  s+=`<rect x="50" y="${dy.toFixed(1)}" width="360" height="${dh.toFixed(1)}" rx="10" fill="#fff" stroke="${INK}" stroke-width="7"/>`;
  if(o<.5){const ly=dy;s+=`<rect x="76" y="${(ly+40).toFixed(1)}" width="130" height="14" rx="7" fill="${INK}"/>`;
    // the control strip: a blue light and "נקי"
    const pulse=!cv&&who(t,0)&&who(t,0).look?1+.18*Math.sin(t*16):1;
    s+=`<rect x="226" y="${(ly+20).toFixed(1)}" width="168" height="66" rx="33" fill="${INK}"/>
      <circle cx="260" cy="${(ly+53).toFixed(1)}" r="${(14*pulse).toFixed(1)}" fill="${BLUE}"/>
      <text x="330" y="${(ly+68).toFixed(1)}" text-anchor="middle" font-family="F" font-weight="600" font-size="44" fill="#fff">נקי</text>`;
    if(pulse>1||(t>=PUNCH&&t<B5))s+=`<circle cx="260" cy="${(ly+53).toFixed(1)}" r="${(40+Math.sin(t*9)*5).toFixed(1)}" fill="none" stroke="${BLUE}" stroke-width="6" stroke-dasharray="12 10"/>`}
  return s}

const CHIP=t=>t<B2?'09:00':t<B2b?'14:00':t<B3?'20:00':t<B5?'22:00':'מחר, 09:00';
function kitchenSVG(t,cv){
  let s=`<svg viewBox="0 0 900 690" width="900" height="690" style="display:block"><rect x="0" y="0" width="900" height="690" fill="${WALL}"/>`;
  // window-tiles on the wall
  s+=`<path d="M470 110 H880 M470 190 H880 M470 270 H880" stroke="#DCE6F7" stroke-width="4"/>`;
  // the faucet
  s+=`<path d="M840 ${CT} V190 Q840 154 804 154 H780" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><rect x="766" y="152" width="24" height="26" rx="6" fill="${INK}"/>`;
  // the roommate (behind the counter)
  const w=who(t,cv);
  if(w){const y=120+(1-w.up)*260;s+=`<g transform="translate(130 ${y.toFixed(1)})">${charSVG(Object.assign({w:200,hair:RM[w.i].hair,shirt:RM[w.i].shirt},face(w,t)))}</g>`}
  // the tower in the sink
  s+=towerSVG(t,cv);
  // the counter, the sink rim, cupboards
  s+=`<rect x="0" y="${CT}" width="900" height="24" fill="#fff" stroke="${INK}" stroke-width="7"/>
      <rect x="470" y="${CT-8}" width="384" height="20" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/>
      <rect x="430" y="${CT+24}" width="450" height="${664-CT-24}" fill="#fff" stroke="${INK}" stroke-width="7"/>
      <path d="M655 ${CT+24} V664" stroke="${INK}" stroke-width="6"/><circle cx="630" cy="${CT+80}" r="9" fill="${INK}"/><circle cx="680" cy="${CT+80}" r="9" fill="${INK}"/>`;
  s+=dishwasher(t,cv);
  // the arm and what it carries
  const c=cv?null:carrying(t);
  if(c&&w){const sh=RM[w.i].shirt,[it,x,y]=c;
    s+=`<path d="M320 ${(330+(1-w.up)*260).toFixed(1)} L${x.toFixed(1)} ${(y-14).toFixed(1)}" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M320 ${(330+(1-w.up)*260).toFixed(1)} L${x.toFixed(1)} ${(y-14).toFixed(1)}" stroke="${sh}" stroke-width="28" stroke-linecap="round"/>`;
    s+=itemSVG(it.k,x,y+12,0)+`<circle cx="${(x-30).toFixed(1)}" cy="${(y-14).toFixed(1)}" r="22" fill="#fff" stroke="${INK}" stroke-width="6"/>`}
  s+=`<rect x="0" y="664" width="900" height="26" fill="${PALE}"/>`;
  const ch=cv?'':CHIP(t),tm=ch.length>5;
  if(ch)s+=`<rect x="${250-(tm?140:85)}" y="24" width="${tm?280:170}" height="62" rx="31" fill="${tm?BLUE:INK}"/><text x="250" y="69" text-anchor="middle" font-family="F" font-weight="600" font-size="40" fill="#fff" direction="rtl">${ch}</text>`;
  return s+`</svg>`}
const PANEL=`left:90px;top:706px;width:900px;height:690px;border-radius:40px;overflow:hidden;background:${WALL};box-shadow:0 0 0 6px ${INK}`;

/* ---------- COVER (white, light kitchen panel): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(392,'המדיח נקי.',INK,128)}${hl(538,'הכיור מלא.','#2563EB',128)}
  <div style="position:absolute;${PANEL}">${kitchenSVG(0,1)}</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'המדיח נקי. הכיור מלא.'};

bg('#fff',0,DUR);
const room=$(PANEL);let last='';
at(room,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const s=kitchenSVG(Math.round(t*30)/30,0);if(s!==last){room.innerHTML=s;last=s}}});

/* ---------- hook + beats ---------- */
const LB='#2563EB';
caption(392,['נקי, משמאל.'],COVER_END,P0,{fs:116,c:INK,fo:.06,sfx:'thud'});
caption(536,['מלוכלך, מימין.'],COVER_END+.35,P0,{fs:116,c:LB,fo:.06,sfx:'pop2',anim:'stamp'});
caption(346,['14:00. ״אחר כך.״'],B2,B2b,{fs:96,c:INK,fo:.06});
caption(346,['20:00. ״מחר.״'],B2b,P1,{fs:96,c:INK,fo:.06});
caption(392,['שלושה כלים.'],P1,B3,{fs:116,c:INK,fo:.06,sfx:'swish'});
caption(536,['אפס פתיחות.'],P1+.25,B3,{fs:120,c:LB,fo:.06,sfx:'pop2',anim:'stamp'});
caption(392,['22:00.'],B3,PUNCH,{fs:116,c:INK,fo:.06,sfx:'ding'});
caption(536,['סוף סוף פותחים.'],B3+.3,PUNCH,{fs:116,c:LB,fo:.06,sfx:'pop2',anim:'stamp'});
caption(392,['ספל אחד.'],PUNCH,B5,{fs:128,c:INK,fo:.06,sfx:'dun'});
caption(536,['המדיח עדיין מלא.'],PUNCH+.35,B5,{fs:116,c:LB,fo:.06,sfx:'pop2',anim:'stamp'});
caption(392,['מחר, 09:00.'],B5,E0,{fs:116,c:INK,fo:0});
caption(536,['…והספל לכיור.'],8.9,E0,{fs:120,c:LB,fo:0,sfx:'boing',anim:'stamp'});

/* ---------- sounds ---------- */
for(const it of DISH){if(it.t==null)continue;ev(it.t-.42,'whoosh2',.35);ev(it.t,it.k==='pot'?'thud':'pin',it.k==='pot'?.9:1)}
[1.2,2.6,3.9].forEach(x=>ev(x,'msg',.45));
ev(OPEN0,'whoosh',.6);ev(OPEN1,'ding',.7);ev(TAKE,'pin',.6);ev(CLOSE1,'thud',.7);
ev(E0,'whoosh2',.3);

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:90px;top:0;width:900px;height:206px;border-radius:56px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="font:600 80px/1.04 F;color:${INK};white-space:nowrap">שלחו למי שלא</div><div class="w" style="font:600 80px/1.04 F;color:${BLUE};white-space:nowrap">מרוקנים את המדיח.</div></div>`;
const pr=$(`left:0;top:486px;width:1080px;height:206px;z-index:9`,promptHTML);
at(pr,P0,P1,{dy:40,s0:.85,fo:.1,sfx:'pop2'});
const pr2=$(`left:0;top:820px;width:1080px;height:206px;z-index:9`,promptHTML);
at(pr2,E0+.12,DUR,{dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:1.4,text:'שלחו למי שלא מרוקנים את המדיח.'};

at($(`left:0;top:1800px;width:1080px;text-align:center;font:500 38px/1.2 R;color:${GREY};white-space:nowrap`,'<span class="w">הדמויות והמצבים בדיוניים</span>'),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:PUNCH,outro:E0};
window.AUDIO={dur:DUR,seed:1110,sections:[[0,B3,'DET',.07,0,1],[B3,PUNCH,'CG',.07,1,0],[PUNCH,DUR,'POP',.07,1,1]],ticks:[0.4,1.4]};
window.STRETCH=1.0;
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
