// Reel H106 (1106) — Pick one · style C (clean editorial: a line-drawn laundry corner on white, thin lines, lots of space) · voiced. C40: one machine, how does a shared flat do the laundry?
// Slot "2026-12-30 13" (Wednesday 13:00 → Pick one).
// Cover (white): "מכונה אחת. / איך מכבסים?" + the laundry corner drawn in line: a small board on the wall, two sorted piles on the floor,
//   the washing machine with a mixed load in the drum (someone else's blue sock in the window), three baskets in a row;
//   four blue numbered circles already on the spots and four numbered chips (1 כל אחד לבד / 2 תור על הלוח / 3 מי שמפעיל מצרף / 4 ביחד, ממיינים אחר כך).
// Hook "תוף אחד. / שלושה סלים.": the drum spins and the same blue sock keeps coming back to the window, the baskets wait in line (new pattern: peekaboo in the drum)
//   -> prompt pill "ואתם? בחרו מספר." at 2.85 s, on screen to the brand ending -> one dry beat per answer -> wordmark ending.
// No characters, no real numbers, no underwear or gross jokes.
const DUR=13.95;
const COVER_END=0.4,P0=2.85,B0=4.95,E0=13.2;
const BT=[B0,6.95,8.95,11.05,E0];
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;

/* ---------- small static wordmark, frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:282px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- the laundry corner (900 x 396) ---------- */
const PX=90,PY=726,PW=900,PH=396,FL=330;
const DC=[450,212],DR=64;                  // drum centre and inner radius
const SPOT=[[738,200],[112,40],[548,96],[256,206]];   // number circles (panel coords): baskets, board, machine, piles
const shirt=(c,f)=>`<path d="M-26 -22 L-10 -30 Q0 -22 10 -30 L26 -22 L34 -6 L22 0 L20 30 H-20 L-22 0 L-34 -6Z" fill="${f}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>`;
const sock=(f)=>`<path d="M-8 -34 H12 V8 Q12 30 -10 30 H-28 Q-38 30 -38 20 Q-38 10 -26 10 H-8Z" fill="${f}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-8 -22 H12" stroke="#fff" stroke-width="4"/>`;
const towel=`<rect x="-30" y="-18" width="60" height="36" rx="6" fill="${SOFT}" stroke="${INK}" stroke-width="5"/><path d="M-30 8 H30" stroke="${INK}" stroke-width="3"/>`;
const basket=(x,cls)=>`<g class="${cls}"><path d="M${x-40} 262 H${x+40} L${x+32} ${FL} H${x-32}Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M${x-30} 282 H${x+30} M${x-28} 304 H${x+28}" stroke="${INK}" stroke-width="3" opacity=".45"/>
    <path d="M${x-26} 262 Q${x-14} 240 ${x} 248 Q${x+14} 236 ${x+28} 262" fill="${SOFT}" stroke="${INK}" stroke-width="5"/></g>`;
const cornerSVG=`
  <defs><clipPath id="drumclip"><circle cx="${DC[0]}" cy="${DC[1]}" r="${DR}"/></clipPath></defs>
  <rect width="${PW}" height="${PH}" fill="#fff"/>
  <rect y="${FL}" width="${PW}" height="${PH-FL}" fill="${SOFT}"/><path d="M0 ${FL} H${PW}" stroke="${INK}" stroke-width="6"/>
  <!-- the board on the wall (option 2) -->
  <g class="board"><rect x="30" y="74" width="164" height="150" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/>
    <path d="M52 112 H120 M52 148 H130 M52 184 H112" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <path d="M146 104 L156 116 L174 96" stroke="${BLUE}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="tick2" d="M146 140 L156 152 L174 132" stroke="${BLUE}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
    <path class="skip" d="M46 184 H124" stroke="${BLUE}" stroke-width="6" stroke-linecap="round" opacity="0"/></g>
  <!-- two sorted piles on the floor (option 4) -->
  <g class="piles"><g transform="translate(232 306)"><rect x="-34" y="-12" width="68" height="24" rx="5" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="-30" y="-34" width="60" height="22" rx="5" fill="#fff" stroke="${INK}" stroke-width="5"/>
      <rect class="tint" x="-26" y="-54" width="52" height="20" rx="5" fill="#fff" stroke="${INK}" stroke-width="5"/></g>
    <g transform="translate(232 0)"></g></g>
  <!-- the washing machine (option 3) -->
  <g class="mach"><rect x="338" y="56" width="224" height="${FL-56}" rx="14" fill="#fff" stroke="${INK}" stroke-width="7"/>
    <path d="M338 104 H562" stroke="${INK}" stroke-width="5"/>
    <circle cx="380" cy="80" r="12" fill="none" stroke="${INK}" stroke-width="5"/><rect x="452" y="72" width="54" height="16" rx="4" fill="${SOFT}" stroke="${INK}" stroke-width="3"/>
    <circle class="led" cx="532" cy="80" r="8" fill="${BLUE}"/>
    <circle cx="${DC[0]}" cy="${DC[1]}" r="${DR+18}" fill="#fff" stroke="${INK}" stroke-width="7"/>
    <circle cx="${DC[0]}" cy="${DC[1]}" r="${DR}" fill="${SOFT}"/>
    <g clip-path="url(#drumclip)"><g class="drum">
      <g class="it i0" transform="translate(${DC[0]-26} ${DC[1]+24}) rotate(-20)">${shirt(INK,'#fff')}</g>
      <g class="it i1" transform="translate(${DC[0]+28} ${DC[1]+30}) rotate(30)">${towel}</g>
      <g class="it i2" transform="translate(${DC[0]+6} ${DC[1]-30}) rotate(160)">${shirt(INK,SOFT)}</g>
      <g class="sk" transform="translate(${DC[0]+30} ${DC[1]-18}) rotate(-35) scale(.8)">${sock(BLUE)}</g></g></g>
    <path d="M${DC[0]-40} ${DC[1]-40} Q${DC[0]-50} ${DC[1]-10} ${DC[0]-40} ${DC[1]+10}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/></g>
  <g class="fly" opacity="0">${sock(BLUE)}</g>
  <!-- three baskets in a row (option 1) -->
  ${basket(640,'b0')}${basket(738,'b1')}${basket(836,'b2')}
  <!-- the number circles -->
  ${SPOT.map(([x,y],i)=>`<g class="sp s${i}" transform="translate(${x} ${y})"><circle r="29" fill="${BLUE}" stroke="#fff" stroke-width="5"/><text y="12" text-anchor="middle" font-family="R" font-weight="700" font-size="36" fill="#fff">${i+1}</text></g>`).join('')}`;

/* ---------- four numbered chips, RTL ---------- */
const CW=436,CHH=94,COLX=[554,90],ROWY=[1142,1246];
const OPTS=[
  {n:'1',label:'כל אחד לבד',      l1:'כל אחד לבד.',     fs:128,sub:'שלוש מכונות. חצי ריקות.', say:'כל אחד לבד.'},
  {n:'2',label:'תור על הלוח',     l1:'תור על הלוח.',    fs:128,sub:'עד שמישהו מדלג.',          say:'תור על הלוח.'},
  {n:'3',label:'מי שמפעיל מצרף',  l1:'מי שמפעיל, מצרף.', fs:112,sub:'ותמיד יש גרב זרה.',       say:'מי שמפעיל מצרף.'},
  {n:'4',label:'ביחד, ממיינים',   l1:'ביחד, וממיינים.', fs:112,sub:'החולצה הלבנה? תכלת.',      say:'ביחד, ממיינים.'}];
const chipHTML=(o,i)=>`<div class="c${i}" style="position:absolute;left:${COLX[i%2]}px;top:${ROWY[i>>1]}px;width:${CW}px;height:${CHH}px;border-radius:47px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;gap:16px;padding:0 15px;direction:rtl">
   <div class="nb" style="width:62px;height:62px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 42px/62px R;flex:none">${o.n}</div><div class="lb w" style="font:700 ${i===2?40:44}px/1 R;color:${INK};white-space:nowrap">${o.label}</div></div>`;
const sceneHTML=()=>`<div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:32px;overflow:hidden;background:#fff;box-shadow:0 0 0 6px ${INK}">
   <svg style="position:absolute;left:0;top:0" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}">${cornerSVG}</svg></div>`+OPTS.map(chipHTML).join('');

const ease=x=>1-Math.pow(1-clamp(x),3);
function animate(root,t,act,cover){
  const q=s=>root.querySelector(s);const l=act>=0?t-BT[act]:0;const pre=act<0;
  /* the drum: spins from the first frame after the cover; the blue sock keeps coming back to the window */
  let ang=0;
  if(!cover){const sp=pre?260:(act===2?200:90);ang=(t-COVER_END)*sp}
  q('.drum').setAttribute('transform',`rotate(${ang.toFixed(1)} ${DC[0]} ${DC[1]})`);
  const shake=!cover&&(pre||act===2)?Math.sin(t*60)*2.2:0;
  q('.mach').setAttribute('transform',`translate(${shake.toFixed(2)} 0)`);
  /* beat 0: each alone, a half-empty drum; the three baskets hop one after another */
  ['.i1','.i2'].forEach(s=>q(s).setAttribute('opacity',act===0?1-ease(seg(l,.1,.3)):1));
  q('.sk').setAttribute('opacity',act===0?1-ease(seg(l,.1,.3)):1);
  for(let i=0;i<3;i++){let y=0;
    if(pre&&!cover){y=-Math.max(0,Math.sin((t-COVER_END)*4-i*1.1))*10}
    if(act===0){y=-Math.sin(Math.PI*seg(l,.3+i*.45,.4))*34}
    q('.b'+i).setAttribute('transform',`translate(0 ${y.toFixed(1)})`)}
  /* beat 1: a second tick on the board, then the last name is skipped */
  q('.tick2').setAttribute('opacity',act===1?seg(l,.3,.15):0);
  q('.skip').setAttribute('opacity',act===1?seg(l,1.0,.2):0);
  /* beat 2: someone else's sock flies into the drum */
  const fl=q('.fly');
  if(act===2&&l>.2&&l<1.1){const k=ease(seg(l,.2,.8));const x=740+(DC[0]-740)*k,y=230-Math.sin(Math.PI*k)*150+(DC[1]-230)*k;
    fl.setAttribute('opacity',1);fl.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(k*300).toFixed(0)}) scale(.8)`)}
  else fl.setAttribute('opacity',0);
  /* beat 3: everything together, the white shirt on the pile comes out light blue */
  q('.tint').setAttribute('fill',act===3&&l>.7?PALE:'#fff');
  q('.piles').setAttribute('transform',`translate(0 ${(-10*Math.sin(Math.PI*seg(l,.6,.4))*(act===3?1:0)).toFixed(1)})`);
  /* number circles */
  SPOT.forEach((s,i)=>{const g=q('.s'+i),on=act===i,k=on?outBack(seg(l,0,.3)):0;
    g.setAttribute('transform',`translate(${s[0]} ${s[1]}) scale(${1+.25*k})`);g.setAttribute('opacity',pre||on?1:.25)});
  /* chips */
  let hi=-1;if(!cover&&pre&&t>=P0&&t<B0)hi=Math.floor((t-P0)/.45)%4;
  OPTS.forEach((o,i)=>{const c=q('.c'+i),on=act===i,k=on?outBack(seg(l,0,.3)):0;
    c.style.transform=`scale(${1+.07*k+(hi===i?.04:0)})`;c.style.opacity=pre||on?1:.32;c.style.zIndex=on?2:1;
    c.style.background=on?BLUE:'#fff';c.style.borderColor=on||hi===i?BLUE:INK;c.querySelector('.lb').style.color=on?'#fff':INK;const nb=c.querySelector('.nb');nb.style.background=on?'#fff':BLUE;nb.style.color=on?BLUE:'#fff'});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(392,'מכונה אחת.',INK,118)}${hl(518,'איך מכבסים?',BLUE,118)}${sceneHTML()}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'מכונה אחת. איך מכבסים?'};

bg('#fff',0,DUR);

/* ---------- the live scene ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML());
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
[0.75,1.45,2.15,2.85,3.55,4.25,4.9].forEach(x=>ev(x,'swish',.22));
[0,1,2].forEach(j=>ev(BT[0]+.45+j*.45,'pin',.35));
ev(BT[1]+.35,'pop',.35);ev(BT[1]+1.05,'swish',.4);
ev(BT[2]+.2,'whoosh2',.4);ev(BT[2]+1.0,'thud',.4);
ev(BT[3]+.6,'whoosh',.35);ev(BT[3]+.9,'ding',.4);

/* ---------- hook ---------- */
caption(408,['תוף אחד.','שלושה סלים.'],COVER_END,B0,{say:'תוף אחד, לשלושה.',fs:118,cols:[INK,BLUE],fo:.1,v:.5});

/* ---------- the prompt (by 3 s), stays to the brand ending ---------- */
const pr=$(`left:0;top:1358px;width:1080px;height:130px;z-index:9`,`<div style="position:absolute;left:60px;top:0;width:960px;height:130px;border-radius:65px;background:${BLUE};display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:22px;font:600 92px/1 F;color:#fff"><div>ואתם?</div><div style="color:${PALE}">בחרו מספר.</div></div></div>`);
at(pr,P0,E0,{say:'ואתם? מספר.',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.3)/.4)*Math.PI)*.05:0;if(l>.4)pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:2.85,text:'ואתם? בחרו מספר.'};

/* ---------- one beat per answer ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(420,[o.l1],a+.05,b,{say:o.say,fs:o.fs,c:INK,fo:.08,sfx:i?'pop2':'pop',v:.6});
  at($(`left:0;top:578px;width:1080px;text-align:center;font:500 62px/1.1 R;color:${INK}`,`<div class="w">${o.sub}</div>`),a+.6,b,{dy:20,fo:.08})});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1106,sections:[[0,B0,'MIN',.14,1,0],[B0,BT[2],'POP',.15,0,1],[BT[2],DUR,'CG',.15,1,1]],ticks:[0.4,2.85]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
