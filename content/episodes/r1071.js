// Reel H71 (1071) — Pick one · style B (kinetic type on black, one white line-drawn bathroom wall) · voiced. C28: one bathroom, how many roommates.
// Slot "2026-12-12 20" (Saturday 20:00 → Pick one).
// Cover (black): "מקלחת אחת. / עד כמה שותפים?" + one white panel in its final state (the closed bathroom door with steam
//   seeping out under it, a towel rail with four towels, two more towels already hung on the door and its handle)
//   + four numbered chips (1 רק אני / 2 שניים / 3 שלושה / 4 ארבעה ומעלה).
// Hook "עוד מגבת, / עוד מישהו." while towels drop onto the rail one by one and a blue frame steps through the chips with
// the count (the rail fills; new pattern) -> prompt pill "עד כמה? בתגובות." at 2.8 s, on screen to the brand ending
// -> one beat per chip (the rail shows that many towels, the door reacts, the others dim) -> white brand ending.
const DUR=12.4;
const COVER_END=0.4,P0=3.0,B0=5.8,E0=11.6;
const BT=[B0,7.15,8.5,9.85,E0];           // beat starts (4 beats) and end
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;
const LINEC='#D6DEEA',STEAM='#9FB0C8';

/* ---------- small static wordmark (white on black), frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:282px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';wm.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- the bathroom wall panel (900 x 390) ---------- */
const PX=90,PY=700,PW=900,PH=390;
const HX=[430,330,230,130];                 // hooks, right to left (RTL: towel 1 on the right)
const TC=[[BLUE,'#fff'],['#fff',BLUE],[INK,'#fff'],[SOFT,INK]];
const towel=(k)=>{const x=HX[k],[f,s]=TC[k];
  return `<g class="tw t${k}"><rect x="${x-40}" y="86" width="80" height="176" rx="8" fill="${f}" stroke="${INK}" stroke-width="5"/>
    <path d="M${x-40} 104 L${x+40} 104" stroke="${f===INK?'#fff':INK}" stroke-width="3" opacity=".5"/>
    <rect x="${x-40}" y="222" width="80" height="14" fill="${s}" stroke="${INK}" stroke-width="3"/></g>`};
const wallSVG=()=>`
  ${[200,270].map(y=>`<path d="M0 ${y} L540 ${y}" stroke="${LINEC}" stroke-width="3"/>`).join('')}
  ${[90,180,270,360,450].map(x=>`<path d="M${x} 200 L${x} 340" stroke="${LINEC}" stroke-width="3"/>`).join('')}
  <!-- towel rail + hooks -->
  <path d="M80 66 L484 66" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
  ${HX.map(x=>`<path d="M${x} 66 L${x} 84 Q${x} 94 ${x+11} 90" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}
  ${[3,2,1,0].map(towel).join('')}
  <!-- the bathroom door -->
  <rect x="556" y="22" width="268" height="320" fill="#fff" stroke="${INK}" stroke-width="9"/>
  <rect class="gap" x="800" y="30" width="20" height="310" fill="${INK}" opacity="0"/>
  <rect x="572" y="36" width="236" height="304" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <rect x="598" y="150" width="184" height="150" rx="6" fill="none" stroke="${LINEC}" stroke-width="5"/>
  <circle cx="690" cy="92" r="30" fill="${SOFT}" stroke="${INK}" stroke-width="5"/>
  <path d="M676 80 L704 80 L698 72 L682 72Z" fill="${INK}"/>
  <path d="M680 88 L676 104 M690 88 L690 106 M700 88 L704 104" stroke="${BLUE}" stroke-width="5" stroke-linecap="round"/>
  <g class="handle" data-c="602 214"><circle cx="602" cy="214" r="11" fill="${INK}"/><rect x="600" y="208" width="52" height="12" rx="6" fill="${INK}"/></g>
  <!-- extra towels: over the door, on the handle -->
  <g class="x1"><path d="M718 14 L808 14 L808 96 Q763 108 718 96Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <rect x="718" y="70" width="90" height="12" fill="${BLUE}"/></g>
  <g class="x2"><rect x="616" y="218" width="46" height="96" rx="6" fill="${BLUE}" stroke="${INK}" stroke-width="5"/>
    <rect x="616" y="290" width="46" height="10" fill="#fff"/></g>
  <!-- steam under the door -->
  <g class="steam">
    <path d="M800 330 Q760 314 720 328 T640 324 T560 318" stroke="${STEAM}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M780 312 Q740 294 700 306 T620 300 T540 290" stroke="${STEAM}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/></g>
  <!-- floor -->
  <rect x="0" y="342" width="900" height="48" fill="${SOFT}"/>
  <path d="M0 342 L900 342" stroke="${INK}" stroke-width="7"/>`;

/* ---------- the four numbered chips (430 x 92), RTL: 1 top-right, 2 top-left, 3 bottom-right, 4 bottom-left ---------- */
const CW=430,CHH=92,COLX=[560,90],ROWY=[1110,1214];
const POS=[[0,0],[1,0],[0,1],[1,1]].map(([c,r])=>({x:COLX[c],y:ROWY[r]}));
const OPTS=[
  {n:'1',label:'רק אני',l1:'רק אני.',sub:'המקלחת פנויה. תמיד.',say:'רק אני.'},
  {n:'2',label:'שניים',l1:'שניים.',sub:'מתאמים בוקר וערב.',say:'שניים.'},
  {n:'3',label:'שלושה',l1:'שלושה.',sub:'מי ראשון בבוקר?',say:'שלושה.'},
  {n:'4',label:'ארבעה ומעלה',l1:'ארבעה ומעלה.',sub:'המגבות כבר על הדלת.',say:'ארבעה ומעלה.'}];
const chipHTML=(o,i)=>{const p=POS[i];
  return `<div class="cd c${i}" style="position:absolute;left:${p.x}px;top:${p.y}px;width:${CW}px;height:${CHH}px;transform-origin:50% 50%;direction:rtl">
   <div class="fr" style="position:absolute;inset:0;border-radius:46px;background:#fff;border:5px solid #fff;box-sizing:border-box"></div>
   <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:flex-start;gap:18px;padding:0 22px;direction:rtl">
     <div style="width:58px;height:58px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 40px/58px R;flex:none">${o.n}</div>
     <div class="w" style="font:700 44px/1 R;color:${INK};white-space:nowrap">${o.label}</div></div></div>`};
const sceneHTML=()=>`<div class="pn" style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:34px;background:#fff;overflow:hidden">
   <svg style="position:absolute;left:0;top:0" width="${PW}" height="${PH}" viewBox="0 0 900 390">${wallSVG()}</svg></div>`+OPTS.map(chipHTML).join('');

const ease=x=>1-Math.pow(1-clamp(x),3);
const SLOT=.6,H0=COVER_END+.1;
function animate(root,t,act,cover){
  const q=s=>root.querySelector(s);
  // how many towels: cover = the full state; hook = the rail fills 1..4 and starts again; beat = its own count
  let n=4,drop=1,hi=-1;
  if(!cover&&act<0){const s=Math.max(0,Math.floor((t-H0)/SLOT));n=s%4+1;hi=n-1;drop=ease(seg(t,H0+s*SLOT,.28))}
  else if(act>=0){n=act+1;drop=ease(seg(t,BT[act],.3))}
  for(let k=0;k<4;k++){const g=q('.t'+k);const vis=k<n;const newest=k===n-1;
    const y=vis&&newest&&!cover?(1-drop)*-70:0;
    g.setAttribute('transform',`translate(0 ${y.toFixed(1)})`);g.setAttribute('opacity',vis?(newest&&!cover?drop:1):0)}
  // load on the door: grows with the count
  const load=cover?1:(act>=0?[0,.35,.7,1][act]:(n-1)/3);
  // extra towels on the door: cover, and the 4+ beat (they drop in)
  const xk=cover?1:(act===3?ease(seg(t,BT[3]+.35,.3)):0);
  q('.x1').setAttribute('opacity',xk);q('.x1').setAttribute('transform',`translate(0 ${((1-xk)*-40).toFixed(1)})`);
  const xk2=cover?1:(act===3?ease(seg(t,BT[3]+.6,.3)):0);
  q('.x2').setAttribute('opacity',xk2);
  // the handle: still for one, jiggles harder with more people (the 3 beat rattles)
  const h=q('.handle');const amp=cover?0:(act===2?16:act===0?0:4+6*load);
  const jig=act===0?(-30*ease(seg(t,BT[0],.4))):amp*Math.sin(t*(act===2?38:22));
  h.setAttribute('transform',`rotate(${(cover?-18:jig).toFixed(1)} ${h.dataset.c})`);
  // one person: the door is ajar, no steam
  q('.gap').setAttribute('opacity',act===0?ease(seg(t,BT[0]+.2,.35)):0);
  const st=q('.steam');const r=cover?.3:(t*.7)%1;
  st.setAttribute('opacity',((act===0?.0:.25+.75*load)*(cover?1:1-r*.5)).toFixed(2));
  st.setAttribute('transform',`translate(${(-r*60).toFixed(1)} ${(-r*14).toFixed(1)})`);
  // chips: the blue frame follows the count during the hook; on a beat the active chip lifts and the others dim
  OPTS.forEach((o,i)=>{const c=q('.c'+i);const on=act===i;const kk=on?outBack(seg(t,BT[i],.35)):0;const fl=hi===i?1:0;
    c.style.transform=`scale(${1+.07*kk+.04*fl})`;c.style.opacity=act<0||on?1:.3;c.style.zIndex=on?2:1;
    const fr=c.querySelector('.fr');fr.style.borderColor=on||fl?BLUE:'#fff';fr.style.borderWidth=on?'10px':(fl?'9px':'5px')});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(398,'מקלחת אחת.','#fff',116)}${hl(522,'עד כמה שותפים?',BLUE,112)}${sceneHTML()}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'מקלחת אחת. עד כמה שותפים?'};

/* ---------- background ---------- */
bg(INK,0,E0);

/* ---------- the live scene (moving from the first frame after the cover) ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML());
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
ev(COVER_END+.05,'whoosh',.45);
for(let s=1;H0+s*SLOT<B0-.1;s++)ev(H0+s*SLOT,'pin',.2);
BT.slice(0,4).forEach((b,i)=>ev(b+.05,i%2?'swish':'whoosh2',.5));
ev(BT[3]+.4,'thud',.35);ev(BT[3]+.65,'thud',.3);

/* ---------- hook (spoken) + the question as a small line under it ---------- */
caption(392,['כל מגבת,','עוד מישהו.'],COVER_END,B0,{say:'כל מגבת, עוד מישהו.',fs:100,cols:['#fff',BLUE],fo:.1});
at($(`left:0;top:626px;width:1080px;text-align:center;font:500 50px/1 R;color:${PALE}`,`<div class="w">מקלחת אחת. עד כמה שותפים?</div>`),COVER_END,B0,{anim:'none',fo:.1});

/* ---------- the prompt (by 3 s), under the chips, stays to the brand ending ---------- */
const promptHTML=`<div style="position:absolute;left:90px;top:0;width:900px;height:124px;border-radius:62px;background:#fff;box-sizing:border-box;display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:24px;font:600 90px/1 F;color:${INK}"><div>עד כמה?</div><div style="color:${BLUE}">בתגובות.</div></div></div>`;
const pr=$(`left:0;top:1330px;width:1080px;height:124px;z-index:9`,promptHTML);
at(pr,P0,E0,{say:'עד כמה? בתגובות.',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.0)/.4)*Math.PI)*.06:0;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:3.0,text:'עד כמה? בתגובות.'};

/* ---------- one beat per chip ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(398,[o.l1],a+.05,b,{say:o.say,fs:112,c:i===3?BLUE:'#fff',fo:.08,sfx:i?'pop2':'pop',v:.7});
  at($(`left:0;top:540px;width:1080px;text-align:center;font:500 58px/1.1 R;color:${PALE}`,`<div class="w">${o.sub}</div>`),a+.35,b,{dy:20,fo:.08})});

/* ---------- brand ending ---------- */
bg('#fff',E0,DUR);
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1071,sections:[[0,B0,'MIN',.13,0,1],[B0,BT[2],'CG',.15,1,0],[BT[2],DUR,'POP',.15,1,1]],ticks:[0.4,3.0]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
