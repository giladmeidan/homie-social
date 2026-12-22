// Reel H91 (1091) — Roommate moment · style A (illustrated) · unvoiced, loops. Idea L22 (follow-up of H77).
// Your blue sweater walks through the living room on your roommate. "זה הסוודר שלי!" — "רק לרגע. היה קר."
// Then they look down at you: the socks, the beanie, the scarf you are wearing light up blue one by one. All theirs.
// "טוב. / תיקו." Loop: tomorrow morning, the sweater flies off the hanger onto them again, and the beanie onto you.
// Cover (black, light panel): "הסוודר שלכם. / לא עליכם." + your open wardrobe with the empty hanger and the roommate in your sweater.
// Prompt pill "שלחו למי שלובשים / לכם את הארון." at 1.4 s, returns on the brand ending.
const DUR=10.4;
const COVER_END=0.4,P0=1.4,P1=4.4,B1=1.4,B2=2.5,B3=3.3,B4=4.4,B5=5.3,B6=6.3,B7=7.6,E0=9.4;
const FLY0=B7+.75,FLY1=B7+1.2,HAT0=B7+1.25,HAT1=B7+1.6;
const SCENES=[['a',0,B4],['b',B4,DUR]];
const GREY='#8C8C8C',WALL='#EEF3FB';

/* ---------- small static wordmark, frame 0 until the brand ending ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
smallWM.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(smallWM,0,E0,{anim:'none',fo:0});

/* ---------- clothes ---------- */
const sweaterTorso=(c)=>`<path d="M16 302 L22 196 Q30 174 75 172 Q120 174 128 196 L134 302 Q75 314 16 302Z" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`+
  (c===BLUE?`<path d="M20 286 Q75 298 130 286" stroke="#fff" stroke-width="5" fill="none"/><path d="M40 236 l10 10 l10 -10 l10 10 l10 -10 l10 10 l10 -10 l10 10 l10 -10" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/>`:'');
function hatSVG(c){const st=c===BLUE?'#fff':INK;return `<path d="M25 80 Q20 16 75 14 Q130 16 125 80Z" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M50 30 V66 M75 22 V66 M100 30 V66" stroke="${st}" stroke-width="4"/>
  <rect x="20" y="62" width="110" height="24" rx="10" fill="${c}" stroke="${INK}" stroke-width="5"/><circle cx="75" cy="10" r="14" fill="${c}" stroke="${INK}" stroke-width="5"/>`}
function scarfSVG(c){const st=c===BLUE?'#fff':INK;return `<rect x="84" y="140" width="28" height="84" rx="7" fill="${c}" stroke="${INK}" stroke-width="5"/>
  <path d="M88 232 V244 M98 232 V246 M108 232 V244" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  <path d="M26 128 Q75 156 124 128 L128 152 Q75 182 22 152Z" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M48 140 V164 M75 146 V170 M102 140 V164 M84 172 H112 M84 196 H112" stroke="${st}" stroke-width="4"/>`}
function sockSVG(cx,dir,c){const st=c===BLUE?'#fff':INK;return `<path d="M${cx-17} 378 H${cx+17} V412 Q${cx+17+dir*30} 412 ${cx+17+dir*30} 424 Q${cx+17+dir*30} 434 ${cx} 434 Q${cx-17} 434 ${cx-17} 420Z" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M${cx-17} 390 H${cx+17} M${cx-17} 400 H${cx+17}" stroke="${st}" stroke-width="4"/>`}
function arm(x0,y0,cx,cy,x1,y1,c){return `<path d="M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}" stroke="${INK}" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}" stroke="${c}" stroke-width="22" fill="none" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="15" fill="#fff" stroke="${INK}" stroke-width="5"/>`}
function mugSVG(x,y,t){let s=`<path d="M${x-20} ${y-30} H${x+20} V${y+4} Q${x+20} ${y+14} ${x+10} ${y+14} H${x-10} Q${x-20} ${y+14} ${x-20} ${y+4}Z" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M${x+20} ${y-22} q16 0 16 12 q0 12 -16 12" fill="none" stroke="${INK}" stroke-width="5"/>`;
  for(let i=0;i<2;i++){const p=((t*.9)+i*.5)%1;s+=`<path d="M${x-8+i*14} ${(y-40-p*40).toFixed(1)} q-8 -10 0 -20 q8 -10 0 -20" stroke="${PALE}" stroke-width="5" fill="none" stroke-linecap="round" opacity="${(1-p).toFixed(2)}"/>`}
  return s}
// a full figure, 150 wide, feet at y=434 (local). o: shirt, sweater, hat, scarf, socks (colours or null), pose, face, rot
function figure(x,footY,o){const sh=o.shirt;const SC=1.15;let s=`<g transform="translate(${x} ${footY}) scale(${SC}) translate(-75 -434) rotate(${(o.rot||0).toFixed(2)} 75 434)">`;
  s+=`<rect x="38" y="296" width="32" height="96" rx="10" fill="${INK}"/><rect x="80" y="296" width="32" height="96" rx="10" fill="${INK}"/>`;
  const sc=o.socks||'#fff';s+=sockSVG(54,-1,sc)+sockSVG(96,1,sc);
  s+=sweaterTorso(sh);
  s+=`<g transform="translate(0 0)">${charSVG(Object.assign({w:150,shirt:sh},o.face))}</g>`;
  if(o.scarf)s+=scarfSVG(o.scarf);
  if(o.hat)s+=hatSVG(o.hat);
  const P=o.pose||'down';
  if(P==='point')s+=arm(22,204,-20,196,-62,178,sh)+arm(128,204,140,256,138,298,sh);
  else if(P==='mug')s+=arm(22,204,6,256,14,298,sh)+arm(128,204,158,250,112,252,sh)+mugSVG(112,236,o.t||0);
  else if(P==='shrug')s+=arm(22,204,-30,236,-26,176,sh)+arm(128,204,180,236,176,176,sh);
  else s+=arm(22,204,6,256,14,298,sh)+arm(128,204,144,256,136,298,sh);
  return s+`</g>`}
// blue halo around a lit item (panel coords)
function halo(cx,cy,r,l){if(l<0||l>.7)return '';const p=outCubic(clamp(l/.7));return `<circle cx="${cx}" cy="${cy}" r="${(r*(1+p*.6)).toFixed(1)}" fill="none" stroke="${BLUE}" stroke-width="${(10*(1-p)+2).toFixed(1)}" opacity="${(1-p).toFixed(2)}"/>`}

/* ---------- the living room, 900 x 680 ---------- */
const RX=232,YX=520,FOOT=640;           // roommate x, you x, feet line
const HANG=[770,176];                   // the empty hanger's hook
function roomSVG(t,cv){
  let s=`<svg viewBox="0 0 900 680" width="900" height="680" style="display:block"><rect x="0" y="0" width="900" height="680" fill="${WALL}"/>`;
  s+=`<path d="M0 600 H900" stroke="${INK}" stroke-width="6"/><ellipse cx="380" cy="${FOOT+6}" rx="300" ry="26" fill="${SOFT}" stroke="${INK}" stroke-width="5"/>`;
  // a picture on the wall
  s+=`<rect x="30" y="60" width="120" height="96" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M42 144 L78 102 L104 130 L120 114 L140 144Z" fill="${PALE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="124" cy="82" r="10" fill="${BLUE}"/>`;
  // tomorrow chip
  const tm=!cv&&t>=B7;
  if(tm){const p=outBack(clamp((t-B7)/.3));s+=`<g transform="translate(395 90) scale(${p.toFixed(3)})"><rect x="-130" y="-36" width="260" height="72" rx="36" fill="${BLUE}"/><text x="0" y="16" text-anchor="middle" font-family="F" font-weight="600" font-size="44" fill="#fff" direction="rtl">מחר, 08:00</text></g>`}
  // your wardrobe (open)
  s+=`<rect x="652" y="60" width="216" height="52" rx="26" fill="${INK}"/><text x="760" y="98" text-anchor="middle" font-family="F" font-weight="600" font-size="32" fill="#fff" direction="rtl">הארון שלכם</text>`;
  s+=`<rect x="660" y="128" width="200" height="472" rx="10" fill="#fff" stroke="${INK}" stroke-width="7"/><rect x="674" y="142" width="172" height="444" rx="6" fill="${SOFT}"/>
      <path d="M660 132 L610 156 V586 L660 598Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><rect x="626" y="340" width="12" height="60" rx="6" fill="${INK}"/>
      <path d="M684 176 H836" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
      <path d="M674 470 H846" stroke="${INK}" stroke-width="6"/>
      <rect x="690" y="430" width="70" height="20" rx="5" fill="#fff" stroke="${INK}" stroke-width="4"/><rect x="694" y="410" width="62" height="20" rx="5" fill="${PALE}" stroke="${INK}" stroke-width="4"/>
      <rect x="772" y="430" width="64" height="20" rx="5" fill="${INK}"/><rect x="776" y="410" width="56" height="20" rx="5" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
  // hanger 1 (white shirt) and 3 (black shirt)
  const shirt=(x,c)=>`<path d="M${x} 176 v12" stroke="${INK}" stroke-width="4"/><path d="M${x-34} 202 L${x} 188 L${x+34} 202" stroke="${INK}" stroke-width="5" fill="none"/><path d="M${x-36} 204 L${x-22} 196 Q${x} 204 ${x+22} 196 L${x+36} 204 L${x+28} 230 L${x+22} 228 V300 H${x-22} V228 L${x-28} 230Z" fill="${c}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  s+=shirt(712,'#fff')+shirt(818,INK);
  // the swinging empty hanger (sweater ghost / sweater back on it tomorrow)
  const amp=cv?7:(t<B2?11:t<B7?5:9),ang=Math.sin(t*5.2)*amp;
  const back=tm&&t<FLY0;
  s+=`<g transform="rotate(${ang.toFixed(2)} ${HANG[0]} ${HANG[1]})"><path d="M770 176 v12" stroke="${INK}" stroke-width="4"/><path d="M734 204 L770 188 L806 204 Z" stroke="${INK}" stroke-width="5" fill="none" stroke-linejoin="round"/>
      ${back?`<path d="M728 206 L752 198 Q770 210 788 198 L812 206 L824 272 L806 272 L804 232 V306 H736 V232 L734 272 L716 272Z" fill="${BLUE}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`
            :`<path d="M728 206 L752 198 Q770 210 788 198 L812 206 L824 272 L806 272 L804 232 V306 H736 V232 L734 272 L716 272Z" fill="none" stroke="${BLUE}" stroke-width="5" stroke-dasharray="14 10" stroke-linejoin="round"/>`}</g>`;
  // --- the roommate (in your sweater) ---
  const sweaterOn=cv||!tm||t>=FLY1;
  let rf,rp='mug',rrot=0;
  if(cv)rf={eyes:'open',brow:'up',mouth:'smile',look:1};
  else if(t<B1){rf={eyes:'open',brow:'up',mouth:'smile',look:1};rrot=Math.sin(t*7)*2.5}
  else if(t<B2)rf={eyes:'closed',brow:'up',mouth:'smile'};
  else if(t<B3)rf={eyes:'open',brow:'sus',mouth:'smirk',look:1,lookY:1};
  else if(t<B6)rf={eyes:'open',brow:'up',mouth:'smirk',look:1,lookY:.4};
  else if(t<B7){rf={eyes:'closed',brow:'flat',mouth:'grin'};rp='shrug'}
  else {rf={eyes:t<FLY1?'wide':'open',brow:'up',mouth:'grin',look:1};rp=t<FLY1?'down':'mug'}
  if(!cv&&t>=B1&&t<B7)rrot=Math.sin(t*3)*1.2;
  s+=figure(RX,FOOT,{shirt:sweaterOn?BLUE:'#fff',face:Object.assign({hair:'bun'},rf),pose:rp,t,rot:rrot});
  // --- you ---
  const lit=(k)=>!cv&&t>=k&&!(tm&&t<HAT1&&k===B4)&&!(tm&&(k===B3||k===B5));
  let yf,yp='point',yrot=0;
  if(cv)yf={eyes:'wide',brow:'angry',mouth:'o',look:-1,sweat:0};
  else if(t<B1){yf={eyes:'wide',brow:'angry',mouth:'talk',talk:.5+.5*Math.sin(t*26),look:-1};yrot=Math.sin(t*16)*1.6}
  else if(t<B2)yf={eyes:'narrow',brow:'angry',mouth:'flat',look:-1};
  else if(t<B3){yf={eyes:'wide',brow:'up',mouth:'o',look:0,lookY:1,sweat:1};yp='down'}
  else if(t<B6){yf={eyes:'wide',brow:'sad',mouth:'wavy',look:-1,lookY:.4,sweat:1};yp='down'}
  else if(t<B7){yf={eyes:'closed',brow:'flat',mouth:'smile'};yp='shrug'}
  else {yf={eyes:t<HAT0?'narrow':'open',brow:t<HAT0?'sus':'up',mouth:t<HAT0?'flat':'smirk',look:-1};yp='down'}
  const hatOn=!cv&&(t>=B4&&!(tm&&t<HAT1)),hatC=lit(B4)?BLUE:'#fff';
  const youHat=cv?'#fff':(tm?(t>=HAT1?BLUE:null):hatC);
  s+=figure(YX,FOOT,{shirt:'#fff',face:Object.assign({hair:'short'},yf),pose:yp,rot:yrot,
    hat:youHat,scarf:cv?'#fff':(tm?null:(lit(B5)?BLUE:'#fff')),socks:cv?'#fff':(tm?'#fff':(lit(B3)?BLUE:'#fff'))});
  // halos on the lit items
  if(!cv&&t<B6){s+=halo(YX,FOOT-16,105,t-B3)+halo(YX,FOOT-(434-50)*1.15,100,t-B4)+halo(YX+10,FOOT-(434-170)*1.15,105,t-B5)}
  // tomorrow: the sweater flies off the hanger onto the roommate; the beanie drops onto you
  if(tm&&t>=FLY0&&t<FLY1){const k=inOut(clamp((t-FLY0)/(FLY1-FLY0))),x=770+(RX-770)*k,y=250+(FOOT-230-250)*k-Math.sin(k*Math.PI)*170;
    s+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(-k*360).toFixed(1)})"><path d="M-42 -50 L-18 -58 Q0 -46 18 -58 L42 -50 L54 16 L36 16 L34 -24 V50 H-34 V-24 L-36 16 L-54 16Z" fill="${BLUE}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`}
  if(tm&&t>=HAT0&&t<HAT1){const k=outCubic(clamp((t-HAT0)/(HAT1-HAT0)));s+=`<g transform="translate(${YX} ${(FOOT-260*(1-k)).toFixed(1)}) scale(1.15) translate(-75 -434)">${hatSVG(BLUE)}</g>`}
  return s+`</svg>`}
const PANEL=`left:90px;top:712px;width:900px;height:680px;border-radius:40px;overflow:hidden;background:${WALL}`;

/* ---------- COVER (black, light panel): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(400,'הסוודר שלכם.','#fff',124)}${hl(540,'לא עליכם.',BLUE,124)}
  <div style="position:absolute;${PANEL}">${roomSVG(0,1)}</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'הסוודר שלכם. לא עליכם.'};

bg(INK,0,E0);bg('#fff',E0,DUR);
const room=$(PANEL);let last='';
at(room,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const s=roomSVG(Math.round(t*30)/30,0);if(s!==last){room.innerHTML=s;last=s}}});

/* ---------- hook + beats ---------- */
const bl=(x)=>`<span style="color:${BLUE}">${x}</span>`;
caption(400,['״זה הסוודר'],COVER_END,P0,{fs:120,c:'#fff',fo:.06,sfx:'thud'});
caption(540,['שלי!״'],COVER_END+.2,P0,{fs:128,c:BLUE,fo:.06,sfx:'pop2',anim:'stamp'});
caption(375,['״רק לרגע. היה קר.״'],B1,B2,{fs:96,fo:.06});
caption(375,['רגע. ומה עליכם?'],B2,B3,{fs:100,fo:.06,sfx:'swish'});
caption(375,[`הגרביים? ${bl('שלהם.')}`],B3,B4,{fs:100,fo:.06,sfx:'pin'});
caption(400,[`הכובע? ${bl('שלהם.')}`],B4,B5,{fs:116,fo:.06,sfx:'pin'});
caption(400,[`והצעיף? ${bl('גם.')}`],B5,B6,{fs:116,fo:.06,sfx:'pin'});
caption(400,['טוב.'],B6,B7,{fs:124,fo:.06});
caption(540,['תיקו.'],B6+.35,B7,{fs:128,c:BLUE,fo:.06,sfx:'pop2',anim:'stamp'});
caption(400,['מחר בבוקר.'],B7,E0,{fs:116,fo:0});
caption(540,['…שוב.'],FLY1,E0,{fs:128,c:BLUE,fo:0,sfx:'pop2',anim:'stamp'});

/* ---------- sounds ---------- */
[0.9,1.15].forEach(x=>ev(x,'boing',.35));
ev(B3+.02,'ding',.6);ev(B4+.02,'ding',.6);ev(B5+.02,'ding',.6);
ev(B6+.1,'dun',.5);
ev(B7,'whoosh2',.35);ev(FLY0,'whoosh',.5);ev(FLY1,'thud',.7);ev(HAT1,'pop',.8);
ev(E0,'whoosh2',.3);

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:120px;top:0;width:840px;height:206px;border-radius:56px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="font:600 90px/1.02 F;color:${INK};white-space:nowrap">שלחו למי שלובשים</div><div class="w" style="font:600 90px/1.02 F;color:${BLUE};white-space:nowrap">לכם את הארון.</div></div>`;
const pr=$(`left:0;top:496px;width:1080px;height:206px;z-index:9`,promptHTML);
at(pr,P0,P1,{dy:40,s0:.85,fo:.1,sfx:'pop2'});
const pr2=$(`left:0;top:820px;width:1080px;height:206px;z-index:9`,promptHTML);
at(pr2,E0+.12,DUR,{dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:1.4,text:'שלחו למי שלובשים לכם את הארון.'};

at($(`left:0;top:1800px;width:1080px;text-align:center;font:500 38px/1.2 R;color:${GREY};white-space:nowrap`,'<span class="w">הדמויות והמצבים בדיוניים</span>'),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B3,outro:E0};
window.AUDIO={dur:DUR,seed:1091,sections:[[0,B3,'FC',.09,0,1],[B3,B6,'DET',.08,1,0],[B6,DUR,'CG',.09,1,1]],ticks:[0.4,1.4]};
window.STRETCH=1.0;
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
