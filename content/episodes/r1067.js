// Reel H67 (1067) — Pick one · style B (kinetic type on black, white line-drawn cards) · voiced. C27: the one thing your room can't be without.
// Slot "2026-12-10 20" (Thursday 20:00 → Pick one).
// Cover (black): "בחדר שלכם. / בלי מה לא?" + four numbered white cards of the same bedroom, each with its thing drawn big
//   (1 ארון קיר / 2 מזגן / 3 חלון גדול / 4 שירותים צמודים).
// Hook "אחד יוצא. / מה חסר?" while a blue frame cycles the cards and, in the framed card, the thing flickers out to a dashed ghost
// (take it away) -> prompt pill "בלי מה לא? כתבו מספר." at 3.0 s, on screen to the brand ending
// -> one beat per card: the thing disappears and the room shows what is missing -> white brand ending.
const DUR=13.5;
const COVER_END=0.4,P0=3.0,B0=6.5,E0=12.7;
const BT=[B0,7.95,9.4,10.85,E0];           // beat starts (4 beats) and end
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;
const LINEC='#C9D3E2',GH='#AEB8C8';

/* ---------- small static wordmark (white on black), frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:282px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';wm.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- card scenes (viewBox 430 x 190, floor at y 180) ---------- */
const FLOOR=`<path d="M0 182 L430 182" stroke="${INK}" stroke-width="6"/>`;
const BED=(x,w)=>`<g class="bed"><rect x="${x}" y="128" width="${w}" height="44" rx="8" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <rect x="${x+8}" y="112" width="${Math.min(70,w*.34)}" height="22" rx="10" fill="${SOFT}" stroke="${INK}" stroke-width="4"/>
  <path d="M${x+w*.42} 128 L${x+w} 128 L${x+w} 150 L${x+w*.42} 150Z" fill="${BLUE}" stroke="${INK}" stroke-width="4"/>
  <path d="M${x+6} 172 L${x+6} 182 M${x+w-6} 172 L${x+w-6} 182" stroke="${INK}" stroke-width="5"/></g>`;
const ghost=(x,y,w,h,rx=8)=>`<rect class="gh" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="none" stroke="${GH}" stroke-width="4" stroke-dasharray="12 10" opacity="0"/>`;
const SHIRT=(x,y,s,fill)=>`<path d="M${x-30*s} ${y} L${x-12*s} ${y-8*s} Q${x} ${y+4*s} ${x+12*s} ${y-8*s} L${x+30*s} ${y} L${x+22*s} ${y+16*s} L${x+16*s} ${y+12*s} L${x+16*s} ${y+44*s} L${x-16*s} ${y+44*s} L${x-16*s} ${y+12*s} L${x-22*s} ${y+16*s}Z" fill="${fill}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;
const SC=[
 // 1 wall closet (right) + bed (left); without it: a chair with a growing pile of clothes
 ()=>`${FLOOR}${BED(24,190)}
  ${ghost(246,16,160,164)}
  <g class="ft"><rect x="246" y="16" width="160" height="164" rx="6" fill="#fff" stroke="${INK}" stroke-width="6"/>
    <rect x="254" y="24" width="72" height="148" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <g class="door"><rect x="326" y="24" width="72" height="148" fill="${SOFT}" stroke="${INK}" stroke-width="4"/><path d="M338 88 L338 116" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>
    <path d="M314 88 L314 116" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>
  <g class="cq" opacity="0"><path d="M290 182 L294 124 L362 124 L366 182 M294 124 L292 70 M362 124 L364 70" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>
    ${[0,1,2,3,4].map(i=>`<g class="pile p${i}">${SHIRT(328+(i%2?6:-6),112-i*14,1.05,i%2?BLUE:'#fff')}</g>`).join('')}</g>`,
 // 2 AC over the bed with blue airflow; without it: heat waves, a blue thermometer climbing, a small fan spinning
 ()=>`${FLOOR}${BED(70,290)}
  ${ghost(130,14,170,46)}
  <g class="ft"><rect x="130" y="14" width="170" height="46" rx="12" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <path d="M146 46 L284 46" stroke="${INK}" stroke-width="4"/><circle cx="282" cy="28" r="5" fill="${BLUE}"/>
    <g class="air">${[0,1,2].map(i=>`<path class="aw" d="M${158+i*52} 68 q10 12 0 24 q-10 12 0 24" stroke="${BLUE}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}</g></g>
  <g class="cq" opacity="0">
    <g class="heat">${[0,1,2].map(i=>`<path d="M${150+i*60} 108 q8 -10 0 -20 q-8 -10 0 -20" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/>`).join('')}</g>
    <rect x="370" y="20" width="28" height="120" rx="14" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="384" cy="150" r="22" fill="${BLUE}" stroke="${INK}" stroke-width="4"/>
    <rect class="merc" x="378" y="130" width="12" height="20" rx="6" fill="${BLUE}"/>
    <g transform="translate(36 120)"><path d="M0 62 L0 30" stroke="${INK}" stroke-width="5"/><path d="M-16 62 L16 62" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="0" cy="18" r="22" fill="#fff" stroke="${INK}" stroke-width="4"/><g class="fan">${[0,120,240].map(a=>`<path d="M0 0 Q12 -6 2 -18Z" fill="${BLUE}" transform="rotate(${a}) translate(0 0)"/>`).join('')}</g></g></g>`,
 // 3 big window with sun and a light patch; without it: a slit window, little light, the room goes dim
 ()=>`<rect class="patch" x="0" y="0" width="430" height="190" fill="none"/>
  <polygon class="lt" points="190,182 390,182 420,152 220,152" fill="${PALE}"/>
  ${FLOOR}${BED(14,150)}
  ${ghost(190,12,200,132)}
  <g class="ft"><rect x="190" y="12" width="200" height="132" fill="${SOFT}" stroke="${INK}" stroke-width="6"/>
    <g class="sun" data-c="330 60"><circle cx="330" cy="60" r="24" fill="${BLUE}"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M330 26 L330 16" stroke="${BLUE}" stroke-width="5" stroke-linecap="round" transform="rotate(${a} 330 60)"/>`).join('')}</g>
    <path d="M290 12 L290 144 M190 78 L390 78" stroke="${INK}" stroke-width="4"/></g>
  <g class="cq" opacity="0"><rect x="270" y="22" width="46" height="26" fill="${SOFT}" stroke="${INK}" stroke-width="5"/></g>
  <rect class="dim" x="0" y="0" width="430" height="190" fill="${INK}" opacity="0"/>`,
 // 4 en-suite door with a toilet sign + bed; without it: the door is a wall, three people queue with a towel and a 07:00 chip
 ()=>`${FLOOR}<g class="bd4">${BED(16,200)}</g>
  ${ghost(268,24,104,158,4)}
  <g class="ft"><rect x="268" y="24" width="104" height="158" fill="${INK}" stroke="${INK}" stroke-width="5"/>
    <g class="dr" data-c="372 100"><rect x="272" y="28" width="96" height="154" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="288" cy="108" r="6" fill="${INK}"/></g>
    <rect x="296" y="40" width="48" height="40" rx="8" fill="#fff" stroke="${INK}" stroke-width="3.5"/>
    <path d="M308 50 L332 50 L332 58 Q332 68 320 68 Q308 68 308 58Z M314 68 L314 74 L326 74 L326 68" fill="${BLUE}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/></g>
  <g class="cq" opacity="0">${[0,1,2].map(i=>`<g class="q q${i}"><g transform="translate(${70+i*80} 0)">${person(0,150,30,INK)}${i===0?`<path d="M-20 112 Q0 104 20 112 L18 140 L-18 140Z" fill="${BLUE}"/>`:''}</g></g>`).join('')}
    <g transform="translate(300 40)"><rect x="0" y="0" width="104" height="44" rx="22" fill="${BLUE}"/><text x="52" y="31" text-anchor="middle" font-family="R" font-weight="700" font-size="28" fill="#fff">07:00</text></g></g>`];

/* ---------- the four numbered cards (430 x 270), RTL: 1 top-right, 2 top-left, 3 bottom-right, 4 bottom-left ---------- */
const CW=430,CH=270,COLX=[560,90],ROWY=[660,950];
const POS=[[0,0],[1,0],[0,1],[1,1]].map(([c,r])=>({x:COLX[c],y:ROWY[r]}));
const OPTS=[
  {n:'1',label:'ארון קיר',l1:'בלי ארון.',sub:'הבגדים על הכיסא. כל השנה.',say:'בלי ארון.'},
  {n:'2',label:'מזגן',l1:'בלי מזגן.',sub:'אוגוסט. ומאוורר אחד.',say:'בלי מזגן.'},
  {n:'3',label:'חלון גדול',l1:'חלון קטן.',sub:'אור? רק בצהריים.',say:'חלון קטן.'},
  {n:'4',label:'שירותים צמודים',l1:'בלי שירותים.',sub:'תור בבוקר. במסדרון.',say:'בלי שירותים.'}];
const cardHTML=(o,i)=>{const p=POS[i];
  return `<div class="cd c${i}" style="position:absolute;left:${p.x}px;top:${p.y}px;width:${CW}px;height:${CH}px;transform-origin:50% 50%">
   <div class="fr" style="position:absolute;inset:0;border-radius:30px;background:#fff;border:5px solid #fff;box-sizing:border-box;overflow:hidden">
     <svg style="position:absolute;left:0;top:4px" width="420" height="186" viewBox="5 0 420 186" overflow="hidden">${SC[i]()}</svg>
     <div style="position:absolute;left:0;right:0;top:190px;height:70px;border-top:4px solid ${INK};display:flex;align-items:center;justify-content:flex-start;gap:14px;padding:0 16px;direction:rtl">
       <div style="width:52px;height:52px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 36px/52px R;flex:none">${o.n}</div>
       <div class="w" style="font:700 ${i===3?38:42}px/1 R;color:${INK};white-space:nowrap">${o.label}</div></div></div></div>`};
const sceneHTML=()=>OPTS.map(cardHTML).join('');

const ease=x=>1-Math.pow(1-clamp(x),3);
const SLOT=.6,H0=COVER_END+.1;
const rot=(g,a,c)=>g.setAttribute('transform',`rotate(${a.toFixed(2)} ${c||g.dataset.c})`);
function animate(root,t,act,cover){
  const q=(i,s)=>root.querySelector('.c'+i+' '+s),qa=(i,s)=>root.querySelectorAll('.c'+i+' '+s);
  // hook: a blue frame cycles the cards; the framed card's thing flickers out to a dashed ghost and back
  let hi=-1,hk=0;
  if(!cover&&act<0&&t>=H0&&t<B0){const s=Math.floor((t-H0)/SLOT);hi=s%4;hk=Math.sin(Math.PI*clamp((t-H0-s*SLOT)/SLOT))}
  for(let i=0;i<4;i++){
    const on=act===i;
    const gone=cover?0:(on?ease(seg(t,BT[i]+.12,.4)):(hi===i?.75*hk:0));     // how far the thing is taken away
    const cq=on?ease(seg(t,BT[i]+.35,.5)):0;                                  // what shows up instead
    const lt=on?t-BT[i]:0;
    q(i,'.ft').setAttribute('opacity',(1-gone).toFixed(3));
    q(i,'.gh').setAttribute('opacity',gone.toFixed(3));
    q(i,'.cq').setAttribute('opacity',cq.toFixed(3));
    if(i===0){ // closet door slides; clothes pile up on the chair
      q(0,'.door').setAttribute('transform',`translate(${cover?-40:(-36+30*Math.sin(t*2.4)).toFixed(1)} 0)`);
      qa(0,'.pile').forEach((g,j)=>{const k=on?outBack(seg(lt,.45+j*.2,.25)):0;g.setAttribute('opacity',on?clamp(k*2):0);g.setAttribute('transform',`translate(0 ${((1-k)*-60).toFixed(1)})`)})}
    if(i===1){ // airflow waves; without it the thermometer climbs and the fan spins
      qa(1,'.aw').forEach((p,j)=>p.setAttribute('transform',`translate(0 ${cover?0:(((t*1.8+j*.33)%1)*14).toFixed(1)})`));
      const m=on?ease(seg(lt,.4,.9)):0;const mh=20+100*m;const mm=q(1,'.merc');mm.setAttribute('y',(150-mh).toFixed(1));mm.setAttribute('height',mh.toFixed(1));
      q(1,'.fan').setAttribute('transform',`rotate(${(t*900)%360})`);
      q(1,'.heat').setAttribute('transform',`translate(0 ${(-((t*1.2)%1)*10).toFixed(1)})`)}
    if(i===2){ // the sun turns and the light patch breathes; without the window the patch shrinks and the room dims
      rot(q(2,'.sun'),cover?0:t*40);
      const lt2=on?ease(seg(lt,.2,.6)):0;q(2,'.lt').setAttribute('transform',`translate(300 166) scale(${(1-.8*lt2+(cover?0:.04*Math.sin(t*3))).toFixed(3)} 1) translate(-300 -166)`);
      q(2,'.dim').setAttribute('opacity',(.42*lt2).toFixed(3))}
    if(i===3){ // the door swings a little; without it: a queue slides in
      const dr=q(3,'.dr');dr.setAttribute('transform',`translate(372 100) scale(${cover?.55:(.62+.22*Math.sin(t*2.2)).toFixed(3)} 1) translate(-372 -100)`);
      q(3,'.bd4').setAttribute('opacity',(1-cq).toFixed(3));
      qa(3,'.q').forEach((g,j)=>{const k=on?ease(seg(lt,.4+j*.15,.35)):0;g.setAttribute('transform',`translate(${((1-k)*-260).toFixed(1)} ${on?(Math.abs(Math.sin((t+j*.3)*6))*-4).toFixed(1):0})`)})}
    // the card itself
    const c=root.querySelector('.c'+i);const kk=on?outBack(seg(t,BT[i],.35)):0;const fl=hi===i?1:0;
    c.style.transform=`scale(${1+.07*kk+.03*fl})`;c.style.opacity=act<0||on?1:.3;c.style.zIndex=on||fl?2:1;
    const fr=c.querySelector('.fr');fr.style.borderColor=on||fl?BLUE:'#fff';fr.style.borderWidth=on?'11px':(fl?'10px':'5px');
  }
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(400,'בחדר שלכם.','#fff',118)}${hl(528,'בלי מה לא?',BLUE,118)}${sceneHTML()}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'בחדר שלכם. בלי מה לא?'};

/* ---------- background ---------- */
bg(INK,0,E0);

/* ---------- the live scene (moving from the first frame after the cover) ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML());
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
ev(COVER_END+.05,'whoosh',.45);
for(let s=1;H0+s*SLOT<B0-.1;s++)ev(H0+s*SLOT,'pin',.16);
BT.slice(0,4).forEach((b,i)=>ev(b+.05,i%2?'swish':'whoosh2',.5));
[0,1,2,3,4].forEach(j=>ev(BT[0]+.45+j*.2,'pop',.22));
ev(BT[3]+.45,'thud',.35);

/* ---------- hook ---------- */
caption(400,['אחד יוצא.','מה חסר?'],COVER_END,B0,{say:'אחד יוצא. מה חסר?',fs:112,cols:['#fff',BLUE],fo:.1});

/* ---------- the prompt (by 3 s), under the cards, stays to the brand ending ---------- */
const promptHTML=`<div style="position:absolute;left:60px;top:0;width:960px;height:124px;border-radius:62px;background:#fff;box-sizing:border-box;display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:24px;font:600 90px/1 F;color:${INK}"><div>בלי מה לא?</div><div style="color:${BLUE}">כתבו מספר.</div></div></div>`;
const pr=$(`left:0;top:1254px;width:1080px;height:124px;z-index:9`,promptHTML);
at(pr,P0,E0,{say:'בלי מה לא? תכתבו מספר.',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-.9)/.4)*Math.PI)*.06:0;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:3.0,text:'בלי מה לא? כתבו מספר.'};

/* ---------- one beat per card ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(400,[o.l1],a+.05,b,{say:o.say,fs:112,c:i===3?BLUE:'#fff',fo:.08,sfx:i?'pop2':'pop',v:.7});
  at($(`left:0;top:540px;width:1080px;text-align:center;font:500 58px/1.1 R;color:${PALE}`,`<div class="w">${o.sub}</div>`),a+.35,b,{dy:20,fo:.08})});

/* ---------- brand ending ---------- */
bg('#fff',E0,DUR);
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1067,sections:[[0,B0,'POP',.13,1,0],[B0,BT[2],'MIN',.15,1,1],[BT[2],DUR,'CG',.15,0,1]],ticks:[0.4,3.0]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
