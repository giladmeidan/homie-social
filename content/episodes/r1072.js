// Reel H72 (1072) — Feature / promo (seeker feature: match score with the reasons) · style C · voiced. P14 "החדר מושלם. והכיור?". Slot 2026-12-13 13.
// Cover (white): "החדר מושלם. / והכיור?" + side by side: the listing card of a bright room (window with a blue sun, bed, plant,
//   "חדר בדירת שותפים · חיפה · פנוי") and the same flat's kitchen sink under a tower of dirty dishes, "באותה דירה."
// Hook: "החדר? מושלם. / הכיור? פחות." — dishes keep landing on the tower, it wobbles, the tap drips
//   -> prompt "שלחו למי / שמחפשים חדר." at 2.8 s
// -> "בהומי, הציון / מראה למה." the listing card turns into a match card (ring to 71%, ✓ תקציב, ✓ אזור, ✗ ניקיון), a dashed
//    blue line runs from the ✗ row to the dish tower
// -> "רואים את זה / לפני הסיור." the first card slides away, a second card (גבעתיים, 88%, ✓ ניקיון) comes in, the tower
//    clears dish by dish to one mug on a rack + the prompt again -> endCard (1.4 s).
const DUR=13.5;
const COVER_END=0.4,P0=3.0,B2=6.0,B3=9.5,E0=12.1;
const SCENES=[['a',0,B2],['b',B2,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';

/* ---------- small static wordmark, frame 0 to the end ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(smallWM,0,DUR,{anim:'none',fo:0});

/* ---------- geometry ---------- */
const PY=780,PH=520;                       // panels top and height
const LX=560,LW=430;                       // listing / match card (right)
const SX=90,SW=430;                        // sink panel (left)

/* ---------- the listing card: a bright room ---------- */
const roomPhoto=(sunColor=BLUE)=>`<svg width="${LW-48}" height="300" viewBox="0 0 382 300">
  <rect width="382" height="300" rx="22" fill="${SOFT}"/>
  <rect x="0" y="232" width="382" height="68" fill="#DCE6FB"/>
  <rect x="196" y="34" width="150" height="132" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <path d="M271 34 V166 M196 100 H346" stroke="${INK}" stroke-width="4"/>
  <circle class="sun" cx="232" cy="68" r="22" fill="${sunColor}"/>
  <path d="M196 166 L120 300 H40 L130 166Z" fill="#fff" opacity=".75"/>
  <rect x="150" y="190" width="200" height="70" rx="14" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <rect x="290" y="168" width="64" height="40" rx="12" fill="${BLUE}" stroke="${INK}" stroke-width="5"/>
  <path d="M160 260 V282 M340 260 V282" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
  <path d="M60 244 H112 L104 290 H68Z" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <path d="M86 244 Q60 200 46 214 M86 244 Q88 190 98 178 M86 244 Q112 206 124 214" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>
  <ellipse cx="46" cy="212" rx="14" ry="9" fill="${BLUE}"/><ellipse cx="100" cy="176" rx="14" ry="9" fill="${BLUE}"/><ellipse cx="125" cy="212" rx="14" ry="9" fill="${BLUE}"/></svg>`;
const listingHTML=`<div style="position:absolute;left:0;top:0;width:${LW}px;height:${PH}px;border-radius:36px;background:#fff;border:6px solid ${INK};box-sizing:border-box;direction:rtl">
  <div style="position:absolute;left:18px;top:18px">${roomPhoto()}</div>
  <div class="w" style="position:absolute;right:26px;top:336px;font:700 40px/1.1 R;color:${INK}">חדר בדירת שותפים</div>
  <div class="w" style="position:absolute;right:26px;top:398px;font:500 36px/1.1 R;color:${MUTED}">חיפה</div>
  <div class="w" style="position:absolute;left:24px;top:388px;padding:0 24px;height:58px;border-radius:29px;background:${BLUE};color:#fff;font:700 34px/58px R">פנוי</div>
  <div style="position:absolute;right:26px;top:462px;display:flex;gap:10px">${[1,2,3].map(i=>`<div style="width:14px;height:14px;border-radius:7px;background:${i===1?BLUE:PALE}"></div>`).join('')}</div></div>`;

/* ---------- the sink panel: a dish tower ---------- */
// dishes bottom -> top: [kind, width, x offset, tilt]
const DISH=[['plate',250,0,-2],['plate',236,6,3],['bowl',190,-8,0],['plate',226,10,-4],['pot',170,-4,2],
  ['plate',214,14,5],['pan',190,-10,-7],['bowl',150,12,4],['mug',64,8,8]];
const DH={plate:20,bowl:44,pot:60,mug:56,pan:28};
const dishSVG=(k,w)=>{const h=DH[k];
  if(k==='plate')return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect x="3" y="3" width="${w-6}" height="${h-6}" rx="${(h-6)/2}" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M${w*.2} ${h/2} H${w*.8}" stroke="${PALE}" stroke-width="4" stroke-linecap="round"/></svg>`;
  if(k==='bowl')return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><path d="M4 6 H${w-4} Q${w-14} ${h-4} ${w/2} ${h-4} Q14 ${h-4} 4 6Z" fill="${SOFT}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M${w*.3} 18 Q${w*.5} 26 ${w*.7} 18" stroke="${BLUE}" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
  if(k==='pot')return `<svg width="${w+40}" height="${h}" viewBox="0 0 ${w+40} ${h}"><rect x="20" y="8" width="${w}" height="${h-12}" rx="12" fill="${INK}"/><path d="M4 24 H20 M${w+20} 24 H${w+36}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M34 22 H${w+6}" stroke="#555" stroke-width="5" stroke-linecap="round"/></svg>`;
  if(k==='mug')return `<svg width="${w+26}" height="${h}" viewBox="0 0 ${w+26} ${h}"><path d="M${w} 18 Q${w+22} 18 ${w+20} 32 Q${w+18} 46 ${w} 44" stroke="${INK}" stroke-width="7" fill="none"/><rect x="3" y="3" width="${w-3}" height="${h-6}" rx="10" fill="${BLUE}" stroke="${INK}" stroke-width="5"/></svg>`;
  return `<svg width="${w+110}" height="${h}" viewBox="0 0 ${w+110} ${h}"><rect x="3" y="3" width="${w}" height="${h-6}" rx="11" fill="#333" stroke="${INK}" stroke-width="5"/><rect x="${w}" y="${h/2-6}" width="106" height="12" rx="6" fill="${INK}"/></svg>`};
const BASE_Y=322;                                            // rel. y of the basin top inside the panel
const dishPos=[];{let y=BASE_Y;for(const [k,w,dx,r] of DISH){y-=DH[k]-2;dishPos.push({k,w,x:SW/2-w/2+dx-(k==='pot'?20:0),y,r})}}
const sinkBack=()=>`<svg style="position:absolute;left:0;top:0" width="${SW}" height="${PH}" viewBox="0 0 ${SW} ${PH}">
  <rect x="3" y="3" width="${SW-6}" height="${PH-6}" rx="33" fill="#F5F8FF"/>
  ${[60,120,180,240,300].map(y=>`<path d="M14 ${y} H${SW-14}" stroke="#DCE6FB" stroke-width="3"/>`).join('')}
  ${[70,140,210,280,350].map((x,i)=>`<path d="M${x+(i%2?0:35)} 14 V330" stroke="#DCE6FB" stroke-width="3"/>`).join('')}
  <path d="M${SW-92} ${BASE_Y} V96 Q${SW-92} 64 ${SW-124} 64 Q${SW-150} 64 ${SW-150} 92 V110" stroke="${INK}" stroke-width="12" fill="none" stroke-linecap="round"/>
  <rect x="${SW-112}" y="${BASE_Y-40}" width="40" height="18" rx="6" fill="${INK}"/></svg>`;
const sinkFront=()=>`<svg style="position:absolute;left:0;top:0" width="${SW}" height="${PH}" viewBox="0 0 ${SW} ${PH}">
  <rect x="3" y="${BASE_Y}" width="${SW-6}" height="34" fill="${INK}"/>
  <path d="M60 ${BASE_Y+34} H${SW-60} L${SW-74} ${BASE_Y+96} H74Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <rect x="3" y="${BASE_Y+34}" width="${SW-6}" height="${PH-BASE_Y-37}" rx="0" fill="none"/>
  <path d="M3 ${BASE_Y+96} H${SW-3}" stroke="${INK}" stroke-width="6"/>
  <path d="M${SW/2} ${BASE_Y+96} V${PH-30} M70 ${BASE_Y+130} H${SW/2-30} M${SW/2+30} ${BASE_Y+130} H${SW-70}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <rect x="3" y="3" width="${SW-6}" height="${PH-6}" rx="33" fill="none" stroke="${INK}" stroke-width="6"/></svg>`;
const dishHTML=(d)=>`<div style="position:absolute;left:${d.x}px;top:${d.y}px;transform:rotate(${d.r}deg)">${dishSVG(d.k,d.w)}</div>`;

/* ---------- the match cards (beats 2 and 3) ---------- */
const tickRow=(ok,txt,hot)=>`<div class="row" style="display:flex;align-items:center;gap:18px;height:62px;padding:0 18px;border-radius:20px;box-sizing:border-box;
  border:5px solid ${hot?BLUE:'transparent'};background:${hot?SOFT:'transparent'};direction:rtl">
  <div style="width:46px;height:46px;border-radius:23px;flex:none;background:${ok?BLUE:INK};display:flex;align-items:center;justify-content:center">
   ${ok?`<svg width="28" height="28" viewBox="0 0 28 28"><path d="M5 15 L12 21 L23 7" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`
       :`<svg width="24" height="24" viewBox="0 0 24 24"><path d="M5 5 L19 19 M19 5 L5 19" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>`}</div>
  <div class="w" style="font:700 40px/1 R;color:${INK}">${txt}</div></div>`;
const matchHTML=(city,rows)=>`<div style="position:absolute;left:0;top:0;width:${LW}px;height:${PH}px;border-radius:36px;background:#fff;border:6px solid ${INK};box-sizing:border-box;direction:rtl">
  <div class="w" style="position:absolute;right:26px;top:26px;font:700 36px/1.1 R;color:${INK}">התאמה לחדר</div>
  <div class="w" style="position:absolute;right:26px;top:72px;font:500 32px/1.1 R;color:${MUTED}">${city}</div>
  <div class="ring" style="position:absolute;left:26px;top:22px;width:170px;height:170px">${ringHTML(170,22)}</div>
  <div style="position:absolute;left:20px;right:20px;top:220px;display:flex;flex-direction:column;gap:12px">${rows.map(r=>tickRow(...r)).join('')}</div></div>`;

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const chipL=(x,txt)=>`<div class="w" style="position:absolute;left:${x}px;top:700px;width:${LW}px;text-align:center;font:700 40px/1 R;color:${MUTED}">${txt}</div>`;
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  <div style="position:absolute;left:0;top:280px;width:1080px;display:flex;justify-content:center">${WORDMARK.replace('<svg ','<svg style="width:200px;height:auto" ')}</div>
  ${hl(400,'החדר מושלם.',INK,118)}${hl(530,'והכיור?',BLUE,118)}
  ${chipL(LX,'במודעה')}${chipL(SX,'במטבח')}
  <div style="position:absolute;left:${LX}px;top:${PY}px">${listingHTML}</div>
  <div style="position:absolute;left:${SX}px;top:${PY}px;width:${SW}px;height:${PH}px">${sinkBack()}${dishPos.map(dishHTML).join('')}${sinkFront()}</div>
  ${sub(1335,'באותה דירה.')}`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'החדר מושלם. והכיור?'};

bg('#fff',0,DUR);

/* ---------- live scene ---------- */
const lab=$(`left:0;top:0;width:1080px;height:800px;z-index:3`,chipL(LX,'במודעה')+chipL(SX,'במטבח'));
at(lab,COVER_END,B2,{anim:'none',fo:.3});
// listing card
const card=$(`left:${LX}px;top:${PY}px;width:${LW}px;height:${PH}px;z-index:5`,listingHTML);
const sun=card.querySelector('.sun');
at(card,COVER_END,B2+.5,{anim:'none',fo:0,up:(l,t)=>{sun.setAttribute('r',String(22+3*Math.sin(t*5)));
  const f=seg(t,B2,.4);card.style.opacity=String(1-f);card.style.transform=`rotateY(${90*f}deg)`}});
// sink panel
const sinkEl=$(`left:${SX}px;top:${PY}px;width:${SW}px;height:${PH}px;z-index:4`);
const sb=$(`left:0;top:0;width:${SW}px;height:${PH}px`,sinkBack(),sinkEl);
const dishes=dishPos.map(d=>{const e=$(`left:${d.x}px;top:${d.y}px;transform-origin:50% 100%`,dishSVG(d.k,d.w),sinkEl);return e});
const sf=$(`left:0;top:0;width:${SW}px;height:${PH}px`,sinkFront(),sinkEl);
const drip=$(`left:${SW-138}px;top:118px;width:20px;height:28px`,`<svg width="20" height="28" viewBox="0 0 20 28"><path d="M10 2 Q20 16 16 22 Q10 28 4 22 Q0 16 10 2Z" fill="${BLUE}"/></svg>`,sinkEl);
// rack + one mug (beat 3 end state)
const rack=$(`left:${SW/2-110}px;top:${BASE_Y-150}px;width:220px;height:150px`,`<svg width="220" height="150" viewBox="0 0 220 150">
  <path d="M10 146 H210 M20 146 V96 M200 146 V96 M50 146 V60 M80 146 V60 M110 146 V60 M140 146 V60 M170 146 V60" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <rect x="88" y="56" width="62" height="74" rx="12" fill="${BLUE}" stroke="${INK}" stroke-width="5"/><path d="M150 76 Q174 76 172 92 Q170 108 150 106" stroke="${INK}" stroke-width="7" fill="none"/></svg>`,sinkEl);
const sparkle=(x,y,s)=>`<svg style="position:absolute;left:${x-s}px;top:${y-s}px" width="${2*s}" height="${2*s}" viewBox="-10 -10 20 20"><path d="M0 -10 Q1 -1 10 0 Q1 1 0 10 Q-1 1 -10 0 Q-1 -1 0 -10Z" fill="${BLUE}"/></svg>`;
const spk=$(`left:0;top:0;width:${SW}px;height:${PH}px`,sparkle(80,120,22)+sparkle(340,190,16)+sparkle(110,250,14),sinkEl);
// hook: the first 4 dishes are there at 0.4 s, the rest land one by one until 2.6 s
const LAND=dishPos.map((d,i)=>i<4?0:0.55+(i-4)*0.42);
LAND.forEach((a,i)=>{if(a>0)ev(a+.18,i%2?'pin':'thud',.45)});
const CLEAR0=B3+.35;                                         // beat 3: the tower clears top-first
const CLR=dishPos.map((d,i)=>CLEAR0+(dishPos.length-1-i)*.11);
CLR.forEach((c,i)=>{if(i%3===0)ev(c,'whoosh',.4)});
ev(CLEAR0+1.25,'ding',.9);
at(sinkEl,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{
  const top=LAND.reduce((n,a,i)=>t>=a?i:n,0);
  const wob=t<B3?Math.sin(t*7)*(1.2+.35*top)*(t>=B2?1.5:1):0;
  dishes.forEach((e,i)=>{const d=dishPos[i];let y=d.y,o=1,r=d.r;
    const a=LAND[i];if(a>0){const k=seg(t,a,.22);o=t<a?0:1;y=d.y-(1-outCubic(k))*260}
    if(t>=CLR[i]){const k=seg(t,CLR[i],.35);y=d.y-k*160;o=1-clamp(k*1.6);r=d.r+k*40*(i%2?1:-1)}
    const sway=wob*(i/dishPos.length);
    e.style.opacity=String(o);e.style.transform=`translate(${sway*3}px,${y-d.y}px) rotate(${r+sway}deg)`});
  const kd=((t-.4)%1.1)/1.1;drip.style.opacity=String(t<CLEAR0?1-kd:0);drip.style.transform=`translateY(${kd*180}px)`;
  const kr=seg(t,CLEAR0+1.15,.3);rack.style.opacity=String(clamp(kr*3));rack.style.transform=`translateY(${(1-outBack(kr))*30}px)`;
  const ks=seg(t,CLEAR0+1.3,.3);spk.style.opacity=String(ks*(.6+.4*Math.sin(t*6)))}});

/* ---------- hook ---------- */
caption(400,['החדר? מושלם.','הכיור? פחות.'],COVER_END,B2,{say:'החדר מושלם. הכיור?',fs:118,cols:[INK,BLUE],fo:.15,sfx:'thud'});
at($(`left:0;top:1335px;width:1080px;z-index:9`,sub(0,'באותה דירה.')),COVER_END,P0,{anim:'none',fo:.15});

/* ---------- the prompt (on screen at 2.8 s) ---------- */
const promptHTML=`<div style="position:absolute;left:100px;top:0;width:880px;height:200px;border-radius:56px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:30px;direction:rtl">
  <div style="width:80px;height:80px;flex:none;border-radius:40px;background:${BLUE};display:flex;align-items:center;justify-content:center">
    <svg width="44" height="44" viewBox="0 0 46 46"><path d="M40 6 L6 20 L19 25 L24 40 Z" fill="#fff"/><path d="M40 6 L19 25" stroke="${BLUE}" stroke-width="3"/></svg></div>
  <div class="w" style="font:600 90px/1.02 F;color:${INK};text-align:center">שלחו למי<br><span style="color:${BLUE}">שמחפשים חדר.</span></div></div>`;
at($(`left:0;top:1360px;width:1080px;height:200px;z-index:9`,promptHTML),P0,B2,{say:'תשלחו למי שמחפשים.',dy:40,s0:.85,fo:.2,sfx:'pop2'});
window.PROMPT={t:3.0,text:'שלחו למי שמחפשים חדר.'};

/* ---------- beat 2: the match card shows why ---------- */
caption(400,['בהומי, הציון','מראה למה.'],B2,B3,{say:'בהומי, הציון מראה למה.',fs:118,cols:[INK,BLUE],fo:.1,sfx:'whoosh2'});
const m1=$(`left:${LX}px;top:${PY}px;width:${LW}px;height:${PH}px;z-index:6`,matchHTML('חיפה',[[1,'תקציב'],[1,'אזור'],[0,'ניקיון',1]]));
const m1rows=[...m1.querySelectorAll('.row')];
const RW=[B2+.9,B2+1.25,B2+1.6];RW.forEach((r,i)=>ev(r,i<2?'ding':'thud',.7));
at(m1,B2+.35,B3+.5,{dy:30,s0:.85,fo:0,sfx:'pop',up:(l,t)=>{const k=outCubic(seg(t,B2+.45,.8));setRing(m1,.71*k,Math.round(71*k)+'%');
  m1rows.forEach((r,i)=>{const k2=seg(t,RW[i],.25);r.style.opacity=String(clamp(k2*3));r.style.transform=`translateX(${(1-outBack(k2))*-40}px) scale(${i===2?1+.06*Math.sin(Math.max(0,t-RW[2])*7):1})`});
  const f=seg(t,B3,.3);m1.style.opacity=String(1-f);m1.style.transform=`translateY(${-90*inOut(f)}px) scale(${1-.1*f})`}});
// dashed blue line from the ✗ row to the tower
const LINE='M560 1172 C 470 1172, 470 1000, 400 960';
const ln=$(`left:0;top:0;width:1080px;height:1920px;z-index:7`,`<svg width="1080" height="1920" viewBox="0 0 1080 1920"><path d="${LINE}" stroke="${BLUE}" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="18 14" pathLength="300"/>
  <circle cx="400" cy="960" r="16" fill="${BLUE}"/></svg>`);
at(ln,RW[2]+.15,B3,{anim:'fade',dur:.3,fo:.2,up:(l,t,el)=>{const p=el.querySelector('path');p.style.strokeDashoffset=String(-t*60)}});

/* ---------- beat 3: before the viewing, the next card ---------- */
caption(400,['רואים את זה','לפני הסיור.'],B3,E0,{say:'רואים לפני הסיור.',fs:118,cols:[INK,BLUE],fo:.15,sfx:'pop'});
const m2=$(`left:${LX}px;top:${PY}px;width:${LW}px;height:${PH}px;z-index:6`,matchHTML('גבעתיים',[[1,'תקציב'],[1,'אזור'],[1,'ניקיון',1]]));
at(m2,B3+.2,E0,{dy:30,s0:.85,fo:.15,sfx:'pop2',up:(l,t)=>{const k=outCubic(seg(t,B3+.4,.7));setRing(m2,.88*k,Math.round(88*k)+'%')}});
ev(B3+1.1,'ding',1.0);
at($(`left:0;top:1360px;width:1080px;height:200px;z-index:9`,promptHTML),10.9,E0,{anim:'up',dy:30,fo:.15,sfx:'pop2',v:.5});

/* ---------- brand ending (feature: endCard, at most 1.5 s) ---------- */
endCard(E0,DUR,'התאמה עם הסיבות. בחינם.');

/* ---------- footnote ---------- */
at($(`left:0;top:1640px;width:1080px;text-align:center;z-index:9`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים לדוגמה.</div>`),COVER_END,E0,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B2,outro:E0};
window.AUDIO={dur:DUR,seed:1072,sections:[[0,B2,'DET',.25,1,0],[B2,DUR,'MIN',.26,1,1]],ticks:[0.4,3.0]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
