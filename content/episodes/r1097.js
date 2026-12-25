// Reel H97 (1097) — Feature / promo (owner feature: match score with the reasons) · style E (app demo) · voiced. P13: "מי מתאים לכיסא?". Slot 2026-12-25 20.
// Cover (black, white panel): "פנייה לחדר. / מתאים לכולם?" + the roommates' kitchen table from above (three chairs with a mug
//   and a question bubble each: מתי נכנסים? / ישנים מוקדם? / ואורחים?, the free chair pulled out with a blue "פנוי" tag)
//   beside a drawn phone with one request for the room (demo): a match ring and three reasons, all lit.
// Hook "לכל כיסא / שאלה." while the three bubbles pop one by one, the free chair rocks and the mugs steam
// -> prompt pill "שלחו לשותפים / שמשכירים חדר." at 3.0 s
// -> "בהומי, כל פנייה / עם הסיבות." each reason lights on the request, the matching bubble gets a blue tick and its mug hops
// -> "שלוש סיבות. / שלושה ״כן״." a heart flies from the table to the request (like), all three mugs hop
// -> endCard (1.4 s).
const DUR=13.4;
const COVER_END=0.4,P0=3.0,B2=5.4,B3=9.2,E0=12.0;
const SCENES=[['a',0,B2],['b',B2,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';

/* ---------- small static wordmark (ink copy for the white scene, white copy over the black cover) ---------- */
const mkWM=(white)=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:${white?71:70}`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
  if(white)m.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));return m};
at(mkWM(false),0,E0,{anim:'none',fo:0});
at(mkWM(true),0,COVER_END,{anim:'none',fo:0});

/* ---------- layout ---------- */
const TX=60,TY=820,TW=470,TH=560;       // table scene (svg)
const CX=235,CY=260,TR=122;              // table centre / radius (svg coords)
const PHX=572,PHY=740,S=.85;             // phone (460 x 940) scaled
const SW=432,SH=912;                     // phone screen
const CARD=176;                          // request card top (screen coords)
const ROWS=[150,234,318];                // reason rows inside the card
const HB=[68,CARD+414+36];               // heart button centre (screen coords)
const toStage=(x,y)=>[PHX+(14+x)*S,PHY+(14+y)*S];
const rad=a=>a*Math.PI/180;
const SEATS=[250,160,100];               // occupied chairs (deg, 0 = right, 90 = down)
const EMPTY=22;                          // the free seat (towards the phone)
const pol=(r,a)=>[CX+r*Math.cos(rad(a)),CY+r*Math.sin(rad(a))];
const Q=['מתי נכנסים?','ישנים מוקדם?','ואורחים?'];
const R=['תאריך כניסה','שעות שינה','אורחים'];
const BUB=[[96,778],[8,1028],[120,1336]];   // question bubbles (stage left, top)

/* ---------- table scene ---------- */
const chair=(cls,a,r,fill)=>{const [x,y]=pol(r,a);
  return `<g class="${cls}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a-90})">
    <rect x="-50" y="34" width="100" height="24" rx="10" fill="${INK}"/>
    <rect x="-44" y="-40" width="88" height="80" rx="18" fill="${fill}" stroke="${INK}" stroke-width="6"/></g>`};
const mug=(cls,a)=>{const [x,y]=pol(78,a);
  return `<g class="${cls}" data-x="${x.toFixed(1)}" data-y="${y.toFixed(1)}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
    <rect x="14" y="-7" width="16" height="14" rx="6" fill="none" stroke="${INK}" stroke-width="5"/>
    <circle r="20" fill="#fff" stroke="${INK}" stroke-width="5"/><circle r="12" fill="${INK}"/>
    <g class="stm"><path d="M-8 -30 q-6 -8 0 -16 t0 -16" stroke="${PALE}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M8 -30 q-6 -8 0 -16 t0 -16" stroke="${PALE}" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>`};
const tableSVG=()=>{const [ex,ey]=pol(78,EMPTY);
  return `<svg viewBox="0 0 ${TW} ${TH}" width="${TW}" height="${TH}" style="display:block;overflow:visible">
  ${SEATS.map((a,i)=>chair('c'+i,a,186,'#fff')).join('')}
  <g class="ce">${chair('cei',0,0,SOFT).replace(/translate\([^)]*\) rotate\([^)]*\)/,'')}</g>
  <circle cx="${CX}" cy="${CY}" r="${TR}" fill="#F4F4F4" stroke="${INK}" stroke-width="8"/>
  ${SEATS.map((a,i)=>mug('m'+i,i==1?150:a)).join('')}
  <circle class="spot" cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="22" fill="none" stroke="${BLUE}" stroke-width="5" stroke-dasharray="9 7"/>
  <g class="tag"><rect x="-74" y="-32" width="148" height="64" rx="32" fill="${BLUE}"/>
    <text x="0" y="13" text-anchor="middle" font-family="F" font-weight="600" font-size="40" fill="#fff">פנוי</text></g>
</svg>`};
const poseTable=(el,o)=>{const q=s=>el.querySelector(s);
  const [x,y]=pol(228,EMPTY);
  q('.ce').setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${EMPTY-90+(o.rock||0)})`);
  q('.tag').setAttribute('transform',`translate(${(x-44).toFixed(1)} ${(y-104).toFixed(1)}) rotate(${o.tagRot||0})`);
  el.querySelectorAll('.stm').forEach((s,i)=>{const ph=(o.steam||0)+i*.9;s.setAttribute('opacity',.35+.55*(Math.sin(ph)*.5+.5));s.setAttribute('transform',`translate(0 ${-(Math.sin(ph)*.5+.5)*6})`)});
  [0,1,2].forEach(i=>{const m=q('.m'+i),h=(o.hop&&o.hop[i])||0;
    m.setAttribute('transform',`translate(${m.dataset.x} ${(+m.dataset.y-h*26).toFixed(1)}) scale(${1+h*.18})`)})};
const FINAL={rock:-6,tagRot:-4,steam:1.2};

/* ---------- question bubbles (stage) ---------- */
const tickSVG=(s=20,c='#fff')=>`<svg width="${s}" height="${s}" viewBox="0 0 34 34" style="display:block"><path d="M6 18 L14 26 L28 9" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const bubHTML=(i,lit)=>`<div style="position:absolute;left:${BUB[i][0]}px;top:${BUB[i][1]}px;height:70px;padding:0 26px 0 ${lit?70:26}px;border-radius:35px;background:#fff;border:4px solid ${lit?BLUE:INK};box-sizing:border-box;display:flex;align-items:center;white-space:nowrap">
   <div class="w" style="font:700 32px/1 R;color:${INK};direction:rtl">${Q[i]}</div>
   ${lit?`<div style="position:absolute;left:12px;top:9px;width:44px;height:44px;border-radius:22px;background:${BLUE};display:flex;align-items:center;justify-content:center">${tickSVG(26)}</div>`:''}</div>`;

/* ---------- phone ---------- */
const heartSVG=(c,s=40)=>`<svg width="${s}" height="${s}" viewBox="-2 -6 48 52"><path d="M0 12 C0 -4 22 -4 22 10 C22 -4 44 -4 44 12 C44 28 22 38 22 42 C22 38 0 28 0 12Z" fill="${c}" stroke="${BLUE}" stroke-width="4"/></svg>`;
const ringSVG=(p)=>{const L=2*Math.PI*42;return `<svg width="104" height="104" viewBox="0 0 104 104"><circle cx="52" cy="52" r="42" fill="none" stroke="${SOFT}" stroke-width="12"/>
  <circle class="arc" cx="52" cy="52" r="42" fill="none" stroke="${BLUE}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${(L*p).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90 52 52)"/></svg>`};
const rowHTML=(i,lit)=>`<div class="r${i}" style="position:absolute;left:16px;top:${ROWS[i]}px;width:${SW-64}px;height:70px;border-radius:20px;background:${lit?SOFT:'#F4F4F4'};border:3px solid ${lit?BLUE:'#F4F4F4'};box-sizing:border-box">
   <div class="w" style="position:absolute;right:20px;top:18px;font:700 30px/1 R;color:${lit?BL2:MUTED}">${R[i]}</div>
   <div style="position:absolute;left:12px;top:10px;width:44px;height:44px;border-radius:22px;background:${lit?BLUE:'#fff'};border:3px solid ${lit?BLUE:PALE};box-sizing:border-box;display:flex;align-items:center;justify-content:center">
    ${lit?tickSVG(24):`<div style="font:700 26px/1 R;color:${GREY}">?</div>`}</div></div>`;
const statusBar=`<div class="w" style="position:absolute;left:34px;top:20px;font:700 22px/1 R;color:${INK};direction:ltr">9:41</div><div style="position:absolute;left:156px;top:14px;width:120px;height:32px;border-radius:16px;background:${INK}"></div>`;
const personSVG=`<svg width="50" height="50" viewBox="0 0 50 50"><circle cx="25" cy="17" r="10" fill="${BLUE}"/><path d="M6 48 Q6 30 25 30 Q44 30 44 48Z" fill="${BLUE}"/></svg>`;
const reqHTML=(lit,liked)=>`${statusBar}
  <div class="w" style="position:absolute;right:28px;top:70px;font:600 36px/1 F;color:${INK}">פניות לחדר</div>
  <div class="w" style="position:absolute;right:28px;top:118px;height:40px;padding:0 16px;border-radius:20px;background:${SOFT};color:${BL2};font:700 22px/40px R">חדר בדירת שותפים · גבעתיים</div>
  <div class="card" style="position:absolute;left:16px;top:${CARD}px;width:${SW-32}px;height:510px;border-radius:26px;border:3px solid ${PALE};background:#fff;overflow:hidden;box-sizing:border-box">
   <div style="position:absolute;right:18px;top:22px;width:84px;height:84px;border-radius:42px;background:${SOFT};display:flex;align-items:center;justify-content:center">${personSVG}</div>
   <div class="w" style="position:absolute;right:112px;top:32px;font:600 29px/1 F;color:${INK};white-space:nowrap">פנייה חדשה</div>
   <div class="w" style="position:absolute;right:112px;top:74px;font:500 23px/1 R;color:${MUTED};white-space:nowrap">לחדר הפנוי</div>
   <div class="ring" style="position:absolute;left:8px;top:18px;width:104px;height:104px;transform-origin:52px 52px;zoom:.86">${ringSVG(lit.filter(Boolean).length/3*.92+.06)}
     <div class="w" style="position:absolute;left:0;top:40px;width:104px;text-align:center;font:700 19px/1 R;color:${BL2}">התאמה</div></div>
   ${[0,1,2].map(i=>rowHTML(i,lit[i])).join('')}
   <div class="hb" style="position:absolute;left:16px;top:414px;width:72px;height:72px;border-radius:36px;border:3px solid ${BLUE};background:${liked?SOFT:'#fff'};display:flex;align-items:center;justify-content:center;transform-origin:50% 50%">${heartSVG(liked?BLUE:'#fff')}</div>
   <div style="position:absolute;right:20px;top:428px;width:180px;height:20px;border-radius:10px;background:${SOFT}"></div>
   <div style="position:absolute;right:20px;top:460px;width:120px;height:20px;border-radius:10px;background:#F4F4F4"></div></div>
  <div style="position:absolute;left:16px;top:${CARD+530}px;width:${SW-32}px;height:110px;border-radius:26px;border:3px solid ${SOFT};background:#fff;box-sizing:border-box">
   <div style="position:absolute;right:18px;top:18px;width:70px;height:70px;border-radius:35px;background:#F4F4F4"></div>
   <div style="position:absolute;right:104px;top:26px;width:170px;height:22px;border-radius:11px;background:${SOFT}"></div>
   <div style="position:absolute;right:104px;top:62px;width:110px;height:20px;border-radius:10px;background:#F4F4F4"></div></div>
  <div style="position:absolute;left:0;top:${SH-110}px;width:${SW}px;height:110px;border-top:3px solid ${SOFT};background:#fff"></div>
  <div style="position:absolute;left:186px;top:${SH-30}px;width:60px;height:8px;border-radius:4px;background:${INK}"></div>`;
const phoneShell=(inner)=>`<div style="position:absolute;left:0;top:0;width:460px;height:940px;border-radius:66px;background:${INK};box-shadow:0 30px 60px rgba(17,17,17,.16)">
  <div class="scr" style="position:absolute;left:14px;top:14px;width:${SW}px;height:${SH}px;border-radius:54px;background:#fff;overflow:hidden">${inner}</div></div>`;
const phoneBox=(inner)=>`<div style="position:absolute;left:0;top:0;width:460px;height:940px;transform:scale(${S});transform-origin:0 0">${phoneShell(inner)}</div>`;

/* ---------- COVER (black, white panel): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(392,'פנייה לחדר.','#fff',112)}${hl(514,'מתאים לכולם?',BLUE,112)}
  <div style="position:absolute;left:30px;top:${PHY-30}px;width:1020px;height:880px;border-radius:44px;background:#fff"></div>
  <div class="tb" style="position:absolute;left:${TX}px;top:${TY}px;width:${TW}px;height:${TH}px">${tableSVG()}</div>
  ${[0,1,2].map(i=>bubHTML(i,true)).join('')}
  <div style="position:absolute;left:${PHX}px;top:${PHY}px;width:391px;height:799px">${phoneBox(reqHTML([1,1,1],false))}</div>
  <div class="w" style="position:absolute;left:0;top:1650px;width:1080px;text-align:center;font:500 34px/1.2 R;color:#A8A8A8">הדגמה. הנתונים והדמויות לדוגמה.</div>`);
poseTable(cov.querySelector('.tb'),FINAL);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'פנייה לחדר. מתאים לכולם?'};

bg('#fff',0,DUR);

/* ---------- live scene ---------- */
const tb=$(`left:${TX}px;top:${TY}px;width:${TW}px;height:${TH}px;z-index:4`,tableSVG());
at(tb,COVER_END,E0,{anim:'none',fo:.2});
const phone=$(`left:${PHX}px;top:${PHY}px;width:391px;height:799px;z-index:5`,phoneBox(reqHTML([0,0,0],false)));
at(phone,COVER_END,E0,{anim:'none',fo:.2});
const scr=phone.querySelector('.scr');
const BQ=[0.55,1.05,1.55];               // bubbles pop in
const LIT=[6.1,6.85,7.6];                // reasons light (and the bubble gets its tick)
const HEART=9.75,LAND=10.35,ALL=10.55;
const bubs=[0,1,2].map(i=>{const el=$(`left:0;top:0;width:1080px;height:1920px;z-index:8;pointer-events:none`,bubHTML(i,false));
  at(el,BQ[i],LIT[i],{anim:'none',fo:0});return el});
const bubsL=[0,1,2].map(i=>{const el=$(`left:0;top:0;width:1080px;height:1920px;z-index:8;pointer-events:none`,bubHTML(i,true));
  at(el,LIT[i],E0,{anim:'none',fo:.2});return el});
const fh=$(`left:0;top:0;width:80px;height:80px;display:none;z-index:12`,heartSVG(BLUE,80));fh.dataset.d='block';

BQ.forEach(t=>ev(t,'msg',.8));
LIT.forEach(t=>{ev(t,'ding',1.0);ev(t+.05,'pop',.6)});
ev(COVER_END+.1,'thud',.6);ev(HEART,'whoosh',.8);ev(LAND,'pop2',.9);ev(ALL,'boing',.6);

/* ---------- captions (top) + the prompt ---------- */
caption(392,['לכל כיסא','שאלה.'],COVER_END,P0,{say:'לכל כיסא שאלה.',fs:112,cols:[INK,BLUE],fo:.12,sfx:'pop'});
const promptHTML=`<div style="position:absolute;left:60px;top:0;width:960px;height:236px;border-radius:62px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:26px;direction:rtl">
  <div style="flex:none;width:84px;height:84px;border-radius:42px;background:${BLUE};display:flex;align-items:center;justify-content:center">
    <svg width="46" height="46" viewBox="0 0 48 48"><path d="M6 24 L42 8 L32 42 L24 28 Z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg></div>
  <div class="w" style="font:600 90px/1.02 F;color:${INK};text-align:center;white-space:nowrap">שלחו לשותפים<br><span style="color:${BLUE}">שמשכירים חדר.</span></div></div>`;
at($(`left:0;top:392px;width:1080px;height:236px;z-index:9`,promptHTML),P0,B2,{say:'תשלחו לשותפים.',dy:30,s0:.85,fo:.15,sfx:'pop2'});
window.PROMPT={t:3.0,text:'שלחו לשותפים שמשכירים חדר.'};
caption(392,['בהומי, כל פנייה','עם הסיבות.'],B2,B3,{say:'בהומי, כל פנייה עם סיבות',fs:104,cols:[INK,BLUE],fo:.12,sfx:'whoosh2'});
caption(392,['שלוש סיבות.','שלושה ״כן״.'],B3,E0,{say:'שלוש סיבות, שלושה כן',fs:112,cols:[INK,BLUE],fo:.12,sfx:'pop'});

/* ---------- brand ending (feature / promo: endCard, at most 1.5 s) ---------- */
endCard(E0,DUR,'ציון התאמה, עם הסיבות.');

/* ---------- footnote ---------- */
at($(`left:0;top:1650px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים והדמויות לדוגמה.</div>`),COVER_END,E0,{anim:'none',fo:0});

/* ---------- per-frame state ---------- */
const arc=(a,b,q,lift)=>[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q-Math.sin(q*Math.PI)*lift];
let lastKey='';
function update(t){
  const hop=[0,1,2].map(i=>{const a=Math.sin(seg(t,LIT[i],.35)*Math.PI),b=Math.sin(seg(t,ALL+i*.08,.35)*Math.PI);return Math.max(a,b)});
  poseTable(tb,{rock:Math.sin(t*3.1)*9,tagRot:Math.sin(t*4.2)*8,steam:t*3.4,hop});
  tb.style.transform=`translateY(${Math.sin(t*1.9)*4}px)`;
  phone.style.transform=`translateY(${Math.sin(t*2.1+1)*5}px)`;
  // bubbles: pop in, then sway gently
  bubs.concat(bubsL).forEach((b,k)=>{const i=k%3,q=outBack(seg(t,BQ[i],.3));
    b.style.transformOrigin=`${BUB[i][0]+100}px ${BUB[i][1]+35}px`;
    b.style.transform=`translateY(${Math.sin(t*2.4+i*1.7)*5}px) scale(${k<3?.4+.6*q:1+Math.sin(seg(t,LIT[i],.3)*Math.PI)*.12})`});
  // phone content: rows light one by one, the heart turns blue when the like lands
  const lit=LIT.map(x=>t>=x?1:0),liked=t>=LAND;
  const key=lit.join('')+(liked?'L':'');
  if(key!==lastKey){scr.innerHTML=reqHTML(lit,liked);lastKey=key}
  // the ring breathes while it waits
  const ring=scr.querySelector('.ring');const nl=lit.reduce((a,b)=>a+b,0);
  ring.style.transform=`scale(${nl<3?1+Math.sin(t*5)*.04:1+Math.sin(seg(t,LIT[2],.4)*Math.PI)*.12})`;
  LIT.forEach((x,i)=>{const r=scr.querySelector('.r'+i);r.style.transform=`scale(${1+Math.sin(seg(t,x,.3)*Math.PI)*.05})`});
  scr.querySelector('.hb').style.transform=`scale(${1+Math.sin(seg(t,LAND,.35)*Math.PI)*.3})`;
  // the like: a heart flies from the table to the request
  const A=[TX+CX,TY+CY],B=toStage(HB[0],HB[1]);
  if(t>=HEART&&t<LAND+.05){show(fh,true);const q=seg(t,HEART,LAND-HEART);const [x,y]=arc(A,B,inOut(q),200);
    fh.style.opacity=1;fh.style.transform=`translate(${x-40}px,${y-40}px) scale(${.6+Math.sin(q*Math.PI)*.6})`}else show(fh,false);
}

function render(t){runItems(t);update(t);turtle(null)}
window.BEATS={payoff:B2,outro:E0};
window.AUDIO={dur:DUR,seed:1097,sections:[[0,B2,'DET',.22,0,1],[B2,DUR,'MIN',.24,1,1]],ticks:[0.4,3.0]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
