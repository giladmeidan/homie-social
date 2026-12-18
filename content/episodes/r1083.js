// Reel H83 (1083) — Feature / promo (owner feature: exact count of who already applied) · style C · voiced. P12 "38 או 3, מהצד של מי שמפרסמים".
// Slot "2026-12-18 20" (Friday 20:00 → Feature / promo; rotation: owner feature).
// Cover (black): "חדר אחד מוצף. / והשני?" + two white demo listing cards of the same shared flat, side by side:
//   room 1 (bright photo, "כבר הגישו: 24", request chips flying in) and room 2 (a dim, crooked photo of a bare wall, "כבר הגישו: 0").
// Hook "אחד מתמלא. / השני? שקט." — requests keep flying into room 1 and its count climbs, room 2 stays at 0, its clock chip ticks
//   -> prompt "שלחו למי / שמפרסמים חדר." at 2.5 s
// -> white: "בהומי רואים / כמה הגישו." both count blocks light blue, "לכל מודעה בנפרד."
// -> "יודעים / איפה לשפר." room 2 lifts, a flash, its dim photo is swapped for a bright one, "+ תמונה חדשה", 0 -> 2 (demo)
//   + the prompt again -> endCard (1.4 s).
const DUR=13.7;
const COVER_END=0.4,P0=2.5,B2=5.6,B3=9.4,E0=12.3;
const SCENES=[['a',0,B2],['b',B2,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';

/* ---------- small static wordmark, frame 0 to the end (white on black, then ink on white) ---------- */
const mkWM=(fill)=>{const w=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  w.querySelector('svg').style.cssText='width:200px;height:auto;display:block';w.querySelectorAll('path').forEach(p=>p.setAttribute('fill',fill));return w};
at(mkWM('#fff'),0,B2,{anim:'none',fo:0});
at(mkWM(INK),B2,DUR,{anim:'none',fo:0});
const WM_COVER=WORDMARK.replace('<svg ','<svg style="width:200px;height:auto" ').replace('fill="#111111"','fill="#fff"');

/* ---------- geometry ---------- */
const PY=720,PH=580,CW=430;
const R1X=560,R2X=90;                       // room 1 right, room 2 left (RTL reading order)

/* ---------- listing photos ---------- */
const brightPhoto=(cls='')=>`<svg class="${cls}" width="382" height="250" viewBox="0 0 382 250">
  <rect width="382" height="250" rx="22" fill="${SOFT}"/><rect x="0" y="190" width="382" height="60" fill="#DCE6FB"/>
  <rect x="200" y="28" width="150" height="120" rx="10" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <path d="M275 28 V148 M200 88 H350" stroke="${INK}" stroke-width="4"/>
  <circle class="sun" cx="236" cy="60" r="20" fill="${BLUE}"/>
  <path d="M200 148 L128 250 H50 L134 148Z" fill="#fff" opacity=".75"/>
  <rect x="146" y="160" width="204" height="62" rx="14" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <rect x="288" y="140" width="62" height="38" rx="12" fill="${BLUE}" stroke="${INK}" stroke-width="5"/>
  <path d="M156 222 V242 M340 222 V242" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
  <path d="M54 204 H106 L98 246 H62Z" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <path d="M80 204 Q56 164 42 176 M80 204 Q82 154 92 142 M80 204 Q106 168 118 176" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>
  <ellipse cx="42" cy="174" rx="13" ry="8" fill="${BLUE}"/><ellipse cx="94" cy="140" rx="13" ry="8" fill="${BLUE}"/><ellipse cx="119" cy="174" rx="13" ry="8" fill="${BLUE}"/></svg>`;
const dimPhoto=()=>`<svg width="382" height="250" viewBox="0 0 382 250">
  <rect width="382" height="250" rx="22" fill="#9A9A9A"/>
  <g transform="rotate(-7 191 125)">
   <path d="M-20 196 L410 170 V280 H-20Z" fill="#7E7E7E"/>
   <path d="M190 -20 L196 182" stroke="#6E6E6E" stroke-width="5"/>
   <rect x="232" y="62" width="70" height="122" rx="4" fill="none" stroke="#5E5E5E" stroke-width="5"/><circle cx="244" cy="126" r="5" fill="#5E5E5E"/>
   <path d="M120 -10 V34" stroke="#5E5E5E" stroke-width="4"/><circle cx="120" cy="44" r="12" fill="#C8C8C8" stroke="#5E5E5E" stroke-width="4"/></g>
  <rect width="382" height="250" rx="22" fill="#000" opacity=".18"/></svg>`;

/* ---------- a listing card ---------- */
const cardHTML=(title,area,photo,num,numCol,age)=>`<div style="position:absolute;left:0;top:0;width:${CW}px;height:${PH}px;border-radius:36px;background:#fff;border:6px solid ${INK};box-sizing:border-box;direction:rtl">
  <div class="ph" style="position:absolute;left:18px;top:18px;width:382px;height:250px;overflow:hidden;border-radius:22px">${photo}</div>
  <div class="w" style="position:absolute;right:26px;top:286px;font:700 40px/1.1 R;color:${INK}">${title}</div>
  <div class="w" style="position:absolute;right:26px;top:340px;font:500 32px/1.1 R;color:${MUTED}">${area}</div>
  <div class="w age" style="position:absolute;left:22px;top:282px;padding:0 18px;height:48px;border-radius:24px;background:${SOFT};color:${INK};font:600 28px/48px R">${age}</div>
  <div class="cnt" style="position:absolute;left:18px;right:18px;top:410px;height:146px;border-radius:26px;border:5px solid transparent;box-sizing:border-box;background:#F4F4F4;display:flex;align-items:center;justify-content:space-between;padding:0 26px">
    <div class="w" style="font:600 38px/1.1 R;color:${INK}">כבר הגישו:</div>
    <div class="num w" style="font:700 92px/1 R;color:${numCol};direction:ltr">${num}</div></div></div>`;
const R1=()=>cardHTML('חדר 1 · מרפסת','דירת שותפים · רמת גן',brightPhoto(),24,BLUE,'פנוי');
const R2=()=>cardHTML('חדר 2','דירת שותפים · רמת גן',dimPhoto(),0,GREY,'פנוי');

/* request chip (a small person card) */
const reqChip=()=>`<div style="width:150px;height:64px;border-radius:32px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;gap:10px;padding:0 12px;direction:rtl">
  <svg width="38" height="38" viewBox="0 0 38 38"><circle cx="19" cy="19" r="19" fill="${BLUE}"/>${person(19,24,11,'#fff')}</svg>
  <div class="w" style="font:700 28px/1 R;color:${INK}">פנייה</div></div>`;

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const lab=(x,txt,c)=>`<div class="w" style="position:absolute;left:${x}px;top:${PY-62}px;width:${CW}px;text-align:center;font:700 40px/1 R;color:${c}">${txt}</div>`;
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  <div style="position:absolute;left:0;top:280px;width:1080px;display:flex;justify-content:center">${WM_COVER}</div>
  ${hl(400,'חדר אחד מוצף.','#fff',116)}${hl(528,'והשני?',BLUE,116)}
  <div style="position:absolute;left:${R1X}px;top:${PY}px">${R1()}</div>
  <div style="position:absolute;left:${R2X}px;top:${PY}px">${R2()}</div>
  <div style="position:absolute;left:${R1X+250}px;top:${PY-40}px;transform:rotate(-8deg)">${reqChip()}</div>
  <div style="position:absolute;left:${R1X+20}px;top:${PY-20}px;transform:rotate(6deg)">${reqChip()}</div>
  ${sub(1335,'כשמשכירים שני חדרים.',PALE)}`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'חדר אחד מוצף. והשני?'};

bg(INK,0,B2);
bg('#fff',B2,DUR);

/* ---------- live cards ---------- */
const c1=$(`left:${R1X}px;top:${PY}px;width:${CW}px;height:${PH}px;z-index:5`,R1());
const c2=$(`left:${R2X}px;top:${PY}px;width:${CW}px;height:${PH}px;z-index:5`,R2());
const n1=c1.querySelector('.num'),n2=c2.querySelector('.num'),k1=c1.querySelector('.cnt'),k2=c2.querySelector('.cnt'),age2=c2.querySelector('.age');
const sun1=c1.querySelector('.sun');
// count 1: 24 at the cover, +1 at each landing request
const LAND=[0.75,1.2,1.6,2.0,2.45,2.9,3.4,3.95,4.5,5.05];
LAND.forEach((a,i)=>ev(a,i%2?'pin':'pop',.4));
const c1At=t=>24+LAND.filter(a=>t>=a+.28).length+(t>=7.2?1:0)+(t>=8.4?1:0);
// room 2: a better photo at B3+0.6, then two requests (demo)
const NEWPH=B3+.7,R2L=[B3+1.55,B3+2.1];
ev(NEWPH,'ding',.9);R2L.forEach(a=>ev(a+.25,'pop2',.6));
const ph2=c2.querySelector('.ph');
const newPh=$(`left:0;top:0;width:382px;height:250px;opacity:0`,brightPhoto(),ph2);
const flash=$(`left:18px;top:18px;width:382px;height:250px;border-radius:22px;background:#fff;opacity:0;z-index:3`,'',c2);
const tagNew=$(`left:30px;top:30px;padding:0 20px;height:56px;border-radius:28px;background:${BLUE};color:#fff;font:700 30px/56px R;opacity:0;z-index:4`,'<span class="w">+ תמונה חדשה</span>',c2);
at(c1,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{
  n1.textContent=String(c1At(t));
  sun1.setAttribute('r',String(20+3*Math.sin(t*5)));
  const lastA=LAND.filter(a=>t>=a+.28).pop();const bump=lastA===undefined?0:1-seg(t,lastA+.28,.25);
  n1.style.transform=`scale(${1+.18*Math.max(0,bump)})`;
  const hi=t>=B2+.5&&t<B3;k1.style.borderColor=hi?BLUE:'transparent';k1.style.background=hi?SOFT:'#F4F4F4';
  const dim=seg(t,B3,.3);c1.style.opacity=String(1-.45*dim);
  c1.style.transform=`translateY(${Math.sin(t*3.1)*4}px)`}});
at(c2,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{
  const n=R2L.filter(a=>t>=a+.25).length;n2.textContent=String(n);n2.style.color=n?BLUE:GREY;
  const hi=t>=B2+.9&&t<B3||t>=R2L[0];k2.style.borderColor=hi?BLUE:'transparent';k2.style.background=hi?SOFT:'#F4F4F4';
  // the quiet card: a tiny shiver in the hook, lift in beat 3
  const lift=outCubic(seg(t,B3,.4));c2.style.transform=`translateY(${-30*lift}px) scale(${1+.04*lift}) rotate(${t<B2?Math.sin(t*2)*.6:0}deg)`;
  c2.style.boxShadow=lift>0?`0 0 0 ${8*lift}px ${BLUE}`:'none';c2.style.borderRadius='36px';
  const f=seg(t,NEWPH-.12,.12)*(1-seg(t,NEWPH,.35));flash.style.opacity=String(f);
  newPh.style.opacity=String(t>=NEWPH?1:0);
  const tg=seg(t,NEWPH+.15,.25);tagNew.style.opacity=String(clamp(tg*3));tagNew.style.transform=`scale(${.7+.3*outBack(tg)})`;
  age2.textContent=t<B2?'לפני שבועיים':'פנוי'}});
// flying request chips into room 1 (hook) and two into room 2 (beat 3)
const flyer=(a,x0,y0,x1,y1,rot)=>{const d=$(`left:0;top:0;z-index:8`,reqChip());at(d,a,a+.5,{anim:'none',fo:0,up:(l)=>{const k=inOut(seg(l,0,.32));
  const x=x0+(x1-x0)*k,y=y0+(y1-y0)*k-Math.sin(k*Math.PI)*120;d.style.opacity=String(1-seg(l,.3,.18));d.style.transform=`translate(${x}px,${y}px) rotate(${rot*(1-k)}deg) scale(${1-.35*k})`}})};
const rf=rng(1083);
LAND.forEach(a=>flyer(a,980+rf()*80,560+rf()*80,R1X+40,PY+440,-20+rf()*40));
R2L.forEach(a=>flyer(a,-160,600,R2X+40,PY+440,18));

/* ---------- hook ---------- */
caption(400,['אחד מתמלא.','השני? שקט.'],COVER_END,B2,{say:'אחד מתמלא.',fs:116,cols:['#fff',BLUE],fo:.15,sfx:'thud'});
at($(`left:0;top:1335px;width:1080px;z-index:9`,sub(0,'כשמשכירים שני חדרים.',PALE)),COVER_END,P0,{anim:'none',fo:.15});

/* ---------- the prompt (on screen at 2.5 s) ---------- */
const promptHTML=`<div style="position:absolute;left:100px;top:0;width:880px;height:200px;border-radius:56px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:30px;direction:rtl">
  <div style="width:80px;height:80px;flex:none;border-radius:40px;background:${BLUE};display:flex;align-items:center;justify-content:center">
    <svg width="44" height="44" viewBox="0 0 46 46"><path d="M40 6 L6 20 L19 25 L24 40 Z" fill="#fff"/><path d="M40 6 L19 25" stroke="${BLUE}" stroke-width="3"/></svg></div>
  <div class="w" style="font:600 90px/1.02 F;color:${INK};text-align:center">שלחו למי<br><span style="color:${BLUE}">שמפרסמים חדר.</span></div></div>`;
at($(`left:0;top:1360px;width:1080px;height:200px;z-index:9`,promptHTML),P0,B2,{say:'תשלחו למי שמפרסמים.',dy:40,s0:.85,fo:.2,sfx:'pop2'});
window.PROMPT={t:2.5,text:'שלחו למי שמפרסמים חדר.'};

/* ---------- beat 2: the count, on every listing ---------- */
caption(400,['בהומי רואים','כמה הגישו.'],B2,B3,{say:'בהומי רואים כמה הגישו.',fs:116,cols:[INK,BLUE],fo:.1,sfx:'whoosh2'});
at($(`left:0;top:1335px;width:1080px;z-index:9`,sub(0,'לכל מודעה בנפרד.')),B2+.6,B3,{anim:'up',dy:20,fo:.15});
ev(B2+.5,'ding',.7);ev(B2+.9,'ding',.7);

/* ---------- beat 3: you know which one needs work ---------- */
caption(400,['יודעים','איפה לשפר.'],B3,E0,{say:'יודעים איפה לשפר.',fs:116,cols:[INK,BLUE],fo:.15,sfx:'pop'});
at($(`left:0;top:1360px;width:1080px;height:200px;z-index:9`,promptHTML),11.3,E0,{anim:'up',dy:30,fo:.15,sfx:'pop2',v:.5});

/* ---------- brand ending (feature: endCard, at most 1.5 s) ---------- */
endCard(E0,DUR,'רואים כמה הגישו. בחינם.');

/* ---------- footnote ---------- */
const fn=$(`left:0;top:1640px;width:1080px;text-align:center;z-index:9`,`<div class="w fnt" style="font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים לדוגמה.</div>`);
at(fn,COVER_END,E0,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B2,outro:E0};
window.AUDIO={dur:DUR,seed:1083,sections:[[0,B2,'CG',.25,1,0],[B2,DUR,'DET',.26,1,1]],ticks:[0.4,2.5]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
