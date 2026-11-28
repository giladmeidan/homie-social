// Reel H43 (1043) — Pick one · style B (kinetic type + drawn objects) · voiced. C19 (follow-up of H39): "when is it OK to drill?".
// Slot "2026-11-28 20" (Saturday 20:00 → Pick one).
// Cover (black): "מתי בסדר / לקדוח?" + a white wall panel with a drill boring a hole (dust falling) next to a wall clock at 8:00,
// and the four numbered options already on screen (1 8 בבוקר / 2 צהריים / 3 שישי בבוקר / 4 אף פעם).
// Hook "מישהו תמיד / יכעס." while the clock jumps between the four times, the drill buzzes and each option flashes ->
// prompt pill "בחרו שעה. בתגובות." at 2.8 s -> one beat per option (the clock goes to its time, the option lifts blue, the others dim) -> wordmark.
const DUR=13.8;
const COVER_END=0.4,P0=2.8,B0=5.4,E0=13.0;
const BT=[B0,7.3,9.2,11.1,E0];          // beat starts (4 beats) and end
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;

/* ---------- small static wordmark (white on black), frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';wm.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- the options: 2 x 2 numbered pills, RTL (1 top-right, 2 top-left, 3 bottom-right, 4 bottom-left) ---------- */
const PW=410,PH=110,COLX=[575,95],ROWY=[1080,1210];
const POS=[[0,0],[1,0],[0,1],[1,1]].map(([c,r])=>({x:COLX[c],y:ROWY[r]}));
const OPTS=[
  {n:'1',label:'8 בבוקר',l1:'שמונה בבוקר.',sub:'כולם כבר ערים. כמעט.',say:'שמונה בבוקר.',h:8,m:0,read:'08:00'},
  {n:'2',label:'צהריים',l1:'בצהריים.',sub:'ומי שעובדים מהבית? שומעים.',say:'בצהריים.',h:13,m:0,read:'13:00'},
  {n:'3',label:'שישי בבוקר',l1:'שישי בבוקר.',sub:'כולם בבית. כולם שומעים.',say:'שישי בבוקר.',h:10,m:0,read:'שישי · 10:00'},
  {n:'4',label:'אף פעם',l1:'אף פעם.',sub:'ווים עם דבק. ומדף שנפל.',say:'אף פעם.',h:0,m:0,read:'אף פעם'}];
const pillHTML=(o,i)=>{const p=POS[i];
  return `<div class="pl p${i}" style="position:absolute;left:${p.x}px;top:${p.y}px;width:${PW}px;height:${PH}px;transform-origin:50% 50%;direction:rtl">
   <div class="fr" style="position:absolute;inset:0;border-radius:55px;background:#fff;border:6px solid #fff;box-sizing:border-box"></div>
   <div style="position:absolute;right:14px;top:14px;width:82px;height:82px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 54px/82px R">${o.n}</div>
   <div class="w" style="position:absolute;right:112px;left:12px;top:0;height:${PH}px;display:flex;align-items:center;justify-content:center;font:700 56px/1 R;color:${INK}">${o.label}</div></div>`};

/* ---------- the wall: a white panel with a drill, the hole, dust, and a wall clock ---------- */
const WX=90,WY=660,WW=900,WH=400,CX=650,CY=232,CR=140;
const wallHTML=()=>`<div style="position:absolute;left:${WX}px;top:${WY}px;width:${WW}px;height:${WH}px;border-radius:36px;background:#fff;overflow:hidden">
 <div class="q w" style="position:absolute;left:0;width:${WW}px;top:18px;text-align:center;font:600 54px/1 F;color:${INK}">מתי בסדר לקדוח?</div>
 <svg style="position:absolute;left:0;top:0" width="${WW}" height="${WH}" viewBox="0 0 ${WW} ${WH}">
  <g class="pic" opacity="0"><rect x="70" y="40" width="150" height="110" rx="6" fill="#fff" stroke="${INK}" stroke-width="7"/>
   <path d="M90 130 L130 85 L160 115 L180 98 L202 130Z" fill="${PALE}"/><circle cx="185" cy="70" r="12" fill="${PALE}"/>
   <rect x="120" y="28" width="50" height="26" rx="4" fill="${BLUE}" transform="rotate(-6 145 41)"/></g>
  <path d="M372 170 L350 150 M392 168 L410 140 M378 212 L362 236 M398 210 L420 228" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="385" cy="190" r="15" fill="${INK}"/>
  ${Array.from({length:7},(_,k)=>`<circle class="du du${k}" cx="385" cy="200" r="${4+(k%3)*2}" fill="${INK}"/>`).join('')}
  <g class="drill">
   ${[0,1].map(k=>`<path class="bz bz${k}" d="M${150-k*22} ${118-k*20} Q${200} ${96-k*26} ${250+k*22} ${118-k*20}" fill="none" stroke="${BLUE}" stroke-width="8" stroke-linecap="round"/>`).join('')}
   <rect x="300" y="183" width="78" height="14" rx="4" fill="${INK}"/>
   <g class="spir">${[0,1,2,3].map(k=>`<path d="M${308+k*18} 183 L${318+k*18} 197" stroke="${BLUE}" stroke-width="5"/>`).join('')}</g>
   <rect x="262" y="168" width="44" height="44" rx="8" fill="${INK}"/>
   <path d="M110 230 L190 230 L178 330 L118 330Z" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
   <rect x="70" y="146" width="200" height="88" rx="34" fill="#fff" stroke="${INK}" stroke-width="8"/>
   <rect x="96" y="172" width="70" height="14" rx="7" fill="${PALE}"/>
   <path d="M190 236 Q204 252 192 268" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
   <rect x="92" y="322" width="114" height="44" rx="10" fill="${BLUE}" stroke="${INK}" stroke-width="7"/>
  </g>
  <circle cx="${CX}" cy="${CY}" r="${CR}" fill="#fff" stroke="${INK}" stroke-width="10"/>
  ${Array.from({length:12},(_,k)=>{const a=k*Math.PI/6,r1=CR-(k%3?20:30),r2=CR-10;return `<path d="M${CX+Math.sin(a)*r1} ${CY-Math.cos(a)*r1} L${CX+Math.sin(a)*r2} ${CY-Math.cos(a)*r2}" stroke="${INK}" stroke-width="${k%3?5:9}" stroke-linecap="round"/>`}).join('')}
  <path class="hh" d="M${CX} ${CY} L${CX} ${CY-72}" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>
  <path class="mh" d="M${CX} ${CY} L${CX} ${CY-112}" stroke="${BLUE}" stroke-width="9" stroke-linecap="round"/>
  <circle cx="${CX}" cy="${CY}" r="13" fill="${INK}"/>
  <rect x="${CX-96}" y="${CY+52}" width="192" height="48" rx="24" fill="${SOFT}" stroke="#fff" stroke-width="4"/>
  <text class="rd" x="${CX}" y="${CY+87}" text-anchor="middle" direction="rtl" font-family="R" font-weight="700" font-size="34" fill="${INK}">08:00</text>
 </svg></div>`;
const sceneHTML=()=>wallHTML()+OPTS.map(pillHTML).join('');

// clock angle helpers (degrees, clockwise from 12)
const ang=o=>({h:((o.h%12)+o.m/60)*30,m:o.m*6});
const HOOK_T=[0.4,1.0,1.6,2.2];          // the clock jumps between the four times during the hook
function animate(root,t,act,cover){
  // which option is "on" in the clock: during the hook it cycles, in a beat it's the beat's option
  let ci=0,hi=-1,k=1,since=9;
  if(cover){ci=0}
  else if(act>=0){ci=act;since=t-BT[act]}
  else {for(let j=0;j<4;j++)if(t>=HOOK_T[j]){ci=j;since=t-HOOK_T[j]} if(t<B0)hi=ci; if(t>=2.8&&t<B0){ci=Math.floor((t-2.8)/.65)%4;since=((t-2.8)%.65);hi=-1}}
  // hands
  const prev=OPTS[(ci+3)%4],cur=OPTS[ci];k=outCubic(clamp(since/.3));
  let A=ang(cur),P=ang(prev);
  if(ci===3&&!cover){const s=(act===3?t-BT[3]:since);A={h:P.h+s*220,m:P.m+s*1500};k=1}
  const hA=P.h+(A.h-P.h+(A.h<P.h&&ci!==3?360:0))*k,mA=P.m+(A.m-P.m+(A.m<P.m&&ci!==3?360:0))*k;
  root.querySelector('.hh').setAttribute('transform',`rotate(${hA} ${CX} ${CY})`);
  root.querySelector('.mh').setAttribute('transform',`rotate(${mA} ${CX} ${CY})`);
  root.querySelector('.rd').textContent=cur.read;
  // drill: buzzes (shakes), except in "never"
  const off=act===3;const dr=root.querySelector('.drill');
  const sh=off?0:(cover?0:Math.sin(t*90)*3);
  dr.setAttribute('transform',`translate(${sh+(off?-40*outCubic(clamp((t-BT[3])/.3)):0)} ${Math.cos(t*77)*(off?0:2)})`);
  dr.setAttribute('opacity',off?.3:1);
  root.querySelector('.spir').setAttribute('transform',`translate(${off?0:((t*120)%18)} 0)`);
  [0,1].forEach(j=>root.querySelector('.bz'+j).setAttribute('opacity',off?0:(cover?1:(Math.sin(t*14-j*1.6)>-.2?1:.15))));
  // dust falling from the hole
  for(let j=0;j<7;j++){const d=root.querySelector('.du'+j);const p=cover?((j*.37)%1):((t*.9+j/7)%1);
    d.setAttribute('cx',385+(j%2?1:-1)*(6+p*24*(1+j%3)*.6));d.setAttribute('cy',204+p*p*170);d.setAttribute('opacity',off?0:(1-p))}
  // picture on tape in "never"
  const pic=root.querySelector('.pic');pic.setAttribute('opacity',off?1:0);
  if(off){const q=outBack(clamp((t-BT[3]-.2)/.35));pic.setAttribute('transform',`translate(0 ${(1-q)*-30}) rotate(${-3+Math.sin(t*3)*1.5} 145 95)`)}
  root.querySelector('.q').style.opacity=cover?0:1;
  // pills
  OPTS.forEach((o,i)=>{const c=root.querySelector('.p'+i);const on=act===i;const kk=on?outBack(seg(t,BT[i],.35)):0;
    const fl=hi===i?1:0;
    c.style.transform=`scale(${1+.07*kk+.04*fl})`;c.style.opacity=act<0||on?1:.28;
    const fr=c.querySelector('.fr');fr.style.borderColor=on||fl?BLUE:'#fff';fr.style.borderWidth=on?'12px':(fl?'9px':'6px')});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(400,'מתי בסדר','#fff',118)}${hl(528,'לקדוח?',BLUE,118)}${sceneHTML()}`);
animate(cov,0.6,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'מתי בסדר לקדוח?'};

/* ---------- background ---------- */
bg(INK,0,DUR);

/* ---------- the live scene (moving from the first frame after the cover) ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML());
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
HOOK_T.forEach(t=>ev(t+.02,'pin',.6));
OPTS.forEach((o,i)=>ev(BT[i]+.25,i===3?'boing':'pop',.5));

/* ---------- hook ---------- */
caption(400,['מישהו תמיד','יכעס.'],COVER_END,B0,{say:'מישהו תמיד יכעס.',fs:114,cols:['#fff',BLUE],fo:.1,sfx:'thud'});

/* ---------- the prompt (by 3 s), under the options, stays to the brand ending ---------- */
const promptHTML=`<div style="position:absolute;left:110px;top:0;width:860px;height:130px;border-radius:65px;background:#fff;box-sizing:border-box;display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:24px;font:600 90px/1 F;color:${INK}"><div>בחרו שעה.</div><div style="color:${BLUE}">בתגובות.</div></div></div>`;
const pr=$(`left:0;top:1346px;width:1080px;height:130px;z-index:9`,promptHTML);
at(pr,P0,E0,{say:'תבחרו שעה בתגובות.',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.0)/.4)*Math.PI)*.06:0;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:2.8,text:'בחרו שעה. בתגובות.'};

/* ---------- one beat per option ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(410,[o.l1],a+.05,b,{say:o.say,fs:112,c:i===3?BLUE:'#fff',fo:.08,sfx:i?'pop2':'whoosh',v:.8});
  at($(`left:0;top:548px;width:1080px;text-align:center;font:500 60px/1.1 R;color:${NAMEC}`,`<div class="w">${o.sub}</div>`),a+.35,b,{dy:20,fo:.08})});

/* ---------- brand ending ---------- */
bg('#fff',E0,DUR);
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1043,sections:[[0,B0,'FC',.13,0,1],[B0,BT[3],'POP',.15,1,0],[BT[3],DUR,'CG',.15,1,1]],ticks:[0.4,2.8]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
