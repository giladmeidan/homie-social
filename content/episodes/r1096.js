// Reel H96 (1096) — Roommate moment · style A (illustrated) · unvoiced, loops. Idea L23 cut to one day:
// a tied trash bag sits in the hallway and everyone just jumps over it. 08:00 a roommate on the way out,
// 13:00 the other one with a coffee, 19:00 you, with the shopping. 23:00, finally, a hand comes down and
// lifts it… and puts it down half a metre away, right against the front door. "הזיזו. / לא הורידו."
// Loop: tomorrow, 08:00, the door opens and the first jump is over the same bag, now in the doorway.
// Cover (white): "מי עוד קופץ / מעל השקית?" + the hallway panel with a roommate mid-jump over the bag.
// Prompt pill "תייגו את מי / שקופצים מעל השקית." at 1.4 s, returns on the brand ending.
const DUR=10.6;
const COVER_END=0.4,P0=1.4,P1=4.4,B1=1.4,B2=2.6,B3=3.8,B4=5.0,B5=6.7,B6=8.2,E0=9.6;
const SCENES=[['a',0,B4],['b',B4,DUR]];
const GREY='#8C8C8C',LINEC='#D6DEEA',WALL='#F1F4F9';

/* ---------- small static wordmark, frame 0 until the brand ending (ink on white) ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(smallWM,0,E0,{anim:'none',fo:0});

/* ---------- the hallway (demo, drawn only) ---------- */
const VW=960,VH=680,FLOOR=640;
const BAGX=520,BAGX2=318;           // where the bag sits, and where it is "moved" to (against the door)
const LIFT=5.35,MOVED=6.45;         // the hand grabs / puts it down
// jumps: start time, duration, from x, to x, who
const JUMPS=[
  {t0:0.42,d:0.95,x0:1020,x1:-80,who:'n',dir:-1},
  {t0:1.55,d:0.95,x0:1020,x1:-80,who:'n',dir:-1},
  {t0:2.75,d:0.95,x0:-80,x1:1020,who:'d',dir:1},
  {t0:3.95,d:0.95,x0:1020,x1:-80,who:'you',dir:-1},
  {t0:8.45,d:1.05,x0:110,x1:1040,who:'n',dir:1,door:true}];
const WHO={
  n:{hair:'curly',shirt:'#fff',eyes:'open',brow:'flat',mouth:'flat'},
  d:{hair:'long',shirt:INK,eyes:'narrow',brow:'flat',mouth:'smirk'},
  you:{hair:'side',shirt:BLUE,eyes:'open',brow:'up',mouth:'flat'}};
function bagSVG(x,y,rot=0,sq=0){   // a tied white bag standing on y, blue tie ears on top
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${(1+sq).toFixed(3)} ${(1-sq).toFixed(3)})">
    <path d="M-92 0 Q-112 -70 -78 -128 Q-40 -170 -14 -176 L14 -176 Q40 -170 78 -128 Q112 -70 92 0 Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M-50 -40 q16 -18 30 -4 M26 -86 q14 -14 30 -2 M-30 -120 q10 -10 22 -2" fill="none" stroke="${LINEC}" stroke-width="5" stroke-linecap="round"/>
    <path d="M-14 -176 Q-6 -186 0 -192 Q6 -186 14 -176 Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M0 -192 Q-34 -232 -52 -206 Q-40 -190 0 -192 Z M0 -192 Q34 -232 52 -206 Q40 -190 0 -192 Z" fill="${BLUE}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <rect x="-12" y="-200" width="24" height="18" rx="6" fill="${BLUE}" stroke="${INK}" stroke-width="5"/></g>`}
function itemFor(who,dir){       // what each one carries
  if(who==='n')return `<rect x="${dir>0?-118:28}" y="-178" width="88" height="118" rx="20" fill="${BLUE}" stroke="${INK}" stroke-width="6"/><path d="M${dir>0?-100:46} -150 h52" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  if(who==='d')return `<g transform="translate(${dir*92} -150)"><path d="M-22 -40 L22 -40 L17 12 L-17 12Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="-26" y="-50" width="52" height="13" rx="5" fill="${BLUE}" stroke="${INK}" stroke-width="5"/><path d="M-6 -62 q-8 -12 0 -24 M8 -62 q-8 -12 0 -24" fill="none" stroke="${GREY}" stroke-width="4" stroke-linecap="round"/></g>`;
  return `<g transform="translate(${dir*96} -128)"><path d="M-36 -58 L36 -58 L30 30 L-30 30Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M-18 -58 Q-18 -86 0 -86 Q18 -86 18 -58" fill="none" stroke="${INK}" stroke-width="5"/><circle cx="-10" cy="-66" r="12" fill="${BLUE}"/><rect x="4" y="-78" width="12" height="26" rx="4" fill="${PALE}" stroke="${INK}" stroke-width="4"/></g>`}
// a figure with feet at (x,y): legs + the bust from charSVG; air = 0..1 how far into the leap
function figureSVG(x,y,dir,who,air,t,face){
  const W=150,H=W*380/300,hip=y-64;let legs='';
  const lw=`stroke="${INK}" stroke-width="22" stroke-linecap="round" fill="none"`;
  if(air>0.05){const k=Math.min(1,air*1.6);
    const fx=x+dir*(20+56*k),fy=y-26*k,bx=x-dir*(20+56*k),by=y-8*k;
    legs=`<path d="M${x+dir*8} ${hip} L${fx} ${fy}" ${lw}/><path d="M${x-dir*8} ${hip} L${bx} ${by}" ${lw}/>
      <ellipse cx="${fx+dir*10}" cy="${fy+4}" rx="22" ry="11" fill="${INK}"/><ellipse cx="${bx-dir*6}" cy="${by+4}" rx="22" ry="11" fill="${INK}"/>`}
  else{const sw=Math.sin(t*20)*16;
    legs=`<path d="M${x-8} ${hip} L${x-14+sw} ${y}" ${lw}/><path d="M${x+8} ${hip} L${x+14-sw} ${y}" ${lw}/>
      <ellipse cx="${x-14+sw+dir*8}" cy="${y+2}" rx="22" ry="11" fill="${INK}"/><ellipse cx="${x+14-sw+dir*8}" cy="${y+2}" rx="22" ry="11" fill="${INK}"/>`}
  const f=Object.assign({},WHO[who],face||{},{w:W,look:dir});
  return `<g>${legs}<g transform="translate(${x} ${hip})">${who==='n'?itemFor(who,dir):''}</g>
    <g transform="translate(${(x-W/2).toFixed(1)} ${(hip-H+18).toFixed(1)})">${charSVG(f)}</g>
    <g transform="translate(${x} ${hip})">${who!=='n'?itemFor(who,dir):''}</g></g>`}
function jumperAt(j,t,bx){   // position of a jumper over a bag at bx
  const p=clamp((t-j.t0)/j.d);const x=j.x0+(j.x1-j.x0)*p;const R=175;const dx=x-bx;
  let h=0,air=0;if(Math.abs(dx)<R){air=Math.sqrt(1-(dx/R)*(dx/R));h=265*air}
  return {x,y:FLOOR-h,air}}
function bagState(t,cv){   // x, y (bottom), rotation, squash
  if(cv)return {x:BAGX,y:FLOOR,r:0,s:0};
  if(t<LIFT){let r=0,s=0;for(const j of JUMPS){const k=t-(j.t0+j.d*.5);if(k>-0.1&&k<.9){r+=Math.exp(-Math.max(0,k)*4)*Math.sin(k*18)*5*j.dir;s+=k>0?Math.exp(-k*6)*Math.sin(k*20)*.04:0}}
    if(t>=4.9)r+=Math.sin(t*7)*1.5;return {x:BAGX,y:FLOOR,r,s}}
  if(t<MOVED){const p=clamp((t-LIFT)/(MOVED-LIFT));const e=inOut(p);
    return {x:BAGX+(BAGX2-BAGX)*e,y:FLOOR-Math.sin(p*Math.PI)*150-(p<.15?p/.15*20:0),r:Math.sin(t*9)*6,s:0}}
  const k=t-MOVED;let r=Math.exp(-k*4)*Math.sin(k*16)*6,s=k<.5?Math.exp(-k*8)*Math.sin(k*24)*.06:0;
  for(const j of JUMPS){if(!j.door)continue;const q=t-(j.t0+.17);if(q>-0.1&&q<.9)r+=Math.exp(-Math.max(0,q)*4)*Math.sin(q*18)*5}
  return {x:BAGX2,y:FLOOR,r,s}}
function handSVG(x,y){   // a hand coming down from the top edge, fingertips at (x,y)
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><rect x="-34" y="${(-y-60).toFixed(1)}" width="68" height="${Math.max(0,y+20).toFixed(1)}" rx="18" fill="${INK}" stroke="${INK}" stroke-width="6"/>
    <ellipse cx="0" cy="-26" rx="32" ry="30" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M-14 -4 V8 M0 -2 V12 M14 -4 V8" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>`}
function clock(t,cv){if(cv)return '13:00';if(t>=B6)return 'מחר 08:00';if(t>=B4)return '23:00';if(t>=B3)return '19:00';if(t>=B2)return '13:00';return '08:00'}
function panelSVG(t,cv){
  const b=bagState(t,cv);const doorOpen=!cv&&t>=8.3;
  let s=`<svg viewBox="0 0 ${VW} ${VH}" width="${VW}" height="${VH}" style="overflow:visible;display:block">
    <defs><clipPath id="pc"><rect x="0" y="0" width="${VW}" height="${VH}" rx="40"/></clipPath></defs><rect x="0" y="0" width="${VW}" height="${VH}" rx="40" fill="${WALL}"/><g clip-path="url(#pc)">
    <rect x="0" y="${FLOOR}" width="${VW}" height="${VH-FLOOR}" fill="#fff"/><line x1="0" y1="${FLOOR}" x2="${VW}" y2="${FLOOR}" stroke="${INK}" stroke-width="6"/>`;
  // front door (left), opens at the loop
  s+=`<rect x="64" y="150" width="210" height="${FLOOR-150}" fill="none" stroke="${INK}" stroke-width="7"/>`;
  if(doorOpen){const k=outCubic(clamp((t-8.3)/.25));const w=200-150*k;
    s+=`<rect x="69" y="155" width="200" height="${FLOOR-155}" fill="#DCE5F3"/><path d="M69 155 L${69+w} ${155+18*k} L${69+w} ${FLOOR-18*k} L69 ${FLOOR}Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`}
  else s+=`<rect x="69" y="155" width="200" height="${FLOOR-155}" fill="#fff"/><circle cx="236" cy="${FLOOR-230}" r="15" fill="${BLUE}" stroke="${INK}" stroke-width="5"/><rect x="118" y="214" width="100" height="16" rx="8" fill="${LINEC}"/>`;
  // a hook with a jacket, a switch, a frame
  s+=`<rect x="330" y="200" width="120" height="14" rx="7" fill="${INK}"/><path d="M360 214 L344 330 L436 330 L420 214Z" fill="${PALE}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <rect x="690" y="330" width="46" height="70" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="705" y="346" width="16" height="22" rx="4" fill="${INK}"/>
      <rect x="770" y="170" width="140" height="110" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M786 262 L824 216 L852 244 L872 222 L896 262Z" fill="${PALE}"/>`;
  // shoes by the wall (right)
  s+=`<g fill="${INK}"><ellipse cx="760" cy="${FLOOR-10}" rx="34" ry="13"/><ellipse cx="808" cy="${FLOOR-10}" rx="34" ry="13"/></g><g fill="#fff" stroke="${INK}" stroke-width="5"><ellipse cx="866" cy="${FLOOR-10}" rx="32" ry="12"/><ellipse cx="910" cy="${FLOOR-10}" rx="32" ry="12"/></g>`;
  // you, watching at 23:00 (in front of the shoes)
  if(!cv&&t>=B4-.2&&t<B6){const e=outBack(clamp((t-(B4-.2))/.4));let face;
    if(t<LIFT)face={eyes:'narrow',brow:'sus',mouth:'flat'};
    else if(t<MOVED)face={eyes:'wide',brow:'up',mouth:'grin',hearts:true};
    else face={eyes:'wide',brow:'sad',mouth:'o',sweat:true};
    s+=`<g transform="translate(${(980-120*e).toFixed(1)} 0)">${figureSVG(0,FLOOR,-1,'you',0,0,Object.assign({},face))}</g>`}
  // the bag
  s+=bagSVG(b.x,b.y,b.r,b.s);
  // a dashed ghost where it used to be
  if(!cv&&t>=MOVED&&t<B6)s+=`<path d="M${BAGX-92} ${FLOOR} Q${BAGX-112} ${FLOOR-70} ${BAGX-78} ${FLOOR-128} Q${BAGX-40} ${FLOOR-170} ${BAGX} ${FLOOR-176} Q${BAGX+40} ${FLOOR-170} ${BAGX+78} ${FLOOR-128} Q${BAGX+112} ${FLOOR-70} ${BAGX+92} ${FLOOR}" fill="none" stroke="${BLUE}" stroke-width="6" stroke-dasharray="16 14"/>
    <path d="M${BAGX-40} ${FLOOR-60} L${BAGX2+70} ${FLOOR-60}" stroke="${BLUE}" stroke-width="7" stroke-linecap="round" stroke-dasharray="4 16"/><path d="M${BAGX2+70} ${FLOOR-60} l26 -18 M${BAGX2+70} ${FLOOR-60} l26 18" stroke="${BLUE}" stroke-width="7" stroke-linecap="round"/>`;
  // jumpers
  if(cv){const j={t0:0,d:1,x0:BAGX+60,x1:BAGX-60};const p=jumperAt(j,.5,BAGX);s+=figureSVG(p.x,p.y,-1,'n',1,0,{eyes:'narrow',brow:'flat',mouth:'flat'})}
  else for(const j of JUMPS){if(t<j.t0||t>j.t0+j.d)continue;const p=jumperAt(j,t,j.door?BAGX2:BAGX);
    const face=p.air>.3?{eyes:j.who==='you'?'wide':'narrow',brow:j.who==='you'?'up':'flat',mouth:j.who==='you'?'o':'flat'}:{};
    s+=figureSVG(p.x,p.y,j.dir,j.who,p.air,t,face)}
  // the hand at 23:00
  if(!cv&&t>=LIFT-.35&&t<MOVED+.45){let y,x;
    if(t<LIFT){y=-40+(FLOOR-200-6+40)*outCubic(clamp((t-(LIFT-.35))/.3));x=BAGX}
    else if(t<MOVED){x=b.x;y=b.y-200}
    else{x=BAGX2;y=(FLOOR-200)-(FLOOR-200+140)*clamp((t-MOVED-.1)/.3)}
    s+=handSVG(x,y)}
  // clock chip
  const ck=clock(t,cv);const cw=ck.length>5?270:190;
  s+=`<rect x="${VW-30-cw}" y="28" width="${cw}" height="72" rx="36" fill="${BLUE}"/><text x="${VW-30-cw/2}" y="78" text-anchor="middle" font-family="F" font-weight="600" font-size="44" fill="#fff">${ck}</text>`;
  return s+`</g></svg>`}

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const PANEL_CSS=`left:84px;top:760px;width:${VW}px;height:${VH}px;transform:scale(0.95);transform-origin:0 0`;
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(400,'מי עוד קופץ',INK,118)}${hl(530,'מעל השקית?',BLUE,118)}
  <div style="position:absolute;${PANEL_CSS}">${panelSVG(0,1)}</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'מי עוד קופץ מעל השקית?'};

bg('#fff',0,DUR);

/* ---------- the live scene ---------- */
const roomBox=$(`left:0;top:0;width:1080px;height:1920px`);const room=$(PANEL_CSS,'',roomBox);let lastR='';
at(roomBox,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const tt=Math.round(t*30)/30;const s=panelSVG(tt,0);if(s!==lastR){room.innerHTML=s;lastR=s}}});

/* ---------- hook + beats ---------- */
caption(400,['מכשול אחד.'],COVER_END,P0,{fs:112,c:INK,fo:.06,sfx:'swish'});
caption(525,['כל היום.'],COVER_END,P0,{fs:112,c:BLUE,fo:.06});
caption(400,[`08:00. <span style="color:${BLUE}">קפיצה.</span>`],B1,B2,{fs:100,c:INK,fo:.06});
caption(400,[`13:00. <span style="color:${BLUE}">קפיצה.</span>`],B2,B3,{fs:100,c:INK,fo:.06,sfx:'swish'});
caption(400,[`19:00. <span style="color:${BLUE}">גם אתם.</span>`],B3,B4,{fs:100,c:INK,fo:.06,sfx:'swish'});
caption(400,['23:00. סוף סוף…'],B4,B5,{fs:100,c:INK,fo:.06,sfx:'swish'});
caption(525,['מישהו מרים!'],LIFT,MOVED,{fs:112,c:BLUE,fo:.06,anim:'stamp',sfx:'pop2'});
caption(400,['הזיזו.'],B5,B6,{fs:112,c:INK,fo:.06,sfx:'swish'});
caption(525,['לא הורידו.'],B5+.3,B6,{fs:112,c:BLUE,fo:.06,anim:'stamp',sfx:'boing'});
caption(400,['מחר, 08:00.'],B6,E0,{fs:108,c:INK,fo:.06,sfx:'whoosh2'});
caption(525,['ישר מהדלת.'],8.55,E0,{fs:112,c:BLUE,fo:.06});

/* ---------- sounds ---------- */
ev(0.42,'whoosh2',.3);
JUMPS.forEach(j=>{ev(j.t0+j.d*.32,'whoosh',.45);ev(j.t0+j.d*.68,'thud',.55)});
ev(LIFT,'pin',.7);ev(MOVED,'thud',.8);ev(MOVED+.25,'dun',.7);
ev(8.3,'swish',.4);
ev(E0,'whoosh2',.3);

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:70px;top:0;width:940px;height:220px;border-radius:56px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="font:600 90px/1.05 F;color:${INK};white-space:nowrap">תייגו את מי</div><div class="w" style="font:600 90px/1.05 F;color:${BLUE};white-space:nowrap">שקופצים מעל השקית.</div></div>`;
const pr=$(`left:0;top:528px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr,P0,P1,{dy:40,s0:.85,fo:.15,sfx:'pop2'});
const pr2=$(`left:0;top:820px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr2,E0+.1,DUR,{dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:1.4,text:'תייגו את מי שקופצים מעל השקית.'};

at($(`left:0;top:1800px;width:1080px;text-align:center;font:500 38px/1.2 R;color:${GREY};white-space:nowrap`,'<span class="w">הדמויות והמצבים בדיוניים</span>'),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:MOVED,outro:E0};
window.AUDIO={dur:DUR,seed:1096,sections:[[0,B4,'CG',.10,0,1],[B4,DUR,'POP',.11,1,1]],ticks:[0.4,1.4]};
window.STRETCH=1.0;
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
