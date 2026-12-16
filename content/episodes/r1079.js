// Reel H79 (1079) — Experiment · style A (illustrated) · unvoiced, loops. X9: remake of H40 (the best Roommate moment, IG 3.45x typical,
// 4.4 s watch, 63% skip, 10.4 s) as a 7.7 s cut. Tested: does a Roommate moment that already works hold better at 7-8 s?
// Slot "2026-12-16 20" (Wednesday 20:00 → Experiment). Same cover headline and board as H40 (the control); changed: length, prompt at 1.0 s,
// day 5 + day 12 merged into one beat, a new hook line and prompt, a black frame with a white kitchen-wall panel.
// Cover (black): "סופרים לכם / את המקלחות?" + the full board with your column ringed, you under it.
// Hook "״שוב המזגן דלוק?״" (you open the tally on נ׳) -> prompt pill "שלחו למי שמתחשבנים." at 1.0 s -> "יום 12: הכול נספר." (four more rows)
// -> "הכי הרבה קווים? / …אתם." -> a sponge wipes the board, "חודש הבא: / שווה בשווה." and one new line under נ׳ (the loop) -> wordmark.
const DUR=7.7;
const COVER_END=0.4,P0=1.0,P1=3.85,B2=1.95,B4=3.9,B4b=4.4,B5=5.5,ER0=5.55,ER1=5.95,E0=6.9;
const SCENES=[['a',0,B4],['b',B4,DUR]];
Tt.style.zIndex=50;
const LINEC='#D6DEEA';

/* ---------- small static wordmark (white on black), frame 0 until the brand ending ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
smallWM.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(smallWM,0,E0,{anim:'none',fo:0});

/* ---------- the board (860 x 570 svg, as in H40) ---------- */
const ROWS=['מזגן','מקלחת','תנור','קומקום','פתיחת מקרר'];
const ROWY=[208,282,356,430,504];
const COLX=[500,330,160];            // אתם · נ׳ · ד׳ (RTL: אתם next to the labels)
const COLN=['אתם','נ׳','ד׳'];
const FINAL=[[3,9,2],[11,4,5],[6,1,3],[12,3,4],[10,5,6]];   // demo tallies; your column wins
const ROWT=[0.4,2.0,2.2,2.4,2.6];    // when each row is written on the board

// draw events [time,row,col]: who adds a line where (deterministic)
const DRAW=[];
const addN=(r,c,n,a,b)=>{for(let i=0;i<n;i++)DRAW.push([a+(b-a)*(n===1?0:i/(n-1)),r,c])};
addN(0,1,6,0.5,1.8);                                // you count נ׳'s AC
addN(1,0,11,2.05,3.3);addN(1,1,4,2.2,3.2);addN(1,2,5,2.25,3.3);      // ... and then everything is counted
addN(2,0,6,2.3,3.4);addN(2,1,1,2.6,2.6);addN(2,2,3,2.5,3.3);
addN(3,0,12,2.45,3.65);addN(3,1,3,2.6,3.4);addN(3,2,4,2.6,3.5);
addN(4,0,10,2.65,3.7);addN(4,1,5,2.7,3.6);addN(4,2,6,2.75,3.65);
addN(0,0,3,2.4,3.3);addN(0,1,3,2.5,3.4);addN(0,2,2,2.7,3.4);
DRAW.sort((x,y)=>x[0]-y[0]);
const LOOP_T=6.3;                                    // after the wipe: one new line under נ׳

function tallySVG(n,cx,cy,col,hot){if(n<=0)return '';const full=Math.floor(n/5),rem=n%5;
  const w=full*62+(rem?rem*12-12:0)-(full&&!rem?14:0);let x0=cx-Math.max(w,0)/2,s='';
  for(let i=0;i<n;i++){const g=Math.floor(i/5),j=i%5,gx=x0+g*62;const c=(hot&&i===n-1)?BLUE:col;
    s+= j<4?`<line x1="${gx+j*12}" y1="${cy-22}" x2="${gx+j*12}" y2="${cy+22}" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`
           :`<line x1="${gx-8}" y1="${cy+16}" x2="${gx+44}" y2="${cy-16}" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`}
  return s}

function boardSVG(o){const t=o.t,cover=!!o.cover;
  // counts at time t
  const cnt=ROWS.map(()=>[0,0,0]);let last=null,lastT=-9;
  if(cover){FINAL.forEach((r,i)=>r.forEach((v,j)=>cnt[i][j]=v))}
  else{for(const [et,r,c] of DRAW){if(et<=t){cnt[r][c]++;last=[r,c];lastT=et}}}
  const sweep=cover?2000:((t<ER0||t>=ER1)?2000:860-860*clamp((t-ER0)/(ER1-ER0)));     // eraser x (board coords)
  const wiped=!cover&&t>=ER1;
  if(wiped){for(let i=0;i<ROWS.length;i++)cnt[i]=[0,0,0];if(t>=LOOP_T){cnt[0][1]=1;last=[0,1];lastT=LOOP_T}}
  const ring=cover||(t>=B4b&&t<ER0);
  let s=`<svg viewBox="0 0 860 600" width="860" height="600" style="overflow:visible;display:block">
   <rect x="10" y="10" width="840" height="560" rx="28" fill="#fff" stroke="${INK}" stroke-width="9"/>
   <rect x="380" y="560" width="100" height="22" rx="8" fill="${INK}"/>
   <text x="430" y="76" text-anchor="middle" font-family="F" font-weight="600" font-size="54" fill="${INK}">לפי שימוש</text>
   <line x1="40" y1="100" x2="820" y2="100" stroke="${INK}" stroke-width="5"/>`;
  if(ring)s+=`<rect x="${COLX[0]-82}" y="112" width="164" height="436" rx="26" fill="${SOFT}" stroke="${BLUE}" stroke-width="7"/>`;
  COLN.forEach((nm,j)=>{s+=`<text x="${COLX[j]}" y="150" text-anchor="middle" font-family="F" font-weight="600" font-size="46" fill="${j===0?BLUE:INK}">${nm}</text>`});
  s+=`<line x1="40" y1="170" x2="820" y2="170" stroke="${LINEC}" stroke-width="4"/>`;
  [415,245].forEach(x=>{s+=`<line x1="${x}" y1="112" x2="${x}" y2="548" stroke="${LINEC}" stroke-width="4"/>`});
  s+=`<line x1="590" y1="112" x2="590" y2="548" stroke="${LINEC}" stroke-width="4"/>`;
  ROWS.forEach((nm,i)=>{const vis=cover||(t>=ROWT[i]&&(i===0||!wiped)&&(i===0||sweep>700||t<ER0));if(!vis)return;
    const k=cover?1:clamp((t-ROWT[i])/.25);
    s+=`<text x="${818}" y="${ROWY[i]+14}" text-anchor="start" font-family="R" font-weight="700" font-size="40" fill="${INK}" opacity="${k}">${nm}</text>`;
    COLX.forEach((cx,j)=>{if(cx+70>sweep)return;s+=tallySVG(cnt[i][j],cx,ROWY[i],INK,!cover&&last&&last[0]===i&&last[1]===j&&t-lastT<.35)})});
  // the marker (rests on the tray in the cover, follows the last line while drawing)
  if(!cover&&sweep>=2000&&last){const [r,c]=last;const n=cnt[r][c];const g=Math.floor((n-1)/5),j=(n-1)%5;
    const bob=Math.sin(t*30)*4*(t-lastT<.3?1:0);const mx=COLX[c]-30+g*62+j*12+10,my=ROWY[r]+30+bob;
    s+=`<g transform="translate(${mx} ${my}) rotate(208)"><rect x="-14" y="-118" width="28" height="104" rx="9" fill="${BLUE}" stroke="${INK}" stroke-width="5"/><path d="M-10 -14 L0 6 L10 -14Z" fill="${INK}"/><rect x="-14" y="-140" width="28" height="26" rx="6" fill="${INK}"/></g>`}
  else if(!cover&&sweep>=2000){s+=`<g transform="translate(330 238) rotate(208)"><rect x="-14" y="-118" width="28" height="104" rx="9" fill="${BLUE}" stroke="${INK}" stroke-width="5"/><path d="M-10 -14 L0 6 L10 -14Z" fill="${INK}"/><rect x="-14" y="-140" width="28" height="26" rx="6" fill="${INK}"/></g>`}
  else if(cover){s+=`<g transform="translate(520 571) rotate(90)"><rect x="-14" y="-118" width="28" height="104" rx="9" fill="${BLUE}" stroke="${INK}" stroke-width="5"/><path d="M-10 -14 L0 6 L10 -14Z" fill="${INK}"/><rect x="-14" y="-140" width="28" height="26" rx="6" fill="${INK}"/></g>`}
  // the sponge
  if(!cover&&t>=ER0&&t<ER1){const sx=Math.max(sweep,40),sy=330+Math.sin(t*26)*150;
    s+=`<g transform="translate(${sx} ${sy})"><rect x="-70" y="-48" width="140" height="96" rx="20" fill="${INK}"/><rect x="-70" y="16" width="140" height="32" rx="12" fill="${PALE}"/></g>`}
  return s+`</svg>`}

/* ---------- the white kitchen wall the board hangs on ---------- */
const PX=50,PY=700,PW=980,PH=1010;
const wall=`position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:48px;background:#fff;overflow:hidden`;
const ME=o=>charSVG(Object.assign({w:290,hair:'side',shirt:BLUE},o));
const MEPOS=`left:345px;top:640px`;                  // inside the panel, cropped by its bottom edge

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(400,'סופרים לכם','#fff',124)}${hl(532,'את המקלחות?',NAMEC,124)}
  <div style="${wall}"><div style="position:absolute;left:60px;top:38px">${boardSVG({t:0,cover:1})}</div>
  <div style="position:absolute;${MEPOS}">${ME({brow:'up',eyes:'wide',mouth:'o',sweat:true,lookY:-1})}</div></div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'סופרים לכם את המקלחות?'};

bg(INK,0,E0);bg('#fff',E0,DUR);

/* ---------- the live board and you under it ---------- */
const live=$(`left:0;top:0;width:1080px;height:1920px`,`<div style="${wall}"><div class="bd" style="position:absolute;left:60px;top:38px;width:860px;height:600px"></div><div class="me" style="position:absolute;${MEPOS}"></div></div>`);
let lastB='',lastM='';
const mood=t=>t<B2?{brow:'flat',eyes:'narrow',mouth:'smirk',look:-1,lookY:-1}
  :t<B4b?{brow:'sus',eyes:'open',mouth:'flat',look:-1,lookY:-1}
  :t<ER0?{brow:'up',eyes:'wide',mouth:'o',sweat:true,look:0,lookY:-1}
  :t<LOOP_T?{brow:'flat',eyes:'closed',mouth:'smile'}
  :{brow:'sus',eyes:'open',mouth:'smirk',look:-1,lookY:-1};
at(live,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const bd=live.querySelector('.bd'),me=live.querySelector('.me');
  const s=boardSVG({t:Math.round(t*30)/30});if(s!==lastB){bd.innerHTML=s;lastB=s}
  const m=ME(mood(t));if(m!==lastM){me.innerHTML=m;lastM=m}
  const sh=t>=B4b&&t<B4b+.3?Math.sin(t*60)*5:0;bd.style.transform=`translateX(${sh}px)`;
  const hop=[B4b,LOOP_T].reduce((a,h)=>a+(t>h&&t<h+.3?Math.sin((t-h)/.3*Math.PI)*26:0),0);
  me.style.transform=`translateY(${(Math.sin(t*5)*3-hop).toFixed(1)}px)`}});
DRAW.forEach(([et],i)=>{if(et<B2?true:i%4===0)ev(et,'pin',et<B2?1.1:.7)});
ev(ER0,'whoosh');ev(LOOP_T,'pin',1.3);

/* ---------- hook + beats ---------- */
caption(400,['״שוב המזגן דלוק?״'],COVER_END,B2,{fs:112,c:'#fff',fo:.08,sfx:'thud'});
caption(400,[`יום 12: <span style="color:${NAMEC}">הכול נספר.</span>`],B2,B4,{fs:112,c:'#fff',fo:.08,sfx:'pop2'});
caption(400,['הכי הרבה קווים?'],B4,B5,{fs:112,c:'#fff',fo:.06,sfx:'swish'});
caption(526,['…אתם.'],B4b,B5,{fs:136,c:NAMEC,fo:.06,sfx:'boing',anim:'stamp'});
caption(400,['חודש הבא:'],B5,E0,{fs:112,c:'#fff',fo:0,sfx:'swish'});
caption(532,['שווה בשווה.'],B5+.2,E0,{fs:116,c:NAMEC,fo:0,sfx:'pop'});

/* ---------- the prompt (at 1 s), again on the brand ending ---------- */
const pill=(fill,fg,ac)=>`<div style="position:absolute;left:70px;top:0;width:940px;height:134px;border-radius:67px;background:${fill};display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="font:600 92px/1 F;color:${fg}">שלחו <span style="color:${ac}">למי שמתחשבנים.</span></div></div>`;
at($(`left:0;top:538px;width:1080px;height:134px;z-index:9`,pill('#fff',INK,BLUE)),P0,P1,{dy:40,s0:.85,fo:.1,sfx:'pop2'});
window.PROMPT={t:1.0,text:'שלחו למי שמתחשבנים.'};

at($(`left:0;top:1740px;width:1080px;text-align:center;font:500 36px/1.2 R;color:#A3A3A3;white-space:nowrap`,'<span class="w">הדמויות והמצבים בדיוניים</span>'),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);
at($(`left:0;top:800px;width:1080px;height:134px`,pill(INK,'#fff',NAMEC)),E0,DUR,{dy:20,s0:.94,dur:.2,fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B4,outro:B5};
window.AUDIO={dur:DUR,seed:1079,sections:[[0,B4,'MIN',.13,1,1],[B4,DUR,'POP',.15,1,0]],ticks:[0.4,1.0]};
window.STRETCH=1.0;
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
