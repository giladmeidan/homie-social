// Reel H68 (1068) — Roommate moment · style A (illustrated) · unvoiced, loops. Idea L15 cut to one moment:
// the first morning in the new shared flat. At the building door with a new bunch of five near-identical keys,
// every key goes in, will not turn, comes out. The clock chip runs 08:52 -> 08:58. Then you lean on the door
// in despair and it swings open: it was never locked. Inside, a note from the roommate: "הדלת לא ננעלת. / נ׳".
// Loop: tomorrow, 08:52, key 1 again.
// Cover (white): "חמישה מפתחות. / איזה זה?" + the building door with a key in the lock, the bunch hanging, all five
// keys struck on the chip row, clock 08:57, you sweating.
// Prompt pill "תייגו את מי / שעוד מנסים מפתחות." at 1.4 s, returns on the brand ending.
const DUR=10.4;
const COVER_END=0.4,P0=1.4,P1=4.4,E0=9.4;
const TRY=[0.45,1.4,2.2,2.9,3.6];          // key i goes in at TRY[i]
const FR0=4.4,LEAN=5.55,OPEN=5.9,LOOP=7.75;
const SCENES=[['a',0,FR0],['b',FR0,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C',LINEC='#D6DEEA',WALL='#F4F6FA',FACADE='#E9EDF3';

/* ---------- small static wordmark (ink on white), frame 0 until the brand ending ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(smallWM,0,E0,{anim:'none',fo:0});

/* ---------- story state ---------- */
const CLOCK=[[0,'08:52'],[1.4,'08:53'],[2.2,'08:54'],[2.9,'08:55'],[3.6,'08:56'],[FR0,'08:57'],[5.0,'08:58'],[LOOP,'08:52']];
const clock=t=>{let c='08:52';for(const [ct,v] of CLOCK)if(ct<=t)c=v;return c};
const activeKey=t=>{if(t>=LOOP)return 0;if(t>=FR0)return 4;let k=0;TRY.forEach((tt,i)=>{if(t>=tt)k=i});return k};
const triedCount=t=>{if(t>=LOOP)return 0;if(t>=FR0)return 5;let n=0;TRY.forEach((tt,i)=>{if(t>=tt+0.55)n=i+1});return n};

/* ---------- drawing ---------- */
const keyShape=(c=INK,blade=72)=>`<circle cx="0" cy="0" r="20" fill="#fff" stroke="${c}" stroke-width="8"/><circle cx="0" cy="0" r="6" fill="${c}"/>
  <path d="M-20 0 H-${20+blade} M-${12+blade} 0 V14 M-${blade-6} 0 V11 M-${blade-22} 0 V15" stroke="${c}" stroke-width="9" stroke-linecap="round"/>`;
function keyRow(t,cv){const n=cv?5:triedCount(t),act=cv?-1:activeKey(t);let s='';
  for(let i=0;i<5;i++){const x=46+i*42,y=150;const dead=i<n;const on=i===act&&!dead&&t<OPEN;
    s+=`<g transform="translate(${x} ${y}) rotate(-90) scale(.42)">${keyShape(dead?'#B8BEC8':(on?BLUE:INK),60)}</g>`;
    if(dead)s+=`<path d="M${x-17} ${y-30} L${x+17} ${y+30}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`}
  return s}
// the door: x 250..560, y 80..740; lock at (322,470); hinge on the right
function doorSVG(open){const W=310*(1-0.82*open);const x0=560-W;
  let s=`<rect x="${x0}" y="80" width="${W}" height="660" fill="#fff" stroke="${INK}" stroke-width="8"/>`;
  if(open<0.55){const k=W/310;
    s+=`<rect x="${x0+40*k}" y="120" width="${230*k}" height="290" rx="6" fill="${PALE}" stroke="${INK}" stroke-width="6"/>
        <path d="M${x0+155*k} 120 V410 M${x0+40*k} 265 H${x0+270*k}" stroke="${INK}" stroke-width="5"/>
        <rect x="${x0+32*k}" y="436" width="${88*k}" height="22" rx="11" fill="${INK}"/>
        <circle cx="${x0+72*k}" cy="490" r="19" fill="#fff" stroke="${INK}" stroke-width="7"/><rect x="${x0+69*k}" y="480" width="6" height="20" fill="${INK}"/>`}
  else s+=`<path d="M${x0+W/2} 120 V700" stroke="${INK}" stroke-width="4" opacity=".4"/>`;
  return s}
function lobbySVG(t){const note=t>=OPEN+0.45;
  let s=`<rect x="250" y="80" width="310" height="660" fill="${SOFT}"/>
   <path d="M250 640 H330 V590 H410 V540 H490 V490 H560" fill="none" stroke="${INK}" stroke-width="6"/>
   <rect x="300" y="170" width="170" height="120" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/>
   <path d="M300 230 H470 M357 170 V290 M413 170 V290" stroke="${INK}" stroke-width="4"/>`;
  if(note){const e=outBack(clamp((t-OPEN-0.45)/.35));
    s+=`<g transform="translate(282 330) scale(${e.toFixed(3)}) rotate(-4)"><rect x="0" y="0" width="196" height="120" fill="#fff" stroke="${INK}" stroke-width="5"/>
      <rect x="70" y="-12" width="60" height="22" fill="${PALE}" opacity=".9"/>
      <text x="98" y="50" text-anchor="middle" font-family="R" font-weight="700" font-size="26" fill="${INK}">הדלת לא ננעלת.</text>
      <text x="100" y="92" text-anchor="middle" font-family="F" font-weight="600" font-size="34" fill="${BLUE}">נ׳</text></g>`}
  return s}
function bunchSVG(t,cv){const act=cv?4:activeKey(t);
  // insertion + jiggle of the active key
  let ins=1,jig=0;
  if(!cv){if(t<FR0&&t<LOOP){const tt=TRY[act];ins=outCubic(clamp((t-tt)/.15));const out=clamp((t-(tt+0.55))/.12);ins*=1-out;jig=Math.sin((t-tt)*38)*9*clamp((t-tt-.1)/.1)*(1-out)}
    else if(t<LEAN){jig=Math.sin(t*46)*14}
    else if(t>=LOOP){const tt=LOOP+.35;ins=outCubic(clamp((t-tt)/.15));jig=Math.sin((t-tt)*38)*9*clamp((t-tt-.1)/.1)}}
  else jig=8;
  const kx=322+(1-ins)*70,ky=490;
  let s=`<g transform="translate(${(kx+82).toFixed(1)} ${ky}) rotate(${jig.toFixed(1)}) scale(1.3)">`;
  // the other four keys dangling from the ring (ring centred 34 px right of the active key's head)
  for(let i=0;i<5;i++){if(i===act)continue;const j=[0,1,2,3,4].filter(k=>k!==act).indexOf(i);const ang=70+j*18+Math.sin(t*9+j)*4*(cv?0:1);
    s+=`<g transform="translate(34 8) rotate(${ang.toFixed(1)}) translate(70 0)">${keyShape(INK,58)}</g>`}
  s+=`<circle cx="34" cy="8" r="28" fill="none" stroke="${GREY}" stroke-width="7"/>`;
  s+=`<g transform="translate(0 0)">${keyShape(BLUE,72)}</g></g>`;
  return s}
function panelSVG(t,cv){const T=cv?FR0+.3:t;
  const open=cv?0:(T>=LOOP?0:clamp((T-OPEN)/.35));
  let s=`<svg viewBox="0 0 960 780" width="960" height="780" style="overflow:visible;display:block">
    <rect x="0" y="0" width="960" height="780" rx="40" fill="${FACADE}"/>
    <line x1="20" y1="740" x2="940" y2="740" stroke="${INK}" stroke-width="6"/>
    <rect x="236" y="66" width="338" height="674" fill="none" stroke="${INK}" stroke-width="8"/>
    <rect x="370" y="20" width="70" height="40" rx="8" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <text x="405" y="51" text-anchor="middle" font-family="R" font-weight="700" font-size="30" fill="${INK}">12</text>
    <rect x="120" y="330" width="80" height="190" rx="12" fill="#fff" stroke="${INK}" stroke-width="6"/>
    ${[0,1,2,3,4,5].map(i=>`<circle cx="${143+(i%2)*34}" cy="${372+Math.floor(i/2)*44}" r="10" fill="${i===3?BLUE:'#fff'}" stroke="${INK}" stroke-width="4"/>`).join('')}`;
  if(open>0)s+=lobbySVG(T);
  s+=doorSVG(open);
  // clock chip + key row (top left)
  const day=(!cv&&T>=LOOP)?'מחר · ':'';
  s+=`<rect x="30" y="28" width="${day?300:210}" height="72" rx="36" fill="${BLUE}"/><text x="${day?180:135}" y="78" text-anchor="middle" font-family="F" font-weight="600" font-size="44" fill="#fff">${day}${cv?'08:57':clock(T)}</text>`;
  if(open<0.05)s+=keyRow(T,cv);
  // you
  let cx=600,cy=432,rot=0,face;
  if(cv)face={eyes:'wide',brow:'up',mouth:'wavy',sweat:true,look:-1,lookY:1};
  else if(T>=LOOP)face={eyes:'narrow',brow:'flat',mouth:'flat',look:-1,lookY:1};
  else if(T<TRY[2])face={eyes:'open',brow:'flat',mouth:'smile',look:-1,lookY:1};
  else if(T<FR0)face={eyes:'open',brow:'up',mouth:'flat',sweat:T>=TRY[3],look:-1,lookY:1};
  else if(T<LEAN)face={eyes:'wide',brow:'up',mouth:'wavy',sweat:true,look:-1,lookY:1};
  else if(T<OPEN+.25)face={eyes:'shut',brow:'sad',mouth:'frown',sweat:true,look:-1};
  else face={eyes:'wide',brow:'up',mouth:'o',look:-1,lookY:0};
  if(!cv&&T>=LEAN&&T<LOOP){const a=outCubic(clamp((T-LEAN)/.35)),b=outCubic(clamp((T-OPEN)/.45));cx=600-80*a-150*b;rot=-10*a*(1-b)+6*b}
  const bob=(!cv&&T<FR0)?-Math.abs(Math.sin(T*5))*5:0;
  const holding=cv||T<LEAN||T>=LOOP;
  if(holding){// the arm from your shoulder to the bunch
    s+=`<path d="M${cx+40} ${cy+214} Q${cx-60} ${cy+120} 452 512" fill="none" stroke="${INK}" stroke-width="46" stroke-linecap="round"/>
        <path d="M${cx+40} ${cy+214} Q${cx-60} ${cy+120} 452 512" fill="none" stroke="${BLUE}" stroke-width="32" stroke-linecap="round"/>`}
  s+=`<g transform="translate(${cx.toFixed(1)} ${(cy+bob).toFixed(1)}) rotate(${rot.toFixed(1)} 120 300)">${charSVG(Object.assign({w:240,hair:'side',shirt:BLUE},face))}</g>`;
  if(holding){s+=bunchSVG(T,cv);s+=`<circle cx="452" cy="512" r="30" fill="#fff" stroke="${INK}" stroke-width="7"/>`}
  return s+`</svg>`}

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const PANEL_CSS=`left:98px;top:752px;width:960px;height:780px;transform:scale(0.92);transform-origin:0 0`;
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  <div style="position:absolute;left:0;top:280px;width:1080px;display:flex;justify-content:center">${WORDMARK.replace('<svg ','<svg style="width:200px;height:auto" ')}</div>
  ${hl(410,'חמישה מפתחות.',INK,116)}${hl(545,'איזה זה?',BLUE,124)}
  <div style="position:absolute;${PANEL_CSS}">${panelSVG(0,1)}</div>
  <div class="w" style="position:absolute;left:0;top:1800px;width:1080px;text-align:center;font:500 38px/1.2 R;color:${GREY}">הדמויות והמצבים בדיוניים</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'חמישה מפתחות. איזה זה?'};

bg('#fff',0,DUR);

/* ---------- the live scene ---------- */
const roomBox=$(`left:0;top:0;width:1080px;height:1920px`);const room=$(PANEL_CSS,'',roomBox);let lastR='';
at(roomBox,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const tt=Math.round(t*30)/30;const s=panelSVG(tt,0);if(s!==lastR){room.innerHTML=s;lastR=s}}});

/* ---------- hook + beats ---------- */
caption(400,['מפתח 1.'],COVER_END,P0,{fs:112,c:INK,fo:.06,sfx:'swish'});
caption(525,['לא מסתובב.'],COVER_END+.15,P0,{fs:116,c:BLUE,fo:.06});
caption(400,[`מפתח 2. <span style="color:${BLUE}">לא.</span>`],TRY[1],TRY[2],{fs:104,c:INK,fo:.04});
caption(400,[`מפתח 3. <span style="color:${BLUE}">לא.</span>`],TRY[2],TRY[3],{fs:104,c:INK,fo:.04});
caption(400,[`מפתח 4. <span style="color:${BLUE}">לא.</span>`],TRY[3],TRY[4],{fs:104,c:INK,fo:.04});
caption(400,[`מפתח 5. <span style="color:${BLUE}">…לא.</span>`],TRY[4],P1,{fs:104,c:INK,fo:.06});
caption(400,['08:58.'],FR0,LEAN,{fs:108,c:INK,fo:.06,sfx:'swish'});
caption(525,['מתחילים מהתחלה?'],FR0+.2,LEAN,{fs:102,c:BLUE,fo:.06});
caption(400,['הדלת?'],OPEN+.15,LOOP,{fs:112,c:INK,fo:.06,sfx:'swish'});
caption(525,['פתוחה. כל הזמן.'],OPEN+.45,LOOP,{fs:112,c:BLUE,fo:.06,anim:'stamp',sfx:'boing'});
caption(400,['מחר, 08:52:'],LOOP,E0,{fs:108,c:INK,fo:.06,sfx:'swish'});
caption(525,['שוב מפתח 1.'],LOOP+.3,E0,{fs:116,c:BLUE,fo:.06});

/* ---------- sounds ---------- */
ev(0.42,'whoosh2',.3);
TRY.forEach(tt=>{ev(tt,'pin',1);ev(tt+.2,'pop',.6);ev(tt+.42,'pop',.6);ev(tt+.55,'swish',.35)});
for(let i=0;i<6;i++)ev(FR0+.1+i*.18,'pop',.7);
ev(LEAN+.2,'thud',.8);
ev(OPEN,'whoosh',.8);
ev(OPEN+.5,'pin',1.2);
ev(LOOP+.35,'pin',1);ev(LOOP+.6,'pop',.6);
ev(E0,'whoosh2',.3);

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:60px;top:0;width:960px;height:220px;border-radius:56px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="font:600 90px/1.05 F;color:${INK};white-space:nowrap">תייגו את מי</div><div class="w" style="font:600 90px/1.05 F;color:${BLUE};white-space:nowrap">שעוד מנסים מפתחות.</div></div>`;
const pr=$(`left:0;top:528px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr,P0,P1,{dy:40,s0:.85,fo:.15,sfx:'pop2'});
const pr2=$(`left:0;top:820px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr2,E0+.15,DUR,{dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:1.4,text:'תייגו את מי שעוד מנסים מפתחות.'};

at($(`left:0;top:1800px;width:1080px;text-align:center;font:500 38px/1.2 R;color:${GREY};white-space:nowrap`,'<span class="w">הדמויות והמצבים בדיוניים</span>'),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:OPEN,outro:E0};
window.AUDIO={dur:DUR,seed:1068,sections:[[0,FR0,'CG',.08,0,1],[FR0,DUR,'FC',.09,1,0]],ticks:[0.4,1.4]};
window.STRETCH=1.0;
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
