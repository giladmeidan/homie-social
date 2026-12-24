// Reel H95 (1095) — Pick one · style C · voiced. C38: a roommate's partner wants a key. Do you give one?
// Slot "2026-12-24 20" (Thursday 20:00 → Pick one).
// Cover (black, white panel): "בני הזוג רוצים / מפתח. נותנים?" + the entrance wall: the front door, the intercom, a console with a key bowl,
//   three keys with white tags (א׳ / נ׳ / ד׳), a dashed blue slot for a fourth, and a blue hand holding an empty blue tag above it; four numbered chips.
// Hook "שלוש תגיות. / ויד רביעית.": the blue hand keeps reaching for the empty slot and pulling back while the keys jingle (the extra hand; new pattern)
// -> prompt pill "נותנים? מספר בתגובות." by 3 s, on screen to the brand ending -> one beat per answer on the same panel -> white ending.
const DUR=13.8;
const COVER_END=0.4,P0=2.4,B0=4.3,E0=13.0;
const BT=[B0,6.5,8.7,10.9,E0];
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;

/* ---------- small static wordmark, frame 0 until the brand ending (white copy over the black cover) ---------- */
const wm=$(`left:0;top:282px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(wm,0,E0,{anim:'none',fo:0});
const wmW=$(`left:0;top:282px;width:1080px;display:flex;justify-content:center;z-index:71`,WORDMARK);
wmW.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
wmW.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(wmW,0,COVER_END,{anim:'none',fo:0});

/* ---------- the entrance wall (900 x 396) ---------- */
const PX=90,PY=726,PW=900,PH=396,SH=262;
const key=(x,tag,c,tagFill,tagInk,dashed)=>`<g transform="translate(${x} 0)">
  <circle cx="0" cy="118" r="20" fill="none" stroke="${c}" stroke-width="9" ${dashed?'stroke-dasharray="10 8"':''}/>
  <path d="M0 138 V214 M0 186 H16 M0 202 H12" stroke="${c}" stroke-width="9" stroke-linecap="round" ${dashed?'stroke-dasharray="10 8"':''}/>
  <path d="M-14 104 L-40 70" stroke="${c}" stroke-width="4" ${dashed?'stroke-dasharray="6 6"':''}/>
  <rect x="-80" y="30" width="62" height="44" rx="10" fill="${tagFill}" stroke="${c}" stroke-width="4" ${dashed?'stroke-dasharray="8 6"':''}/>
  <text x="-49" y="62" text-anchor="middle" direction="rtl" font-family="R" font-weight="700" font-size="28" fill="${tagInk}">${tag}</text></g>`;
const KX=[430,520,610],SLOT=700;
const wallSVG=`
  <rect width="${PW}" height="${PH}" fill="#fff"/>
  <path d="M0 360 H${PW}" stroke="${INK}" stroke-width="5"/>
  <!-- the front door and the intercom -->
  <g class="door"><rect x="48" y="40" width="190" height="320" rx="6" fill="#fff" stroke="${INK}" stroke-width="6"/>
    <rect x="76" y="70" width="134" height="110" rx="8" fill="none" stroke="${INK}" stroke-width="4"/><rect x="76" y="206" width="134" height="120" rx="8" fill="none" stroke="${INK}" stroke-width="4"/>
    <circle cx="214" cy="200" r="10" fill="${INK}"/></g>
  <g class="knock" opacity="0"><path d="M252 120 Q272 150 252 180 M272 104 Q302 150 272 196" stroke="${BLUE}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <text x="430" y="104" direction="rtl" font-family="R" font-weight="700" font-size="34" fill="${BLUE}" text-anchor="start">טוק טוק</text></g>
  <g class="icom"><rect x="268" y="196" width="56" height="88" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/>
    ${[218,232,246].map(y=>`<path d="M282 ${y} H310" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`).join('')}<circle cx="296" cy="266" r="8" fill="${BLUE}"/></g>
  <g class="ring" opacity="0"><path d="M336 214 Q352 240 336 266 M352 200 Q376 240 352 280" stroke="${BLUE}" stroke-width="6" fill="none" stroke-linecap="round"/></g>
  <!-- console, bowl, keys -->
  <rect x="372" y="${SH}" width="480" height="18" rx="6" fill="${INK}"/><path d="M396 ${SH+18} V360 M828 ${SH+18} V360" stroke="${INK}" stroke-width="8"/>
  <g class="keys">${KX.map((x,i)=>`<g class="k${i}">${key(x,['א׳','נ׳','ד׳'][i],INK,'#fff',INK)}</g>`).join('')}</g>
  <g class="slot">${key(SLOT,'?',BLUE,'#fff',BLUE,true)}</g>
  <g class="kb" opacity="0">${key(SLOT,'',BLUE,BLUE,'#fff')}</g>
  <path d="M380 214 Q384 ${SH} 412 ${SH} H762 Q790 ${SH} 794 214Z" fill="${PALE}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <!-- votes over the tags -->
  ${KX.map((x,i)=>`<g class="v${i}" opacity="0" transform="translate(${x-49} 52)"><circle r="26" fill="${i<2?BLUE:'#fff'}" stroke="${i<2?BLUE:MUTED}" stroke-width="4"/>
    ${i<2?`<path d="M-10 0 L-3 8 L11 -8" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:`<circle cx="-8" r="3.5" fill="${MUTED}"/><circle r="3.5" fill="${MUTED}"/><circle cx="8" r="3.5" fill="${MUTED}"/>`}</g>`).join('')}
  <!-- the blue hand with the empty tag -->
  <g class="hand"><rect x="0" y="-26" width="190" height="52" rx="14" fill="${BLUE}"/>
    <path d="M0 -24 Q-30 -26 -44 -10 Q-52 0 -44 10 Q-30 26 0 24Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M-36 -14 L-62 -6" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <rect x="-108" y="-2" width="58" height="42" rx="10" fill="${BLUE}" stroke="${INK}" stroke-width="4"/></g>`;

/* ---------- four numbered chips, RTL ---------- */
const CW=436,CHH=94,COLX=[554,90],ROWY=[1142,1246];
const OPTS=[
  {n:'1',label:'כן, משלהם',     l1:'כן. משלהם.',     sub:'גם כשאתם בעבודה.',     say:'כן, משלהם.'},
  {n:'2',label:'כשמישהו בבית',  l1:'כשמישהו בבית.',  sub:'ובשאר הזמן? מצלצלים.', say:'כשמישהו בבית.'},
  {n:'3',label:'הצבעה בקבוצה',  l1:'הצבעה בקבוצה.',  sub:'שניים בעד. אחד ״נקרא״.',say:'הצבעה בקבוצה.'},
  {n:'4',label:'לא, דופקים',    l1:'לא. דופקים.',    sub:'כל ערב. באותה שעה.',   say:'לא. דופקים.'}];
const chipHTML=(o,i)=>`<div class="c${i}" style="position:absolute;left:${COLX[i%2]}px;top:${ROWY[i>>1]}px;width:${CW}px;height:${CHH}px;border-radius:47px;background:#fff;border:5px solid ${INK};display:flex;align-items:center;gap:18px;padding:0 15px;direction:rtl">
   <div class="nb" style="width:62px;height:62px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 42px/62px R;flex:none">${o.n}</div><div class="lb w" style="font:700 46px/1 R;color:${INK}">${o.label}</div></div>`;
const sceneHTML=(frame)=>`<div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:32px;overflow:hidden;box-shadow:0 0 0 6px ${frame}">
   <svg style="position:absolute;left:0;top:0" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}">${wallSVG}</svg></div>`+OPTS.map(chipHTML).join('');

const ease=x=>1-Math.pow(1-clamp(x),3);
const REACH=[.5,1.45,2.4,3.35];   // the hand reaches in, hovers, pulls back, again
function handX(t,cover){if(cover)return SLOT+175;let x=PW+120;
  REACH.forEach(a=>{const l=t-a;if(l>=0&&l<.95){const k=l<.35?ease(l/.35):l<.6?1:1-ease((l-.6)/.35);x=PW+120-(PW+120-(SLOT+175))*k}});return x}

function animate(root,t,act,cover){
  const q=s=>root.querySelector(s),op=(s,v)=>q(s).setAttribute('opacity',v);const l=act>=0?t-BT[act]:0;const pre=act<0;
  /* hand */
  let hx=handX(t,cover),hy=86;
  if(act===0)hx=l<.35?SLOT+175-0*l:PW+120-(PW+120-(SLOT+175))*(1-ease((l-.35)/.4));
  if(act>0)hx=PW+200;
  q('.hand').setAttribute('transform',`translate(${hx.toFixed(1)} ${hy}) scale(1.45)`);
  /* keys jingle while the hand is near */
  const near=!cover&&pre&&hx<PW;KX.forEach((x,i)=>{const r=near?Math.sin(t*22+i*1.7)*5:0;q('.k'+i).setAttribute('transform',`rotate(${r.toFixed(2)} ${x} 118)`)});
  /* 1 · the blue key drops into the slot */
  if(act===0&&l>.3){const k=clamp((l-.3)/.3);op('.kb',1);op('.slot',0);q('.kb').setAttribute('transform',`translate(0 ${(-(1-outBack(k))*120).toFixed(1)})`)}
  else{op('.kb',0);op('.slot',1);q('.kb').setAttribute('transform','')}
  /* 2 · the intercom rings */
  op('.ring',act===1&&l>.5&&((l*5)%2)<1.3?1:0);
  /* 3 · votes over the tags */
  KX.forEach((x,i)=>{const a=.5+i*.3,k=act===2?outBack(seg(l,a,.25)):0;op('.v'+i,act===2&&l>=a?1:0);q('.v'+i).setAttribute('transform',`translate(${x-49} 52) scale(${Math.max(k,.001).toFixed(3)})`)});
  /* 4 · knocking */
  const kn=act===3&&l>.45&&((l*3.2)%2)<1.2;op('.knock',kn?1:0);
  q('.door').setAttribute('transform',kn?`translate(${(Math.sin(l*60)*3).toFixed(1)} 0)`:'');
  /* chips */
  let hi=-1;if(!cover&&pre&&t>=P0&&t<B0)hi=Math.floor((t-P0)/.38)%4;
  OPTS.forEach((o,i)=>{const c=q('.c'+i),on=act===i,k=on?outBack(seg(l,0,.3)):0;
    c.style.transform=`scale(${1+.07*k+(hi===i?.04:0)})`;c.style.opacity=pre||on?1:.32;c.style.zIndex=on?2:1;
    c.style.background=on?BLUE:'#fff';c.style.borderColor=on||hi===i?BLUE:INK;c.querySelector('.lb').style.color=on?'#fff':INK;const nb=c.querySelector('.nb');nb.style.background=on?'#fff':BLUE;nb.style.color=on?BLUE:'#fff'});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (black page, white panel): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(400,'בני הזוג רוצים',"#fff",114)}${hl(524,'מפתח. נותנים?',BLUE,114)}${sub(652,'בדירת השותפים.','#C9D9FA')}${sceneHTML('#fff')}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'בני הזוג רוצים מפתח. נותנים?'};

bg('#fff',0,E0);

/* ---------- the live scene ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML(INK));
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
REACH.forEach(x=>{ev(x+.3,'pin',.45);ev(x+.36,'pin',.3)});
ev(BT[0]+.55,'thud',.55);ev(BT[1]+.55,'ding',.45);ev(BT[1]+.95,'ding',.35);
[0,1,2].forEach(i=>ev(BT[2]+.5+i*.3,'pop',.45));ev(BT[3]+.5,'thud',.5);ev(BT[3]+.7,'thud',.45);ev(BT[3]+1.15,'thud',.5);ev(BT[3]+1.35,'thud',.45);

/* ---------- hook ---------- */
caption(408,['שלוש תגיות.','ויד רביעית.'],COVER_END,B0,{say:'ויד רביעית.',fs:118,cols:[INK,BLUE],fo:.1,v:.5});

/* ---------- the prompt (by 3 s), stays to the brand ending ---------- */
const pr=$(`left:0;top:1358px;width:1080px;height:130px;z-index:9`,`<div style="position:absolute;left:60px;top:0;width:960px;height:130px;border-radius:65px;background:${BLUE};display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:22px;font:600 90px/1 F;color:#fff"><div>נותנים?</div><div style="color:${PALE}">מספר בתגובות.</div></div></div>`);
at(pr,P0,E0,{say:'אז נותנים?',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.3)/.4)*Math.PI)*.05:0;if(l>.4)pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:2.4,text:'נותנים? מספר בתגובות.'};

/* ---------- one beat per answer ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(420,[o.l1],a+.05,b,{say:o.say,fs:120,c:INK,fo:.08,sfx:i?'pop2':'pop',v:.6});
  at($(`left:0;top:572px;width:1080px;text-align:center;font:500 62px/1.1 R;color:${INK}`,`<div class="w">${o.sub}</div>`),a+.65,b,{dy:20,fo:.08})});

/* ---------- footnote ---------- */
at($(`left:0;top:1504px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${MUTED}">הדמויות והמצבים בדיוניים</div>`),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
bg('#fff',E0,DUR);
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1095,sections:[[0,B0,'DET',.14,0,1],[B0,BT[2],'FC',.15,1,0],[BT[2],DUR,'MIN',.15,1,1]],ticks:[0.4,2.4]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
