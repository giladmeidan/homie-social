// Reel H66 (1066) — Pain point · style C · voiced. N10: "עכשיו כולם בסלון" (owner side of H52: everyone was told the same hour). Slot 2026-12-10 13.
// Cover (white): "סיור לחדר. / כולם בסלון." + a line-drawn living room in its final state: three strangers on your sofa and one
//   standing, three question bubbles at once (המזגן עובד? / יש חניה? / מתי פנוי?), a pile of shoes on the doormat, the door
//   ajar, a clock at 18:00 and you (blue) by the door, sweating.
// Hook: "כולם שואלים. / בבת אחת." while shoes keep landing on the pile and question bubbles keep popping
// -> prompt "איזו שאלה הכי חוזרת? / בתגובות." at 2.9 s; you answer one ("כן, עובד.") and two new ones pop
// -> "בהומי, כל סיור / בשעה משלו." the crowd leaves, one pair of shoes, one visitor, one question, a small demo chip
//    "סיור · 18:30 · שעה פנויה" that moves to 19:00 when the next one comes -> prompt again + wordmark.
const DUR=11.2;
const COVER_END=0.4,P0=2.9,B3=6.4,WM=10.4;
const SCENES=[['a',0,B3],['b',B3,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';

/* ---------- small static wordmark (frame 0 to the brand ending) ---------- */
const smallWM=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return m};
at(smallWM(),0,WM,{anim:'none',fo:0});

/* ---------- the living room (line drawing) ---------- */
const PX=60,PY=760,PW=960,PH=640,FLOOR=1330;
const DX=850,DY=1030,DW=140,DH=FLOOR-1030;                 // door (ajar)
const roomBack=`<svg style="position:absolute;left:0;top:0" width="1080" height="1920" viewBox="0 0 1080 1920">
  <rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" rx="36" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <path d="M${PX+3} ${FLOOR} H${PX+PW-3} V${PY+PH-36} Q${PX+PW-3} ${PY+PH-3} ${PX+PW-36} ${PY+PH-3} H${PX+36} Q${PX+3} ${PY+PH-3} ${PX+3} ${PY+PH-36} Z" fill="${SOFT}"/>
  <path d="M${PX} ${FLOOR} H${PX+PW}" stroke="${INK}" stroke-width="5"/>
  <rect x="${DX-12}" y="${DY-12}" width="${DW+24}" height="${DH+12}" fill="${INK}" stroke="${INK}" stroke-width="6"/>
  <rect x="${DX}" y="${DY}" width="${DW}" height="${DH}" fill="${DARK2}"/>
  <path d="M${DX+DW} ${DY} L${DX+DW-70} ${DY+26} L${DX+DW-70} ${FLOOR-20} L${DX+DW} ${FLOOR}" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <circle cx="${DX+DW-56}" cy="${DY+DH/2+14}" r="7" fill="${INK}"/>
  <rect x="${DX-40}" y="${FLOOR-10}" width="200" height="16" rx="8" fill="${PALE}" stroke="${INK}" stroke-width="4"/>
  <rect x="172" y="1100" width="446" height="104" rx="30" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <path d="M320 1110 V1196 M470 1110 V1196" stroke="${PALE}" stroke-width="5"/></svg>`;
const sofaFront=`<svg style="position:absolute;left:0;top:0" width="1080" height="1920" viewBox="0 0 1080 1920">
  <rect x="160" y="1196" width="470" height="78" rx="22" fill="${SOFT}" stroke="${INK}" stroke-width="6"/>
  <rect x="130" y="1140" width="56" height="150" rx="26" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <rect x="604" y="1140" width="56" height="150" rx="26" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <path d="M170 1290 V${FLOOR} M620 1290 V${FLOOR}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/></svg>`;
// wall clock at six + a time chip above the door
const clockSVG=`<svg style="position:absolute;left:0;top:0" width="1080" height="1920" viewBox="0 0 1080 1920">
  <circle cx="920" cy="860" r="44" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <path d="M920 860 V828 M920 860 V896" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle cx="920" cy="860" r="6" fill="${INK}"/></svg>`;
const chipHTML=(txt,blue)=>`<div class="w" style="position:absolute;left:820px;top:924px;width:200px;height:64px;margin-left:-20px;border-radius:32px;border:5px solid ${blue?BLUE:INK};background:${blue?BLUE:'#fff'};box-sizing:border-box;font:700 38px/54px R;color:${blue?'#fff':INK};text-align:center;direction:ltr">${txt}</div>`;

/* ---------- people (busts) ---------- */
const V=[ // visitors: [left, top, w, hair, shirt]
  [196,1012,132,'short','#fff'],[340,1004,132,'long',INK],[484,1012,132,'curly','#fff'],[76,968,136,'side','#fff']];
const vFace=(i,t)=>{const k=Math.floor(t*2.3+i*1.3)%3;return {eyes:'open',brow:i%2?'up':'flat',mouth:k===0?'talk':(i===1?'o':'flat'),talk:Math.abs(Math.sin(t*18+i)),look:i<3?1:1}};
const chr=(l,tp,w,o)=>`<div style="position:absolute;left:${l}px;top:${tp}px">${charSVG(Object.assign({w},o))}</div>`;
const YX=650,YT=1080,YW=164;

/* ---------- shoes on the doormat ---------- */
const shoe=(x,c,f)=>`<path d="M${x+2} 30 V17 Q${x+2} 8 ${x+11} 10 L${x+19} 15 Q${x+32} 14 ${x+34} 23 V30 Z" fill="${f}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/><path d="M${x+2} 26 H${x+34}" stroke="${c}" stroke-width="3"/>`;
const pairSVG=()=>`<svg width="76" height="38" viewBox="0 0 66 33">${shoe(24,INK,'#fff')}${shoe(2,INK,'#fff')}</svg>`;
const PILE=[[822,1288,-6],[900,1290,5],[858,1256,-12],[930,1258,10],[880,1226,-4],[838,1222,14],[912,1196,-9]];
const pileHTML=n=>PILE.slice(0,n).map(([x,y,r])=>`<div style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${r}deg)">${pairSVG()}</div>`).join('');

/* ---------- question bubbles ---------- */
const qb=(l,tp,txt,tone)=>{const bgc=tone==='blue'?BLUE:(tone==='ink'?INK:'#fff'),fg=tone==='white'?INK:'#fff';
  return `<div class="w" style="position:absolute;left:${l}px;top:${tp}px;padding:12px 28px 16px;background:${bgc};color:${fg};border:${tone==='white'?`5px solid ${INK}`:'0'};border-radius:34px 34px 34px 8px;font:700 44px/1.15 R;direction:rtl;white-space:nowrap">${txt}</div>`};
const SLOT=[[78,800],[300,884],[530,800]];

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  <div style="position:absolute;left:0;top:280px;width:1080px;display:flex;justify-content:center">${WORDMARK.replace('<svg ','<svg style="width:200px;height:auto" ')}</div>
  ${hl(400,'סיור לחדר.',INK,118)}${hl(532,'כולם בסלון.',BLUE,118)}${sub(676,'כשמשכירים חדר.')}
  ${roomBack}${V.map(([l,tp,w,h,s],i)=>chr(l,tp,w,Object.assign({hair:h,shirt:s},vFace(i,0.9),{mouth:i===1?'o':'talk',talk:.7}))).join('')}
  ${sofaFront}${clockSVG}${chipHTML('18:00')}${pileHTML(7)}
  ${chr(YX,YT,YW,{hair:'bun',shirt:BLUE,eyes:'wide',brow:'up',mouth:'wavy',sweat:true,look:-1})}
  ${qb(SLOT[0][0],SLOT[0][1],'המזגן עובד?','white')}${qb(SLOT[1][0],SLOT[1][1],'יש חניה?','ink')}${qb(SLOT[2][0],SLOT[2][1],'מתי פנוי?','white')}`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'סיור לחדר. כולם בסלון.'};

bg('#fff',0,DUR);

/* ---------- live room ---------- */
at($(`left:0;top:0;width:1080px;height:1920px;z-index:2`,roomBack),COVER_END,DUR,{anim:'none',fo:0});
at($(`left:0;top:0;width:1080px;height:1920px;z-index:5`,sofaFront),COVER_END,DUR,{anim:'none',fo:0});
at($(`left:0;top:0;width:1080px;height:1920px;z-index:3`,clockSVG),COVER_END,DUR,{anim:'none',fo:0});

// visitors: 0,1,3 are there after the cover, 2 walks in at 1.3, a 5th arrives at 4.7 (scene a);
// in scene b everybody but visitor 1 leaves through the door, then the next one comes at 9.0
const LEAVE=[B3+.15,null,B3+.35,B3+.05];
const vEls=V.map(([l,tp,w,h,s],i)=>{const el=$(`left:${l}px;top:${tp}px;z-index:${i===3?3:4}`);let last='';
  const a=i===2?1.3:COVER_END;if(i===2)ev(a,'whoosh',.4);
  at(el,a,DUR,{anim:'none',fo:0,up:(lc,t)=>{
    const e=i===2?outBack(seg(t,a,.4)):1;let dx=0,dy=(1-e)*60,op=clamp(e*2);
    if(LEAVE[i]!==null){const g=inOut(seg(t,LEAVE[i],.5));dx=(DX+20-l)*g;dy+=-20*Math.sin(g*Math.PI);op*=1-seg(t,LEAVE[i]+.15,.3)}
    if(i===1&&t>=9.0){const g=inOut(seg(t,8.95,.5));dx=(DX+20-l)*g;op*=1-seg(t,9.05,.25)}
    el.style.transform=`translate(${dx}px,${dy}px)`;el.style.opacity=String(op);
    const calm=t>=B3;const f=calm?{eyes:'open',brow:'flat',mouth:(t>7.2&&t<8.0&&i===1)?'talk':'smile',talk:Math.abs(Math.sin(t*20)),look:1}:vFace(i,t);
    const svg=charSVG(Object.assign({w,hair:h,shirt:s},f));if(svg!==last){el.innerHTML=svg;last=svg}}});
  return el});
// the next visitor (scene b, 9.3): sits where visitor 1 sat
const nxt=$(`left:340px;top:1004px;z-index:4`,charSVG({w:132,hair:'short',shirt:INK,eyes:'open',brow:'flat',mouth:'smile',look:1}));
at(nxt,9.35,DUR,{dy:50,s0:.9,fo:.15,sfx:'pop'});
// a 5th one squeezes in at the door (scene a)
const fifth=$(`left:${DX-20}px;top:1060px;z-index:3`,charSVG({w:128,hair:'curly',shirt:INK,eyes:'open',brow:'up',mouth:'talk',talk:.6,look:-1}));
at(fifth,4.7,B3+.4,{anim:'none',fo:0,up:(l,t)=>{const e=outCubic(seg(t,4.7,.45));const g=outCubic(seg(t,B3,.4));
  fifth.style.transform=`translate(${(1-e)*80+g*60}px,0)`;fifth.style.opacity=String(clamp(e*2)*(1-g))}});
ev(4.7,'swish',.45);

// you (owner): sweating in scene a, calm in scene b
const you=$(`left:${YX}px;top:${YT}px;z-index:6`);let youLast='';
at(you,COVER_END,DUR,{anim:'none',fo:0,up:(l,t)=>{
  const calm=t>=B3+.4;const talk=(t>3.5&&t<4.2)||(t>7.95&&t<8.7);
  const f=calm?{eyes:'open',brow:'flat',mouth:talk?'talk':'smile',sweat:false}:{eyes:t%1.6<.12?'shut':'wide',brow:'up',mouth:talk?'talk':'wavy',sweat:true};
  const s=charSVG(Object.assign({w:YW,hair:'bun',shirt:BLUE,look:-1,talk:Math.abs(Math.sin(t*22))},f));
  if(s!==youLast){you.innerHTML=s;youLast=s}
  you.style.transform=calm?'none':`translate(${Math.sin(t*9)*3}px,0)`}});

// the shoe pile: 4 pairs after the cover, more land; in scene b it clears to one pair, then two
const SH=[COVER_END,COVER_END,COVER_END,COVER_END,0.75,1.55,4.75];
PILE.forEach(([x,y,r],i)=>{const p=$(`left:${x}px;top:${y}px;width:76px;height:38px;z-index:7`,pairSVG());
  if(SH[i]>COVER_END)ev(SH[i],'thud',.45);
  const gone=i===0?99:B3+.2+i*.08;
  at(p,SH[i],DUR,{anim:'none',fo:0,up:(l,t)=>{const e=SH[i]===COVER_END?1:outBack(seg(t,SH[i],.35));
    const g=inOut(seg(t,gone,.4));
    p.style.transform=`translate(${g*40}px,${(1-e)*-120}px) rotate(${r}deg)`;p.style.opacity=String(clamp(e*3)*(1-g))}});});
const p2=$(`left:900px;top:1290px;width:76px;height:38px;z-index:7`,pairSVG());
at(p2,9.3,DUR,{anim:'none',fo:0,up:(l,t)=>{const e=outBack(seg(t,9.3,.35));p2.style.transform=`translate(0,${(1-e)*-120}px) rotate(5deg)`;p2.style.opacity=String(clamp(e*3))}});
ev(9.3,'thud',.45);

// questions, all at once (scene a): [start, end, slot, text, tone]
const QS=[[0.5,2.3,0,'המזגן עובד?','white'],[0.8,2.6,1,'יש חניה?','ink'],[1.1,3.35,2,'מתי פנוי?','white'],
  [2.4,3.4,0,'ומים חמים?','ink'],[2.7,3.4,1,'שכנים בסדר?','white'],
  [4.05,B3,2,'וחניה?','ink'],[4.2,B3,0,'אפשר חיות?','white'],[4.5,B3,1,'כמה ארנונה?','ink']];
QS.forEach(([a,b,s,txt,tone])=>at($(`left:0;top:0;width:1080px;height:1100px;z-index:8`,qb(SLOT[s][0],SLOT[s][1],txt,tone)),a,b,{dy:24,s0:.6,fo:.12,sfx:'msg',v:.5}));
// your one answer (3.5) -> two more pop (4.05, 4.2)
at($(`left:0;top:0;width:1080px;height:1100px;z-index:9`,qb(560,928,'כן, עובד.','blue')),3.45,4.25,{dy:20,s0:.6,fo:.1,sfx:'pop'});
ev(4.05,'boing',.4);

/* ---------- hook ---------- */
caption(400,['כולם שואלים.','בבת אחת.'],COVER_END,B3,{say:'כולם, בבת אחת.',fs:118,cols:[INK,BLUE],fo:.15,sfx:'thud'});
at($(`left:0;top:676px;width:1080px;text-align:center`,`<div class="w" style="font:500 52px/1.2 R;color:${MUTED}">כשמשכירים חדר.</div>`),COVER_END,B3,{anim:'none',fo:.15});
// time chip (scene a): 18:00 stays, everyone came at six
at($(`left:0;top:0;width:1080px;height:1000px;z-index:3`,chipHTML('18:00')),COVER_END,B3+.2,{anim:'none',fo:.2});

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:90px;top:0;width:900px;height:200px;border-radius:56px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:28px;direction:rtl">
  <div style="width:80px;height:80px;flex:none;border-radius:40px;background:${BLUE};display:flex;align-items:center;justify-content:center;font:700 54px/1 R;color:#fff">?</div>
  <div class="w" style="font:600 82px/1.04 F;color:${INK};text-align:center">איזו שאלה הכי חוזרת?<br><span style="color:${BLUE}">בתגובות.</span></div></div>`;
at($(`left:0;top:1440px;width:1080px;height:200px;z-index:9`,promptHTML),P0,B3,{say:'איזו שאלה הכי חוזרת?',dy:40,s0:.85,fo:.2,sfx:'pop2'});
window.PROMPT={t:2.9,text:'איזו שאלה הכי חוזרת? בתגובות.'};

/* ---------- beat 2: how it goes on homie (one small demo element: a free viewing slot) ---------- */
caption(400,['בהומי, כל סיור','בשעה משלו.'],B3,WM,{say:'בהומי, כל סיור בשעה משלו.',fs:118,cols:[INK,BLUE],fo:.1,sfx:'whoosh2'});
at($(`left:0;top:676px;width:1080px;text-align:center`,`<div class="w" style="font:500 52px/1.2 R;color:${MUTED}">שאלה אחת, בכל פעם.</div>`),B3+1.0,WM,{anim:'up',dy:24,fo:.12});
const slotChip=$(`left:0;top:0;width:1080px;height:1000px;z-index:3`,`<div class="w" style="position:absolute;left:640px;top:912px;width:370px;height:88px;border-radius:44px;background:${BLUE};box-sizing:border-box;font:700 40px/88px R;color:#fff;text-align:center;direction:rtl">סיור · <span class="sl" style="direction:ltr;unicode-bidi:isolate">18:30</span> · פנוי</div>`);
at(slotChip,B3+.5,DUR,{dy:30,s0:.8,fo:.15,sfx:'pin',up:(l,t)=>{slotChip.querySelector('.sl').textContent=t>=9.15?'19:00':'18:30';
  const k=t>=9.15&&t<9.45?1.08:1;slotChip.firstElementChild.style.transform=`scale(${k})`}});
ev(9.15,'pin',.6);
// one question, one answer
at($(`left:0;top:0;width:1080px;height:1100px;z-index:8`,qb(300,830,'המזגן עובד?','white')),7.2,8.9,{dy:24,s0:.6,fo:.12,sfx:'msg',v:.5});
at($(`left:0;top:0;width:1080px;height:1100px;z-index:9`,qb(420,1006,'כן. בואו תראו.','blue')),7.95,8.9,{dy:20,s0:.6,fo:.1,sfx:'pop',v:.6});

/* ---------- prompt again + brand ending ---------- */
at($(`left:0;top:1440px;width:1080px;height:200px;z-index:9`,promptHTML),WM,DUR,{anim:'up',dy:30,fo:0,sfx:'pop2',v:.6});
wordmark(WM,DUR);

/* ---------- footnote ---------- */
at($(`left:0;top:1680px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדמויות והמצבים בדיוניים. נתוני הדגמה.</div>`),COVER_END,DUR,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B3,outro:WM};
window.AUDIO={dur:DUR,seed:1066,sections:[[0,B3,'DET',.27,0,1],[B3,DUR,'FC',.29,1,1]],ticks:[0.45,2.9]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
