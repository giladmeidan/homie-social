// Reel H55 (1055) — Feature / promo (owner feature) · style C · voiced. O4: "עד 3 מודעות, בחינם". Slot 2026-12-04 20.
// Cover (black): "שלושה חדרים. / מודעה אחת?" + one demo listing card holding a line-drawn floor plan of a shared flat
//   with three free rooms (1 big, 2 small, 3 with a balcony), each tagged "פנוי".
// Hook: questions keep landing on the one listing, each about another room ("״איזה חדר / זה?״"), the room lights blue
// -> prompt "שלחו למי / שמשכירים חדרים." at 2.6 s (stays to the end card)
// -> the card splits into three small cards, one per room: "כל חדר, / מודעה משלו."
// -> each card gets a "בחינם" stamp, 1/3 2/3 3/3: "עד שלוש מודעות. / בחינם." -> endCard (1.4 s).
const DUR=14.0;
const COVER_END=0.4,P0=2.6,SPLIT=5.8,FREE=9.4,E0=12.6;
const SCENES=[['a',0,SPLIT],['b',SPLIT,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C',LINEC='#D6DEEA';

/* ---------- small static wordmark (ink), from the end of the cover to the end card ---------- */
const smallWM=(white)=>{const m=$(`left:0;top:282px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
  if(white)m.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));return m};

/* ---------- the floor plan (svg 740 x 440) ---------- */
const ROOMS=[ // x0,x1 of each room (top row, y 0..250), bed rect, label
  {x0:490,x1:740,bed:[640,22,82,150],cx:600,name:'חדר גדול'},
  {x0:300,x1:490,bed:[402,22,72,128],cx:380,name:'חדר קטן'},
  {x0:60,x1:300,bed:[204,22,80,150],cx:160,name:'עם מרפסת'}];
const bedSVG=([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <rect x="${x+10}" y="${y+10}" width="${w-20}" height="34" rx="8" fill="${PALE}" stroke="${INK}" stroke-width="4"/>
  <path d="M${x} ${y+64} H${x+w}" stroke="${INK}" stroke-width="4"/>`;
const planSVG=()=>`<svg viewBox="-6 -6 752 452" width="752" height="452" style="display:block;overflow:visible">
  ${ROOMS.map((r,i)=>`<rect class="rf rf${i}" x="${r.x0}" y="0" width="${r.x1-r.x0}" height="250" fill="#fff"/>`).join('')}
  <rect x="60" y="250" width="680" height="190" fill="#F7F7F7"/>
  <!-- balcony of room 3 (outside the wall, left) -->
  <rect x="0" y="30" width="60" height="190" fill="#fff" stroke="${INK}" stroke-width="4" stroke-dasharray="10 8"/>
  ${[60,90,120,150,180].map(y=>`<path d="M8 ${y+10} H52" stroke="${INK}" stroke-width="3"/>`).join('')}
  <!-- outer walls -->
  <rect x="60" y="0" width="680" height="440" fill="none" stroke="${INK}" stroke-width="9"/>
  <!-- inner walls with door gaps -->
  <path d="M60 250 H170 M235 250 H330 M392 250 H520 M584 250 H740" stroke="${INK}" stroke-width="7"/>
  <path d="M300 0 V250 M490 0 V250" stroke="${INK}" stroke-width="7"/>
  <!-- door arcs -->
  <path class="dr dr2" d="M170 250 A65 65 0 0 1 235 185" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="6 6"/>
  <path class="dr dr1" d="M330 250 A62 62 0 0 1 392 188" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="6 6"/>
  <path class="dr dr0" d="M520 250 A64 64 0 0 1 584 186" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="6 6"/>
  <!-- balcony door in room 3 -->
  <path d="M60 80 V160" stroke="#fff" stroke-width="9"/><path d="M60 80 V160" stroke="${INK}" stroke-width="3"/>
  ${ROOMS.map(r=>bedSVG(r.bed)).join('')}
  <!-- living room: sofa, kitchen counter with sink, entrance -->
  <rect x="520" y="352" width="170" height="58" rx="14" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <rect x="534" y="372" width="142" height="30" rx="8" fill="${PALE}" stroke="${INK}" stroke-width="3"/>
  <rect x="80" y="396" width="230" height="40" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <circle cx="140" cy="416" r="12" fill="#fff" stroke="${INK}" stroke-width="4"/>
  <text x="420" y="360" text-anchor="middle" font-family="R" font-weight="500" font-size="34" fill="${GREY}">סלון</text>
  <path d="M370 440 H440" stroke="#F7F7F7" stroke-width="11"/>
  ${ROOMS.map((r,i)=>`<g class="tag tag${i}"><rect x="${r.cx-72}" y="186" width="144" height="50" rx="25" fill="${BLUE}"/>
    <circle cx="${r.cx+46}" cy="211" r="20" fill="#fff"/>
    <text x="${r.cx+46}" y="223" text-anchor="middle" font-family="R" font-weight="700" font-size="32" fill="${BLUE}">${i+1}</text>
    <text x="${r.cx-14}" y="223" text-anchor="middle" font-family="R" font-weight="700" font-size="32" fill="#fff">פנוי</text></g>`).join('')}
</svg>`;

/* ---------- the one listing card (800 x 560 at 140,690) ---------- */
const CX=140,CY=690,CW=800,CH=560;
const bigCardHTML=()=>`<div style="position:absolute;left:0;top:0;width:${CW}px;height:${CH}px;background:#fff;border:6px solid ${INK};border-radius:34px;box-sizing:border-box;direction:rtl;overflow:hidden">
  <div class="w" style="position:absolute;right:36px;top:26px;font:700 42px/1 R;color:${INK}">מודעה · דירת שותפים · רמת גן</div>
  <div style="position:absolute;left:30px;right:30px;top:86px;height:4px;background:${INK}"></div>
  <div style="position:absolute;left:18px;top:94px">${planSVG()}</div></div>`;
const litRooms=(el,on)=>{ROOMS.forEach((r,i)=>{const f=el.querySelector('.rf'+i);f.setAttribute('fill',on===i?SOFT:'#fff');
  const tg=el.querySelector('.tag'+i);const k=on===i?1.08:1;tg.setAttribute('transform',`translate(${r.cx} 211) scale(${k}) translate(${-r.cx} -211)`)})};

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(400,'שלושה חדרים.','#fff',118)}${hl(528,'מודעה אחת?',BLUE,118)}
  <div style="position:absolute;left:${CX}px;top:${CY}px;width:${CW}px;height:${CH}px">${bigCardHTML()}</div>
  ${sub(1300,'כשמשכירים בדירת שותפים.',PALE)}`);
cov.appendChild(smallWM(true));
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'שלושה חדרים. מודעה אחת?'};

bg('#fff',0,DUR);
at(smallWM(false),COVER_END,E0,{anim:'none',fo:0});

/* ---------- hook: questions keep landing on the one listing ---------- */
const Q=[ // t, side, top, text, room
  [0.5,'r',735,'הגדול עוד פנוי?',0],
  [1.15,'l',900,'כמה עולה הקטן?',1],
  [1.8,'r',1065,'המרפסת, של איזה חדר?',2],
  [2.75,'l',735,'מתי נכנסים למרפסת?',2],
  [3.45,'r',900,'יש תמונה של הקטן?',1],
  [4.15,'l',1065,'סליחה, איזה חדר זה?',0],
  [4.85,'r',735,'והגדול? עוד פנוי?',0]];
const roomAt=t=>{let r=-1;for(const q of Q)if(t>=q[0])r=q[4];return t>=SPLIT-.1?-1:r};
const big=$(`left:${CX}px;top:${CY}px;width:${CW}px;height:${CH}px;z-index:4`,bigCardHTML());
at(big,COVER_END,SPLIT+.45,{anim:'none',fo:.45,up:(l,t)=>{litRooms(big,roomAt(t));
  const bob=Math.sin(t*3.2)*4;const sp=seg(t,SPLIT,.45);big.style.transform=`translateY(${bob}px) scale(${1-.12*sp})`;
  [0,1,2].forEach(i=>{const d=big.querySelector('.dr'+i);d.setAttribute('stroke-dashoffset',String(-t*30))})}});
Q.forEach(([t,s,top,txt],i)=>bubble(top,txt,s,{a:t,b:Math.min(t+2.05,SPLIT),tone:i%2?'ink':'white',border:i%2?0:1,fs:54,pad:70,at:{fo:.18},sfx:'msg'}).style.zIndex=8);
caption(400,['״איזה חדר','זה?״'],COVER_END,SPLIT,{say:'איזה חדר זה?',fs:118,cols:[INK,BLUE],fo:.12,sfx:'thud'});

/* ---------- the prompt (on screen at 2.6 s, stays to the end card) ---------- */
const promptHTML=`<div style="position:absolute;left:90px;top:0;width:900px;height:206px;border-radius:58px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:30px;direction:rtl">
  <div style="width:84px;height:84px;border-radius:42px;background:${BLUE};display:flex;align-items:center;justify-content:center;flex:none">
    <svg width="46" height="46" viewBox="0 0 48 48"><path d="M6 24 L42 8 L32 42 L24 28 Z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg></div>
  <div class="w" style="font:600 90px/1.0 F;color:${INK};text-align:center">שלחו למי<br><span style="color:${BLUE}">שמשכירים חדרים.</span></div></div>`;
const pr=$(`left:0;top:1272px;width:1080px;height:206px;z-index:9`,promptHTML);
at(pr,P0,E0,{say:'תשלחו למי שמשכירים.',dy:40,s0:.85,fo:.2,sfx:'pop2',
  up:(l,t)=>{const k=Math.sin(clamp((t-(E0-1.0))/.4)*Math.PI)*.06;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:2.6,text:'שלחו למי שמשכירים חדרים.'};

/* ---------- the split: one small card per room (240 x 420) ---------- */
const SW=240,SH=420,SY=730,SXS=[700,420,140];
const miniRoom=(i)=>`<svg viewBox="0 0 200 150" width="200" height="150" style="display:block">
  <rect x="${i===2?34:6}" y="6" width="${i===2?160:188}" height="138" fill="#fff" stroke="${INK}" stroke-width="7"/>
  ${i===2?`<rect x="4" y="22" width="26" height="106" fill="#fff" stroke="${INK}" stroke-width="3" stroke-dasharray="6 5"/>${[42,62,82,102].map(y=>`<path d="M8 ${y} H26" stroke="${INK}" stroke-width="3"/>`).join('')}`:''}
  ${i===1?`<rect x="120" y="14" width="60" height="96" rx="8" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="128" y="22" width="44" height="22" rx="6" fill="${PALE}" stroke="${INK}" stroke-width="3"/>`
         :`<rect x="${i===2?110:104}" y="14" width="74" height="110" rx="8" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="${i===2?118:112}" y="22" width="58" height="24" rx="6" fill="${PALE}" stroke="${INK}" stroke-width="3"/>`}
  ${i===0?`<rect x="20" y="20" width="56" height="70" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M48 20 V90" stroke="${INK}" stroke-width="3"/>`:''}
</svg>`;
const smallHTML=(i)=>`<div style="position:absolute;left:0;top:0;width:${SW}px;height:${SH}px;background:#fff;border:6px solid ${INK};border-radius:28px;box-sizing:border-box;direction:rtl;overflow:hidden">
  <div class="w" style="position:absolute;right:22px;top:18px;font:600 50px/1 F;color:${INK}">חדר ${i+1}</div>
  <div class="w" dir="ltr" style="position:absolute;left:20px;top:28px;font:700 30px/1 R;color:${GREY}">${i+1}/3</div>
  <div style="position:absolute;left:14px;top:84px">${miniRoom(i)}</div>
  <div class="w" style="position:absolute;left:0;width:${SW-12}px;top:250px;text-align:center;font:700 38px/1 R;color:${INK}">${ROOMS[i].name}</div>
  <div class="chip w" style="position:absolute;left:44px;top:312px;width:140px;height:54px;border-radius:27px;background:${BLUE};color:#fff;font:700 34px/54px R;text-align:center">פנוי</div>
  <div class="stamp w" style="position:absolute;left:18px;top:160px;width:192px;height:76px;border:6px solid ${BLUE};border-radius:16px;color:${BLUE};background:#fff;font:600 48px/64px F;text-align:center;opacity:0">בחינם</div></div>`;
const STAMP=[FREE+.55,FREE+.95,FREE+1.35];
STAMP.forEach((t,i)=>{ev(t,'thud',.6);ev(t+.08,'ding',1+i*.1)});
[0,1,2].forEach(i=>{ev(SPLIT+.15+i*.12,'whoosh2',.45);
  const c=$(`left:0;top:0;width:${SW}px;height:${SH}px;z-index:5`,smallHTML(i));
  // start: over the room in the plan; end: the row
  const sx=CX+18+ROOMS[i].cx-SW/2+0,sy=CY+94+60;
  at(c,SPLIT,E0,{anim:'none',fo:.2,up:(l,t)=>{const e=outBack(seg(t,SPLIT+.12+i*.12,.55));
    const x=sx+(SXS[i]-sx)*e,y=sy+(SY-sy)*e,s=.45+.55*e;
    const bob=t>SPLIT+1.2&&t<FREE?Math.sin((t-SPLIT)*3+i*1.3)*6:0;
    const ps=t>=FREE?Math.sin(seg(t,STAMP[i]-.05,.3)*Math.PI)*.07:0;
    c.style.opacity=clamp(seg(t,SPLIT+.1+i*.12,.2)*3);
    c.style.transform=`translate(${x}px,${y+bob}px) scale(${s+ps})`;
    const st=c.querySelector('.stamp');const k=seg(t,STAMP[i],.25);st.style.opacity=k>0?1:0;
    st.style.transform=`rotate(-8deg) scale(${1+(1-outBack(k))*.7})`;
    // chip pulse in turn during the split beat
    const ch=c.querySelector('.chip');const on=t>=SPLIT+1.4&&t<FREE&&Math.floor((t-SPLIT-1.4)/.7)%3===i;ch.style.transform=`scale(${on?1.1:1})`}});
});

caption(400,['כל חדר,','מודעה משלו.'],SPLIT,FREE,{say:'לכל חדר, מוֹדָעָה משלו.',fs:118,cols:[INK,BLUE],fo:.12,sfx:'pop'});
caption(400,['עד שלוש מודעות.','בחינם.'],FREE,E0,{say:'עד שלוש. בחינם.',fs:112,cols:[INK,BLUE],fo:.12,sfx:'whoosh'});

/* ---------- brand ending (feature: endCard, at most 1.5 s) ---------- */
endCard(E0,DUR,'מפרסמים בחינם. בכל הארץ.');

/* ---------- footnote ---------- */
at($(`left:0;top:1650px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים לדוגמה.</div>`),COVER_END,E0,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:SPLIT,outro:E0};
window.AUDIO={dur:DUR,seed:1055,sections:[[0,SPLIT,'FC',.2,0,1],[SPLIT,DUR,'POP',.24,1,1]],ticks:[0.4,2.6]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
