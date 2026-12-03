// Reel H52 (1052) — Pain point · style C · voiced. N7: "הסיור של 18:00, ב-18:00" (everyone was told the same hour). Slot 2026-12-03 13.
// Cover (white): "סיור ב-18:00. / כולם ב-18:00." + a line-drawn stairwell in its final state: eight pairs of shoes queue up the
//   stairs to door 3, the last pair (yours) in blue with an "אתם" tag, a clock chip 18:06 and a queue counter "בתור: 8".
// Hook: "״בואו בשש.״ / לכולם." while pairs of shoes hop onto the stairs one by one and the clock runs past six
// -> prompt "כמה הגיעו איתכם? / בתגובות." at 3.0 s; the door opens a crack, "עוד רגע…", and shuts
// -> "בהומי בוחרים / שעה פנויה." the queue empties into slot chips (18:00 / 18:30 / 19:00 / 19:30) and your pair walks
//    up to the door alone -> prompt again + wordmark.
const DUR=11.6;
const COVER_END=0.4,P0=3.0,B3=7.0,WM=10.7;
const SCENES=[['a',0,B3],['b',B3,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';

/* ---------- small static wordmark (frame 0 to the brand ending) ---------- */
const smallWM=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return m};
at(smallWM(),0,WM,{anim:'none',fo:0});

/* ---------- the stairwell (line drawing) ---------- */
const SX=110,SY=1380,RUN=84,RISE=62,NST=6,LY=SY-NST*RISE;   // landing y = 1002
const DX=800,DW=150,DH=290,DY=LY-DH;                        // door 3
let stairPath=`M${SX-20} ${SY}`;for(let i=0;i<NST;i++){const x=SX+i*RUN,y=SY-i*RISE;stairPath+=` L${x} ${y} L${x} ${y-RISE} L${x+RUN} ${y-RISE}`}
stairPath+=` L990 ${LY}`;
const railPath=`M${SX+10} ${SY-150} L${SX+NST*RUN} ${LY-150} L${DX-30} ${LY-150}`;
const stairSVG=`<svg style="position:absolute;left:0;top:0" width="1080" height="1920" viewBox="0 0 1080 1920">
  <path d="${railPath}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>
  ${Array.from({length:NST},(_,i)=>`<path d="M${SX+i*RUN+36} ${SY-i*RISE-RISE-150+18} V${SY-i*RISE-RISE}" stroke="${INK}" stroke-width="4"/>`).join('')}
  <path d="${stairPath}" stroke="${INK}" stroke-width="7" fill="none" stroke-linejoin="round"/>
  <path d="M${SX-20} ${SY} L${SX+NST*RUN} ${LY} L${SX+NST*RUN} ${SY+40} L${SX-20} ${SY+40} Z" fill="${SOFT}" opacity=".7"/>
  <rect x="${DX-14}" y="${DY-14}" width="${DW+28}" height="${DH+14}" rx="10" fill="none" stroke="${INK}" stroke-width="7"/>
  <rect x="${DX+34}" y="${LY-6}" width="${DW-68}" height="12" rx="6" fill="${INK}" opacity=".25"/></svg>`;
const doorSVG=`<svg width="${DW}" height="${DH}" viewBox="0 0 ${DW} ${DH}"><rect x="3" y="3" width="${DW-6}" height="${DH-3}" rx="6" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <circle cx="32" cy="${DH/2+10}" r="9" fill="${INK}"/><circle cx="${DW/2}" cy="70" r="30" fill="${SOFT}" stroke="${INK}" stroke-width="4"/>
  <text x="${DW/2}" y="84" text-anchor="middle" font-family="R" font-weight="700" font-size="40" fill="${INK}">3</text></svg>`;

/* ---------- shoes: a pair, side view, facing the door ---------- */
const shoe=(x,c,f)=>`<path d="M${x+2} 30 V17 Q${x+2} 8 ${x+11} 10 L${x+19} 15 Q${x+32} 14 ${x+34} 23 V30 Z" fill="${f}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/><path d="M${x+2} 26 H${x+34}" stroke="${c}" stroke-width="3"/>`;
const pairSVG=(you)=>{const c=you?BLUE:INK,f=you?BLUE:'#fff';return `<svg width="84" height="42" viewBox="0 0 66 33">${shoe(24,c,f)}${shoe(2,c,f)}</svg>`};
// queue order from the door: two on the landing, then down the stairs; the last one (bottom step) is you
const SPOTS=[[700,LY-42],[608,LY-42]].concat(Array.from({length:NST},(_,k)=>{const i=NST-1-k;return [SX+i*RUN,SY-(i+1)*RISE-42]}));
const ARR=[0,0,0,0,0.8,1.6,2.4,3.3];        // when each pair hops in (0 = already there after the cover)
const YOU=SPOTS.length-1;
const youTag=(x,y)=>`<div class="w" style="position:absolute;left:${x-6}px;top:${y+56}px;padding:6px 20px;border-radius:26px;background:${BLUE};font:700 36px/1.1 R;color:#fff;direction:rtl">אתם</div>`;

/* chips: clock + queue counter */
const chip=(top,html,w=330)=>`<div class="w" style="position:absolute;left:120px;top:${top}px;width:${w}px;height:84px;border-radius:42px;border:5px solid ${INK};background:#fff;box-sizing:border-box;font:700 46px/74px R;color:${INK};text-align:center;direction:rtl">${html}</div>`;
const clockHTML=t=>`<span style="display:inline-block;width:40px;height:40px;border-radius:20px;border:5px solid ${INK};box-sizing:border-box;vertical-align:-6px;margin-left:14px;position:relative"></span><span class="ck" style="direction:ltr;unicode-bidi:isolate">${t}</span>`;

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  <div style="position:absolute;left:0;top:280px;width:1080px;display:flex;justify-content:center">${WORDMARK.replace('<svg ','<svg style="width:200px;height:auto" ')}</div>
  ${hl(425,'סיור ב-18:00.',INK,118)}${hl(560,'כולם ב-18:00.',BLUE,118)}
  ${stairSVG}<div style="position:absolute;left:${DX}px;top:${DY}px">${doorSVG}</div>
  ${SPOTS.map(([x,y],i)=>`<div style="position:absolute;left:${x}px;top:${y}px">${pairSVG(i===YOU)}</div>`).join('')}
  ${youTag(SPOTS[YOU][0],SPOTS[YOU][1])}
  ${chip(740,clockHTML('18:06'))}${chip(845,'בתור: 8')}`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'סיור ב-18:00. כולם ב-18:00.'};

bg('#fff',0,DUR);

/* ---------- live scene ---------- */
at($(`left:0;top:0;width:1080px;height:1920px;z-index:2`,stairSVG),COVER_END,DUR,{anim:'none',fo:0});
// door: opens a crack at 4.6 ("עוד רגע…") and shuts; opens for you at the end
const door=$(`left:${DX}px;top:${DY}px;width:${DW}px;height:${DH}px;z-index:3;transform-origin:${DW}px 50%`,doorSVG);
const gap=$(`left:${DX+6}px;top:${DY+4}px;width:${DW-12}px;height:${DH-4}px;z-index:2;background:${INK};border-radius:4px`,'');
at(gap,COVER_END,DUR,{anim:'none',fo:0});
const D1=4.5,D2=6.0,D3=9.2;
at(door,COVER_END,DUR,{anim:'none',fo:0,up:(l,t)=>{
  const o=Math.max(outCubic(seg(t,D1,.35))*(1-outCubic(seg(t,D2-.3,.3))),outCubic(seg(t,D3,.5))*.9);
  door.style.transform=`perspective(900px) rotateY(${-o*48}deg)`}});
ev(D1,'swish',.5);ev(D2,'thud',.5);ev(D3,'swish',.5);
const bub=$(`left:478px;top:745px;z-index:8`,`<div class="w" style="padding:16px 34px 20px;background:${INK};border-radius:38px 38px 38px 10px;color:#fff;font:700 46px/1.1 R;direction:rtl;white-space:nowrap">עוד רגע…</div>`);
at(bub,D1+.2,D2-.2,{anim:'up',dy:20,fo:.15,sfx:'msg',v:.6});

// the pairs of shoes
const pairs=SPOTS.map(([x,y],i)=>{const p=$(`left:${x}px;top:${y}px;width:84px;height:42px;z-index:5`,pairSVG(i===YOU));
  const a=ARR[i]===0?COVER_END:ARR[i];if(ARR[i])ev(a,'pop',.55);
  at(p,a,DUR,{anim:'none',fo:0,up:(l,t)=>{
    const e=ARR[i]===0?1:outBack(seg(t,a,.35));
    let dx=0,dy=(1-e)*70,op=clamp(e*2);
    if(i===YOU){const w=inOut(seg(t,B3+1.0,1.4));dx=(SPOTS[0][0]-x)*w;dy+=(SPOTS[0][1]-y)*w;dy-=Math.abs(Math.sin(w*Math.PI*6))*14*(w>0&&w<1)}
    else{const g=outCubic(seg(t,B3+.25+i*.06,.55));dx-=g*120;dy-=g*260;op*=1-g}
    // a small shuffle while waiting
    if(t<B3&&e>=1)dx+=Math.sin(t*5+i*1.7)*3;
    p.style.transform=`translate(${dx}px,${dy}px)`;p.style.opacity=String(op)}});
  return p});
const tag=$(`left:0;top:0;width:1080px;height:1920px;z-index:6`,youTag(SPOTS[YOU][0],SPOTS[YOU][1]));
at(tag,ARR[YOU],DUR,{anim:'none',fo:.15,up:(l,t)=>{const w=inOut(seg(t,B3+1.0,1.4));
  tag.style.transform=`translate(${(SPOTS[0][0]-SPOTS[YOU][0])*w}px,${(SPOTS[0][1]-SPOTS[YOU][1])*w}px)`;
  const e=outBack(seg(t,ARR[YOU],.35));tag.style.opacity=String(clamp(e*2))}});

// clock + queue counter (scene a)
const ck=$(`left:0;top:0;width:1080px;height:1000px;z-index:7`,chip(740,clockHTML('18:00'))+`<div class="q">${chip(845,'בתור: <span class="n">4</span>')}</div>`);
at(ck,COVER_END,B3+.2,{anim:'none',fo:.2,up:(l,t)=>{
  const m=Math.min(9,Math.floor((t-COVER_END)/0.75));ck.querySelector('.ck').textContent='18:'+String(m).padStart(2,'0');
  ck.querySelector('.n').textContent=String(ARR.filter(a=>a===0||t>=a).length)}});

/* ---------- hook ---------- */
caption(425,['״בואו בשש.״','לכולם.'],COVER_END,B3,{say:'בואו בשש. לכולם.',fs:118,cols:[INK,BLUE],fo:.15,sfx:'thud'});

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:110px;top:0;width:860px;height:200px;border-radius:56px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:30px;direction:rtl">
  <div style="width:80px;height:80px;border-radius:40px;background:${BLUE};display:flex;align-items:center;justify-content:center;font:700 54px/1 R;color:#fff">?</div>
  <div class="w" style="font:600 90px/1.02 F;color:${INK};text-align:center">כמה הגיעו איתכם?<br><span style="color:${BLUE}">בתגובות.</span></div></div>`;
at($(`left:0;top:1440px;width:1080px;height:200px;z-index:9`,promptHTML),P0,B3,{say:'כמה הגיעו איתכם? בתגובות.',dy:40,s0:.85,fo:.2,sfx:'pop2'});
window.PROMPT={t:3.0,text:'כמה הגיעו איתכם? בתגובות.'};

/* ---------- beat 2: how it goes on homie (one small demo element: free viewing slots) ---------- */
caption(425,['בהומי בוחרים','שעה פנויה.'],B3,WM,{say:'בהומי בוחרים שעה פנויה.',fs:118,cols:[INK,BLUE],fo:.1,sfx:'whoosh2'});
const SL=['18:00','18:30','19:00','19:30'];
const slotCard=$(`left:120px;top:730px;width:440px;height:250px;z-index:7`,`<div style="position:absolute;left:0;top:0;width:440px;height:250px;background:#fff;border:6px solid ${INK};border-radius:30px;box-sizing:border-box;direction:rtl">
  <div class="w" style="position:absolute;right:28px;top:20px;font:700 38px/1.1 R;color:${INK}">סיור · היום</div>
  ${SL.map((s,i)=>`<div class="sl w" style="position:absolute;right:${28+(i%2)*200}px;top:${82+Math.floor(i/2)*78}px;width:176px;height:64px;border-radius:22px;border:4px solid ${PALE};box-sizing:border-box;font:700 36px/56px R;color:${INK};text-align:center;direction:ltr">${s}</div>`).join('')}</div>`);
const sls=[...slotCard.querySelectorAll('.sl')];
const ST=SL.map((_,i)=>B3+.5+i*.3);ST.forEach(a=>ev(a,'pin',.6));
at(slotCard,B3+.2,WM,{dy:40,s0:.9,fo:.2,sfx:'pop2',up:(l,t)=>{sls.forEach((c,i)=>{const on=t>=ST[i];const mine=i===1;
  c.style.background=on?(mine?BLUE:INK):'#fff';c.style.color=on?'#fff':INK;c.style.borderColor=on?(mine?BLUE:INK):PALE;
  c.style.transform=`scale(${on&&t<ST[i]+.25?1.08:1})`})}});
at($(`left:0;top:1450px;width:1080px;text-align:center;z-index:9`,`<div class="w" style="font:500 56px/1.25 R;color:${MUTED}">כל אחד, בשעה שלו.</div>`),B3+1.2,WM,{anim:'up',dy:30,fo:.12});

/* ---------- prompt again + brand ending ---------- */
at($(`left:0;top:1440px;width:1080px;height:200px;z-index:9`,promptHTML),WM,DUR,{anim:'up',dy:30,fo:0,sfx:'pop2',v:.6});
wordmark(WM,DUR);

/* ---------- footnote ---------- */
at($(`left:0;top:1680px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדמויות והמצבים בדיוניים. נתוני הדגמה.</div>`),COVER_END,DUR,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B3,outro:WM};
window.AUDIO={dur:DUR,seed:1052,sections:[[0,B3,'CG',.15,0,1],[B3,DUR,'POP',.17,1,1]],ticks:[0.45,3.0]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
