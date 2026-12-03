// Reel H53 (1053) — Pick one · style B (kinetic type on black, four big drawn objects) · voiced. C22: only one extra comes with the flat.
// Slot "2026-12-03 20" (Thursday 20:00 → Pick one).
// Cover (black): "רק אחד. / מה לוקחים?" + four numbered white cards with real objects in their final state
//   (1 parking: a blue car in a marked bay under a P sign / 2 storage: a half-open door, a bike and boxes inside /
//    3 balcony: a chair, a mug with steam and a plant behind the railing / 4 ממ״ד: a heavy door with a lever handle and a vent).
// Hook "יש מקום / רק לאחד." while the car rolls, the storage door swings, the chair rocks, the handle turns,
// and a blue frame jumps from card to card -> prompt pill "אחד בלבד. בתגובות." at 2.9 s, on screen to the brand ending
// -> one beat per card (it lifts with a blue frame, its object plays, the others dim) -> white brand ending.
const DUR=13.0;
const COVER_END=0.4,P0=2.9,B0=5.8,E0=12.2;
const BT=[B0,7.4,9.0,10.6,E0];           // beat starts (4 beats) and end
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;
const LINEC='#D6DEEA';

/* ---------- small static wordmark (white on black), frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:282px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';wm.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- the four objects (scene box 430 x 216) ---------- */
const wheel=(cx,cy)=>`<g class="wh" data-c="${cx} ${cy}"><circle cx="${cx}" cy="${cy}" r="24" fill="${INK}"/><circle cx="${cx}" cy="${cy}" r="10" fill="#fff"/>
  <path d="M${cx} ${cy-20} L${cx} ${cy-11} M${cx} ${cy+11} L${cx} ${cy+20}" stroke="#fff" stroke-width="4"/></g>`;
const sceneParking=()=>`
  <path d="M10 202 L420 202" stroke="${INK}" stroke-width="6"/>
  <path d="M40 202 L60 150 M346 202 L330 150" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <path d="M384 202 L384 70" stroke="${INK}" stroke-width="6"/>
  <rect x="352" y="12" width="64" height="64" rx="10" fill="${BLUE}" stroke="${INK}" stroke-width="4"/>
  <text x="384" y="60" text-anchor="middle" font-family="R" font-weight="700" font-size="46" fill="#fff">P</text>
  <g class="car">
    <path d="M58 176 L58 146 Q60 132 78 128 L118 124 L148 94 Q154 88 166 88 L240 88 Q252 88 260 98 L286 124 L314 128 Q330 132 330 146 L330 176 Z" fill="${BLUE}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M132 124 L156 100 L196 100 L196 124 Z M208 100 L244 100 L266 124 L208 124 Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M316 140 L330 140" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
    ${wheel(112,178)}${wheel(278,178)}
  </g>`;
const sceneStorage=()=>`
  <path d="M10 210 L420 210" stroke="${INK}" stroke-width="6"/>
  <rect x="120" y="10" width="190" height="200" fill="${INK}"/>
  <path d="M215 10 L215 40" stroke="#fff" stroke-width="3"/><circle class="bulb" cx="215" cy="48" r="10" fill="${BLUE}"/>
  <circle cx="190" cy="160" r="38" fill="none" stroke="#fff" stroke-width="6"/><circle cx="190" cy="160" r="6" fill="#fff"/>
  <path d="M190 160 L228 118 L266 118 M228 118 L214 100 L238 100" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="236" y="132" width="64" height="74" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M236 150 L300 150" stroke="${INK}" stroke-width="3"/>
  <rect x="246" y="84" width="48" height="48" fill="#fff" stroke="${INK}" stroke-width="3"/>
  <g class="door" data-h="310"><rect x="120" y="10" width="190" height="200" fill="#fff" stroke="${INK}" stroke-width="6"/>
    <path d="M140 60 L290 60 M140 110 L290 110 M140 160 L290 160" stroke="${LINEC}" stroke-width="4"/>
    <circle cx="140" cy="116" r="9" fill="${INK}"/></g>
  <rect x="116" y="6" width="198" height="206" fill="none" stroke="${INK}" stroke-width="7"/>
  <rect x="20" y="150" width="78" height="58" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M20 170 L98 170" stroke="${INK}" stroke-width="3"/>
  <rect x="332" y="160" width="84" height="48" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M374 160 L374 208" stroke="${INK}" stroke-width="3"/>`;
const sceneBalcony=()=>`
  <g class="plant" data-c="60 150"><path d="M60 150 Q34 110 22 84 M60 150 Q60 100 64 66 M60 150 Q86 112 104 92" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="22" cy="84" rx="16" ry="10" fill="${BLUE}"/><ellipse cx="64" cy="62" rx="12" ry="18" fill="${BLUE}"/><ellipse cx="106" cy="90" rx="16" ry="10" fill="${BLUE}"/></g>
  <path d="M38 150 L82 150 L76 196 L44 196 Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <g class="chair" data-c="250 196"><path d="M200 40 L214 132 L290 132" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M214 132 L206 196 M286 132 L296 196" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    <rect x="208" y="120" width="88" height="14" rx="5" fill="${BLUE}" stroke="${INK}" stroke-width="4"/></g>
  <path d="M320 130 L400 130 M334 130 L330 196 M386 130 L390 196" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <path d="M344 100 L376 100 L372 128 L348 128 Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <g class="steam"><path d="M352 92 Q346 80 352 70 Q358 60 352 48 M368 92 Q362 80 368 70 Q374 60 368 48" stroke="${BLUE}" stroke-width="4" fill="none" stroke-linecap="round"/></g>
  <path d="M10 206 L420 206" stroke="${INK}" stroke-width="7"/><path d="M10 168 L420 168" stroke="${INK}" stroke-width="5"/>
  ${[30,90,150,210,270,330,390].map(x=>`<path d="M${x} 168 L${x} 206" stroke="${INK}" stroke-width="4"/>`).join('')}`;
const sceneMamad=()=>`
  <path d="M10 210 L420 210" stroke="${INK}" stroke-width="6"/>
  <rect x="104" y="4" width="222" height="206" rx="4" fill="${INK}"/>
  <g class="mdoor" data-h="122"><rect x="122" y="20" width="186" height="190" rx="3" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <rect x="136" y="34" width="158" height="162" rx="3" fill="none" stroke="${LINEC}" stroke-width="4"/>
    ${[[146,44],[284,44],[146,186],[284,186]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="${INK}"/>`).join('')}
    <g class="lever" data-c="276 116"><rect x="206" y="108" width="76" height="16" rx="8" fill="${INK}"/><circle cx="276" cy="116" r="14" fill="${BLUE}" stroke="${INK}" stroke-width="4"/></g></g>
  <circle cx="376" cy="56" r="26" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <g class="vent" data-c="376 56"><path d="M356 56 L396 56 M376 36 L376 76" stroke="${INK}" stroke-width="4"/></g>
  <circle cx="376" cy="56" r="8" fill="${BLUE}"/>
  <rect x="24" y="168" width="58" height="40" rx="4" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M53 168 L53 140 M38 140 L68 140" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
const PLACES=[sceneParking,sceneStorage,sceneBalcony,sceneMamad];

/* ---------- the four numbered cards (430 x 290), RTL: 1 top-right, 2 top-left, 3 bottom-right, 4 bottom-left ---------- */
const CW=430,CH=290,COLX=[560,90],ROWY=[660,970];
const POS=[[0,0],[1,0],[0,1],[1,1]].map(([c,r])=>({x:COLX[c],y:ROWY[r]}));
const OPTS=[
  {n:'1',label:'חניה',l1:'חניה.',sub:'בלי סיבובים בלילה.',say:'חניה.'},
  {n:'2',label:'מחסן',l1:'מחסן.',sub:'האופניים יוצאים מהסלון.',say:'מחסן.'},
  {n:'3',label:'מרפסת',l1:'מרפסת.',sub:'בוקר בחוץ. כביסה בשמש.',say:'מרפסת.'},
  {n:'4',label:'ממ״ד',l1:'ממ״ד.',sub:'עוד חדר. עם דלת כבדה.',say:'חדר ממוגן.'}];
const cardHTML=(o,i)=>{const p=POS[i];
  return `<div class="cd c${i}" style="position:absolute;left:${p.x}px;top:${p.y}px;width:${CW}px;height:${CH}px;transform-origin:50% 50%;direction:rtl">
   <div class="fr" style="position:absolute;inset:0;border-radius:30px;background:#fff;border:5px solid #fff;box-sizing:border-box"></div>
   <svg style="position:absolute;left:0;top:8px" width="${CW}" height="216" viewBox="0 0 430 216">${PLACES[i]()}</svg>
   <div style="position:absolute;left:0;right:0;bottom:0;height:62px;border-top:4px solid ${INK};display:flex;align-items:center;justify-content:center;gap:14px;direction:rtl">
     <div style="width:50px;height:50px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 36px/50px R">${o.n}</div>
     <div class="w" style="font:700 42px/1 R;color:${INK};white-space:nowrap">${o.label}</div></div></div>`};
const sceneHTML=()=>OPTS.map(cardHTML).join('');

const ease=x=>1-Math.pow(1-clamp(x),3);
function animate(root,t,act,cover){
  const q=s=>root.querySelector(s);
  // 1 parking: the car rolls gently; on its beat it drives into the bay from the right
  {const car=q('.car');let dx=cover?0:Math.sin(t*2.6)*10;
   if(act===0)dx=(1-ease(seg(t,BT[0],.9)))*330+Math.sin(t*9)*1.5*(t>BT[0]+.9?1:0);
   if(!cover&&act>0)dx=0;
   car.setAttribute('transform',`translate(${dx} 0)`);
   root.querySelectorAll('.wh').forEach(w=>w.setAttribute('transform',`rotate(${(-dx/24*57.3)%360} ${w.dataset.c})`))}
  // 2 storage: the door swings (right hinge); on its beat it opens wide
  {const d=q('.door');let s=cover?.42:.55+.3*Math.sin(t*2.2);
   if(act===1)s=1-.82*ease(seg(t,BT[1],.6));
   if(!cover&&act>=0&&act!==1)s=.5;
   const h=+d.dataset.h;d.setAttribute('transform',`translate(${h} 0) scale(${s} 1) translate(${-h} 0)`);
   q('.bulb').setAttribute('opacity',cover?1:(act===1?(.6+.4*Math.abs(Math.sin(t*7))):.85))}
  // 3 balcony: the chair rocks, the plant sways, the steam rises
  {const sp=act===2?2:1;const ch=q('.chair');ch.setAttribute('transform',`rotate(${cover?0:Math.sin(t*3*sp)*(act===2?6:3)} ${ch.dataset.c})`);
   const pl=q('.plant');pl.setAttribute('transform',`rotate(${cover?0:Math.sin(t*2.4*sp+1)*(act===2?7:4)} ${pl.dataset.c})`);
   const st=q('.steam');const k=cover?.3:(t*.9*sp)%1;st.setAttribute('transform',`translate(0 ${-k*14})`);st.setAttribute('opacity',cover?1:1-k*.8)}
  // 4 ממ״ד: the heavy door closes on its hinge and the lever turns shut
  {const d=q('.mdoor');let s=cover?1:.86+.1*Math.sin(t*1.8);let a=cover?0:-28+22*Math.max(0,Math.sin(t*1.8));
   if(act===3){const p=ease(seg(t,BT[3],.6));s=.6+.4*p;a=-40*(1-ease(seg(t,BT[3]+.6,.35)))}
   if(!cover&&act>=0&&act!==3){s=1;a=0}
   const h=+d.dataset.h;d.setAttribute('transform',`translate(${h} 0) scale(${s} 1) translate(${-h} 0)`);
   const lv=q('.lever');lv.setAttribute('transform',`rotate(${a} ${lv.dataset.c})`);
   const v=q('.vent');v.setAttribute('transform',`rotate(${cover?0:t*120} ${v.dataset.c})`)}
  // cards: a blue frame jumps between them during the hook; on a beat the active card lifts
  let hi=-1;if(!cover&&act<0&&t>=COVER_END+.15&&t<B0)hi=Math.floor((t-COVER_END-.15)/.5)%4;
  OPTS.forEach((o,i)=>{const c=q('.c'+i);const on=act===i;const kk=on?outBack(seg(t,BT[i],.35)):0;const fl=hi===i?1:0;
    c.style.transform=`scale(${1+.06*kk+.03*fl})`;c.style.opacity=act<0||on?1:.3;c.style.zIndex=on?2:1;
    const fr=c.querySelector('.fr');fr.style.borderColor=on||fl?BLUE:'#fff';fr.style.borderWidth=on?'12px':(fl?'10px':'5px')});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(400,'רק אחד.','#fff',118)}${hl(528,'מה לוקחים?',BLUE,118)}${sceneHTML()}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'רק אחד. מה לוקחים?'};

/* ---------- background ---------- */
bg(INK,0,E0);

/* ---------- the live scene (moving from the first frame after the cover) ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML());
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
ev(COVER_END+.05,'whoosh',.45);
BT.slice(0,4).forEach((b,i)=>ev(b+.05,i%2?'swish':'whoosh2',.5));
ev(BT[3]+.62,'thud',.5);

/* ---------- hook ---------- */
caption(400,['יש מקום','רק לאחד.'],COVER_END,B0,{say:'יש מקום רק לאחד',fs:108,cols:['#fff',BLUE],fo:.1});

/* ---------- the prompt (by 3 s), under the cards, stays to the brand ending ---------- */
const promptHTML=`<div style="position:absolute;left:60px;top:0;width:960px;height:124px;border-radius:62px;background:#fff;box-sizing:border-box;display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:24px;font:600 90px/1 F;color:${INK}"><div>אחד בלבד.</div><div style="color:${BLUE}">בתגובות.</div></div></div>`;
const pr=$(`left:0;top:1284px;width:1080px;height:124px;z-index:9`,promptHTML);
at(pr,P0,E0,{say:'אחד בלבד. בתגובות.',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.0)/.4)*Math.PI)*.06:0;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:2.9,text:'אחד בלבד. בתגובות.'};

/* ---------- one beat per card ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(400,[o.l1],a+.05,b,{say:o.say,fs:112,c:i===3?BLUE:'#fff',fo:.08,sfx:i?'pop2':'pop',v:.7});
  at($(`left:0;top:540px;width:1080px;text-align:center;font:500 58px/1.1 R;color:${PALE}`,`<div class="w">${o.sub}</div>`),a+.35,b,{dy:20,fo:.08})});

/* ---------- brand ending ---------- */
bg('#fff',E0,DUR);
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1053,sections:[[0,B0,'MIN',.13,0,1],[B0,BT[2],'DET',.15,1,1],[BT[2],DUR,'FC',.15,1,0]],ticks:[0.4,2.9]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
