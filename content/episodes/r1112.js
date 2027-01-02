// Reel H112 (1112) — Feature / promo (promo: what homie is, both sides, private people only, free) · style E (app demo) · voiced. P25: "איזה כפתור אתם?". Slot 2027-01-02 13.
// Cover (white): "איזה כפתור / אתם?" + a building intercom with four name tags (מחפשים דירה / מחפשים חדר / משכירים דירה / מחפשים שותפים)
//   beside a drawn phone (demo) with the same four choices as tiles and a listing card for the lit one.
// Hook "ארבעה כפתורים. / אפליקציה אחת." while the finger taps a tile, the matching intercom button lights and buzzes, a new demo card lands
// -> prompt pill "שלחו לשכנים / שעוברים דירה." at 2.6 s, taps go on under it
// -> "שני הצדדים. / בלי מתווכים." all four buttons light, "מפרסמים: אנשים פרטיים" turns blue
// -> "ובחינם. / לכל הבניין." a "בחינם" stamp lands on the card, the buttons pulse -> endCard (1.4 s).
const DUR=13.4;
const COVER_END=0.4,P0=2.6,B2=6.6,B3=9.2,E0=12.0;
const SCENES=[['a',0,B2],['b',B2,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';

/* ---------- small static wordmark ---------- */
const mkWM=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return m};
at(mkWM(),0,E0,{anim:'none',fo:0});

/* ---------- layout ---------- */
const IX=78,IY=716,IW=404,IH=780;        // intercom (stage)
const ROWY=[330,440,550,660];            // button rows inside the intercom
const PHX=566,PHY=700,S=.85;             // phone (460 x 940) scaled
const SW=432,SH=912;                     // phone screen
const TILE=[[228,132],[16,132],[228,262],[16,262]];   // tile left/top in screen coords (RTL order)
const TW_=188,TH_=114;
const toStage=(x,y)=>[PHX+(14+x)*S,PHY+(14+y)*S];
const LAB=['מחפשים דירה','מחפשים חדר','משכירים דירה','מחפשים שותפים'];
const CARDS=[
  {t:'דירת 3 חדרים',s:'חיפה · כניסה בפברואר',c:'בלי תיווך',v:'sofa'},
  {t:'חדר בדירת שותפים',s:'ירושלים · 3 שותפים',c:'התאמה 86%',v:'bed'},
  {t:'המודעה שלכם · פורסמה',s:'דירת 2 חדרים · חולון',c:'עד 3 מודעות',v:'sofa'},
  {t:'חדר פנוי אצלנו',s:'באר שבע · מחפשים שותפים',c:'לייק הדדי · צ׳אט',v:'bed'}];
const N=(s)=>`<span style="direction:ltr;unicode-bidi:isolate">${s}</span>`;

/* ---------- intercom ---------- */
const intercomHTML=(lit,disp,buzz)=>`<div style="position:absolute;left:0;top:0;width:${IW}px;height:${IH}px;border-radius:40px;background:#F4F4F4;border:7px solid ${INK};box-sizing:border-box">
  <svg width="${IW}" height="300" style="position:absolute;left:0;top:0">
   <circle cx="${IW/2}" cy="62" r="22" fill="${INK}"/><circle cx="${IW/2}" cy="62" r="9" fill="#555"/>
   ${[0,1,2,3].map(r=>[0,1,2,3,4,5,6].map(c=>`<rect x="${IW/2-114+c*34}" y="${104+r*20}" width="24" height="9" rx="4.5" fill="${INK}"/>`).join('')).join('')}
   <g class="arcs" opacity="${buzz}">
    <path d="M${IW/2-150} 118 q-22 24 0 48" stroke="${BLUE}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M${IW/2-168} 104 q-36 38 0 76" stroke="${BLUE}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M${IW/2+150} 118 q22 24 0 48" stroke="${BLUE}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M${IW/2+168} 104 q36 38 0 76" stroke="${BLUE}" stroke-width="6" fill="none" stroke-linecap="round"/></g>
  </svg>
  <div style="position:absolute;left:40px;top:208px;width:${IW-94}px;height:86px;border-radius:16px;background:${INK};display:flex;align-items:center;justify-content:center">
   <div class="w" style="font:700 34px/1 R;color:#fff;direction:rtl">${disp}</div></div>
  ${ROWY.map((y,i)=>`<div class="row${i}" style="position:absolute;left:0;top:${y}px;width:${IW-14}px;height:92px">
   <div style="position:absolute;right:30px;top:6px;width:238px;height:80px;border-radius:16px;background:#fff;border:4px solid ${lit[i]?BLUE:INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center">
    <div class="w" style="font:700 ${i===3?27:30}px/1 R;color:${lit[i]?BL2:INK};direction:rtl">${LAB[i]}</div></div>
   <div class="btn" style="position:absolute;left:34px;top:6px;width:80px;height:80px;border-radius:40px;background:${lit[i]?BLUE:'#fff'};border:6px solid ${lit[i]?BLUE:INK};box-sizing:border-box;box-shadow:${lit[i]?`0 0 0 12px ${PALE}`:'none'}"></div></div>`).join('')}
</div>`;

/* ---------- phone ---------- */
const tickSVG=(s=20,c='#fff')=>`<svg width="${s}" height="${s}" viewBox="0 0 34 34" style="display:block"><path d="M6 18 L14 26 L28 9" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const statusBar=`<div class="w" style="position:absolute;left:34px;top:20px;font:700 22px/1 R;color:${INK};direction:ltr">9:41</div><div style="position:absolute;left:156px;top:14px;width:120px;height:32px;border-radius:16px;background:${INK}"></div>`;
const visual=(v)=>v==='sofa'
 ?`<svg width="${SW-32}" height="150" viewBox="0 0 400 150"><rect width="400" height="150" fill="${SOFT}"/>
   <rect x="250" y="22" width="100" height="84" rx="6" fill="#fff" stroke="${PALE}" stroke-width="7"/><path d="M300 22 V106 M250 64 H350" stroke="${PALE}" stroke-width="5"/>
   <rect x="40" y="82" width="170" height="52" rx="12" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="52" y="64" width="70" height="28" rx="10" fill="${PALE}" stroke="${INK}" stroke-width="4"/></svg>`
 :`<svg width="${SW-32}" height="150" viewBox="0 0 400 150"><rect width="400" height="150" fill="${SOFT}"/>
   <rect x="60" y="24" width="90" height="76" rx="6" fill="#fff" stroke="${PALE}" stroke-width="7"/><path d="M105 24 V100" stroke="${PALE}" stroke-width="5"/>
   <rect x="190" y="78" width="180" height="56" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="200" y="62" width="60" height="26" rx="10" fill="${BLUE}" stroke="${INK}" stroke-width="4"/></svg>`;
const screenHTML=(lit,card,priv,stamp)=>{const C=CARDS[card];return `${statusBar}
  <div class="w" style="position:absolute;right:28px;top:68px;font:600 38px/1 F;color:${INK}">מה מחפשים?</div>
  ${TILE.map(([x,y],i)=>`<div class="tl${i}" style="position:absolute;left:${x}px;top:${y}px;width:${TW_}px;height:${TH_}px;border-radius:24px;background:${lit[i]?BLUE:'#fff'};border:3px solid ${lit[i]?BLUE:PALE};box-sizing:border-box;display:flex;align-items:center;justify-content:center">
    <div class="w" style="font:700 ${i===3?21:24}px/1 R;color:${lit[i]?'#fff':INK};direction:rtl">${LAB[i]}</div></div>`).join('')}
  <div class="card" style="position:absolute;left:16px;top:400px;width:${SW-32}px;height:368px;border-radius:26px;border:3px solid ${PALE};background:#fff;overflow:hidden;box-sizing:border-box">
   ${visual(C.v)}
   <div class="w" style="position:absolute;right:20px;top:170px;font:600 31px/1 F;color:${INK}">${C.t}</div>
   <div class="w" style="position:absolute;right:20px;top:216px;font:500 22px/1 R;color:${MUTED}">${C.s}</div>
   <div style="position:absolute;right:20px;top:262px;height:46px;padding:0 18px;border-radius:23px;background:${SOFT};display:flex;align-items:center;gap:8px;direction:rtl">${tickSVG(20,BLUE)}<div class="w" style="font:700 22px/1 R;color:${BL2}">${C.c}</div></div>
   ${stamp?`<div class="stamp" style="position:absolute;left:150px;top:34px;width:150px;height:74px;border-radius:16px;border:6px solid ${BLUE};box-sizing:border-box;display:flex;align-items:center;justify-content:center;transform:rotate(-12deg);background:#fff"><div class="w" style="font:600 40px/1 F;color:${BLUE}">בחינם</div></div>`:''}
  </div>
  <div style="position:absolute;left:16px;top:786px;width:${SW-32}px;height:62px;border-radius:31px;background:${priv?BLUE:'#F4F4F4'};display:flex;align-items:center;justify-content:center;gap:10px;direction:rtl">
   ${priv?tickSVG(24):''}<div class="w" style="font:700 24px/1 R;color:${priv?'#fff':MUTED}">מפרסמים: אנשים פרטיים</div></div>
  <div style="position:absolute;left:186px;top:${SH-30}px;width:60px;height:8px;border-radius:4px;background:${INK}"></div>`};
const phoneShell=(inner)=>`<div style="position:absolute;left:0;top:0;width:460px;height:940px;border-radius:66px;background:${INK};box-shadow:0 30px 60px rgba(17,17,17,.16)">
  <div class="scr" style="position:absolute;left:14px;top:14px;width:${SW}px;height:${SH}px;border-radius:54px;background:#fff;overflow:hidden">${inner}</div></div>`;
const phoneBox=(inner)=>`<div style="position:absolute;left:0;top:0;width:460px;height:940px;transform:scale(${S});transform-origin:0 0">${phoneShell(inner)}</div>`;

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(392,'איזה כפתור','#111',116)}${hl(518,'אתם?',BLUE,116)}
  <div style="position:absolute;left:${IX}px;top:${IY}px;width:${IW}px;height:${IH}px">${intercomHTML([0,1,0,0],LAB[1],0)}</div>
  <div style="position:absolute;left:${PHX}px;top:${PHY}px;width:391px;height:799px">${phoneBox(screenHTML([0,1,0,0],1,false,false))}</div>
  <div class="w" style="position:absolute;left:0;top:1650px;width:1080px;text-align:center;font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים והדמויות לדוגמה.</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'איזה כפתור אתם?'};

bg('#fff',0,DUR);

/* ---------- live scene ---------- */
const ic=$(`left:${IX}px;top:${IY}px;width:${IW}px;height:${IH}px;z-index:4`,intercomHTML([0,0,0,0],'בחרו כפתור',0));
at(ic,COVER_END,E0,{anim:'none',fo:.2});
const phone=$(`left:${PHX}px;top:${PHY}px;width:391px;height:799px;z-index:5`,phoneBox(screenHTML([0,0,0,0],0,false,false)));
at(phone,COVER_END,E0,{anim:'none',fo:.2});
const scr=phone.querySelector('.scr');
const TAPS=[0.8,1.6,3.3,4.7];            // finger taps tile i
const ALL=B2+0.25,STAMP=B3+0.35;
const ALLT=[0,1,2,3].map(i=>ALL+i*.16);
TAPS.forEach(t=>{ev(t,'pin',.9);ev(t+.05,'dun',.5);ev(t+.25,'swish',.4)});
ALLT.forEach((t,i)=>ev(t,'ding',1+i*.1));
ev(STAMP,'thud',1.6);ev(STAMP+.05,'pop2',.7);
[0,1,2,3].forEach(i=>ev(B3+1.2+i*.2,'pop',.5));

/* finger */
const finger=$(`left:0;top:0;width:70px;height:70px;border-radius:35px;background:rgba(17,17,17,.26);border:4px solid #fff;box-shadow:0 4px 12px rgba(17,17,17,.2);display:none;z-index:12`);
const ripple=$(`left:0;top:0;width:70px;height:70px;border-radius:35px;border:5px solid ${BLUE};display:none;z-index:12`);
const tileC=i=>toStage(TILE[i][0]+TW_/2,TILE[i][1]+TH_/2);

/* ---------- captions (top) + the prompt ---------- */
caption(392,['ארבעה כפתורים.','אפליקציה אחת.'],COVER_END,P0,{say:'ארבעה כפתורים.',fs:108,cols:[INK,BLUE],fo:.12,sfx:'pop'});
const promptHTML=`<div style="position:absolute;left:60px;top:0;width:960px;height:236px;border-radius:62px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:26px;direction:rtl">
  <div style="flex:none;width:84px;height:84px;border-radius:42px;background:${BLUE};display:flex;align-items:center;justify-content:center">
    <svg width="46" height="46" viewBox="0 0 48 48"><path d="M6 24 L42 8 L32 42 L24 28 Z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg></div>
  <div class="w" style="font:600 90px/1.02 F;color:${INK};text-align:center;white-space:nowrap">שלחו לשכנים<br><span style="color:${BLUE}">שעוברים דירה.</span></div></div>`;
at($(`left:0;top:392px;width:1080px;height:236px;z-index:9`,promptHTML),P0,B2,{say:'תשלחו לשכנים שעוברים דירה.',dy:30,s0:.85,fo:.15,sfx:'pop2'});
window.PROMPT={t:2.6,text:'שלחו לשכנים שעוברים דירה.'};
caption(392,['שני הצדדים.','בלי מתווכים.'],B2,B3,{say:'ובלי מתווכים.',fs:112,cols:[INK,BLUE],fo:.12,sfx:'whoosh2'});
caption(392,['ובחינם.','לכל הבניין.'],B3,E0,{say:'ובחינם, לכל הבניין.',fs:112,cols:[INK,BLUE],fo:.12,sfx:'pop'});

/* ---------- brand ending (feature / promo: endCard, at most 1.5 s) ---------- */
endCard(E0,DUR,'דירות, חדרים ושותפים.');

/* ---------- footnote ---------- */
at($(`left:0;top:1650px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים והדמויות לדוגמה.</div>`),COVER_END,E0,{anim:'none',fo:0});

/* ---------- per-frame state ---------- */
let lastI='',lastP='';
function update(t){
  // which tile / button is lit, which card shows
  let cur=-1;TAPS.forEach((x,i)=>{if(t>=x)cur=i});
  const all=ALLT.map(x=>t>=x?1:0);
  const lit=[0,1,2,3].map(i=>(i===cur&&t<ALL)||all[i]?1:0);
  const card=Math.max(0,cur);const priv=t>=ALL;const stamp=t>=STAMP;
  // intercom display + buzz arcs
  let disp='בחרו כפתור';if(cur>=0)disp=LAB[cur];if(t>=ALL)disp='אנשים פרטיים';if(t>=STAMP)disp='בחינם';
  const lastTap=[...TAPS,...ALLT,STAMP].filter(x=>t>=x).pop();
  const buzz=lastTap!==undefined?Math.max(0,1-(t-lastTap)/.6)*(.5+.5*Math.abs(Math.sin((t-lastTap)*18))):0;
  const kI=lit.join('')+disp+(buzz>0?Math.round(buzz*8):0);
  if(kI!==lastI){ic.innerHTML=intercomHTML(lit,disp,buzz.toFixed(2));lastI=kI}
  // buttons pop when pressed / pulse at the end
  [0,1,2,3].forEach(i=>{const b=ic.querySelector(`.row${i} .btn`);
    const p=Math.max(Math.sin(seg(t,TAPS[i],.3)*Math.PI),Math.sin(seg(t,ALLT[i],.3)*Math.PI),Math.sin(seg(t,B3+1.2+i*.2,.3)*Math.PI));
    b.style.transform=`scale(${1-Math.sin(seg(t,TAPS[i],.15)*Math.PI)*.15+p*.12})`});
  ic.style.transform=`translateY(${Math.sin(t*1.9)*4}px) rotate(${Math.sin(t*1.3)*.6}deg)`;
  phone.style.transform=`translateY(${Math.sin(t*2.1+1)*5}px)`;
  // phone screen
  const kP=lit.join('')+card+(priv?'P':'')+(stamp?'S':'');
  if(kP!==lastP){scr.innerHTML=screenHTML(lit,card,priv,stamp);lastP=kP}
  const cd=scr.querySelector('.card');const ci=TAPS.findLastIndex?TAPS.findLastIndex(x=>t>=x):cur;
  const cq=cur>=0?outBack(seg(t,TAPS[cur]+.1,.35)):1;
  cd.style.transform=`translateY(${(1-cq)*60}px) scale(${.92+.08*cq})`;cd.style.opacity=clamp(.3+cq);
  const st=scr.querySelector('.stamp');if(st){const q=seg(t,STAMP,.25);st.style.transform=`rotate(-12deg) scale(${2.2-1.2*outCubic(q)})`;st.style.opacity=clamp(q*2)}
  // finger
  let f=null;
  for(let i=0;i<TAPS.length;i++){const tt=TAPS[i],[x,y]=tileC(i);
    const pt=i>0?TAPS[i-1]+.2:COVER_END,[px,py]=i>0?tileC(i-1):[x+90,y+260];
    if(t>=pt&&t<tt+.3&&(i===TAPS.length-1||t<TAPS[i+1])){const m=inOut(seg(t,Math.max(pt,tt-.5),Math.min(.5,tt-pt)));f={x:px+(x-px)*m,y:py+(y-py)*m,d:t>=tt&&t<tt+.15};break}}
  if(t>=TAPS[3]+.3)f=null;
  if(f){show(finger,true);finger.style.transform=`translate(${f.x-35}px,${f.y-35}px) scale(${f.d?.85:1})`}else show(finger,false);
  const rp=TAPS.find(tt=>t>=tt&&t<tt+.4);
  if(rp!==undefined){const i=TAPS.indexOf(rp),[x,y]=tileC(i);show(ripple,true);const q=seg(t,rp,.4);ripple.style.opacity=1-q;ripple.style.transform=`translate(${x-35}px,${y-35}px) scale(${1+q*1.4})`}else show(ripple,false);
}

function render(t){runItems(t);update(t);turtle(null)}
window.BEATS={payoff:B2,outro:E0};
window.AUDIO={dur:DUR,seed:1112,sections:[[0,B2,'CG',.2,0,1],[B2,DUR,'FC',.2,1,1]],ticks:[0.4,2.6]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
