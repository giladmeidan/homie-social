// Reel H69 (1069) — Feature / promo (owner feature) · style C · voiced. O14: "מנקים פעם אחת" (follow-up of H41). Slot 2026-12-11 20.
// Cover (black): "כל סיור, / עוד ספונג׳ה?" + "כשמשכירים חדר." + the owner's week as a strip of seven day cards (five viewings at five
//   different hours, four already ticked with a blue mop) over a top-down entrance floor: muddy footprints from the door,
//   the mop halfway through them with a wet blue sheen behind it, the bucket by the wall.
// Hook: "סיור נגמר? / מנקים שוב." — every visitor walks in a trail of footprints, the mop wipes it, another day gets a mop
//   -> prompt "שלחו למי שמנקים / לפני כל סיור." at 3.0 s
// -> white: "בהומי, בוחרים / שעה פנויה." the scattered hours fly into one evening card (18:00 / 18:30 / 19:00), one sweep of the
//    mop, the three slots fill "נקבע" while the floor stays clean
// -> "ערב אחד. / ניקיון אחד." the mop rests in the bucket, one mop on the card + the prompt again -> endCard (1.4 s).
const DUR=13.8;
const COVER_END=0.4,P0=3.0,B2=6.1,B3=9.6,E0=12.4;
const SCENES=[['a',0,B2],['b',B2,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';

/* ---------- small static wordmark, frame 0 to the end (white on black, ink on white) ---------- */
const smallWM=(fill)=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK.replace('fill="#111111"',`fill="${fill}"`));
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return m};
at(smallWM('#fff'),0,B2,{anim:'none',fo:0});
at(smallWM(INK),B2,DUR,{anim:'none',fo:0});

/* ---------- the week strip: seven day cards ---------- */
const SX=97,SY=745,CW=118,CH=140,GAP=10;
const DAYS=['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'];
const HRS={0:'18:00',1:'21:30',3:'07:30',4:'13:00',6:'10:00'};
const VDAYS=[0,1,3,4,6];                                   // the order the viewings come in
const cardX=i=>SX+(6-i)*(CW+GAP);                         // RTL: א׳ on the right
const mopIcon=(c,sz=44)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 44 44"><path d="M33 3 L21 27" stroke="${c}" stroke-width="5" stroke-linecap="round"/>
  <path d="M10 27 H31 L35 39 H6 Z" fill="${c}"/><path d="M10 39 V43 M16 39 V43 M22 39 V43 M28 39 V43 M33 39 V43" stroke="${c}" stroke-width="3" stroke-linecap="round"/></svg>`;
const dayCard=(i,dark,mop)=>`<div class="dc" data-i="${i}" style="position:absolute;left:${cardX(i)-SX}px;top:0;width:${CW}px;height:${CH}px;border-radius:24px;box-sizing:border-box;
  background:#fff;border:5px solid ${dark?'#fff':INK};direction:rtl">
  <div class="w" style="position:absolute;left:0;right:0;top:12px;text-align:center;font:700 36px/1 R;color:${INK}">${DAYS[i]}</div>
  <div class="w" style="position:absolute;left:0;right:0;top:56px;text-align:center;font:700 32px/1 R;color:${HRS[i]?BLUE:GREY};direction:ltr">${HRS[i]||'—'}</div>
  <div class="mop" style="position:absolute;left:${(CW-10-40)/2}px;top:88px;opacity:${mop?1:0}">${mopIcon(INK,40)}</div></div>`;
const stripHTML=(dark,nMops)=>`<div style="position:absolute;left:0;top:0;width:${7*CW+6*GAP}px;height:${CH}px">
  ${DAYS.map((d,i)=>dayCard(i,dark,VDAYS.indexOf(i)>-1&&VDAYS.indexOf(i)<nMops)).join('')}</div>`;

/* ---------- the entrance floor, top-down ---------- */
const FX=90,FY=905,FW=900,FH=460;
const DOORY=1040,DOORH=190;                                 // door gap in the right wall
let _fid=0;const floorHTML0=()=>{const id='tl'+(++_fid);return `<svg style="position:absolute;left:0;top:0" width="1080" height="1920" viewBox="0 0 1080 1920">
  <defs><pattern id="${id}" x="${FX}" y="${FY}" width="100" height="100" patternUnits="userSpaceOnUse"><rect width="100" height="100" fill="#fff"/><path d="M100 0 V100 H0" fill="none" stroke="#DCE6FB" stroke-width="3"/></pattern></defs>
  <rect x="${FX}" y="${FY}" width="${FW}" height="${FH}" rx="34" fill="url(#${id})"/>
  <path d="M${FX+FW} ${DOORY} V${FY+34} Q${FX+FW} ${FY} ${FX+FW-34} ${FY} H${FX+34} Q${FX} ${FY} ${FX} ${FY+34} V${FY+FH-34} Q${FX} ${FY+FH} ${FX+34} ${FY+FH} H${FX+FW-34} Q${FX+FW} ${FY+FH} ${FX+FW} ${FY+FH-34} V${DOORY+DOORH}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
  <rect x="${FX+FW-96}" y="${DOORY+20}" width="70" height="${DOORH-40}" rx="10" fill="${PALE}" stroke="${INK}" stroke-width="4"/>
  <path d="M${FX+FW-84} ${DOORY+40} V${DOORY+DOORH-40} M${FX+FW-61} ${DOORY+40} V${DOORY+DOORH-40} M${FX+FW-38} ${DOORY+40} V${DOORY+DOORH-40}" stroke="#fff" stroke-width="4"/>
  <circle cx="200" cy="1010" r="62" fill="#fff" stroke="${INK}" stroke-width="7"/><circle cx="200" cy="1010" r="46" fill="${BLUE}"/>
  <path d="M176 996 Q196 986 214 998" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
  <path d="M138 1010 Q200 930 262 1010" stroke="${INK}" stroke-width="5" fill="none"/></svg>`};
// the door leaf: a quarter swing from the hinge at the bottom of the gap
const doorLeaf=(ang)=>`<svg style="position:absolute;left:0;top:0" width="1080" height="1920" viewBox="0 0 1080 1920">
  <g transform="rotate(${-ang} ${FX+FW} ${DOORY+DOORH})"><rect x="${FX+FW-8}" y="${DOORY}" width="16" height="${DOORH}" rx="6" fill="${INK}"/></g>
  ${ang>4?`<path d="M${FX+FW} ${DOORY} A${DOORH} ${DOORH} 0 0 0 ${FX+FW-DOORH*Math.sin(ang*Math.PI/180)} ${DOORY+DOORH-DOORH*Math.cos(ang*Math.PI/180)}" fill="none" stroke="${PALE}" stroke-width="4" stroke-dasharray="10 10"/>`:''}</svg>`;
// footprints: a trail from the door to the left
const PR=[[820,1110],[748,1168],[676,1110],[604,1168],[532,1110],[460,1168],[388,1110],[316,1168]];
const printSVG=`<svg width="64" height="34" viewBox="0 0 64 34"><ellipse cx="22" cy="17" rx="20" ry="13" fill="${INK}"/><ellipse cx="51" cy="17" rx="10" ry="10" fill="${INK}"/></svg>`;
const prHTML=(x,y)=>`<div style="position:absolute;left:${x}px;top:${y}px;opacity:.82">${printSVG}</div>`;
// the mop, top-down: a head with a fringe and the handle leaning up-left
const mopHTML=`<svg width="200" height="320" viewBox="0 0 200 320"><path d="M120 236 L30 10" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
  <rect x="96" y="160" width="52" height="150" rx="16" fill="#fff" stroke="${INK}" stroke-width="7"/>
  <path d="M148 172 H172 M148 196 H176 M148 220 H172 M148 244 H178 M148 268 H172 M148 292 H174" stroke="${BLUE}" stroke-width="8" stroke-linecap="round"/></svg>`;
const MOPX0=230,MOPX1=840;                                   // mop head x along the trail (left -> door)
const mopLeft=x=>x-122;                                      // svg left so that the head sits at x
const sparkle=(x,y,s)=>`<svg style="position:absolute;left:${x-s}px;top:${y-s}px" width="${2*s}" height="${2*s}" viewBox="-10 -10 20 20"><path d="M0 -10 Q1 -1 10 0 Q1 1 0 10 Q-1 1 -10 0 Q-1 -1 0 -10Z" fill="${BLUE}"/></svg>`;

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const COVMOP=560;
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  <div style="position:absolute;left:0;top:280px;width:1080px;display:flex;justify-content:center">${WORDMARK.replace('fill="#111111"','fill="#fff"').replace('<svg ','<svg style="width:200px;height:auto" ')}</div>
  ${hl(400,'כל סיור,','#fff',118)}${hl(530,'עוד ספונג׳ה?',BLUE,118)}
  <div style="position:absolute;left:${SX}px;top:${SY}px">${stripHTML(true,4)}</div>
  ${floorHTML0()}${doorLeaf(38)}
  <div style="position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:.28"><div style="position:absolute;left:${MOPX0}px;top:1080px;width:${COVMOP-MOPX0+40}px;height:150px;border-radius:70px;background:${BLUE}"></div></div>
  ${PR.filter(([x])=>x>COVMOP+30).map(([x,y])=>prHTML(x,y)).join('')}
  <div style="position:absolute;left:${mopLeft(COVMOP)}px;top:${1140-235}px">${mopHTML}</div>
  ${sparkle(330,1100,22)}${sparkle(420,1210,16)}
  ${sub(1385,'כשמשכירים חדר.',PALE)}`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'כל סיור, עוד ספונג׳ה?'};

bg(INK,0,B2);bg('#fff',B2,DUR);

/* ---------- live floor ---------- */
at($(`left:0;top:0;width:1080px;height:1920px;z-index:2`,floorHTML0()),COVER_END,E0,{anim:'none',fo:0});

// the five visits of scene a: door, trail, mop, a mop on that day's card
const CYC=[0.45,1.55,2.65,3.75,4.85];
const SWEEP=.5,SWD=.42;
CYC.forEach((c,i)=>{ev(c,'swish',.45);ev(c+SWEEP,'whoosh',.55);ev(c+SWEEP+SWD,'ding',.55)});
const door=$(`left:0;top:0;width:1080px;height:1920px;z-index:4`);let doorLast='';
const DOORS=[...CYC,7.15,7.75,8.35];                         // scene b: one visitor per slot
at(door,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{let a=0;for(const d of DOORS){const k=t-d;if(k>=0&&k<.75)a=Math.max(a,Math.sin(Math.min(k/.75,1)*Math.PI)*62)}
  const s=doorLeaf(Math.round(a));if(s!==doorLast){door.innerHTML=s;doorLast=s}}});
// wet sheen behind the mop
const sheen=$(`left:${MOPX0}px;top:1080px;width:10px;height:150px;border-radius:70px;background:${BLUE};z-index:3`);
// footprints (one element per print, reused by every visit)
const prs=PR.map(([x,y])=>$(`left:${x}px;top:${y}px;width:64px;height:34px;z-index:5`,printSVG));
const mop=$(`left:0;top:${1140-235}px;width:200px;height:320px;z-index:7`,mopHTML);
// mop x over time (scene a: sweeps per visit; scene b: one sweep, then back to the bucket)
const mopX=t=>{
  if(t<B2){let x=MOPX0;for(const c of CYC){if(t>=c+SWEEP)x=MOPX0+(MOPX1-MOPX0)*inOut(seg(t,c+SWEEP,SWD));
      if(t>=c+SWEEP+SWD)x=MOPX1-(MOPX1-MOPX0)*outCubic(seg(t,c+SWEEP+SWD+.08,.35))}return x}
  const s=6.45;if(t<s)return MOPX0;const g=inOut(seg(t,s,.55));if(t<s+.55)return MOPX0+(MOPX1-MOPX0)*g;
  return MOPX1-(MOPX1-330)*outCubic(seg(t,7.1,.5))};
const visit=t=>{let v=-1;for(let i=0;i<CYC.length;i++)if(t>=CYC[i])v=i;return v};
at(mop,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const x=mopX(t);const rest=t>=7.6;
  const wob=Math.sin(t*26)*(rest?0:4);mop.style.left=`${mopLeft(x)}px`;
  mop.style.transform=`translateY(${wob}px)`}});
at(sheen,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{let w=0,o=0;
  const runs=t<B2?CYC.map(c=>c+SWEEP):[6.45];
  for(const r of runs){if(t>=r&&t<r+1.2){const sw=t<B2?SWD:.55;w=(MOPX1-MOPX0)*inOut(seg(t,r,sw));o=.3*(1-seg(t,r+sw,.6))}}
  sheen.style.width=`${w+60}px`;sheen.style.opacity=String(o)}});
prs.forEach((p,k)=>{const x=PR[k][0];
  at(p,COVER_END,B2,{anim:'none',fo:0,up:(l,t)=>{const v=visit(t);if(v<0){p.style.opacity='0';return}
    const c=CYC[v];const app=c+.06+k*.045;                    // walk in from the door, one print after another
    const mx=mopX(t);const swept=t>=c+SWEEP&&mx>=x-10;
    p.style.opacity=String(swept?0:.85*clamp((t-app)/.06));p.style.transform=`scale(${t<app+.12?1.15-.15*seg(t,app,.12):1})`}})});
// sparkles after a sweep
const SPK=[[330,1100,22],[470,1214,16],[640,1096,20],[760,1220,14]];
SPK.forEach(([x,y,s],k)=>{const e=$(`left:0;top:0;width:1080px;height:1920px;z-index:6`,sparkle(x,y,s));
  at(e,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{let o=0;
    const runs=t<B2?CYC.map(c=>c+SWEEP+SWD):[7.0];
    for(const r of runs){const kk=t-r-k*.06;if(kk>=0&&kk<(t<B2?.55:99))o=Math.max(o,t<B2?Math.sin(kk/.55*Math.PI):.6+.4*Math.sin(t*5+k))}
    e.style.opacity=String(o);e.style.transform=`rotate(${t*40}deg)`;e.style.transformOrigin=`${x}px ${y}px`}})});

/* ---------- the week strip (scene a) ---------- */
const strip=$(`left:${SX}px;top:${SY}px;width:${7*CW+6*GAP}px;height:${CH}px;z-index:8`,stripHTML(true,0));
const dcs=[...strip.querySelectorAll('.dc')];
at(strip,COVER_END,B2+.45,{anim:'none',fo:0,up:(l,t)=>{
  dcs.forEach((d,i)=>{const n=VDAYS.indexOf(i);const m=d.querySelector('.mop');
    const tm=n>-1?CYC[n]+SWEEP+SWD:99;const k=seg(t,tm,.25);
    m.style.opacity=String(clamp(k*3));m.style.transform=`scale(${k>0?outBack(k):0})`;
    const live=n>-1&&t>=CYC[n]&&t<tm+.25;d.style.borderColor=live?BLUE:'#fff';d.style.background=live?SOFT:'#fff';
    // scene b: the hours fly to one evening, the cards fade
    const f=seg(t,B2,.4);d.style.opacity=String(1-f);
    d.style.transform=`translate(${(cardX(2)-cardX(i))*inOut(f)}px,${-20*Math.sin(f*Math.PI)}px) scale(${1-.3*f})`})}});

/* ---------- hook ---------- */
caption(400,['סיור נגמר?','מנקים שוב.'],COVER_END,B2,{say:'סיור נגמר? מנקים',fs:118,cols:['#fff',BLUE],fo:.15,sfx:'thud'});
at($(`left:0;top:1385px;width:1080px;text-align:center;z-index:9`,`<div class="w" style="font:500 52px/1.2 R;color:${PALE}">כשמשכירים חדר.</div>`),COVER_END,P0,{anim:'none',fo:.15});

/* ---------- the prompt (on screen at 3.0 s) ---------- */
const promptHTML=(dark)=>`<div style="position:absolute;left:100px;top:0;width:880px;height:200px;border-radius:56px;background:${SOFT};border:5px solid ${dark?'#fff':INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:30px;direction:rtl">
  <div style="width:80px;height:80px;flex:none;border-radius:40px;background:${BLUE};display:flex;align-items:center;justify-content:center">
    <svg width="44" height="44" viewBox="0 0 46 46"><path d="M40 6 L6 20 L19 25 L24 40 Z" fill="#fff"/><path d="M40 6 L19 25" stroke="${BLUE}" stroke-width="3"/></svg></div>
  <div class="w" style="font:600 82px/1.04 F;color:${INK};text-align:center">שלחו למי שמנקים<br><span style="color:${BLUE}">לפני כל סיור.</span></div></div>`;
at($(`left:0;top:1395px;width:1080px;height:200px;z-index:9`,promptHTML(true)),P0,B2,{say:'תשלחו למי שמנקים',dy:40,s0:.85,fo:.2,sfx:'pop2'});
window.PROMPT={t:3.0,text:'שלחו למי שמנקים לפני כל סיור.'};

/* ---------- beat 2: on homie they pick a free slot (one evening) ---------- */
caption(400,['בהומי, בוחרים','שעה פנויה.'],B2,B3,{say:'בהומי בוחרים שעה פנויה',fs:118,cols:[INK,BLUE],fo:.1,sfx:'whoosh2'});
const SLOTS=['18:00','18:30','19:00'],FILL=[7.15,7.75,8.35];
FILL.forEach(f=>ev(f,'ding',1.0));
const eve=$(`left:${SX}px;top:${SY}px;width:${7*CW+6*GAP}px;height:${CH}px;z-index:8`,`
  <div style="position:absolute;left:0;top:0;width:100%;height:100%;border-radius:30px;border:6px solid ${INK};background:#fff;box-sizing:border-box;direction:rtl">
    <div class="w" style="position:absolute;right:34px;top:0;font:700 44px/${CH-12}px R;color:${INK}">ג׳ בערב</div>
    <div class="em" style="position:absolute;right:190px;top:44px;opacity:0">${mopIcon(BLUE,44)}</div>
    <div style="position:absolute;left:24px;top:30px;display:flex;gap:14px;direction:ltr">
      ${SLOTS.map(s=>`<div class="slot w" style="width:170px;height:70px;border-radius:20px;border:5px solid ${BLUE};color:${BL2};font:700 40px/60px R;text-align:center;box-sizing:border-box">${s}</div>`).join('')}</div></div>`);
const SL=[...eve.querySelectorAll('.slot')],em=eve.querySelector('.em');
at(eve,B2+.35,E0,{dy:30,s0:.85,fo:.2,sfx:'pop',up:(l,t)=>{
  SL.forEach((s,n)=>{const on=t>=FILL[n];s.style.background=on?BLUE:'#fff';s.style.color=on?'#fff':BL2;
    s.textContent=on?'נקבע':SLOTS[n];s.style.transform=`scale(${1+Math.sin(seg(t,FILL[n],.3)*Math.PI)*.14})`});
  const k=seg(t,B3+.3,.3);em.style.opacity=String(clamp(k*3));em.style.transform=`scale(${k>0?outBack(k):0})`}});
ev(B3+.3,'ding',.8);

/* ---------- beat 3: one evening, one clean ---------- */
caption(400,['ערב אחד.','ניקיון אחד.'],B3,E0,{say:'ערב אחד. ניקיון אחד.',fs:118,cols:[INK,BLUE],fo:.15,sfx:'pop'});
at($(`left:0;top:1395px;width:1080px;height:200px;z-index:9`,promptHTML(false)),10.7,E0,{anim:'up',dy:30,fo:.15,sfx:'pop2',v:.5});

/* ---------- brand ending (feature: endCard, at most 1.5 s) ---------- */
endCard(E0,DUR,'סיורים בשעות פנויות. בחינם.');

/* ---------- footnote ---------- */
at($(`left:0;top:1640px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים לדוגמה.</div>`),COVER_END,E0,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B2,outro:E0};
window.AUDIO={dur:DUR,seed:1069,sections:[[0,B2,'MIN',.25,0,1],[B2,DUR,'POP',.27,1,1]],ticks:[0.45,3.0]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
