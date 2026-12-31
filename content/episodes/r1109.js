// Reel H109 (1109) — Pick one · style B (kinetic type on black, one line-drawn landing panel) · voiced. C41: the spare is at the neighbours'. What do you give back?
// Slot "2026-12-31 20" (Thursday 20:00 → Pick one).
// Cover (black): "המפתח הרזרבי / אצל השכנים. / מה מחזירים?" + a white panel of the landing: the neighbours' door with a blue bag on the handle,
//   a parcel on their mat, a drooping plant between the doors, your door at the edge; four blue numbered circles on the spots and four numbered chips
//   (1 משקים עציצים / 2 מקבלים חבילות / 3 עוגה בחג / 4 כלום, זה שכנים).
// Hook "הם שומרים / לכם.": the parcel hops back and forth between the two doormats (new pattern: the doormat ping-pong)
//   -> prompt pill "מה מחזירים? מספר." at 2.35 s, on screen to the brand ending -> one dry beat per answer -> white wordmark ending.
// No lockouts, no break-ins, no real numbers, no people; the word for keys is never spoken (H59).
const DUR=13.8;
const COVER_END=0.4,P0=2.35,B0=5.25,E0=13.05;
const BT=[B0,7.2,9.15,11.1,E0];
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;

/* ---------- small static wordmark (white on black), frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:282px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
wm.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- the landing (900 x 396) ---------- */
const PX=90,PY=726,PW=900,PH=396,FL=330;
const MAT_THEIRS=655,MAT_YOURS=112;
const SPOT=[[300,118],[655,250],[652,150],[112,104]];   // number circles (panel coords)
const landSVG=`
  <rect width="${PW}" height="${PH}" fill="#fff"/>
  <rect y="${FL}" width="${PW}" height="${PH-FL}" fill="${SOFT}"/><path d="M0 ${FL} H${PW}" stroke="${INK}" stroke-width="6"/>
  <!-- your door (left) -->
  <rect x="24" y="44" width="176" height="${FL-44}" fill="#fff" stroke="${INK}" stroke-width="7"/>
  <rect x="42" y="66" width="140" height="100" rx="4" fill="none" stroke="${INK}" stroke-width="3" opacity=".4"/>
  <rect x="42" y="186" width="140" height="120" rx="4" fill="none" stroke="${INK}" stroke-width="3" opacity=".4"/>
  <circle cx="178" cy="200" r="9" fill="${INK}"/>
  <path d="M0 372 L16 340 H208 L224 372Z" fill="${INK}"/><path d="M34 356 H190" stroke="#fff" stroke-width="3" stroke-dasharray="10 10" opacity=".6"/>
  <!-- plant between the doors (leaves droop, then perk up) -->
  <path d="M272 ${FL} L280 276 H322 L330 ${FL}Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <g class="lv"><path class="l1" d="" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path class="l2" d="" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path class="l3" d="" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/></g>
  <!-- the watering can (beat 1) -->
  <g class="can" opacity="0"><g transform="translate(372 150)">
    <rect x="-34" y="-26" width="68" height="52" rx="8" fill="${INK}"/><path d="M-34 -10 L-78 -34" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
    <path d="M34 -16 Q56 0 34 18" stroke="${INK}" stroke-width="7" fill="none"/></g>
    <g class="drops">${[0,1,2].map(j=>`<circle class="d${j}" cx="${292+j*10}" cy="200" r="6" fill="${BLUE}"/>`).join('')}</g></g>
  <!-- the neighbours' door (right) -->
  <rect x="560" y="44" width="190" height="${FL-44}" fill="${SOFT}" stroke="${INK}" stroke-width="7"/>
  <rect x="580" y="66" width="150" height="100" rx="4" fill="none" stroke="${INK}" stroke-width="3" opacity=".4"/>
  <circle cx="584" cy="200" r="9" fill="${INK}"/>
  <path d="M536 372 L552 340 H758 L774 372Z" fill="${INK}"/><path d="M570 356 H740" stroke="#fff" stroke-width="3" stroke-dasharray="10 10" opacity=".6"/>
  <!-- the bag on their handle (beat 3: a cake peeks out) -->
  <g class="bag"><path d="M584 204 V222" stroke="${INK}" stroke-width="4"/>
    <g class="cake" opacity="0"><path d="M562 226 V206 H606 V226" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M562 214 H606" stroke="${BLUE}" stroke-width="5"/></g>
    <path d="M556 226 H612 L606 288 H562Z" fill="${BLUE}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M570 226 Q584 206 598 226" stroke="${INK}" stroke-width="4" fill="none"/></g>
  <!-- the parcel (hops between the mats) -->
  <g class="box"><rect x="-44" y="-58" width="88" height="58" rx="4" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <path d="M0 -58 V0 M-44 -40 H44" stroke="${BLUE}" stroke-width="6"/></g>
  <!-- the number circles -->
  ${SPOT.map(([x,y],i)=>`<g class="sp s${i}" transform="translate(${x} ${y})"><circle r="29" fill="${BLUE}" stroke="#fff" stroke-width="5"/><text y="12" text-anchor="middle" font-family="R" font-weight="700" font-size="36" fill="#fff">${i+1}</text></g>`).join('')}`;

/* ---------- four numbered chips, RTL ---------- */
const CW=436,CHH=94,COLX=[554,90],ROWY=[1142,1246];
const OPTS=[
  {n:'1',label:'משקים עציצים', fs:46, l1:'משקים להם.',     sub:'עציצים. כל יומיים.',     say:'משקים להם.'},
  {n:'2',label:'מקבלים חבילות',fs:46, l1:'מקבלים חבילות.', sub:'מהשליח, עד שהם חוזרים.', say:'גם חבילות.'},
  {n:'3',label:'עוגה בחג',     fs:46, l1:'עוגה בחג.',      sub:'פעם בשנה. מכסה הכול.',   say:'עוגה בחג.'},
  {n:'4',label:'כלום, זה שכנים',fs:40,l1:'כלום. שכנים.',   sub:'פעם הם, פעם אתם.',       say:'כלום. שכנים'}];
const chipHTML=(o,i)=>`<div class="c${i}" style="position:absolute;left:${COLX[i%2]}px;top:${ROWY[i>>1]}px;width:${CW}px;height:${CHH}px;border-radius:47px;background:#fff;border:5px solid #fff;box-sizing:border-box;display:flex;align-items:center;gap:16px;padding:0 15px;direction:rtl">
   <div class="nb" style="width:62px;height:62px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 42px/62px R;flex:none">${o.n}</div><div class="lb w" style="font:700 ${o.fs}px/1 R;color:${INK};white-space:nowrap">${o.label}</div></div>`;
const sceneHTML=()=>`<div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:32px;overflow:hidden;background:#fff">
   <svg style="position:absolute;left:0;top:0" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}">${landSVG}</svg></div>`+OPTS.map(chipHTML).join('');

const ease=x=>1-Math.pow(1-clamp(x),3);
const sm=x=>{x=clamp(x);return x*x*(3-2*x)};
/* leaves: d=1 drooping, d=0 up */
const leaves=d=>{const b=[301,276];const tip=(ax,ay,dx,dy)=>`M${b[0]} ${b[1]} Q${b[0]+ax} ${b[1]-ay} ${b[0]+dx} ${b[1]-dy}`;
  return [tip(-14,40,-36-10*d,58-46*d),tip(14,44,34+12*d,62-48*d),tip(2,50,4+22*d,74-50*d)]};
function animate(root,t,act,cover){
  const q=s=>root.querySelector(s);const l=act>=0?t-BT[act]:0;const pre=act<0;
  /* the parcel: ping-pong between the mats before the beats */
  let bx=MAT_THEIRS,by=0;
  const hop=(from,to,k)=>{bx=from+(to-from)*sm(k);by=-Math.sin(Math.PI*clamp(k))*70};
  if(!cover&&pre){const ph=(t-COVER_END)/1.15;const n=Math.floor(ph),k=(ph-n)/.8;  // 0.8 of each leg moving, 0.2 resting
    n%2===0?hop(MAT_THEIRS,MAT_YOURS,k):hop(MAT_YOURS,MAT_THEIRS,k)}
  if(act===1)hop(MAT_THEIRS,MAT_YOURS,seg(l,.25,.7));                       // you take their parcel in
  if(act===2)bx=MAT_YOURS;
  if(act===3){const k=seg(l,.2,1.4);k<.5?hop(MAT_YOURS,MAT_THEIRS,k*2):hop(MAT_THEIRS,MAT_YOURS,k*2-1)}  // once each way
  q('.box').setAttribute('transform',`translate(${bx.toFixed(1)} ${(FL+18+by).toFixed(1)})`);
  /* the plant: droops before beat 1, perks up while watered */
  let d=1;if(!cover&&pre)d=.85+.15*Math.sin((t-COVER_END)*3);
  if(act===0)d=1-ease(seg(l,.6,.9));if(act>0)d=0;
  const L=leaves(d);['.l1','.l2','.l3'].forEach((c,i)=>q(c).setAttribute('d',L[i]));
  const cv=act===0&&l>.15&&l<1.7;q('.can').setAttribute('opacity',cv?1:0);
  q('.can g').setAttribute('transform',`translate(372 150) rotate(${act===0?(-28*ease(seg(l,.2,.3))).toFixed(1):0})`);
  [0,1,2].forEach(j=>{const k=((l-.45-j*.12)%.5+.5)%.5/.5;const dd=q('.d'+j);dd.setAttribute('cy',(176+k*96).toFixed(1));dd.setAttribute('opacity',act===0&&l>.45&&l<1.6?1:0)});
  /* beat 2: the bag swings, the cake peeks out */
  const sw=act===2?Math.sin(l*7)*8*(1-seg(l,.2,1.4)):(!cover&&pre?Math.sin((t-COVER_END)*2.4)*3:0);
  q('.bag').setAttribute('transform',`rotate(${sw.toFixed(2)} 584 204)`);
  q('.cake').setAttribute('opacity',act===2&&l>.3?1:0);
  q('.cake').setAttribute('transform',act===2?`translate(0 ${(-(outBack(seg(l,.3,.35)))*14).toFixed(1)})`:'');
  /* number circles */
  SPOT.forEach((s,i)=>{const g=q('.s'+i),on=act===i,k=on?outBack(seg(l,0,.3)):0;
    g.setAttribute('transform',`translate(${s[0]} ${s[1]}) scale(${1+.25*k})`);g.setAttribute('opacity',pre||on?1:.25)});
  /* chips */
  let hi=-1;if(!cover&&pre&&t>=P0&&t<B0)hi=Math.floor((t-P0)/.5)%4;
  OPTS.forEach((o,i)=>{const c=q('.c'+i),on=act===i,k=on?outBack(seg(l,0,.3)):0;
    c.style.transform=`scale(${1+.07*k+(hi===i?.04:0)})`;c.style.opacity=pre||on?1:.32;c.style.zIndex=on?2:1;
    c.style.background=on?BLUE:'#fff';c.style.borderColor=on||hi===i?BLUE:'#fff';c.querySelector('.lb').style.color=on?'#fff':INK;const nb=c.querySelector('.nb');nb.style.background=on?'#fff':BLUE;nb.style.color=on?BLUE:'#fff'});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(400,'המפתח הרזרבי','#fff',100)}${hl(504,'אצל השכנים.','#fff',100)}${hl(608,'מה מחזירים?',BLUE,100)}${sceneHTML()}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'המפתח הרזרבי אצל השכנים. מה מחזירים?'};

bg(INK,0,E0);bg('#fff',E0,DUR);

/* ---------- the live scene ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML());
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
[0.5,1.65,2.8,3.95].forEach(x=>ev(x+.15,'swish',.28));[1.32,2.47,3.62,4.77].forEach(x=>ev(x,'pin',.25));
ev(BT[0]+.2,'whoosh',.35);ev(BT[0]+.65,'ding',.35);
ev(BT[1]+.3,'swish',.4);ev(BT[1]+.95,'thud',.4);
ev(BT[2]+.3,'pop',.4);ev(BT[2]+.5,'ding',.35);
ev(BT[3]+.25,'swish',.35);ev(BT[3]+.95,'swish',.35);ev(BT[3]+1.6,'pop2',.35);

/* ---------- hook ---------- */
caption(410,['הם שומרים','לכם.'],COVER_END,B0,{say:'שומרים לכם.',fs:118,cols:['#fff',BLUE],fo:.1,v:.5});

/* ---------- the prompt (by 3 s), stays to the brand ending ---------- */
const pr=$(`left:0;top:1358px;width:1080px;height:130px;z-index:9`,`<div style="position:absolute;left:60px;top:0;width:960px;height:130px;border-radius:65px;background:${BLUE};display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:22px;font:600 92px/1 F;color:#fff"><div>מה מחזירים?</div><div style="color:${PALE}">מספר.</div></div></div>`);
at(pr,P0,E0,{say:'ומה אתם מחזירים?',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.2)/.4)*Math.PI)*.05:0;if(l>.4)pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:2.35,text:'מה מחזירים? מספר.'};

/* ---------- one beat per answer ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(420,[o.l1],a+.05,b,{say:o.say,fs:118,c:'#fff',fo:.08,sfx:i?'pop2':'pop',v:.6});
  at($(`left:0;top:578px;width:1080px;text-align:center;font:500 62px/1.1 R;color:${PALE}`,`<div class="w">${o.sub}</div>`),a+.55,b,{dy:20,fo:.08})});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1109,sections:[[0,B0,'MIN',.14,0,1],[B0,BT[2],'DET',.15,1,0],[BT[2],DUR,'POP',.16,1,1]],ticks:[0.4,2.35]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
