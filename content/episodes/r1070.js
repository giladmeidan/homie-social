// Reel H70 (1070) — Feature / promo (promo) · style E (app demo) · voiced. P11: "כיסא חמישי ליד השולחן". Slot 2026-12-12 13.
// Cover (white): "חדר מתפנה. / מי יושב פה?" + the roommates' round kitchen table from above (four chairs with a mug each,
//   the fifth chair pulled out with a blue "פנוי" tag and a dashed empty mug spot) beside a drawn phone showing
//   that room's listing ("חדר בדירת שותפים", demo data) with a heart button.
// Hook "כיסא אחד. / פנוי." while the empty chair rocks, the tag swings, the mugs steam and a dashed line pulses to the phone
// -> prompt pill "שלחו למי / שמחפשים שותפים." at 2.8 s
// -> "בהומי, לייק הדדי / פותח צ׳אט." the finger likes the listing, a heart flies to the table, one flies back,
//    "לייק הדדי!" and the phone opens the chat (two demo bubbles)
// -> "רק אנשים / פרטיים." the fifth mug lands at the empty seat, the chair slides in, the tag drops -> endCard (1.4 s).
const DUR=13.7;
const COVER_END=0.4,P0=2.8,B2=5.8,B3=9.9,E0=12.3;
const SCENES=[['a',0,B2],['b',B2,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';

/* ---------- small static wordmark ---------- */
const smallWM=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return m};
at(smallWM(),0,E0,{anim:'none',fo:0});

/* ---------- layout ---------- */
const TX=72,TY=760,TW=470,TH=560;       // table scene (svg)
const CX=215,CY=235,TR=122;              // table centre / radius (svg coords)
const PHX=572,PHY=690,S=.85;             // phone (460 x 940) scaled
const SW=432,SH=912;                     // phone screen
const CARD=180;                          // listing card top (screen coords)
const HB=[64,CARD+372];                  // heart button centre (screen coords)
const toStage=(x,y)=>[PHX+(14+x)*S,PHY+(14+y)*S];
const rad=a=>a*Math.PI/180;
const SEATS=[270,198,126,342];           // occupied chairs (deg, 0 = right, 90 = down)
const EMPTY=54;                          // the free seat (towards the phone)
const pol=(r,a)=>[CX+r*Math.cos(rad(a)),CY+r*Math.sin(rad(a))];

/* ---------- table scene ---------- */
const chair=(cls,a,r,fill)=>{const [x,y]=pol(r,a);
  return `<g class="${cls}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a-90})">
    <rect x="-50" y="34" width="100" height="24" rx="10" fill="${INK}"/>
    <rect x="-44" y="-40" width="88" height="80" rx="18" fill="${fill}" stroke="${INK}" stroke-width="6"/></g>`};
const mug=(cls,a,extra='')=>{const [x,y]=pol(78,a);
  return `<g class="${cls}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" ${extra}>
    <rect x="14" y="-7" width="16" height="14" rx="6" fill="none" stroke="${INK}" stroke-width="5"/>
    <circle r="20" fill="#fff" stroke="${INK}" stroke-width="5"/><circle r="12" fill="${INK}"/>
    <g class="stm"><path d="M-8 -30 q-6 -8 0 -16 t0 -16" stroke="${PALE}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M8 -30 q-6 -8 0 -16 t0 -16" stroke="${PALE}" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>`};
const tableSVG=()=>{const [ex,ey]=pol(78,EMPTY);
  return `<svg viewBox="0 0 ${TW} ${TH}" width="${TW}" height="${TH}" style="display:block;overflow:visible">
  ${SEATS.map((a,i)=>chair('c'+i,a,186,'#fff')).join('')}
  <g class="ce">${chair('cei',0,0,SOFT).replace(/translate\([^)]*\) rotate\([^)]*\)/,'')}</g>
  <circle cx="${CX}" cy="${CY}" r="${TR}" fill="#F4F4F4" stroke="${INK}" stroke-width="8"/>
  ${SEATS.map((a,i)=>mug('m'+i,a)).join('')}
  <circle class="spot" cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="22" fill="none" stroke="${BLUE}" stroke-width="5" stroke-dasharray="9 7"/>
  ${mug('m4',EMPTY).replace('<circle r="20" fill="#fff"','<circle r="20" fill="'+SOFT+'"')}
  <g class="tag"><rect x="-74" y="-32" width="148" height="64" rx="32" fill="${BLUE}"/>
    <text x="0" y="13" text-anchor="middle" font-family="F" font-weight="600" font-size="40" fill="#fff">פנוי</text></g>
</svg>`};
// pose: rock = rotation of the free chair, out 0..1 (1 = pulled out), tagY drop, tagOp, mugIn 0..1 (5th mug), steam phase
const poseTable=(el,o)=>{const q=s=>el.querySelector(s);
  const r=186+42*o.out,[x,y]=pol(r,EMPTY);
  q('.ce').setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${EMPTY-90+(o.rock||0)})`);
  q('.tag').setAttribute('transform',`translate(${(x+18).toFixed(1)} ${(y+96+(o.tagY||0)).toFixed(1)}) rotate(${o.tagRot||0})`);
  q('.tag').setAttribute('opacity',o.tagOp==null?1:o.tagOp);
  const [mx,my]=pol(78,EMPTY),k=o.mugIn||0;
  q('.m4').setAttribute('transform',`translate(${mx.toFixed(1)} ${(my-(1-k)*0).toFixed(1)}) scale(${k?1+(1-k)*.9:0.001})`);
  q('.m4').setAttribute('opacity',k?Math.min(1,k*2):0);
  q('.spot').setAttribute('opacity',1-Math.min(1,k*3));
  el.querySelectorAll('.stm').forEach((s,i)=>{const ph=(o.steam||0)+i*.9;s.setAttribute('opacity',.35+.55*(Math.sin(ph)*.5+.5));s.setAttribute('transform',`translate(0 ${-(Math.sin(ph)*.5+.5)*6})`)})};
const FINAL={out:1,rock:-6,tagRot:-4,steam:1.2};

/* ---------- phone ---------- */
const heartSVG=(c,s=40)=>`<svg width="${s}" height="${s}" viewBox="-2 -6 48 52"><path d="M0 12 C0 -4 22 -4 22 10 C22 -4 44 -4 44 12 C44 28 22 38 22 42 C22 38 0 28 0 12Z" fill="${c}" stroke="${BLUE}" stroke-width="4"/></svg>`;
const tick=(s=20,c='#fff')=>`<svg width="${s}" height="${s}" viewBox="0 0 34 34" style="vertical-align:middle"><path d="M6 18 L14 26 L28 9" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ppl=(c)=>`<svg width="96" height="30" viewBox="0 0 96 30">${[0,1,2,3].map(i=>`<circle cx="${12+i*23}" cy="9" r="7" fill="${c}"/><path d="M${1+i*23} 30 Q${1+i*23} 17 ${12+i*23} 17 Q${23+i*23} 17 ${23+i*23} 30Z" fill="${c}"/>`).join('')}</svg>`;
const roomPhoto=`<svg width="${SW-32}" height="200" viewBox="0 0 400 200"><rect width="400" height="200" fill="${SOFT}"/>
   <rect x="232" y="26" width="120" height="96" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M292 26 V122 M232 74 H352" stroke="${INK}" stroke-width="4"/>
   <circle class="sun" cx="322" cy="52" r="13" fill="${BLUE}"/>
   <rect x="40" y="112" width="190" height="62" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/>
   <rect x="40" y="132" width="190" height="42" rx="8" fill="${BLUE}" stroke="${INK}" stroke-width="5"/>
   <rect x="52" y="96" width="62" height="30" rx="10" fill="#fff" stroke="${INK}" stroke-width="4"/>
   <path d="M0 186 H400" stroke="${PALE}" stroke-width="4"/></svg>`;
const statusBar=`<div class="w" style="position:absolute;left:34px;top:20px;font:700 22px/1 R;color:${INK};direction:ltr">9:41</div><div style="position:absolute;left:156px;top:14px;width:120px;height:32px;border-radius:16px;background:${INK}"></div>`;
const listHTML=`${statusBar}
  <div class="w" style="position:absolute;right:28px;top:70px;font:600 36px/1 F;color:${INK}">שותפים · גבעתיים</div>
  <div style="position:absolute;right:28px;top:118px;display:flex;gap:10px;direction:rtl">
   <div class="w" style="height:42px;padding:0 16px;border-radius:21px;background:${BLUE};color:#fff;font:700 22px/42px R">${tick(18)} חדר בדירת שותפים</div></div>
  <div class="card" style="position:absolute;left:16px;top:${CARD}px;width:${SW-32}px;height:420px;border-radius:26px;border:3px solid ${PALE};background:#fff;overflow:hidden;box-sizing:border-box">
   <div style="position:absolute;left:-3px;top:-3px">${roomPhoto}</div>
   <div class="w" style="position:absolute;right:20px;top:214px;font:600 36px/1 F;color:${INK};white-space:nowrap">חדר בדירת שותפים</div>
   <div style="position:absolute;right:20px;top:266px;display:flex;align-items:center;gap:12px;direction:rtl">
     <div class="w" style="height:46px;padding:0 18px;border-radius:23px;background:${SOFT};color:${BL2};font:700 26px/46px R">פנוי</div>
     <div style="display:flex;align-items:center;gap:8px;direction:rtl">${ppl(MUTED)}<div class="w" style="font:700 24px/1 R;color:${MUTED}">4 שותפים</div></div></div>
   <div class="w" style="position:absolute;right:20px;top:336px;font:500 24px/1.2 R;color:${MUTED}">מפרסמים: השותפים בדירה</div>
   <div class="hb" style="position:absolute;left:12px;top:336px;width:72px;height:72px;border-radius:36px;border:3px solid ${BLUE};background:#fff;display:flex;align-items:center;justify-content:center;transform-origin:50% 50%">${heartSVG('#fff')}</div></div>
  <div style="position:absolute;left:16px;top:${CARD+440}px;width:${SW-32}px;height:240px;border-radius:26px;border:3px solid ${SOFT};background:#fff;box-sizing:border-box">
   <div style="position:absolute;left:16px;top:16px;width:${SW-64}px;height:110px;border-radius:16px;background:#F4F4F4"></div>
   <div style="position:absolute;right:20px;top:146px;width:210px;height:22px;border-radius:11px;background:${SOFT}"></div>
   <div style="position:absolute;right:20px;top:184px;width:140px;height:22px;border-radius:11px;background:#F4F4F4"></div></div>
  <div style="position:absolute;left:0;top:${SH-110}px;width:${SW}px;height:110px;border-top:3px solid ${SOFT};background:#fff"></div>
  <div style="position:absolute;left:186px;top:${SH-30}px;width:60px;height:8px;border-radius:4px;background:${INK}"></div>`;
const bubbleH=(cls,side,txt)=>`<div class="${cls} w" style="position:absolute;${side==='l'?'left:22px':'right:22px'};max-width:330px;padding:18px 24px;border-radius:28px;${side==='l'?`background:#F1F1F1;color:${INK};border-bottom-left-radius:8px`:`background:${BLUE};color:#fff;border-bottom-right-radius:8px`};font:600 30px/1.2 R;direction:rtl;opacity:0">${txt}</div>`;
const chatHTML=`${statusBar}
  <div style="position:absolute;left:0;top:58px;width:${SW}px;height:96px;border-bottom:3px solid ${SOFT}">
   <div class="w" style="position:absolute;right:28px;top:18px;font:600 32px/1 F;color:${INK}">צ׳אט</div>
   <div class="w" style="position:absolute;right:28px;top:58px;font:500 22px/1 R;color:${MUTED}">חדר בדירת שותפים · גבעתיים</div></div>
  <div class="mm" style="position:absolute;left:96px;top:186px;width:240px;height:56px;border-radius:28px;background:${SOFT};display:flex;align-items:center;justify-content:center;gap:10px;direction:rtl">
   ${heartSVG(BLUE,30)}<div class="w" style="font:700 26px/1 R;color:${BL2}">לייק הדדי</div>${heartSVG(BLUE,30)}</div>
  <div style="position:absolute;left:0;top:280px;width:${SW}px;height:500px">
   ${bubbleH('b1','l','היי! ראינו את הפנייה.').replace('position:absolute;','position:absolute;top:0;')}
   ${bubbleH('b2','r','מתי אפשר לבוא?').replace('position:absolute;','position:absolute;top:150px;')}
   ${bubbleH('b3','l','מחר בערב. יש קפה.').replace('position:absolute;','position:absolute;top:276px;')}</div>
  <div style="position:absolute;left:16px;top:${SH-104}px;width:${SW-32}px;height:64px;border-radius:32px;border:3px solid ${PALE};box-sizing:border-box"></div>`;
const phoneShell=(inner)=>`<div style="position:absolute;left:0;top:0;width:460px;height:940px;border-radius:66px;background:${INK};box-shadow:0 30px 60px rgba(17,17,17,.16)">
  <div class="scr" style="position:absolute;left:14px;top:14px;width:${SW}px;height:${SH}px;border-radius:54px;background:#fff;overflow:hidden">${inner}</div></div>`;
const phoneBox=(inner)=>`<div style="position:absolute;left:0;top:0;width:460px;height:940px;transform:scale(${S});transform-origin:0 0">${phoneShell(inner)}</div>`;

/* dashed link from the free seat's tag to the listing (stage coords) */
const linkSVG=()=>{const [tx,ty]=pol(186+42,EMPTY);const a=[TX+tx+90,TY+ty+96];const b=toStage(-4,CARD+120);
  return `<svg width="1080" height="1920" style="position:absolute;left:0;top:0;overflow:visible"><path class="lk" d="M${a[0].toFixed(0)} ${a[1].toFixed(0)} C ${a[0]+40} ${a[1]-120}, ${b[0]-80} ${b[1]+60}, ${b[0].toFixed(0)} ${b[1].toFixed(0)}" stroke="${BLUE}" stroke-width="5" fill="none" stroke-dasharray="12 10" stroke-linecap="round"/></svg>`};

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(392,'חדר מתפנה.',INK,112)}${hl(514,'מי יושב פה?',BLUE,112)}
  <div class="tb" style="position:absolute;left:${TX}px;top:${TY}px;width:${TW}px;height:${TH}px">${tableSVG()}</div>
  ${linkSVG()}
  <div style="position:absolute;left:${PHX}px;top:${PHY}px;width:391px;height:799px">${phoneBox(listHTML)}</div>
  <div class="w" style="position:absolute;left:${TX}px;top:${TY+TH+14}px;width:${TW}px;text-align:center;font:500 40px/1.2 R;color:${MUTED}">כשמחפשים שותפים.</div>
  <div class="w" style="position:absolute;left:0;top:1650px;width:1080px;text-align:center;font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים והדמויות לדוגמה.</div>`);
poseTable(cov.querySelector('.tb'),FINAL);
cov.appendChild(smallWM());
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'חדר מתפנה. מי יושב פה?'};

bg('#fff',0,DUR);

/* ---------- live scene ---------- */
const tb=$(`left:${TX}px;top:${TY}px;width:${TW}px;height:${TH}px;z-index:4`,tableSVG());
at(tb,COVER_END,E0,{anim:'none',fo:.2});
const lk=$(`left:0;top:0;width:1080px;height:1920px;z-index:3`,linkSVG());
at(lk,COVER_END,B3+.6,{anim:'none',fo:.3});
const sub1=$(`left:${TX}px;top:${TY+TH+14}px;width:${TW}px;text-align:center;z-index:4`,`<div class="w" style="font:500 40px/1.2 R;color:${MUTED}">כשמחפשים שותפים.</div>`);
at(sub1,COVER_END,B2,{anim:'none',fo:.2});
const phone=$(`left:${PHX}px;top:${PHY}px;width:391px;height:799px;z-index:5`,phoneBox(listHTML));
at(phone,COVER_END,E0,{anim:'none',fo:.2});
const scr=phone.querySelector('.scr');
const chat=$(`left:0;top:0;width:${SW}px;height:${SH}px;background:#fff;display:none;z-index:7`,chatHTML,scr);
const hb=scr.querySelector('.hb');chat.dataset.d='block';

/* finger + ripple (inside the screen) */
const finger=$(`left:0;top:0;width:64px;height:64px;border-radius:32px;background:rgba(17,17,17,.26);border:4px solid #fff;box-shadow:0 4px 12px rgba(17,17,17,.2);display:none;z-index:9`,'',scr);
const ripple=$(`left:0;top:0;width:72px;height:72px;border-radius:36px;border:5px solid ${BLUE};display:none;z-index:9`,'',scr);
/* the two flying hearts (stage) and the "לייק הדדי!" burst */
const fh=[0,1].map(()=>$(`left:0;top:0;width:80px;height:80px;display:none;z-index:12`,heartSVG(BLUE,80)));
const burst0=$(`left:0;top:0;width:${SW}px;height:${SH}px;display:none;z-index:8;background:rgba(255,255,255,.92)`,
  `<div style="position:absolute;left:0;top:330px;width:${SW}px;text-align:center">${heartSVG(BLUE,130)}</div>
   <div class="w" style="position:absolute;left:0;top:490px;width:${SW}px;text-align:center;font:600 56px/1 F;color:${BLUE}">לייק הדדי!</div>`,scr);
const burst=burst0;burst.dataset.d='block';fh.forEach(h=>h.dataset.d='block');finger.dataset.d='block';ripple.dataset.d='block';

const TAP=6.35,H1=6.55,H2=7.45,MUT=8.1,CHAT=8.75,BB=[9.0,9.45,10.6];
const MUG=B3+.1,SLIDE=B3+.55;
ev(COVER_END+.15,'thud',.6);ev(1.5,'boing',.5);
ev(TAP,'pop',.9);ev(H1,'whoosh',.8);ev(H2,'whoosh2',.8);ev(MUT,'ding',1.2);ev(CHAT,'swish',.6);
BB.forEach(t=>ev(t,'msg',.8));
ev(MUG,'thud',.7);ev(SLIDE,'swish',.6);ev(SLIDE+.45,'ding',1.15);

/* ---------- captions (top) + the prompt ---------- */
caption(392,['כיסא אחד.','פנוי.'],COVER_END,P0,{say:'כיסא אחד, פנוי.',fs:112,cols:[INK,BLUE],fo:.12,sfx:'pop'});
const promptHTML=`<div style="position:absolute;left:60px;top:0;width:960px;height:236px;border-radius:62px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:26px;direction:rtl">
  <div style="flex:none;width:84px;height:84px;border-radius:42px;background:${BLUE};display:flex;align-items:center;justify-content:center">
    <svg width="46" height="46" viewBox="0 0 48 48"><path d="M6 24 L42 8 L32 42 L24 28 Z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg></div>
  <div class="w" style="font:600 90px/1.02 F;color:${INK};text-align:center;white-space:nowrap">שלחו למי<br><span style="color:${BLUE}">שמחפשים שותפים.</span></div></div>`;
at($(`left:0;top:392px;width:1080px;height:236px;z-index:9`,promptHTML),P0,B2,{say:'תשלחו למי שמחפשים.',dy:30,s0:.85,fo:.15,sfx:'pop2'});
window.PROMPT={t:2.8,text:'שלחו למי שמחפשים שותפים.'};
caption(392,['בהומי, לייק הדדי','פותח צ׳אט.'],B2,B3,{say:'בהומי, לייק הדדי פותח צ׳אט',fs:104,cols:[INK,BLUE],fo:.12,sfx:'whoosh2'});
caption(392,['רק אנשים','פרטיים.'],B3,E0,{say:'רק אנשים פרטיים.',fs:112,cols:[INK,BLUE],fo:.12,sfx:'pop'});

/* ---------- brand ending (feature / promo: endCard, at most 1.5 s) ---------- */
endCard(E0,DUR,'שותפים ודירות. בחינם.');

/* ---------- footnote ---------- */
at($(`left:0;top:1650px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים והדמויות לדוגמה.</div>`),COVER_END,E0,{anim:'none',fo:0});

/* ---------- per-frame state ---------- */
const arc=(a,b,q,lift)=>[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q-Math.sin(q*Math.PI)*lift];
function update(t){
  // table: the free chair rocks and the tag swings until the seat is filled; steam rises; the 5th mug lands; the chair slides in
  const filled=t>=MUG;
  const mk=filled?outBack(seg(t,MUG,.4)):0, sl=outCubic(seg(t,SLIDE,.45));
  poseTable(tb,{out:1-sl,rock:filled?-6*(1-sl):Math.sin(t*3.1)*9,tagRot:Math.sin(t*4.2)*8,
    tagY:seg(t,MUG,.4)*seg(t,MUG,.4)*140,tagOp:1-seg(t,MUG+.1,.3),mugIn:mk,steam:t*3.4});
  tb.style.transform=`translateY(${Math.sin(t*1.9)*4}px)`;
  lk.querySelector('.lk').setAttribute('stroke-dashoffset',-t*40);
  phone.style.transform=`translateY(${Math.sin(t*2.1+1)*5}px)`;
  const sun=scr.querySelector('.sun');sun.setAttribute('r',13+Math.sin(t*3)*2);
  // heart button
  const liked=t>=TAP;hb.innerHTML=heartSVG(liked?BLUE:'#fff');hb.style.background=liked?SOFT:'#fff';
  hb.style.transform=`scale(${1+Math.sin(seg(t,TAP,.3)*Math.PI)*.2})`;
  // finger: hovers over the listing during the hook and the prompt, then taps the heart
  let f=null;
  if(t>=COVER_END+.2&&t<TAP-.6){f={x:150+Math.sin(t*1.4)*60,y:CARD+250+Math.sin(t*1.1+1)*60,d:false}}
  else if(t>=TAP-.6&&t<TAP+.4){const q=inOut(seg(t,TAP-.6,.6));const x0=150+Math.sin((TAP-.6)*1.4)*60,y0=CARD+250+Math.sin((TAP-.6)*1.1+1)*60;f={x:x0+(HB[0]-x0)*q,y:y0+(HB[1]-y0)*q,d:t>=TAP&&t<TAP+.15}}
  if(f){show(finger,true);finger.style.transform=`translate(${f.x-32}px,${f.y-32}px) scale(${f.d?.85:1})`}else show(finger,false);
  if(t>=TAP&&t<TAP+.4){show(ripple,true);const q=seg(t,TAP,.4);ripple.style.opacity=1-q;ripple.style.transform=`translate(${HB[0]-36}px,${HB[1]-36}px) scale(${1+q*1.4})`}else show(ripple,false);
  // hearts: phone -> table (the like), table -> phone (the like back)
  const P=toStage(HB[0],HB[1]),[sx,sy]=pol(186+42,EMPTY),T=[TX+sx,TY+sy];
  [[H1,P,T],[H2,T,P]].forEach(([t0,a,b],i)=>{const q=seg(t,t0,.6),el=fh[i];
    if(t>=t0&&t<t0+.75){show(el,true);const [x,y]=arc(a,b,inOut(q),160);el.style.opacity=1-seg(t,t0+.55,.2);el.style.transform=`translate(${x-40}px,${y-40}px) scale(${.6+Math.sin(q*Math.PI)*.6})`}else show(el,false)});
  // a pulse on the free chair when the like lands there
  // mutual like burst, then the chat
  if(t>=MUT&&t<CHAT+.1){show(burst,true);const q=outBack(seg(t,MUT,.35));burst.style.opacity=1-seg(t,CHAT-.1,.2);burst.firstElementChild.style.transform=`scale(${.5+.5*q})`}else show(burst,false);
  if(t>=CHAT){show(chat,true);chat.style.opacity=seg(t,CHAT,.2);
    ['b1','b2','b3'].forEach((c,i)=>{const b=chat.querySelector('.'+c),q=seg(t,BB[i],.3);b.style.opacity=q;b.style.transform=`translateY(${(1-outBack(q))*30}px)`});
    chat.querySelector('.mm').style.transform=`scale(${1+Math.sin(seg(t,CHAT,.4)*Math.PI)*.08})`;
  }else show(chat,false);
}

function render(t){runItems(t);update(t);turtle(null)}
window.BEATS={payoff:B2,outro:E0};
window.AUDIO={dur:DUR,seed:1070,sections:[[0,B2,'FC',.22,0,1],[B2,DUR,'DET',.24,1,1]],ticks:[0.4,2.8]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
