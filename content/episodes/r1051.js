// Reel H51 (1051) — Experiment (b) · style B (kinetic type + drawn objects) · voiced. X2: a remake of H15 "איזו עיר אתם?" as ONE round.
// Slot "2026-12-02 20" (Wednesday 20:00 → Experiment).
// Test: H15 was a 26 s three-round game (IG 3.07x typical, but 84% skip). Does the same game hold as one 12.6 s round,
// with the question and all three answers in frame 0 and the prompt at 3.0 s?
// Cover (black): "בוקר שבת. / מה אתם?" + three numbered answer rows, each with a drawn object (1 ריצה עד הים: waves and a running shoe /
// 2 פיקניק בפארק: a tree over a checked blanket / 3 קפה בפינה: a cup with steam), and the timer bar full.
// The question stays as the hook while the waves roll, the tree sways, the steam rises and the timer drains ->
// prompt pill "מספר ועיר. בתגובות." at 3.0 s with a 3-2-1 count -> time's up -> one beat per answer: the row lifts blue and gives the city
// near home (תל אביב / רמת גן / גבעתיים) -> "בשביל הכיף." -> white brand ending.
const DUR=12.6;
const COVER_END=0.3,P0=3.0,B0=6.0,E0=11.8;
const BT=[B0,7.6,9.2,10.8];              // three beats, then the outro (10.8-11.8)
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;

/* ---------- small static wordmark (white on black), frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:282px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';wm.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- the three answers ---------- */
const RX=90,RW=900,RH=150,ROWY=[690,860,1030];
const OPTS=[
  {n:'1',label:'ריצה עד הים',city:'תל אביב.',sub:'הים בסוף הרחוב.'},
  {n:'2',label:'פיקניק בפארק',city:'רמת גן.',sub:'פארק גדול ליד הבית.'},
  {n:'3',label:'קפה בפינה',city:'גבעתיים.',sub:'קפה למטה. בלי למהר.'}];
const OBJ=[
  // 1: the sea (waves) and a running shoe
  `<svg width="230" height="130" viewBox="0 0 230 130"><defs><clipPath id="cs1"><rect x="0" y="0" width="230" height="130" rx="22"/></clipPath></defs>
   <g clip-path="url(#cs1)"><rect x="0" y="70" width="230" height="60" fill="${SOFT}"/>
   ${[0,1,2].map(k=>`<path class="wv wv${k}" d="M-80 ${80+k*16} ${Array.from({length:6},()=>'q 18 -12 36 0 t 36 0').join(' ')}" fill="none" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/>`).join('')}</g>
   <g class="shoe"><path d="M118 58 L118 34 Q118 24 130 26 L150 34 Q178 40 190 52 Q198 58 196 64 L118 64Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
   <path d="M114 66 L200 66" stroke="${BLUE}" stroke-width="9" stroke-linecap="round"/><path d="M134 36 L142 46 M146 38 L152 48" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g></svg>`,
  // 2: a tree over a checked picnic blanket
  `<svg width="230" height="130" viewBox="0 0 230 130">
   <path d="M30 118 L60 92 L200 92 L176 118Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
   ${[0,1,2,3].map(k=>`<path d="M${66+k*34} 92 L${48+k*34} 118" stroke="${BLUE}" stroke-width="7"/>`).join('')}
   <path d="M44 106 L190 106" stroke="${BLUE}" stroke-width="6"/>
   <rect x="138" y="44" width="14" height="50" rx="4" fill="${INK}"/>
   <g class="crown"><circle cx="145" cy="40" r="34" fill="${PALE}" stroke="${INK}" stroke-width="6"/><circle cx="130" cy="34" r="7" fill="#fff"/></g></svg>`,
  // 3: a cup of coffee with steam
  `<svg width="230" height="130" viewBox="0 0 230 130">
   ${[0,1,2].map(k=>`<path class="st st${k}" d="M${92+k*22} 60 q -10 -12 0 -24 q 10 -12 0 -24" fill="none" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/>`).join('')}
   <path d="M70 66 L160 66 L152 108 Q150 118 140 118 L90 118 Q80 118 78 108Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
   <path d="M158 76 Q184 76 180 92 Q176 104 154 102" fill="none" stroke="${INK}" stroke-width="6"/>
   <path d="M60 122 L170 122" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><rect x="84" y="80" width="62" height="10" rx="5" fill="${BLUE}"/></svg>`];
const rowHTML=(o,i)=>`<div class="rw r${i}" style="position:absolute;left:${RX}px;top:${ROWY[i]}px;width:${RW}px;height:${RH}px;transform-origin:50% 50%;direction:rtl">
   <div class="fr" style="position:absolute;inset:0;border-radius:40px;background:#fff;border:6px solid #fff;box-sizing:border-box"></div>
   <div style="position:absolute;right:26px;top:27px;width:96px;height:96px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 62px/96px R">${o.n}</div>
   <div class="w" style="position:absolute;right:146px;top:0;height:${RH}px;display:flex;align-items:center;font:700 62px/1 R;color:${INK};white-space:nowrap">${o.label}</div>
   <div style="position:absolute;left:18px;top:10px;width:230px;height:130px">${OBJ[i]}</div></div>`;
const barHTML=()=>`<div style="position:absolute;left:160px;top:1212px;width:680px;height:24px;border-radius:12px;background:#3A3A3A;overflow:hidden">
   <div class="bf" style="position:absolute;right:0;top:0;height:24px;width:680px;border-radius:12px;background:${BLUE}"></div></div>
   <div class="cd" style="position:absolute;left:862px;top:1190px;width:68px;height:68px;border-radius:50%;background:#fff;color:${INK};text-align:center;font:700 44px/68px R;opacity:0">3</div>`;
const sceneHTML=()=>OPTS.map(rowHTML).join('')+barHTML();

const T_BAR0=COVER_END,T_BAR1=B0-.15;
function animate(root,t,act,cover){
  // waves roll, the shoe runs
  [0,1,2].forEach(k=>root.querySelector('.wv'+k).setAttribute('transform',`translate(${cover?k*12:((t*70+k*24)%72)} 0)`));
  root.querySelector('.shoe').setAttribute('transform',cover?'':`translate(${Math.sin(t*5)*8} ${-Math.abs(Math.sin(t*9))*10}) rotate(${Math.sin(t*9)*5} 156 50)`);
  // the tree sways
  root.querySelector('.crown').setAttribute('transform',`rotate(${cover?0:Math.sin(t*2.6)*6} 145 90)`);
  // steam rises
  for(let k=0;k<3;k++){const p=cover?((k*.33)%1):((t*.7+k*.33)%1);const s=root.querySelector('.st'+k);
    s.setAttribute('transform',`translate(${Math.sin(t*3+k)*3} ${-p*18})`);s.setAttribute('opacity',cover?.9:Math.sin(p*Math.PI))}
  // the timer drains until time's up
  const k=cover?0:clamp((t-T_BAR0)/(T_BAR1-T_BAR0));
  const bf=root.querySelector('.bf');bf.style.width=(680*(1-k))+'px';
  root.querySelector('.bf').parentNode.style.opacity=act>=0||t>=E0?0:1;
  const cd=root.querySelector('.cd');
  if(!cover&&t>=P0&&t<B0){const n=3-Math.min(2,Math.floor(t-P0));const f=(t-P0)%1;cd.textContent=n;cd.style.opacity=1;cd.style.transform=`scale(${1+.25*(1-outCubic(clamp(f/.25)))})`}
  else cd.style.opacity=0;
  // rows
  OPTS.forEach((o,i)=>{const c=root.querySelector('.r'+i);const on=act===i;const kk=on?outBack(seg(t,BT[i],.35)):0;
    c.style.transform=`scale(${1+.05*kk})`;c.style.opacity=act<0||on?1:.28;
    const fr=c.querySelector('.fr');fr.style.borderColor=on?BLUE:'#fff';fr.style.borderWidth=on?'12px':'6px'});
}
const actAt=t=>{if(t<B0||t>=BT[3])return -1;for(let i=0;i<3;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(400,'בוקר שבת.','#fff',118)}${hl(528,'מה אתם?',BLUE,118)}${sceneHTML()}`);
animate(cov,0.6,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.15,title:'בוקר שבת. מה אתם?'};

/* ---------- background ---------- */
bg(INK,0,E0);

/* ---------- the live scene (moving from the first frame after the cover) ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML());
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
[P0,P0+1,P0+2].forEach(t=>ev(t+.02,'pin',.6));
ev(B0-.12,'ding',.6);
OPTS.forEach((o,i)=>ev(BT[i]+.2,'pop',.5));

/* ---------- hook: the question itself, read out, over the moving answers ---------- */
caption(400,['בוקר שבת.','מה אתם?'],COVER_END,B0,{say:'בוקר שבת, מה אתם?',fs:118,cols:['#fff',BLUE],anim:'none',fo:.1});

/* ---------- the prompt (by 3 s), under the answers, stays to the brand ending ---------- */
const promptHTML=`<div style="position:absolute;left:100px;top:0;width:880px;height:130px;border-radius:65px;background:#fff;box-sizing:border-box;display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:22px;font:600 90px/1 F;color:${INK};white-space:nowrap"><div>מספר ועיר.</div><div style="color:${BLUE}">בתגובות.</div></div></div>`;
const pr=$(`left:0;top:1266px;width:1080px;height:130px;z-index:9`,promptHTML);
at(pr,P0,E0,{say:'מספר ועיר, בתגובות.',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-.2)/.45)*Math.PI)*.07:0;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:3.0,text:'מספר ועיר. בתגובות.'};

/* ---------- one beat per answer: the city near home ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(410,[o.city],a+.05,b,{say:o.city,fs:118,c:i===1?BLUE:'#fff',fo:.08,sfx:i?'pop2':'whoosh',v:.8});
  at($(`left:0;top:560px;width:1080px;text-align:center;font:500 60px/1.1 R;color:${NAMEC}`,`<div class="w">${o.sub}</div>`),a+.3,b,{dy:20,fo:.08})});

/* ---------- outro: just for fun, the prompt pulses ---------- */
at($(`left:0;top:470px;width:1080px;text-align:center;font:500 64px/1.1 R;color:#C9C9C9`,`<div class="w">בשביל הכיף.</div>`),BT[3]+.05,E0,{dy:20,fo:.08});

/* ---------- brand ending ---------- */
bg('#fff',E0,DUR);
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1051,sections:[[0,B0,'MIN',.13,0,1],[B0,BT[3],'POP',.15,1,0],[BT[3],DUR,'DET',.15,1,1]],ticks:[0.3,3.0]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
