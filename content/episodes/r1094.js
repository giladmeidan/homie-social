// Reel H94 (1094) — Pain point · style B · voiced. N18: "״נדבר בסיור.״" (seeker pain: every question before a viewing gets the same dodge). Slot 2026-12-24 13.
// Cover (white): "שאלתם. / ״נדבר בסיור.״" + a drawn phone chat: three blue questions (מתי נכנסים? / אורחים זה בסדר? / שקט בלילה?),
//   each answered by the same ink bubble "נדבר בסיור."
// Hook: "שוב / אותה תשובה." while more questions go out and the same reply pops back every time
// -> prompt "מה שואלים / לפני סיור? בתגובות." at 2.85 s; the last question "מתי הסיור?" gets "נדבר בסיור." too
// -> "בסיור:" at the door, you ask "אז… מתי נכנסים?", the answer "״במרץ.״"
// -> "בהומי? / רואים מראש." one small demo match card with ✗ תאריך כניסה -> prompt again + wordmark.
const DUR=11.1;
const COVER_END=0.4,P0=2.85,B2=6.05,ANS=7.1,B3=8.0,WM=10.3;
const SCENES=[['a',0,B2],['b',B2,B3],['c',B3,DUR]];
const full=(z,html)=>$(`left:0;top:0;width:1080px;height:1920px;z-index:${z}`,html);
const svg=inner=>`<svg style="position:absolute;left:0;top:0" width="1080" height="1920" viewBox="0 0 1080 1920">${inner}</svg>`;

/* ---------- small static wordmark (frame 0 to the brand ending) ---------- */
const smallWM=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return m};
at(smallWM(),0,WM,{anim:'none',fo:0});

/* ---------- the phone chat ---------- */
const PHX=220,PHY=720,PHW=640,PHH=670;           // phone frame
const CT=PHY+112,CH=PHH-136,ROW=88;              // chat area top / height, row pitch
// [who, text, appears at]  (q = you, blue, right; a = them, ink, left)
const MSG=[['q','מתי נכנסים?',-1],['a','נדבר בסיור.',-1],
  ['q','אורחים זה בסדר?',0.5],['a','נדבר בסיור.',0.9],
  ['q','שקט בלילה?',1.5],['a','נדבר בסיור.',1.9],
  ['q','יש תמונה של החדר?',3.3],['a','נדבר בסיור.',3.7],
  ['q','מתי הסיור?',4.5],['a','נדבר בסיור.',4.95]];
const bubbleRow=(m,y,s)=>{const q=m[0]==='q';
  return `<div class="w" style="position:absolute;${q?'right':'left'}:26px;top:${y}px;height:72px;padding:0 30px;border-radius:36px;${q?'border-bottom-right-radius:10px':'border-bottom-left-radius:10px'};
    background:${q?BLUE:INK};color:#fff;font:${q?500:700} 40px/72px R;direction:rtl;white-space:nowrap;transform:scale(${s.toFixed(3)});transform-origin:${q?'100%':'0%'} 100%">${m[1]}</div>`};
const phoneHTML=(rows)=>`<div style="position:absolute;left:${PHX}px;top:${PHY}px;width:${PHW}px;height:${PHH}px;border-radius:64px;background:#fff;border:8px solid ${INK};box-sizing:border-box;overflow:hidden">
  <div style="position:absolute;left:${PHW/2-70}px;top:18px;width:140px;height:16px;border-radius:8px;background:${INK}"></div>
  <div class="w" style="position:absolute;left:0;top:44px;width:100%;text-align:center;font:700 34px/1.1 R;color:${INK};direction:rtl">בעלי הדירה · חדר</div>
  <div style="position:absolute;left:0;top:98px;width:100%;height:4px;background:${PALE}"></div>
  <div style="position:absolute;left:0;top:${CT-PHY-4}px;width:100%;height:${CH}px;overflow:hidden">${rows}</div></div>`;
// rows visible at time t (cover: the first six, settled)
const chatRows=t=>{let shift=0;MSG.forEach((m,i)=>{if(i>=6)shift+=outCubic(seg(t,m[2],.25))});let h='';
  MSG.forEach((m,i)=>{if(m[2]>t)return;const y=10+(i-shift)*ROW;if(y<-ROW||y>CH)return;
    h+=bubbleRow(m,y,m[2]<0?1:Math.max(.05,outBack(seg(t,m[2],.22))))});return h};

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(392,'שאלתם.',INK,124)}${hl(528,'״נדבר בסיור.״',BLUE,116)}
  ${phoneHTML(chatRows(2.5))}`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'שאלתם. ״נדבר בסיור.״'};

bg('#fff',0,DUR);

/* ---------- live chat: questions go out, the same answer comes back ---------- */
const ph=full(3,'');let phLast='';
at(ph,COVER_END,B2+.35,{anim:'none',fo:0,up:(l,t)=>{const s=phoneHTML(chatRows(t));if(s!==phLast){ph.innerHTML=s;phLast=s}
  let sh=0;MSG.forEach(m=>{if(m[0]==='a'&&t>m[2]&&t<m[2]+.22)sh=Math.sin(t*110)*7});
  const out=inOut(seg(t,B2,.35));ph.style.transform=`translate(${sh}px,${out*220}px)`;ph.style.opacity=String(1-out)}});
MSG.forEach(m=>{if(m[2]<0)return;ev(m[2],m[0]==='q'?'swish':'msg',m[0]==='q'?.3:.5)});
ev(4.95,'dun',.5);
// a small "×5" chip: the same answer, counted
const cnt=full(9,'');let cntLast='';
at(cnt,3.75,B2,{dy:20,s0:.7,fo:.1,sfx:'pop',up:(l,t)=>{const n=t<4.95?4:5;const s=`<div class="w" style="position:absolute;left:${PHX-120}px;top:${PHY+PHH-38}px;height:80px;padding:0 30px;border-radius:40px;background:${INK};color:#fff;font:700 44px/80px R;direction:rtl;white-space:nowrap;border:5px solid #fff">״נדבר בסיור.״ ×${n}</div>`;if(s!==cntLast){cnt.innerHTML=s;cntLast=s}}});

/* ---------- hook, then the prompt takes its place (by 3 s) ---------- */
caption(392,['שוב','אותה תשובה.'],COVER_END,P0,{say:'שוב אותה תשובה.',fs:128,cols:[INK,BLUE],fo:.1,sfx:''});
const promptHTML=`<div style="position:absolute;left:70px;top:0;width:940px;height:262px;border-radius:60px;background:${INK};display:flex;align-items:center;justify-content:center">
  <div class="w" style="font:600 90px/1.14 F;color:#fff;text-align:center;direction:rtl;white-space:nowrap">מה שואלים<br>לפני סיור? <span style="color:${NAMEC}">בתגובות.</span></div></div>`;
at($(`left:0;top:404px;width:1080px;height:262px;z-index:9`,promptHTML),P0,B2,{say:'מה שואלים לפני סיור?',dy:40,s0:.85,fo:.12,sfx:'pop2'});
window.PROMPT={t:2.85,text:'מה שואלים לפני סיור? בתגובות.'};

/* ---------- at the door: the answer arrives at last ---------- */
const PX=60,PY=730,PW=960,PH=660,FL=1300;
const DL=150,DW=240,DH=420,DT=FL-DH;
const panel=svg(`<rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" rx="40" fill="${SOFT}" stroke="${INK}" stroke-width="6"/>
  <path d="M${PX+3} ${FL} H${PX+PW-3}" stroke="${INK}" stroke-width="6"/>
  <path d="M${PX+3} ${FL+44} H${PX+PW-3}" stroke="${PALE}" stroke-width="5"/>
  <rect x="${DL-10}" y="${DT-10}" width="${DW+20}" height="${DH+10}" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <rect x="${DL}" y="${DT}" width="${DW}" height="${DH}" fill="${INK}"/>
  <rect x="${DL}" y="${DT}" width="${DW*.24}" height="${DH}" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <rect x="${DL+20}" y="${FL-6}" width="${DW-40}" height="14" rx="6" fill="${PALE}"/>`);
const ownerHTML=o=>`<div style="position:absolute;left:${DL+58}px;top:${DT+46}px">${charSVG(Object.assign({w:170,hair:'curly',shirt:'#fff',look:1},o))}</div>`;
const YW=220,YX=620,YY=FL-YW*1.12;
const youHTML=o=>`<div style="position:absolute;left:0;top:0">${charSVG(Object.assign({w:YW,hair:'side',shirt:BLUE,look:-1},o))}</div>`;
const bagHTML=`<svg style="position:absolute;left:${YX+YW-20}px;top:${FL-150}px" width="120" height="150" viewBox="0 0 120 150"><path d="M38 34 Q38 8 60 8 Q82 8 82 34" fill="none" stroke="${INK}" stroke-width="7"/><rect x="10" y="30" width="100" height="114" rx="22" fill="#fff" stroke="${INK}" stroke-width="7"/><rect x="30" y="74" width="60" height="34" rx="10" fill="${BLUE}"/></svg>`;
const door=full(2,panel+bagHTML);
at(door,B2,B3+.4,{anim:'none',fo:0,up:(l,t)=>{const k=outCubic(seg(t,B2,.3))*(1-inOut(seg(t,B3,.35)));door.style.opacity=String(k);door.style.transform=`translate(0,${(1-outCubic(seg(t,B2,.3)))*60}px)`}});
const own=full(3,'');let ownLast='';
at(own,B2+.1,B3+.4,{anim:'none',fo:0,up:(l,t)=>{const talking=t>ANS-.05&&t<ANS+.5;
  const s=ownerHTML({eyes:'open',brow:'flat',mouth:talking?'talk':'smile',talk:Math.abs(Math.sin(t*22))});if(s!==ownLast){own.innerHTML=s;ownLast=s}
  own.style.opacity=String(seg(t,B2+.1,.2)*(1-inOut(seg(t,B3,.35))))}});
const you=full(4,'');let youLast='';
at(you,B2+.1,B3+.4,{anim:'none',fo:0,up:(l,t)=>{const o=t<ANS+.1?{eyes:'open',brow:'up',mouth:t>B2+.35&&t<B2+1.0?'talk':'smile',talk:Math.abs(Math.sin(t*20))}
    :{eyes:'wide',brow:'sad',mouth:'o',sweat:true};
  const s=youHTML(o);if(s!==youLast){you.innerHTML=s;youLast=s}
  const slump=inOut(seg(t,ANS+.1,.3));const walk=1-outCubic(seg(t,B2+.1,.45));
  you.style.transform=`translate(${YX+walk*160}px,${YY+slump*26}px) rotate(${-slump*3}deg)`;you.style.opacity=String(seg(t,B2+.1,.2)*(1-inOut(seg(t,B3,.35))))}});
caption(400,[`<span style="color:${BLUE}">בסיור:</span>`],B2,B3,{say:'בסיור.',fs:132,cols:[INK],fo:.1,sfx:'whoosh2'});
at(full(8,`<div class="w" style="position:absolute;right:${1080-(PX+PW)+40}px;top:${PY+50}px;height:96px;padding:0 40px;border-radius:48px 48px 12px 48px;background:${BLUE};color:#fff;font:500 50px/96px R;direction:rtl;white-space:nowrap">אז… מתי נכנסים?</div>`),
  B2+.35,B3,{dy:20,s0:.7,fo:.1,sfx:'msg',v:.6});
at(full(8,`<div class="w" style="position:absolute;left:${PX+60}px;top:${PY+176}px;height:150px;padding:0 56px;border-radius:60px 60px 60px 14px;background:${INK};color:#fff;font:700 96px/150px R;direction:rtl;white-space:nowrap;border:6px solid #fff">״במרץ.״</div>`),
  ANS,B3,{say:'בְּמֶרְץ.',dy:30,s0:.5,fo:.1,sfx:'thud',v:.9});
ev(ANS+.08,'dun',.45);ev(ANS,'thud',1);

/* ---------- payoff: the reason was there before the trip ---------- */
caption(386,['בהומי?','רואים מראש.'],B3,WM,{say:'בהומי רואים מראש.',fs:124,cols:[INK,BLUE],fo:.1,sfx:'whoosh2'});
const CX=220,CY=760,CW=640,CHH=600;
const ROWS=[['✓ אורחים',false,B3+.4],['✓ שעות שינה',false,B3+.65],['✗ תאריך כניסה',true,B3+.9]];
const cardHTML=t=>`<div style="position:absolute;left:${CX}px;top:${CY}px;width:${CW}px;height:${CHH}px;border-radius:44px;background:#fff;border:7px solid ${INK};box-sizing:border-box;direction:rtl">
  <div class="w" style="position:absolute;left:0;top:30px;width:100%;text-align:center;font:500 36px/1.15 R;color:${MUTED}">חדר · גבעתיים</div>
  <div class="w" style="position:absolute;left:0;top:84px;width:100%;text-align:center;font:700 120px/1 R;color:${INK}">58%</div>
  <div class="w" style="position:absolute;left:0;top:212px;width:100%;text-align:center;font:500 34px/1.1 R;color:${MUTED}">התאמה</div>
  ${ROWS.map((r,i)=>{const k=outBack(seg(t,r[2],.25));if(t<r[2])return '';return `<div class="w" style="position:absolute;left:44px;top:${276+i*98}px;width:${CW-102}px;height:82px;border-radius:24px;background:${r[1]?BLUE:SOFT};font:700 42px/82px R;color:${r[1]?'#fff':MUTED};text-align:center;transform:scale(${k.toFixed(3)})">${r[0]}</div>`}).join('')}</div>`;
const card=full(6,'');let cardLast='';
at(card,B3,WM,{anim:'none',fo:.12,up:(l,t)=>{const s=cardHTML(t);if(s!==cardLast){card.innerHTML=s;cardLast=s}
  const k=outBack(seg(t,B3+.05,.35));card.style.transform=`translate(0,${(1-k)*300}px)`;card.style.opacity=String(Math.min(1,seg(t,B3+.05,.15)))}});
ROWS.forEach((r,i)=>ev(r[2],'ding',.8+i*.15));
at($(`left:0;top:668px;width:1080px;text-align:center;z-index:9`,`<div class="w" style="font:700 52px/1.1 R;color:${INK}">בלי ״נדבר בסיור״.</div>`),B3+1.2,WM,{anim:'up',dy:20,fo:.1,sfx:'pop'});

/* ---------- prompt again + brand ending ---------- */
at($(`left:0;top:404px;width:1080px;height:262px;z-index:9`,promptHTML),WM,DUR,{anim:'up',dy:30,fo:0,sfx:'pop2',v:.6});
wordmark(WM,DUR);

/* ---------- footnote ---------- */
at($(`left:0;top:1440px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${MUTED}">הדמויות והמצבים בדיוניים. נתוני הדגמה.</div>`),COVER_END,WM,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B3,outro:WM};
window.AUDIO={dur:DUR,seed:1094,sections:[[0,B2,'POP',.19,0,1],[B2,B3,'MIN',.21,1,0],[B3,DUR,'CG',.22,1,1]],ticks:[0.4,2.85]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
