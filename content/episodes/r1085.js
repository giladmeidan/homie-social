// Reel H85 (1085) — Pick one · style B · voiced. C35: the living room became a bedroom. Do you move in?
// Slot "2026-12-19 20" (Saturday 20:00 → Pick one).
// Cover (black): "הסלון הפך לחדר. / נכנסים?" + a top-down line-drawn floor plan of a shared flat: the old living room is now
//   "חדר 3" (blue tint, a new blue partition wall with a door, a bed, the sofa only as a dashed ghost), and four numbered chips
//   (1 כן, נכנסים / 2 אם המטבח גדול / 3 רק לשנה / 4 בלי סלון? לא).
// Hook "קיר אחד. / עוד חדר.": the conversion plays live on the plan (the sofa slides out, a wall draws itself, a bed slides in;
//   one wall turns a shared room into a rented one; new pattern) -> prompt pill "נכנסים? כתבו מספר." at 3.0 s, on screen to the
//   brand ending -> one beat per answer on the same plan -> white ending.
const DUR=13.6;
const COVER_END=0.3,P0=3.0,B0=4.8,E0=12.8;
const BT=[B0,6.7,9.05,10.85,E0];
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;

/* ---------- small static wordmark (white on black), frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:282px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';wm.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- the floor plan, seen from above (900 x 416) ---------- */
const PX=90,PY=668,PW=900,PH=416,KX=290,RX=600;
const T=(x,y,s,txt,c=INK,cls='')=>`<text class="${cls}" x="${x}" y="${y}" text-anchor="middle" direction="rtl" font-family="R" font-weight="700" font-size="${s}" fill="${c}">${txt}</text>`;
const sofaG=(stroke,fill,dash)=>`<rect x="322" y="276" width="246" height="92" rx="20" fill="${fill}" stroke="${stroke}" stroke-width="6" ${dash}/>
  <rect x="322" y="338" width="246" height="30" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="6" ${dash}/>
  <path d="M445 280 V338" stroke="${stroke}" stroke-width="5" ${dash}/>`;
const chair=(x,y,r)=>`<rect x="${x-20}" y="${y-16}" width="40" height="32" rx="9" fill="#fff" stroke="${INK}" stroke-width="5" transform="rotate(${r} ${x} ${y})"/>`;
const planSVG=()=>`
  <rect x="0" y="0" width="${PW}" height="${PH}" fill="#fff"/>
  <!-- tints -->
  <rect class="tk" x="0" y="0" width="${KX}" height="${PH}" fill="${SOFT}" opacity="0"/>
  <rect class="t3" x="${KX}" y="0" width="${RX-KX}" height="${PH}" fill="${SOFT}" opacity="0"/>
  <rect class="t1" x="${RX}" y="0" width="${PW-RX}" height="208" fill="${SOFT}" opacity="0"/>
  <rect class="t2" x="${RX}" y="208" width="${PW-RX}" height="208" fill="${SOFT}" opacity="0"/>
  <!-- kitchen -->
  <rect x="14" y="14" width="262" height="72" rx="8" fill="${PALE}" stroke="${INK}" stroke-width="5"/>
  <rect x="34" y="26" width="86" height="48" rx="12" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="77" cy="50" r="7" fill="${INK}"/>
  ${[[172,36],[226,36],[172,64],[226,64]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="${INK}" stroke-width="4"/>`).join('')}
  <g class="tbl" opacity="0">${chair(145,168,0)}${chair(145,332,0)}${chair(62,250,90)}${chair(228,250,90)}
    <circle cx="145" cy="250" r="56" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="145" cy="250" r="12" fill="${BLUE}"/></g>
  ${T(145,396,34,'מטבח')}
  <!-- the living room -->
  <rect class="tv" x="360" y="16" width="170" height="14" rx="5" fill="${INK}"/>
  <g class="ghost" opacity="0">${sofaG(NAMEC,'none','stroke-dasharray="14 10"')}</g>
  <g class="sofa"><rect x="384" y="168" width="122" height="62" rx="12" fill="#fff" stroke="${INK}" stroke-width="5"/>${sofaG(INK,PALE,'')}</g>
  <g class="bed"><rect x="438" y="26" width="140" height="226" rx="14" fill="#fff" stroke="${INK}" stroke-width="6"/>
    <rect x="456" y="40" width="104" height="46" rx="12" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <rect class="bb" x="438" y="104" width="140" height="148" rx="12" fill="${BLUE}" stroke="${INK}" stroke-width="6"/>
    <path d="M438 128 H578" stroke="#fff" stroke-width="5"/></g>
  <g class="cal" opacity="0"><rect x="-96" y="-84" width="192" height="168" rx="16" fill="#fff" stroke="${INK}" stroke-width="6"/>
    <path d="M-96 -40 V-68 Q-96 -84 -80 -84 H80 Q96 -84 96 -68 V-40Z" fill="${BLUE}" stroke="${INK}" stroke-width="6"/>
    <path d="M-50 -96 V-72 M50 -96 V-72" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
    ${T(0,-50,30,'חוזה','#fff')}<text class="mo" x="0" y="44" text-anchor="middle" direction="rtl" font-family="R" font-weight="700" font-size="44" fill="${INK}">חודש 1</text></g>
  <!-- the old opening and the new partition wall -->
  <path class="open" d="M${KX} 0 V${PH}" stroke="#B8B8B8" stroke-width="4" stroke-dasharray="12 10"/>
  <rect class="w1" x="${KX-7}" y="0" width="14" height="0" fill="${BLUE}"/>
  <rect class="w2" x="${KX-7}" y="392" width="14" height="0" fill="${BLUE}"/>
  <path class="door" d="M${KX} 392 H${KX+90} A90 90 0 0 0 ${KX} 302" fill="none" stroke="${BLUE}" stroke-width="5" opacity="0"/>
  <g class="tag"><rect class="tgr" x="296" y="46" width="128" height="50" rx="25" fill="none"/><text class="tgt" x="360" y="84" text-anchor="middle" direction="rtl" font-family="R" font-weight="700" font-size="38" fill="${INK}">סלון</text></g>
  <!-- the two bedrooms -->
  <rect x="${RX+150}" y="22" width="126" height="160" rx="12" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="${RX+166}" y="34" width="94" height="36" rx="10" fill="#fff" stroke="${INK}" stroke-width="4"/>
  <rect class="b1" x="${RX+150}" y="86" width="126" height="96" rx="10" fill="${PALE}" stroke="${INK}" stroke-width="5"/>
  <rect x="${RX+150}" y="234" width="126" height="160" rx="12" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="${RX+166}" y="246" width="94" height="36" rx="10" fill="#fff" stroke="${INK}" stroke-width="4"/>
  <rect class="b2" x="${RX+150}" y="298" width="126" height="96" rx="10" fill="${PALE}" stroke="${INK}" stroke-width="5"/>
  ${T(RX+70,112,34,'חדר 1')}${T(RX+70,324,34,'חדר 2')}
  <!-- walls -->
  <path d="M${RX} 0 V120 M${RX} 196 V330 M${RX} 404 V${PH} M${RX} 208 H${PW}" stroke="${INK}" stroke-width="12"/>
  <rect x="0" y="0" width="${PW}" height="${PH}" fill="none" stroke="${INK}" stroke-width="16"/>`;

/* ---------- four numbered chips, RTL ---------- */
const CW=436,CHH=94,COLX=[554,90],ROWY=[1102,1208];
const OPTS=[
  {n:'1',label:'כן, נכנסים',    l1:'כן, נכנסים.',     sub:'גם ככה כולם בחדרים.',  say:'כן, נִכְנָסִים.'},
  {n:'2',label:'אם המטבח גדול', l1:'אם המטבח גדול.',  sub:'השולחן עובר למטבח.',   say:'אם המטבח גדול.'},
  {n:'3',label:'רק לשנה',       l1:'רק לשנה.',        sub:'ואז מחפשים סלון.',     say:'רק לשנה.'},
  {n:'4',label:'בלי סלון? לא',  l1:'בלי סלון? לא.',   sub:'צריך איפה לשבת ביחד.', say:'בלי סלון? לא.'}];
const chipHTML=(o,i)=>`<div class="cd c${i}" style="position:absolute;left:${COLX[i%2]}px;top:${ROWY[i>>1]}px;width:${CW}px;height:${CHH}px;border-radius:47px;background:#fff;display:flex;align-items:center;gap:16px;padding:0 20px;box-sizing:border-box;direction:rtl">
   <div class="nb" style="width:62px;height:62px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 42px/62px R;flex:none">${o.n}</div><div class="lb w" style="font:700 42px/1 R;color:${INK};white-space:nowrap">${o.label}</div></div>`;
const sceneHTML=()=>`<div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:30px;overflow:hidden;box-shadow:0 0 0 5px #fff">
   <svg style="position:absolute;left:0;top:0" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}">${planSVG()}</svg></div>`+OPTS.map(chipHTML).join('');

const ease=x=>1-Math.pow(1-clamp(x),3);
// conv: 0 = living room, 1 = bedroom; parts staggered for the live conversion
function plan(root,s){
  const q=c=>root.querySelector(c);
  q('.sofa').setAttribute('transform',`translate(0 ${(ease(s.sofa)*150).toFixed(1)})`);
  q('.ghost').setAttribute('opacity',(s.ghost*.9).toFixed(2));
  q('.tv').setAttribute('opacity',(1-s.sofa).toFixed(2));
  q('.open').setAttribute('opacity',(1-s.wall).toFixed(2));
  q('.w1').setAttribute('height',(302*clamp(s.wall/.8)).toFixed(1));
  q('.w2').setAttribute('height',(24*clamp((s.wall-.8)/.2)).toFixed(1));
  q('.door').setAttribute('opacity',s.door.toFixed(2));
  q('.bed').setAttribute('transform',`translate(0 ${(-(1-outBack(clamp(s.bed)))*300).toFixed(1)})`);
  q('.bed').setAttribute('opacity',s.bed>0?1:0);
  const r3=s.tag>=.5;q('.tgt').textContent=r3?'חדר 3':'סלון';q('.tgt').setAttribute('fill',r3?'#fff':INK);q('.tgr').setAttribute('fill',r3?BLUE:'none');
  const tk=r3?1+.18*Math.sin(clamp((s.tag-.5)*2)*Math.PI):1;q('.tag').setAttribute('transform',`translate(360 71) scale(${tk.toFixed(3)}) translate(-360 -71)`);
  q('.t3').setAttribute('opacity',(s.t3).toFixed(2));q('.t1').setAttribute('opacity',(s.t1||0).toFixed(2));q('.t2').setAttribute('opacity',(s.t2||0).toFixed(2));q('.tk').setAttribute('opacity',(s.tk||0).toFixed(2));
  q('.b1').setAttribute('fill',(s.t1||0)>.5?BLUE:PALE);q('.b2').setAttribute('fill',(s.t2||0)>.5?BLUE:PALE);
  const tb=s.table||0;q('.tbl').setAttribute('opacity',tb>0?1:0);q('.tbl').setAttribute('transform',`translate(145 250) scale(${outBack(clamp(tb)).toFixed(3)}) translate(-145 -250)`);
  const c=s.cal||0;q('.cal').setAttribute('opacity',c>0?1:0);q('.cal').setAttribute('transform',`translate(445 196) scale(${(.5+.5*outBack(clamp(c))).toFixed(3)}) rotate(${(-6+6*clamp(c)).toFixed(1)})`);
  q('.mo').textContent='חודש '+(s.month||1);
}
const DONE={sofa:1,ghost:1,wall:1,door:1,bed:1,tag:1,t3:1};
function stateAt(t,act){
  if(act<0){ // hook: the conversion plays live
    const s={sofa:seg(t,.5,1.2),wall:seg(t,1.15,.8),door:seg(t,1.95,.2),bed:seg(t,2.0,.45),tag:seg(t,2.4,.35),t3:seg(t,2.4,.3)*.9};
    s.ghost=seg(t,1.2,.3);return s}
  const l=t-BT[act];const s=Object.assign({},DONE,{t3:.9});
  if(act===0){s.t1=seg(l,.2,.3);s.t2=seg(l,.45,.3);s.t3=.9}
  if(act===1){s.tk=seg(l,.1,.3);s.table=seg(l,.25,.4);s.t3=.35}
  if(act===2){s.cal=seg(l,.1,.3);s.month=1+Math.min(11,Math.floor(clamp((l-.35)/1.0)*12))}
  if(act===3){const k=seg(l,.15,.9);s.bed=1-seg(l,.15,.35);s.wall=1-k;s.door=1-seg(l,.15,.2);s.sofa=1-seg(l,.55,.5);s.ghost=1-seg(l,.55,.4);s.tag=s.wall>.5?1:0;s.t3=.9*(1-k)}
  return s}
function animate(root,t,act,cover){
  plan(root,cover?Object.assign({},DONE,{t3:.9}):stateAt(t,act));
  const l=act>=0?t-BT[act]:0;
  let hi=-1;if(!cover&&act<0&&t>=P0&&t<B0)hi=Math.floor((t-P0)/.38)%4;
  OPTS.forEach((o,i)=>{const c=root.querySelector('.c'+i),on=act===i,k=on?outBack(seg(l,0,.3)):0;
    c.style.transform=`scale(${1+.07*k+(hi===i?.04:0)})`;c.style.opacity=act<0||on?1:.32;c.style.zIndex=on?2:1;
    c.style.background=on?BLUE:'#fff';c.querySelector('.lb').style.color=on?'#fff':INK;const nb=c.querySelector('.nb');nb.style.background=on?'#fff':BLUE;nb.style.color=on?BLUE:'#fff';
    c.style.boxShadow=hi===i?`0 0 0 9px ${BLUE}`:'none'});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(384,'הסלון הפך לחדר.','#fff',112)}${hl(510,'נכנסים?',BLUE,122)}${sceneHTML()}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.15,title:'הסלון הפך לחדר. נכנסים?'};

bg(INK,0,E0);

/* ---------- the live scene ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML());
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
ev(.5,'swish',.5);ev(1.97,'thud',.5);ev(2.3,'pop',.5);ev(2.55,'pin',.4);
ev(BT[1]+.3,'pop2',.45);
for(let j=0;j<12;j+=2)ev(BT[2]+.4+j/12,'pin',.25);
ev(BT[3]+.2,'whoosh2',.55);ev(BT[3]+.7,'thud',.4);

/* ---------- hook: one wall, one more room ---------- */
caption(380,['קיר אחד.','עוד חדר.'],COVER_END,B0,{say:'קיר אחד, עוד חדר',fs:122,cols:['#fff',BLUE],fo:.1,v:.5});

/* ---------- the prompt (by 3 s), stays to the brand ending ---------- */
const pr=$(`left:0;top:1322px;width:1080px;height:134px;z-index:9`,`<div style="position:absolute;left:60px;top:0;width:960px;height:134px;border-radius:67px;background:${BLUE};display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:22px;font:600 92px/1 F;color:#fff"><div>נכנסים?</div><div style="color:${PALE}">כתבו מספר.</div></div></div>`);
at(pr,P0,E0,{say:'אז נִכְנָסִים?',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.0)/.4)*Math.PI)*.05:0;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:3.0,text:'נכנסים? כתבו מספר.'};

/* ---------- one beat per answer ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(398,[o.l1],a+.05,b,{say:o.say,fs:i===1?112:124,c:'#fff',fo:.08,sfx:i?'pop2':'pop',v:.6});
  at($(`left:0;top:548px;width:1080px;text-align:center;font:500 62px/1.1 R;color:${PALE}`,`<div class="w">${o.sub}</div>`),a+.45,b,{dy:20,fo:.08})});

/* ---------- footnote ---------- */
at($(`left:0;top:1484px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:#9A9A9A">הדירה לדוגמה</div>`),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
bg('#fff',E0,DUR);
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1085,sections:[[0,B0,'CG',.12,1,0],[B0,BT[2],'FC',.15,0,1],[BT[2],DUR,'DET',.15,1,1]],ticks:[0.3,3.0]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
