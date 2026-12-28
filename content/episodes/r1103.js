// Reel H103 (1103) — Roommate moment · style A (illustrated) · unvoiced, loops. Idea L24 (who finished the ice?)
// cut to one day: an ice tray in the shared freezer. 14:00 one roommate pours eleven cubes and leaves exactly one: "לא סיימתי."
// 17:00 and 20:00 the others hold the tray up, see the one cube, and drink their water warm rather than be the one who finished it.
// 23:00 the tray was left on the counter: the last cube melts by itself while all three stare. Nobody finished. Nobody refills.
// Loop: tomorrow, 14:00, the tray comes out of the freezer empty: "״מי סיים?״".
// Cover (black, light panel): "קובייה אחת. / מי ממלא?" + the tray on the counter with its single cube and three roommates staring.
// Prompt pill "תייגו את מי / שמשאירים קובייה אחת." at 1.4 s, returns on the brand ending.
const DUR=10.7;
const COVER_END=0.4,P0=1.4,P1=3.9,B2=2.8,B3=4.6,B4=6.2,PUNCH=7.4,B5=8.3,E0=9.7;
const SCENES=[['a',0,B3],['b',B3,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C',WALL='#EEF3FB';

/* ---------- small static wordmark, frame 0 until the brand ending ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
smallWM.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(smallWM,0,E0,{anim:'none',fo:0});

/* ---------- the ice tray: 2 x 6 cells, cell 0 is the one that stays ---------- */
const CELLS=[];for(let r=0;r<2;r++)for(let c=0;c<6;c++)CELLS.push([-112+c*38,r===0?-40:2]);
function cubeSVG(x,y,k){if(k<=.02)return '';const w=30*k,h=32*k,cx=x+17,cy=y+19;
  return `<rect x="${(cx-w/2).toFixed(1)}" y="${(cy-h/2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${(7*k).toFixed(1)}" fill="${BLUE}" stroke="${INK}" stroke-width="3.500"/>
    <path d="M${(cx-w/2+6*k).toFixed(1)} ${(cy-h/2+8*k).toFixed(1)} q${(5*k).toFixed(1)} ${(-4*k).toFixed(1)} ${(11*k).toFixed(1)} 0" stroke="#fff" stroke-width="${(4*k).toFixed(1)}" fill="none" stroke-linecap="round"/>`}
function traySVG(o){                                // o: x,y,s,sy,rot,n (cubes left, 0..12),melt (scale of cube 0)
  let s=`<g transform="translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) rotate(${(o.rot||0).toFixed(2)}) scale(${o.s} ${(o.s*(o.sy||1)).toFixed(3)})">
    <rect x="-126" y="-52" width="252" height="104" rx="18" fill="#fff" stroke="${INK}" stroke-width="7"/>`;
  CELLS.forEach(([x,y],i)=>{s+=`<rect x="${x}" y="${y}" width="34" height="38" rx="8" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
    if(i<o.n)s+=cubeSVG(x,y,i===0?(o.melt==null?1:o.melt):1)});
  return s+`</g>`}

/* ---------- glasses on the counter ---------- */
const G=[558,690,822];
function glassSVG(x,by,o){const h=104;let s=`<g>`;
  if(o.w>0){const wl=by-6-o.w*(h-22);s+=`<path d="M${x-31+ (by-wl)*.06} ${wl.toFixed(1)} H${x+31-(by-wl)*.06} L${x+27} ${by-5} H${x-27}Z" fill="${PALE}"/>`}
  for(let k=0;k<o.c;k++){const cx=x-16+(k%3)*16+(Math.floor(k/3)%2)*7,cy=by-22-Math.floor(k/3)*19;
    s+=`<rect x="${cx-9}" y="${cy-9}" width="18" height="18" rx="4" fill="${BLUE}" stroke="${INK}" stroke-width="3" transform="rotate(${(k*23)%40-20} ${cx} ${cy})"/>`}
  return s+`<path d="M${x-36} ${by-h} L${x-28} ${by} H${x+28} L${x+36} ${by-h}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/></g>`}

/* ---------- where the tray is ---------- */
const FR={x:265,y:300,s:.9,sy:.42,rot:0},POUR={x:470,y:330,s:.85,sy:1,rot:0},CTR={x:690,y:566,s:1,sy:.5,rot:0};
const LOOK=[POUR,{x:690,y:300,s:.85,sy:1,rot:0},{x:780,y:310,s:.85,sy:1,rot:0}];
const DROP0=.62,DSTEP=.095;                       // 11 cubes drop from DROP0, one every DSTEP
function fly(A,B,k,h=110){k=inOut(clamp(k));return {x:A.x+(B.x-A.x)*k,y:A.y+(B.y-A.y)*k-Math.sin(k*Math.PI)*h,s:A.s+(B.s-A.s)*k,sy:A.sy+(B.sy-A.sy)*k,rot:(A.rot||0)+((B.rot||0)-(A.rot||0))*k}}
function trayAt(t){let p,n=1,melt=1;
  if(t<1.9){p=Object.assign({},POUR);const tilt=t<1.6?outBack(clamp((t-COVER_END)/.2)):1-inOut(clamp((t-1.6)/.25));p.rot=30*tilt+(t<1.6?Math.sin(t*40)*2:0);
    const gone=Math.max(0,Math.min(11,Math.floor((t-DROP0)/DSTEP)+1));n=12-gone}
  else if(t<2.4)p=fly(POUR,FR,(t-1.9)/.5,90);
  else if(t<2.95)p=FR;
  else if(t<3.35)p=fly(FR,LOOK[1],(t-2.95)/.4,60);
  else if(t<3.95){p=Object.assign({},LOOK[1]);p.rot=Math.sin((t-3.35)*24)*7*(1-clamp((t-3.75)/.2))}
  else if(t<4.35)p=fly(LOOK[1],FR,(t-3.95)/.4,60);
  else if(t<4.75)p=FR;
  else if(t<5.15)p=fly(FR,LOOK[2],(t-4.75)/.4,60);
  else if(t<5.65){p=Object.assign({},LOOK[2]);p.rot=Math.sin((t-5.15)*24)*7*(1-clamp((t-5.45)/.2))}
  else if(t<6.05)p=fly(LOOK[2],CTR,(t-5.65)/.4,40);
  else if(t<B5){p=CTR;melt=1-clamp((t-6.35)/1.3);if(melt<=0)n=0}
  else{n=0;if(t<8.75)p=fly(CTR,FR,(t-B5)/.45,120);else if(t<8.95)p=FR;else p=fly(FR,POUR,(t-8.95)/.35,60)}
  return Object.assign({},p,{n,melt})}

/* ---------- roommates (behind the counter) ---------- */
const RM=[{x:480,hair:'curly',shirt:BLUE},{x:612,hair:'bun',shirt:'#fff'},{x:744,hair:'short',shirt:PALE}];
function active(t){return t<B2?0:t<B3?1:t<B4?2:t<B5?-1:0}
function face(i,t){const blink=((t*1000+i*430|0)%1900)<110,a=active(t);const watch={eyes:blink?'shut':'open',brow:'flat',mouth:'flat',look:a<0?0:(i<a?1:-1),lookY:-.4};
  if(t<B2){if(i!==0)return watch;return t<1.65?{eyes:'wide',brow:'up',mouth:'grin',look:-.7,lookY:-1}:{eyes:'narrow',brow:'flat',mouth:'smirk',look:.2,lookY:0}}
  if(t<B3){if(i!==1)return watch;return t<3.5?{eyes:'wide',brow:'up',mouth:'o',look:0,lookY:-1}:t<4.05?{eyes:'narrow',brow:'sus',mouth:'flat',look:0,lookY:-1}:{eyes:'open',brow:'sad',mouth:'wavy',look:0,lookY:1}}
  if(t<B4){if(i!==2)return watch;return t<5.3?{eyes:'wide',brow:'up',mouth:'o',look:0,lookY:-1}:t<5.7?{eyes:'narrow',brow:'sus',mouth:'flat',look:0,lookY:-1}:{eyes:blink?'shut':'open',brow:'up',mouth:'smirk',look:-.6,lookY:.6}}
  if(t<B5)return t<PUNCH?{eyes:'wide',brow:'up',mouth:'o',look:[1,0,-1][i],lookY:1}:{eyes:'open',brow:'sad',mouth:'frown',look:[1,0,-1][i],lookY:1,sweat:i===1};
  if(i!==0)return {eyes:'roll',brow:'up',mouth:'smirk'};
  return t<9.3?{eyes:'open',brow:'flat',mouth:'smile',look:-.7,lookY:-1}:{eyes:'wide',brow:'angry',mouth:'frown',look:-.7,lookY:-1}}
function mate(i,t,cv){const r=RM[i];const a=cv?-1:active(t);let dy=i===a?-30*outBack(clamp(((t<B2?t-COVER_END:t<B3?t-B2:t<B4?t-B3:t-B5))/.25)):0;
  if(!cv&&i===a)dy+=-Math.abs(Math.sin(t*9))*7;
  const f=cv?{eyes:'wide',brow:'sad',mouth:'o',look:[1,0,-1][i],lookY:1}:face(i,t);
  let s=`<g transform="translate(${r.x} ${(408+dy).toFixed(1)})">${charSVG(Object.assign({w:156,hair:r.hair,shirt:r.shirt},f))}`;
  s+=`<rect x="17.500" y="194" width="121" height="120" fill="${r.shirt}"/><path d="M15.800 197 V314 M140.300 197 V314" stroke="${INK}" stroke-width="3.600"/>`;
  return s+`</g>`}

/* ---------- the kitchen, 900 x 690 ---------- */
const rf=rng(1103),FL=Array.from({length:16},()=>[rf(),rf(),rf()]);
const CHIP=t=>t<B2?'14:00':t<B3?'17:00':t<B4?'20:00':t<B5?'23:00':'מחר, 14:00';
function roomSVG(t,cv){
  let vb='0 0 900 690';
  const zoom=cv?1:inOut(clamp((t-B4-.1)/.5))*(1-inOut(clamp((t-B5+.05)/.3)));
  if(zoom>0){const w=900-zoom*360,h=w*690/900;vb=`${(360*zoom).toFixed(1)} ${((690-h)*1).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`}
  const ch=CHIP(cv?7:t),tm=ch.length>5;
  let s=`<svg viewBox="${vb}" width="900" height="690" style="display:block"><rect x="0" y="0" width="900" height="690" fill="${WALL}"/>`;
  const cw=tm?260:170;s+=`<rect x="${685-cw/2}" y="44" width="${cw}" height="70" rx="35" fill="${tm?BLUE:INK}"/><text x="685" y="94" text-anchor="middle" font-family="F" font-weight="600" font-size="44" fill="#fff" direction="rtl">${ch}</text>`;
  // the fridge: freezer on top (open), fridge below (closed)
  s+=`<rect x="100" y="24" width="330" height="700" rx="26" fill="#fff" stroke="${INK}" stroke-width="8"/>
      <path d="M100 384 H430" stroke="${INK}" stroke-width="7"/><rect x="386" y="414" width="18" height="110" rx="9" fill="${INK}"/>
      <rect x="122" y="46" width="286" height="318" rx="12" fill="${PALE}"/>
      <path d="M122 60 Q122 46 136 46 H394 Q408 46 408 60 V84 Q386 112 364 86 Q340 124 312 88 Q286 108 262 86 Q232 126 204 88 Q176 112 156 88 Q136 106 122 84Z" fill="#fff"/>
      <path d="M122 206 H408" stroke="${INK}" stroke-width="6"/>
      <path d="M150 203 L158 134 Q205 122 255 134 L263 203Z" fill="${BLUE}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><text x="207" y="182" text-anchor="middle" font-family="F" font-weight="600" font-size="30" fill="#fff" direction="rtl">אפונה</text>
      <rect x="290" y="142" width="96" height="61" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M300 164 H376 M300 182 H352" stroke="${PALE}" stroke-width="7" stroke-linecap="round"/>
      <path d="M122 364 V340 Q140 322 160 344 Q176 330 190 350 H336 Q352 326 372 344 Q392 326 408 342 V364Z" fill="#fff"/>`;
  s+=`<path d="M100 32 L18 74 V356 L100 380Z" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><rect x="38" y="160" width="16" height="96" rx="8" fill="${BLUE}"/>`;
  const tr=cv?Object.assign({},CTR,{n:1,melt:.72}):trayAt(t);
  const inFr=!cv&&tr.x===FR.x&&tr.y===FR.y;
  if(inFr)s+=traySVG(tr);
  // cold mist falling out of the freezer
  for(const [a,b,c] of FL){const p=((cv?.5:t)*(.35+c*.4)+b)%1;s+=`<circle cx="${(130+a*280+Math.sin(p*6+a*9)*10).toFixed(1)}" cy="${(352+p*150).toFixed(1)}" r="${(5+c*7).toFixed(1)}" fill="${a>.5?'#fff':PALE}" stroke="${a>.5?PALE:'none'}" stroke-width="2" opacity="${(1-p).toFixed(2)}"/>`}
  for(let i=0;i<3;i++)s+=mate(i,t,cv);
  s+=`<rect x="462" y="598" width="460" height="56" rx="12" fill="#fff" stroke="${INK}" stroke-width="7"/><rect x="482" y="654" width="440" height="60" fill="${PALE}" stroke="${INK}" stroke-width="6"/>`;
  // glasses
  if(!cv){if(t<B4){const g0=Math.max(0,Math.min(11,Math.floor((t-DROP0-.22)/DSTEP)+1));s+=glassSVG(G[0],600,{c:t<DROP0+.22?0:g0,w:0});}
    if(t>=B2&&t<B4)s+=glassSVG(G[1],600,{c:0,w:clamp((t-4.1)/.4)});
    if(t>=B3&&t<B4)s+=glassSVG(G[2],600,{c:0,w:clamp((t-5.75)/.4)});
    if(t>=B5)s+=glassSVG(G[0],600,{c:0,w:0})}
  // the puddle and the drips (tray left on the counter)
  const mt=cv?.28:(t>=6.05&&t<B5+.1?1-tr.melt:(t>=B5?1:0));
  if(mt>0&&(cv||t<B5+.45)){const op=cv||t<B5?1:1-clamp((t-B5)/.4);
    s+=`<ellipse cx="${CTR.x-62}" cy="${600}" rx="${(10+mt*70).toFixed(1)}" ry="${(3+mt*9).toFixed(1)}" fill="${PALE}" stroke="${BLUE}" stroke-width="3" opacity="${op.toFixed(2)}"/>`;}
  // drops falling from the tilted tray into the glass
  if(!cv&&t>=DROP0&&t<1.75){for(let k=0;k<11;k++){const t0=DROP0+k*DSTEP,p=(t-t0)/.22;if(p<0||p>1)continue;
    const x=545+p*12+Math.sin(k)*6,y=420+p*p*150;s+=`<rect x="${(x-12).toFixed(1)}" y="${(y-12).toFixed(1)}" width="24" height="24" rx="5" fill="${BLUE}" stroke="${INK}" stroke-width="3" transform="rotate(${(p*200+k*40)%360} ${x.toFixed(1)} ${y.toFixed(1)})"/>`}}
  if(!cv&&t>=6.2&&t<B5){for(let k=0;k<4;k++){const p=((t-6.2)*1.3+k*.25)%1;s+=`<circle cx="${CTR.x-58+k*4}" cy="${(586+p*16).toFixed(1)}" r="5" fill="${BLUE}" opacity="${(1-p).toFixed(2)}"/>`}}
  if(!inFr)s+=traySVG(tr);
  return s+`</svg>`}
const PANEL=`left:90px;top:716px;width:900px;height:690px;border-radius:40px;overflow:hidden;background:${WALL}`;

/* ---------- COVER (black, light panel zoomed on the counter): frame 0, fully drawn ---------- */
function coverSVG(){return roomSVG(0,1).replace('viewBox="0 0 900 690"','viewBox="330 262 560 429"')}
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(400,'קובייה אחת.','#fff',128)}${hl(546,'מי ממלא?','#2563EB',128)}
  <div style="position:absolute;${PANEL}">${coverSVG()}</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'קובייה אחת. מי ממלא?'};

bg(INK,0,E0);bg('#fff',E0,DUR);
const room=$(PANEL);let last='';
at(room,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const s=roomSVG(Math.round(t*30)/30,0);if(s!==last){room.innerHTML=s;last=s}}});

/* ---------- hook + beats ---------- */
const LB='#2563EB';
caption(400,['״לא סיימתי.״'],COVER_END,P0,{fs:120,c:'#fff',fo:.06,sfx:'thud'});
caption(540,['״נשארה אחת.״'],COVER_END+.45,P0,{fs:124,c:LB,fo:.06,sfx:'pop2',anim:'stamp'});
caption(362,['14:00. אחת בתבנית.'],P0,B2,{fs:96,fo:.06});
caption(362,['17:00.'],B2,P1,{fs:100,fo:.06});
caption(400,['״שלא יגידו'],P1+.08,B3,{fs:110,fo:.06,sfx:'swish'});
caption(540,['שזה אני.״'],P1+.3,B3,{fs:116,c:LB,fo:.06,sfx:'pop2',anim:'stamp'});
caption(400,['20:00.'],B3,B4,{fs:110,fo:.06});
caption(540,['״גם לא אני.״'],5.25,B4,{fs:116,c:LB,fo:.06,sfx:'pop2',anim:'stamp'});
caption(400,['23:00.'],B4,PUNCH,{fs:110,fo:.06});
caption(540,['היא נמסה לבד.'],6.6,PUNCH,{fs:112,c:LB,fo:.06,sfx:'pop2'});
caption(400,['אף אחד'],PUNCH,B5,{fs:124,fo:.06,sfx:'dun'});
caption(540,['לא סיים.'],PUNCH+.3,B5,{fs:128,c:LB,fo:.06,sfx:'pop2',anim:'stamp'});
caption(400,['מחר, 14:00.'],B5,E0,{fs:116,fo:0});
caption(540,['״מי סיים?״'],9.3,E0,{fs:128,c:LB,fo:0,sfx:'boing',anim:'stamp'});

/* ---------- sounds ---------- */
for(let k=0;k<11;k++)ev(DROP0+k*DSTEP+.22,'pin',.55+k*.04);
ev(1.9,'whoosh',.4);ev(2.4,'thud',.6);
ev(2.95,'whoosh2',.35);[3.45,3.65].forEach(x=>ev(x,'pin',1));ev(3.95,'whoosh2',.35);ev(4.35,'thud',.6);
ev(4.75,'whoosh2',.35);[5.25,5.45].forEach(x=>ev(x,'pin',1));ev(5.65,'swish',.5);ev(6.05,'thud',.7);
[6.6,7.0,7.4,7.8].forEach(x=>ev(x,'pin',.7));
ev(B5,'whoosh',.4);ev(8.75,'thud',.6);ev(8.95,'whoosh2',.35);
ev(E0,'whoosh2',.3);

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:90px;top:0;width:900px;height:206px;border-radius:56px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="font:600 80px/1.04 F;color:${INK};white-space:nowrap">תייגו את מי</div><div class="w" style="font:600 80px/1.04 F;color:${BLUE};white-space:nowrap">שמשאירים קובייה.</div></div>`;
const pr=$(`left:0;top:496px;width:1080px;height:206px;z-index:9`,promptHTML);
at(pr,P0,P1,{dy:40,s0:.85,fo:.1,sfx:'pop2'});
const pr2=$(`left:0;top:820px;width:1080px;height:206px;z-index:9`,promptHTML);
at(pr2,E0+.12,DUR,{dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:1.4,text:'תייגו את מי שמשאירים קובייה.'};

at($(`left:0;top:1800px;width:1080px;text-align:center;font:500 38px/1.2 R;color:${GREY};white-space:nowrap`,'<span class="w">הדמויות והמצבים בדיוניים</span>'),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:PUNCH,outro:E0};
window.AUDIO={dur:DUR,seed:1103,sections:[[0,B4,'MIN',.09,1,0],[B4,B5,'FC',.08,0,1],[B5,DUR,'DET',.09,1,1]],ticks:[0.4,1.4]};
window.STRETCH=1.0;
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
