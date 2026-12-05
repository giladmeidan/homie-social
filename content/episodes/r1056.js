// Reel H56 (1056) — Feature / promo (promo) · style C · voiced. P6: "בלי מתווכים. רק אנשים פרטיים." Slot 2026-12-05 13.
// Cover (white): "חוזה אחד. / שלושה כיסאות?" + a signing table seen from above: the lease, a pen and a key on it,
//   your chair (blue, "אתם") on the right, the renter-out's chair ("מי שמשכירים") on the left,
//   and a third chair squeezed in at the head of the table with a black tag "דמי תיווך".
// Hook: the third chair keeps squeezing in, the lease turns toward it ("ומי זה / באמצע?")
// -> prompt "שלחו למי / שחותמים החודש." at 3.0 s (stays to the end card)
// -> "בהומי, רק / אנשים פרטיים." the third chair slides off the frame, its tag drops, the lease straightens
// -> "רק אתם / ומי שמשכירים." two blue signatures draw on the lease, the key slides to your side -> endCard (1.4 s).
const DUR=13.8;
const COVER_END=0.4,P0=3.0,OUT=5.9,SIGN=9.4,E0=12.4;
const SCENES=[['a',0,OUT],['b',OUT,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';

/* ---------- small static wordmark (ink) ---------- */
const smallWM=()=>{const m=$(`left:0;top:282px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return m};

/* ---------- the signing table, seen from above (svg 900 x 560, placed at 90,700) ---------- */
const SX=90,SY=700;
// a chair from above: seat + backrest bar on the side away from the table. dir: 'r' (back on the right), 'l', 't' (back on top)
const chairSVG=(cls,x,y,dir,fill)=>{const w=dir==='t'?150:130,h=dir==='t'?130:150;
  const back=dir==='r'?`<rect x="${w-4}" y="-8" width="30" height="${h+16}" rx="12" fill="${INK}"/>`
    :dir==='l'?`<rect x="-26" y="-8" width="30" height="${h+16}" rx="12" fill="${INK}"/>`
    :`<rect x="-8" y="-26" width="${w+16}" height="30" rx="12" fill="${INK}"/>`;
  return `<g class="${cls}" transform="translate(${x} ${y})">${back}
    <rect x="0" y="0" width="${w}" height="${h}" rx="22" fill="${fill}" stroke="${INK}" stroke-width="7"/>
    <rect x="18" y="18" width="${w-36}" height="${h-36}" rx="14" fill="none" stroke="${fill===BLUE?'#fff':PALE}" stroke-width="4"/></g>`};
const sceneSVG=()=>`<svg viewBox="0 0 900 560" width="900" height="560" style="display:block;overflow:visible">
  <!-- the third chair (behind the table edge, at its head) + its tag -->
  <g class="third">${chairSVG('c3',375,40,'t','#fff')}
    <g class="tag"><path d="M520 70 L560 70" stroke="${INK}" stroke-width="4" stroke-dasharray="7 6"/>
      <rect x="560" y="38" width="220" height="68" rx="34" fill="${INK}"/>
      <text x="670" y="84" text-anchor="middle" font-family="R" font-weight="700" font-size="36" fill="#fff">דמי תיווך</text></g></g>
  <!-- the two real chairs -->
  ${chairSVG('c1',712,250,'r',BLUE)}
  ${chairSVG('c2',58,250,'l','#fff')}
  <!-- the table -->
  <rect x="220" y="170" width="460" height="330" rx="24" fill="#F4F4F4" stroke="${INK}" stroke-width="8"/>
  <!-- the lease -->
  <g class="lease"><rect x="-75" y="-105" width="150" height="210" rx="8" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <text x="0" y="-64" text-anchor="middle" font-family="R" font-weight="700" font-size="32" fill="${INK}">חוזה</text>
    ${[-36,-14,8,30].map(y=>`<path d="M-52 ${y} H52" stroke="${PALE}" stroke-width="7" stroke-linecap="round"/>`).join('')}
    <path d="M-60 78 H-10 M10 78 H60" stroke="${INK}" stroke-width="3"/>
    <path class="sg1" d="M18 74 q8 -16 14 -4 t12 -6 t14 2" fill="none" stroke="${BLUE}" stroke-width="5" stroke-linecap="round" stroke-dasharray="200" stroke-dashoffset="200"/>
    <path class="sg2" d="M-56 74 q6 -18 14 -2 t10 -8 t16 4" fill="none" stroke="${BLUE}" stroke-width="5" stroke-linecap="round" stroke-dasharray="200" stroke-dashoffset="200"/></g>
  <!-- the pen -->
  <g class="pen"><rect x="-8" y="-58" width="16" height="104" rx="6" fill="${BLUE}" stroke="${INK}" stroke-width="3"/>
    <path d="M-8 46 L0 64 L8 46 Z" fill="${INK}"/></g>
  <!-- the key -->
  <g class="key"><circle cx="0" cy="0" r="22" fill="#fff" stroke="${INK}" stroke-width="7"/><circle cx="0" cy="0" r="7" fill="${INK}"/>
    <path d="M22 0 H74 M58 0 V16 M70 0 V12" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g>
  <!-- labels under the chairs -->
  <text x="777" y="456" text-anchor="middle" font-family="F" font-weight="600" font-size="46" fill="${BLUE}">אתם</text>
  <text x="112" y="456" text-anchor="middle" font-family="R" font-weight="700" font-size="30" fill="${INK}">מי שמשכירים</text>
</svg>`;
// pose of the moving parts. thirdIn 0..1 (1 = squeezed in), lean = how far the lease turns toward the third chair,
// sign 0..1, keyX 0..1 (to your side)
const pose=(el,o)=>{const q=s=>el.querySelector(s);
  q('.third').setAttribute('transform',`translate(${o.thirdX||0} ${-(1-o.thirdIn)*620})`);
  q('.third').style.opacity=o.thirdOp==null?1:o.thirdOp;
  q('.tag').setAttribute('transform',`rotate(${o.tagRot||0} 520 70) translate(0 ${o.tagDrop||0})`);
  q('.lease').setAttribute('transform',`translate(${450+(o.leaseX||0)} ${335-(o.leaseUp||0)}) rotate(${o.leaseRot||0})`);
  q('.pen').setAttribute('transform',`translate(${580+(o.penX||0)} ${300}) rotate(${30+(o.penRot||0)})`);
  q('.key').setAttribute('transform',`translate(${290+(o.keyX||0)*270} 430) rotate(${(o.keyX||0)*180})`);
  q('.sg1').setAttribute('stroke-dashoffset',200*(1-clamp(o.sg1||0)));
  q('.sg2').setAttribute('stroke-dashoffset',200*(1-clamp(o.sg2||0)));
  q('.c1').setAttribute('transform',`translate(${712-(o.closer||0)*16} 250)`);
  q('.c2').setAttribute('transform',`translate(${58+(o.closer||0)*16} 250)`)};
const FINAL_PAIN={thirdIn:1,tagRot:-4,leaseRot:-14,leaseUp:22,penRot:-10};

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(400,'חוזה אחד.',INK,118)}${hl(528,'שלושה כיסאות?',BLUE,118)}
  <div class="scn" style="position:absolute;left:${SX}px;top:${SY}px;width:900px;height:560px">${sceneSVG()}</div>
  ${sub(1300,'כשחותמים על דירה.',GREY)}`);
pose(cov,FINAL_PAIN);
cov.appendChild(smallWM());
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'חוזה אחד. שלושה כיסאות?'};

bg('#fff',0,DUR);
at(smallWM(),COVER_END,E0,{anim:'none',fo:0});

/* ---------- the live scene ---------- */
const scn=$(`left:${SX}px;top:${SY}px;width:900px;height:560px;z-index:4`,sceneSVG());
ev(0.55,'thud',.7);ev(1.6,'boing',.6);ev(OUT+.1,'whoosh',.9);ev(OUT+.5,'thud',.5);
ev(SIGN+.2,'swish',.6);ev(SIGN+.9,'swish',.6);ev(SIGN+1.6,'whoosh2',.6);ev(SIGN+2.15,'ding',1.2);
at(scn,COVER_END,E0,{anim:'none',fo:.3,up:(l,t)=>{
  let o;
  if(t<OUT){ // the third chair keeps squeezing in, the tag swings, the lease turns toward it
    const nudge=Math.max(0,Math.sin((t-COVER_END)*4.2))*.1;           // it keeps shoving in
    o=Object.assign({},FINAL_PAIN,{thirdIn:1-.08+nudge,thirdX:Math.sin(t*11)*7*Math.max(0,Math.sin((t-COVER_END)*4.2)),tagRot:Math.sin(t*5.5)*9,
      leaseRot:-14+Math.sin(t*2.6)*4,leaseUp:22+Math.sin(t*2.6)*6,penRot:Math.sin(t*3.4)*10});
  }else{     // homie: the third chair slides off the frame, the tag drops, the lease straightens
    const g0=seg(t,OUT+.05,.55),go=g0*g0*g0,st=outCubic(seg(t,OUT+.5,.5));
    o={thirdIn:1-go,thirdOp:1-seg(t,OUT+.35,.3),tagRot:go*40,tagDrop:go*260,
      leaseRot:-14*(1-st),leaseUp:22*(1-st),penRot:-10*(1-st),
      closer:outBack(seg(t,OUT+.9,.45)),
      sg1:seg(t,SIGN+.15,.55),sg2:seg(t,SIGN+.85,.55),keyX:outCubic(seg(t,SIGN+1.55,.6)),
      penX:t>SIGN&&t<SIGN+1.5?Math.sin((t-SIGN)*14)*8:0};
  }
  pose(scn,o);
  scn.style.transform=`translateY(${Math.sin(t*2.1)*4}px)`}});

/* ---------- titles (narration-first) ---------- */
caption(400,['ומי זה','באמצע?'],COVER_END,OUT,{say:'ומי זה באמצע?',fs:118,cols:[INK,BLUE],fo:.12,sfx:'pop'});
caption(400,['בהומי, רק','אנשים פרטיים.'],OUT,SIGN,{say:'בהומי, רק אנשים פרטיים.',fs:112,cols:[INK,BLUE],fo:.12,sfx:'pop'});
caption(400,['רק אתם','ומי שמשכירים.'],SIGN,E0,{say:'רק אתם, ומי שמשכירים.',fs:112,cols:[INK,BLUE],fo:.12,sfx:'pop'});

/* ---------- the prompt (on screen at 3.0 s, stays to the end card) ---------- */
const promptHTML=`<div style="position:absolute;left:90px;top:0;width:900px;height:206px;border-radius:58px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:30px;direction:rtl">
  <div style="width:84px;height:84px;border-radius:42px;background:${BLUE};display:flex;align-items:center;justify-content:center;flex:none">
    <svg width="46" height="46" viewBox="0 0 48 48"><path d="M6 24 L42 8 L32 42 L24 28 Z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg></div>
  <div class="w" style="font:600 90px/1.0 F;color:${INK};text-align:center">שלחו למי<br><span style="color:${BLUE}">שחותמים החודש.</span></div></div>`;
const pr=$(`left:0;top:1300px;width:1080px;height:206px;z-index:9`,promptHTML);
at(pr,P0,E0,{say:'תשלחו למי שחותמים.',dy:40,s0:.85,fo:.2,sfx:'pop2',
  up:(l,t)=>{const k=Math.sin(clamp((t-(E0-1.0))/.4)*Math.PI)*.06;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:3.0,text:'שלחו למי שחותמים החודש.'};

/* ---------- brand ending (feature / promo: endCard, at most 1.5 s) ---------- */
endCard(E0,DUR,'בחינם. בכל הארץ.');

/* ---------- footnote ---------- */
at($(`left:0;top:1650px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדגמה. המצב לדוגמה.</div>`),COVER_END,E0,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:OUT,outro:E0};
window.AUDIO={dur:DUR,seed:1056,sections:[[0,OUT,'DET',.2,1,0],[OUT,DUR,'CG',.24,1,1]],ticks:[0.4,3.0]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
