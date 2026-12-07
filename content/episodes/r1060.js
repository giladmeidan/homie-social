// Reel H60 (1060) — Pick one · style C (clean editorial, white, thin lines) · voiced. C24: what covers your bedroom window.
// Slot "2026-12-07 13" (Monday 13:00 → Pick one).
// Cover (white): "מה יש לכם / על החלון?" + four numbered cards, the same bedroom window with four coverings, each in its
//   signature state (1 electric shutter fully down / 2 manual shutter stuck halfway, strap / 3 curtain, light through / 4 nothing, big sun).
// Hook "השמש / לא מחכה." while the same sunrise climbs in all four windows and each covering reacts (one sunrise, four results)
// -> prompt pill "מה אצלכם? מספר בתגובות." at 2.6 s, stays to the brand ending -> one beat per card -> white brand ending.
const DUR=13.0;
const COVER_END=0.4,P0=2.6,B0=5.6,E0=12.2;
const BT=[B0,7.25,8.9,10.55,E0];          // beat starts (4 beats) and end
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;
const LINEC='#D6DEEA';

/* ---------- small static wordmark (black on white), frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- one bedroom window (scene box 430 x 216): window x 115-315, y 8-150; floor light below ---------- */
const WX=115,WY=8,WW=200,WH=142;
const windowSVG=(k,pf)=>{const id=`${pf}w${k}`;
  let cover='';
  if(k===0||k===1){ // roller shutter: slats in a group moved by .sh, box on top
    cover=`<g clip-path="url(#${id})"><g class="sh" data-k="${k}">
      <rect x="${WX}" y="${WY}" width="${WW}" height="${WH}" fill="#DCE3EE"/>
      ${Array.from({length:10},(_,j)=>`<path d="M${WX} ${WY+14.2*(j+1)-2} L${WX+WW} ${WY+14.2*(j+1)-2}" stroke="${INK}" stroke-width="2.5"/>`).join('')}
      <path d="M${WX} ${WY+WH-1} L${WX+WW} ${WY+WH-1}" stroke="${INK}" stroke-width="7"/></g></g>`}
  if(k===2){ // curtain: two panels
    cover=`<g clip-path="url(#${id})"><g class="cr cr0" data-c="${WX+2} ${WY}"><path d="M${WX-6} ${WY} L${WX+104} ${WY} Q${WX+94} ${WY+70} ${WX+108} ${WY+WH+4} L${WX-6} ${WY+WH+4}Z" fill="#fff" fill-opacity=".86" stroke="${INK}" stroke-width="4"/>
      <path d="M${WX+30} ${WY+6} Q${WX+24} ${WY+70} ${WX+34} ${WY+WH} M${WX+66} ${WY+6} Q${WX+60} ${WY+70} ${WX+72} ${WY+WH}" stroke="${LINEC}" stroke-width="4" fill="none"/></g>
      <g class="cr cr1" data-c="${WX+WW-2} ${WY}"><path d="M${WX+WW+6} ${WY} L${WX+WW-74} ${WY} Q${WX+WW-62} ${WY+70} ${WX+WW-78} ${WY+WH+4} L${WX+WW+6} ${WY+WH+4}Z" fill="#fff" fill-opacity=".86" stroke="${INK}" stroke-width="4"/>
      <path d="M${WX+WW-34} ${WY+6} Q${WX+WW-26} ${WY+70} ${WX+WW-38} ${WY+WH}" stroke="${LINEC}" stroke-width="4" fill="none"/></g></g>
      <path d="M${WX-20} ${WY+2} L${WX+WW+20} ${WY+2}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`}
  const extra=k===0?`<g transform="translate(346 60)"><rect x="0" y="0" width="40" height="62" rx="7" fill="#fff" stroke="${INK}" stroke-width="4"/>
      <path d="M20 12 L12 24 L28 24Z" fill="${INK}"/><path class="dn" d="M20 50 L12 38 L28 38Z" fill="${BLUE}"/></g>`
    :k===1?`<g class="strap" data-c="78 30"><path d="M92 20 L78 30 L78 132" stroke="${BLUE}" stroke-width="8" fill="none" stroke-linecap="round"/></g>
      <rect x="64" y="104" width="28" height="44" rx="5" fill="#fff" stroke="${INK}" stroke-width="4"/>`:'';
  return `<defs><clipPath id="${id}"><rect x="${WX}" y="${WY}" width="${WW}" height="${WH}"/></clipPath></defs>
    <path class="beam" d="M${WX+8} 158 L${WX+WW-8} 158 L392 214 L38 214Z" fill="${BLUE}" opacity=".4"/>
    <path d="M14 214 L416 214" stroke="${INK}" stroke-width="5"/>
    <g clip-path="url(#${id})"><rect x="${WX}" y="${WY}" width="${WW}" height="${WH}" fill="#fff"/>
      <g class="sun" data-k="${k}"><circle cx="${WX+WW/2+20}" cy="0" r="30" fill="${BLUE}"/>
        <g class="rays">${Array.from({length:8},(_,j)=>{const a=j*Math.PI/4;return `<path d="M${(WX+WW/2+20)+Math.cos(a)*40} ${Math.sin(a)*40} L${(WX+WW/2+20)+Math.cos(a)*54} ${Math.sin(a)*54}" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/>`}).join('')}</g></g>
      <path d="M${WX} ${WY+WH-24} L${WX+30} ${WY+WH-46} L${WX+62} ${WY+WH-30} L${WX+100} ${WY+WH-58} L${WX+140} ${WY+WH-34} L${WX+WW} ${WY+WH-50} L${WX+WW} ${WY+WH} L${WX} ${WY+WH}Z" fill="${INK}"/></g>
    ${cover}
    <rect x="${WX}" y="${WY}" width="${WW}" height="${WH}" fill="none" stroke="${INK}" stroke-width="7"/>
    ${k===2?'':`<path d="M${WX+WW/2} ${WY} L${WX+WW/2} ${WY+WH}" stroke="${INK}" stroke-width="4"/>`}
    ${k<2?`<rect x="${WX-8}" y="${WY-8}" width="${WW+16}" height="14" rx="4" fill="${INK}"/>`:''}
    <rect x="${WX-14}" y="${WY+WH}" width="${WW+28}" height="9" rx="3" fill="${INK}"/>
    ${extra}`};

/* ---------- the four numbered cards (430 x 290), RTL: 1 top-right, 2 top-left, 3 bottom-right, 4 bottom-left ---------- */
const CW=430,CH=290,COLX=[560,90],ROWY=[660,970];
const POS=[[0,0],[1,0],[0,1],[1,1]].map(([c,r])=>({x:COLX[c],y:ROWY[r]}));
const OPTS=[
  {n:'1',label:'תריס חשמלי',l1:'תריס חשמלי.',sub:'כפתור אחד. חושך מלא.',say:'תריס חשמלי.'},
  {n:'2',label:'תריס ידני',l1:'תריס ידני.',sub:'נתקע באמצע. כל פעם.',say:'תריס ידני.'},
  {n:'3',label:'וילון',l1:'וילון.',sub:'והאור עובר. בשש בבוקר.',say:'וילון.'},
  {n:'4',label:'כלום',l1:'כלום.',sub:'קמים עם השמש.',say:'בלי כלום.'}];
const cardHTML=(o,i,pf)=>{const p=POS[i];
  return `<div class="cd c${i}" style="position:absolute;left:${p.x}px;top:${p.y}px;width:${CW}px;height:${CH}px;transform-origin:50% 50%;direction:rtl">
   <div class="fr" style="position:absolute;inset:0;border-radius:30px;background:#fff;border:5px solid ${INK};box-sizing:border-box"></div>
   <svg style="position:absolute;left:0;top:8px" width="${CW}" height="216" viewBox="0 0 430 216">${windowSVG(i,pf)}</svg>
   <div style="position:absolute;left:0;right:0;bottom:0;height:62px;border-top:4px solid ${INK};display:flex;align-items:center;justify-content:center;gap:14px;direction:rtl">
     <div style="width:50px;height:50px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 36px/50px R">${o.n}</div>
     <div class="w" style="font:700 40px/1 R;color:${INK};white-space:nowrap">${o.label}</div></div></div>`};
const sceneHTML=pf=>OPTS.map((o,i)=>cardHTML(o,i,pf)).join('');

/* shutter level L (0 open .. 1 closed) per card and time */
const SIG=[1,.5,0,0];                       // the cover's signature state
const shutterL=(k,t,act,cover)=>{
  if(cover)return SIG[k];
  if(k===0){ if(act===0){const u=seg(t,BT[0]+.3,1.0);return u*u*(3-2*u)}
    if(act<0&&t<B0){const u=(Math.sin((t-COVER_END)*1.5-Math.PI/2)+1)/2;return 1-u}   // rolls up and down smoothly
    return t>=BT[1]?1:.0}
  if(k===1){ // jerks, always stuck at about half
    const base=act===1?seg(t,BT[1]+.3,1.0):((t-COVER_END)%2.2)/2.2;
    const steps=Math.floor(base*5)/5;return Math.min(.5,steps*.75)+(act===1&&base>=.7?Math.sin(t*40)*.012:0)}
  return 0};
const sunY=(t,cover)=>cover?52:lerpS(150,52,seg(t,COVER_END,2.2));
function lerpS(a,b,u){u=u*u*(3-2*u);return a+(b-a)*u}

function animate(root,t,act,cover){
  const q=s=>root.querySelector(s);
  const sy=sunY(t,cover);
  root.querySelectorAll('.sun').forEach(g=>{g.setAttribute('transform',`translate(0 ${sy})`);
    const k=+g.dataset.k;const r=g.querySelector('.rays');const cx=WX+WW/2+20;
    r.setAttribute('transform',`rotate(${cover?0:t*(act===3?60:25)} ${cx} 0)`)});
  for(let k=0;k<4;k++){
    const card=q('.c'+k);const L=shutterL(k,t,act,cover);
    const sh=card.querySelector('.sh');if(sh)sh.setAttribute('transform',`translate(0 ${-(1-L)*WH})`);
    const rise=1-clamp((sy-52)/98);           // 0 before sunrise .. 1 up
    let light=(1-L)*(k===2?.45:1)*rise;
    if(k===3)light=rise*(act===3?1:.9);
    card.querySelector('.beam').setAttribute('opacity',(.08+.5*light).toFixed(3));
    if(k===2){const sw=cover?0:Math.sin(t*(act===2?3.2:1.6))*(act===2?7:3.5);
      card.querySelector('.cr0').setAttribute('transform',`rotate(${sw} ${WX+2} ${WY})`);
      card.querySelector('.cr1').setAttribute('transform',`rotate(${-sw*.8} ${WX+WW-2} ${WY})`)}
    if(k===1){const st=card.querySelector('.strap');const a=cover?0:(act===1?Math.sin(t*14)*4:Math.sin(t*3)*1.5);st.setAttribute('transform',`rotate(${a} 78 30)`)}
    if(k===0){const dn=card.querySelector('.dn');dn.setAttribute('opacity',cover?1:(act===0&&t<BT[0]+1.3?(Math.sin(t*20)>0?1:.35):1))}
  }
  let hi=-1;if(!cover&&act<0&&t>=P0&&t<B0)hi=Math.floor((t-P0)/.62)%4;
  OPTS.forEach((o,i)=>{const c=q('.c'+i);const on=act===i;const kk=on?outBack(seg(t,BT[i],.35)):0;const fl=hi===i?1:0;
    c.style.transform=`scale(${1+.06*kk+.03*fl})`;c.style.opacity=act<0||on?1:.3;c.style.zIndex=on?2:1;
    const fr=c.querySelector('.fr');fr.style.borderColor=on||fl?BLUE:INK;fr.style.borderWidth=on?'10px':(fl?'8px':'5px')});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(400,'מה יש לכם',INK,112)}${hl(526,'על החלון?',BLUE,112)}${sceneHTML('cv')}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'מה יש לכם על החלון?'};

/* ---------- background ---------- */
bg('#fff',0,DUR);

/* ---------- the live scene (the sunrise starts right after the cover) ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML('sc'));
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
ev(COVER_END+.05,'whoosh',.45);
BT.slice(0,4).forEach((b,i)=>ev(b+.05,i%2?'swish':'whoosh2',.5));

/* ---------- hook ---------- */
caption(400,['השמש','לא מחכה.'],COVER_END,B0,{say:'השמש לא מחכה.',fs:112,cols:[INK,BLUE],fo:.1});

/* ---------- the prompt (by 3 s), under the cards, stays to the brand ending ---------- */
const promptHTML=`<div style="position:absolute;left:60px;top:0;width:960px;height:124px;border-radius:62px;background:${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:20px;font:600 80px/1 F;color:#fff"><div>מה אצלכם?</div><div style="color:${NAMEC}">מספר בתגובות.</div></div></div>`;
const pr=$(`left:0;top:1276px;width:1080px;height:124px;z-index:9`,promptHTML);
at(pr,P0,E0,{say:'מה אצלכם? בתגובות.',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.1)/.4)*Math.PI)*.06:0;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:2.6,text:'מה אצלכם? מספר בתגובות.'};

/* ---------- one beat per card ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(400,[o.l1],a+.05,b,{say:o.say,fs:112,c:i===3?BLUE:INK,fo:.08,sfx:i?'pop2':'pop',v:.7});
  at($(`left:0;top:540px;width:1080px;text-align:center;font:500 58px/1.1 R;color:${MUTED}`,`<div class="w">${o.sub}</div>`),a+.35,b,{dy:20,fo:.08})});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1060,sections:[[0,B0,'MIN',.13,0,1],[B0,BT[2],'FC',.15,1,0],[BT[2],DUR,'POP',.15,1,1]],ticks:[0.4,2.6]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
