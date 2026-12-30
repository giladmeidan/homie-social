// Reel H107 (1107) — Experiment (b) · style B (kinetic type over drawn windows, black) · voiced. Idea X12: a 10 s remake of H60
// "מה יש לכם על החלון?" (IG 2.4x typical, 6.3 s watch, 49% skip, 13.0 s) with three windows instead of four.
// What is tested: does a Pick one that holds well at 13 s hold better at about 10 s?
// Slot "2026-12-30 20" (Wednesday 20:00 → Experiment).
// Cover (black): "מה יש לכם / על החלון?" (H60's headline on purpose) + three numbered window cards in their signature state
//   (1 manual shutter stuck halfway with its strap / 2 curtains, light through / 3 nothing, a big sun) + clock chip 06:00.
// Hook "שש בבוקר. / שלושה חלונות." while the clock flips 05:59→06:00 and the same sunrise climbs in all three windows
// -> prompt pill "איזה חלון שלכם? מספר." at 2.0 s, stays to the brand ending -> one beat per card -> white brand ending.
const DUR=10.4;
const COVER_END=0.4,P0=2.0,B0=4.4,E0=9.65;
const BT=[B0,6.15,7.9,E0];            // three beats and their end
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;
const LINEC='#D6DEEA',SUBC='#C9D9FA';

/* ---------- small static wordmark (white on black), frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
wm.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- one window in a 280 x 360 box: window x 50-230, y 30-230; floor at 344 ---------- */
const WX=50,WY=30,WW=180,WH=200,SCX=WX+WW/2+18;
const windowSVG=(k,pf)=>{const id=`${pf}w${k}`;
  let cover='',extra='';
  if(k===0){ // manual roller shutter + strap
    cover=`<g clip-path="url(#${id})"><g class="sh">
      <rect x="${WX}" y="${WY}" width="${WW}" height="${WH}" fill="#DCE3EE"/>
      ${Array.from({length:10},(_,j)=>`<path d="M${WX} ${WY+20*(j+1)-3} L${WX+WW} ${WY+20*(j+1)-3}" stroke="${INK}" stroke-width="2.5"/>`).join('')}
      <path d="M${WX} ${WY+WH-2} L${WX+WW} ${WY+WH-2}" stroke="${INK}" stroke-width="7"/></g></g>`;
    extra=`<g class="strap"><path d="M246 30 L256 40 L256 196" stroke="${BLUE}" stroke-width="8" fill="none" stroke-linecap="round"/></g>
      <rect x="244" y="186" width="24" height="40" rx="5" fill="#fff" stroke="${INK}" stroke-width="4"/>`}
  if(k===1){ // two curtains
    cover=`<g clip-path="url(#${id})"><g class="cr0"><path d="M${WX-6} ${WY} L${WX+92} ${WY} Q${WX+82} ${WY+100} ${WX+96} ${WY+WH+4} L${WX-6} ${WY+WH+4}Z" fill="#fff" fill-opacity=".86" stroke="${INK}" stroke-width="4"/>
      <path d="M${WX+28} ${WY+6} Q${WX+22} ${WY+100} ${WX+32} ${WY+WH} M${WX+60} ${WY+6} Q${WX+54} ${WY+100} ${WX+66} ${WY+WH}" stroke="${LINEC}" stroke-width="4" fill="none"/></g>
      <g class="cr1"><path d="M${WX+WW+6} ${WY} L${WX+WW-66} ${WY} Q${WX+WW-56} ${WY+100} ${WX+WW-70} ${WY+WH+4} L${WX+WW+6} ${WY+WH+4}Z" fill="#fff" fill-opacity=".86" stroke="${INK}" stroke-width="4"/>
      <path d="M${WX+WW-32} ${WY+6} Q${WX+WW-24} ${WY+100} ${WX+WW-36} ${WY+WH}" stroke="${LINEC}" stroke-width="4" fill="none"/></g></g>
      <path d="M${WX-18} ${WY+2} L${WX+WW+18} ${WY+2}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`}
  return `<defs><clipPath id="${id}"><rect x="${WX}" y="${WY}" width="${WW}" height="${WH}"/></clipPath></defs>
    <path class="beam" d="M${WX+6} 240 L${WX+WW-6} 240 L268 344 L12 344Z" fill="${BLUE}" opacity=".4"/>
    <path d="M6 344 L274 344" stroke="${INK}" stroke-width="5"/>
    <g clip-path="url(#${id})"><rect x="${WX}" y="${WY}" width="${WW}" height="${WH}" fill="#fff"/>
      <g class="sun"><circle cx="${SCX}" cy="0" r="30" fill="${BLUE}"/>
        <g class="rays">${Array.from({length:8},(_,j)=>{const a=j*Math.PI/4;return `<path d="M${SCX+Math.cos(a)*40} ${Math.sin(a)*40} L${SCX+Math.cos(a)*54} ${Math.sin(a)*54}" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/>`}).join('')}</g></g>
      <path d="M${WX} ${WY+WH-30} L${WX+28} ${WY+WH-56} L${WX+58} ${WY+WH-38} L${WX+92} ${WY+WH-70} L${WX+128} ${WY+WH-42} L${WX+WW} ${WY+WH-60} L${WX+WW} ${WY+WH} L${WX} ${WY+WH}Z" fill="${INK}"/></g>
    ${cover}
    <rect x="${WX}" y="${WY}" width="${WW}" height="${WH}" fill="none" stroke="${INK}" stroke-width="7"/>
    ${k===1?'':`<path d="M${WX+WW/2} ${WY} L${WX+WW/2} ${WY+WH}" stroke="${INK}" stroke-width="4"/>`}
    ${k===0?`<rect x="${WX-8}" y="${WY-10}" width="${WW+16}" height="16" rx="4" fill="${INK}"/>`:''}
    <rect x="${WX-12}" y="${WY+WH}" width="${WW+24}" height="10" rx="3" fill="${INK}"/>
    ${extra}`};

/* ---------- the three numbered cards (280 x 450), RTL: 1 right, 2 middle, 3 left ---------- */
const CW=280,CH=450,CX=[710,400,90],CY=700;
const OPTS=[
  {n:'1',label:'תריס ידני',l1:'תריס ידני.',sub:'נתקע באמצע. כל פעם.',say:'תריס ידני.'},
  {n:'2',label:'וילון',l1:'וילון.',sub:'והאור עובר. בשש.',say:'וילון.'},
  {n:'3',label:'כלום',l1:'כלום.',sub:'קמים עם השמש.',say:'בלי כלום.'}];
const cardHTML=(o,i,pf)=>`<div class="cd c${i}" style="position:absolute;left:${CX[i]}px;top:${CY}px;width:${CW}px;height:${CH}px;transform-origin:50% 50%;direction:rtl">
   <div class="fr" style="position:absolute;inset:0;border-radius:28px;background:#fff;border:0 solid ${BLUE};box-sizing:border-box"></div>
   <svg style="position:absolute;left:0;top:10px" width="${CW}" height="360" viewBox="0 0 280 360">${windowSVG(i,pf)}</svg>
   <div style="position:absolute;left:0;right:0;bottom:0;height:76px;display:flex;align-items:center;justify-content:center;gap:12px;direction:rtl">
     <div style="width:52px;height:52px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 38px/52px R">${o.n}</div>
     <div class="w" style="font:700 40px/1 R;color:${INK};white-space:nowrap">${o.label}</div></div></div>`;
const sceneHTML=pf=>OPTS.map((o,i)=>cardHTML(o,i,pf)).join('');

/* shutter level (0 open .. 1 closed): it jerks down in steps and always sticks at about half */
const shutterL=(t,act,cover)=>{
  if(cover)return .5;
  if(act===0){const u=seg(t,BT[0]+.25,.9);const st=Math.floor(u*4)/4;return .2+st*.3+(u>=1?Math.sin(t*42)*.012:0)}
  const base=((t-COVER_END)%2.0)/2.0;return Math.min(.5,Math.floor(base*5)/5*.75)};
const sunY=(t,cover)=>cover?70:lerpS(250,70,seg(t,COVER_END+.15,2.0));
function lerpS(a,b,u){u=u*u*(3-2*u);return a+(b-a)*u}

function animate(root,t,act,cover){
  const q=s=>root.querySelector(s);
  const sy=sunY(t,cover);const rise=1-clamp((sy-70)/180);
  root.querySelectorAll('.sun').forEach(g=>{g.setAttribute('transform',`translate(0 ${sy})`);
    g.querySelector('.rays').setAttribute('transform',`rotate(${cover?0:t*(act===2?70:25)} ${SCX} 0)`)});
  for(let k=0;k<3;k++){const card=q('.c'+k);
    let light=rise;
    if(k===0){const L=shutterL(t,act,cover);card.querySelector('.sh').setAttribute('transform',`translate(0 ${-(1-L)*WH})`);light=(1-L)*rise;
      const a=cover?0:(act===0?Math.sin(t*16)*5:Math.sin(t*3)*1.5);card.querySelector('.strap').setAttribute('transform',`rotate(${a} 246 30)`)}
    if(k===1){light=rise*.5;const sw=cover?0:Math.sin(t*(act===1?3.4:1.6))*(act===1?8:3.5);
      card.querySelector('.cr0').setAttribute('transform',`rotate(${sw} ${WX+2} ${WY})`);
      card.querySelector('.cr1').setAttribute('transform',`rotate(${-sw*.8} ${WX+WW-2} ${WY})`);
      if(act===1)light*=1+.35*Math.max(0,Math.sin(t*3.4))}
    if(k===2)light=rise*(act===2?1:.9);
    card.querySelector('.beam').setAttribute('opacity',(.08+.55*light).toFixed(3))}
  let hi=-1;if(!cover&&act<0&&t>=P0&&t<B0)hi=Math.floor((t-P0)/.6)%3;
  OPTS.forEach((o,i)=>{const c=q('.c'+i);const on=act===i;const kk=on?outBack(seg(t,BT[i],.35)):0;const fl=hi===i?1:0;
    c.style.transform=`scale(${1+.07*kk+.03*fl})`;c.style.opacity=act<0||on?1:.3;c.style.zIndex=on?2:1;
    c.querySelector('.fr').style.borderWidth=on?'10px':(fl?'7px':'0')});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<3;i++)if(t<BT[i+1])return i;return -1};

/* ---------- clock chip (under the cards) ---------- */
const clockHTML=txt=>`<div style="position:absolute;left:400px;top:0;width:280px;height:84px;border-radius:42px;background:#fff;display:flex;align-items:center;justify-content:center;font:700 54px/1 R;color:${INK};letter-spacing:2px">${txt}</div>`;

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(410,'מה יש לכם','#fff',116)}${hl(536,'על החלון?',BLUE,116)}${sceneHTML('cv')}
  <div style="position:absolute;left:0;top:1196px;width:1080px;height:84px">${clockHTML('06:00')}</div>`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'מה יש לכם על החלון?'};

/* ---------- background ---------- */
bg(INK,0,E0);bg('#fff',E0,DUR);

/* ---------- the live scene (the sunrise starts right after the cover) ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML('sc'));
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
ev(COVER_END+.05,'whoosh',.45);
BT.slice(0,3).forEach((b,i)=>ev(b+.05,i%2?'swish':'whoosh2',.5));
ev(BT[0]+.3,'pin',.5);ev(BT[0]+.52,'pin',.5);ev(BT[0]+.75,'pin',.5);

/* clock: 05:59 flips to 06:00 as the sun clears the hills, then hides under the prompt */
const clk=$(`left:0;top:1196px;width:1080px;height:84px;z-index:8`,clockHTML('05:59'));
at(clk,COVER_END,1.05,{anim:'none',fo:0});
const clk2=$(`left:0;top:1196px;width:1080px;height:84px;z-index:8`,clockHTML('06:00'));
at(clk2,1.05,P0,{anim:'stamp',dur:.25,fo:.1,sfx:'ding',v:.45});

/* ---------- hook ---------- */
caption(410,['שש בבוקר.','שלושה חלונות.'],COVER_END,B0,{say:'שש בבוקר.',fs:116,cols:['#fff',BLUE],fo:.1});

/* ---------- the prompt (by 3 s), under the cards, stays to the brand ending ---------- */
const promptHTML=`<div style="position:absolute;left:70px;top:0;width:940px;height:124px;border-radius:62px;background:#fff;box-sizing:border-box;display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:22px;font:600 84px/1 F;color:${INK}"><div>איזה חלון שלכם?</div><div style="color:${BLUE}">מספר.</div></div></div>`;
const pr=$(`left:0;top:1196px;width:1080px;height:124px;z-index:9`,promptHTML);
at(pr,P0,E0,{say:'איזה חלון שלכם?',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[2]?Math.sin(clamp((t-BT[2]-1.0)/.4)*Math.PI)*.06:0;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:2.0,text:'איזה חלון שלכם? מספר.'};

/* ---------- one beat per card ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(410,[o.l1],a+.05,b,{say:o.say,fs:116,c:i===2?BLUE:'#fff',fo:.08,sfx:i?'pop2':'pop',v:.7});
  at($(`left:0;top:560px;width:1080px;text-align:center;font:500 60px/1.1 R;color:${SUBC}`,`<div class="w">${o.sub}</div>`),a+.3,b,{dy:20,fo:.08})});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[2]};
window.AUDIO={dur:DUR,seed:1107,sections:[[0,B0,'DET',.17,0,1],[B0,DUR,'FC',.19,1,1]],ticks:[0.4,2.0]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
