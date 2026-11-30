// Reel H46 (1046) — Pick one · style C (clean editorial, white, thin lines) · voiced. C20 (follow-up of H43): the holes in the wall on move-out day.
// Slot "2026-11-30 13" (Monday 13:00 → Pick one).
// Cover (white): "יוצאים מהדירה. / מה עם החורים?" + the wall after the pictures came down (lighter ghost patches, nail holes,
//   four screw holes where the shelf was) and the four numbered options already on screen (1 שפכטל / 2 משחת שיניים / 3 משאירים / 4 שואלים קודם).
// Hook "התמונות ירדו. / החורים נשארו." while two frames come off the wall and the shelf drops, dust puffs at every hole ->
// prompt pill "מה עושים? בתגובות." at 2.6 s, stays to the brand ending -> one beat per option on the same wall
// (a spatula sweeps the holes / a toothpaste tube dabs them / the holes just sit there / a message to the owners) -> white brand ending.
const DUR=13.5;
const COVER_END=0.4,P0=2.6,B0=5.5,E0=12.7;
const BT=[B0,7.0,9.1,10.7,E0];          // beat starts (4 beats) and end
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C',WALLC='#E2E1D9';

/* ---------- small static wordmark (black on white), frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- the options: 2 x 2 numbered pills, RTL (1 top-right, 2 top-left, 3 bottom-right, 4 bottom-left) ---------- */
const PW=430,PH=104,COLX=[560,90],ROWY=[1030,1152];
const POS=[[0,0],[1,0],[0,1],[1,1]].map(([c,r])=>({x:COLX[c],y:ROWY[r]}));
const OPTS=[
  {n:'1',label:'שפכטל',l1:'שפכטל.',sub:'ואז צבע. כמעט אותו לבן.',say:'שפכטל.'},
  {n:'2',label:'משחת שיניים',l1:'משחת שיניים.',sub:'הקיר מריח מנטה.',say:'משחת שיניים.'},
  {n:'3',label:'משאירים',l1:'משאירים.',sub:'ומקווים שלא יסתכלו.',say:'משאירים.'},
  {n:'4',label:'שואלים קודם',l1:'שואלים קודם.',sub:'את בעלי הדירה. לפני השפכטל.',say:'שואלים קודם.'}];
const pillHTML=(o,i)=>{const p=POS[i];
  return `<div class="pl p${i}" style="position:absolute;left:${p.x}px;top:${p.y}px;width:${PW}px;height:${PH}px;transform-origin:50% 50%;direction:rtl">
   <div class="fr" style="position:absolute;inset:0;border-radius:52px;background:#fff;border:5px solid ${INK};box-sizing:border-box"></div>
   <div style="position:absolute;right:14px;top:14px;width:76px;height:76px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 50px/76px R">${o.n}</div>
   <div class="w" style="position:absolute;right:104px;left:10px;top:0;height:${PH}px;display:flex;align-items:center;justify-content:center;font:700 ${o.label.length>8?46:52}px/1 R;color:${INK};white-space:nowrap">${o.label}</div></div>`};

/* ---------- the wall: 900 x 320 at (90,680) ---------- */
const WX=90,WY=680,WW=900,WH=320;
const FA={x:80,y:60,w:200,h:150},FB={x:330,y:92,w:116,h:96};
const SH={x:540,y:176,w:280};                // shelf board
const HOLES=[[180,48],[388,80],[580,196],[580,222],[780,196],[780,222]];
const frameSVG=(f,k)=>`<g class="fr${k}"><rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" rx="6" fill="#fff" stroke="${INK}" stroke-width="7"/>
  <rect x="${f.x+16}" y="${f.y+16}" width="${f.w-32}" height="${f.h-32}" rx="3" fill="${SOFT}"/>
  <path d="M${f.x+22} ${f.y+f.h-22} L${f.x+f.w*.4} ${f.y+f.h*.45} L${f.x+f.w*.6} ${f.y+f.h*.7} L${f.x+f.w*.75} ${f.y+f.h*.55} L${f.x+f.w-22} ${f.y+f.h-22}Z" fill="${PALE}"/>
  <circle cx="${f.x+f.w*.72}" cy="${f.y+f.h*.32}" r="${f.w*.07}" fill="${BLUE}"/>
  <path d="M${f.x+f.w/2-34} ${f.y+4} L${f.x+f.w/2} ${f.y-14} L${f.x+f.w/2+34} ${f.y+4}" fill="none" stroke="${INK}" stroke-width="3"/></g>`;
const shelfSVG=()=>`<g class="shelf">
  <rect x="${SH.x}" y="${SH.y}" width="${SH.w}" height="16" rx="4" fill="#fff" stroke="${INK}" stroke-width="6"/>
  ${[580,780].map(x=>`<path d="M${x-10} ${SH.y+16} L${x+10} ${SH.y+16} L${x+10} ${SH.y+56} Z" fill="${INK}"/>`).join('')}
  <rect x="${SH.x+26}" y="${SH.y-70}" width="26" height="70" rx="3" fill="${BLUE}" stroke="${INK}" stroke-width="5"/>
  <rect x="${SH.x+54}" y="${SH.y-60}" width="22" height="60" rx="3" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <rect x="${SH.x+78}" y="${SH.y-76}" width="24" height="76" rx="3" fill="${INK}"/>
  <path d="M${SH.x+196} ${SH.y} L${SH.x+190} ${SH.y-46} L${SH.x+246} ${SH.y-46} L${SH.x+240} ${SH.y}Z" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <path d="M${SH.x+218} ${SH.y-46} Q${SH.x+200} ${SH.y-86} ${SH.x+184} ${SH.y-92} M${SH.x+218} ${SH.y-46} Q${SH.x+226} ${SH.y-96} ${SH.x+244} ${SH.y-104}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>`;
const spatulaSVG=`<g class="spat" opacity="0"><path d="M-46 -6 L46 -6 L34 40 L-34 40Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <rect x="-12" y="-74" width="24" height="70" rx="10" fill="${BLUE}" stroke="${INK}" stroke-width="5"/></g>`;
const tubeSVG=`<g class="tube" opacity="0"><path d="M-22 -110 L22 -110 L26 -20 L-26 -20Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <rect x="-24" y="-84" width="48" height="16" fill="${BLUE}"/><rect x="-12" y="-20" width="24" height="18" rx="4" fill="${INK}"/></g>`;
const bubbleSVG=`<g class="msg" opacity="0"><rect x="470" y="22" width="400" height="104" rx="30" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <path d="M520 124 L506 150 L548 124" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <text x="670" y="70" text-anchor="middle" direction="rtl" font-family="R" font-weight="700" font-size="34" fill="${INK}">לגבי החורים בקיר…</text>
  <text x="670" y="108" text-anchor="middle" direction="rtl" font-family="R" font-weight="500" font-size="26" fill="${BLUE}">נשלח לבעלי הדירה</text></g>`;
const wallHTML=()=>`<div style="position:absolute;left:${WX}px;top:${WY}px;width:${WW}px;height:${WH}px;border-radius:30px;background:${WALLC};border:5px solid ${INK};box-sizing:border-box;overflow:hidden">
 <svg style="position:absolute;left:0;top:0" width="${WW}" height="${WH}" viewBox="0 0 ${WW} ${WH}">
  <rect x="0" y="${WH-34}" width="${WW}" height="34" fill="#fff"/><path d="M0 ${WH-34} L${WW} ${WH-34}" stroke="${INK}" stroke-width="4"/>
  <rect class="gh" x="${FA.x}" y="${FA.y}" width="${FA.w}" height="${FA.h}" rx="6" fill="#fff" stroke="${GREY}" stroke-width="3" stroke-dasharray="10 9"/>
  <rect class="gh" x="${FB.x}" y="${FB.y}" width="${FB.w}" height="${FB.h}" rx="6" fill="#fff" stroke="${GREY}" stroke-width="3" stroke-dasharray="10 9"/>
  <rect class="gh" x="${SH.x}" y="${SH.y}" width="${SH.w}" height="14" rx="4" fill="#fff" stroke="${GREY}" stroke-width="3" stroke-dasharray="10 9"/>
  ${HOLES.map(([x,y],k)=>`<g class="ho ho${k}"><circle class="ring" cx="${x}" cy="${y}" r="26" fill="none" stroke="${BLUE}" stroke-width="5" opacity="0"/>
    <circle cx="${x}" cy="${y}" r="12" fill="${INK}"/><path d="M${x+8} ${y+7} L${x+20} ${y+18} M${x-8} ${y-8} L${x-16} ${y-18}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <circle class="patch" cx="${x}" cy="${y}" r="22" fill="#F7F7F2" stroke="#D2D1C8" stroke-width="2" opacity="0"/>
    <g class="blob" opacity="0"><ellipse cx="${x}" cy="${y}" rx="20" ry="15" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M${x-9} ${y} Q${x} ${y-6} ${x+9} ${y}" stroke="${BLUE}" stroke-width="4" fill="none"/></g>
    ${[0,1,2,3].map(j=>`<circle class="du du${j}" cx="${x}" cy="${y}" r="${4+j%2*2}" fill="${GREY}" opacity="0"/>`).join('')}</g>`).join('')}
  ${frameSVG(FA,'A')}${frameSVG(FB,'B')}${shelfSVG()}
  ${spatulaSVG}${tubeSVG}${bubbleSVG}
 </svg></div>`;
const sceneHTML=()=>wallHTML()+OPTS.map(pillHTML).join('');

const REM=[0.5,0.95,1.4];                 // frame A, frame B, the shelf come off
const holeT=[REM[0],REM[1],REM[2],REM[2],REM[2],REM[2]];
function animate(root,t,act,cover){
  const q=s=>root.querySelector(s);
  // things coming off the wall
  const gone=k=>cover?1:clamp((t-REM[k])/.45);
  const fa=gone(0),fb=gone(1),sh=gone(2);
  const off=(g,el,dx,dy,rot,cx,cy)=>{el.setAttribute('opacity',g>=1?0:1-g*g);el.setAttribute('transform',`translate(${dx*g} ${dy*g*g-20*Math.sin(g*Math.PI)}) rotate(${rot*g} ${cx} ${cy})`)};
  off(fa,q('.frA'),-60,260,-14,FA.x+FA.w/2,FA.y+FA.h/2);
  off(fb,q('.frB'),40,280,12,FB.x+FB.w/2,FB.y+FB.h/2);
  const shelf=q('.shelf');shelf.setAttribute('opacity',sh>=1?0:1-sh*sh);shelf.setAttribute('transform',`translate(0 ${320*sh*sh}) rotate(${6*sh} 680 180)`);
  // holes: dust when revealed, a blue ring while waiting / in "leave"
  HOLES.forEach(([x,y],k)=>{const h=q('.ho'+k);
    const since=t-holeT[k];
    for(let j=0;j<4;j++){const d=h.querySelector('.du'+j);const p=cover?1:clamp(since/.6);
      d.setAttribute('opacity',p>0&&p<1?1-p:0);d.setAttribute('cx',x+(j%2?1:-1)*(8+p*26*(1+j*.3)));d.setAttribute('cy',y+p*p*60-p*10*(j%3))}
    let rg=0;
    if(!cover&&act<0&&t>=P0&&t<B0){const c=((t-P0)*2.2)%HOLES.length;rg=Math.abs(c-k)<.6?1:0}
    if(act===2){rg=.5+.5*Math.sin((t-BT[2])*9-k*.9)}
    h.querySelector('.ring').setAttribute('opacity',rg);
    // spatula patches / toothpaste blobs
    const pa=act===0?clamp((t-BT[0]-.3-k*.12)/.15):0;
    h.querySelector('.patch').setAttribute('opacity',pa);
    const TP=[0,1,4];const ti=TP.indexOf(k);
    const bl=act===1&&ti>=0?clamp((t-BT[1]-.35-ti*.45)/.12):0;
    h.querySelector('.blob').setAttribute('opacity',bl);
  });
  // spatula sweeps left -> right through the holes
  const sp=q('.spat');
  if(act===0){const p=clamp((t-BT[0]-.2)/1.1);const x=120+p*720,y=60+Math.sin(p*Math.PI*3)*40+p*150;
    sp.setAttribute('opacity',1);sp.setAttribute('transform',`translate(${x} ${y}) rotate(${-18+Math.sin(t*12)*6})`)} else sp.setAttribute('opacity',0);
  // toothpaste tube dabs three holes
  const tb=q('.tube');
  if(act===1){const s=t-BT[1];const pts=[HOLES[0],HOLES[1],HOLES[4]];const i=Math.min(2,Math.floor(Math.max(0,s-.1)/.45));
    const a=pts[Math.max(0,i-1)],b=pts[i];const k=outCubic(clamp((s-.1-i*.45)/.2));const x=a[0]+(b[0]-a[0])*k,y=a[1]+(b[1]-a[1])*k;
    const sq=Math.sin(clamp((s-.1-i*.45)/.45)*Math.PI)*.12;
    tb.setAttribute('opacity',1);tb.setAttribute('transform',`translate(${x+18} ${y-4}) rotate(28) scale(${1.4+sq} ${1.4-sq})`)} else tb.setAttribute('opacity',0);
  // the message to the owners
  const mg=q('.msg');
  if(act===3){const k=outBack(clamp((t-BT[3]-.25)/.35));mg.setAttribute('opacity',clamp((t-BT[3]-.25)/.1));mg.setAttribute('transform',`translate(${(1-k)*40} ${(1-k)*30})`)} else mg.setAttribute('opacity',0);
  // ghost patches flicker in "leave"
  root.querySelectorAll('.gh').forEach((g,k)=>g.setAttribute('stroke',act===2&&Math.sin((t-BT[2])*6-k)>0?BLUE:GREY));
  // pills
  let hi=-1;if(!cover&&act<0&&t>=P0&&t<B0)hi=Math.floor((t-P0)/.7)%4;
  OPTS.forEach((o,i)=>{const c=q('.p'+i);const on=act===i;const kk=on?outBack(seg(t,BT[i],.35)):0;const fl=hi===i?1:0;
    c.style.transform=`scale(${1+.07*kk+.04*fl})`;c.style.opacity=act<0||on?1:.3;
    const fr=c.querySelector('.fr');fr.style.borderColor=on||fl?BLUE:INK;fr.style.borderWidth=on?'10px':(fl?'8px':'5px')});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(400,'יוצאים מהדירה.',INK,112)}${hl(526,'מה עם החורים?',BLUE,112)}${sceneHTML()}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'יוצאים מהדירה. מה עם החורים?'};

/* ---------- background ---------- */
bg('#fff',0,DUR);

/* ---------- the live scene (moving from the first frame after the cover) ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML());
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
ev(REM[0],'swish',.7);ev(REM[1],'swish',.6);ev(REM[2]+.25,'thud',.8);
ev(BT[0]+.2,'whoosh',.5);[0,1,2].forEach(i=>ev(BT[1]+.45+i*.45,'pin',.6));ev(BT[3]+.25,'msg',.7);

/* ---------- hook ---------- */
caption(400,['התמונות ירדו.','החורים נשארו.'],COVER_END,B0,{say:'החורים נשארו.',fs:104,cols:[INK,BLUE],fo:.1});

/* ---------- the prompt (by 3 s), under the options, stays to the brand ending ---------- */
const promptHTML=`<div style="position:absolute;left:100px;top:0;width:880px;height:130px;border-radius:65px;background:${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:26px;font:600 90px/1 F;color:#fff"><div>מה עושים?</div><div style="color:${NAMEC}">בתגובות.</div></div></div>`;
const pr=$(`left:0;top:1290px;width:1080px;height:130px;z-index:9`,promptHTML);
at(pr,P0,E0,{say:'מה עושים? בתגובות.',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.1)/.4)*Math.PI)*.06:0;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:2.6,text:'מה עושים? בתגובות.'};

/* ---------- one beat per option ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(400,[o.l1],a+.05,b,{say:o.say,fs:112,c:i===3?BLUE:INK,fo:.08,sfx:i?'pop2':'pop',v:.7});
  at($(`left:0;top:540px;width:1080px;text-align:center;font:500 58px/1.1 R;color:${MUTED}`,`<div class="w">${o.sub}</div>`),a+.35,b,{dy:20,fo:.08})});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1046,sections:[[0,B0,'POP',.13,0,1],[B0,BT[2],'DET',.15,1,0],[BT[2],DUR,'CG',.15,1,1]],ticks:[0.4,2.6]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
