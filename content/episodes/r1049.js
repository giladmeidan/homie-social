// Reel H49 (1049) — Roommate moment · style A (illustrated) · unvoiced. Idea L8 cut to one moment:
// the shared middle shelf ("לכולם"). Your shelf is full, so the cake goes on the middle shelf, "just for a moment".
// Every time the fridge opens, the cake is shorter (18:10 ״רק טועמים.״ / 19:30 ״עוד ביס.״), and at 22:00 one slice is
// left, the one with the candle, with a note: ״השארנו לך!״. You stare: "המדף של כולם. / גם העוגה."
// Cover (black): "שמתם עוגה / במדף של כולם?" + the open fridge in its final state (the tag, one slice with the candle,
// the note) and you sweating beside it. Prompt pill "תייגו את מי / שרק טועמים." at 1.4 s, returns on the brand ending.
const DUR=10.4;
const COVER_END=0.4,P0=1.4,P1=4.4,B2=2.4,B3=4.0,B4=5.6,B5=7.4,E0=9.4;
const SCENES=[['a',0,B4],['b',B4,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';

/* ---------- small static wordmark, frame 0 until the brand ending (white on black) ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
smallWM.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(smallWM,0,E0,{anim:'none',fo:0});

/* ---------- the fridge (one 760 x 620 svg; page x = 160 + x, page y = 780 + y) ---------- */
const PX=369,PW=33;                          // cake pieces: x of piece i = PX + i*PW
const EATS=[[2.75,5],[4.3,4],[4.75,3],[5.95,2],[6.35,1]];   // [time the fork bites, piece index]
const FLASH=[B2,B3,B4];                      // the door closes and opens again (time jumps)
const NOTE_T=6.75;

function forkSVG(x,y,carry){
  let s=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">`;
  if(carry)s+=`<rect x="-6" y="-26" width="30" height="62" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="-6" y="-26" width="30" height="13" fill="${BLUE}"/>`;
  s+=`<path d="M0 -16 H44 M0 0 H44 M0 16 H44" stroke="${BLUE}" stroke-width="8" stroke-linecap="round"/>
      <rect x="40" y="-22" width="24" height="44" rx="10" fill="${BLUE}"/><rect x="60" y="-8" width="230" height="16" rx="8" fill="${BLUE}"/></g>`;
  return s}

function fridgeSVG(o){const t=o.t,cv=!!o.cover;
  let n=6;if(cv)n=1;else EATS.forEach(([te])=>{if(t>=te)n--});
  const dark=!cv&&FLASH.some(f=>t>=f-.07&&t<f+.09);
  const slide=cv?1:outCubic(clamp((t-COVER_END)/.55));
  const tagRot=cv?-6:Math.sin(t*5.2)*9*(t<B2?1:.45);
  let s=`<svg viewBox="0 0 760 620" width="760" height="620" style="overflow:visible;display:block">`;
  // the open door (left)
  s+=`<path d="M150 22 L36 72 L36 588 L150 608Z" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
      <path d="M48 236 L140 214 M48 436 L140 420" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
      <rect x="62" y="150" width="26" height="74" rx="8" fill="${BLUE}"/><rect x="100" y="166" width="26" height="58" rx="8" fill="#fff" stroke="${INK}" stroke-width="5"/>
      <rect x="64" y="362" width="56" height="64" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  // body and inside
  s+=`<rect x="150" y="10" width="460" height="600" rx="28" fill="#fff" stroke="${INK}" stroke-width="8"/>
      <rect x="176" y="36" width="408" height="548" rx="14" fill="${dark?'#1A1A1A':SOFT}"/>`;
  if(!dark){
    s+=`<rect x="345" y="42" width="70" height="10" rx="5" fill="#fff"/>`;
    // top shelf: jars and a bottle
    s+=`<rect x="200" y="142" width="62" height="68" rx="12" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="196" y="128" width="70" height="18" rx="6" fill="${BLUE}"/>
        <rect x="284" y="96" width="38" height="114" rx="12" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="292" y="80" width="22" height="20" rx="4" fill="${INK}"/>
        <rect x="346" y="152" width="80" height="58" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/>
        <rect x="446" y="124" width="116" height="86" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M446 154 H562" stroke="${PALE}" stroke-width="8"/>`;
    // the middle shelf: half a watermelon
    s+=`<path d="M186 398 A64 64 0 0 1 314 398Z" fill="#fff" stroke="${BLUE}" stroke-width="14" stroke-linejoin="round"/>`;
    [[222,372],[250,352],[278,372],[236,388],[264,388]].forEach(([x,y])=>{s+=`<ellipse cx="${x}" cy="${y}" rx="5" ry="8" fill="${INK}"/>`});
    // the cake on its plate
    const dx=(1-slide)*330;
    s+=`<g transform="translate(${dx.toFixed(1)} 0)" opacity="${clamp(slide*2).toFixed(2)}"><ellipse cx="468" cy="397" rx="114" ry="9" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
    for(let i=0;i<n;i++){const x=PX+i*PW;
      s+=`<rect x="${x}" y="322" width="${PW}" height="70" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="${x}" y="322" width="${PW}" height="15" fill="${BLUE}" stroke="${INK}" stroke-width="5"/><path d="M${x+4} 362 H${x+PW-4}" stroke="${PALE}" stroke-width="7"/>`}
    // the candle on piece 0
    const fl=cv?1:1+.12*Math.sin(t*19);
    s+=`<rect x="380" y="282" width="12" height="40" rx="3" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M382 292 L390 286 M382 304 L390 298" stroke="${BLUE}" stroke-width="4"/>
        <path transform="translate(386 276) scale(1 ${fl.toFixed(2)})" d="M0 0 Q-9 -10 0 -26 Q9 -10 0 0Z" fill="${BLUE}"/></g>`;
    // the shelves
    s+=`<path d="M176 212 H584 M176 400 H584" stroke="${INK}" stroke-width="7"/>`;
    // the bottom shelf (yours): full
    s+=`<rect x="200" y="500" width="64" height="82" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/>
        <rect x="320" y="470" width="86" height="112" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="408" y="444" width="74" height="138" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/>
        <rect x="484" y="460" width="96" height="122" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="408" y="418" width="172" height="28" rx="6" fill="${PALE}" stroke="${INK}" stroke-width="5"/>`;
    // the tag "לכולם" on the middle shelf
    s+=`<g transform="translate(252 402) rotate(${tagRot.toFixed(1)})"><path d="M0 0 V20" stroke="${INK}" stroke-width="4"/>
        <rect x="-74" y="18" width="148" height="60" rx="12" fill="${BLUE}"/><text x="0" y="60" text-anchor="middle" font-family="F" font-weight="600" font-size="38" fill="#fff" direction="rtl">לכולם</text></g>`;
    // the note
    const nk=cv?1:(t>=NOTE_T?outBack(clamp((t-NOTE_T)/.3)):0);
    if(nk>0)s+=`<g transform="translate(512 262) rotate(-6) scale(${nk.toFixed(2)})"><rect x="-74" y="-40" width="148" height="84" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/>
        <rect x="-30" y="-50" width="60" height="18" fill="${PALE}" opacity=".9"/>
        <text x="0" y="-2" text-anchor="middle" font-family="F" font-weight="600" font-size="30" fill="${INK}" direction="rtl">השארנו</text>
        <text x="0" y="32" text-anchor="middle" font-family="F" font-weight="600" font-size="30" fill="${BLUE}" direction="rtl">לך!</text></g>`;
    // the fork
    if(!cv){for(const [te,i] of EATS){const cx=PX+i*PW+8,cy=356;
      if(t>=te-.3&&t<te){const k=inOut(clamp((t-(te-.3))/.3));s+=forkSVG(790+(cx-790)*k,cy-40*(1-k),false)}
      else if(t>=te&&t<te+.38){const k=inOut(clamp((t-te)/.38));s+=forkSVG(cx+(800-cx)*k,cy-60*k,true)}}}
  }
  return s+`</svg>`}

// you, beside the fridge
function you(t,cover){
  if(cover)return {eyes:'wide',brow:'up',mouth:'o',look:-1,lookY:0,sweat:true};
  if(t<B2)return {eyes:((t*1000|0)%2400<110)?'shut':'open',brow:'flat',mouth:'smile',look:-1,lookY:0};
  return {eyes:'wide',brow:t>=8.2?'sus':'up',mouth:t>=8.2?'flat':'o',look:-1,lookY:0,sweat:t>=7.9};
}
const YOU=(o)=>charSVG(Object.assign({w:190,hair:'bun',shirt:BLUE},o));

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(400,'שמתם עוגה','#fff',118)}${hl(530,'במדף של כולם?',BLUE,118)}
  <div style="position:absolute;left:160px;top:780px">${fridgeSVG({t:0,cover:1})}</div>
  <div style="position:absolute;left:800px;top:1130px">${YOU(you(0,1))}</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'שמתם עוגה במדף של כולם?'};

bg(INK,0,E0);
bg('#fff',E0,DUR);

/* ---------- the live fridge ---------- */
const fr=$(`left:160px;top:780px;width:760px;height:620px`);let lastF='';
at(fr,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const tt=Math.round(t*30)/30;const s=fridgeSVG({t:tt});if(s!==lastF){fr.innerHTML=s;lastF=s}}});

/* ---------- you: placing the cake, then staring at the last slice ---------- */
const me=$(`left:800px;top:1130px;width:190px;height:241px;z-index:6`);let lastM='';
const meUp=(l,t)=>{const tt=Math.round(t*30)/30;const s=YOU(you(tt,0));if(s!==lastM){me.innerHTML=s;lastM=s}};
at(me,COVER_END,B2,{anim:'none',fo:0,up:meUp});
const me2=$(`left:800px;top:1130px;width:190px;height:241px;z-index:6`);let lastM2='';
at(me2,B5,E0,{dy:60,s0:.9,fo:0,sfx:'boing',up:(l,t)=>{const tt=Math.round(t*30)/30;const s=YOU(you(tt,0));if(s!==lastM2){me2.innerHTML=s;lastM2=s}}});

/* ---------- hook + beats (one line while the prompt is up) ---------- */
caption(400,['אין מקום במדף.'],COVER_END,P0,{fs:108,c:'#fff',fo:.06,sfx:'thud'});
caption(525,['רק לרגע, באמצע.'],COVER_END,P0,{fs:104,c:BLUE,fo:.06});
caption(400,['רק לרגע, באמצע.'],P0,B2,{fs:104,c:'#fff',fo:.06});
caption(400,[`18:10. <span style="color:${BLUE}">״רק טועמים.״</span>`],B2,B3,{fs:100,c:'#fff',fo:.06,sfx:'swish'});
caption(400,[`19:30. <span style="color:${BLUE}">״עוד ביס.״</span>`],B3,B4,{fs:100,c:'#fff',fo:.06,sfx:'swish'});
caption(400,['22:00.'],B4,B5,{fs:108,c:'#fff',fo:.06,sfx:'swish'});
caption(525,['״השארנו לך!״'],NOTE_T,B5,{fs:108,c:BLUE,fo:.06,sfx:'pop2',anim:'stamp'});
caption(400,['המדף של כולם.'],B5,E0,{fs:108,c:'#fff',fo:.06});
caption(525,['גם העוגה.'],B5+.6,E0,{fs:112,c:BLUE,fo:.06,sfx:'pop2',anim:'stamp'});

/* ---------- sounds ---------- */
ev(0.42,'whoosh2',.3);ev(0.9,'thud',.5);
FLASH.forEach(f=>ev(f,'thud',.7));
EATS.forEach(([te])=>{ev(te-.3,'swish',.4);ev(te,'pin',1.2)});
ev(E0,'whoosh2',.3);

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:150px;top:0;width:780px;height:220px;border-radius:56px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="font:600 90px/1.05 F;color:${INK};white-space:nowrap">תייגו את מי</div><div class="w" style="font:600 90px/1.05 F;color:${BLUE};white-space:nowrap">שרק טועמים.</div></div>`;
const pr=$(`left:0;top:528px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr,P0,P1,{dy:40,s0:.85,fo:.15,sfx:'pop2'});
const pr2=$(`left:0;top:820px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr2,E0+.15,DUR,{dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:1.4,text:'תייגו את מי שרק טועמים.'};

at($(`left:0;top:1800px;width:1080px;text-align:center;font:500 38px/1.2 R;color:${GREY};white-space:nowrap`,'<span class="w">הדמויות והמצבים בדיוניים</span>'),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B5,outro:E0};
window.AUDIO={dur:DUR,seed:1049,sections:[[0,B4,'POP',.08,0,1],[B4,DUR,'MIN',.09,1,1]],ticks:[0.4,1.4]};
window.STRETCH=1.0;
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
