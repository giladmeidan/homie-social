// Reel H75 (1075) — Roommate moment · style A (illustrated) · unvoiced. Idea L16 cut to one moment:
// a pot of soup sits on the fridge's middle shelf with a blue tag "לכולם". Day 1, day 3, day 6: hands take everything
// else around it, the pot stays full. You swap the tag for "שלי. לא לגעת." Ten minutes later the door opens: the pot
// is empty, the lid off, a spoon inside. Punchline: "״לכולם״? אף אחד. / ״שלי״? כולם."
// Cover (black): "סיר ״לכולם״. / אף אחד לא נגע." + the open fridge on a light panel (the full pot with the blue tag,
// chip "יום 6", an almost empty top shelf) and you beside it, puzzled. Prompt pill "שלחו לשותפים / עם הסיר." at 1.4 s.
const DUR=10.4;
const COVER_END=0.4,P0=1.4,P1=4.6,B1=1.4,B2=2.5,B3=3.6,B4=4.6,SWAP0=5.0,SWAP1=5.3,B5=5.9,OPEN=6.25,B6=7.4,E0=9.4;
const SCENES=[['a',0,B4],['b',B4,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C',WALL='#F4F6FA';

/* ---------- small static wordmark, frame 0 until the brand ending (white on the cover, ink after) ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
let wmCol='';
at(smallWM,0,E0,{anim:'none',fo:0,up:(l,t)=>{const c=t<COVER_END?'#fff':INK;if(c!==wmCol){smallWM.querySelectorAll('path').forEach(p=>p.setAttribute('fill',c));wmCol=c}}});

/* ---------- the story (drawn only) ---------- */
const FLASH=[B2,B3,B5];                                   // the door closes and opens again (time jumps)
const DAY=[[0,'יום 1'],[B2,'יום 3'],[B3,'יום 6'],[B5,'+10 דק׳']];
const dayAt=t=>{let d='יום 1';for(const [dt,v] of DAY)if(dt<=t)d=v;return d};
// hands that take everything except the pot: [time the hand grabs, item id]
const TAKES=[[1.75,'yog'],[2.95,'bottle'],[4.05,'jar']];
const TAKE_IN=.32,TAKE_OUT=.36;

function armSVG(x,y,carry){            // a blue sleeve and a hand reaching in from the right
  let s=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
    <rect x="34" y="-22" width="420" height="44" rx="22" fill="${BLUE}" stroke="${INK}" stroke-width="5"/>
    <circle cx="24" cy="0" r="30" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  if(carry==='yog')s+=`<rect x="-6" y="-34" width="44" height="54" rx="8" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="-6" y="-34" width="44" height="14" fill="${BLUE}"/>`;
  if(carry==='bottle')s+=`<rect x="0" y="-70" width="32" height="96" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="6" y="-84" width="20" height="16" rx="4" fill="${INK}"/>`;
  if(carry==='jar')s+=`<rect x="-10" y="-30" width="62" height="58" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="-14" y="-42" width="70" height="16" rx="6" fill="${BLUE}"/>`;
  return s+`</g>`}

function potSVG(full,lidOff){            // the pot on the middle shelf (shelf line y=400)
  let s='';
  if(full){
    s+=`<rect x="282" y="300" width="196" height="96" rx="18" fill="#fff" stroke="${INK}" stroke-width="7"/>
        <path d="M282 326 H250 M478 326 H510" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
        <path d="M268 300 Q380 262 492 300Z" fill="${BLUE}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
        <rect x="364" y="262" width="32" height="18" rx="7" fill="${INK}"/>
        <path d="M300 352 H460" stroke="${PALE}" stroke-width="8"/>`;
  }else{
    // empty: the lid off (leaning on the right wall), the pot open, a spoon inside, a drip on the rim
    s+=`<ellipse cx="380" cy="300" rx="98" ry="16" fill="${SOFT}" stroke="${INK}" stroke-width="6"/>
        <rect x="282" y="300" width="196" height="96" rx="18" fill="#fff" stroke="${INK}" stroke-width="7"/>
        <ellipse cx="380" cy="302" rx="88" ry="11" fill="#E4E4E4"/>
        <path d="M282 326 H250 M478 326 H510" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
        <g transform="translate(418 300) rotate(28)"><rect x="-8" y="-118" width="16" height="122" rx="8" fill="${INK}"/><ellipse cx="0" cy="8" rx="20" ry="13" fill="${INK}"/></g>
        <path d="M300 306 q4 14 0 20" stroke="${BLUE}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    if(lidOff)s+=`<g transform="translate(548 340) rotate(-72)"><path d="M-56 0 Q0 -26 56 0Z" fill="${BLUE}" stroke="${INK}" stroke-width="6"/><rect x="-12" y="-28" width="24" height="12" rx="5" fill="${INK}"/></g>`;
  }
  return s}

function tagSVG(t,cv){                     // the tag on the middle shelf edge, flips from לכולם to שלי
  let mine=!cv&&t>=(SWAP0+SWAP1)/2,sx=1;
  if(!cv&&t>=SWAP0&&t<SWAP1){const k=(t-SWAP0)/(SWAP1-SWAP0);sx=Math.abs(Math.cos(k*Math.PI))}
  const rot=cv?-5:(t<B1?Math.sin(t*6)*10:t>=SWAP1&&t<SWAP1+.6?Math.sin((t-SWAP1)*14)*8*(1-(t-SWAP1)/.6):Math.sin(t*3)*3);
  let s=`<g transform="translate(380 404) rotate(${rot.toFixed(1)})"><path d="M0 0 V18" stroke="${INK}" stroke-width="4"/><g transform="scale(${sx.toFixed(3)} 1)">`;
  if(!mine)s+=`<rect x="-96" y="16" width="192" height="72" rx="14" fill="${BLUE}" stroke="${INK}" stroke-width="4"/>
        <text x="0" y="66" text-anchor="middle" font-family="F" font-weight="600" font-size="46" fill="#fff" direction="rtl">לכולם</text>`;
  else s+=`<rect x="-110" y="16" width="220" height="104" rx="14" fill="${INK}"/>
        <text x="0" y="62" text-anchor="middle" font-family="F" font-weight="600" font-size="40" fill="#fff" direction="rtl">שלי.</text>
        <text x="0" y="104" text-anchor="middle" font-family="F" font-weight="600" font-size="36" fill="#fff" direction="rtl">לא לגעת.</text>`;
  return s+`</g></g>`}

function fridgeSVG(o){const t=o.t,cv=!!o.cover;
  const gone=id=>cv?(id!=='lemon'):TAKES.some(([tt,i])=>i===id&&t>=tt);
  const dark=!cv&&FLASH.some(f=>t>=f-.07&&t<f+.1)||(!cv&&t>=B5&&t<OPEN);
  const slide=cv?1:outCubic(clamp((t-COVER_END)/.5));
  const empty=!cv&&t>=OPEN;
  let s=`<svg viewBox="0 0 760 620" width="760" height="620" style="overflow:visible;display:block">`;
  // the day chip above the fridge
  const day=cv?'יום 6':dayAt(t);
  s+=`<rect x="300" y="-58" width="160" height="56" rx="28" fill="${INK}"/><text x="380" y="-18" text-anchor="middle" font-family="F" font-weight="600" font-size="34" fill="#fff" direction="rtl">${day}</text>`;
  // the open door (left)
  s+=`<path d="M150 22 L36 72 L36 588 L150 608Z" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
      <path d="M48 236 L140 214 M48 436 L140 420" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
      <rect x="62" y="150" width="26" height="74" rx="8" fill="${BLUE}"/><rect x="64" y="362" width="56" height="64" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  // body and inside
  s+=`<rect x="150" y="10" width="460" height="600" rx="28" fill="#fff" stroke="${INK}" stroke-width="8"/>
      <rect x="176" y="36" width="408" height="548" rx="14" fill="${dark?'#1A1A1A':SOFT}"/>`;
  if(!dark){
    s+=`<rect x="345" y="42" width="70" height="10" rx="5" fill="#fff"/>`;
    // top shelf: yogurt, a bottle, a lemon (they disappear one by one)
    if(!gone('yog'))s+=`<rect x="206" y="156" width="56" height="54" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="206" y="156" width="56" height="16" fill="${BLUE}"/>`;
    if(!gone('bottle'))s+=`<rect x="300" y="96" width="38" height="114" rx="12" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="308" y="80" width="22" height="20" rx="4" fill="${INK}"/>`;
    s+=`<path d="M420 210 a26 24 0 0 1 52 0Z" fill="#fff" stroke="${INK}" stroke-width="6"/>`;     // half a lemon (stays)
    // the middle shelf: the pot, sliding in during the hook
    const dx=(1-slide)*360;
    s+=`<g transform="translate(${dx.toFixed(1)} 0)" opacity="${clamp(slide*2).toFixed(2)}">${potSVG(!empty,empty)}</g>`;
    // shelves
    s+=`<path d="M176 212 H584 M176 400 H584" stroke="${INK}" stroke-width="7"/>`;
    // bottom shelf: a jar (taken on day 6) and a box
    if(!gone('jar'))s+=`<rect x="214" y="512" width="74" height="70" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="208" y="496" width="86" height="20" rx="6" fill="${BLUE}"/>`;
    s+=`<rect x="430" y="480" width="128" height="102" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M430 512 H558" stroke="${PALE}" stroke-width="8"/>`;
    // the tag
    if(slide>.6)s+=tagSVG(t,cv);
    // the hands (reach in, take, leave; never the pot)
    if(!cv){const TGT={yog:[234,178],bottle:[318,150],jar:[250,540]};
      for(const [te,id] of TAKES){const [cx,cy]=TGT[id];
        if(t>=te-TAKE_IN&&t<te){const k=inOut(clamp((t-(te-TAKE_IN))/TAKE_IN));s+=armSVG(820+(cx-820)*k,cy,null)}
        else if(t>=te&&t<te+TAKE_OUT){const k=inOut(clamp((t-te)/TAKE_OUT));s+=armSVG(cx+(830-cx)*k,cy-30*k,id)}}}
  }
  return s+`</svg>`}

// you, beside the fridge
function you(t,cover){
  if(cover)return {eyes:'narrow',brow:'sus',mouth:'flat',look:-1,lookY:0};
  if(t<SWAP1+.4)return {eyes:'open',brow:'up',mouth:'smirk',look:-1,lookY:0};
  if(t<OPEN)return {eyes:((t*1000|0)%1600<110)?'shut':'open',brow:'flat',mouth:'smile',look:-1,lookY:0};
  return {eyes:'wide',brow:t>=B6?'sus':'up',mouth:t>=B6?'flat':'o',look:-1,lookY:0,sweat:t>=OPEN+.3};
}
const YOU=(o)=>charSVG(Object.assign({w:190,hair:'curly',shirt:'#fff'},o));

/* ---------- COVER (black, light panel): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(400,'סיר ״לכולם״.','#fff',118)}${hl(530,'אף אחד לא נגע.',BLUE,112)}
  <div style="position:absolute;left:90px;top:730px;width:900px;height:700px;border-radius:40px;background:${WALL}"></div>
  <div style="position:absolute;left:150px;top:800px">${fridgeSVG({t:0,cover:1})}</div>
  <div style="position:absolute;left:790px;top:1150px">${YOU(you(0,1))}</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'סיר ״לכולם״. אף אחד לא נגע.'};

bg('#fff',0,DUR);

/* ---------- the live fridge ---------- */
const fr=$(`left:150px;top:800px;width:760px;height:620px`);let lastF='';
at(fr,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const tt=Math.round(t*30)/30;const s=fridgeSVG({t:tt});if(s!==lastF){fr.innerHTML=s;lastF=s}}});

/* ---------- you: swap the tag, then stare at the empty pot ---------- */
const me=$(`left:790px;top:1150px;width:190px;height:241px;z-index:6`);let lastM='';
at(me,B4,E0,{dy:60,s0:.9,fo:0,sfx:'boing',up:(l,t)=>{const tt=Math.round(t*30)/30;const s=YOU(you(tt,0));if(s!==lastM){me.innerHTML=s;lastM=s}}});

/* ---------- hook + beats (one line while the prompt is up) ---------- */
caption(400,['סיר מרק.'],COVER_END,P0,{fs:110,c:INK,fo:.06,sfx:'thud'});
caption(525,['״לכולם.״'],COVER_END+.25,P0,{fs:116,c:BLUE,fo:.06,sfx:'pop2',anim:'stamp'});
caption(400,['יום 1.'],B1,B2,{fs:108,c:INK,fo:.06});
caption(400,['יום 3.'],B2,B3,{fs:108,c:INK,fo:.06,sfx:'swish'});
caption(400,[`יום 6. <span style="color:${BLUE}">עדיין מלא.</span>`],B3,B4,{fs:100,c:INK,fo:.06,sfx:'swish'});
caption(400,['אז מחליפים פתק.'],B4,B5,{fs:104,c:INK,fo:.06});
caption(525,['״שלי. לא לגעת.״'],SWAP1,B5,{fs:104,c:BLUE,fo:.06,sfx:'pop2',anim:'stamp'});
caption(400,['עשר דקות אחרי.'],B5,B6,{fs:104,c:INK,fo:.06,sfx:'swish'});
caption(525,['הסיר ריק.'],OPEN+.2,B6,{fs:116,c:BLUE,fo:.06,sfx:'pop2',anim:'stamp'});
caption(400,['״לכולם״? אף אחד.'],B6,E0,{fs:104,c:INK,fo:.06});
caption(525,['״שלי״? כולם.'],B6+.6,E0,{fs:116,c:BLUE,fo:.06,sfx:'pop2',anim:'stamp'});

/* ---------- sounds ---------- */
ev(0.42,'whoosh2',.3);ev(0.85,'thud',.5);
FLASH.forEach(f=>ev(f,'thud',.7));ev(OPEN,'thud',.6);
TAKES.forEach(([te])=>{ev(te-TAKE_IN,'swish',.4);ev(te,'pin',1.1)});
ev(SWAP0,'whoosh',.4);
ev(E0,'whoosh2',.3);

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:150px;top:0;width:780px;height:220px;border-radius:56px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="font:600 90px/1.05 F;color:${INK};white-space:nowrap">שלחו לשותפים</div><div class="w" style="font:600 90px/1.05 F;color:${BLUE};white-space:nowrap">עם הסיר.</div></div>`;
const pr=$(`left:0;top:528px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr,P0,P1,{dy:40,s0:.85,fo:.15,sfx:'pop2'});
const pr2=$(`left:0;top:820px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr2,E0+.15,DUR,{dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:1.4,text:'שלחו לשותפים עם הסיר.'};

at($(`left:0;top:1800px;width:1080px;text-align:center;font:500 38px/1.2 R;color:${GREY};white-space:nowrap`,'<span class="w">הדמויות והמצבים בדיוניים</span>'),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B6,outro:E0};
window.AUDIO={dur:DUR,seed:1075,sections:[[0,B4,'FC',.08,0,1],[B4,DUR,'CG',.09,1,1]],ticks:[0.4,1.4]};
window.STRETCH=1.0;
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
