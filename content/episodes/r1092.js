// Reel H92 (1092) — Pick one · style B · voiced. C37: a roommate's partner sleeps over every night. Do they pay?
// Slot "2026-12-23 13" (Wednesday 13:00 → Pick one).
// Cover (white): "ישנים פה כל לילה. / משלמים?" + "בני הזוג של השותפים." + one dark hallway panel at night 5: the toothbrush cup with a fourth
//   blue brush, a blue jacket on the hook rail, a blue pair of shoes on the mat, a blue mug on the shelf, a blue charger at the door; four numbered chips.
// Hook "כבר לא אורחים. / עוד לא שותפים.": a night chip ticks 1→5 and one blue thing moves in each night (moving in by installments; new pattern)
// -> prompt pill "משלמים? כתבו מספר." by 3 s, on screen to the brand ending -> one beat per answer on the same panel -> white ending.
const DUR=13.6;
const COVER_END=0.4,P0=2.9,B0=4.5,E0=12.8;
const BT=[B0,6.6,8.7,10.75,E0];
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;

/* ---------- small static wordmark, frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:282px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- the hallway at night (900 x 396) ---------- */
const PX=90,PY=726,PW=900,PH=396,FL=330,NIGHT='#1E2230',WALL2='#2A3046';
const brush=(x,y,rot,c)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-6" y="-112" width="12" height="112" rx="6" fill="${c}"/><rect x="-10" y="-138" width="20" height="34" rx="7" fill="${c}" stroke="${NIGHT}" stroke-width="3"/></g>`;
const shoe=(x,c,stroke)=>`<path d="M${x} ${FL+40} V${FL+18} Q${x+4} ${FL+6} ${x+18} ${FL+8} Q${x+30} ${FL+24} ${x+58} ${FL+26} Q${x+70} ${FL+30} ${x+70} ${FL+40}Z" fill="${c}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>`;
const pair=(x,c,s)=>shoe(x,c,s)+shoe(x+30,c,s);
const hallSVG=`
  <rect width="${PW}" height="${PH}" fill="${NIGHT}"/><rect y="${FL}" width="${PW}" height="${PH-FL}" fill="${WALL2}"/><path d="M0 ${FL} H${PW}" stroke="#fff" stroke-width="5"/>
  <!-- mirror, shelf, the cup -->
  <rect x="56" y="34" width="232" height="112" rx="16" fill="${WALL2}" stroke="#fff" stroke-width="5"/><path d="M90 120 L140 56 M118 128 L176 58" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/>
  <rect x="36" y="222" width="280" height="16" rx="6" fill="#fff"/>
  <g class="tbs">${brush(132,222,-14,'#fff')}${brush(150,222,4,'#fff')}${brush(168,222,16,'#fff')}</g>
  <g class="tb">${brush(150,222,-2,BLUE)}</g>
  <path d="M112 222 L118 164 H198 L204 222Z" fill="#fff" stroke="${NIGHT}" stroke-width="4"/><rect x="118" y="182" width="80" height="12" fill="${PALE}"/>
  <g class="key" opacity="0"><circle cx="0" cy="0" r="20" fill="none" stroke="${BLUE}" stroke-width="9"/><path d="M18 6 H66 M50 6 V22 M62 6 V18" stroke="${BLUE}" stroke-width="9" stroke-linecap="round"/></g>
  <g class="mug"><path d="M234 222 V176 H282 V222Z" fill="${BLUE}" stroke="#fff" stroke-width="4"/><path d="M282 186 Q302 186 302 199 Q302 212 282 212" stroke="#fff" stroke-width="6" fill="none"/></g>
  <!-- coat rail -->
  <rect x="372" y="104" width="200" height="12" rx="6" fill="#fff"/>${[400,472,544].map(x=>`<path d="M${x} 116 v16" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`).join('')}
  <path d="M400 130 L370 160 L362 270 H438 L430 160Z" fill="#fff" stroke="${NIGHT}" stroke-width="4" stroke-linejoin="round"/><path d="M400 132 V270" stroke="${NIGHT}" stroke-width="3"/>
  <path d="M472 130 L452 150 Q446 190 456 214 H488 Q498 190 492 150Z" fill="${PALE}" stroke="${NIGHT}" stroke-width="4"/>
  <g class="jk"><path d="M544 130 L512 162 L504 280 H584 L576 162Z" fill="${BLUE}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M544 132 V280" stroke="#fff" stroke-width="4"/><circle cx="552" cy="190" r="4" fill="#fff"/><circle cx="552" cy="222" r="4" fill="#fff"/></g>
  <!-- the front door, the mat, the shoes -->
  <rect x="640" y="54" width="156" height="${FL-54}" rx="4" fill="#fff" stroke="#fff" stroke-width="5"/><rect x="660" y="78" width="116" height="100" rx="6" fill="none" stroke="${NIGHT}" stroke-width="4"/><circle cx="660" cy="210" r="9" fill="${NIGHT}"/>
  <rect x="600" y="${FL+6}" width="250" height="30" rx="8" fill="${PALE}" opacity=".35"/>
  <g>${pair(612,'#fff',NIGHT)}${pair(700,'#fff',NIGHT)}</g>
  <g class="sh">${pair(770,BLUE,'#fff')}</g>
  <!-- socket and the charger -->
  <rect x="822" y="236" width="44" height="44" rx="8" fill="#fff"/><circle cx="836" cy="258" r="4" fill="${NIGHT}"/><circle cx="852" cy="258" r="4" fill="${NIGHT}"/>
  <g class="ch"><rect x="830" y="248" width="28" height="26" rx="5" fill="${BLUE}" stroke="#fff" stroke-width="3"/><path d="M844 274 Q850 300 876 306 Q890 312 884 ${FL+2}" stroke="${BLUE}" stroke-width="7" fill="none" stroke-linecap="round"/></g>
  <!-- beats -->
  <g class="card" opacity="0"><rect x="300" y="132" width="300" height="176" rx="22" fill="#fff" stroke="${BLUE}" stroke-width="6"/>
    <text class="ct" x="450" y="182" text-anchor="middle" direction="rtl" font-family="R" font-weight="700" font-size="34" fill="${INK}"></text>
    <g class="bar"></g><text class="cn" x="450" y="290" text-anchor="middle" direction="rtl" font-family="R" font-weight="700" font-size="26" fill="${MUTED}"></text></g>
  <g class="bagG" opacity="0"><path d="M-48 0 L-40 -86 H40 L48 0Z" fill="${BLUE}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M-22 -86 Q0 -120 22 -86" stroke="#fff" stroke-width="6" fill="none"/>
    <rect x="-30" y="-122" width="22" height="44" rx="5" fill="#fff"/><path d="M6 -84 L30 -140" stroke="#F5E6C8" stroke-width="16" stroke-linecap="round"/><path d="M6 -84 L30 -140" stroke="${NIGHT}" stroke-width="3" stroke-dasharray="6 10" fill="none"/></g>
  <g class="glow" opacity="0"><circle cx="158" cy="186" r="70" fill="none" stroke="${BLUE}" stroke-width="7" stroke-dasharray="14 12"/></g>`;

/* ---------- four numbered chips, RTL ---------- */
const CW=436,CHH=94,COLX=[554,90],ROWY=[1142,1246];
const OPTS=[
  {n:'1',label:'חלק מלא',     l1:'חלק מלא.',     sub:'כבר גרים פה. בפועל.',say:'חלק מלא.'},
  {n:'2',label:'רק חשבונות',  l1:'רק חשבונות.',  sub:'מים וחשמל. לא החדר.',    say:'רק חֶשְׁבּוֹנוֹת.'},
  {n:'3',label:'קונים אוכל',  l1:'קונים אוכל.',  sub:'מקרר מלא. וזה מספיק.',   say:'קונים אוכל.'},
  {n:'4',label:'לא, אורחים',  l1:'לא. אורחים.',  sub:'עד שמקבלים מפתח.',       say:'לא. אורחים.'}];
const chipHTML=(o,i)=>`<div class="c${i}" style="position:absolute;left:${COLX[i%2]}px;top:${ROWY[i>>1]}px;width:${CW}px;height:${CHH}px;border-radius:47px;background:#fff;border:5px solid ${INK};display:flex;align-items:center;gap:18px;padding:0 15px;direction:rtl">
   <div class="nb" style="width:62px;height:62px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 42px/62px R;flex:none">${o.n}</div><div class="lb w" style="font:700 46px/1 R;color:${INK}">${o.label}</div></div>`;
const nightChip=`<div class="nc" style="position:absolute;left:${PX+330}px;top:${PY+18}px;width:240px;height:62px;border-radius:31px;background:#fff;display:flex;align-items:center;justify-content:center;gap:14px;direction:rtl;z-index:3">
   <svg width="34" height="34" viewBox="0 0 34 34"><path d="M22 3 A15 15 0 1 0 31 24 A12 12 0 1 1 22 3Z" fill="${BLUE}"/></svg><div class="ncn w" style="font:700 40px/1 R;color:${INK}">לילה 5</div></div>`;
const sceneHTML=()=>`<div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:32px;overflow:hidden;box-shadow:0 0 0 6px ${INK}">
   <svg style="position:absolute;left:0;top:0" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}">${hallSVG}</svg></div>`+nightChip+OPTS.map(chipHTML).join('');

const ease=x=>1-Math.pow(1-clamp(x),3);
const NT=[.55,1.0,1.45,1.9,2.35];   // night 1..5: one blue thing moves in each night
const drop=(t0,t)=>{const k=clamp((t-t0)/.28);return {y:-(1-outBack(k))*70,o:t>=t0?1:0}};
function bar(n,on){let s='';const w=240/n;for(let i=0;i<n;i++){s+=`<rect x="${(330+i*w+3).toFixed(1)}" y="208" width="${(w-6).toFixed(1)}" height="42" rx="8" fill="${on&&i===n-1?BLUE:PALE}"/>`}return s}

function animate(root,t,act,cover){
  const q=s=>root.querySelector(s),op=(s,v)=>q(s).setAttribute('opacity',v);const l=act>=0?t-BT[act]:0;const pre=act<0;
  /* nights 1..5 */
  let n=5;if(!cover&&pre){n=0;NT.forEach((x,i)=>{if(t>=x)n=i+1})}
  q('.ncn').textContent='לילה '+Math.max(n,1);q('.nc').style.transform=`scale(${!cover&&pre&&n&&t-NT[n-1]<.25?1.08:1})`;
  const items=['.tb','.jk','.sh','.mug','.ch'];
  items.forEach((s,i)=>{let y=0,o=1;if(!cover&&pre){const d=drop(NT[i],t);y=d.y;o=d.o}q(s).setAttribute('opacity',o);q(s).setAttribute('transform',`translate(0 ${y.toFixed(1)})`)});
  // the jacket sways, the blue brush leans
  if(!cover){const sw=Math.sin(t*3.4)*2.5;q('.jk').setAttribute('transform',(q('.jk').getAttribute('transform')||'')+` rotate(${sw.toFixed(2)} 544 130)`)}
  /* beat cards */
  if(act===0||act===1){const k=outBack(seg(l,.1,.3));op('.card',1);q('.card').setAttribute('transform',`translate(450 220) scale(${k.toFixed(3)}) translate(-450 -220)`);
    const split=l>.75;q('.ct').textContent=act===0?'שכר דירה':'חשבונות';
    q('.bar').innerHTML=bar(split?4:3,split);q('.cn').textContent=split?'4 חלקים':'3 חלקים';}
  else op('.card',0);
  /* 3 · a grocery bag lands on the mat */
  if(act===2){const k=clamp((l-.2)/.3);op('.bagG',1);q('.bagG').setAttribute('transform',`translate(560 ${(FL+38-(1-outBack(k))*160).toFixed(1)})`)}else op('.bagG',0);
  /* 4 · a blue key drops into the cup */
  if(act===3){const k=clamp((l-.25)/.35);op('.key',1);q('.key').setAttribute('transform',`translate(${(130+30*k).toFixed(1)} ${(40+140*ease(k)).toFixed(1)}) rotate(${(-30+60*k).toFixed(1)})`);
    op('.glow',l>.6&&((l*6)%2)<1.4?1:0)}else{op('.key',0);op('.glow',0)}
  /* chips */
  let hi=-1;if(!cover&&pre&&t>=P0&&t<B0)hi=Math.floor((t-P0)/.38)%4;
  OPTS.forEach((o,i)=>{const c=q('.c'+i),on=act===i,k=on?outBack(seg(l,0,.3)):0;
    c.style.transform=`scale(${1+.07*k+(hi===i?.04:0)})`;c.style.opacity=pre||on?1:.32;c.style.zIndex=on?2:1;
    c.style.background=on?BLUE:'#fff';c.style.borderColor=on||hi===i?BLUE:INK;c.querySelector('.lb').style.color=on?'#fff':INK;const nb=c.querySelector('.nb');nb.style.background=on?'#fff':BLUE;nb.style.color=on?BLUE:'#fff'});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(392,'ישנים פה כל לילה.',INK,112)}${hl(508,'משלמים?',BLUE,118)}${sub(636,'בני הזוג של השותפים.',INK)}${sceneHTML()}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'ישנים פה כל לילה. משלמים?'};

bg('#fff',0,E0);

/* ---------- the live scene ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML());
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
NT.forEach(x=>{ev(x,'pin',.5);ev(x+.2,'thud',.35)});
ev(BT[0]+.8,'swish',.5);ev(BT[1]+.8,'swish',.5);ev(BT[2]+.4,'thud',.6);ev(BT[3]+.55,'ding',.6);

/* ---------- hook ---------- */
caption(408,['כבר לא אורחים.','עוד לא שותפים.'],COVER_END,B0,{say:'כבר לא אורחים.',fs:118,cols:[INK,BLUE],fo:.1,v:.5});

/* ---------- the prompt (by 3 s), stays to the brand ending ---------- */
const pr=$(`left:0;top:1358px;width:1080px;height:130px;z-index:9`,`<div style="position:absolute;left:60px;top:0;width:960px;height:130px;border-radius:65px;background:${BLUE};display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:22px;font:600 92px/1 F;color:#fff"><div>משלמים?</div><div style="color:${PALE}">כתבו מספר.</div></div></div>`);
at(pr,P0,E0,{say:'אז משלמים?',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.2)/.4)*Math.PI)*.05:0;if(l>.4)pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:2.9,text:'משלמים? כתבו מספר.'};

/* ---------- one beat per answer ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(420,[o.l1],a+.05,b,{say:o.say,fs:128,c:INK,fo:.08,sfx:i?'pop2':'pop',v:.6});
  at($(`left:0;top:578px;width:1080px;text-align:center;font:500 62px/1.1 R;color:${INK}`,`<div class="w">${o.sub}</div>`),a+[.6,.7,.6,.7][i],b,{dy:20,fo:.08})});

/* ---------- footnote ---------- */
at($(`left:0;top:1504px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${MUTED}">הדמויות והמצבים בדיוניים</div>`),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
bg('#fff',E0,DUR);
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1092,sections:[[0,B0,'MIN',.14,1,0],[B0,BT[2],'CG',.15,0,1],[BT[2],DUR,'POP',.15,1,1]],ticks:[0.4,2.9]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
