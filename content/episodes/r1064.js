// Reel H64 (1064) — Pick one · style C (clean editorial, white, thin lines) · voiced. C26: where the wet laundry dries.
// Slot "2026-12-09 13" (Wednesday 13:00 → Pick one).
// Cover (white): "הכביסה יצאה. / איפה מייבשים?" + one line-drawn living-room panel with all four drying spots already full
//   (1 a rack mid-room with a dripping towel / 2 a line outside the window / 3 a dryer with a spinning drum / 4 shirts on the chairs)
//   and a wet blue basket on the floor, plus four numbered chips (1 מתלה בסלון / 2 חבל בחלון / 3 מייבש / 4 על הכיסאות).
// Hook "ערימה רטובה. / לאן איתה?" while the dripping basket hops from spot to spot (hot potato) and a blue frame follows it on the chips
// -> prompt pill "ואצלכם? כתבו מספר." at 2.6 s, on screen to the brand ending -> one beat per spot -> white brand ending.
const DUR=13.0;
const COVER_END=0.4,P0=2.6,B0=6.2,E0=12.2;
const BT=[B0,7.7,9.2,10.7,E0];           // beat starts (4 beats) and end
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;
const LINEC='#C9D3E2';

/* ---------- small static wordmark (black on white), frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- the living-room panel (900 x 390) ---------- */
const PX=90,PY=668,PW=900,PH=390;
const SHIRT=(x,y,s,fill)=>`<path d="M${x-30*s} ${y} L${x-12*s} ${y-8*s} Q${x} ${y+4*s} ${x+12*s} ${y-8*s} L${x+30*s} ${y} L${x+22*s} ${y+16*s} L${x+16*s} ${y+12*s} L${x+16*s} ${y+52*s} L${x-16*s} ${y+52*s} L${x-16*s} ${y+12*s} L${x-22*s} ${y+16*s}Z" fill="${fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
const DROP=(x,y)=>`<path d="M${x} ${y} Q${x+7} ${y+11} ${x} ${y+15} Q${x-7} ${y+11} ${x} ${y}Z" fill="${BLUE}"/>`;
const BADGE=(x,y,n)=>`<g class="bd b${n}"><circle cx="${x}" cy="${y}" r="24" fill="${BLUE}"/><text x="${x}" y="${y+11}" text-anchor="middle" font-family="R" font-weight="700" font-size="32" fill="#fff">${n}</text></g>`;
const roomSVG=()=>`
  <rect x="0" y="0" width="900" height="390" fill="#fff"/>
  <!-- 2: window with a line outside (left) -->
  <rect x="34" y="52" width="176" height="196" fill="${SOFT}"/>
  <g class="line2">
    <path d="M34 104 Q122 122 210 104" stroke="${INK}" stroke-width="3" fill="none"/>
    <g class="w2shirt" data-c="82 108">${SHIRT(82,110,1,BLUE)}</g>
    <g class="w2sock" data-c="166 112"><path d="M158 110 L174 110 L174 146 Q174 160 160 160 L146 160 Q140 152 152 148 L158 146Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>
  </g>
  <rect x="34" y="52" width="176" height="196" fill="none" stroke="${INK}" stroke-width="7"/>
  <path d="M122 52 L122 248" stroke="${INK}" stroke-width="4"/>
  <path d="M24 252 L220 252" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
  <!-- 3: the dryer -->
  <rect x="246" y="150" width="164" height="190" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <path d="M246 184 L410 184" stroke="${INK}" stroke-width="4"/>
  <circle cx="272" cy="167" r="7" fill="${INK}"/><circle cx="296" cy="167" r="7" fill="${BLUE}"/><rect x="340" y="161" width="52" height="12" rx="6" fill="${LINEC}"/>
  <circle cx="328" cy="262" r="56" fill="${SOFT}" stroke="${INK}" stroke-width="6"/>
  <g class="drum" data-c="328 262"><path d="M300 248 Q318 228 340 242 Q352 262 334 270 Z" fill="${BLUE}"/><path d="M310 280 Q328 296 350 282 L344 268 Q326 274 314 268Z" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="352" cy="252" r="9" fill="${INK}"/></g>
  <circle cx="328" cy="262" r="42" fill="none" stroke="${INK}" stroke-width="3" opacity=".5"/>
  <!-- 4: two chairs with laundry -->
  <g class="ch1" data-c="520 340"><path d="M486 340 L492 262 L556 262 L562 340 M492 262 L486 166 M556 262 L562 166 M486 166 L562 166" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${SHIRT(524,172,1.05,'#fff')}<path d="M492 252 L556 252 L560 272 L488 272Z" fill="${BLUE}" stroke="${INK}" stroke-width="3"/></g>
  <g class="ch2" data-c="626 340"><path d="M594 340 L600 262 L658 262 L664 340 M600 262 L596 176 M658 262 L662 176 M596 176 L662 176" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M604 178 L656 178 L652 258 L636 258 L630 214 L624 258 L608 258Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>
  <!-- 1: the drying rack mid-room (right) -->
  <g class="rack" data-c="780 340">
    <path d="M700 340 L746 150 M860 340 L814 150 M746 150 L814 150 M716 276 L844 276" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M708 200 L852 200" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <g class="towel" data-c="740 200"><path d="M718 200 L764 200 L764 266 L718 266Z" fill="${BLUE}" stroke="${INK}" stroke-width="4"/><path d="M718 254 L764 254" stroke="#fff" stroke-width="4"/></g>
    <g class="rshirt" data-c="816 200">${SHIRT(816,204,.9,'#fff')}</g>
    <path d="M794 152 L794 176 M832 152 L832 172" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  </g>
  <g class="drips"></g>
  <!-- floor -->
  <rect x="0" y="340" width="900" height="50" fill="${SOFT}"/>
  <path d="M0 340 L900 340" stroke="${INK}" stroke-width="7"/>
  <g class="puddle"><ellipse cx="780" cy="352" rx="46" ry="8" fill="${PALE}"/></g>
  <!-- the wet basket (moves) -->
  <g class="bsk"><path d="M-42 -40 L42 -40 L34 0 L-34 0Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M-30 -40 Q-20 -62 -2 -52 Q14 -70 30 -48 Q38 -46 36 -40Z" fill="${BLUE}" stroke="${INK}" stroke-width="4"/>
    <path d="M-34 -24 L34 -24 M-28 -12 L28 -12" stroke="${LINEC}" stroke-width="3"/>
    <g class="bdrops">${DROP(-20,6)}${DROP(12,14)}</g></g>
  ${BADGE(122,30,2)}${BADGE(328,126,3)}${BADGE(574,140,4)}${BADGE(780,124,1)}`;

/* ---------- the four numbered chips (430 x 92), RTL: 1 top-right, 2 top-left, 3 bottom-right, 4 bottom-left ---------- */
const CW=430,CHH=92,COLX=[560,90],ROWY=[1078,1186];
const POS=[[0,0],[1,0],[0,1],[1,1]].map(([c,r])=>({x:COLX[c],y:ROWY[r]}));
const OPTS=[
  {n:'1',label:'מתלה בסלון',l1:'בסלון.',sub:'על מתלה. ועוקפים אותו יומיים.',say:'בַּסָּלוֹן.',bx:780},
  {n:'2',label:'חבל בחלון',l1:'בחלון.',sub:'על חבל. וגרב אחת נופלת למטה.',say:'בַּחַלּוֹן.',bx:122},
  {n:'3',label:'מייבש',l1:'במייבש.',sub:'והחולצה יוצאת קטנה במידה.',say:'בַּמְּיַבֵּשׁ.',bx:328},
  {n:'4',label:'על הכיסאות',l1:'על הכיסאות.',sub:'ואין איפה לשבת.',say:'על הכיסאות.',bx:574}];
const chipHTML=(o,i)=>{const p=POS[i];
  return `<div class="cd c${i}" style="position:absolute;left:${p.x}px;top:${p.y}px;width:${CW}px;height:${CHH}px;transform-origin:50% 50%;direction:rtl">
   <div class="fr" style="position:absolute;inset:0;border-radius:46px;background:#fff;border:5px solid ${INK};box-sizing:border-box"></div>
   <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:flex-start;gap:18px;padding:0 22px;direction:rtl">
     <div style="width:58px;height:58px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 40px/58px R;flex:none">${o.n}</div>
     <div class="w" style="font:700 44px/1 R;color:${INK};white-space:nowrap">${o.label}</div></div></div>`};
const sceneHTML=()=>`<div class="pn" style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:34px;background:#fff;border:5px solid ${INK};box-sizing:border-box;overflow:hidden">
   <svg style="position:absolute;left:-5px;top:-5px" width="${PW}" height="${PH}" viewBox="0 0 900 390">${roomSVG()}</svg></div>`+OPTS.map(chipHTML).join('');

const ease=x=>1-Math.pow(1-clamp(x),3);
const SLOT=.62,H0=COVER_END+.1;
const rot=(g,a)=>g.setAttribute('transform',`rotate(${a.toFixed(2)} ${g.dataset.c})`);
function dripsSVG(t,cover,rate){ // drops falling from the rack and the window line
  const src=[[730,268],[752,268],[808,262],[90,160],[160,162]];const out=[];
  src.forEach(([x,y],i)=>{for(let j=0;j<2;j++){const ph=cover?(.35+j*.4+i*.13)%1:((t*rate+i*.27+j*.5)%1);
    const yy=y+ph*(i<3?70:80);if(yy<338)out.push(`<g opacity="${(1-ph*.5).toFixed(2)}">${DROP(x,yy)}</g>`)}});
  return out.join('')}
function animate(root,t,act,cover){
  const q=s=>root.querySelector(s);
  // hook: the basket hops spot to spot (1 -> 2 -> 3 -> 4 ...), the blue frame follows on the chips
  let hi=-1,k=0;
  if(!cover&&act<0&&t>=H0&&t<B0){const s=Math.floor((t-H0)/SLOT);hi=s%4;k=ease(seg(t,H0+s*SLOT,.32))}
  const mode=cover?-2:(act>=0?act:hi),mk=act>=0?ease(seg(t,BT[act],.5)):k;
  // basket position
  const bk=q('.bsk');
  if(cover){bk.setAttribute('transform','translate(440 338)')}
  else{let x=440,y=338;
    if(hi>=0){const s=Math.floor((t-H0)/SLOT);const prev=s>0?OPTS[(s-1)%4].bx:440;const nx=OPTS[hi].bx;const u=ease(seg(t,H0+s*SLOT,.32));
      x=prev+(nx-prev)*u;y=338-Math.sin(Math.PI*clamp(seg(t,H0+s*SLOT,.32)))*90}
    else if(act>=0){x=OPTS[act].bx}
    bk.setAttribute('transform',`translate(${x.toFixed(1)} ${(y+(act<0&&hi<0?0:0)).toFixed(1)})`);
    bk.setAttribute('opacity',t>=B0?.0:1)}
  q('.bdrops').setAttribute('transform',`translate(0 ${cover?0:((t*1.6)%1)*24})`);
  // 1 the rack: towel and shirt sway, drips speed up, puddle grows
  const s1=mode===0?mk:0;
  rot(q('.towel'),cover?0:Math.sin(t*3.2)*(3+9*s1));rot(q('.rshirt'),cover?0:Math.sin(t*3.2+1)*(3+9*s1));
  q('.puddle').setAttribute('transform',`translate(780 352) scale(${cover?1:1+.6*s1+.08*Math.sin(t*2)} 1) translate(-780 -352)`);
  // 2 the window line: the shirt flaps, the sock falls on its beat
  const s2=mode===1?mk:0;
  rot(q('.w2shirt'),cover?6:Math.sin(t*4)*(6+14*s2));
  {const sk=q('.w2sock');const fall=act===1?clamp((t-BT[1]-.6)/.5):0;
   sk.setAttribute('transform',`translate(0 ${(fall*fall*240).toFixed(1)}) rotate(${(cover?0:Math.sin(t*4+2)*8+fall*80).toFixed(1)} ${sk.dataset.c})`)}
  // 3 the dryer drum spins (fast on its beat)
  {const s3=mode===2?mk:0;const a=cover?40:t*(140+760*s3);rot(q('.drum'),a)}
  // 4 the chairs wobble with the load
  {const s4=mode===3?mk:0;rot(q('.ch1'),cover?0:Math.sin(t*6)*(.8+4*s4));rot(q('.ch2'),cover?0:Math.sin(t*6+1.3)*(.8+4*s4))}
  q('.drips').innerHTML=dripsSVG(t,cover,1.3+(mode===0?1.6*mk:0));
  // badges: the active one pops
  OPTS.forEach((o,i)=>{const b=q('.b'+o.n);const on=(act===i)||(hi===i);const kk=on?(act===i?outBack(seg(t,BT[i],.35)):k):0;
    const [cx,cy]=[[780,124],[122,30],[328,126],[574,140]][i];
    b.setAttribute('transform',`translate(${cx} ${cy}) scale(${1+.35*kk}) translate(${-cx} ${-cy})`);
    b.setAttribute('opacity',act<0||act===i?1:.35)});
  // chips: the blue frame follows the basket during the hook; on a beat the active chip lifts and the others dim
  OPTS.forEach((o,i)=>{const c=q('.c'+i);const on=act===i;const kk=on?outBack(seg(t,BT[i],.35)):0;const fl=hi===i?1:0;
    c.style.transform=`scale(${1+.07*kk+.04*fl})`;c.style.opacity=act<0||on?1:.3;c.style.zIndex=on?2:1;
    const fr=c.querySelector('.fr');fr.style.borderColor=on||fl?BLUE:INK;fr.style.borderWidth=on?'10px':(fl?'9px':'5px')});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(400,'הכביסה יצאה.',INK,110)}${hl(524,'איפה מייבשים?',BLUE,110)}${sceneHTML()}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'הכביסה יצאה. איפה מייבשים?'};

/* ---------- background ---------- */
bg('#fff',0,DUR);

/* ---------- the live scene (the basket starts hopping right after the cover) ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML());
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
ev(COVER_END+.05,'whoosh',.45);
for(let s=1;H0+s*SLOT<B0-.1;s++)ev(H0+s*SLOT,'pin',.18);
BT.slice(0,4).forEach((b,i)=>ev(b+.05,i%2?'swish':'whoosh2',.5));
ev(BT[1]+1.0,'thud',.35);

/* ---------- hook ---------- */
caption(400,['ערימה רטובה.','לאן איתה?'],COVER_END,B0,{say:'רטובה. לאן איתה?',fs:112,cols:[INK,BLUE],fo:.1});

/* ---------- the prompt (by 3 s), under the chips, stays to the brand ending ---------- */
const promptHTML=`<div style="position:absolute;left:60px;top:0;width:960px;height:120px;border-radius:60px;background:${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:22px;font:600 90px/1 F;color:#fff"><div>ואצלכם?</div><div style="color:${NAMEC}">כתבו מספר.</div></div></div>`;
const pr=$(`left:0;top:1298px;width:1080px;height:120px;z-index:9`,promptHTML);
at(pr,P0,E0,{say:'ואצלכם? תכתבו מספר.',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.0)/.4)*Math.PI)*.06:0;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:2.6,text:'ואצלכם? כתבו מספר.'};

/* ---------- one beat per spot ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(400,[o.l1],a+.05,b,{say:o.say,fs:112,c:i===3?BLUE:INK,fo:.08,sfx:i?'pop2':'pop',v:.7});
  at($(`left:0;top:540px;width:1080px;text-align:center;font:500 58px/1.1 R;color:${MUTED}`,`<div class="w">${o.sub}</div>`),a+.35,b,{dy:20,fo:.08})});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1064,sections:[[0,B0,'CG',.13,0,1],[B0,BT[2],'DET',.15,1,1],[BT[2],DUR,'MIN',.15,1,0]],ticks:[0.4,2.6]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
