// Reel H57 (1057) — Pick one · style B (kinetic type on black, one big drawn shower) · voiced. C23: what matters most in the shower.
// Slot "2026-12-05 20" (Saturday 20:00 → Pick one).
// Cover (black): "מה הכי חשוב / במקלחת?" + one white tiled shower panel in its final state (strong jet, the window open with
//   steam going out, the glass door closed, steam rising) + four numbered chips (1 לחץ מים / 2 חלון / 3 מקלחון / 4 מים חמים מיד).
// The question stays as the hook (spoken) while the same shower switches mode with a blue frame cycling the chips
// (one object, four modes) -> prompt pill "רק אחד. כתבו מספר." at 3.0 s, on screen to the brand ending
// -> one beat per chip (it lifts with a blue frame, the shower plays that mode, the others dim) -> white brand ending.
const DUR=12.8;
const COVER_END=0.4,P0=3.0,B0=6.0,E0=12.0;
const BT=[B0,7.4,8.8,10.2,E0];           // beat starts (4 beats) and end
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;
const LINEC='#D6DEEA';

/* ---------- small static wordmark (white on black), frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:282px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';wm.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- the shower panel (900 x 380) ---------- */
const PX=90,PY=668,PW=900,PH=390;
const showerSVG=()=>`
  ${[60,120,180,240,300].map(y=>`<path d="M0 ${y} L900 ${y}" stroke="${LINEC}" stroke-width="3"/>`).join('')}
  ${[90,180,270,360,450,540,630,720,810].map(x=>`<path d="M${x} 0 L${x} 340" stroke="${LINEC}" stroke-width="3"/>`).join('')}
  <!-- window (left) -->
  <rect x="58" y="38" width="200" height="170" fill="${BLUE}"/>
  <g class="sky"><path d="M80 170 Q120 140 160 170 T240 170" stroke="#fff" stroke-width="6" fill="none"/><path d="M90 90 Q110 74 130 90 Q150 74 170 90" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></g>
  <g class="wpane" data-h="158"><rect x="58" y="38" width="100" height="170" fill="#fff" stroke="${INK}" stroke-width="6"/>
    <path d="M74 60 L98 84 M74 90 L118 134" stroke="${PALE}" stroke-width="5" stroke-linecap="round"/></g>
  <g class="wpane2" data-h="258"><rect x="158" y="38" width="100" height="170" fill="#fff" stroke="${INK}" stroke-width="6"/>
    <path d="M174 60 L198 84 M174 90 L218 134" stroke="${PALE}" stroke-width="5" stroke-linecap="round"/></g>
  <rect x="52" y="32" width="212" height="182" fill="none" stroke="${INK}" stroke-width="8"/>
  <path d="M44 216 L272 216" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
  <!-- pipe, shower head, mixer (right) -->
  <path d="M760 0 L760 60 Q760 78 742 78 L660 78" stroke="${INK}" stroke-width="14" fill="none" stroke-linecap="round"/>
  <path d="M600 96 L700 96 L682 70 L618 70 Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M600 98 L700 98" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
  <g class="jet"></g>
  <g class="steam"><path d="M590 250 Q570 220 590 190 Q610 160 590 130 M650 250 Q630 220 650 190 Q670 160 650 130 M710 250 Q690 220 710 190 Q730 160 710 130" stroke="#9FB0C8" stroke-width="10" fill="none" stroke-linecap="round"/></g>
  <circle cx="820" cy="190" r="26" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <g class="lever" data-c="820 190"><rect x="814" y="132" width="12" height="58" rx="6" fill="${INK}"/><circle cx="820" cy="130" r="12" fill="${BLUE}" stroke="${INK}" stroke-width="4"/></g>
  <!-- glass door -->
  <g class="glass"><rect x="408" y="44" width="150" height="296" fill="${BLUE}" fill-opacity=".10" stroke="${BLUE}" stroke-width="6"/>
    <path d="M430 90 L470 60 M430 150 L520 80 M450 330 L540 260" stroke="${BLUE}" stroke-width="4" stroke-linecap="round" opacity=".6"/>
    <circle cx="430" cy="196" r="8" fill="${BLUE}"/></g>
  <!-- floor and drain -->
  <rect x="0" y="340" width="900" height="50" fill="${SOFT}"/>
  <path d="M0 340 L900 340" stroke="${INK}" stroke-width="7"/>
  <ellipse cx="650" cy="362" rx="34" ry="9" fill="${INK}"/><g class="ripple"><ellipse cx="650" cy="362" rx="50" ry="13" fill="none" stroke="${BLUE}" stroke-width="4"/></g>`;

/* ---------- the four numbered chips (430 x 90), RTL: 1 top-right, 2 top-left, 3 bottom-right, 4 bottom-left ---------- */
const CW=430,CHH=92,COLX=[560,90],ROWY=[1078,1186];
const POS=[[0,0],[1,0],[0,1],[1,1]].map(([c,r])=>({x:COLX[c],y:ROWY[r]}));
const OPTS=[
  {n:'1',label:'לחץ מים',l1:'לחץ מים.',sub:'זרם, לא טפטוף.',say:'לחץ מים.'},
  {n:'2',label:'חלון',l1:'חלון.',sub:'האדים יוצאים החוצה.',say:'חלון.'},
  {n:'3',label:'מקלחון',l1:'מקלחון.',sub:'בלי וילון שנדבק.',say:'מקלחון.'},
  {n:'4',label:'מים חמים מיד',l1:'מים חמים.',sub:'מיד. בלי לחכות לדוד.',say:'מים חמים.'}];
const chipHTML=(o,i)=>{const p=POS[i];
  return `<div class="cd c${i}" style="position:absolute;left:${p.x}px;top:${p.y}px;width:${CW}px;height:${CHH}px;transform-origin:50% 50%;direction:rtl">
   <div class="fr" style="position:absolute;inset:0;border-radius:46px;background:#fff;border:5px solid #fff;box-sizing:border-box"></div>
   <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:flex-start;gap:18px;padding:0 22px;direction:rtl">
     <div style="width:58px;height:58px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 40px/58px R;flex:none">${o.n}</div>
     <div class="w" style="font:700 44px/1 R;color:${INK};white-space:nowrap">${o.label}</div></div></div>`};
const sceneHTML=()=>`<div class="pn" style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:34px;background:#fff;overflow:hidden">
   <svg style="position:absolute;left:0;top:0" width="${PW}" height="${PH}" viewBox="0 0 900 390">${showerSVG()}</svg></div>`+OPTS.map(chipHTML).join('');

const ease=x=>1-Math.pow(1-clamp(x),3);
const SLOT=.6,H0=COVER_END+.15;
function jetSVG(t,p,still){
  const n=3+Math.round(p*6),w=3+p*6,out=[];
  for(let i=0;i<n;i++){const u=n>1?i/(n-1):.5;const x0=608+u*84,x1=560+u*180;
    const len=p<.35?18:60+p*120,gap=p<.35?70:26;const off=still?i*13:-(t*(500+p*700))-i*37;
    out.push(`<path d="M${x0} 104 L${x1} 336" stroke="${BLUE}" stroke-width="${w.toFixed(1)}" stroke-linecap="round" stroke-dasharray="${len.toFixed(0)} ${gap}" stroke-dashoffset="${off.toFixed(0)}"/>`)}
  return out.join('')}
function animate(root,t,act,cover){
  const q=s=>root.querySelector(s);
  // which mode is showing: cover = everything at its best; hook = the blue frame cycles the four chips; beat = its own chip
  let hi=-1,k=1;
  if(!cover&&act<0&&t>=H0&&t<B0){const s=Math.floor((t-H0)/SLOT);hi=s%4;k=ease(seg(t,H0+s*SLOT,.3))}
  const mode=cover?-2:(act>=0?act:hi),mk=act>=0?ease(seg(t,BT[act],.5)):k;
  // 1 pressure
  let p=cover?1:.4+.06*Math.sin(t*5);if(mode===0)p=.25+.75*mk;
  q('.jet').innerHTML=jetSVG(t,p,cover);
  q('.ripple').setAttribute('transform',`translate(650 362) scale(${cover?1:.7+.3*((t*(1+p))%1)}) translate(-650 -362)`);
  q('.ripple').setAttribute('opacity',cover?1:1-((t*(1+p))%1));
  // 2 window opens, steam leaves through it
  let w=cover?1:0;if(mode===1)w=mk;
  [['.wpane',1],['.wpane2',-1]].forEach(([s,d])=>{const g=q(s),h=+g.dataset.h;g.setAttribute('transform',`translate(${h} 0) scale(${1-.82*w} 1) translate(${-h} 0)`)});
  // 3 the glass door slides shut
  let g=cover?1:0;if(mode===2)g=mk;
  q('.glass').setAttribute('transform',`translate(${(1-g)*-140} 0)`);q('.glass').setAttribute('opacity',.22+.78*g);
  // 4 hot at once: the lever turns, thick steam straight away
  let h=cover?1:.3;if(mode===3)h=.3+.7*mk;
  const lv=q('.lever');lv.setAttribute('transform',`rotate(${(cover||mode===3)?-50*(cover?1:mk):0} ${lv.dataset.c})`);
  {const st=q('.steam');const r=cover?.4:(t*.8)%1;const drift=-w*(cover?240:260*r);
   st.setAttribute('transform',`translate(${drift} ${-r*40})`);st.setAttribute('opacity',(.25+.75*h)*(cover?1:1-r*.6))}
  // chips: the blue frame cycles during the hook; on a beat the active chip lifts and the others dim
  OPTS.forEach((o,i)=>{const c=q('.c'+i);const on=act===i;const kk=on?outBack(seg(t,BT[i],.35)):0;const fl=hi===i?1:0;
    c.style.transform=`scale(${1+.07*kk+.04*fl})`;c.style.opacity=act<0||on?1:.3;c.style.zIndex=on?2:1;
    const fr=c.querySelector('.fr');fr.style.borderColor=on||fl?BLUE:'#fff';fr.style.borderWidth=on?'10px':(fl?'9px':'5px')});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(398,'מה הכי חשוב','#fff',116)}${hl(522,'במקלחת?',BLUE,116)}${sceneHTML()}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'מה הכי חשוב במקלחת?'};

/* ---------- background ---------- */
bg(INK,0,E0);

/* ---------- the live scene (moving from the first frame after the cover) ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML());
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
ev(COVER_END+.05,'whoosh',.45);
for(let s=1;H0+s*SLOT<B0-.1;s++)ev(H0+s*SLOT,'pin',.18);
BT.slice(0,4).forEach((b,i)=>ev(b+.05,i%2?'swish':'whoosh2',.5));
ev(BT[2]+.45,'thud',.4);

/* ---------- hook: the question stays, spoken ---------- */
caption(398,['מה הכי חשוב','במקלחת?'],COVER_END,B0,{say:'מה הכי חשוב במקלחת?',fs:108,cols:['#fff',BLUE],fo:.1});

/* ---------- the prompt (by 3 s), under the chips, stays to the brand ending ---------- */
const promptHTML=`<div style="position:absolute;left:60px;top:0;width:960px;height:124px;border-radius:62px;background:#fff;box-sizing:border-box;display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:24px;font:600 90px/1 F;color:${INK}"><div>רק אחד.</div><div style="color:${BLUE}">כתבו מספר.</div></div></div>`;
const pr=$(`left:0;top:1306px;width:1080px;height:124px;z-index:9`,promptHTML);
at(pr,P0,E0,{say:'רק אחד. תכתבו מספר.',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.0)/.4)*Math.PI)*.06:0;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:3.0,text:'רק אחד. כתבו מספר.'};

/* ---------- one beat per chip ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(398,[o.l1],a+.05,b,{say:o.say,fs:112,c:i===3?BLUE:'#fff',fo:.08,sfx:i?'pop2':'pop',v:.7});
  at($(`left:0;top:540px;width:1080px;text-align:center;font:500 58px/1.1 R;color:${PALE}`,`<div class="w">${o.sub}</div>`),a+.35,b,{dy:20,fo:.08})});

/* ---------- brand ending ---------- */
bg('#fff',E0,DUR);
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1057,sections:[[0,B0,'POP',.13,0,1],[B0,BT[2],'MIN',.15,1,0],[BT[2],DUR,'FC',.15,1,1]],ticks:[0.4,3.0]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
