// Reel H84 (1084) — Feature / promo (promo: homie is for all of Israel, private people only, free for both sides) · style E · voiced. P18.
// Slot "2026-12-19 13" (Saturday 13:00 → Feature / promo; rotation: promo, since the last promo was H70 (12.12), seeker H72 (13.12), owner H83 (18.12)).
// Cover (white): "מחפשים דירה / מחוץ לתל אביב?" + a road signpost with four city arrows (חיפה / ירושלים / באר שבע / קריית שמונה,
//   חיפה lit blue) beside a drawn phone (demo) with the same four city chips and a listing in חיפה.
// Hook "לא רק / תל אביב." — the finger taps city after city, the listing swaps to each city and the matching arrow lights
//   -> prompt "שלחו למי שמחפשים / בצפון או בדרום." at 2.9 s
// -> "בכל הארץ. / בלי מתווכים." all four arrows light, the listing's "מפרסמים: אנשים פרטיים" line turns into a blue chip + "בלי תיווך"
// -> "ובחינם. / לשני הצדדים." a "בחינם" stamp lands on the listing, the second card turns into "יש לכם חדר? מפרסמים בחינם."
//   + the prompt again -> endCard (1.4 s).
const DUR=14.0;
const COVER_END=0.4,P0=2.9,B2=5.8,B3=9.6,E0=12.6;
const SCENES=[['a',0,B2],['b',B2,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';

/* ---------- small static wordmark, frame 0 to the end ---------- */
const mkWM=()=>{const w=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  w.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return w};
at(mkWM(),0,DUR,{anim:'none',fo:0});

/* ---------- geometry ---------- */
const SPX=60,SPY=700,SPW=480,SPH=660;      // signpost box
const PHX=580,PHY=690,S=.85;               // phone (460 x 940) scaled -> 391 x 799
const SW=432,SH=912;                       // phone screen
const CITIES=['חיפה','ירושלים','באר שבע','קריית שמונה'];
// city chips in the phone (screen coords, left/top/width), right-aligned in two rows
const CH=[[300,112,104],[150,112,138],[264,166,140],[62,166,190]];
const chipC=i=>[CH[i][0]+CH[i][2]/2,CH[i][1]+23];
const CARD=232;

/* ---------- signpost ---------- */
// arrow i: y, direction (1 = points right, -1 = points left)
const AR=[[40,1],[160,-1],[280,1],[400,-1]];
const AW=290,AHt=92,POLE=275;
const arrowSVG=(dir,fill)=>{const p=dir>0?`M6 6 H${AW-50} L${AW-6} ${AHt/2} L${AW-50} ${AHt-6} H6Z`:`M${AW-6} 6 H50 L6 ${AHt/2} L50 ${AHt-6} H${AW-6}Z`;
  return `<svg width="${AW}" height="${AHt}" viewBox="0 0 ${AW} ${AHt}" style="position:absolute;left:0;top:0"><path class="ab" d="${p}" fill="${fill}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/></svg>`};
const signHTML=(lit)=>`<div style="position:absolute;left:${POLE-16}px;top:0;width:32px;height:${SPH-40}px;border-radius:16px;background:${INK}"></div>
  <div style="position:absolute;left:${POLE-90}px;top:${SPH-56}px;width:180px;height:30px;border-radius:15px;background:${PALE}"></div>
  ${AR.map(([y,d],i)=>{const on=lit.includes(i);const x=d>0?POLE-50:POLE+50-AW;
    return `<div class="ar ar${i}" style="position:absolute;left:${x}px;top:${y}px;width:${AW}px;height:${AHt}px;transform-origin:${d>0?50:AW-50}px 46px">${arrowSVG(d,on?BLUE:'#fff')}
     <div class="w at" style="position:absolute;left:${d>0?12:58}px;top:0;width:${AW-70}px;height:${AHt}px;text-align:center;font:700 38px/${AHt}px R;white-space:nowrap;color:${on?'#fff':INK}">${CITIES[i]}</div></div>`}).join('')}`;
const paintSign=(el,lit)=>{AR.forEach((_,i)=>{const on=lit.includes(i);const a=el.querySelector('.ar'+i);
  a.querySelector('.ab').setAttribute('fill',on?BLUE:'#fff');a.querySelector('.at').style.color=on?'#fff':INK})};

/* ---------- phone ---------- */
const tick=(s=20,c='#fff')=>`<svg width="${s}" height="${s}" viewBox="0 0 34 34" style="vertical-align:middle"><path d="M6 18 L14 26 L28 9" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// the view through the listing's window, one per city (svg fragment inside the window 232..352 x 26..122)
const VIEW=[
  `<rect x="232" y="26" width="120" height="96" fill="#DCE6FB"/><path d="M232 96 Q262 84 292 96 T352 96 V122 H232Z" fill="${BLUE}"/><path d="M232 80 Q270 40 330 70 L352 76 V96 H232Z" fill="#fff" stroke="${INK}" stroke-width="3"/>`,
  `<rect x="232" y="26" width="120" height="96" fill="#DCE6FB"/><path d="M240 122 V72 Q260 52 280 72 V122 M292 122 V64 Q314 40 336 64 V122" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="330" cy="44" r="10" fill="${BLUE}"/>`,
  `<rect x="232" y="26" width="120" height="96" fill="#DCE6FB"/><circle cx="300" cy="58" r="22" fill="${BLUE}"/><path d="M232 104 Q280 88 352 102 V122 H232Z" fill="#fff" stroke="${INK}" stroke-width="3"/>`,
  `<rect x="232" y="26" width="120" height="96" fill="#DCE6FB"/><path d="M232 110 L262 62 L286 92 L316 50 L352 104 V122 H232Z" fill="${BLUE}" stroke="${INK}" stroke-width="3"/><circle cx="252" cy="44" r="9" fill="#fff" stroke="${INK}" stroke-width="3"/>`];
const SUBS=['חדר בדירת שותפים','דירת 2 חדרים','חדר בדירת שותפים','דירת 3 חדרים'];
const roomPhoto=(i)=>`<svg width="${SW-32}" height="178" viewBox="0 0 400 178"><rect width="400" height="178" fill="${SOFT}"/>
   ${VIEW[i]}<rect x="232" y="26" width="120" height="96" rx="6" fill="none" stroke="${INK}" stroke-width="5"/><path d="M292 26 V122 M232 74 H352" stroke="${INK}" stroke-width="4"/>
   <rect x="40" y="100" width="190" height="56" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/>
   <rect x="40" y="120" width="190" height="36" rx="8" fill="${BLUE}" stroke="${INK}" stroke-width="5"/>
   <rect x="52" y="84" width="62" height="30" rx="10" fill="#fff" stroke="${INK}" stroke-width="4"/>
   <path d="M0 168 H400" stroke="${PALE}" stroke-width="4"/></svg>`;
const statusBar=`<div class="w" style="position:absolute;left:34px;top:20px;font:700 22px/1 R;color:${INK};direction:ltr">9:41</div><div style="position:absolute;left:156px;top:14px;width:120px;height:32px;border-radius:16px;background:${INK}"></div>`;
const chipsHTML=(sel)=>CH.map(([x,y,w],i)=>`<div class="ch ch${i} w" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:46px;border-radius:23px;box-sizing:border-box;text-align:center;font:700 24px/40px R;border:3px solid ${i===sel?BLUE:PALE};background:${i===sel?BLUE:'#fff'};color:${i===sel?'#fff':INK}">${CITIES[i]}</div>`).join('');
const cardInner=(i)=>`<div class="ph" style="position:absolute;left:-3px;top:-3px">${roomPhoto(i)}</div>
   <div class="w ct" style="position:absolute;right:20px;top:190px;font:600 38px/1 F;color:${INK};white-space:nowrap">${CITIES[i]}</div>
   <div class="w cs" style="position:absolute;right:20px;top:238px;font:500 26px/1 R;color:${MUTED};white-space:nowrap">${SUBS[i]}</div>
   <div style="position:absolute;right:20px;top:282px;display:flex;align-items:center;gap:10px;direction:rtl">
     <div class="w" style="height:44px;padding:0 18px;border-radius:22px;background:${SOFT};color:${BL2};font:700 24px/44px R">פנוי</div>
     <div class="w nb" style="height:44px;padding:0 18px;border-radius:22px;background:${BLUE};color:#fff;font:700 24px/44px R;opacity:0">${tick(18)} בלי תיווך</div></div>
   <div class="w pp" style="position:absolute;right:14px;top:340px;padding:6px 12px;border-radius:16px;border:3px solid transparent;font:500 25px/1.1 R;color:${MUTED}">מפרסמים: אנשים פרטיים</div>`;
const listHTML=(sel)=>`${statusBar}
  <div class="w" style="position:absolute;right:28px;top:66px;font:600 34px/1 F;color:${INK}">דירות להשכרה</div>
  <div class="chips">${chipsHTML(sel)}</div>
  <div class="card" style="position:absolute;left:16px;top:${CARD}px;width:${SW-32}px;height:396px;border-radius:26px;border:3px solid ${PALE};background:#fff;overflow:hidden;box-sizing:border-box">${cardInner(sel)}</div>
  <div class="card2" style="position:absolute;left:16px;top:${CARD+414}px;width:${SW-32}px;height:226px;border-radius:26px;border:3px solid ${SOFT};background:#fff;box-sizing:border-box;overflow:hidden">
   <div class="ph2" style="position:absolute;left:16px;top:16px;width:${SW-64}px;height:100px;border-radius:16px;background:#F4F4F4"></div>
   <div class="l1" style="position:absolute;right:20px;top:136px;width:210px;height:22px;border-radius:11px;background:${SOFT}"></div>
   <div class="l2" style="position:absolute;right:20px;top:174px;width:140px;height:22px;border-radius:11px;background:#F4F4F4"></div>
   <div class="own" style="position:absolute;left:0;top:0;width:100%;height:100%;background:${SOFT};opacity:0;direction:rtl">
     <div class="w" style="position:absolute;right:24px;top:26px;font:600 34px/1 F;color:${INK}">יש לכם חדר?</div>
     <div class="w" style="position:absolute;right:24px;top:76px;font:500 26px/1 R;color:${MUTED}">מפרסמים מודעה. בחינם.</div>
     <div class="w" style="position:absolute;right:24px;top:132px;height:58px;padding:0 26px;border-radius:29px;background:${BLUE};color:#fff;font:700 26px/58px R">+ פרסום מודעה</div></div></div>
  <div style="position:absolute;left:0;top:${SH-90}px;width:${SW}px;height:90px;border-top:3px solid ${SOFT};background:#fff"></div>
  <div style="position:absolute;left:186px;top:${SH-26}px;width:60px;height:8px;border-radius:4px;background:${INK}"></div>`;
const phoneShell=(inner)=>`<div style="position:absolute;left:0;top:0;width:460px;height:940px;border-radius:66px;background:${INK};box-shadow:0 30px 60px rgba(17,17,17,.16)">
  <div class="scr" style="position:absolute;left:14px;top:14px;width:${SW}px;height:${SH}px;border-radius:54px;background:#fff;overflow:hidden">${inner}</div></div>`;
const phoneBox=(inner)=>`<div style="position:absolute;left:0;top:0;width:460px;height:940px;transform:scale(${S});transform-origin:0 0">${phoneShell(inner)}</div>`;

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(392,'מחפשים דירה',INK,112)}${hl(514,'מחוץ לתל אביב?',BLUE,112)}
  <div style="position:absolute;left:${SPX}px;top:${SPY}px;width:${SPW}px;height:${SPH}px">${signHTML([0])}</div>
  <div style="position:absolute;left:${PHX}px;top:${PHY}px;width:391px;height:799px">${phoneBox(listHTML(0))}</div>
  <div class="w" style="position:absolute;left:0;top:1640px;width:1080px;text-align:center;font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים והדמויות לדוגמה.</div>`);
cov.appendChild(mkWM());
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'מחפשים דירה מחוץ לתל אביב?'};

bg('#fff',0,DUR);

/* ---------- taps: the selected city over time ---------- */
const TAPS=[[0.85,1],[1.55,2],[2.25,3],[3.2,0],[3.9,1],[4.6,2],[5.3,3]];
TAPS.forEach(([a],i)=>ev(a,i%2?'pin':'pop',.5));
const selAt=t=>{let s=0;TAPS.forEach(([a,i])=>{if(t>=a+.08)s=i});return s};
const lastTap=t=>{let r=null;TAPS.forEach(([a,i])=>{if(t>=a)r=[a,i]});return r};

/* ---------- signpost (live) ---------- */
const sp=$(`left:${SPX}px;top:${SPY}px;width:${SPW}px;height:${SPH}px;z-index:4`,signHTML([0]));
const LIT2=[B2+.15,B2+.45,B2+.75,B2+1.05];
LIT2.forEach((a,i)=>ev(a,'ding',.8+i*.1));
at(sp,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{
  const s=selAt(t);const lit=t<B2?[s]:[s,...LIT2.map((a,i)=>t>=a?i:-1).filter(i=>i>=0)];
  paintSign(sp,lit);
  const lt=lastTap(t);
  AR.forEach(([y,d],i)=>{const a=sp.querySelector('.ar'+i);
    let sw=Math.sin(t*2.2+i*1.3)*1.6;                       // a gentle sway all the time
    if(lt&&lt[1]===i&&t<B2){const q=seg(t,lt[0],.45);sw+=d*-9*Math.sin(q*Math.PI)*(1-q)}   // the tapped city's arrow swings
    const k=LIT2[i]!==undefined&&t>=LIT2[i]?seg(t,LIT2[i],.3):0;sw+=d*-6*Math.sin(k*Math.PI);
    a.style.transform=`rotate(${sw}deg)`})}});

/* ---------- phone (live) ---------- */
const phone=$(`left:${PHX}px;top:${PHY}px;width:391px;height:799px;z-index:5`,phoneBox(listHTML(0)));
const scr=phone.querySelector('.scr'),card=scr.querySelector('.card'),card2=scr.querySelector('.card2');
const finger=$(`left:0;top:0;width:64px;height:64px;border-radius:32px;background:rgba(17,17,17,.26);border:4px solid #fff;box-shadow:0 4px 12px rgba(17,17,17,.2);z-index:9;opacity:0`,'',scr);
const ripple=$(`left:0;top:0;width:72px;height:72px;border-radius:36px;border:5px solid ${BLUE};z-index:9;opacity:0`,'',scr);
const stamp=$(`left:150px;top:${CARD+60}px;width:230px;height:96px;border-radius:20px;border:7px solid ${BLUE};box-sizing:border-box;background:rgba(255,255,255,.9);text-align:center;font:600 54px/82px F;color:${BLUE};opacity:0;z-index:8`,'<span class="w">בחינם</span>',scr);
const STAMP=B3+.55,OWN=B3+1.2;
ev(STAMP,'thud',.9);ev(OWN,'pop2',.7);
let shown=-1;
at(phone,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{
  const s=selAt(t);
  if(s!==shown){shown=s;scr.querySelector('.chips').innerHTML=chipsHTML(s);card.innerHTML=cardInner(s)}
  const lt=lastTap(t);
  // card slides in from the left after each tap
  const q=lt&&t<B2?outCubic(seg(t,lt[0]+.08,.3)):1;card.style.transform=`translateX(${(1-q)*-60}px)`;card.style.opacity=String(.3+.7*q);
  // finger: moves to the next chip, presses, then floats
  let f=null;
  if(t<B2+.2){const nxt=TAPS.find(([a])=>a>=t-.25);
    if(nxt){const [a,i]=nxt;const prv=TAPS[TAPS.indexOf(nxt)-1];const [x1,y1]=chipC(i);const [x0,y0]=prv?chipC(prv[1]):[SW/2,SH*.55];
      const k=inOut(seg(t,a-.45,.4));f={x:x0+(x1-x0)*k,y:y0+(y1-y0)*k+12,d:t>=a&&t<a+.18}}
    else{const [x,y]=chipC(3);f={x,y:y+12+Math.sin(t*3)*6,d:false}}}
  if(f){finger.style.opacity=String(1-seg(t,B2,.2));finger.style.transform=`translate(${f.x-32}px,${f.y-32}px) scale(${f.d?.85:1})`}else finger.style.opacity='0';
  if(lt&&t<lt[0]+.4&&t<B2){const r=seg(t,lt[0],.4);const [x,y]=chipC(lt[1]);ripple.style.opacity=String(1-r);ripple.style.transform=`translate(${x-36}px,${y-36}px) scale(${1+r*1.3})`}else ripple.style.opacity='0';
  // beat 2: private people only
  const nb=card.querySelector('.nb'),pp=card.querySelector('.pp');
  const k2=seg(t,B2+.35,.3);nb.style.opacity=String(clamp(k2*3));nb.style.transform=`scale(${.6+.4*outBack(k2)})`;
  const hi=t>=B2+.35;pp.style.borderColor=hi?BLUE:'transparent';pp.style.color=hi?BL2:MUTED;pp.style.background=hi?SOFT:'transparent';pp.style.fontWeight=hi?'700':'500';
  // beat 3: free stamp + the owner side
  const ks=seg(t,STAMP-.2,.25);stamp.style.opacity=String(clamp(ks*4));stamp.style.transform=`rotate(-10deg) scale(${1.8-.8*outCubic(ks)})`;
  const ko=seg(t,OWN,.35);card2.querySelector('.own').style.opacity=String(ko);card2.style.borderColor=ko>.5?BLUE:SOFT;
  card2.style.transform=`scale(${1+.05*Math.sin(clamp(ko)*Math.PI)})`}});

/* ---------- hook ---------- */
caption(392,['לא רק','תל אביב.'],COVER_END,B2,{say:'לא רק תל אביב.',fs:112,cols:[INK,BLUE],fo:.15,sfx:'thud'});

/* ---------- the prompt (on screen at 2.9 s) ---------- */
const promptHTML=`<div style="position:absolute;left:70px;top:0;width:940px;height:210px;border-radius:56px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:28px;direction:rtl">
  <div style="width:80px;height:80px;flex:none;border-radius:40px;background:${BLUE};display:flex;align-items:center;justify-content:center">
    <svg width="44" height="44" viewBox="0 0 46 46"><path d="M40 6 L6 20 L19 25 L24 40 Z" fill="#fff"/><path d="M40 6 L19 25" stroke="${BLUE}" stroke-width="3"/></svg></div>
  <div class="w" style="font:600 90px/1.02 F;color:${INK};text-align:center">שלחו למי שמחפשים<br><span style="color:${BLUE}">בצפון או בדרום.</span></div></div>`;
at($(`left:0;top:1330px;width:1080px;height:210px;z-index:9`,promptHTML),P0,B2,{say:'תשלחו למי שמחפשים.',dy:40,s0:.85,fo:.2,sfx:'pop2'});
window.PROMPT={t:2.9,text:'שלחו למי שמחפשים בצפון או בדרום.'};

/* ---------- beat 2: all of Israel, private people only ---------- */
caption(392,['בכל הארץ.','בלי מתווכים.'],B2,B3,{say:'בכל הארץ. בלי מתווכים.',fs:112,cols:[INK,BLUE],fo:.1,sfx:'whoosh2'});

/* ---------- beat 3: free for both sides ---------- */
caption(392,['ובחינם.','לשני הצדדים.'],B3,E0,{say:'בחינם, לשני הצדדים.',fs:112,cols:[INK,BLUE],fo:.15,sfx:'pop'});

/* ---------- brand ending (feature: endCard, at most 1.5 s) ---------- */
endCard(E0,DUR,'דירות ושותפים. בכל הארץ.');

/* ---------- footnote ---------- */
const fn=$(`left:0;top:1640px;width:1080px;text-align:center;z-index:9`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים והדמויות לדוגמה.</div>`);
at(fn,COVER_END,E0,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B2,outro:E0};
window.AUDIO={dur:DUR,seed:1084,sections:[[0,B2,'MIN',.25,0,1],[B2,DUR,'POP',.26,1,1]],ticks:[0.4,2.9]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
