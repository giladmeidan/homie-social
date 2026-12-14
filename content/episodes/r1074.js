// Reel H74 (1074) — Pick one · style C (clean editorial, white, thin lines) · voiced. C29: the manual shutter is stuck halfway, what do you do?
// Slot "2026-12-14 13" (Monday 13:00 → Pick one).
// Cover (white): "התריס נתקע. / מה עושים?" + one line-drawn bedroom panel in its final state (the shutter stuck halfway and crooked,
//   the sun peeking under it, a blue light patch on the floor, the slack blue strap in a blue hand, the strap box on the wall, a bed)
//   and four numbered chips (1 כותבים לבעלים / 2 מפרקים לבד / 3 חיים עם זה / 4 סדין על החלון).
// Hook "מושכים. / לא זז." while the hand tugs the strap again and again and the shutter only shudders (the pull that does nothing)
// -> prompt pill "איך אצלכם? מספר בתגובות." at 2.8 s, on screen to the brand ending -> one beat per option on the same window -> white brand ending.
const DUR=13.9;
const COVER_END=0.4,P0=2.8,B0=4.6,E0=13.1;
const BT=[B0,6.75,8.9,11.0,E0];          // beat starts (4 beats) and end
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;
const LINEC='#C9D3E2';

/* ---------- small static wordmark (black on white), frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- the bedroom panel (900 x 390) ---------- */
const PX=90,PY=668,PW=900,PH=390;
const WX=360,WY=52,WW=260,WH=236;          // window opening
const STUCK=.5;                             // the shutter covers half the opening
const roomSVG=pf=>`
  <defs><clipPath id="${pf}win"><rect x="${WX}" y="${WY}" width="${WW}" height="${WH}"/></clipPath></defs>
  <rect x="0" y="0" width="900" height="390" fill="#fff"/>
  <!-- floor and the light patch -->
  <rect x="0" y="340" width="900" height="50" fill="${SOFT}"/>
  <path class="beam" d="M${WX+20} 342 L${WX+WW-20} 342 L${WX+WW+70} 388 L${WX-70} 388Z" fill="${BLUE}" opacity=".45"/>
  <path d="M0 340 L900 340" stroke="${INK}" stroke-width="7"/>
  <!-- the bed (left) -->
  <rect x="38" y="196" width="22" height="146" rx="6" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <rect x="50" y="262" width="250" height="52" rx="12" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <ellipse cx="104" cy="254" rx="40" ry="16" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <path d="M146 258 L296 258 L300 300 L146 300Z" fill="${BLUE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M286 314 L286 340 M68 314 L68 340" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <!-- option 1: the phone, over the bed -->
  <g class="ph" opacity="0"><g class="phs" data-c="150 160">
    <rect x="86" y="62" width="128" height="196" rx="18" fill="#fff" stroke="${INK}" stroke-width="6"/>
    <rect x="132" y="74" width="36" height="7" rx="3.5" fill="${INK}"/>
    <g class="msg" opacity="0"><rect x="96" y="104" width="108" height="64" rx="14" fill="${BLUE}"/>
      <text x="196" y="132" text-anchor="start" direction="rtl" font-family="R" font-weight="700" font-size="21" fill="#fff">התריס</text>
      <text x="196" y="157" text-anchor="start" direction="rtl" font-family="R" font-weight="700" font-size="21" fill="#fff">נתקע.</text></g>
    <g class="tick" opacity="0"><path d="M104 182 L111 189 L122 176 M116 189 L127 176" stroke="${BLUE}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g class="dots" opacity="0"><rect x="98" y="204" width="76" height="34" rx="17" fill="${SOFT}" stroke="${INK}" stroke-width="3"/>
      <circle class="d0" cx="118" cy="221" r="5" fill="${INK}"/><circle class="d1" cx="136" cy="221" r="5" fill="${INK}"/><circle class="d2" cx="154" cy="221" r="5" fill="${INK}"/></g>
  </g></g>
  <!-- the window: sky, sun, moon, skyline -->
  <g clip-path="url(#${pf}win)">
    <rect class="sky" x="${WX}" y="${WY}" width="${WW}" height="${WH}" fill="#fff"/>
    <g class="sun"><circle cx="0" cy="0" r="26" fill="${BLUE}"/>
      ${Array.from({length:8},(_,j)=>{const a=j*Math.PI/4;return `<path d="M${Math.cos(a)*36} ${Math.sin(a)*36} L${Math.cos(a)*48} ${Math.sin(a)*48}" stroke="${BLUE}" stroke-width="6" stroke-linecap="round"/>`}).join('')}</g>
    <g class="moon" opacity="0"><path d="M0 -24 A24 24 0 1 0 0 24 A18 18 0 1 1 0 -24Z" fill="${INK}"/></g>
    <path d="M${WX} ${WY+WH-26} L${WX+34} ${WY+WH-48} L${WX+70} ${WY+WH-32} L${WX+120} ${WY+WH-62} L${WX+170} ${WY+WH-36} L${WX+WW} ${WY+WH-54} L${WX+WW} ${WY+WH} L${WX} ${WY+WH}Z" fill="${INK}"/>
    <!-- the stuck shutter (crooked, moved by .sh) -->
    <g class="sh" data-c="${WX+WW/2} ${WY}"><g class="shm">
      <rect x="${WX-10}" y="${WY-WH}" width="${WW+20}" height="${WH}" fill="#DCE3EE"/>
      ${Array.from({length:16},(_,j)=>`<path d="M${WX-10} ${WY-WH+15*(j+1)-2} L${WX+WW+10} ${WY-WH+15*(j+1)-2}" stroke="${INK}" stroke-width="2.5"/>`).join('')}
      <path d="M${WX-10} ${WY-3} L${WX+WW+10} ${WY-3}" stroke="${INK}" stroke-width="8"/></g></g>
    <!-- option 4: the sheet over the lower half -->
    <g class="sheet" opacity="0"><g class="shs">
      <path d="M${WX-6} ${WY+WH*STUCK-6} L${WX+WW+6} ${WY+WH*STUCK-6} L${WX+WW+6} ${WY+WH+4} Q${WX+WW/2} ${WY+WH-8} ${WX-6} ${WY+WH+4}Z" fill="#fff" stroke="${INK}" stroke-width="4"/>
      <path d="M${WX+64} ${WY+WH*STUCK} Q${WX+56} ${WY+WH*.75} ${WX+68} ${WY+WH} M${WX+130} ${WY+WH*STUCK} Q${WX+138} ${WY+WH*.75} ${WX+128} ${WY+WH-6} M${WX+196} ${WY+WH*STUCK} Q${WX+188} ${WY+WH*.75} ${WX+200} ${WY+WH}" stroke="${LINEC}" stroke-width="4" fill="none"/></g></g>
  </g>
  <g class="clips" opacity="0"><rect x="${WX+14}" y="${WY+WH*STUCK-20}" width="18" height="34" rx="5" fill="${BLUE}" stroke="${INK}" stroke-width="3"/>
    <rect x="${WX+WW-32}" y="${WY+WH*STUCK-20}" width="18" height="34" rx="5" fill="${BLUE}" stroke="${INK}" stroke-width="3"/></g>
  <rect x="${WX}" y="${WY}" width="${WW}" height="${WH}" fill="none" stroke="${INK}" stroke-width="7"/>
  <rect x="${WX-12}" y="${WY-26}" width="${WW+24}" height="24" rx="5" fill="${INK}"/>
  <rect x="${WX-16}" y="${WY+WH}" width="${WW+32}" height="10" rx="3" fill="${INK}"/>
  <!-- the strap: from the shutter box down to the winder box on the wall, then down to the hand -->
  <path d="M${WX+WW+8} ${WY-14} L708 150" stroke="${BLUE}" stroke-width="8" stroke-linecap="round"/>
  <rect x="688" y="148" width="40" height="66" rx="7" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <g class="lid" data-c="688 181"><rect x="688" y="148" width="40" height="66" rx="7" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <circle cx="708" cy="160" r="4" fill="${INK}"/><circle cx="708" cy="202" r="4" fill="${INK}"/></g>
  <g class="scr" opacity="0"><rect x="-4" y="-12" width="8" height="18" rx="2" fill="${INK}"/><rect x="-9" y="-16" width="18" height="6" rx="3" fill="${INK}"/></g>
  <path class="strap" d="" stroke="${BLUE}" stroke-width="8" fill="none" stroke-linecap="round"/>
  <g class="hand"><path d="M-22 -14 Q-24 -28 -8 -30 L14 -30 Q26 -28 24 -12 L22 18 Q20 30 6 30 L-10 30 Q-22 28 -22 16Z" fill="${BLUE}" stroke="${INK}" stroke-width="4"/>
    <path d="M-22 -6 Q-36 -10 -34 4 Q-32 14 -20 12" fill="${BLUE}" stroke="${INK}" stroke-width="4"/>
    <path d="M-12 -4 L16 -4 M-12 8 L16 8" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>
  <!-- option 2: the screwdriver -->
  <g class="sd" opacity="0"><g class="sdr">
    <rect x="-9" y="-60" width="18" height="54" rx="7" fill="${BLUE}" stroke="${INK}" stroke-width="4"/>
    <rect x="-3" y="-8" width="6" height="40" fill="${INK}"/></g></g>`;

/* ---------- the four numbered chips (430 x 92), RTL: 1 top-right, 2 top-left, 3 bottom-right, 4 bottom-left ---------- */
const CW=430,CHH=92,COLX=[560,90],ROWY=[1078,1186];
const POS=[[0,0],[1,0],[0,1],[1,1]].map(([c,r])=>({x:COLX[c],y:ROWY[r]}));
const OPTS=[
  {n:'1',label:'כותבים לבעלים',l1:'שולחים הודעה.',sub:'לבעלי הדירה. ומחכים.',say:'שולחים הודעה.'},
  {n:'2',label:'מפרקים לבד',l1:'מפרקים לבד.',sub:'ובורג אחד נשאר בחוץ.',say:'מפרקים לבד.'},
  {n:'3',label:'חיים עם זה',l1:'חיים עם זה.',sub:'חצי אור. כל השנה.',say:'חיים עם זה.'},
  {n:'4',label:'סדין על החלון',l1:'סדין על החלון.',sub:'ושני אטבים. עובד.',say:'סדין על החלון.'}];
const chipHTML=(o,i)=>{const p=POS[i];
  return `<div class="cd c${i}" style="position:absolute;left:${p.x}px;top:${p.y}px;width:${CW}px;height:${CHH}px;transform-origin:50% 50%;direction:rtl">
   <div class="fr" style="position:absolute;inset:0;border-radius:46px;background:#fff;border:5px solid ${INK};box-sizing:border-box"></div>
   <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:flex-start;gap:16px;padding:0 20px;direction:rtl">
     <div style="width:58px;height:58px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 40px/58px R;flex:none">${o.n}</div>
     <div class="w" style="font:700 40px/1 R;color:${INK};white-space:nowrap">${o.label}</div></div></div>`};
const sceneHTML=pf=>`<div class="pn" style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:34px;background:#fff;border:5px solid ${INK};box-sizing:border-box;overflow:hidden">
   <svg style="position:absolute;left:-5px;top:-5px" width="${PW}" height="${PH}" viewBox="0 0 900 390">${roomSVG(pf)}</svg></div>`+OPTS.map(chipHTML).join('');

const ease=x=>1-Math.pow(1-clamp(x),3);
const PULL=.55,H0=COVER_END+.15;           // one tug every 0.55 s during the hook
const pullAt=(t,cover,act)=>{ // 0..1, how far the hand is pulled down
  if(cover)return .15;
  let t0=-1,n=0;
  if(act<0&&t>=H0&&t<B0){n=Math.floor((t-H0)/PULL);t0=H0+n*PULL}
  else if(act===2){const a=BT[2]+.25;if(t>=a&&t<a+PULL*2){n=Math.floor((t-a)/PULL);t0=a+n*PULL}} // one more try while living with it
  if(t0<0)return .15;
  const u=(t-t0)/PULL;return u<.35?.15+.85*ease(u/.35):1-.85*ease((u-.35)/.4)};
function animate(root,t,act,cover){
  const q=s=>root.querySelector(s);
  const pl=pullAt(t,cover,act);
  // the hand and the slack strap
  const hx=708,hy=262+pl*44;
  q('.hand').setAttribute('transform',`translate(${hx} ${hy.toFixed(1)}) rotate(${(-6+pl*4).toFixed(1)})`);
  const sag=(1-pl)*26;
  q('.strap').setAttribute('d',`M708 214 Q${(708+sag).toFixed(1)} ${(214+(hy-214)*.55).toFixed(1)} 708 ${(hy-26).toFixed(1)}`);
  // the shutter: stuck at half and crooked; a tug only makes it shudder a few pixels
  const shud=(!cover&&pl>.6)?Math.sin(t*60)*1.6+(pl-.6)*12:0;
  const tilt=-3.2+(act===1&&t>BT[1]+1.0?-2.2*ease(seg(t,BT[1]+1.0,.3)):0);
  q('.sh').setAttribute('transform',`translate(0 ${(WH*STUCK+shud).toFixed(1)}) rotate(${tilt.toFixed(2)} ${WX+WW/2} ${WY})`);
  // sky: the sun peeks under the shutter; while living with it, days go by (sun, moon, sun)
  let sx=WX+WW*.66,sy=WY+WH*.78,moon=0,skyDark=0;
  if(!cover&&act===2){const u=seg(t,BT[2]+.2,1.8);const ph=(u*2)%1;const day=Math.floor(u*2);
    sx=WX+WW*(1.1-ph*1.2);sy=WY+WH*(.95-Math.sin(ph*Math.PI)*.22);moon=day%2===1?1:0;skyDark=moon}
  q('.sun').setAttribute('transform',`translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${cover?0:(t*30).toFixed(1)})`);
  q('.sun').setAttribute('opacity',moon?0:1);
  q('.moon').setAttribute('transform',`translate(${sx.toFixed(1)} ${sy.toFixed(1)})`);q('.moon').setAttribute('opacity',moon);
  q('.sky').setAttribute('fill',skyDark?SOFT:'#fff');
  // option 1: the phone, the message, ✓✓, typing dots that never become an answer
  {const on=act===0;const k=on?outBack(seg(t,BT[0]+.1,.35)):0;
   q('.ph').setAttribute('opacity',on?clamp(seg(t,BT[0]+.1,.15)):0);
   q('.phs').setAttribute('transform',`translate(150 160) scale(${(.6+.4*k).toFixed(3)}) translate(-150 -160)`);
   q('.msg').setAttribute('opacity',on?clamp(seg(t,BT[0]+.4,.15)):0);
   q('.tick').setAttribute('opacity',on?clamp(seg(t,BT[0]+.75,.1)):0);
   q('.dots').setAttribute('opacity',on&&t>BT[0]+1.05?1:0);
   [0,1,2].forEach(j=>q('.d'+j).setAttribute('opacity',(.3+.7*(.5+.5*Math.sin(t*9-j*1.2))).toFixed(2)))}
  // option 2: the screwdriver turns, the lid swings open, one screw falls and stays on the floor
  {const on=act===1;q('.sd').setAttribute('opacity',on?clamp(seg(t,BT[1]+.1,.15)):0);
   q('.sd').setAttribute('transform',`translate(${on?746:746} ${on?(176-8*ease(seg(t,BT[1]+.1,.3))).toFixed(1):176})`);
   q('.sdr').setAttribute('transform',`rotate(${on?(Math.sin(t*16)*28).toFixed(1):0} 0 20) rotate(-58 0 20)`);
   const open=on?ease(seg(t,BT[1]+.55,.35)):0;
   q('.lid').setAttribute('transform',`rotate(${(-open*100).toFixed(1)} 688 181)`);
   let scr=0,yy=200,xx=716;
   if(on&&t>=BT[1]+.85){scr=1;const u=clamp((t-BT[1]-.85)/.45);yy=200+u*u*132;xx=716+u*30;if(u>=1){const b=clamp((t-BT[1]-1.3)/.25);yy=332-Math.sin(b*Math.PI)*10}}
   q('.scr').setAttribute('opacity',scr);q('.scr').setAttribute('transform',`translate(${xx.toFixed(1)} ${yy.toFixed(1)}) rotate(${scr?(80*clamp((t-BT[1]-.85)/.45)).toFixed(1):0})`)}
  // option 4: the sheet drops over the open half, two clips, the light patch goes out
  {const on=act===3;const k=on?ease(seg(t,BT[3]+.2,.4)):0;
   q('.sheet').setAttribute('opacity',on?1:0);
   q('.shs').setAttribute('transform',`translate(0 ${WY+WH*STUCK-6}) scale(1 ${Math.max(.001,k).toFixed(3)}) translate(0 ${-(WY+WH*STUCK-6)})`);
   q('.clips').setAttribute('opacity',on?clamp(seg(t,BT[3]+.6,.12)):0);
   const sway=on&&k>=1?Math.sin(t*3)*1.5:0;q('.sheet').style.transform='';
   q('.beam').setAttribute('opacity',(.45-(on?.4*k:0)+(act===2?.1*Math.sin(t*3):0)).toFixed(3));
   if(sway)q('.shs').setAttribute('transform',`translate(${sway.toFixed(2)} 0)`)}
  // chips: during the hook a blue frame steps through them (after the prompt); on a beat the active chip lifts and the others dim
  let hi=-1;if(!cover&&act<0&&t>=P0&&t<B0)hi=Math.floor((t-P0)/.45)%4;
  OPTS.forEach((o,i)=>{const c=q('.c'+i);const on=act===i;const kk=on?outBack(seg(t,BT[i],.35)):0;const fl=hi===i?1:0;
    c.style.transform=`scale(${1+.07*kk+.04*fl})`;c.style.opacity=act<0||on?1:.3;c.style.zIndex=on?2:1;
    const fr=c.querySelector('.fr');fr.style.borderColor=on||fl?BLUE:INK;fr.style.borderWidth=on?'10px':(fl?'9px':'5px')});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(400,'התריס נתקע.',INK,112)}${hl(526,'מה עושים?',BLUE,112)}${sceneHTML('cv')}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'התריס נתקע. מה עושים?'};

/* ---------- background ---------- */
bg('#fff',0,DUR);

/* ---------- the live scene (the hand starts tugging right after the cover) ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML('sc'));
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
ev(COVER_END+.05,'whoosh',.45);
for(let n=0;H0+n*PULL<B0-.2;n++)ev(H0+n*PULL+.18,n%2?'pin':'thud',n%2?.2:.28);
BT.slice(0,4).forEach((b,i)=>ev(b+.05,i%2?'swish':'whoosh2',.5));
ev(BT[0]+.78,'pin',.25);ev(BT[1]+1.3,'pin',.3);ev(BT[3]+.62,'thud',.3);

/* ---------- hook ---------- */
caption(400,['מושכים.','לא זז.'],COVER_END,B0,{say:'מושכים. לא זז.',fs:112,cols:[INK,BLUE],fo:.1});

/* ---------- the prompt (by 3 s), under the chips, stays to the brand ending ---------- */
const promptHTML=`<div style="position:absolute;left:60px;top:0;width:960px;height:120px;border-radius:60px;background:${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:18px;font:600 72px/1 F;color:#fff"><div>איך אצלכם?</div><div style="color:${NAMEC}">מספר בתגובות.</div></div></div>`;
const pr=$(`left:0;top:1298px;width:1080px;height:120px;z-index:9`,promptHTML);
at(pr,P0,E0,{say:'איך אצלכם?',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.3)/.4)*Math.PI)*.06:0;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:2.8,text:'איך אצלכם? מספר בתגובות.'};

/* ---------- one beat per option ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(400,[o.l1],a+.05,b,{say:o.say,fs:112,c:i===3?BLUE:INK,fo:.08,sfx:i?'pop2':'pop',v:.7});
  at($(`left:0;top:540px;width:1080px;text-align:center;font:500 58px/1.1 R;color:${MUTED}`,`<div class="w">${o.sub}</div>`),a+.35,b,{dy:20,fo:.08})});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1074,sections:[[0,B0,'DET',.13,0,1],[B0,BT[2],'MIN',.15,1,0],[BT[2],DUR,'FC',.15,1,1]],ticks:[0.4,2.8]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
