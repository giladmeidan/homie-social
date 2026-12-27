// Reel H100 (1100) — Feature / promo (seeker feature: pick a free time slot for a viewing) · style C · voiced. P20: "שתי דירות, ערב אחד". Slot 2026-12-27 13.
// Cover (white): "שתי דירות. / ערב אחד?" + two demo listing cards side by side (חדר · רמת גן / חדר · גבעתיים), each with
//   the same "סיור · 18:00" chip, a dashed route between two pins with a blue "אתם" dot in the middle, and an evening strip
//   (18:00 → 20:00) where both tour chips are stacked on 18:00 with a "!" badge.
// Hook: "שתיהן / ב-18:00." the "אתם" dot shuttles back and forth between the two pins faster and faster while the two 18:00
//   chips blink in turn (the shuttle: one person, two places, one hour; new pattern) -> prompt "שלחו למי שרואים / שתי דירות בערב." at 2.8 s
// -> "בהומי, בוחרים / שעה בכל דירה." both cards flip to their free hours (slots the owners opened), a tap on 18:30 in רמת גן,
//    a tap on 19:30 in גבעתיים; each chip on the evening strip slides to its own hour
// -> "18:30, 19:30. / ערב אחד." the dot walks once, calmly, from pin to pin while a "now" line runs along the strip + the prompt again
// -> endCard (1.4 s). Demo data only, no travel times, no claim that free hours always line up.
const DUR=13.7;
const COVER_END=0.4,P0=2.8,B2=6.2,B3=9.7,E0=12.3;
const SCENES=[['a',0,B2],['b',B2,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C',LINE='#DCE6FB';
const ltr=s=>`<span style="direction:ltr;unicode-bidi:isolate;display:inline-block">${s}</span>`;

/* ---------- small static wordmark, frame 0 to the end ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(smallWM,0,DUR,{anim:'none',fo:0});

/* ---------- geometry ---------- */
const CW=400,CH=380,CY=690;
const CARDS=[{x:580,city:'רמת גן',slots:['17:00','18:30','20:30'],pick:1},{x:100,city:'גבעתיים',slots:['18:00','19:30','21:00'],pick:1}];
const PINY=1112,PIN=[CARDS[0].x+CW/2,CARDS[1].x+CW/2];          // 780 (right) / 300 (left)
const SX=110,SY=1165,SW=860,SH=190;                                // evening strip
const HOURS=['18:00','18:30','19:00','19:30','20:00'];
const hx=i=>SX+SW-130-i*((SW-260)/4);                              // RTL: 18:00 on the right
const TCW=190,TCH=60;

/* ---------- objects ---------- */
const roomSVG=(i)=>`<svg width="${CW-24}" height="150" viewBox="0 0 ${CW-24} 150">
  <rect x="0" y="0" width="${CW-24}" height="150" fill="${SOFT}"/>
  <rect x="${i?40:210}" y="22" width="110" height="80" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <path d="M${i?95:265} 22 V102 M${i?40:210} 62 H${i?150:320}" stroke="${INK}" stroke-width="5"/>
  <circle cx="${i?128:232}" cy="44" r="11" fill="${BLUE}"/>
  <rect x="${i?190:40}" y="92" width="150" height="40" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <rect x="${i?196:46}" y="78" width="46" height="22" rx="8" fill="${PALE}" stroke="${INK}" stroke-width="5"/>
  <path d="M0 140 H${CW-24}" stroke="${INK}" stroke-width="5"/></svg>`;
const cardTop=(c,i)=>`<div style="position:absolute;left:0;top:0;width:${CW}px;height:${CH}px;border-radius:30px;background:#fff;border:6px solid ${INK};box-sizing:border-box;overflow:hidden;direction:rtl">
  <div style="position:absolute;left:6px;top:6px;border-radius:20px;overflow:hidden">${roomSVG(i)}</div>
  <div class="w" style="position:absolute;right:22px;top:176px;font:700 40px/1 R;color:${INK}">חדר · ${c.city}</div>`;
const askScreen=(c,i)=>cardTop(c,i)+`
  <div class="w" style="position:absolute;right:22px;top:228px;font:500 28px/1 R;color:${GREY}">מי שמשכירים</div>
  <div class="t18" style="position:absolute;left:22px;right:22px;top:272px;height:72px;border-radius:20px;background:${SOFT};border:5px solid ${BLUE};box-sizing:border-box;font:700 38px/62px R;color:${BL2};text-align:center">סיור · ${ltr('18:00')}</div></div>`;
const slotScreen=(c,i)=>cardTop(c,i)+`
  <div class="w" style="position:absolute;right:22px;top:228px;font:500 28px/1 R;color:${GREY}">שעות פנויות</div>
  ${c.slots.map((s,k)=>`<div class="slot" style="position:absolute;right:${18+k*122}px;top:272px;width:112px;height:72px;border-radius:20px;border:5px solid ${BLUE};box-sizing:border-box;font:700 32px/62px R;color:${BL2};text-align:center;background:#fff;direction:ltr">${s}</div>`).join('')}</div>`;

const routeHTML=(dotX)=>`<svg style="position:absolute;left:0;top:0" width="1080" height="1920" viewBox="0 0 1080 1920">
  <path d="M${PIN[0]} ${PINY} H${PIN[1]}" stroke="${INK}" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/>
  ${PIN.map(x=>`<path d="M${x} ${PINY+2} C${x-26} ${PINY-26} ${x-26} ${PINY-58} ${x} ${PINY-58} C${x+26} ${PINY-58} ${x+26} ${PINY-26} ${x} ${PINY+2} Z" fill="${INK}"/><circle cx="${x}" cy="${PINY-38}" r="9" fill="#fff"/>`).join('')}</svg>`;
const dotHTML=`<div style="position:absolute;left:-30px;top:-30px;width:60px;height:60px;border-radius:30px;background:${BLUE};border:7px solid #fff;box-sizing:border-box;box-shadow:0 0 0 4px ${BLUE}"></div>
  <div class="w" style="position:absolute;left:-60px;top:36px;width:120px;text-align:center;font:700 30px/1 R;color:${BL2}">אתם</div>`;

const stripHTML=`<div style="position:absolute;left:${SX}px;top:${SY}px;width:${SW}px;height:${SH}px;border-radius:28px;background:#fff;border:5px solid ${INK};box-sizing:border-box"></div>
  
  ${HOURS.map((h,i)=>`<div style="position:absolute;left:${hx(i)-2}px;top:${SY+120}px;width:4px;height:26px;background:${LINE}"></div>
  <div class="w" style="position:absolute;left:${hx(i)-60}px;width:120px;top:${SY+150}px;text-align:center;font:700 28px/1 R;color:${GREY}">${h}</div>`).join('')}
  <div style="position:absolute;left:${SX+40}px;top:${SY+132}px;width:${SW-80}px;height:3px;background:${LINE}"></div>`;
const tourChip=(c,dark)=>`<div style="position:relative;width:${TCW}px;height:${TCH}px;border-radius:16px;background:${dark?INK:BLUE};color:#fff;font:700 32px/${TCH}px R;text-align:center">${c.city}
  <div class="bang" style="position:absolute;left:-18px;top:-20px;width:44px;height:44px;border-radius:22px;background:#fff;border:5px solid ${BLUE};box-sizing:border-box;color:${BLUE};font:700 28px/34px R;text-align:center;opacity:0">!</div>
  <div class="ok" style="position:absolute;left:-18px;top:-20px;width:44px;height:44px;border-radius:22px;background:#fff;border:5px solid ${dark?INK:BLUE};box-sizing:border-box;color:${dark?INK:BLUE};font:700 26px/34px R;text-align:center;opacity:0">✓</div></div>`;
// strip chip positions (chip centre x): both at 18:00 crooked in the cover; then 18:30 / 19:30
const C0Y=SY+52;
const stackPos=[{x:hx(0)-TCW/2+14,y:C0Y-4,r:-5},{x:hx(0)-TCW/2-36,y:C0Y+10,r:6}];
const endPos=[{x:hx(1)-TCW/2,y:C0Y,r:0},{x:hx(3)-TCW/2,y:C0Y,r:0}];

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  <div style="position:absolute;left:0;top:280px;width:1080px;display:flex;justify-content:center">${WORDMARK.replace('<svg ','<svg style="width:200px;height:auto" ')}</div>
  ${hl(400,'שתי דירות.',INK,112)}${hl(530,'ערב אחד?',BLUE,112)}
  ${CARDS.map((c,i)=>`<div style="position:absolute;left:${c.x}px;top:${CY}px;width:${CW}px;height:${CH}px">${askScreen(c,i)}</div>`).join('')}
  ${routeHTML()}
  <div style="position:absolute;left:${(PIN[0]+PIN[1])/2}px;top:${PINY-30}px">${dotHTML}</div>
  ${stripHTML}
  ${CARDS.map((c,i)=>`<div style="position:absolute;left:${stackPos[i].x}px;top:${stackPos[i].y}px;transform:rotate(${stackPos[i].r}deg)">${i===0?tourChip(c,false).replace('opacity:0">!','opacity:1">!'):tourChip(c,true)}</div>`).reverse().join('')}
  <div class="w" style="position:absolute;left:0;width:1080px;top:1640px;text-align:center;font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים והדמויות לדוגמה.</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'שתי דירות. ערב אחד?'};

bg('#fff',0,DUR);

/* ---------- live scene ---------- */
at($(`left:0;top:0;width:1080px;height:1920px;z-index:2`,routeHTML()+stripHTML),COVER_END,E0,{anim:'none',fo:0});

// the two listing cards: blink "18:00" in turn during the hook, flip to free hours at FLIP, taps
const FLIP=B2+.3,TAPS=[7.15,8.25];
const cards=CARDS.map((c,i)=>{const el=$(`left:${c.x}px;top:${CY}px;width:${CW}px;height:${CH}px;z-index:5`,askScreen(c,i));el._m='ask';return el});
cards.forEach((el,i)=>{const c=CARDS[i];
  at(el,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{
    const want=t<FLIP+i*.12?'ask':'slot';if(want!==el._m){el.innerHTML=want==='ask'?askScreen(c,i):slotScreen(c,i);el._m=want}
    const f0=FLIP-.2+i*.12,f=seg(t,f0,.4);const sx=(t<f0||t>f0+.4)?1:Math.abs(Math.cos(f*Math.PI));
    el.style.transform=`scaleX(${Math.max(sx,.04)})`;
    if(want==='ask'){const ch=el.querySelector('.t18');const on=t<B2&&Math.floor((t-COVER_END)*2.6)%2===i;
      ch.style.background=on?BLUE:SOFT;ch.style.color=on?'#fff':BL2}
    else{el.querySelectorAll('.slot').forEach((s,k)=>{const picked=k===c.pick&&t>=TAPS[i];
      s.style.background=picked?BLUE:'#fff';s.style.color=picked?'#fff':BL2;
      s.style.transform=`scale(${1+(k===c.pick?Math.sin(seg(t,TAPS[i],.3)*Math.PI)*.14:0)})`;
      s.style.opacity=String(picked||t<TAPS[i]+.3||k===c.pick?1:1-.55*seg(t,TAPS[i]+.3,.3))})}}});
});
ev(FLIP-.2,'swish',.6);ev(FLIP-.08,'swish',.4);

// the tap: one blue finger dot, first on רמת גן's 18:30, then on גבעתיים's 19:30
const slotXY=i=>({x:CARDS[i].x+CW-18-CARDS[i].pick*122-56,y:CY+272+36});
const tap=$(`left:0;top:0;width:76px;height:76px;border-radius:38px;background:${BLUE};opacity:0;z-index:7;border:6px solid #fff;box-sizing:border-box`);
at(tap,FLIP+.3,TAPS[1]+.6,{anim:'none',fo:.2,up:(l,t)=>{
  const a=slotXY(0),b=slotXY(1);let x,y;
  if(t<TAPS[0]){const k=inOut(seg(t,FLIP+.3,TAPS[0]-FLIP-.3));x=a.x+(1-k)*60;y=a.y+(1-k)*160}
  else{const k=inOut(seg(t,TAPS[0]+.3,TAPS[1]-TAPS[0]-.3));x=a.x+(b.x-a.x)*k;y=a.y-Math.sin(k*Math.PI)*80}
  const down=TAPS.some(p=>t>=p&&t<p+.22);
  tap.style.opacity=String(.85*clamp(seg(t,FLIP+.3,.25)));tap.style.transform=`translate(${x-38}px,${y-38}px) scale(${down?.8:1})`}});
TAPS.forEach(p=>ev(p,'ding',.9));

// the "אתם" dot: shuttles between the pins in the hook (faster and faster), sits in the middle, walks once in beat 3
const WALK=B3+.35,WALKD=1.7;
const dot=$(`left:0;top:${PINY-30}px;width:0;height:0;z-index:6`,dotHTML);
const mid=(PIN[0]+PIN[1])/2;
const shuttle=t=>{const u=t-COVER_END;const ph=u*(1.1+u*.55);return Math.sin(ph*Math.PI)};   // -1..1, speeding up
at(dot,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{let x=mid,sq=1;
  if(t<B2-.2){const s=shuttle(t);x=mid+s*(PIN[0]-mid)*.92;sq=1-.18*Math.abs(Math.cos((t-COVER_END)*(1.1+(t-COVER_END)*.55)*Math.PI))*0}
  else if(t<B2+.3){const k=inOut(seg(t,B2-.2,.5));const s=shuttle(B2-.2);x=mid+s*(PIN[0]-mid)*.92*(1-k)+(PIN[0]-mid)*k}
  else if(t<WALK)x=PIN[0];
  else{const k=inOut(seg(t,WALK,WALKD));x=PIN[0]+(PIN[1]-PIN[0])*k}
  dot.style.transform=`translateX(${x}px)`}});
[0.75,1.3,1.75,2.15,2.5,2.8,3.1,3.35,3.6,3.85,4.1].forEach(b=>ev(b,'swish',.28));

// the strip chips: jostle on 18:00 in the hook, each slides to its own hour after its tap
const tchips=CARDS.map((c,i)=>{const el=$(`left:0;top:0;width:${TCW}px;height:${TCH}px;z-index:${i?4:5}`,tourChip(c,i===1));return el});
tchips.forEach((el,i)=>{const bang=el.querySelector('.bang'),ok=el.querySelector('.ok');const MV=TAPS[i]+.25;
  at(el,COVER_END,LIDC(),{anim:'none',fo:.15,up:(l,t)=>{const s=stackPos[i],e=endPos[i];let x=s.x,y=s.y,r=s.r;
    if(t<MV){const j=Math.sin((t-COVER_END)*7+i*Math.PI);x+=j*8;r+=j*2.5}
    else{const k=inOut(seg(t,MV,.6));x=s.x+(e.x-s.x)*k;y=s.y+(e.y-s.y)*k;r=s.r*(1-k)}
    el.style.transform=`translate(${x}px,${y}px) rotate(${r}deg)`;el.style.zIndex=String(t<MV?(i?4:5):5);
    bang.style.opacity=String(i===0?1-seg(t,MV,.3):0);bang.style.transform=`scale(${1+.15*Math.sin(t*9)})`;
    const ko=seg(t,MV+.6,.25);ok.style.opacity=String(ko);ok.style.transform=`scale(${ko>0?outBack(ko):0})`}});
  ev(MV,'whoosh',.55);ev(MV+.6,'pop',.5);
});
function LIDC(){return E0}

// "now" line along the strip in beat 3 (18:30 -> 19:30 while the dot walks)
const nowL=$(`left:0;top:${SY+46}px;width:6px;height:${SH-80}px;border-radius:3px;background:${BLUE};z-index:3;opacity:0`);
at(nowL,WALK,E0,{anim:'none',fo:.15,up:(l,t)=>{const k=inOut(seg(t,WALK,WALKD));nowL.style.opacity='1';
  nowL.style.transform=`translateX(${hx(1)+(hx(3)-hx(1))*k-3}px)`}});
ev(WALK+WALKD,'ding',.7);

/* ---------- hook ---------- */
caption(400,['שתיהן','ב-18:00.'],COVER_END,B2,{say:'שתיהן בשש.',fs:112,cols:[INK,BLUE],fo:.15,sfx:'thud'});

/* ---------- the prompt (on screen at 2.8 s) ---------- */
const promptHTML=`<div style="position:absolute;left:80px;top:0;width:920px;height:210px;border-radius:56px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:26px;direction:rtl">
  <div style="width:80px;height:80px;flex:none;border-radius:40px;background:${BLUE};display:flex;align-items:center;justify-content:center">
    <svg width="44" height="44" viewBox="0 0 46 46"><path d="M40 6 L6 20 L19 25 L24 40 Z" fill="#fff"/><path d="M40 6 L19 25" stroke="${BLUE}" stroke-width="3"/></svg></div>
  <div class="w" style="font:600 90px/1.02 F;color:${INK};text-align:center">שלחו למי שרואים<br><span style="color:${BLUE}">שתי דירות בערב.</span></div></div>`;
at($(`left:0;top:1390px;width:1080px;height:210px;z-index:9`,promptHTML),P0,B2,{say:'תשלחו למי שרואים דירות.',dy:40,s0:.85,fo:.2,sfx:'pop2'});
window.PROMPT={t:2.8,text:'שלחו למי שרואים שתי דירות בערב.'};

/* ---------- beat 2: on homie, an hour in each flat ---------- */
caption(400,['בהומי, בוחרים','שעה בכל דירה.'],B2,B3,{say:'בהומי, שעה לכל דירה.',fs:112,cols:[INK,BLUE],fo:.1,sfx:'whoosh2'});
at($(`left:0;top:1400px;width:1080px;text-align:center;z-index:9`,`<div class="w" style="font:500 50px/1.2 R;color:${MUTED}">מהשעות הפנויות שמי שמשכירים פתחו.</div>`),B2+.3,B3,{anim:'up',dy:20,fo:.15});

/* ---------- beat 3: one evening ---------- */
caption(400,[ltr('18:30, 19:30.'),'ערב אחד.'],B3,E0,{say:'שתיהן בערב אחד.',fs:112,cols:[INK,BLUE],fo:.15,sfx:'pop'});
at($(`left:0;top:1390px;width:1080px;height:210px;z-index:9`,promptHTML),10.9,E0,{anim:'up',dy:30,fo:.15,sfx:'pop2',v:.5});

/* ---------- brand ending (feature: endCard, at most 1.5 s) ---------- */
endCard(E0,DUR,'שעה פנויה לכל סיור. בחינם.');

/* ---------- footnote ---------- */
at($(`left:0;top:1640px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים והדמויות לדוגמה.</div>`),COVER_END,E0,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B2,outro:E0};
window.AUDIO={dur:DUR,seed:1100,sections:[[0,B2,'CG',.25,0,1],[B2,DUR,'POP',.27,1,1]],ticks:[0.45,2.8]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
