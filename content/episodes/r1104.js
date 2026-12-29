// Reel H104 (1104) — Pain point · style B · voiced. N19: "״אני אעדכן.״" (seeker pain: the viewing that never gets a time). Slot 2026-12-29 13.
// Cover (white): "מתי הסיור? / ״אני אעדכן.״" + a wall-calendar week strip (א׳ asked, ב׳-ד׳ crossed out, today ring on ד׳)
//   above a drawn phone: "אז מתי אפשר לבוא?" / "אני אעדכן." / "יש עדכון?" / "?" with ✓✓ and no reply.
// Hook: "ומאז? / שקט." while the today ring walks the week and each day gets crossed out (the empty week; new pattern)
// -> prompt "כמה ימים / חיכיתם? בתגובות." at 2.8 s; three typing dots appear and vanish; Thursday: "סליחה, כבר נסגר."
// -> "בהומי? / בוחרים שעה." one small demo slot card, a tap on ב׳ · 18:00, the slot lands on Monday -> prompt again + wordmark.
const DUR=10.9;
const COVER_END=0.4,P0=2.8,CLOSE=5.4,B3=7.2,WM=10.0;
const SCENES=[['a',0,B3],['b',B3,DUR]];
const full=(z,html)=>$(`left:0;top:0;width:1080px;height:1920px;z-index:${z}`,html);

/* ---------- small static wordmark (frame 0 to the brand ending) ---------- */
const smallWM=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return m};
at(smallWM(),0,WM,{anim:'none',fo:0});

/* ---------- the wall-calendar week strip ---------- */
const KX=90,KY=700,KW=900,KH=180,CW=KW/5;
const DAYS=['א׳','ב׳','ג׳','ד׳','ה׳'];
const cellX=i=>KX+KW-(i+1)*CW;                       // RTL: Sunday on the right
const DAYT=[0.4,0.95,1.65,2.35,4.75];                // the today ring reaches each day
const xLen=Math.round(Math.hypot(90,70));
// state at time t: ring position, crossed days, Thursday closed, Monday booked (payoff)
const calHTML=(t,o={})=>{
  let ring=0;for(let i=1;i<5;i++){ring+=inOut(seg(t,DAYT[i]-.2,.2))}
  const clear=o.pay?inOut(seg(t,B3,.3)):0;
  let h=`<div style="position:absolute;left:${KX}px;top:${KY}px;width:${KW}px;height:${KH}px;border-radius:36px;background:#fff;border:7px solid ${INK};box-sizing:border-box"></div>`;
  for(let i=1;i<5;i++)h+=`<div style="position:absolute;left:${cellX(i)+CW-3}px;top:${KY+18}px;width:5px;height:${KH-36}px;background:${PALE}"></div>`;
  DAYS.forEach((d,i)=>{const x=cellX(i);
    h+=`<div class="w" style="position:absolute;left:${x}px;top:${KY+22}px;width:${CW}px;text-align:center;font:700 46px/1 R;color:${INK}">${d}</div>`;
    if(i===0)h+=`<div class="w" style="position:absolute;left:${x+CW/2-38}px;top:${KY+84}px;width:76px;height:76px;border-radius:38px;background:${BLUE};color:#fff;text-align:center;font:700 52px/76px R">?</div>`;
    if(i>=1&&i<=3){const p=seg(t,DAYT[i]+.05,.25),q=seg(t,DAYT[i]+.2,.25);const k=1-clear;
      if(p>0&&k>0)h+=`<svg style="position:absolute;left:${x+CW/2-45}px;top:${KY+84}px;opacity:${k.toFixed(3)}" width="90" height="76" viewBox="0 0 90 76">
        <path d="M6 6 L84 70" stroke="${INK}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${xLen}" stroke-dashoffset="${(xLen*(1-p)).toFixed(1)}"/>
        <path d="M84 6 L6 70" stroke="${INK}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${xLen}" stroke-dashoffset="${(xLen*(1-q)).toFixed(1)}"/></svg>`}
    if(i===4&&!o.cover){const k=outBack(seg(t,CLOSE,.25))*(1-clear);
      if(t>=CLOSE&&k>0)h+=`<div class="w" style="position:absolute;left:${x+12}px;top:${KY+86}px;width:${CW-24}px;height:70px;border-radius:20px;background:${INK};color:#fff;text-align:center;font:700 36px/70px R;transform:scale(${k.toFixed(3)});opacity:${(1-clear).toFixed(3)}">נסגר</div>`}
  });
  // the today ring (hidden in the payoff)
  const rk=1-clear;if(rk>0){const rx=cellX(0)-ring*CW;h+=`<div style="position:absolute;left:${rx+CW/2-46}px;top:${KY+8}px;width:92px;height:72px;border-radius:36px;border:6px solid ${BLUE};box-sizing:border-box;opacity:${rk.toFixed(3)}"></div>`}
  if(o.pay){const k=outBack(seg(t,B3+1.55,.3));if(t>=B3+1.55){const x=cellX(1);
    h+=`<div class="w" style="position:absolute;left:${x+10}px;top:${KY+86}px;width:${CW-20}px;height:70px;border-radius:20px;background:${BLUE};color:#fff;text-align:center;font:700 38px/70px R;direction:ltr;transform:scale(${k.toFixed(3)})">18:00</div>`}}
  return h};

/* ---------- the phone chat ---------- */
const PHX=230,PHY=905,PHW=620,PHH=495;
const CT=104,ROW=72;
// [who, text, appears at]  (q = you, blue, right; a = them, ink, left)
const MSG=[['q','אז מתי אפשר לבוא?',-1],['a','אני אעדכן.',-1],['q','יש עדכון?',1.75],['q','?',2.45],['a','סליחה, כבר נסגר.',CLOSE]];
const DOTS=[3.7,4.45];
const bubbleRow=(m,y,s)=>{const q=m[0]==='q';
  return `<div class="w" style="position:absolute;${q?'right':'left'}:24px;top:${y}px;height:62px;padding:0 28px;border-radius:31px;${q?'border-bottom-right-radius:10px':'border-bottom-left-radius:10px'};
    background:${q?BLUE:INK};color:#fff;font:${q?500:700} 38px/62px R;direction:rtl;white-space:nowrap;transform:scale(${s.toFixed(3)});transform-origin:${q?'100%':'0%'} 100%">${m[1]}</div>`};
const phoneHTML=(t,cover)=>{let rows='';let n=0;
  MSG.forEach(m=>{if(m[2]>t||(cover&&m[2]===CLOSE))return;
    rows+=bubbleRow(m,8+n*ROW,m[2]<0||cover?1:Math.max(.05,outBack(seg(t,m[2],.22))));n++});
  // ✓✓ under the last blue message, until the reply
  if(cover||t<DOTS[0]||(t>=DOTS[1]&&t<CLOSE))rows+=`<div class="w" style="position:absolute;right:30px;top:${8+n*ROW-8}px;font:700 30px/1 R;color:${MUTED};direction:ltr">✓✓</div>`;
  if(!cover&&t>=DOTS[0]&&t<DOTS[1]){const k=outBack(seg(t,DOTS[0],.2));let d='';
    for(let i=0;i<3;i++){const b=Math.sin((t-DOTS[0])*14-i*1.1)*7;d+=`<span style="display:inline-block;width:16px;height:16px;border-radius:8px;background:#fff;margin:0 6px;transform:translateY(${b.toFixed(1)}px)"></span>`}
    rows+=`<div style="position:absolute;left:24px;top:${8+n*ROW}px;height:62px;padding:0 22px;border-radius:31px;border-bottom-left-radius:10px;background:${INK};display:flex;align-items:center;transform:scale(${k.toFixed(3)});transform-origin:0 100%">${d}</div>`}
  return `<div style="position:absolute;left:${PHX}px;top:${PHY}px;width:${PHW}px;height:${PHH}px;border-radius:60px;background:#fff;border:8px solid ${INK};box-sizing:border-box;overflow:hidden">
  <div style="position:absolute;left:${PHW/2-70}px;top:16px;width:140px;height:16px;border-radius:8px;background:${INK}"></div>
  <div class="w" style="position:absolute;left:0;top:42px;width:100%;text-align:center;font:700 32px/1.1 R;color:${INK};direction:rtl">בעלי הדירה · חדר</div>
  <div style="position:absolute;left:0;top:92px;width:100%;height:4px;background:${PALE}"></div>
  <div style="position:absolute;left:0;top:${CT}px;width:100%;height:${PHH-CT-10}px;overflow:hidden">${rows}</div></div>`};

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(392,'מתי הסיור?',INK,124)}${hl(530,'״אני אעדכן.״',BLUE,120)}
  ${calHTML(3.2,{cover:true})}${phoneHTML(3.0,true)}`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'מתי הסיור? ״אני אעדכן.״'};

bg('#fff',0,DUR);

/* ---------- the week goes by (calendar + phone) ---------- */
const cal=full(3,'');let calLast='';
at(cal,COVER_END,DUR,{anim:'none',fo:0,up:(l,t)=>{const s=calHTML(t,{pay:true});if(s!==calLast){cal.innerHTML=s;calLast=s}}});
const ph=full(4,'');let phLast='';
at(ph,COVER_END,B3+.4,{anim:'none',fo:0,up:(l,t)=>{const s=phoneHTML(t,false);if(s!==phLast){ph.innerHTML=s;phLast=s}
  const sh=(t>CLOSE&&t<CLOSE+.25)?Math.sin(t*110)*9:0;
  const out=inOut(seg(t,B3,.35));ph.style.transform=`translate(${sh}px,${out*240}px)`;ph.style.opacity=String(1-out)}});
DAYT.slice(1).forEach((d,i)=>{ev(d-.2,'swish',.35);if(i<3)ev(d+.08,'pin',.6)});
ev(1.75,'msg',.45);ev(2.45,'msg',.4);ev(DOTS[0],'pop',.4);ev(DOTS[1],'swish',.3);
ev(CLOSE,'msg',.6);ev(CLOSE+.05,'thud',1);ev(CLOSE+.1,'dun',.5);

/* ---------- hook, then the prompt takes its place (by 3 s) ---------- */
caption(392,['ומאז?','שקט.'],COVER_END,P0,{say:'ומאז? שקט.',fs:128,cols:[INK,BLUE],fo:.1,sfx:''});
const promptHTML=`<div style="position:absolute;left:70px;top:0;width:940px;height:262px;border-radius:60px;background:${INK};display:flex;align-items:center;justify-content:center">
  <div class="w" style="font:600 90px/1.14 F;color:#fff;text-align:center;direction:rtl;white-space:nowrap">כמה ימים<br>חיכיתם? <span style="color:${NAMEC}">בתגובות.</span></div></div>`;
at($(`left:0;top:404px;width:1080px;height:262px;z-index:9`,promptHTML),P0,B3,{say:'כמה ימים חיכיתם?',dy:40,s0:.85,fo:.12,sfx:'pop2'});
window.PROMPT={t:2.8,text:'כמה ימים חיכיתם? בתגובות.'};
// the reply, spoken when it lands
at(full(2,''),CLOSE,B3,{anim:'none',fo:0,say:'כבר נסגר.'});

/* ---------- payoff: pick a free slot ---------- */
caption(392,['בהומי?','בוחרים שעה.'],B3,WM,{say:'בהומי, בוחרים שעה.',fs:124,cols:[INK,BLUE],fo:.1,sfx:'whoosh2'});
const SX=110,SY=960,SW=860,SH=360;
const SLOTS=[['ב׳','18:00'],['ג׳','19:30'],['ד׳','17:00']];
const TAP=B3+1.0;
const slotHTML=t=>{const sel=outBack(seg(t,TAP,.25));
  return `<div style="position:absolute;left:${SX}px;top:${SY}px;width:${SW}px;height:${SH}px;border-radius:44px;background:#fff;border:7px solid ${INK};box-sizing:border-box;direction:rtl">
  <div class="w" style="position:absolute;left:0;top:34px;width:100%;text-align:center;font:500 40px/1.1 R;color:${MUTED}">סיור · שעות פנויות</div>
  ${SLOTS.map((s,i)=>{const on=i===0&&t>=TAP;const k=(i===0&&t>=TAP)?(1+.08*Math.sin(Math.PI*seg(t,TAP,.3))):1;
    return `<div class="w" style="position:absolute;right:${36+i*268}px;top:120px;width:248px;height:120px;border-radius:30px;background:${on?BLUE:SOFT};color:${on?'#fff':INK};text-align:center;transform:scale(${k.toFixed(3)})">
      <div style="font:700 36px/1 R;margin-top:18px">${s[0]}</div><div style="font:700 44px/1 R;margin-top:10px;direction:ltr">${s[1]}</div></div>`}).join('')}
  <div class="w" style="position:absolute;left:0;top:270px;width:100%;text-align:center;font:700 42px/1.1 R;color:${BLUE};opacity:${seg(t,B3+1.55,.2).toFixed(3)}">נקבע. ✓</div></div>`};
const sl=full(6,'');let slLast='';
at(sl,B3,WM,{anim:'none',fo:.12,up:(l,t)=>{const s=slotHTML(t);if(s!==slLast){sl.innerHTML=s;slLast=s}
  const k=outBack(seg(t,B3+.1,.35));sl.style.transform=`translate(0,${(1-k)*300}px)`;sl.style.opacity=String(Math.min(1,seg(t,B3+.1,.15)))}});
// the finger tap
const fing=full(7,`<svg style="position:absolute;left:0;top:0" width="1080" height="1920"><circle cx="0" cy="0" r="34" fill="${INK}" opacity=".85"/></svg>`);
at(fing,B3+.55,TAP+.45,{anim:'none',fo:0,up:(l,t)=>{const c=fing.querySelector('circle');const p=outCubic(seg(t,B3+.55,.4));
  const x=SX+SW-36-124,y=SY+120+60;c.setAttribute('cx',(x+ (1-p)*120).toFixed(1));c.setAttribute('cy',(y+(1-p)*220).toFixed(1));
  c.setAttribute('r',t>=TAP&&t<TAP+.15?'28':'34');fing.style.opacity=String(1-seg(t,TAP+.25,.2))}});
ev(TAP,'ding',.9);ev(B3+1.55,'pop2',.7);

/* ---------- prompt again + brand ending ---------- */
at($(`left:0;top:404px;width:1080px;height:262px;z-index:9`,promptHTML),WM,DUR,{anim:'up',dy:30,fo:0,sfx:'pop2',v:.6});
wordmark(WM,DUR);

/* ---------- footnote ---------- */
at($(`left:0;top:1440px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${MUTED}">הדמויות והמצבים בדיוניים. נתוני הדגמה.</div>`),COVER_END,WM,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B3,outro:WM};
window.AUDIO={dur:DUR,seed:1104,sections:[[0,P0,'CG',.19,0,1],[P0,B3,'POP',.2,1,0],[B3,DUR,'CG',.22,1,1]],ticks:[0.4,2.8]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
