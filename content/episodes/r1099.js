// Reel H99 (1099) — Pick one · style B (kinetic type + a drawn object already moving) · voiced. C30: the laundry is dry. How long does it stay on the rack?
// Slot "2026-12-26 20" (Saturday 20:00 → Pick one).
// Cover (black page, white panel): "הכביסה יבשה. / עדיין על המתלה?" + one living-room panel: a folding drying rack still hung with dry clothes,
//   a "יום 4" chip, an empty stool; four numbered chips (1 מקפלים מיד / 2 יום-יומיים / 3 עד שצריכים / 4 זה הארון).
// Hook "לובשים / ישר מהמתלה.": the day chip ticks 1→4 and every morning a hand comes in and takes the day's clothes straight off the rack
//   (the self-serve rack; new pattern) -> prompt pill "כמה זמן? מספר בתגובות." at 3.0 s, on screen to the brand ending -> one beat per answer -> white ending.
const DUR=13.4;
const COVER_END=0.4,P0=3.0,B0=4.8,E0=12.6;
const BT=[B0,6.75,8.7,10.65,E0];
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

/* ---------- the living room with the drying rack (900 x 396) ---------- */
const PX=90,PY=726,PW=900,PH=396,FL=330,RY=112;
const SHIRT=(x,y,s,fill)=>`<path d="M${x-30*s} ${y} L${x-12*s} ${y-8*s} Q${x} ${y+4*s} ${x+12*s} ${y-8*s} L${x+30*s} ${y} L${x+22*s} ${y+16*s} L${x+16*s} ${y+12*s} L${x+16*s} ${y+52*s} L${x-16*s} ${y+52*s} L${x-16*s} ${y+12*s} L${x-22*s} ${y+16*s}Z" fill="${fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
const ITEM={
  shirt:(c)=>SHIRT(0,10,1.05,c),
  towel:(c)=>`<rect x="-24" y="-2" width="48" height="84" rx="3" fill="${c}" stroke="${INK}" stroke-width="4"/><path d="M-24 66 H24" stroke="${c===BLUE?'#fff':BLUE}" stroke-width="5"/>`,
  sock:(c)=>`<path d="M-8 0 H10 V40 Q10 54 -4 54 L-20 54 Q-26 46 -14 42 L-8 40Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`,
  pants:(c)=>`<path d="M-24 0 H24 L22 92 H6 L0 26 L-6 92 H-22Z" fill="${c}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`};
const CL=[['shirt','#fff'],['sock',BLUE],['towel','#fff'],['shirt',BLUE],['pants','#fff'],['sock','#fff'],['shirt','#fff'],['towel',BLUE],['pants',BLUE]]
  .map(([k,c],i)=>({k,c,x:178+i*62}));
const SOCK=5;                    // the white sock (beat 3)
const HOOK_TAKE=[6,2,4,0];       // the hook: one thing a morning
const roomSVG=`
  <rect width="${PW}" height="${PH}" fill="#fff"/>
  <!-- window -->
  <rect x="40" y="40" width="96" height="150" fill="${SOFT}" stroke="${INK}" stroke-width="6"/><path d="M88 40 V190" stroke="${INK}" stroke-width="4"/>
  <!-- floor -->
  <rect y="${FL}" width="${PW}" height="${PH-FL}" fill="${SOFT}"/><path d="M0 ${FL} H${PW}" stroke="${INK}" stroke-width="7"/>
  <!-- the rack: two A-frames and two rails -->
  <path d="M160 ${RY+4} L122 ${FL} M160 ${RY+4} L198 ${FL} M700 ${RY+4} L662 ${FL} M700 ${RY+4} L738 ${FL} M138 252 H182 M678 252 H722" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M140 ${RY} H720" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
  <path d="M190 228 H670" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".5"/>
  ${CL.map((o,i)=>`<g class="it i${i}" transform="translate(${o.x} ${RY}) scale(1.35)">${ITEM[o.k](o.c)}</g>`).join('')}
  <!-- the stool and the folded pile -->
  <path d="M772 ${FL} V262 M862 ${FL} V262 M760 262 H874" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
  <g class="pile"></g>
  <!-- the hand (comes in from the right) -->
  <g class="hand" opacity="0"><rect x="34" y="-22" width="160" height="44" rx="12" fill="${BLUE}" stroke="${INK}" stroke-width="4"/>
    <path d="M36 -18 Q4 -26 -6 -10 Q-14 0 -6 10 Q4 24 36 18Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-4 -4 H16 M-2 6 H18" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`;
const pileSVG=n=>{let s='';for(let i=0;i<n;i++){const c=CL[i%9].c;s+=`<rect x="${774+(i%2?4:-2)}" y="${262-22*(i+1)}" width="86" height="20" rx="5" fill="${c}" stroke="${INK}" stroke-width="3"/>`}return s};

/* ---------- four numbered chips, RTL ---------- */
const CW=436,CHH=94,COLX=[554,90],ROWY=[1142,1246];
const OPTS=[
  {n:'1',label:'מקפלים מיד', l1:'מקפלים מיד.', sub:'ישר מהמתלה למגירה.',     say:'מקפלים מיד.'},
  {n:'2',label:'יום-יומיים', l1:'יום-יומיים.', sub:'ואז מקפלים. בערך.',      say:'יום יומיים.'},
  {n:'3',label:'עד שצריכים', l1:'עד שצריכים.', sub:'ואז מחפשים גרב.',        say:'עד שצריכים.'},
  {n:'4',label:'זה הארון',   l1:'זה הארון.',   sub:'לוקחים, לובשים, מחזירים.',say:'זה הארון.'}];
const chipHTML=(o,i)=>`<div class="c${i}" style="position:absolute;left:${COLX[i%2]}px;top:${ROWY[i>>1]}px;width:${CW}px;height:${CHH}px;border-radius:47px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;gap:18px;padding:0 15px;direction:rtl">
   <div class="nb" style="width:62px;height:62px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 42px/62px R;flex:none">${o.n}</div><div class="lb w" style="font:700 46px/1 R;color:${INK};white-space:nowrap">${o.label}</div></div>`;
const dayChip=`<div class="dc" style="position:absolute;left:${PX+330}px;top:${PY+22}px;width:210px;height:62px;border-radius:31px;background:${INK};display:flex;align-items:center;justify-content:center;gap:12px;direction:rtl;z-index:3">
   <svg width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="17" r="8" fill="#fff"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M17 2 V7" stroke="#fff" stroke-width="3.5" stroke-linecap="round" transform="rotate(${a} 17 17)"/>`).join('')}</svg><div class="dcn w" style="font:700 40px/1 R;color:#fff">יום 4</div></div>`;
const sceneHTML=()=>`<div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:32px;overflow:hidden;background:#fff;box-shadow:0 0 0 6px ${INK}">
   <svg style="position:absolute;left:0;top:0" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}">${roomSVG}</svg></div>`+dayChip+OPTS.map(chipHTML).join('');

const ease=x=>1-Math.pow(1-clamp(x),3);
const GT=[.55,1.45,2.35,3.25];   // hook: day 1..4, one grab each morning
const PILE=[818,240];         // where a folded thing lands (top of the pile, panel coords)
// one grab: the hand reaches an item, holds, pulls it out to the right. returns {hx,hy,ho,carry}
function grab(l,ix){
  const tx=CL[ix].x+10,ty=RY+46;
  if(l<0||l>.8)return {ho:0,carry:l>.8?2:0};
  const inK=ease(seg(l,0,.28)),outK=ease(seg(l,.4,.4));
  const hx=960+(tx-960)*inK+(980-tx)*outK, hy=150+(ty-150)*inK+(120-ty)*outK;
  return {hx,hy,ho:1,carry:l>=.36?1:0,tx,ty};
}
function setItem(q,i,dx,dy,o,r=0){const g=q('.i'+i);g.setAttribute('transform',`translate(${(CL[i].x+dx).toFixed(1)} ${(RY+dy).toFixed(1)}) rotate(${r.toFixed(1)}) scale(1.35)`);g.setAttribute('opacity',o)}
function animate(root,t,act,cover){
  const q=s=>root.querySelector(s);const l=act>=0?t-BT[act]:0;const pre=act<0;
  const hand=q('.hand');let H={ho:0};
  const sw=k=>cover?0:Math.sin(t*3+k*1.3)*3;     // dry clothes sway a little
  CL.forEach((o,i)=>setItem(q,i,0,0,1,sw(i)));
  let day='יום 4',pile=0;
  if(cover){HOOK_TAKE.forEach(i=>setItem(q,i,0,0,0))}
  else if(pre){
    let d=1;GT.forEach((g,j)=>{if(t>=g)d=j+1});day='יום '+d;
    HOOK_TAKE.forEach((ix,j)=>{const gl=t-GT[j];const r=grab(gl,ix);
      if(r.carry===2)setItem(q,ix,0,0,0);
      else if(r.carry===1){setItem(q,ix,r.hx-r.tx,r.hy-r.ty,1,-10)}
      if(r.ho)H=r});
    q('.dc').style.transform=`scale(${GT.some(g=>t>=g&&t-g<.22)?1.1:1})`;
  } else if(act===0){            // fold right away: everything flies to the stool, one by one
    day='יום 1';
    CL.forEach((o,i)=>{const k=ease(seg(l,.35+i*.11,.3));if(l>=.35+i*.11+.3){setItem(q,i,0,0,0);pile++}
      else if(k>0)setItem(q,i,(PILE[0]-o.x)*k,(PILE[1]-RY-pile*22)*k-Math.sin(Math.PI*k)*120,1,k*90)});
  } else if(act===1){            // a day or two: the chip flips to day 2, then about half gets folded
    day=l<.3?'יום 1':'יום 2';
    [0,1,2,3].forEach((i,j)=>{const s=.55+j*.16;const k=ease(seg(l,s,.3));if(l>=s+.3){setItem(q,i,0,0,0);pile++}
      else if(k>0)setItem(q,i,(PILE[0]-CL[i].x)*k,(PILE[1]-RY-pile*22)*k-Math.sin(Math.PI*k)*120,1,k*90)});
    q('.dc').style.transform=`scale(${l>.3&&l<.5?1.1:1})`;
  } else if(act===2){            // until you need something: day 6, a hand comes for one sock
    day='יום 6';[6,2].forEach(i=>setItem(q,i,0,0,0));
    const r=grab(l-.3,SOCK);if(r.carry===2)setItem(q,SOCK,0,0,0);else if(r.carry===1)setItem(q,SOCK,r.hx-r.tx,r.hy-r.ty,1,-10);if(r.ho)H=r;
  } else if(act===3){            // it is the closet: days roll on, a shirt goes out and comes back
    const d=Math.min(21,7+Math.floor(clamp(l/1.2)*14));day='יום '+d;
    const ix=3,tx=CL[ix].x+10,ty=RY+46;
    if(l>=.15&&l<.95){const r=grab(l-.15,ix);if(r.carry===2)setItem(q,ix,0,0,0);else if(r.carry===1)setItem(q,ix,r.hx-r.tx,r.hy-r.ty,1,-10);if(r.ho)H=r}
    else if(l>=.95&&l<1.6){const k=ease(seg(l,.95,.35)),b=ease(seg(l,1.35,.25));
      const hx=980+(tx-980)*k+(980-tx)*b,hy=120+(ty-120)*k+(150-ty)*b;H={hx,hy,ho:1};
      if(l<1.3)setItem(q,ix,hx-tx,hy-ty,1,-10*(1-k))}
    q('.dc').style.transform=`scale(${l<1.2?1+.06*Math.sin(l*30):1})`;
  }
  if(!pre)q('.dc').style.transform=q('.dc').style.transform||'scale(1)';
  q('.dcn').textContent=day;
  q('.pile').innerHTML=pileSVG(pile);
  hand.setAttribute('opacity',H.ho?1:0);if(H.ho)hand.setAttribute('transform',`translate(${H.hx.toFixed(1)} ${H.hy.toFixed(1)})`);
  /* chips */
  let hi=-1;if(!cover&&pre&&t>=P0&&t<B0)hi=Math.floor((t-P0)/.4)%4;
  OPTS.forEach((o,i)=>{const c=q('.c'+i),on=act===i,k=on?outBack(seg(l,0,.3)):0;
    c.style.transform=`scale(${1+.07*k+(hi===i?.04:0)})`;c.style.opacity=pre||on?1:.32;c.style.zIndex=on?2:1;
    c.style.background=on?BLUE:'#fff';c.style.borderColor=on||hi===i?BLUE:INK;c.querySelector('.lb').style.color=on?'#fff':INK;const nb=c.querySelector('.nb');nb.style.background=on?'#fff':BLUE;nb.style.color=on?BLUE:'#fff'});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (black page, white panel): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(392,'הכביסה יבשה.','#fff',112)}${hl(512,'עדיין על המתלה?',BLUE,108)}${sceneHTML()}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'הכביסה יבשה. עדיין על המתלה?'};

bg('#fff',0,E0);

/* ---------- the live scene ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML());
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
GT.forEach(x=>{ev(x,'pin',.45);ev(x+.42,'swish',.4)});
CL.forEach((o,i)=>ev(BT[0]+.35+i*.11+.28,'pop',.22));
[0,1,2,3].forEach(j=>ev(BT[1]+.55+j*.16+.28,'pop',.25));ev(BT[1]+.3,'pin',.4);
ev(BT[2]+.3+.4,'swish',.5);ev(BT[3]+.55,'swish',.45);ev(BT[3]+1.45,'thud',.45);

/* ---------- hook ---------- */
caption(408,['לובשים','ישר מהמתלה.'],COVER_END,B0,{say:'לובשים מהמתלה.',fs:118,cols:[INK,BLUE],fo:.1,v:.5});

/* ---------- the prompt (by 3 s), stays to the brand ending ---------- */
const pr=$(`left:0;top:1358px;width:1080px;height:130px;z-index:9`,`<div style="position:absolute;left:60px;top:0;width:960px;height:130px;border-radius:65px;background:${BLUE};display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:22px;font:600 92px/1 F;color:#fff"><div>כמה זמן?</div><div style="color:${PALE}">כתבו מספר.</div></div></div>`);
at(pr,P0,E0,{say:'אז כמה זמן?',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.2)/.4)*Math.PI)*.05:0;if(l>.4)pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:3.0,text:'כמה זמן? כתבו מספר.'};

/* ---------- one beat per answer ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(420,[o.l1],a+.05,b,{say:o.say,fs:128,c:INK,fo:.08,sfx:i?'pop2':'pop',v:.6});
  at($(`left:0;top:578px;width:1080px;text-align:center;font:500 62px/1.1 R;color:${INK}`,`<div class="w">${o.sub}</div>`),a+.6,b,{dy:20,fo:.08})});

/* ---------- brand ending ---------- */
bg('#fff',E0,DUR);
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1099,sections:[[0,B0,'MIN',.14,0,1],[B0,BT[2],'DET',.15,1,0],[BT[2],DUR,'CG',.15,1,1]],ticks:[0.4,3.0]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
