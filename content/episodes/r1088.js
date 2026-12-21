// Reel H88 (1088) — Pick one · style C · voiced. C36: weekend guests in a shared flat with no living room. Where do they sleep?
// Slot "2026-12-21 13" (Monday 13:00 → Pick one).
// Cover (white): "אורחים לסופ״ש. / איפה ישנים?" + "דירת שותפים, בלי סלון." + one cut-open flat (your room | kitchen | entrance): the guest with a bag at
//   the door, a blue air mattress already jammed between the entrance walls, dashed spots 1-4, and four numbered chips.
// Hook "יש מזרן. / אין סלון.": the mattress inflates live until it jams and arches up between the walls (inflates until it jams; new pattern)
// -> prompt pill "איפה אצלכם? בתגובות." by 3 s, on screen to the brand ending -> one beat per answer in the same flat -> white ending.
const DUR=13.6;
const COVER_END=0.4,P0=2.95,B0=4.5,E0=12.8;
const BT=[B0,6.6,8.7,10.75,E0];
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;

/* ---------- small static wordmark, frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:282px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- people ---------- */
const inner=o=>charSVG(o).replace(/^<svg[^>]*>/,'').replace('</svg>','');
const headOnly=o=>inner(o).replace(/<path d="M30 382[^>]*\/>/,'');
const YOU={hair:'side',shirt:INK},GUEST={hair:'curly',shirt:'#fff'},MATE={hair:'bun',shirt:INK};
const setG=(g,html)=>{if(g._h!==html){g.innerHTML=html;g._h=html}};

/* ---------- the flat, cut open: your room | kitchen | entrance (900 x 396) ---------- */
const PX=90,PY=702,PW=900,PH=396,W1=318,W2=622,FL=350;
const badge=(n,x,y)=>`<g class="bd"><circle cx="${x}" cy="${y}" r="25" fill="${BLUE}" stroke="#fff" stroke-width="5"/><text x="${x}" y="${y+12}" text-anchor="middle" font-family="R" font-weight="700" font-size="35" fill="#fff">${n}</text></g>`;
const lab=(x,s)=>`<text x="${x}" y="48" text-anchor="middle" direction="rtl" font-family="R" font-weight="700" font-size="36" fill="${INK}">${s}</text>`;
const flatSVG=`
  <rect width="${PW}" height="${PH}" fill="#fff"/><rect x="${W1}" width="${W2-W1}" height="${PH}" fill="${SOFT}"/>
  <rect y="${FL}" width="${PW}" height="60" fill="${PALE}"/><path d="M0 ${FL} H${PW}" stroke="${INK}" stroke-width="6"/>
  ${lab(159,'החדר שלכם')}${lab(470,'המטבח')}${lab(761,'הכניסה')}
  <!-- your room: the bed and a poster -->
  <rect x="222" y="76" width="66" height="78" rx="4" fill="${SOFT}" stroke="${INK}" stroke-width="5"/><circle cx="255" cy="104" r="12" fill="${BLUE}"/><path d="M226 150 L250 126 L268 140 L284 126 V150Z" fill="${INK}"/>
  <rect x="12" y="180" width="12" height="${FL-180}" rx="5" fill="${INK}"/><rect x="268" y="232" width="12" height="${FL-232}" rx="5" fill="${INK}"/>
  <rect x="20" y="256" width="252" height="34" rx="8" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <rect x="24" y="182" width="88" height="76" rx="24" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <g class="bedP"></g><path class="bedB" fill="${PALE}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <!-- the kitchen -->
  <rect x="436" y="74" width="168" height="112" rx="6" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <svg x="439" y="77" width="162" height="106" viewBox="0 0 162 106"><rect width="162" height="106" fill="#1E2230"/><path d="M118 18 A17 17 0 1 0 128 46 A14 14 0 1 1 118 18Z" fill="#fff"/><rect y="92" width="162" height="14" fill="#39405A"/>
    <g class="bus"><rect x="0" y="22" width="142" height="66" rx="10" fill="${BLUE}" stroke="#fff" stroke-width="4"/><rect x="12" y="34" width="54" height="34" rx="5" fill="#fff"/><rect x="76" y="34" width="54" height="34" rx="5" fill="#fff"/><g class="busG"></g><circle cx="34" cy="90" r="10" fill="${INK}" stroke="#fff" stroke-width="4"/><circle cx="108" cy="90" r="10" fill="${INK}" stroke="#fff" stroke-width="4"/></g></svg>
  <g class="mate" opacity="0"></g>
  <rect x="332" y="116" width="84" height="${FL-116}" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M332 196 H416 M402 146 V174 M402 216 V260" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <rect x="424" y="256" width="188" height="${FL-256}" fill="#fff" stroke="${INK}" stroke-width="6"/><rect x="418" y="246" width="200" height="14" rx="5" fill="${INK}"/>
  <path d="M518 260 V${FL}" stroke="${INK}" stroke-width="5"/>
  <g class="ket"><path d="M438 246 L444 208 H480 L486 246Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M446 206 Q462 188 478 206 M486 236 L502 216" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <g class="stm" opacity="0"><path d="M452 192 q8 -10 0 -20 q-8 -10 0 -20 M474 190 q8 -10 0 -20 q-8 -10 0 -20" stroke="${BLUE}" stroke-width="6" fill="none" stroke-linecap="round"/></g></g>
  <!-- the entrance: front door -->
  <rect x="794" y="118" width="88" height="${FL-118}" fill="#1E2230" stroke="${INK}" stroke-width="6"/><path class="fd" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle class="fk" r="6" fill="${INK}"/>
  <g class="gst"></g>
  <g class="bag"><path d="M-26 -44 Q0 -86 26 -44" stroke="${INK}" stroke-width="7" fill="none"/><rect x="-44" y="-48" width="88" height="48" rx="16" fill="${INK}"/><path d="M-26 -48 V0 M26 -48 V0" stroke="#fff" stroke-width="5"/></g>
  <!-- the thin walls -->
  <rect x="${W1-6}" y="-4" width="12" height="${FL+4}" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="${W2-6}" y="-4" width="12" height="${FL+4}" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <!-- your bedroom door, bumping into the mattress -->
  <g class="rd" opacity="0"><path class="rdp" fill="${SOFT}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle class="rdk" r="6" fill="${INK}"/></g>
  <!-- dashed spots -->
  <g class="spots"><rect x="44" y="306" width="246" height="42" rx="18" fill="#fff" stroke="${BLUE}" stroke-width="5" stroke-dasharray="14 11"/><rect x="348" y="306" width="246" height="42" rx="18" fill="#fff" stroke="${BLUE}" stroke-width="5" stroke-dasharray="14 11"/></g>
  <!-- the air mattress -->
  <g class="floorP"></g>
  <path class="mt" fill="${BLUE}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path class="ms" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/>
  <path class="floorB" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <g class="jam" opacity="0"><path d="M652 262 L672 246 M650 292 H676 M866 246 L886 262 M862 292 H888" stroke="${BLUE}" stroke-width="8" stroke-linecap="round"/></g>
  <g class="psst" opacity="0"><path d="M300 318 q12 -8 22 0 M302 334 q14 -4 26 4" stroke="${BLUE}" stroke-width="7" fill="none" stroke-linecap="round"/></g>
  <g class="bds">${badge('1',167,327)}${badge('2',471,327)}${badge('3',190,210)}${badge('4',838,170)}</g>`;

/* ---------- four numbered chips, RTL ---------- */
const CW=436,CHH=94,COLX=[554,90],ROWY=[1118,1222];
const OPTS=[
  {n:'1',label:'בחדר שלכם', l1:'בחדר שלכם.', sub:'והדלת נתקעת במזרן.',say:'בחדר שלכם.'},
  {n:'2',label:'במטבח', l1:'במטבח.', sub:'עד הקפה הראשון.',say:'בַּמִּטְבָּח.'},
  {n:'3',label:'במיטה שלכם', l1:'במיטה שלכם.', sub:'ואתם על המזרן.',say:'בַּמִּיטָה שלכם.'},
  {n:'4',label:'אין אורחים',l1:'אין אורחים.',sub:'יש אוטובוס אחרון.',say:'אין אורחים.'}];
const chipHTML=(o,i)=>`<div class="c${i}" style="position:absolute;left:${COLX[i%2]}px;top:${ROWY[i>>1]}px;width:${CW}px;height:${CHH}px;border-radius:47px;background:#fff;border:5px solid ${INK};display:flex;align-items:center;gap:18px;padding:0 15px;direction:rtl">
   <div class="nb" style="width:62px;height:62px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 42px/62px R;flex:none">${o.n}</div><div class="lb w" style="font:700 46px/1 R;color:${INK}">${o.label}</div></div>`;
const sceneHTML=()=>`<div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:32px;overflow:hidden;box-shadow:0 0 0 6px ${INK}">
   <svg style="position:absolute;left:0;top:0" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}">${flatSVG}</svg></div>`+OPTS.map(chipHTML).join('');

const ease=x=>1-Math.pow(1-clamp(x),3);
// a mattress seen from the side: x0..x1, thickness h, arch = how far the middle is pushed up
function mattress(q,x0,x1,h,arch){const y1=FL-4,y0=y1-h,m=(x0+x1)/2,r=Math.min(h/2,18);
  q('.mt').setAttribute('d',`M${x0+r} ${y0} Q${m} ${y0-arch*2} ${x1-r} ${y0} Q${x1+3} ${y0} ${x1+3} ${(y0+y1)/2} Q${x1+3} ${y1} ${x1-r} ${y1} Q${m} ${y1-arch*2} ${x0+r} ${y1} Q${x0-3} ${y1} ${x0-3} ${(y0+y1)/2} Q${x0-3} ${y0} ${x0+r} ${y0}Z`);
  let d='';for(let k=1;k<6;k++){const u=k/6,x=x0+r+(x1-x0-2*r)*u,a=4*arch*u*(1-u);if(h>16)d+=`M${x.toFixed(1)} ${(y0-a+9).toFixed(1)} V${(y1-a-9).toFixed(1)}`}
  q('.ms').setAttribute('d',d)}
const lie=(g,o,x,y,left,s=.36)=>{g.setAttribute('opacity',1);setG(g,headOnly(o));g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${left?-90:90}) scale(${s}) translate(-150 -158)`)};
const hump=(x0,x1,y,h)=>`M${x0} ${y-h*.8} Q${x0+(x1-x0)*.3} ${y-h*1.25} ${x0+(x1-x0)*.6} ${y-h*.8} Q${x1-24} ${y-h*1.1} ${x1} ${y} H${x0} Q${x0-8} ${y-h*.4} ${x0} ${y-h*.8}Z`;
const humpR=(x0,x1,y,h)=>`M${x1} ${y-h*.8} Q${x1-(x1-x0)*.3} ${y-h*1.25} ${x1-(x1-x0)*.6} ${y-h*.8} Q${x0+24} ${y-h*1.1} ${x0} ${y} H${x1} Q${x1+8} ${y-h*.4} ${x1} ${y-h*.8}Z`;

function animate(root,t,act,cover){
  const q=s=>root.querySelector(s),op=(s,v)=>q(s).setAttribute('opacity',v);const l=act>=0?t-BT[act]:0,br=Math.sin(t*3.2)*2;
  const pre=act<0;
  op('.spots',pre?1:0);op('.bds',pre?1:0);
  /* front door */
  const od=act===3?(l<.35?ease(l/.3):l<.85?1:1-ease((l-.85)/.15)):0;const dx=794+88*(1-.62*od);
  q('.fd').setAttribute('d',`M794 118 L${dx.toFixed(1)} ${(118+od*12).toFixed(1)} V${(FL+od*8).toFixed(1)} L794 ${FL}Z`);q('.fk').setAttribute('cx',(dx-16).toFixed(1));q('.fk').setAttribute('cy',244);
  /* the bedroom door */
  if(act===0&&l>.75){op('.rd',1);const b=((l-.75)%.42)/.42,w=26+Math.sin(b*Math.PI)*26;
    q('.rdp').setAttribute('d',`M${W1-3} 96 L${(W1-3-w).toFixed(1)} 108 V${FL+10} L${W1-3} ${FL}Z`);q('.rdk').setAttribute('cx',(W1+9-w).toFixed(1));q('.rdk').setAttribute('cy',222)}else op('.rd',0);
  /* bed: you, or the guest in beat 3 */
  if(act===2){lie(q('.bedP'),Object.assign({},GUEST,{eyes:'closed',mouth:'smile'}),72,216+br*.4,true)}
  else{let e='open',m='smile',b='flat';
    if(pre){e='wide';m=cover||t>1.6?'wavy':'flat';b=cover||t>1.6?'sad':'up'}
    if(act===0){e=l>.75?'wide':'narrow';m='flat';b=l>.75?'up':'flat'}
    if(act===1||act===3){e='closed';m='smile'}
    lie(q('.bedP'),Object.assign({},YOU,{eyes:e,mouth:m,brow:b,look:0}),72,216+br*.4,true)}
  q('.bedB').setAttribute('d',hump(106,266,260,50+br));
  /* the guest standing at the entrance */
  const jamK=cover?1:pre?ease((t-1.5)/.8):0, bounce=cover||!pre||t<2.2?0:Math.abs(Math.sin((t-2.2)*6.2))*10;
  const leaving=act===3, stand=pre||(leaving&&l<.8);
  if(stand){const pump=!cover&&pre&&t<2.2?Math.abs(Math.sin((t-.4)*9))*10:0;let gx=678,gy=126+pump-bounce,s=.44,o=1;
    let e='open',m='grin',b='up',look=0;
    if(cover){e='wide';m='wavy';b='sad'}
    else if(pre&&t>2.0){e='wide';m='o';b='up'}
    if(leaving){const k=ease((l-.1)/.6);gx=678+88*k;s=.44-.06*k;gy=126+10*k;m='smile';e='open';b='flat';o=l>.66?0:1}
    setG(q('.gst'),`<path d="M112 372 V520 M188 372 V520" stroke="${INK}" stroke-width="26" stroke-linecap="round"/>`+inner(Object.assign({},GUEST,{eyes:e,mouth:m,brow:b,look,sweat:cover||(pre&&t>2.0)})));
    q('.gst').setAttribute('transform',`translate(${gx.toFixed(1)} ${gy.toFixed(1)}) scale(${s.toFixed(3)})`);op('.gst',o);
    op('.bag',o);q('.bag').setAttribute('transform',leaving?`translate(${(gx+36).toFixed(1)} ${FL-26}) scale(.7)`:`translate(664 ${FL-4}) scale(.62)`)}
  else{op('.gst',0);op('.bag',act===3?0:1);q('.bag').setAttribute('transform',`translate(700 ${FL-3})`)}
  /* the mattress, whoever sleeps on it, the blanket */
  const fp=q('.floorP'),fb=q('.floorB');
  if(pre){const k=cover?1:clamp((t-.5)/1.5),h=8+36*ease(k);mattress(q,638,888-(1-k)*70,h,jamK*42+(jamK>.9?bounce*.8:0));fp.setAttribute('opacity',0);fb.setAttribute('opacity',0);op('.jam',cover||(jamK>.8&&bounce>3)?1:0)}
  else{op('.jam',0);
    if(act===3){q('.mt').setAttribute('d','');q('.ms').setAttribute('d','');fp.setAttribute('opacity',0);fb.setAttribute('opacity',0);
      if(l<.8)mattress(q,640,700,16,0),q('.mt').setAttribute('d','')}
    else{const x0=act===1?348:36,x1=act===1?600:act===0?284:290;const land=outBack(seg(l,.05,.3));
      let h=44;if(act===2)h=44-32*ease((l-.7)/1.0);
      const lift=(1-land)*40;mattress(q,x0,x1,h,0);const top=FL-4-h;
      const g=act===2?Object.assign({},YOU,{eyes:l<.8?'open':'wide',mouth:l<.8?'flat':'wavy',brow:l<.8?'flat':'sad'})
        :act===1?Object.assign({},GUEST,{eyes:l<.95?'closed':'wide',mouth:l<.95?'smile':'o',brow:l<.95?'flat':'up'})
        :Object.assign({},GUEST,{eyes:'closed',mouth:'smile'});
      const bumpX=act===0&&l>.75?-Math.max(0,Math.sin(((l-.75)%.42)/.42*Math.PI))*6:0;
      lie(fp,g,x1-44+bumpX,top-32-lift,false);fb.setAttribute('opacity',1);
      fb.setAttribute('d',humpR(x0+10,x1-78+bumpX,top+3-lift*.4,44+br));
      [q('.mt'),q('.ms')].forEach(e=>e.setAttribute('transform',`translate(${bumpX.toFixed(1)} 0)`))}}
  if(pre)[q('.mt'),q('.ms')].forEach(e=>e.setAttribute('transform',''));
  op('.psst',act===2&&l>.7&&l<1.75&&(l*9%2)<1.3?1:0);
  /* 2 · the roommate and the first coffee */
  if(act===1&&l>.75){const k=outBack(seg(l,.75,.3));op('.mate',1);setG(q('.mate'),inner(Object.assign({},MATE,{eyes:'narrow',mouth:l>1.1?'smile':'flat'})));
    q('.mate').setAttribute('transform',`translate(${(512).toFixed(1)} ${(250-152*k).toFixed(1)}) scale(.36)`);op('.stm',1);q('.ket').setAttribute('transform',`translate(${(Math.sin(t*50)*1.8).toFixed(1)} 0)`)}
  else{op('.mate',0);op('.stm',0);q('.ket').setAttribute('transform','')}
  /* 4 · the last bus, with the guest on it */
  {const x=act===3?190-ease((l-.75)/.9)*180+Math.sin(t*30)*.8:220;q('.bus').setAttribute('transform',`translate(${x.toFixed(1)} 0)`);
   setG(q('.busG'),`<svg x="16" y="34" width="46" height="34" viewBox="40 40 220 162">${headOnly(Object.assign({},GUEST,{eyes:'open',mouth:'smile'}))}</svg>`)}
  /* chips */
  let hi=-1;if(!cover&&pre&&t>=P0&&t<B0)hi=Math.floor((t-P0)/.38)%4;
  OPTS.forEach((o,i)=>{const c=q('.c'+i),on=act===i,k=on?outBack(seg(l,0,.3)):0;
    c.style.transform=`scale(${1+.07*k+(hi===i?.04:0)})`;c.style.opacity=pre||on?1:.32;c.style.zIndex=on?2:1;
    c.style.background=on?BLUE:'#fff';c.style.borderColor=on||hi===i?BLUE:INK;c.querySelector('.lb').style.color=on?'#fff':INK;const nb=c.querySelector('.nb');nb.style.background=on?'#fff':BLUE;nb.style.color=on?BLUE:'#fff'});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(368,'אורחים לסופ״ש.',INK,118)}${hl(484,'איפה ישנים?',BLUE,118)}${sub(612,'דירת שותפים, בלי סלון.',INK)}${sceneHTML()}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'אורחים לסופ״ש. איפה ישנים?'};

bg('#fff',0,E0);

/* ---------- the live scene ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML());
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
[.55,.9,1.25,1.6].forEach(x=>ev(x,'swish',.45));ev(2.0,'boing',.8);ev(2.2,'thud',.6);[2.7,3.2,3.7,4.2].forEach(x=>ev(x,'boing',.3));
[0,1,2,3].forEach(k=>ev(BT[0]+.95+k*.42>BT[1]-.1?BT[1]-.12:BT[0]+.95+k*.42,'thud',.4));
ev(BT[1]+.8,'ding',.6);ev(BT[1]+.95,'swish',.4);ev(BT[2]+.75,'whoosh2',.7);ev(BT[3]+.95,'thud',.7);ev(BT[3]+1.0,'whoosh',.5);

/* ---------- hook ---------- */
caption(384,['יש מזרן.','אין סלון.'],COVER_END,B0,{say:'יש מִזְרָן, אין סלון.',fs:126,cols:[INK,BLUE],fo:.1,v:.5});

/* ---------- the prompt (by 3 s), stays to the brand ending ---------- */
const pr=$(`left:0;top:1334px;width:1080px;height:130px;z-index:9`,`<div style="position:absolute;left:60px;top:0;width:960px;height:130px;border-radius:65px;background:${BLUE};display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:22px;font:600 92px/1 F;color:#fff"><div>איפה אצלכם?</div><div style="color:${PALE}">בתגובות.</div></div></div>`);
at(pr,P0,E0,{say:'איפה אצלכם?',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.2)/.4)*Math.PI)*.05:0;if(l>.4)pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:2.95,text:'איפה אצלכם? בתגובות.'};

/* ---------- one beat per answer ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(398,[o.l1],a+.05,b,{say:o.say,fs:128,c:INK,fo:.08,sfx:i?'pop2':'pop',v:.6});
  at($(`left:0;top:556px;width:1080px;text-align:center;font:500 62px/1.1 R;color:${INK}`,`<div class="w">${o.sub}</div>`),a+[.6,.7,.6,.7][i],b,{dy:20,fo:.08})});

/* ---------- footnote ---------- */
at($(`left:0;top:1484px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${MUTED}">הדמויות והמצבים בדיוניים</div>`),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
bg('#fff',E0,DUR);
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1088,sections:[[0,B0,'POP',.14,0,1],[B0,BT[2],'FC',.15,1,0],[BT[2],DUR,'DET',.15,1,1]],ticks:[0.4,2.95]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
