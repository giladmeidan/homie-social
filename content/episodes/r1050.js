// Reel H50 (1050) — Pick one · style C (clean editorial, white, thin lines) · voiced. C21: where the washing machine lives.
// Slot "2026-12-02 13" (Wednesday 13:00 → Pick one).
// Cover (white): "איפה מכונת / הכביסה אצלכם?" + four numbered cards, the same drawn machine in four places
//   (1 kitchen, under the counter / 2 service balcony, by the drying rack / 3 bathroom, on a shelf over the toilet / 4 none, the laundromat downstairs).
// Hook "כל דירה, / מקום אחר." while every drum spins and the machines shake -> prompt pill "איפה? מספר בתגובות." at 2.6 s,
// stays to the brand ending -> one beat per card (it lifts with a blue frame, the others dim) -> white brand ending.
const DUR=13.0;
const COVER_END=0.4,P0=2.2,B0=5.2,E0=12.2;
const BT=[B0,6.95,8.7,10.45,E0];          // beat starts (4 beats) and end
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C',LINEC='#D6DEEA';

/* ---------- small static wordmark (black on white), frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- a washing machine (w x h at x,y), drum spins via .drum ---------- */
const machine=(x,y,w,h,k,ajar)=>{const cx=x+w/2,cy=y+h*.58,r=Math.min(w,h)*.3;
  return `<g class="m m${k}">
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <path d="M${x} ${y+h*.2} L${x+w} ${y+h*.2}" stroke="${INK}" stroke-width="4"/>
  <circle cx="${x+w*.22}" cy="${y+h*.1}" r="${h*.045}" fill="${INK}"/><rect x="${x+w*.5}" y="${y+h*.065}" width="${w*.32}" height="${h*.07}" rx="3" fill="${SOFT}" stroke="${INK}" stroke-width="2.5"/>
  <circle cx="${cx}" cy="${cy}" r="${r+7}" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="${SOFT}"/>
  <g class="drum" data-c="${cx} ${cy}"><path d="M${cx-r*.7} ${cy} Q${cx-r*.2} ${cy-r*.75} ${cx+r*.35} ${cy-r*.45}" stroke="${BLUE}" stroke-width="${r*.32}" fill="none" stroke-linecap="round"/>
    <path d="M${cx+r*.6} ${cy+r*.15} Q${cx+r*.1} ${cy+r*.7} ${cx-r*.4} ${cy+r*.45}" stroke="${INK}" stroke-width="${r*.22}" fill="none" stroke-linecap="round"/></g>
  ${ajar?`<g class="door" data-c="${cx-r-7} ${cy}"><circle cx="${cx}" cy="${cy}" r="${r+7}" fill="none" stroke="${INK}" stroke-width="7"/></g>`:''}
  </g>`};

/* ---------- the four places (scene box 430 x 216) ---------- */
const sceneKitchen=()=>`
  <rect x="30" y="14" width="160" height="62" rx="6" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M110 14 L110 76" stroke="${INK}" stroke-width="3"/>
  <rect x="250" y="14" width="150" height="62" rx="6" fill="#fff" stroke="${INK}" stroke-width="4"/>
  <rect x="18" y="98" width="394" height="14" rx="3" fill="${INK}"/>
  <path d="M70 98 Q70 86 84 86 L150 86 Q164 86 164 98" fill="${SOFT}" stroke="${INK}" stroke-width="4"/>
  <path d="M117 86 L117 60 Q117 50 130 50 L144 50" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <rect x="30" y="112" width="200" height="104" rx="4" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M130 112 L130 216 M118 150 L118 176 M142 150 L142 176" stroke="${INK}" stroke-width="4"/>
  ${machine(258,112,124,104,0,true)}`;
const sceneBalcony=()=>`
  <path d="M10 208 L420 208" stroke="${INK}" stroke-width="6"/><path d="M10 120 L420 120" stroke="${INK}" stroke-width="5"/>
  ${[30,70,110,150,190,230].map(x=>`<path d="M${x} 120 L${x} 208" stroke="${INK}" stroke-width="3"/>`).join('')}
  <rect x="300" y="8" width="58" height="96" rx="26" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M329 104 L329 118" stroke="${INK}" stroke-width="4"/>
  <path d="M24 24 L236 24" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M24 24 L14 10 M236 24 L246 10" stroke="${INK}" stroke-width="4"/>
  <g class="sw sw0" data-c="70 24"><path d="M44 24 L96 24 L104 40 L92 46 L92 92 L48 92 L48 46 L36 40Z" fill="${BLUE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>
  <g class="sw sw1" data-c="150 24"><path d="M122 24 L178 24 L178 100 L122 100Z" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M122 46 L178 46" stroke="${INK}" stroke-width="3"/></g>
  <g class="sw sw2" data-c="214 24"><path d="M198 24 L230 24 L226 84 L202 84Z" fill="${INK}"/></g>
  ${machine(276,122,128,94,1,false)}`;
const sceneBath=()=>`
  ${[0,1,2,3].map(i=>`<path d="M10 ${54*i+20} L420 ${54*i+20}" stroke="${LINEC}" stroke-width="2"/>`).join('')}
  <rect x="124" y="112" width="182" height="12" rx="3" fill="${INK}"/><path d="M140 124 L150 140 M290 124 L280 140" stroke="${INK}" stroke-width="5"/>
  ${machine(150,6,130,106,2,false)}
  <rect x="180" y="146" width="70" height="30" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <path d="M164 176 L266 176 Q262 206 236 212 L194 212 Q168 206 164 176Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M60 60 Q60 40 80 40 M60 60 L60 210" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><rect x="52" y="120" width="16" height="50" rx="6" fill="${BLUE}" opacity=".9"/>`;
const sceneShop=()=>`
  <rect x="34" y="6" width="362" height="200" rx="8" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <rect x="34" y="6" width="362" height="44" rx="8" fill="${INK}"/>
  <text x="215" y="38" text-anchor="middle" direction="rtl" font-family="R" font-weight="700" font-size="30" fill="#fff">מכבסה · למטה</text>
  <rect x="50" y="62" width="330" height="128" rx="6" fill="${SOFT}" stroke="${INK}" stroke-width="3"/>
  ${[0,1,2].map(i=>machine(62+i*106,72,92,108,3+i,false)).join('')}`;
const PLACES=[sceneKitchen,sceneBalcony,sceneBath,sceneShop];

/* ---------- the four numbered cards (430 x 290), RTL: 1 top-right, 2 top-left, 3 bottom-right, 4 bottom-left ---------- */
const CW=430,CH=290,COLX=[560,90],ROWY=[660,970];
const POS=[[0,0],[1,0],[0,1],[1,1]].map(([c,r])=>({x:COLX[c],y:ROWY[r]}));
const OPTS=[
  {n:'1',label:'במטבח',l1:'במטבח.',sub:'מתחת לשיש. ליד הכלים.',say:'במטבח.'},
  {n:'2',label:'במרפסת שירות',l1:'במרפסת שירות.',sub:'ליד הדוד והמתלה.',say:'במרפסת שירות.'},
  {n:'3',label:'בשירותים',l1:'בשירותים.',sub:'על מדף. מעל האסלה.',say:'בשירותים.'},
  {n:'4',label:'אין. מכבסה למטה',l1:'אין מכונה.',sub:'יש מכבסה למטה.',say:'אין מכונה.'}];
const cardHTML=(o,i)=>{const p=POS[i];
  return `<div class="cd c${i}" style="position:absolute;left:${p.x}px;top:${p.y}px;width:${CW}px;height:${CH}px;transform-origin:50% 50%;direction:rtl">
   <div class="fr" style="position:absolute;inset:0;border-radius:30px;background:#fff;border:5px solid ${INK};box-sizing:border-box"></div>
   <svg style="position:absolute;left:0;top:8px" width="${CW}" height="216" viewBox="0 0 430 216">${PLACES[i]()}</svg>
   <div style="position:absolute;left:0;right:0;bottom:0;height:62px;border-top:4px solid ${INK};display:flex;align-items:center;justify-content:center;gap:14px;direction:rtl">
     <div style="width:50px;height:50px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 36px/50px R">${o.n}</div>
     <div class="w" style="font:700 ${o.label.length>10?36:40}px/1 R;color:${INK};white-space:nowrap">${o.label}</div></div></div>`};
const sceneHTML=()=>OPTS.map(cardHTML).join('');

function animate(root,t,act,cover){
  const q=s=>root.querySelector(s);
  // every drum spins, the active one faster; machines shake
  root.querySelectorAll('.m').forEach((m,k)=>{const ci=Math.min(k,3);
    const on=act<0||act===ci;
    const sp=cover?0:(act===ci?900:on?420:120);
    const d=m.querySelector('.drum');d.setAttribute('transform',`rotate(${(cover?30+k*70:t*sp+k*70)%360} ${d.dataset.c})`);
    const sh=cover?0:(act===ci?3:on?1.5:0);
    m.setAttribute('transform',`translate(${Math.sin(t*47+k)*sh} ${Math.cos(t*39+k*2)*sh*.6})`);
    const dr=m.querySelector('.door');
    if(dr){const a=cover?-18:-14-10*Math.abs(Math.sin(t*(act===0?6:3)));dr.setAttribute('transform',`rotate(${a} ${dr.dataset.c})`)}});
  // shirts sway on the rack
  root.querySelectorAll('.sw').forEach((g,k)=>{const a=cover?0:Math.sin(t*(act===1?5:2.4)+k)*(act===1?9:5);g.setAttribute('transform',`rotate(${a} ${g.dataset.c})`)});
  // cards
  let hi=-1;if(!cover&&act<0&&t>=P0&&t<B0)hi=Math.floor((t-P0)/.62)%4;
  OPTS.forEach((o,i)=>{const c=q('.c'+i);const on=act===i;const kk=on?outBack(seg(t,BT[i],.35)):0;const fl=hi===i?1:0;
    c.style.transform=`scale(${1+.06*kk+.03*fl})`;c.style.opacity=act<0||on?1:.3;c.style.zIndex=on?2:1;
    const fr=c.querySelector('.fr');fr.style.borderColor=on||fl?BLUE:INK;fr.style.borderWidth=on?'10px':(fl?'8px':'5px')});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(400,'איפה מכונת',INK,112)}${hl(526,'הכביסה אצלכם?',BLUE,112)}${sceneHTML()}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'איפה מכונת הכביסה אצלכם?'};

/* ---------- background ---------- */
bg('#fff',0,DUR);

/* ---------- the live scene (moving from the first frame after the cover) ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML());
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
ev(COVER_END+.05,'whoosh',.45);
BT.slice(0,4).forEach((b,i)=>ev(b+.05,i%2?'swish':'whoosh2',.5));

/* ---------- hook ---------- */
caption(400,['כל דירה,','מקום אחר.'],COVER_END,B0,{say:'בכל דירה, אחרת.',fs:104,cols:[INK,BLUE],fo:.1});

/* ---------- the prompt (by 3 s), under the cards, stays to the brand ending ---------- */
const promptHTML=`<div style="position:absolute;left:60px;top:0;width:960px;height:124px;border-radius:62px;background:${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:24px;font:600 90px/1 F;color:#fff"><div>איפה?</div><div style="color:${NAMEC}">מספר בתגובות.</div></div></div>`;
const pr=$(`left:0;top:1284px;width:1080px;height:124px;z-index:9`,promptHTML);
at(pr,P0,E0,{say:'איפה? מספר בתגובות.',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.1)/.4)*Math.PI)*.06:0;pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:2.2,text:'איפה? מספר בתגובות.'};

/* ---------- one beat per card ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(400,[o.l1],a+.05,b,{say:o.say,fs:112,c:i===3?BLUE:INK,fo:.08,sfx:i?'pop2':'pop',v:.7});
  at($(`left:0;top:540px;width:1080px;text-align:center;font:500 58px/1.1 R;color:${MUTED}`,`<div class="w">${o.sub}</div>`),a+.35,b,{dy:20,fo:.08})});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1050,sections:[[0,B0,'FC',.13,0,1],[B0,BT[2],'DET',.15,1,0],[BT[2],DUR,'CG',.15,1,1]],ticks:[0.4,2.2]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
