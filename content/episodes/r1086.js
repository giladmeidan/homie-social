// Reel H86 (1086) — Feature / promo (seeker feature) · style C · voiced. P16: "סיור רק ב-14:00?". Slot 2026-12-20 13.
// Cover (white): "סיור רק ב-14:00? / ואתם בעבודה." + a desk: the wall clock at 14:00, the phone with the owner's message
//   "אפשר רק בצהריים." and a blue "סיור · 14:00" chip, and the laptop's calendar where the blue "סיור" chip sits crooked on
//   top of the "ישיבה" chip at 14:00 with a blue "!" badge (double-booked).
// Hook: "בשתיים? / יש ישיבה." the tour chip keeps trying to squeeze into the 14:00 row and bounces off the meeting, the phone
//   buzzes, the clock ticks to 14:00 (one slot, two bookings; new pattern) -> prompt "שלחו למי שמחפשים / אחרי העבודה." at 3.0 s
// -> "בהומי, בוחרים / שעה שמתאימה." the phone flips to a demo slot card (free hours the owner opened: 13:00 / 18:30 / 19:00),
//    a tap on 19:00 -> "נקבע", and the tour chip slides down the calendar to the free 19:00 row
// -> "19:00. / אחרי העבודה." the clock runs to seven, the laptop closes, the booked chip stays + the prompt again -> endCard (1.4 s).
const DUR=13.8;
const COVER_END=0.4,P0=3.0,B2=6.0,B3=9.9,E0=12.4;
const SCENES=[['a',0,B2],['b',B2,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C',LINE='#DCE6FB';

/* ---------- small static wordmark, frame 0 to the end ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(smallWM,0,DUR,{anim:'none',fo:0});

/* ---------- geometry ---------- */
const DESK=1290;                                         // desk top line
const CLX=250,CLY=790,CLR=78;                            // wall clock
const PHX=120,PHY=890,PHW=260,PHH=400;                    // phone (standing on the desk)
const LX=440,LY=890,LW=520,LH=350;                        // laptop screen (outer)
const SIX=LX+16,SIY=LY+16,SIW=LW-32,SIH=LH-32;            // screen inner
const ROWS={'14:00':74,'16:00':158,'19:00':242};          // calendar rows (y inside the screen)
const CHX=26,CHW=286,CHH=60;

/* ---------- objects ---------- */
const clockSVG=(T)=>{const h=((T%12)/12)*360,m=((T%1))*360;
  const ticks=[...Array(12)].map((_,i)=>{const a=i*30*Math.PI/180;const r1=CLR-14,r2=CLR-(i%3?6:2);
    return `<path d="M${CLR+10+Math.sin(a)*r1} ${CLR+10-Math.cos(a)*r1} L${CLR+10+Math.sin(a)*r2} ${CLR+10-Math.cos(a)*r2}" stroke="${INK}" stroke-width="${i%3?4:7}" stroke-linecap="round"/>`}).join('');
  const c=CLR+10;
  return `<svg width="${2*c}" height="${2*c}" viewBox="0 0 ${2*c} ${2*c}"><circle cx="${c}" cy="${c}" r="${CLR}" fill="#fff" stroke="${INK}" stroke-width="9"/>${ticks}
  <path d="M${c} ${c} L${c+Math.sin(h*Math.PI/180)*40} ${c-Math.cos(h*Math.PI/180)*40}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
  <path d="M${c} ${c} L${c+Math.sin(m*Math.PI/180)*60} ${c-Math.cos(m*Math.PI/180)*60}" stroke="${BLUE}" stroke-width="7" stroke-linecap="round"/>
  <circle cx="${c}" cy="${c}" r="8" fill="${INK}"/></svg>`};
const fmt=T=>{const h=Math.floor(T),m=Math.round((T-h)*60)%60;return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`};

// the desk and the laptop body (static)
const deskHTML=`<svg style="position:absolute;left:0;top:0" width="1080" height="1920" viewBox="0 0 1080 1920">
  <rect x="90" y="${DESK}" width="900" height="56" rx="14" fill="${SOFT}"/>
  <path d="M90 ${DESK} H990" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
  <path d="M${LX-30} ${DESK} L${LX} ${LY+LH} H${LX+LW} L${LX+LW+30} ${DESK} Z" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M${LX+LW/2-60} ${DESK-14} H${LX+LW/2+60}" stroke="${PALE}" stroke-width="8" stroke-linecap="round"/></svg>`;

// the calendar inside the laptop (rows + the meeting); the tour chip is a separate element
const calHTML=`<div style="position:absolute;left:0;top:0;width:${SIW}px;height:${SIH}px;direction:rtl">
  <div class="w" style="position:absolute;right:22px;top:14px;font:700 34px/1 R;color:${INK}">היום · יומן</div>
  ${Object.entries(ROWS).map(([h,y])=>`<div style="position:absolute;left:14px;right:14px;top:${y-8}px;height:3px;background:${LINE}"></div>
    <div class="w" style="position:absolute;right:22px;top:${y+10}px;font:700 34px/1 R;color:${GREY};direction:ltr">${h}</div>`).join('')}
  <div style="position:absolute;left:${CHX}px;top:${ROWS['14:00']+4}px;width:${CHW}px;height:${CHH}px;border-radius:18px;background:${INK};color:#fff;font:700 36px/${CHH}px R;text-align:center">ישיבה</div></div>`;
const laptopScreen=(closed)=>`<div style="position:absolute;left:0;top:0;width:${LW}px;height:${LH}px;border-radius:26px;background:${INK}"></div>
  <div style="position:absolute;left:16px;top:16px;width:${SIW}px;height:${SIH}px;border-radius:14px;background:#fff;overflow:hidden">${calHTML}</div>`;

const tourChip=(bang)=>`<div style="position:relative;width:${CHW}px;height:${CHH}px;border-radius:18px;background:${BLUE};color:#fff;font:700 36px/${CHH}px R;text-align:center;box-shadow:0 6px 0 ${BL2}">סיור
  <div class="bang" style="position:absolute;left:-22px;top:-24px;width:52px;height:52px;border-radius:26px;background:#fff;border:5px solid ${BLUE};box-sizing:border-box;color:${BLUE};font:700 34px/42px R;text-align:center;opacity:${bang?1:0}">!</div>
  <div class="ok" style="position:absolute;left:-22px;top:-24px;width:52px;height:52px;border-radius:26px;background:${INK};color:#fff;font:700 32px/52px R;text-align:center;opacity:0">✓</div></div>`;

// phone screens
const phoneFrame=(inner)=>`<div style="position:absolute;left:0;top:0;width:${PHW}px;height:${PHH}px;border-radius:40px;background:${INK}"></div>
  <div style="position:absolute;left:12px;top:12px;width:${PHW-24}px;height:${PHH-24}px;border-radius:30px;background:#fff;overflow:hidden;direction:rtl">
  <div style="position:absolute;left:${(PHW-24)/2-34}px;top:12px;width:68px;height:10px;border-radius:5px;background:${INK}"></div>${inner}</div>`;
const msgScreen=`<div class="w" style="position:absolute;right:18px;top:40px;font:700 26px/1 R;color:${GREY}">מי שמשכירים</div>
  <div class="w" style="position:absolute;left:16px;top:84px;width:178px;padding:14px 16px;border-radius:24px 24px 24px 6px;background:#EFEFEF;font:700 30px/1.18 R;color:${INK};text-align:right">אפשר רק<br>בצהריים.</div>
  <div style="position:absolute;left:16px;right:16px;top:222px;height:62px;border-radius:18px;background:${SOFT};border:4px solid ${BLUE};box-sizing:border-box;font:700 30px/54px R;color:${BL2};text-align:center;direction:rtl">סיור · <span style="direction:ltr;display:inline-block">14:00</span></div>`;
const SLOTS=['13:00','18:30','19:00'];
const slotScreen=`<div class="w" style="position:absolute;right:18px;top:40px;font:700 30px/1 R;color:${INK}">סיור · יום ג׳</div>
  <div class="w" style="position:absolute;right:18px;top:80px;font:500 24px/1 R;color:${GREY}">שעות פנויות</div>
  ${SLOTS.map((s,i)=>`<div class="slot" style="position:absolute;left:22px;right:22px;top:${118+i*80}px;height:64px;border-radius:18px;border:4px solid ${BLUE};box-sizing:border-box;font:700 32px/56px R;color:${BL2};text-align:center;background:#fff">${s}</div>`).join('')}`;

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  <div style="position:absolute;left:0;top:280px;width:1080px;display:flex;justify-content:center">${WORDMARK.replace('<svg ','<svg style="width:200px;height:auto" ')}</div>
  ${hl(400,'סיור רק ב-14:00?',INK,104)}${hl(520,'ואתם בעבודה.',BLUE,104)}
  ${deskHTML}
  <div style="position:absolute;left:${CLX-CLR-10}px;top:${CLY-CLR-10}px">${clockSVG(14)}</div>
  <div style="position:absolute;left:${CLX+CLR+18}px;top:${CLY-24}px;padding:4px 14px;border-radius:14px;background:${BLUE};color:#fff;font:700 34px/1.2 R">14:00</div>
  <div style="position:absolute;left:${PHX}px;top:${PHY}px;width:${PHW}px;height:${PHH}px">${phoneFrame(msgScreen)}</div>
  <div style="position:absolute;left:${LX}px;top:${LY}px;width:${LW}px;height:${LH}px">${laptopScreen()}</div>
  <div style="position:absolute;left:${SIX+CHX+34}px;top:${SIY+ROWS['14:00']+30}px;transform:rotate(-6deg)">${tourChip(true)}</div>
  <div class="w" style="position:absolute;left:0;width:1080px;top:1640px;text-align:center;font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים והדמויות לדוגמה.</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'סיור רק ב-14:00? ואתם בעבודה.'};

bg('#fff',0,DUR);

/* ---------- live desk ---------- */
at($(`left:0;top:0;width:1080px;height:1920px;z-index:2`,deskHTML),COVER_END,E0,{anim:'none',fo:0});

// clock: 13:58 -> 14:00 in the hook, holds, then runs to 19:00 in beat 3
const clockT=t=>{if(t<B3+.1)return 13+58/60+Math.min(2,Math.floor(seg(t,COVER_END,1.4)*3))/60;
  return 14+5*inOut(seg(t,B3+.1,1.0))};
const clk=$(`left:${CLX-CLR-10}px;top:${CLY-CLR-10}px;width:${2*CLR+20}px;height:${2*CLR+20}px;z-index:4`);let clkLast='';
const clkChip=$(`left:${CLX+CLR+18}px;top:${CLY-24}px;padding:4px 14px;border-radius:14px;background:${BLUE};color:#fff;font:700 34px/1.2 R;z-index:4`,'14:00');
at(clk,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const T=clockT(t);const s=clockSVG(T);if(s!==clkLast){clk.innerHTML=s;clkLast=s}
  const ring=(Math.abs(t-1.85)<.6&&t<B2)?Math.sin((t-1.25)*40)*5*(1-Math.abs(t-1.85)/.6):0;clk.style.transform=`rotate(${ring}deg)`}});
at(clkChip,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const T=clockT(t);clkChip.textContent=fmt(T);
  clkChip.style.transform=`scale(${1+.12*Math.sin(seg(t,B3+1.1,.3)*Math.PI)})`}});
ev(0.9,'pin',.5);ev(1.35,'pin',.5);ev(1.8,'ding',.6);

// phone: buzzes in the hook, flips to the slot card at B2
const phone=$(`left:${PHX}px;top:${PHY}px;width:${PHW}px;height:${PHH}px;z-index:5`,phoneFrame(msgScreen));let phoneMode='msg';
const BUZZ=[0.55,2.2,4.1];BUZZ.forEach(b=>ev(b,'pop',.35));
const FLIP=B2+.35,TAP=7.45;
at(phone,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{
  const want=t<FLIP?'msg':'slot';if(want!==phoneMode){phone.innerHTML=phoneFrame(want==='msg'?msgScreen:slotScreen);phoneMode=want}
  let bx=0;for(const b of BUZZ){const k=t-b;if(k>=0&&k<.45)bx=Math.sin(k*70)*7*(1-k/.45)}
  const f=seg(t,FLIP-.2,.4);const sx=t<FLIP-.2||t>FLIP+.2?1:Math.abs(Math.cos(f*Math.PI));
  phone.style.transform=`translateX(${bx}px) scaleX(${Math.max(sx,.04)})`;
  if(want==='slot'){phone.querySelectorAll('.slot').forEach((s,i)=>{const on=i===2&&t>=TAP;
    s.style.background=on?BLUE:'#fff';s.style.color=on?'#fff':BL2;s.textContent=on?'19:00 · נקבע':SLOTS[i];
    s.style.transform=`scale(${1+(i===2?Math.sin(seg(t,TAP,.3)*Math.PI)*.12:0)})`;s.style.opacity=String(i===2||t<TAP+.4?1:1-.6*seg(t,TAP+.4,.3))})}}});
ev(FLIP-.2,'swish',.6);

// the tap: a blue finger dot on the 19:00 slot
const tap=$(`left:${PHX+PHW/2-38}px;top:${PHY+12+118+2*80-6}px;width:76px;height:76px;border-radius:38px;background:${BLUE};opacity:0;z-index:6;border:6px solid #fff;box-sizing:border-box`);
at(tap,FLIP+.3,TAP+.6,{anim:'none',fo:.2,up:(l,t)=>{const k=seg(t,FLIP+.3,TAP-FLIP-.3);
  tap.style.opacity=String(.85*clamp(k*4));tap.style.transform=`translate(${(1-inOut(k))*60}px,${(1-inOut(k))*120}px) scale(${t>=TAP&&t<TAP+.25?.8:1})`}});
ev(TAP,'ding',1.0);

// laptop: the calendar; closes in beat 3
const LIDC=B3+1.0;
const lap=$(`left:${LX}px;top:${LY}px;width:${LW}px;height:${LH}px;z-index:3;transform-origin:50% 100%`,laptopScreen());
at(lap,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const k=inOut(seg(t,LIDC,.45));lap.style.transform=`scaleY(${1-.9*k})`}});
ev(LIDC+.4,'thud',.7);

// the tour chip: bumps into the meeting at 14:00 again and again, then slides down to 19:00
const BUMPS=[0.55,1.35,2.15,2.95,3.75,4.55,5.35];
BUMPS.forEach(b=>ev(b+.22,'thud',.45));
const MOVE=TAP+.25;
const chip=$(`left:${SIX+CHX}px;top:${SIY+ROWS['14:00']+4}px;width:${CHW}px;height:${CHH}px;z-index:4`,tourChip(true));
const bang=chip.querySelector('.bang'),ok=chip.querySelector('.ok');
at(chip,COVER_END,LIDC+.2,{anim:'none',fo:.15,up:(l,t)=>{
  let x=34,y=26,r=-6;                                     // crooked on top of the meeting (the cover state)
  if(t<MOVE){for(const b of BUMPS){const k=t-b;if(k>=0&&k<.8){const p=k<.22?outCubic(k/.22):1-outCubic((k-.22)/.58);
      x=34-30*p;y=26-22*p;r=-6+6*p;if(k>.2&&k<.32){x+=Math.sin(k*120)*5}}}}
  else{const k=inOut(seg(t,MOVE,.6));x=34*(1-k);y=26+(ROWS['19:00']-ROWS['14:00']-26)*k;r=-6*(1-k)}
  chip.style.transform=`translate(${x}px,${y}px) rotate(${r}deg)`;
  const kb=seg(t,MOVE,.3);bang.style.opacity=String(1-kb);
  const ko=seg(t,MOVE+.6,.25);ok.style.opacity=String(ko);ok.style.transform=`scale(${ko>0?outBack(ko):0})`;
  bang.style.transform=`scale(${1+.15*Math.sin(t*9)})`}});
ev(MOVE,'whoosh',.6);ev(MOVE+.6,'ding',.7);

/* ---------- hook ---------- */
caption(400,['בשתיים?','יש ישיבה.'],COVER_END,B2,{say:'בשתיים? יש ישיבה.',fs:112,cols:[INK,BLUE],fo:.15,sfx:'thud'});

/* ---------- the prompt (on screen at 3.0 s) ---------- */
const promptHTML=`<div style="position:absolute;left:100px;top:0;width:880px;height:200px;border-radius:56px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:30px;direction:rtl">
  <div style="width:80px;height:80px;flex:none;border-radius:40px;background:${BLUE};display:flex;align-items:center;justify-content:center">
    <svg width="44" height="44" viewBox="0 0 46 46"><path d="M40 6 L6 20 L19 25 L24 40 Z" fill="#fff"/><path d="M40 6 L19 25" stroke="${BLUE}" stroke-width="3"/></svg></div>
  <div class="w" style="font:600 82px/1.04 F;color:${INK};text-align:center">שלחו למי שמחפשים<br><span style="color:${BLUE}">אחרי העבודה.</span></div></div>`;
at($(`left:0;top:1395px;width:1080px;height:200px;z-index:9`,promptHTML),P0,B2,{say:'תשלחו למי שמחפשים.',dy:40,s0:.85,fo:.2,sfx:'pop2'});
window.PROMPT={t:3.0,text:'שלחו למי שמחפשים אחרי העבודה.'};

/* ---------- beat 2: on homie they pick an hour that fits ---------- */
caption(400,['בהומי, בוחרים','שעה שמתאימה.'],B2,B3,{say:'בהומי בוחרים שעה שמתאימה.',fs:112,cols:[INK,BLUE],fo:.1,sfx:'whoosh2'});
at($(`left:0;top:1380px;width:1080px;text-align:center;z-index:9`,`<div class="w" style="font:500 52px/1.2 R;color:${MUTED}">מהשעות הפנויות שמי שמשכירים פתחו.</div>`),B2+.3,B3,{anim:'up',dy:20,fo:.15});

/* ---------- beat 3: after work ---------- */
caption(400,['19:00.','אחרי העבודה.'],B3,E0,{say:'אחרי העבודה.',fs:112,cols:[BLUE,INK],fo:.15,sfx:'pop'});
at($(`left:0;top:1395px;width:1080px;height:200px;z-index:9`,promptHTML),11.0,E0,{anim:'up',dy:30,fo:.15,sfx:'pop2',v:.5});

/* ---------- brand ending (feature: endCard, at most 1.5 s) ---------- */
endCard(E0,DUR,'בוחרים שעה לסיור. בחינם.');

/* ---------- footnote ---------- */
at($(`left:0;top:1640px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים והדמויות לדוגמה.</div>`),COVER_END,E0,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B2,outro:E0};
window.AUDIO={dur:DUR,seed:1086,sections:[[0,B2,'FC',.25,1,0],[B2,DUR,'POP',.27,1,1]],ticks:[0.45,3.0]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
