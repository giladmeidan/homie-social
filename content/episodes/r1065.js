// Reel H65 (1065) — Experiment (c) "the turtle reacts" (idea X4, parent C10). Style A, unvoiced, loops.
// Test: does the turtle as a reacting character beat a kinetic poll on the same subject (H30, the thin wall)?
// Black cover "השכנים קודחים. / הצב נכנס הביתה." with a white panel: the brick wall, the drill bit through it,
// blue waves, the turtle squashed into its house, clock 07:00 -> hook "רעש מהקיר? / הצב כבר בפנים." while the
// drill bursts and the turtle ducks -> share prompt at 1.5 s -> 07:20 piano notes float through, it ducks again ->
// silence, it peeks out, "קיר דק? / יש לי בית בתוך הבית." -> loop "ומחר? / שוב שבע." the drill again -> wordmark.
const DUR=9.8;
const COVER_END=0.4,P0=1.5,B2=2.75,B3=4.6,LP=6.9,E0=9.0;
const SCENES=[['a',0,B3],['b',B3,DUR]];
Tt.style.zIndex=50;

/* ---------- geometry: the turtle's room on the left, the wall, the neighbours on the right ---------- */
const FLOOR=1150,WX=585,WTOP=640,TUX=290,TUS=1.1;
const DRILL=[[0.45,1.15],[1.75,2.45],[7.45,8.3]];   // drill bursts (the first starts right after the cover)
const PIANO=[[2.95,3.6],[3.9,4.45]];                // piano bursts
const inB=(t,L)=>L.some(([a,b])=>t>=a&&t<b);
const noisy=t=>inB(t,DRILL)||inB(t,PIANO);

/* ---------- small static wordmark, frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(wm,0,E0,{anim:'none',fo:0,up:(l,t)=>{const c=t<COVER_END?'#fff':INK;wm.querySelectorAll('path').forEach(p=>p.setAttribute('fill',c))}});

/* ---------- drawings ---------- */
const wallSVG=()=>{let s='';for(let r=0;r*40<FLOOR-WTOP;r++){const y=r*40;s+=`<path d="M0 ${y} H50" stroke="${INK}" stroke-width="3"/><path d="M${r%2?25:12} ${y} V${y+40}" stroke="${INK}" stroke-width="3"/>`}
  return `<svg style="position:absolute;left:${WX-25}px;top:${WTOP}px;overflow:visible" width="50" height="${FLOOR-WTOP}" viewBox="0 0 50 ${FLOOR-WTOP}"><rect x="0" y="0" width="50" height="${FLOOR-WTOP}" fill="${SOFT}" stroke="${INK}" stroke-width="6"/>${s}</svg>`};
// the drill, pressed to the neighbours' side of the wall, bit pointing left
const drillSVG=`<svg width="330" height="210" viewBox="0 0 330 210" style="overflow:visible">
 <rect x="70" y="30" width="200" height="74" rx="26" fill="#fff" stroke="${INK}" stroke-width="7"/>
 <rect x="232" y="44" width="48" height="46" rx="12" fill="${BLUE}"/>
 <path d="M150 104 L132 196 H196 L206 104" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
 <rect x="128" y="176" width="74" height="26" rx="8" fill="${INK}"/>
 <rect x="34" y="52" width="40" height="30" rx="6" fill="#fff" stroke="${INK}" stroke-width="6"/>
 <path d="M-60 67 H34" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
 <path d="M-50 59 l12 16 M-30 59 l12 16 M-10 59 l12 16 M10 59 l12 16" stroke="${INK}" stroke-width="4"/>
</svg>`;
const pianoSVG=`<svg width="300" height="230" viewBox="0 0 300 230">
 <rect x="10" y="10" width="280" height="210" rx="14" fill="#fff" stroke="${INK}" stroke-width="7"/>
 <rect x="10" y="96" width="280" height="56" fill="#fff" stroke="${INK}" stroke-width="7"/>
 ${[0,1,2,3,4,5,6].map(i=>`<path d="M${50+i*35} 96 V152" stroke="${INK}" stroke-width="4"/>`).join('')}
 ${[0,1,3,4,5].map(i=>`<rect x="${40+i*35}" y="96" width="20" height="32" fill="${INK}"/>`).join('')}
 <rect x="110" y="34" width="80" height="44" rx="6" fill="${SOFT}" stroke="${INK}" stroke-width="5"/>
 <path d="M30 220 v-10 M270 220 v-10" stroke="${INK}" stroke-width="7"/>
</svg>`;
const noteSVG=(c)=>`<svg width="60" height="80" viewBox="0 0 60 80"><ellipse cx="20" cy="62" rx="17" ry="13" fill="${c}"/><path d="M35 62 V8 L56 16" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`;
const frameSVG=`<svg width="170" height="130" viewBox="0 0 170 130"><rect x="5" y="5" width="160" height="120" rx="6" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M22 106 L64 56 L94 88 L114 68 L150 106 Z" fill="${PALE}"/><circle cx="120" cy="38" r="13" fill="${BLUE}"/></svg>`;
const wavesSVG=(o)=>`<svg width="260" height="300" viewBox="0 0 260 300" style="overflow:visible">${[0,1,2].map(i=>`<path d="M${240-i*62} ${60-i*28} Q${180-i*78} 150 ${240-i*62} ${240+i*28}" fill="none" stroke="${BLUE}" stroke-width="10" stroke-linecap="round" opacity="${o[i]}"/>`).join('')}</svg>`;
const floorHTML=`<div style="position:absolute;left:70px;top:${FLOOR-4}px;width:940px;height:10px;border-radius:5px;background:${INK}"></div>`;
const clockHTML=(txt,cls='')=>`<div class="${cls} w" style="position:absolute;left:640px;top:${FLOOR+24}px;width:360px;text-align:center;font:700 80px/1 R;color:${INK};direction:ltr">${txt}</div>`;
const turtleHTML=(pose,sx,sy)=>`<div style="position:absolute;left:${TUX-204*TUS*sx}px;top:${FLOOR-262*TUS*sy}px;width:400px;height:300px;transform:scale(${TUS*sx},${TUS*sy});transform-origin:0 0">${TURTLES[pose]}</div>`;

/* ---------- COVER (black, white panel: the drill through the wall, waves, the turtle tucked in): frame 0 ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(392,'השכנים קודחים.','#fff',108)}${hl(512,'הצב נכנס הביתה.',NAMEC,108)}
  <div style="position:absolute;left:50px;top:660px;width:980px;height:740px;border-radius:44px;background:#fff;overflow:hidden">
   <div style="position:absolute;left:-50px;top:-600px;width:1080px;height:1920px">
    <div style="position:absolute;left:150px;top:700px;transform:rotate(-9deg)">${frameSVG}</div>
    ${wallSVG()}
    <div style="position:absolute;left:${WX+40}px;top:770px">${drillSVG}</div>
    <div style="position:absolute;left:${WX-330}px;top:710px">${wavesSVG([1,.8,.55])}</div>
    <div style="position:absolute;left:690px;top:${FLOOR-232}px">${pianoSVG}</div>
    ${turtleHTML('base',1.14,.6)}${floorHTML}${clockHTML('07:00')}
   </div></div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'השכנים קודחים. הצב נכנס הביתה.'};

/* ---------- the room (white, whole reel) ---------- */
bg('#fff',0,DUR);
at($(`left:0;top:0;width:1080px;height:1920px`,floorHTML+wallSVG()),0,E0,{anim:'none',fo:0});

// the picture on the turtle's side shakes with every burst and slips a little more
const pic=$(`left:150px;top:700px;width:170px;height:130px;transform-origin:85px 0`,frameSVG);
at(pic,0,E0,{anim:'none',fo:0,up:(l,t)=>{const hits=[...DRILL,...PIANO].filter(([a])=>t>=a).length;
  const sh=noisy(t)?Math.sin(t*70)*(inB(t,DRILL)?3:1.5):0;pic.style.transform=`rotate(${-1-hits*1.6+sh}deg)`}});

// the drill: shakes during a burst, the bit pokes through the wall, dust falls on the turtle's side
const dr=$(`left:${WX+40}px;top:770px;width:330px;height:210px`,drillSVG);
at(dr,0,E0,{anim:'none',fo:0,up:(l,t)=>{const on=inB(t,DRILL);
  dr.style.transform=on?`translate(${Math.sin(t*90)*5}px,${Math.cos(t*77)*4}px)`:'none'}});
const bit=$(`left:${WX-60}px;top:828px;width:70px;height:20px`,`<svg width="70" height="20"><path d="M4 10 H66" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M14 2 l10 16 M34 2 l10 16 M54 2 l8 14" stroke="#fff" stroke-width="3"/></svg>`);
at(bit,0,E0,{anim:'none',fo:0,up:(l,t)=>{const on=inB(t,DRILL);bit.style.opacity=on?1:0;
  bit.style.transform=on?`translateX(${Math.sin(t*95)*4}px)`:'none'}});
const dust=[0,1,2,3,4,5].map(i=>$(`left:${WX-50-i*9}px;top:850px;width:10px;height:10px;border-radius:50%;background:${MUTED}`));
dust.forEach((d,i)=>at(d,0,E0,{anim:'none',fo:0,up:(l,t)=>{const B=DRILL.find(([a,b])=>t>=a&&t<b+.6);
  if(!B){d.style.opacity=0;return}const q=((t-B[0])*1.3+i*.17)%1;d.style.opacity=1-q;d.style.transform=`translate(${-i*6}px,${q*260}px)`}}));
DRILL.forEach(([a,b])=>{ev(a,'thud',.4);for(let x=a+.06;x<b-.05;x+=.12)ev(x,'pop2',.18)});

// the piano below the drill; notes float through the wall during its bursts
const pn=$(`left:690px;top:${FLOOR-232}px;width:300px;height:230px`,pianoSVG);
at(pn,0,E0,{anim:'none',fo:0,up:(l,t)=>{pn.style.transform=inB(t,PIANO)?`rotate(${Math.sin(t*30)*1.2}deg)`:'none'}});
const notes=[0,1,2,3,4].map(i=>$(`left:0;top:0;width:60px;height:80px`,noteSVG(i%2?BLUE:INK)));
notes.forEach((n,i)=>at(n,0,E0,{anim:'none',fo:0,up:(l,t)=>{const B=PIANO.find(([a,b])=>t>=a&&t<b+.5);
  if(!B){n.style.opacity=0;return}const q=clamp((t-B[0]-i*.11)/.8);if(q<=0){n.style.opacity=0;return}
  n.style.opacity=q<.85?1:(1-q)/.15;n.style.transform=`translate(${800-q*560}px,${950-i*34-Math.sin(q*Math.PI)*90}px) rotate(${Math.sin(t*8+i)*12}deg)`}}));
PIANO.forEach(([a,b])=>{[0,.16,.32,.5].forEach((d,i)=>ev(a+d,'pin',.7+i*.1))});

// blue waves on the turtle's side of the wall, at the height of whatever is making noise
const wv=$(`left:${WX-300}px;top:0;width:260px;height:300px`,wavesSVG([1,1,1]));
at(wv,0,E0,{anim:'none',fo:0,up:(l,t)=>{const d=inB(t,DRILL),p=inB(t,PIANO);if(!d&&!p){wv.style.opacity=0;return}
  wv.style.opacity=1;wv.style.top=(d?710:850)+'px';const ps=wv.querySelectorAll('path');
  ps.forEach((x,i)=>x.setAttribute('opacity',(.5+.5*Math.sin(t*(d?22:12)-i*1.6)).toFixed(2)));
  wv.style.transform=`translateX(${-((t*(d?220:120))%40)}px)`}});

/* ---------- the clock on the neighbours' side ---------- */
const ck=$(`left:0;top:0;width:1080px;height:1920px`,clockHTML('07:00','cn'));
at(ck,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const el=ck.querySelector('.cn');
  const s=t>=LP?'מחר 07:00':t>=B3?'07:40':t>=B2?'07:20':'07:00';el.textContent=s;el.style.direction=t>=LP?'rtl':'ltr';
  const ch=[B2,B3,LP].filter(x=>x<=t);const k=ch.length?seg(t,ch[ch.length-1],.2):1;
  el.style.transform=`scale(${1+(1-k)*.18})`;el.style.color=t>=LP?BLUE:INK}});
[B2,B3,LP].forEach(x=>ev(x,'pin',.6));

/* ---------- hook (at most 7 words) ---------- */
caption(380,['רעש מהקיר?','הצב כבר בפנים.'],COVER_END,B2,{fs:108,cols:[INK,BLUE],fo:.08,sfx:'pop'});

/* ---------- the prompt (by 3 s), under the clock, stays to the brand ending ---------- */
const promptHTML=`<div style="position:absolute;left:150px;top:0;width:780px;height:205px;border-radius:60px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl;font:600 90px/1.02 F;color:${INK}">
  <div class="w">שלחו לשכנים</div><div class="w" style="color:${BLUE}">עם מקדחה.</div></div>`;
const pr=$(`left:0;top:1262px;width:1080px;height:205px;z-index:9`,promptHTML);
at(pr,P0,E0,{dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=LP+.4?Math.sin(clamp((t-LP-.4)/.4)*Math.PI)*.07:0;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:1.5,text:'שלחו לשכנים עם מקדחה.'};

/* ---------- beats ---------- */
caption(380,['07:20.','עכשיו פסנתר.'],B2,B3,{fs:108,cols:[INK,BLUE],fo:.08,anim:'up',dy:20,sfx:'swish'});
caption(380,['קיר דק?'],B3+.1,LP,{fs:108,c:INK,fo:.08,anim:'up',dy:20,sfx:'whoosh'});
caption(500,['יש לי בית בתוך הבית.'],B3+.7,LP,{fs:88,c:BLUE,fo:.08,sfx:'thud'});
caption(380,['ומחר?','שוב שבע.'],LP+.05,E0,{fs:108,cols:[INK,BLUE],fo:.1,sfx:'pop'});

/* ---------- brand ending (0.8 s) ---------- */
wordmark(E0,DUR);

/* ---------- the turtle (one per frame, white background, with its house) ---------- */
function turtleR(t){
  if(t<COVER_END||t>=E0){turtle(null);return}
  let pose='base',rot=0,sx=1,sy=1,y=FLOOR;
  const tuck=(a,b)=>{const q=Math.min(seg(t,a,.12),1-seg(t,b,.2));return q};   // 1 = tucked into the house
  let k=0;[...DRILL,...PIANO].forEach(([a,b])=>{if(t>=a-.05&&t<b+.35)k=Math.max(k,tuck(a-.05,b+.15))});
  if(t>=DRILL[2][0])k=Math.max(k,seg(t,DRILL[2][0]-.05,.12));             // the loop ends tucked in
  sx=1+.14*k;sy=1-.4*k;
  if(k>.5)rot=Math.sin(t*60)*2.2;                                          // trembling inside
  if(t>=B3&&t<B3+.55&&k<.1){pose='search';rot=Math.sin(t*6)*3}               // peeks out into the silence
  if(t>=B3+.55&&t<LP){pose='celebrate';const j=((t-B3-.55)%.7)/.7;y-=Math.sin(j*Math.PI)*55}
  if(t>=LP&&t<DRILL[2][0]-.05){pose='sleep'}
  turtle({x:TUX,y,s:TUS,pose,rot,sx,sy});
}
function render(t){runItems(t);turtleR(t)}
window.BEATS={payoff:B3,outro:LP};
window.AUDIO={dur:DUR,seed:1065,sections:[[0,B3,'POP',.11,0,0],[B3,LP,'FC',.12,1,0],[LP,DUR,'MIN',.11,0,1]],ticks:[0.4,1.5]};
window.STRETCH=1.0;
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
