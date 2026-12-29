// Reel H105 (1105) — Roommate moment · style A (illustrated) · unvoiced, loops. Idea L25 (the sofa cushions), cut to one evening.
// 19:00, 21:00, 23:00: a hand comes out of a different room each time and pulls one cushion off the shared sofa ("״רק אחת, לגב.״").
// Friday 19:50: "״אורחים בעוד עשר דקות!״". All three doors burst open, the cushions fly back, and a fourth nobody knows lands with them.
// Punch: "ושל מי / הרביעית?" (three roommates peek from their doors and look at each other).
// Loop: Friday 23:00, the three hands come out again and take theirs; the fourth stays alone on the sofa: "…שוב."
// Cover (black, light living-room panel): "שלוש כריות. / איפה הן?" + the bare sofa and three closed doors, a cushion corner caught in each.
// Prompt pill "שלחו למי שהכרית / מהסלון אצלם." at 1.4 s, returns on the brand ending.
const DUR=10.7;
const COVER_END=0.4,P0=1.4,P1=3.9,B2=2.8,B3=4.6,RET=6.2,PUNCH=7.3,B5=8.4,E0=9.7;
const SCENES=[['a',0,B3],['b',B3,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C',WALL='#EEF3FB';

/* ---------- small static wordmark, frame 0 until the brand ending ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
smallWM.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(smallWM,0,E0,{anim:'none',fo:0});

/* ---------- the room, 900 x 690: three doors on the back wall, the sofa in front ---------- */
const DX=[85,375,665],DW=150,DY=96,DH=372;            // doors (left x), the hinge is on the right edge
const SLOT=[[318,474],[450,474],[582,474]],SLOT4=[690,500];
const RM=[{hair:'curly',shirt:BLUE},{hair:'bun',shirt:'#fff'},{hair:'short',shirt:PALE}];
const TAKE=[0.62,1.72,3.05],RETAKE=[8.62,8.86,9.1],FLY=.38;
function gapPt(i){return [DX[i]+24,310]}
function fly(A,B,k,h=70){k=inOut(clamp(k));return [A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k-Math.sin(k*Math.PI)*h]}

/* cushion i: 'sofa' | 'flyIn' (to the door) | 'door' | 'flyOut' (back to the sofa) */
function cushion(i,t,cv){
  if(cv)return {st:'door'};
  const tk=TAKE[i],rt=RETAKE[i],ret=RET+i*.07;
  if(t<tk)return {st:'sofa',p:SLOT[i]};
  if(t<tk+FLY)return {st:'fly',p:fly(SLOT[i],gapPt(i),(t-tk)/FLY),s:1-.35*clamp((t-tk)/FLY),hand:true};
  if(t<ret)return {st:'door'};
  if(t<ret+FLY)return {st:'fly',p:fly(gapPt(i),SLOT[i],(t-ret)/FLY,120),s:.65+.35*clamp((t-ret)/FLY)};
  if(t<rt)return {st:'sofa',p:SLOT[i]};
  if(t<rt+FLY)return {st:'fly',p:fly(SLOT[i],gapPt(i),(t-rt)/FLY),s:1-.35*clamp((t-rt)/FLY),hand:true};
  return {st:'door'}}
function c4(t){const t0=RET+.3;if(t<t0)return null;if(t<t0+.45)return {p:fly(gapPt(1),SLOT4,(t-t0)/.45,170),s:.6+.4*clamp((t-t0)/.45),r:360*clamp((t-t0)/.45)};
  return {p:SLOT4,s:1,r:t<PUNCH?0:Math.sin((t-PUNCH)*10)*4*(1-clamp((t-PUNCH)/.6))}}
/* how open each door is (0..1) */
function doorOpen(i,t,cv){if(cv)return 0;let o=0;
  const win=(a,b)=>clamp((t-a)/.15)*(1-clamp((t-b)/.18));
  o=Math.max(o,win(TAKE[i]-.32,TAKE[i]+FLY+.05));
  o=Math.max(o,win(RET-.08,B5-.05));
  o=Math.max(o,win(RETAKE[i]-.32,RETAKE[i]+FLY+.05));
  return o}

function cushionSVG(k,x,y,s,r){const w=118,h=96;let fill,pat='';
  if(k===0)fill=BLUE;
  else if(k===1){fill=PALE;pat=`<path d="M${-w/2+18} -30 V30 M-10 -36 V36 M22 -36 V36" stroke="${BLUE}" stroke-width="9" stroke-linecap="round"/>`}
  else if(k===2){fill=INK;pat=[[-30,-20],[4,-24],[34,-14],[-22,14],[12,10],[38,22],[-40,30]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="6" fill="#fff"/>`).join('')}
  else {fill='#fff';pat=`<path d="M-44 -6 L-30 -22 L-16 -6 L-2 -22 L12 -6 L26 -22 L40 -6 M-44 22 L-30 6 L-16 22 L-2 6 L12 22 L26 6 L40 22" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`}
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(r||0).toFixed(1)}) scale(${(s||1).toFixed(3)})">
    <path d="M${-w/2} ${-h/2+6} Q0 ${-h/2-8} ${w/2} ${-h/2+6} Q${w/2+8} 0 ${w/2} ${h/2-6} Q0 ${h/2+8} ${-w/2} ${h/2-6} Q${-w/2-8} 0 ${-w/2} ${-h/2+6}Z" fill="${fill}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>${pat}</g>`}
function cornerSVG(k,i){const x=DX[i]+2,y=316;const fill=[BLUE,PALE,INK][k];
  return `<path d="M${x} ${y-44} Q${x-58} ${y-34} ${x-66} ${y} Q${x-58} ${y+34} ${x} ${y+44}Z" fill="${fill}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`}
function armSVG(i,from,to,sleeve){const [x0,y0]=from,[x1,y1]=to;
  return `<path d="M${x0} ${y0} L${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="${INK}" stroke-width="40" stroke-linecap="round"/>
    <path d="M${x0} ${y0} L${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="${sleeve}" stroke-width="28" stroke-linecap="round"/>
    <circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="24" fill="#fff" stroke="${INK}" stroke-width="6"/>`}
function peek(i,t){const look=t<PUNCH?0:[1,i===1?(Math.sin(t*6)>0?1:-1):-1,-1][i];
  const f=t<RET+.6?{eyes:'wide',brow:'up',mouth:'o',look:0,lookY:1}:t<PUNCH?{eyes:'open',brow:'flat',mouth:'smile',look:0,lookY:1}:{eyes:'narrow',brow:'sus',mouth:'flat',look,lookY:0};
  const up=outBack(clamp((t-RET-.05)/.3))*(1-clamp((t-B5+.25)/.2));
  return `<g transform="translate(${DX[i]-6} ${(300-up*110).toFixed(1)})">${charSVG(Object.assign({w:132,hair:RM[i].hair,shirt:RM[i].shirt},f))}</g>`}

const CHIP=t=>t<P0?'19:00':t<B2?'21:00':t<B3?'23:00':t<B5?'שישי, 19:50':'שישי, 23:00';
function roomSVG(t,cv){
  let s=`<svg viewBox="0 0 900 690" width="900" height="690" style="display:block"><rect x="0" y="0" width="900" height="690" fill="${WALL}"/>`;
  const ch=cv?'':CHIP(t),tm=ch.length>5;
  // the doors (shake a little while the guests are coming)
  for(let i=0;i<3;i++){const o=doorOpen(i,t,cv),x=DX[i];
    const sh=!cv&&t>5.4&&t<RET-.05?Math.sin(t*60+i*2)*3:0;
    s+=`<rect x="${x-10}" y="${DY-10}" width="${DW+20}" height="${DH+10}" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
    s+=`<rect x="${x}" y="${DY}" width="${DW}" height="${DH}" fill="${DARK2}"/>`;
    if(o>0&&(t>=RET-.1&&t<B5))s+=peek(i,t);
    const w=DW*(1-.72*o),px=x+DW-w+sh;
    s+=`<rect x="${px.toFixed(1)}" y="${DY}" width="${w.toFixed(1)}" height="${DH}" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
    if(w>40)s+=`<circle cx="${(px+22).toFixed(1)}" cy="${DY+196}" r="9" fill="${INK}"/>`;
    const c=cushion(i,t,cv);if(c.st==='door'&&o<.3)s+=cornerSVG(i,i);}
  if(ch)s+=`<rect x="${450-(tm?140:85)}" y="24" width="${tm?280:170}" height="62" rx="31" fill="${tm?BLUE:INK}"/><text x="450" y="69" text-anchor="middle" font-family="F" font-weight="600" font-size="40" fill="#fff" direction="rtl">${ch}</text>`;
  // the sofa
  s+=`<rect x="210" y="410" width="480" height="150" rx="30" fill="#fff" stroke="${INK}" stroke-width="8"/>
      <rect x="150" y="470" width="84" height="170" rx="30" fill="#fff" stroke="${INK}" stroke-width="8"/>
      <rect x="666" y="470" width="84" height="170" rx="30" fill="#fff" stroke="${INK}" stroke-width="8"/>
      <rect x="226" y="540" width="448" height="86" rx="18" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M450 540 V626" stroke="${INK}" stroke-width="5"/>
      <path d="M232 626 V664 M668 626 V664" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
      <rect x="0" y="664" width="900" height="26" fill="${PALE}"/>`;
  // cushions on the sofa, in the air, and the arms that take them
  const air=[];
  for(let i=0;i<3;i++){const c=cushion(i,t,cv);
    if(c.st==='sofa')s+=cushionSVG(i,c.p[0],c.p[1],1,(i-1)*6);
    else if(c.st==='fly')air.push([i,c]);}
  const k4=cv?null:c4(t);
  if(k4&&k4.p===SLOT4)s+=cushionSVG(3,SLOT4[0],SLOT4[1],1,12+k4.r)+(t>=PUNCH&&t<B5?`<circle cx="${SLOT4[0]}" cy="${SLOT4[1]}" r="${(78+Math.sin(t*9)*5).toFixed(1)}" fill="none" stroke="${BLUE}" stroke-width="7" stroke-dasharray="14 12"/>`:'');
  // reaching arms (before the grab) and arms carrying a cushion
  for(let i=0;i<3&&!cv;i++){for(const tk of [TAKE[i],RETAKE[i]]){const a=tk-.3;if(t>=a&&t<tk){const k=inOut(clamp((t-a)/.3));const g=gapPt(i);
      s+=armSVG(i,g,[g[0]+(SLOT[i][0]-g[0])*k,g[1]+(SLOT[i][1]-g[1])*k],RM[i].shirt)}}}
  for(const [i,c] of air){if(c.hand)s+=armSVG(i,gapPt(i),[c.p[0],c.p[1]+20],RM[i].shirt);s+=cushionSVG(i,c.p[0],c.p[1],c.s,(i-1)*6)}
  if(k4&&k4.p!==SLOT4)s+=cushionSVG(3,k4.p[0],k4.p[1],k4.s,k4.r);
  return s+`</svg>`}
const PANEL=`left:90px;top:706px;width:900px;height:690px;border-radius:40px;overflow:hidden;background:${WALL}`;

/* ---------- COVER (black, light living-room panel): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(392,'שלוש כריות.','#fff',128)}${hl(538,'איפה הן?','#2563EB',128)}
  <div style="position:absolute;${PANEL}">${roomSVG(0,1)}</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'שלוש כריות. איפה הן?'};

bg(INK,0,E0);bg('#fff',E0,DUR);
const room=$(PANEL);let last='';
at(room,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const s=roomSVG(Math.round(t*30)/30,0);if(s!==last){room.innerHTML=s;last=s}}});

/* ---------- hook + beats ---------- */
const LB='#2563EB';
caption(392,['״רק אחת,'],COVER_END,P0,{fs:120,c:'#fff',fo:.06,sfx:'thud'});
caption(536,['לגב.״'],COVER_END+.4,P0,{fs:124,c:LB,fo:.06,sfx:'pop2',anim:'stamp'});
caption(362,['21:00. ״לסרט.״'],P0,B2,{fs:100,fo:.06});
caption(362,['23:00. ״לרגליים.״'],B2,P1,{fs:100,fo:.06});
caption(392,['שלוש דלתות.'],P1,B3,{fs:116,fo:.06,sfx:'swish'});
caption(536,['אפס כריות.'],P1+.25,B3,{fs:120,c:LB,fo:.06,sfx:'pop2',anim:'stamp'});
caption(392,['״אורחים בעוד'],B3,RET,{fs:116,fo:.06,sfx:'ding'});
caption(536,['עשר דקות!״'],B3+.3,RET,{fs:124,c:LB,fo:.06,sfx:'pop2',anim:'stamp'});
caption(392,['תוך שנייה:'],RET,PUNCH,{fs:116,fo:.06});
caption(536,['ארבע כריות.'],RET+.75,PUNCH,{fs:124,c:LB,fo:.06,sfx:'pop2',anim:'stamp'});
caption(392,['ושל מי'],PUNCH,B5,{fs:128,fo:.06,sfx:'dun'});
caption(536,['הרביעית?'],PUNCH+.3,B5,{fs:132,c:LB,fo:.06,sfx:'pop2',anim:'stamp'});
caption(392,['23:00.'],B5,E0,{fs:120,fo:0});
caption(536,['…שוב.'],9.2,E0,{fs:128,c:LB,fo:0,sfx:'boing',anim:'stamp'});

/* ---------- sounds ---------- */
for(let i=0;i<3;i++){ev(TAKE[i]-.32,'whoosh2',.35);ev(TAKE[i],'pin',1);ev(TAKE[i]+FLY,'pin',.5);
  ev(RETAKE[i]-.3,'whoosh2',.3);ev(RETAKE[i]+FLY,'pin',.4)}
[5.45,5.7,5.95].forEach(x=>ev(x,'pin',.6));
ev(RET-.08,'whoosh',.6);[0,1,2].forEach(i=>ev(RET+i*.07+FLY,'thud',.6));ev(RET+.3,'swish',.6);ev(RET+.75,'thud',.8);
ev(E0,'whoosh2',.3);

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:90px;top:0;width:900px;height:206px;border-radius:56px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="font:600 80px/1.04 F;color:${INK};white-space:nowrap">שלחו למי שהכרית</div><div class="w" style="font:600 80px/1.04 F;color:${BLUE};white-space:nowrap">מהסלון אצלם.</div></div>`;
const pr=$(`left:0;top:486px;width:1080px;height:206px;z-index:9`,promptHTML);
at(pr,P0,P1,{dy:40,s0:.85,fo:.1,sfx:'pop2'});
const pr2=$(`left:0;top:820px;width:1080px;height:206px;z-index:9`,promptHTML);
at(pr2,E0+.12,DUR,{dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:1.4,text:'שלחו למי שהכרית מהסלון אצלם.'};

at($(`left:0;top:1800px;width:1080px;text-align:center;font:500 38px/1.2 R;color:${GREY};white-space:nowrap`,'<span class="w">הדמויות והמצבים בדיוניים</span>'),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:PUNCH,outro:E0};
window.AUDIO={dur:DUR,seed:1105,sections:[[0,B3,'FC',.07,1,0],[B3,PUNCH,'POP',.07,0,1],[PUNCH,DUR,'MIN',.07,1,1]],ticks:[0.4,1.4]};
window.STRETCH=1.0;
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
