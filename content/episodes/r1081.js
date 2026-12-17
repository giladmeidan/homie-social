// Reel H81 (1081) — Pick one · style C · voiced. C34: your roommates' series comes through the thin wall at 01:00. How do you react?
// Slot "2026-12-17 20" (Thursday 20:00 → Pick one).
// Cover (black): "סדרה ב-01:00. / איך מגיבים?" + one cut-open panel split by a thin wall: the bright living room (a TV with a creaking
//   door, two startled roommates on the sofa, popcorn in the air) and your dark room (you in bed, wide awake, blue waves landing on you),
//   and four numbered chips (1 אטמי אוזניים / 2 הודעה בקבוצה / 3 דופקים בקיר / 4 מצטרפים).
// Hook "״אל תפתחי / את הדלת!״": the plot itself comes through the wall (overheard line; new pattern)
// -> prompt pill "איך מגיבים? בתגובות." by 3 s, on screen to the brand ending -> one beat per reaction in the same two rooms -> white ending.
const DUR=13.7;
const COVER_END=0.4,P0=2.95,B0=4.5,E0=12.9;
const BT=[B0,6.6,8.7,10.8,E0];
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;
const NIGHT='#1E2230';

/* ---------- small static wordmark (white on black), frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:282px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';wm.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- people ---------- */
const inner=o=>charSVG(o).replace(/^<svg[^>]*>/,'').replace('</svg>','');
const headOnly=o=>inner(o).replace(/<path d="M30 382[^>]*\/>/,'');
const YOU={hair:'side',shirt:BLUE};
const setG=(g,html)=>{if(g._h!==html){g.innerHTML=html;g._h=html}};

/* ---------- the panel: living room | thin wall | your room (900 x 410) ---------- */
const PX=90,PY=672,PW=900,PH=410,WX=520,FL=366;
const kernel=(c,r)=>`<g class="${c}"><circle cx="-5" cy="0" r="${r}" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="6" cy="-4" r="${r-1}" fill="#fff" stroke="${INK}" stroke-width="3"/></g>`;
const fist=(c,sleeve)=>`<g class="${c}" opacity="0"><path class="arm" stroke="${INK}" stroke-width="34" stroke-linecap="round" fill="none"/><path class="arm2" stroke="${sleeve}" stroke-width="25" stroke-linecap="round" fill="none"/><g class="fs"><rect x="-19" y="-21" width="38" height="42" rx="13" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M-7 -19 V-6 M5 -19 V-6" stroke="${INK}" stroke-width="4"/></g></g>`;
const roomSVG=pf=>`
  <defs><clipPath id="${pf}tv"><rect x="36" y="112" width="160" height="112" rx="6"/></clipPath></defs>
  <!-- the living room, lit by the TV -->
  <rect x="0" y="0" width="${WX}" height="${PH}" fill="${SOFT}"/><rect x="0" y="${FL}" width="${WX}" height="50" fill="${PALE}"/><path d="M0 ${FL} H${WX}" stroke="${INK}" stroke-width="6"/>
  <path class="glow" d="M196 112 L${WX} 40 V${FL-3} H214 L196 224Z" fill="#fff" opacity=".75"/>
  <rect x="48" y="262" width="136" height="${FL-262}" rx="6" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M116 262 V${FL}" stroke="${INK}" stroke-width="5"/><circle cx="104" cy="314" r="5" fill="${INK}"/><circle cx="128" cy="314" r="5" fill="${INK}"/>
  <path d="M96 232 V262 M136 232 V262" stroke="${INK}" stroke-width="8"/>
  <g clip-path="url(#${pf}tv)"><rect x="36" y="112" width="160" height="112" fill="${NIGHT}"/><rect x="36" y="204" width="160" height="20" fill="#39405A"/>
    <rect x="86" y="126" width="60" height="80" fill="${BLUE}"/><g class="who"><circle cx="122" cy="158" r="11" fill="${INK}"/><path d="M102 206 Q102 172 122 172 Q142 172 142 206Z" fill="${INK}"/><circle cx="118" cy="157" r="2.6" fill="#fff"/><circle cx="126" cy="157" r="2.6" fill="#fff"/></g>
    <path class="door" fill="#fff" stroke="${INK}" stroke-width="3"/></g>
  <rect x="32" y="108" width="168" height="120" rx="10" fill="none" stroke="${INK}" stroke-width="9"/>
  <!-- the sofa and the roommates -->
  <rect x="222" y="222" width="284" height="118" rx="26" fill="${PALE}" stroke="${INK}" stroke-width="6"/>
  <path d="M246 340 V${FL} M482 340 V${FL}" stroke="${INK}" stroke-width="9"/>
  <g class="r1"></g><g class="r2"></g><g class="me2" opacity="0"></g>
  <rect x="214" y="312" width="300" height="38" rx="17" fill="${PALE}" stroke="${INK}" stroke-width="6"/>
  <g class="pop">${[0,1,2,3,4,5].map(j=>kernel('k'+j,9)).join('')}
    <g transform="translate(364 296)"><circle cx="-20" cy="-28" r="10" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="-2" cy="-33" r="11" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="18" cy="-28" r="10" fill="#fff" stroke="${INK}" stroke-width="3"/>
    <path d="M-34 -26 H34 L26 34 H-26Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-20 -24 L-16 32 H-5 L-6 -24Z M8 -24 L7 32 H18 L22 -24Z" fill="${BLUE}"/></g></g>
  <!-- your room -->
  <rect x="${WX}" y="0" width="${PW-WX}" height="${PH}" fill="${NIGHT}"/><rect x="${WX}" y="${FL}" width="${PW-WX}" height="50" fill="#2D3347"/><path d="M${WX} ${FL} H${PW}" stroke="#fff" stroke-width="5"/>
  <g class="deco"><rect x="762" y="44" width="98" height="104" rx="5" fill="${INK}" stroke="#fff" stroke-width="6"/><path d="M822 70 A27 27 0 1 0 836 116 A22 22 0 1 1 822 70Z" fill="#fff"/>
    <path d="M748 154 H874" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
    <g class="pic"><path d="M646 46 L672 66 L698 46" stroke="#fff" stroke-width="4" fill="none" transform="translate(0 4)"/><rect x="630" y="68" width="84" height="70" rx="4" fill="#fff"/><path d="M638 130 L660 98 L676 116 L690 104 L706 130Z" fill="${BLUE}"/></g></g>
  <!-- the bed and you -->
  <rect x="546" y="206" width="13" height="${FL-206}" rx="5" fill="#fff"/><rect x="868" y="268" width="12" height="${FL-268}" rx="5" fill="#fff"/>
  <rect x="556" y="316" width="316" height="30" rx="8" fill="#fff" stroke="${INK}" stroke-width="4"/>
  <rect x="560" y="214" width="106" height="104" rx="30" fill="#fff" stroke="#9AA3BC" stroke-width="4"/>
  <g class="hd"></g>
  <path class="bl" fill="${BLUE}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
  <g class="hands"><ellipse cx="692" cy="258" rx="13" ry="17" fill="#fff" stroke="${INK}" stroke-width="4"/><ellipse cx="692" cy="300" rx="13" ry="17" fill="#fff" stroke="${INK}" stroke-width="4"/></g>
  <!-- waves through the wall -->
  <g class="wv">${[0,1,2].map(j=>`<path class="w${j}" d="M${548+j*26} ${150-j*17} Q${574+j*30} ${176} ${548+j*26} ${202+j*17}" stroke="${BLUE}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}</g>
  <!-- the thin wall -->
  <g class="wall"><rect x="${WX-7}" y="-4" width="14" height="${PH+8}" fill="#fff" stroke="${INK}" stroke-width="4"/></g>
  <!-- 2 · the message -->
  <g class="msg" opacity="0"><g class="mss"><path d="M602 34 H858 Q878 34 878 54 V128 Q878 148 858 148 H630 L604 168 L608 147 Q582 146 582 128 V54 Q582 34 602 34Z" fill="${BLUE}" stroke="#fff" stroke-width="5"/>
    <text x="856" y="82" text-anchor="start" direction="rtl" font-family="R" font-weight="700" font-size="38" fill="#fff">אפשר קצת</text><text x="856" y="126" text-anchor="start" direction="rtl" font-family="R" font-weight="700" font-size="38" fill="#fff">יותר חלש?</text></g>
    <g class="rd" opacity="0"><text x="872" y="194" text-anchor="start" direction="rtl" font-family="R" font-weight="700" font-size="34" fill="#fff">נקרא</text><path d="M748 184 L758 194 L776 172 M766 192 L768 194 L786 172" stroke="${NAMEC}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>
  <!-- 3 · the knocks -->
  ${fist('f1',BLUE)}${fist('f2',INK)}
  <g class="hitR" opacity="0"><path d="M544 132 L562 112 M550 158 L576 150 M544 222 L562 240" stroke="${NAMEC}" stroke-width="8" stroke-linecap="round"/></g>
  <g class="hitL" opacity="0"><path d="M496 112 L478 92 M490 138 L464 130" stroke="${BLUE}" stroke-width="8" stroke-linecap="round"/></g>
  <!-- names -->
  <text x="364" y="62" text-anchor="middle" direction="rtl" font-family="R" font-weight="700" font-size="40" fill="${INK}">השותפים</text>
  <text class="yt" x="578" y="62" text-anchor="middle" direction="rtl" font-family="R" font-weight="700" font-size="40" fill="#fff">אתם</text>`;

/* ---------- four numbered chips, RTL ---------- */
const CW=436,CHH=94,COLX=[554,90],ROWY=[1102,1208];
const OPTS=[
  {n:'1',label:'אטמי אוזניים', l1:'אטמי אוזניים.', sub:'ועדיין שומעים את הבס.',say:'אַטְמֵי אוזניים.'},
  {n:'2',label:'הודעה בקבוצה', l1:'הודעה בקבוצה.', sub:'נקרא. אין תשובה.',say:'הודעה בקבוצה.'},
  {n:'3',label:'דופקים בקיר', l1:'דופקים בקיר.', sub:'והם דופקים בחזרה.',say:'דופקים בַּקִּיר.'},
  {n:'4',label:'מצטרפים',l1:'מצטרפים.',sub:'כבר שמעתם חצי עונה.',say:'מצטרפים.'}];
const chipHTML=(o,i)=>`<div class="cd c${i}" style="position:absolute;left:${COLX[i%2]}px;top:${ROWY[i>>1]}px;width:${CW}px;height:${CHH}px;border-radius:47px;background:#fff;display:flex;align-items:center;gap:18px;padding:0 20px;box-sizing:border-box;direction:rtl">
   <div class="nb" style="width:62px;height:62px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 42px/62px R;flex:none">${o.n}</div><div class="lb w" style="font:700 44px/1 R;color:${INK};white-space:nowrap">${o.label}</div></div>`;
const sceneHTML=pf=>`<div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:36px;overflow:hidden;box-shadow:0 0 0 5px #fff">
   <svg style="position:absolute;left:0;top:0" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}">${roomSVG(pf)}</svg></div>`+OPTS.map(chipHTML).join('');

const ease=x=>1-Math.pow(1-clamp(x),3);
const H0=COVER_END+.1,STEP=.8;                // a scream every 0.8 s
const KM=[.25,.5,.75],KT=[1.0,1.25,1.5];      // your knocks, their knocks (local time in beat 3)
const hit=(l,ks)=>{let m=0;for(const k of ks){const u=(l-k)/.2;if(u>-.5&&u<1)m=Math.max(m,u<0?1+u*2:1-u)}return m};
function animate(root,t,act,cover){
  const q=s=>root.querySelector(s);const l=act>=0?t-BT[act]:0;
  const u=cover?.12:((t-H0)%STEP+STEP)%STEP/STEP, sc=cover?1:(t<H0?0:Math.max(0,1-u/.5));      // scream 1 -> 0
  const quiet=act===2?.35:1, join=act===3?ease((l-.15)/.35):0;
  // the TV: the door creaks open, snaps back
  const op=cover?.62:act>=0?.45+.2*Math.sin(t*2.2):.15+.6*ease(((t-H0)%1.6)/1.3);
  q('.door').setAttribute('d',`M86 126 L${(146-op*52).toFixed(1)} ${(126+op*9).toFixed(1)} V${(206+op*9).toFixed(1)} L86 206Z`);
  q('.glow').setAttribute('opacity',(.55+.35*Math.abs(Math.sin(t*5.3))).toFixed(2));
  // roommates: startled on every scream, they grin on your knock and read nothing
  const st=sc>.25&&act!==2, kn=act===2&&l>.9;
  const jump=st?Math.sin(clamp(sc)*Math.PI)*9+(cover?8:0):0, spread=join*20;
  const lk=act===2?(l>.2?1:-1):join>.5?-.8:-1;
  setG(q('.r1'),inner({hair:'bun',shirt:'#fff',eyes:st?'wide':'open',brow:st?'up':'flat',mouth:kn?'grin':st?'o':'smile',look:lk}));
  setG(q('.r2'),inner({hair:'curly',shirt:INK,eyes:st?'wide':'open',brow:st?'up':'flat',mouth:kn?'grin':st?'o':'smile',look:lk}));
  q('.r1').setAttribute('transform',`translate(${(228-spread).toFixed(1)} ${(162-jump).toFixed(1)}) scale(.42)`);
  q('.r2').setAttribute('transform',`translate(${(374+spread*.6).toFixed(1)} ${(162-jump*.8).toFixed(1)}) scale(.42)`);
  {const g=q('.me2');g.setAttribute('opacity',join>0?1:0);
   if(join>0){setG(g,inner(Object.assign({},YOU,{eyes:st?'wide':'open',brow:st?'up':'flat',mouth:st?'o':'grin',look:-1})));
    g.setAttribute('transform',`translate(301 ${(150+(1-outBack(seg(l,.2,.35)))*190-jump*1.2).toFixed(1)}) scale(.42)`)}}
  // popcorn flies on every scream
  const pu=cover?.5:(t<H0||act===2)?0:clamp(u/.75);
  for(let j=0;j<6;j++){const a=-Math.PI*(.36+.28*j/5),v=165+((j*53)%50);const x=364+Math.cos(a)*v*pu*1.0,y=262+Math.sin(a)*v*pu*2.3+300*pu*pu;
    const k=q('.k'+j);k.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(pu*300+j*40).toFixed(0)})`);k.setAttribute('opacity',pu>0&&pu<.98?1:0)}
  q('.pop').setAttribute('transform',join>0?`translate(0 ${(join*12).toFixed(1)})`:'');
  // waves through the wall; the wall, the picture and you jolt with the bass
  const loud=act===0&&l>.55?.75:quiet;
  [0,1,2].forEach(j=>q('.w'+j).setAttribute('opacity',cover?1:act===2?0:(clamp(sc*1.7-j*.3)*loud*(act===1?.9:1)).toFixed(2)));
  const kk=act===2?hit(l,KM):0,kb=act===2?hit(l,KT):0,bump=act===2?Math.max(kk,kb):sc;
  q('.wall').setAttribute('transform',`translate(${(cover?0:Math.sin(t*55)*2.2*bump).toFixed(2)} 0)`);
  q('.pic').setAttribute('transform',`rotate(${(cover?-9:-4+Math.sin(t*24)*7*bump).toFixed(1)} 672 52)`);
  q('.deco').setAttribute('opacity',act===1?0:1);q('.yt').setAttribute('opacity',act===1||join>0?0:1);
  // you, lying down, wide awake
  const gone=join>0;const plug=act===0?outBack(seg(l,.2,.25)):0;
  let eyes=sc>.2?'wide':'narrow',mouth='flat',brow='flat';
  if(cover){eyes='wide';mouth='wavy';brow='sad'}
  if(act===0){eyes=l<.5?'open':l<1.05?'closed':'wide';mouth=l>=.5&&l<1.05?'smile':'flat'}
  if(act===1){eyes=l<1.0?'open':'narrow';mouth=l<1.0?'smile':'flat'}
  if(act===2){eyes=l<.95?'open':'wide';brow=l<.95?'angry':'up';mouth=l<.95?'flat':'o'}
  const hd=q('.hd');hd.setAttribute('opacity',gone?0:1);
  setG(hd,headOnly(Object.assign({},YOU,{eyes,mouth,brow}))+(act===0?`<g transform="translate(0 0)"><rect x="${(8-40*(1-plug)).toFixed(0)}" y="148" width="44" height="40" rx="14" fill="${BLUE}" stroke="${INK}" stroke-width="7"/><rect x="${(248+40*(1-plug)).toFixed(0)}" y="148" width="44" height="40" rx="14" fill="${BLUE}" stroke="${INK}" stroke-width="7"/></g>`:''));
  const jy=cover?0:bump*5;
  hd.setAttribute('transform',`translate(${(624+(cover?0:Math.sin(t*48)*1.6*bump)).toFixed(1)} ${(266-jy).toFixed(1)}) rotate(-90) scale(.44) translate(-150 -158)`);
  // the blanket: over you; thrown open once you left
  const by=cover?0:Math.sin(t*3)*2;
  q('.bl').setAttribute('d',gone?`M742 318 Q760 ${(262-30*(1-join)).toFixed(0)} 800 286 Q832 250 866 284 L872 330 H742Z`:`M690 ${(232+by).toFixed(1)} Q760 ${(212+by).toFixed(1)} 820 ${(236+by).toFixed(1)} Q864 240 872 284 V330 H690 Q676 280 690 ${(232+by).toFixed(1)}Z`);
  q('.hands').setAttribute('opacity',gone||act===2?0:1);
  // 2 · message, read, nothing
  q('.msg').setAttribute('opacity',act===1?clamp(seg(l,.12,.1)):0);
  {const k=act===1?outBack(seg(l,.12,.32)):0;q('.mss').setAttribute('transform',`translate(730 100) scale(${(.6+.4*k).toFixed(3)}) translate(-730 -100)`);q('.rd').setAttribute('opacity',act===1&&l>.85?1:0)}
  // 3 · you knock, they knock back
  {const on1=act===2&&l<1.0,on2=act===2&&l>=.85;
   const f=(s,on,m,x0,y0,xr,xh,y)=>{const g=q(s);g.setAttribute('opacity',on?1:0);const x=xr+(xh-xr)*m;const d=`M${x0} ${y0} Q${(x0+x)/2} ${y-(s==='.f1'?46:6)} ${x.toFixed(1)} ${y}`;
     g.querySelector('.arm').setAttribute('d',d);g.querySelector('.arm2').setAttribute('d',d);g.querySelector('.fs').setAttribute('transform',`translate(${x.toFixed(1)} ${y})`)};
   f('.f1',on1,kk,752,238,588,550,178);f('.f2',on2,kb,494,300,466,492,166);
   q('.hitR').setAttribute('opacity',on1&&kk>.35?1:0);q('.hitL').setAttribute('opacity',on2&&kb>.35?1:0)}
  // chips
  let hi=-1;if(!cover&&act<0&&t>=P0&&t<B0)hi=Math.floor((t-P0)/.38)%4;
  OPTS.forEach((o,i)=>{const c=q('.c'+i),on=act===i,k=on?outBack(seg(l,0,.3)):0;
    c.style.transform=`scale(${1+.07*k+(hi===i?.04:0)})`;c.style.opacity=act<0||on?1:.32;c.style.zIndex=on?2:1;
    c.style.background=on?BLUE:'#fff';c.querySelector('.lb').style.color=on?'#fff':INK;const nb=c.querySelector('.nb');nb.style.background=on?'#fff':BLUE;nb.style.color=on?BLUE:'#fff';
    c.style.boxShadow=hi===i?`0 0 0 9px ${BLUE}`:'none'});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(384,'סדרה ב-01:00.','#fff',122)}${hl(510,'איך מגיבים?',BLUE,122)}${sceneHTML('cv')}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'סדרה ב-01:00. איך מגיבים?'};

bg(INK,0,E0);

/* ---------- the live scene ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML('sc'));
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
for(let n=0;H0+n*STEP<B0-.2;n++)ev(H0+n*STEP+.02,'thud',.4);
ev(BT[0]+.22,'pop2',.5);ev(BT[0]+1.1,'thud',.3);ev(BT[1]+.14,'msg',.7);ev(BT[1]+.86,'pin',.4);
KM.forEach(k=>ev(BT[2]+k,'thud',.55));KT.forEach(k=>ev(BT[2]+k,'thud',.4));ev(BT[3]+.2,'whoosh2',.6);ev(BT[3]+.45,'ding',.6);

/* ---------- hook: the plot, through the wall ---------- */
caption(380,['״אל תפתחי','את הדלת!״'],COVER_END,B0,{say:'אל תפתחי את הדלת!',fs:122,cols:['#fff',BLUE],fo:.1,v:.5});

/* ---------- the prompt (by 3 s), stays to the brand ending ---------- */
const pr=$(`left:0;top:1322px;width:1080px;height:134px;z-index:9`,`<div style="position:absolute;left:60px;top:0;width:960px;height:134px;border-radius:67px;background:${BLUE};display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:22px;font:600 92px/1 F;color:#fff"><div>איך מגיבים?</div><div style="color:${PALE}">בתגובות.</div></div></div>`);
at(pr,P0,E0,{say:'איך מגיבים?',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.2)/.4)*Math.PI)*.05:0;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:2.95,text:'איך מגיבים? בתגובות.'};

/* ---------- one beat per reaction ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(398,[o.l1],a+.05,b,{say:o.say,fs:124,c:'#fff',fo:.08,sfx:i?'pop2':'pop',v:.6});
  at($(`left:0;top:548px;width:1080px;text-align:center;font:500 62px/1.1 R;color:${PALE}`,`<div class="w">${o.sub}</div>`),a+[.6,.8,.95,.5][i],b,{dy:20,fo:.08})});

/* ---------- footnote ---------- */
at($(`left:0;top:1484px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:#9A9A9A">הדמויות והמצבים בדיוניים</div>`),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
bg('#fff',E0,DUR);
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1081,sections:[[0,B0,'DET',.12,1,0],[B0,BT[2],'MIN',.15,0,1],[BT[2],DUR,'POP',.15,1,1]],ticks:[0.4,2.95]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
