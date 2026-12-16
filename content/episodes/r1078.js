// Reel H78 (1078) — Pick one · style B · voiced. C33: what wakes you up in the flat? Slot "2026-12-16 13" (Wednesday 13:00 → Pick one).
// Cover (white): "מה מעיר אתכם / בדירה?" + a dark cross-section of the flat at 06:40: you in bed in the middle, and four numbered sources
//   around you (1 הרחוב: a garbage truck reversing behind the right wall / 2 השמש: the window above / 3 השעון: the alarm clock on the
//   nightstand / 4 השותפים: a roommate with a blender behind the left wall).
// Hook "״עוד חמש / דקות.״" (the plea nobody grants): you shut your eyes, each source barges in, one eye opens
// -> prompt pill "מה מעיר? כתבו מספר." at 2.6 s, on screen to the brand ending -> one beat per source (it lights up, the others dim,
//    and the small line says what it tells about the room) -> white brand ending.
const DUR=13.6;
const COVER_END=0.4,P0=2.6,B0=4.8,E0=12.8;
const BT=[B0,6.8,8.8,10.8,E0];
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;
const WALL='#1B1B1B',LN='#fff';

/* ---------- small static wordmark (black on white), frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- the flat, cut open (900 x 640) ---------- */
const PX=90,PY=664,PW=900,PH=640;
const LX=250,RX=678;                        // the two inner walls (left: kitchen, right: street)
const HX=514,HY=422;                        // your head on the pillow
const face=`<g class="hd"><circle cx="0" cy="0" r="66" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <path d="M-65 -8 Q-62 -68 0 -70 Q62 -68 65 -8 Q44 -40 8 -36 Q-30 -32 -65 -8Z" fill="${INK}"/>
  <path d="M-30 -66 L-40 -88 M-4 -69 L-2 -94 M26 -64 L40 -84" stroke="#fff" stroke-width="11" stroke-linecap="round"/>
  <path d="M-30 -66 L-40 -86 M-4 -69 L-2 -91 M26 -64 L39 -82" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
  <circle cx="-42" cy="24" r="9" fill="${BLUSH}"/><circle cx="42" cy="24" r="9" fill="${BLUSH}"/>
  <g class="el0"><path d="M-36 4 Q-24 14 -12 4" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/></g>
  <g class="er0"><path d="M12 4 Q24 14 36 4" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/></g>
  <g class="el1"><circle cx="-24" cy="4" r="14" fill="#fff" stroke="${INK}" stroke-width="5"/><circle class="pu" cx="-24" cy="4" r="6" fill="${INK}"/></g>
  <g class="er1"><circle cx="24" cy="4" r="14" fill="#fff" stroke="${INK}" stroke-width="5"/><circle class="pu" cx="24" cy="4" r="6" fill="${INK}"/></g>
  <path class="br" d="M-38 -18 L-14 -12 M38 -18 L14 -12" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <path class="mo" d="M-14 38 Q0 28 14 38" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
const arcs=(c,n,x,y,dir)=>Array.from({length:n},(_,j)=>`<path class="${c}${j}" d="M${x+dir*j*21} ${y-24-j*13} Q${x+dir*(j*21+20+j*3)} ${y} ${x+dir*j*21} ${y+24+j*13}" stroke="${BLUE}" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('');
const flatSVG=pf=>`<defs><clipPath id="${pf}k"><rect x="0" y="0" width="${LX-6}" height="${PH}"/></clipPath><clipPath id="${pf}w"><rect x="330" y="34" width="240" height="150" rx="6"/></clipPath><clipPath id="${pf}s"><rect x="${RX+6}" y="0" width="${PW-RX}" height="${PH}"/></clipPath></defs>
  <rect width="${PW}" height="${PH}" fill="${INK}"/>
  <!-- 2 · the window and the sun beam that lands on your face -->
  <g class="g1"><g transform="translate(64 50)">
    <g clip-path="url(#${pf}w)"><rect x="330" y="34" width="240" height="150" fill="#fff"/>
      <g class="sun"><circle r="38" fill="${BLUE}"/>${Array.from({length:10},(_,j)=>{const a=j*Math.PI/5;return `<path d="M${(Math.cos(a)*50).toFixed(1)} ${(Math.sin(a)*50).toFixed(1)} L${(Math.cos(a)*66).toFixed(1)} ${(Math.sin(a)*66).toFixed(1)}" stroke="${BLUE}" stroke-width="8" stroke-linecap="round"/>`}).join('')}</g>
      <path d="M330 168 L370 168 L370 148 L412 148 L412 172 L470 172 L470 154 L520 154 L520 166 L570 166 L570 190 L330 190Z" fill="${INK}"/></g>
    <rect x="330" y="34" width="240" height="150" rx="6" fill="none" stroke="#fff" stroke-width="7"/>
    <rect x="316" y="184" width="268" height="11" rx="4" fill="#fff"/>
    <path class="beam" d="M352 197 L548 197 L536 440 L364 440Z" fill="${BLUE}" opacity=".5"/></g></g>
  <!-- the bed, head-on, and you -->
  <g transform="translate(64 30)"><rect x="322" y="322" width="256" height="170" rx="22" fill="${DARK2}" stroke="#fff" stroke-width="6"/>
  <rect x="346" y="352" width="208" height="104" rx="38" fill="#fff"/></g>
  <g class="hw" transform="translate(${HX} ${HY})">${face}</g>
  <g class="bl"><g transform="translate(64 30)"><path d="M310 474 Q360 446 450 458 Q540 446 590 474 L602 ${PH+90} L298 ${PH+90}Z" fill="${BLUE}" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
    <path d="M318 508 Q450 486 582 508" stroke="#fff" stroke-width="5" fill="none" opacity=".8"/>
    <ellipse cx="392" cy="466" rx="19" ry="14" fill="#fff" stroke="${INK}" stroke-width="5"/><ellipse cx="508" cy="466" rx="19" ry="14" fill="#fff" stroke="${INK}" stroke-width="5"/></g></g>
  <!-- 3 · the alarm clock on the nightstand -->
  <g class="g2"><g transform="translate(34 30)"><rect x="234" y="424" width="80" height="196" rx="6" fill="${DARK2}" stroke="#fff" stroke-width="5"/><path d="M234 486 H314" stroke="#fff" stroke-width="4"/><circle cx="274" cy="456" r="6" fill="#fff"/>
    <g class="ck"><path d="M252 416 L244 426 M296 416 L304 426" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
      <circle cx="248" cy="334" r="16" fill="${BLUE}" stroke="#fff" stroke-width="5"/><circle cx="300" cy="334" r="16" fill="${BLUE}" stroke="#fff" stroke-width="5"/>
      <circle cx="274" cy="376" r="42" fill="#fff" stroke="${BLUE}" stroke-width="8"/>
      <path d="M274 376 L281 396" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path class="mh" d="M274 376 L249 390" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="274" cy="376" r="4" fill="${INK}"/></g>
    <g class="rg"><path d="M238 302 L230 286 M274 298 L274 280 M310 302 L318 286" stroke="${BLUE}" stroke-width="8" stroke-linecap="round"/></g></g></g>
  <!-- 1 · the street, behind the right wall: the back of a garbage truck, reversing -->
  <g class="g0" clip-path="url(#${pf}s)"><rect x="${RX}" y="0" width="230" height="${PH}" fill="${WALL}"/>
    <path d="M${RX} 528 H900" stroke="#fff" stroke-width="6"/>
    <path d="M704 528 V130 Q704 106 728 106 H744" stroke="#fff" stroke-width="7" fill="none"/><path d="M738 100 H772 L764 118 H746Z" fill="#fff"/>
    <g class="tr"><g class="trs">
      <rect x="738" y="490" width="34" height="44" rx="6" fill="#fff" stroke="${INK}" stroke-width="4"/><rect x="840" y="490" width="34" height="44" rx="6" fill="#fff" stroke="${INK}" stroke-width="4"/>
      <rect x="722" y="206" width="166" height="296" rx="10" fill="#fff"/>
      <path d="M750 222 V288 M778 222 V288 M805 222 V288 M832 222 V288 M860 222 V288" stroke="${INK}" stroke-width="5"/>
      <path d="M738 304 H872 L862 440 H748Z" fill="${INK}"/>
      <path d="M752 440 Q746 396 776 392 L770 380 L784 386 L796 378 L794 392 Q812 398 814 440Z" fill="${PALE}"/><path d="M806 440 Q802 408 826 404 L822 394 L834 398 L844 392 L842 404 Q862 412 860 440Z" fill="#fff"/>
      <path d="M730 452 H880 V478 H730Z" fill="${INK}"/><path d="M742 476 L758 454 M770 476 L786 454 M798 476 L814 454 M826 476 L842 454 M854 476 L870 454" stroke="#fff" stroke-width="8"/>
      <rect class="lt" x="728" y="316" width="10" height="44" rx="4" fill="${BLUE}"/><rect class="lt" x="872" y="316" width="10" height="44" rx="4" fill="${BLUE}"/>
      <rect class="lt" x="784" y="184" width="42" height="22" rx="8" fill="${BLUE}"/></g>
      <g class="bin"><path d="M-38 -46 H38 L30 46 H-30Z" fill="${BLUE}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M-14 -28 V28 M14 -28 V28" stroke="#fff" stroke-width="4"/><path d="M-46 -50 H46" stroke="#fff" stroke-width="10" stroke-linecap="round"/><circle cx="-24" cy="50" r="9" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="24" cy="50" r="9" fill="#fff" stroke="${INK}" stroke-width="3"/></g></g></g>
  <g class="a0">${arcs('wa',3,656,306,-1)}</g>
  <!-- 4 · the roommate and the blender, behind the left wall -->
  <g class="g3" clip-path="url(#${pf}k)"><rect x="0" y="0" width="${LX}" height="${PH}" fill="${WALL}"/><g transform="translate(6 30)">
    <rect x="20" y="96" width="176" height="66" rx="8" fill="none" stroke="#fff" stroke-width="5"/><path d="M108 96 V162" stroke="#fff" stroke-width="4"/>
    <g class="rm" transform="translate(-6 236) scale(.5)">${charSVG({w:300,hair:'curly',eyes:'closed',mouth:'grin',shirt:'#fff'}).replace(/^<svg[^>]*>/,'').replace('</svg>','').replace(/(<circle[^>]*r="(?:30|34|36|32|24|20)" fill=")#111111/g,'$1'+PALE)}</g>
    <rect x="-6" y="418" width="${LX+6}" height="16" fill="#fff"/><path d="M14 434 V498 M110 434 V498" stroke="#fff" stroke-width="4"/>
    <g class="bd"><path d="M138 326 H202 L194 392 H146Z" fill="${INK}" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
      <path class="sm" d="M144 354 Q156 340 170 354 Q184 366 196 352 L190 388 H150Z" fill="${BLUE}"/>
      <rect x="148" y="312" width="44" height="13" rx="5" fill="#fff"/><rect x="142" y="392" width="56" height="27" rx="6" fill="#fff"/><circle cx="170" cy="406" r="6" fill="${BLUE}"/></g>
    <path d="M-6 498 H${LX}" stroke="#fff" stroke-width="6"/></g></g>
  <g class="a3">${arcs('wb',2,LX+24,160,1)}</g>
  <!-- inner walls -->
  <rect x="${LX-7}" y="0" width="14" height="${PH}" fill="#fff"/><rect x="${RX-7}" y="0" width="14" height="${PH}" fill="#fff"/>`;

/* ---------- number badges and names, RTL: 1 street, 2 sun, 3 clock, 4 roommates ---------- */
const OPTS=[
  {n:'1',label:'הרחוב',  l1:'הרחוב.',  sub:'קומה נמוכה. ומשאית הזבל.',say:'הרחוב.'},
  {n:'2',label:'השמש',     l1:'השמש.',   sub:'חלון למזרח. בלי תריס.',say:'השמש.'},
  {n:'3',label:'השעון',    l1:'השעון.',  sub:'חדר שקט. יש דבר כזה.',say:'השעון.'},
  {n:'4',label:'השותפים',l1:'השותפים.',sub:'קיר דק. ובלנדר.',say:'השותפים.'}];
const badge=(n,s=60)=>`<div style="width:${s}px;height:${s}px;border-radius:50%;background:${BLUE};border:4px solid #fff;box-sizing:border-box;color:#fff;text-align:center;font:700 ${s*.66}px/${s-8}px R;flex:none">${n}</div>`;
const tagHTML=(o,i)=>{
  const css=[`left:${RX+7}px;top:16px;width:${PW-RX-7}px`,`left:384px;top:16px;width:260px`,`left:${LX+8}px;top:246px;width:192px`,`left:0;top:16px;width:${LX-7}px`][i];
  return `<div class="tg t${i}" style="position:absolute;${css};display:flex;justify-content:center;transform-origin:50% 50%">`+
  `<div style="display:flex;align-items:center;gap:8px;direction:rtl">${badge(o.n,54)}<div class="w" style="font:700 42px/1 R;color:#fff;white-space:nowrap">${o.label}</div></div></div>`};
const sceneHTML=pf=>`<div class="pn" style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:40px;background:${INK};overflow:hidden">
  <svg style="position:absolute;left:0;top:0" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}">${flatSVG(pf)}</svg>${OPTS.map(tagHTML).join('')}</div>`;

const ease=x=>1-Math.pow(1-clamp(x),3);
// hook: the four sources barge in one after another, every 0.5 s, then keep cycling under the prompt
const H0=COVER_END+.1,STEP=.52;
function animate(root,t,act,cover){
  const q=s=>root.querySelector(s),qa=s=>root.querySelectorAll(s);
  const hk=!cover&&act<0&&t>=H0&&t<B0?Math.floor((t-H0)/STEP)%4:-1;      // the source barging in right now
  const hl0=hk>=0?((t-H0)%STEP)/STEP:0;
  const on=i=>cover||act===i||hk===i;
  const beat=act>=0;const l=beat?t-BT[act]:0;
  // dim whatever is not playing on a beat
  [0,1,2,3].forEach(i=>{const o=!beat||act===i?1:.28;q('.g'+i).setAttribute('opacity',o);
    const tg=q('.t'+i);tg.style.opacity=o;const k=beat&&act===i?outBack(seg(l,0,.3)):hk===i?Math.sin(hl0*Math.PI)*.8:0;tg.style.transform=`scale(${1+(i===3?.02:.1)*k})`});
  // 1 the truck backs up in jolts, lights blink, waves go through the wall
  {const a=on(0);const jolt=act===0?Math.floor(l/.5)%2:0;const z=act===0?1+.1*ease(l/1.2):hk===0?1.04:1;
   q('.trs').setAttribute('transform',`translate(804 530) scale(${z.toFixed(3)}) translate(-804 -530) translate(0 ${(a&&!cover?Math.sin(t*42)*2:0).toFixed(1)})`);
   {const u=act===0?ease((l-.35)/.7):cover?0:0;q('.bin').setAttribute('transform',`translate(804 ${(492-u*150).toFixed(1)}) rotate(${(u*-125+(a&&!cover?Math.sin(t*38)*3:0)).toFixed(1)}) scale(.92)`)}
   const bl=cover||(a&&(t*4)%1<.55);qa('.lt').forEach(n=>n.setAttribute('fill',bl?BLUE:PALE));
   [0,1,2].forEach(j=>q('.wa'+j).setAttribute('opacity',cover?1:a?(.35+.65*Math.max(0,Math.sin(t*12-j*1.3))).toFixed(2):0))}
  // 2 the sun climbs into the window and the beam drops onto your face
  {const a=on(1);const k=cover?1:act===1?ease(l/.6):hk===1?ease(hl0/.4):.35;
   q('.sun').setAttribute('transform',`translate(${482} ${(158-62*k).toFixed(1)}) rotate(${(t*40).toFixed(1)})`);
   q('.beam').setAttribute('opacity',(a?.5*k+(act===1?.12*Math.sin(t*6):0):.0).toFixed(3))}
  // 3 the alarm clock jumps on the nightstand
  {const a=on(2)&&!cover;q('.ck').setAttribute('transform',a?`translate(${(Math.sin(t*70)*4).toFixed(1)} ${(-Math.abs(Math.sin(t*17))*13).toFixed(1)}) rotate(${(Math.sin(t*52)*9).toFixed(1)} 274 376)`:cover?'rotate(-7 274 376)':'');
   q('.rg').setAttribute('opacity',cover?1:a?((t*7)%1<.6?1:.2):0)}
  // 4 the blender shakes, the smoothie swirls, the roommate bobs happily
  {const a=on(3)&&!cover;q('.bd').setAttribute('transform',a?`translate(${(Math.sin(t*75)*3.5).toFixed(1)} 0) rotate(${(Math.sin(t*60)*2.5).toFixed(1)} 170 418)`:'');
   const w=a?Math.sin(t*30)*9:0;q('.sm').setAttribute('d',`M144 ${354-w} Q156 ${340+w} 170 354 Q184 ${366-w} 196 ${352+w} L190 388 H150Z`);
   q('.rm').setAttribute('transform',`translate(-6 ${(236-(a?Math.abs(Math.sin(t*9))*9:0)).toFixed(1)}) scale(.5)`);
   [0,1].forEach(j=>q('.wb'+j).setAttribute('opacity',cover?1:a?(.35+.65*Math.max(0,Math.sin(t*13-j*1.3))).toFixed(2):0))}
  // you: one eye opens at every attack, both on the beats; the blanket climbs during the hook
  const jolt=hk>=0?Math.max(0,1-hl0/.35):beat?Math.max(0,1-l/.25):0;
  const open=cover?1:beat?(l<.12?0:2):hk>=0&&hl0<.55?1:0;
  const L=open===2||(open===1&&(cover||hk===2||hk===3)),R=open===2||(open===1&&!cover&&(hk===0||hk===1));
  q('.el0').setAttribute('opacity',L?0:1);q('.el1').setAttribute('opacity',L?1:0);q('.er0').setAttribute('opacity',R?0:1);q('.er1').setAttribute('opacity',R?1:0);
  const look=(beat?[7,0,-6,-7][act]:cover?-5:hk>=0?[7,0,-6,-7][hk]:0),ly=(beat?act===1:hk===1)?-6:0;
  qa('.pu').forEach((n,i)=>{n.setAttribute('transform',`translate(${look} ${ly})`)});
  q('.hw').setAttribute('transform',`translate(${HX} ${(HY-jolt*12+Math.sin(t*3)*1.5).toFixed(1)}) rotate(${(jolt*(hk%2?-5:5)).toFixed(1)})`);
  const up=beat&&act===3?ease((l-.7)/.35)*62:!beat&&!cover?ease((t-H0)/4)*14:0;
  q('.bl').setAttribute('transform',`translate(0 ${(-up).toFixed(1)})`);
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(390,'מה מעיר אתכם',INK,120)}${hl(516,'בדירה?',BLUE,120)}${sceneHTML('cv')}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'מה מעיר אתכם בדירה?'};

bg('#fff',0,DUR);

/* ---------- the live scene ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML('sc'));
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
for(let n=0;H0+n*STEP<B0-.2;n++){const a=H0+n*STEP,k=n%4;ev(a+.03,['pin','whoosh2','ding','swish'][k],[.3,.3,.45,.4][k])}
[0,.5,1].forEach(d=>ev(BT[0]+.1+d,'pin',.35));ev(BT[1]+.1,'whoosh2',.5);[0,.28,.56].forEach(d=>ev(BT[2]+.1+d,'ding',.5));ev(BT[3]+.1,'swish',.6);ev(BT[3]+.8,'thud',.3);

/* ---------- hook ---------- */
caption(390,['״עוד חמש','דקות…״'],COVER_END,B0,{say:'עוד חמש דקות…',fs:120,cols:[INK,BLUE],fo:.1,sfx:'thud',v:.5});

/* ---------- the prompt (by 3 s), under the panel, to the brand ending ---------- */
const pr=$(`left:0;top:1326px;width:1080px;height:140px;z-index:9`,`<div style="position:absolute;left:60px;top:0;width:960px;height:140px;border-radius:70px;background:${INK};display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:22px;font:600 92px/1 F;color:#fff"><div>מה מעיר?</div><div style="color:${NAMEC}">כתבו מספר.</div></div></div>`);
at(pr,P0,E0,{say:'מה מֵעִיר אתכם?',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.2)/.4)*Math.PI)*.06:0;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:2.6,text:'מה מעיר? כתבו מספר.'};

/* ---------- one beat per source: what wakes you, and what it says about the room ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(390,[o.l1],a+.05,b,{say:o.say,fs:136,c:i%2?BLUE:INK,fo:.08,sfx:i?'pop2':'pop',v:.7});
  at($(`left:0;top:556px;width:1080px;text-align:center;font:500 62px/1.1 R;color:${MUTED}`,`<div class="w">${o.sub}</div>`),a+.3,b,{dy:20,fo:.08})});

/* ---------- footnote ---------- */
at($(`left:0;top:1500px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:#8C8C8C">הדמויות והמצבים בדיוניים</div>`),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1078,sections:[[0,B0,'POP',.13,1,0],[B0,BT[2],'CG',.15,0,1],[BT[2],DUR,'DET',.15,1,1]],ticks:[0.4,2.6]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
