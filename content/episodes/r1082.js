// Reel H82 (1082) — Roommate moment · style A (illustrated) · unvoiced, loops. Idea L19 cut to one evening:
// the kitchen bin is full and nobody takes it out. Everyone adds one more thing on top, carefully, like jenga:
// 19:00 a pizza box, 21:00 a bottle. 23:00 it is your turn, with the smallest thing there is, one tea bag,
// and the whole tower falls. The roommates walk in and look at you: "נפל אצלכם? / אתם מורידים." Loop: tomorrow,
// 19:00, a fresh bag and the first cup lands again.
// Cover (white): "מי מוריד / את הזבל?" + the wall panel: the bin with the swaying tower, your hand hovering with the tea bag.
// Prompt pill "תייגו את מי / שרק לוחצים למטה." at 1.4 s, returns on the brand ending.
const DUR=10.4;
const COVER_END=0.4,P0=1.4,P1=4.4,B1=1.4,B2=2.6,B3=3.8,B4=5.0,B5=6.6,B6=8.2,E0=9.4;
const SCENES=[['a',0,B4],['b',B4,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C',LINEC='#D6DEEA',WALL='#F1F4F9';

/* ---------- small static wordmark, frame 0 until the brand ending (ink on white) ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(smallWM,0,E0,{anim:'none',fo:0});

/* ---------- the tower (demo, drawn only) ---------- */
// stacked bottom to top above the bag; each: born (landing time), hand colour, height
const DROP=[
  {k:'carton',born:-9,h:64},
  {k:'cup',born:0.62,h:72,sleeve:INK},
  {k:'pizza',born:1.75,h:38,sleeve:'#fff'},
  {k:'bottle',born:2.95,h:124,sleeve:INK},
  {k:'tea',born:5.1,h:46,sleeve:BLUE}];
const COL=5.32;                     // the collapse
const LOOP_CUP=8.75;                // tomorrow: the first cup again
const BASEY=510;                    // top of the bag bulge
const FLOOR=740;
const TARGET={carton:[250,-8],cup:[350,88],pizza:[110,-24],bottle:[880,90],tea:[742,0]};
function itemSVG(k){switch(k){
  case 'carton':return `<rect x="-78" y="-64" width="156" height="64" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="-78" y="-42" width="156" height="18" fill="${BLUE}"/><path d="M78 -64 L104 -32 L78 0Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M-70 -64 Q-96 -40 -84 -6 Q-74 -30 -60 -60Z" fill="${PALE}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  case 'cup':return `<path d="M-40 -64 L40 -64 L32 0 L-32 0Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="-46" y="-74" width="92" height="14" rx="5" fill="${BLUE}" stroke="${INK}" stroke-width="5"/><line x1="-28" y1="-30" x2="28" y2="-30" stroke="${LINEC}" stroke-width="5"/>`;
  case 'pizza':return `<rect x="-125" y="-38" width="250" height="38" rx="6" fill="#fff" stroke="${INK}" stroke-width="6"/><line x1="-118" y1="-20" x2="118" y2="-20" stroke="${LINEC}" stroke-width="4"/><circle cx="70" cy="-19" r="10" fill="${BLUE}"/>`;
  case 'bottle':return `<g transform="scale(.75)"><rect x="-24" y="-122" width="48" height="122" rx="14" fill="${PALE}" stroke="${INK}" stroke-width="6"/><rect x="-13" y="-150" width="26" height="32" rx="6" fill="${PALE}" stroke="${INK}" stroke-width="5"/><rect x="-16" y="-166" width="32" height="18" rx="4" fill="${BLUE}" stroke="${INK}" stroke-width="5"/><rect x="-24" y="-80" width="48" height="30" fill="#fff" stroke="${INK}" stroke-width="4"/></g>`;
  case 'tea':return `<rect x="-20" y="-46" width="40" height="46" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/><line x1="0" y1="-46" x2="0" y2="-86" stroke="${INK}" stroke-width="3"/><rect x="-12" y="-104" width="24" height="20" rx="3" fill="${BLUE}" stroke="${INK}" stroke-width="4"/>`;}}
function handSVG(x,y,sleeve){   // a hand coming down from the top edge, fingertips at (x,y)
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><rect x="-34" y="${(-y-60).toFixed(1)}" width="68" height="${Math.max(0,y+20).toFixed(1)}" rx="18" fill="${sleeve}" stroke="${INK}" stroke-width="6"/>
    <ellipse cx="0" cy="-26" rx="32" ry="30" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M-14 -4 V8 M0 -2 V12 M14 -4 V8" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>`}
const nowItems=t=>DROP.filter(d=>t>=d.born);
function sway(t){let a=0;const n=nowItems(t).length;a+=Math.sin(t*2.6)*(0.4+0.45*n);
  for(const d of DROP){const k=t-d.born;if(k>=0&&k<2)a+=Math.exp(-k*2.6)*Math.sin(k*15)*4.5}
  if(t>=0.75&&t<1.15)a+=Math.sin((t-.75)*30)*3;           // the press-down
  if(t>=B3&&t<B4)a+=Math.sin(t*9)*(t-B3)*1.4;             // the wait before your turn
  return a}
function towerSVG(t){   // nested groups: every level bends on the one under it
  const list=nowItems(t);const ang=sway(t);let s='';
  const press=(t>=0.75&&t<1.15)?Math.sin((t-.75)/.4*Math.PI)*10:0;
  for(let i=list.length-1;i>=0;i--){const d=list[i];const a=t-d.born;let dy=0;
    if(a>=0&&a<.3)dy=-(1-outBack(clamp(a/.3)))*200;
    const lift=i===0?0:list[i-1].h;
    s=`<g transform="translate(0 ${(-lift+dy+(d.k==='cup'?press:0)).toFixed(1)}) rotate(${(ang*(0.35+i*0.12)).toFixed(2)})">${itemSVG(d.k)}${s}</g>`}
  return `<g transform="translate(480 ${BASEY})">${s}</g>`}
// flying apart after the collapse
function stackPos(k){let y=BASEY;for(const d of DROP){if(d.k===k)return y;y-=d.h}return y}
function fallSVG(t){let s='';DROP.forEach((d,i)=>{const p=clamp((t-COL-i*0.05)/0.62);const e=outCubic(p);
    const [tx,rot]=TARGET[d.k];const sy=stackPos(d.k),ty=d.k==='tea'?512:FLOOR;
    const x=480+(tx-480)*e,y=sy+(ty-sy)*e-Math.sin(p*Math.PI)*(160-i*14);
    const b=p>=1?Math.abs(Math.sin((t-COL-.62-i*.05)*12))*Math.exp(-(t-COL-.62)*5)*14:0;
    s+=`<g transform="translate(${x.toFixed(1)} ${(y-b).toFixed(1)}) rotate(${(rot*e+(1-e)*sway(COL)).toFixed(1)})">${itemSVG(d.k)}</g>`});return s}
function clock(t,cv){if(cv)return '23:00';if(t>=B6)return 'מחר 19:00';if(t>=COL)return '23:01';if(t>=B3)return '23:00';if(t>=B2)return '21:00';if(t>=B1)return '19:00';return '18:40'}
function panelSVG(t,cv){
  let s=`<svg viewBox="0 0 960 780" width="960" height="780" style="overflow:visible;display:block">
    <defs><clipPath id="pc"><rect x="0" y="0" width="960" height="780" rx="40"/></clipPath></defs><rect x="0" y="0" width="960" height="780" rx="40" fill="${WALL}"/><g clip-path="url(#pc)">
    <line x1="20" y1="${FLOOR}" x2="940" y2="${FLOOR}" stroke="${INK}" stroke-width="6"/>`;
  // kitchen tiles behind
  for(let r=0;r<3;r++)for(let c=0;c<8;c++)s+=`<rect x="${120+c*92}" y="${150+r*70}" width="86" height="64" rx="8" fill="none" stroke="${LINEC}" stroke-width="4"/>`;
  // the bin: lid open behind, body, pedal
  s+=`<g transform="translate(372 542) rotate(-62)"><rect x="0" y="-16" width="226" height="22" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/></g>
      <path d="M370 540 L590 540 L570 ${FLOOR} L390 ${FLOOR}Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
      <rect x="440" y="604" width="80" height="14" rx="7" fill="${BLUE}"/>
      <rect x="452" y="${FLOOR-14}" width="56" height="14" rx="5" fill="${INK}"/>`;
  const fresh=!cv&&t>=B6;
  // the bag in the bin
  if(fresh)s+=`<path d="M380 540 Q480 556 580 540" fill="none" stroke="${INK}" stroke-width="5"/><path d="M380 540 L366 526 M580 540 L594 526" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  else s+=`<path d="M374 542 Q392 494 480 ${BASEY} Q568 494 586 542Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M450 528 l14 -10 M500 524 l12 8" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  // the roommates (after the collapse, from the left)
  if(!cv&&t>=B5-.35&&t<B6){const e=outBack(clamp((t-(B5-.35))/.45));const ox=-330+e*330;
    s+=`<g transform="translate(${(ox+6).toFixed(1)} 520)">${charSVG({w:160,hair:'curly',shirt:'#fff',eyes:'narrow',brow:'sus',mouth:'flat',look:1})}</g>
        <g transform="translate(${(ox+150).toFixed(1)} 534)">${charSVG({w:148,hair:'long',shirt:INK,eyes:'open',brow:'up',mouth:'flat',look:1})}</g>`}
  // you (right of the bin)
  let face;
  if(cv)face={eyes:'wide',brow:'up',mouth:'o',sweat:true,look:-1,lookY:-1};
  else if(t<B3)face={eyes:'open',brow:'flat',mouth:'flat',look:-1,lookY:-1};
  else if(t<COL)face={eyes:'wide',brow:'up',mouth:'o',sweat:true,look:-1,lookY:-1};
  else if(t<B5)face={eyes:'shut',brow:'sad',mouth:'wavy',sweat:true,look:0,lookY:0};
  else if(t<B6)face={eyes:'wide',brow:'sad',mouth:'flat',sweat:true,look:-1,lookY:0};
  else face={eyes:'narrow',brow:'sus',mouth:'flat',look:-1,lookY:-1};
  const yb=(!cv&&t<B3)?-Math.abs(Math.sin(t*5))*6:0;
  s+=`<g transform="translate(640 ${(470+yb).toFixed(1)})">${charSVG(Object.assign({w:200,hair:'side',shirt:BLUE},face))}</g>`;
  // the tower, or the mess
  if(cv)s+=towerSVG(4.75);
  else if(t<COL)s+=towerSVG(t);
  else if(t<B6)s+=fallSVG(t);
  else{const a=t-LOOP_CUP;if(a>=0){const dy=a<.3?-(1-outBack(clamp(a/.3)))*200:0;
      s+=`<g transform="translate(480 ${(548+dy).toFixed(1)}) rotate(${(Math.exp(-a*3)*Math.sin(a*15)*6).toFixed(1)})">${itemSVG('cup')}</g>`}}
  // hands from the top edge
  const TT=cv?4.75:t;
  const handFor=(d)=>{const land=d.born;let y=null,x=480;
    if(d.k==='tea'){const top=stackPos('tea')-104-30;   // hovering above the bottle
      if(TT>=B3&&TT<land+.5){const inE=outCubic(clamp((TT-B3)/.3));const out=clamp((TT-land-.1)/.35);
        y=-40+(top+40)*inE-out*(top+120);x=480+Math.sin(TT*14)*(TT<land?5:0)+sway(TT)*1.6}
      if(y!==null&&TT<land){const bag=`<g transform="translate(${x.toFixed(1)} ${(y+104+44).toFixed(1)})">${itemSVG('tea')}</g>`;return bag+handSVG(x,y,d.sleeve)}
      return y!==null?handSVG(x,y,d.sleeve):''}
    const a0=land-.3,a1=land+(d.k==='cup'?.6:.25),a2=a1+.3;if(TT<a0||TT>=a2)return '';
    const top=stackPos(d.k)-d.h-6;
    if(TT<land)y=-40+(top+40)*outCubic(clamp((TT-a0)/.25));else if(TT<a1)y=top+((d.k==='cup'&&TT>=.75&&TT<1.15)?Math.sin((TT-.75)/.4*Math.PI)*10:0);else y=top-(top+140)*clamp((TT-a1)/.3);
    let carry='';if(TT<land)carry=`<g transform="translate(${x} ${(y+d.h+6).toFixed(1)})">${itemSVG(d.k)}</g>`;
    return carry+handSVG(x,y,d.sleeve)};
  let hs='';if(cv||t<COL+.6)for(const d of DROP)if(d.sleeve&&(cv?d.k==='tea':true))hs+=handFor(d);
  if(!cv&&t>=LOOP_CUP-.3&&t<LOOP_CUP+.6){const y0=548-72-6;const y=t<LOOP_CUP?-40+(y0+40)*outCubic(clamp((t-(LOOP_CUP-.3))/.25)):y0-(y0+140)*clamp((t-LOOP_CUP-.25)/.3);
    if(t<LOOP_CUP)hs+=`<g transform="translate(480 ${(y+78).toFixed(1)})">${itemSVG('cup')}</g>`;hs+=handSVG(480,y,INK)}
  // clock chip
  const ck=clock(t,cv);const cw=ck.length>5?270:190;
  s+=`<rect x="30" y="28" width="${cw}" height="72" rx="36" fill="${BLUE}"/><text x="${30+cw/2}" y="78" text-anchor="middle" font-family="F" font-weight="600" font-size="44" fill="#fff">${ck}</text>`;
  return s+`</g>${hs}</svg>`}

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const PANEL_CSS=`left:84px;top:756px;width:960px;height:780px;transform:scale(0.95);transform-origin:0 0`;
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(400,'מי מוריד',INK,118)}${hl(530,'את הזבל?',BLUE,118)}
  <div style="position:absolute;${PANEL_CSS}">${panelSVG(0,1)}</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'מי מוריד את הזבל?'};

bg('#fff',0,DUR);

/* ---------- the live scene ---------- */
const roomBox=$(`left:0;top:0;width:1080px;height:1920px`);const room=$(PANEL_CSS,'',roomBox);let lastR='';
at(roomBox,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const tt=Math.round(t*30)/30;const s=panelSVG(tt,0);if(s!==lastR){room.innerHTML=s;lastR=s}}});

/* ---------- hook + beats ---------- */
caption(400,['״עוד משהו'],COVER_END,P0,{fs:112,c:INK,fo:.06,sfx:'swish'});
caption(525,['נכנס.״'],COVER_END,P0,{fs:112,c:BLUE,fo:.06});
caption(400,[`19:00. <span style="color:${BLUE}">קופסת פיצה.</span>`],B1,B2,{fs:100,c:INK,fo:.06});
caption(400,[`21:00. <span style="color:${BLUE}">בקבוק.</span>`],B2,B3,{fs:100,c:INK,fo:.06,sfx:'swish'});
caption(400,[`23:00. <span style="color:${BLUE}">תורכם.</span>`],B3,B4,{fs:104,c:INK,fo:.06,sfx:'swish'});
caption(400,['שקית תה אחת.'],B4,B5,{fs:108,c:INK,fo:.06,sfx:'swish'});
caption(525,['והכול נופל.'],COL,B5,{fs:112,c:BLUE,fo:.06,anim:'stamp',sfx:'pop2'});
caption(400,['נפל אצלכם?'],B5,B6,{fs:108,c:INK,fo:.06,sfx:'swish'});
caption(525,['אתם מורידים.'],B5+.3,B6,{fs:112,c:BLUE,fo:.06,anim:'stamp',sfx:'boing'});
caption(400,['מחר, 19:00.'],B6,E0,{fs:108,c:INK,fo:.06,sfx:'whoosh2'});
caption(525,['גביע ראשון.'],LOOP_CUP,E0,{fs:112,c:BLUE,fo:.06});

/* ---------- sounds ---------- */
ev(0.42,'whoosh2',.3);
DROP.forEach(d=>{if(d.born>0)ev(d.born,'thud',.7)});
ev(0.8,'pin',.8);
ev(B3+.1,'whoosh',.4);
ev(COL,'dun',.8);for(let i=0;i<5;i++)ev(COL+.6+i*.12,'thud',.35);
ev(B5-.3,'whoosh2',.4);
ev(LOOP_CUP,'thud',.7);
ev(E0,'whoosh2',.3);

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:90px;top:0;width:900px;height:220px;border-radius:56px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="font:600 90px/1.05 F;color:${INK};white-space:nowrap">תייגו את מי</div><div class="w" style="font:600 90px/1.05 F;color:${BLUE};white-space:nowrap">שרק לוחצים למטה.</div></div>`;
const pr=$(`left:0;top:528px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr,P0,P1,{dy:40,s0:.85,fo:.15,sfx:'pop2'});
const pr2=$(`left:0;top:820px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr2,E0+.15,DUR,{dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:1.4,text:'תייגו את מי שרק לוחצים למטה.'};

at($(`left:0;top:1800px;width:1080px;text-align:center;font:500 38px/1.2 R;color:${GREY};white-space:nowrap`,'<span class="w">הדמויות והמצבים בדיוניים</span>'),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:COL,outro:E0};
window.AUDIO={dur:DUR,seed:1082,sections:[[0,B4,'FC',.10,0,1],[B4,DUR,'MIN',.11,1,1]],ticks:[0.4,1.4]};
window.STRETCH=1.0;
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
