// Reel H58 (1058) — Feature / promo (seeker feature) · style E (app demo) · voiced. P9 cut for v2 to one feature:
// the exact count of who already applied, on a whole-apartment search. Slot 2026-12-06 13.
// Cover (white): "לאיזו / הייתם פונים?" + a drawn phone (search: דירה שלמה) with two numbered listings:
//   1 "3 חדרים · מרפסת" (a bright room, balcony) with "38 כבר הגישו", 2 "2 חדרים · שקטה" with "3 כבר הגישו".
// Hook "חלום, / או סיכוי?" while listing 1's count keeps climbing and the finger hovers between the two
// -> prompt pill "1 או 2? / בתגובות." at 2.6 s
// -> "בהומי רואים / כמה כבר הגישו." both count chips light up, listing 1 keeps climbing, 2 stays
// -> "יודעים מול מה / עומדים." the finger likes both listings and each count goes up by one -> endCard (1.4 s).
const DUR=13.4;
const COVER_END=0.4,P0=2.6,B2=5.6,B3=9.0,E0=12.0;
const SCENES=[['a',0,B2],['b',B2,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';
const N=(s)=>`<span style="direction:ltr;unicode-bidi:isolate">${s}</span>`;

/* ---------- small static wordmark ---------- */
const smallWM=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return m};
at(smallWM(),0,E0,{anim:'none',fo:0});

/* ---------- layout ---------- */
const PHX=420,PHY=640;                 // phone (460 x 940), scale 1
const SW=432,SH=912;                   // phone screen
const CARD=[170,476],CH=290;           // listing cards inside the screen
const HEART=[[72,CARD[0]+232],[72,CARD[1]+232]];   // heart button centres (screen coords)
const tick=(s=26,c=BLUE)=>`<svg width="${s}" height="${s}" viewBox="0 0 34 34" style="vertical-align:middle"><path d="M6 18 L14 26 L28 9" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const heartSVG=(c,s=34)=>`<svg width="${s}" height="${s}" viewBox="-2 -6 48 52"><path d="M0 12 C0 -4 22 -4 22 10 C22 -4 44 -4 44 12 C44 28 22 38 22 42 C22 38 0 28 0 12Z" fill="${c}" stroke="${BLUE}" stroke-width="4"/></svg>`;
const ppl=(c)=>`<svg width="74" height="34" viewBox="0 0 74 34">${[0,1,2].map(i=>`<circle cx="${14+i*23}" cy="10" r="7" fill="${c}"/><path d="M${3+i*23} 32 Q${3+i*23} 18 ${14+i*23} 18 Q${25+i*23} 18 ${25+i*23} 32Z" fill="${c}"/>`).join('')}</svg>`;

/* photos: 1 = bright room with a balcony and the sun, 2 = a plain quiet room */
const photo=(k)=>[
 `<svg width="${SW-32}" height="140" viewBox="0 0 400 140"><rect width="400" height="140" fill="${SOFT}"/>
   <rect x="150" y="16" width="170" height="108" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/>
   <circle class="sun" cx="270" cy="52" r="20" fill="${BLUE}"/>
   <path d="M150 96 H320 M168 96 V124 M196 96 V124 M224 96 V124 M252 96 V124 M280 96 V124 M308 96 V124" stroke="${INK}" stroke-width="4"/>
   <g class="leaf"><rect x="60" y="92" width="44" height="34" rx="6" fill="#fff" stroke="${INK}" stroke-width="4"/>
   <path d="M82 92 Q62 60 70 44 M82 92 Q86 58 100 48 M82 92 Q78 66 84 52" stroke="${INK}" stroke-width="4" fill="none"/></g>
   <path d="M0 126 H400" stroke="${PALE}" stroke-width="4"/></svg>`,
 `<svg width="${SW-32}" height="140" viewBox="0 0 400 140"><rect width="400" height="140" fill="#F4F4F4"/>
   <rect x="210" y="22" width="100" height="74" rx="6" fill="#fff" stroke="${PALE}" stroke-width="6"/><path d="M260 22 V96 M210 59 H310" stroke="${PALE}" stroke-width="4"/>
   <rect x="40" y="76" width="150" height="46" rx="10" fill="#fff" stroke="${INK}" stroke-width="4"/><rect x="52" y="62" width="50" height="24" rx="8" fill="${PALE}" stroke="${INK}" stroke-width="3"/>
   <path d="M0 126 H400" stroke="${PALE}" stroke-width="4"/></svg>`][k];
const TITLES2=['3 חדרים · מרפסת','2 חדרים · שקטה'];
const cardHTML=(k)=>`<div class="card${k}" style="position:absolute;left:16px;top:${CARD[k]}px;width:${SW-32}px;height:${CH}px;border-radius:26px;border:3px solid ${PALE};background:#fff;overflow:hidden;box-sizing:border-box">
   <div style="position:absolute;left:-3px;top:-3px">${photo(k)}</div>
   <div class="w" style="position:absolute;right:14px;top:12px;width:64px;height:64px;border-radius:32px;background:${BLUE};color:#fff;font:700 40px/64px R;text-align:center;border:4px solid #fff">${k+1}</div>
   <div class="w" style="position:absolute;right:22px;top:148px;font:600 32px/1 F;color:${INK};white-space:nowrap">${TITLES2[k]}</div>
   <div class="cnt" style="position:absolute;right:18px;top:198px;height:62px;padding:0 18px;border-radius:31px;background:${SOFT};border:3px solid ${SOFT};display:flex;align-items:center;gap:10px;direction:rtl;box-sizing:border-box">
     <div class="w" style="font:700 28px/1 R;color:${BL2};white-space:nowrap"><span class="n" style="direction:ltr;unicode-bidi:isolate">${k?3:38}</span> כבר הגישו</div></div>
   <div class="hb" style="position:absolute;left:24px;top:200px;width:64px;height:64px;border-radius:32px;border:3px solid ${BLUE};background:#fff;display:flex;align-items:center;justify-content:center">${heartSVG('#fff')}</div></div>`;
const statusBar=`<div class="w" style="position:absolute;left:34px;top:20px;font:700 22px/1 R;color:${INK};direction:ltr">9:41</div><div style="position:absolute;left:156px;top:14px;width:120px;height:32px;border-radius:16px;background:${INK}"></div>`;
const searchHTML=`${statusBar}
  <div class="w" style="position:absolute;right:28px;top:70px;font:600 36px/1 F;color:${INK}">דירות להשכרה</div>
  <div style="position:absolute;right:28px;top:116px;display:flex;gap:10px;direction:rtl">
   <div class="w" style="height:42px;padding:0 16px;border-radius:21px;background:${BLUE};color:#fff;font:700 22px/42px R">${tick(18,'#fff')} דירה שלמה</div>
   <div class="w" style="height:42px;padding:0 16px;border-radius:21px;border:3px solid ${PALE};color:${MUTED};font:700 22px/36px R;box-sizing:border-box">תל אביב</div></div>
  ${cardHTML(0)}${cardHTML(1)}
  <div style="position:absolute;left:0;top:${SH-120}px;width:${SW}px;height:120px;border-top:3px solid ${SOFT};background:#fff"></div>
  <div style="position:absolute;left:186px;top:${SH-30}px;width:60px;height:8px;border-radius:4px;background:${INK}"></div>`;
const phoneShell=(inner)=>`<div style="position:absolute;left:0;top:0;width:460px;height:940px;border-radius:66px;background:${INK};box-shadow:0 30px 60px rgba(17,17,17,.16)">
  <div style="position:absolute;left:14px;top:14px;width:${SW}px;height:${SH}px;border-radius:54px;background:#fff;overflow:hidden">${inner}</div></div>`;

/* big counts beside the phone (stage), one per listing, with a dashed line to its chip */
const CY=k=>PHY+14+CARD[k]+229;
const calloutHTML=(k,n)=>`<div class="co${k}" style="position:absolute;left:80px;top:${CY(k)-110}px;width:300px;height:220px;direction:rtl">
  <div class="w" style="position:absolute;right:0;top:0;width:300px;text-align:center;font:600 150px/1 F;color:${k?INK:BLUE}"><span class="bn" style="direction:ltr;unicode-bidi:isolate">${n}</span></div>
  <div class="w" style="position:absolute;right:0;top:158px;width:300px;text-align:center;font:700 46px/1 R;color:${INK}">כבר הגישו</div>
  <svg width="80" height="20" style="position:absolute;left:300px;top:100px"><path d="M4 10 H76" stroke="${PALE}" stroke-width="6" stroke-dasharray="10 8" stroke-linecap="round"/></svg></div>`;

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(392,'לאיזו',INK,112)}${hl(514,'הייתם פונים?',BLUE,112)}
  <div style="position:absolute;left:${PHX}px;top:${PHY}px;width:460px;height:940px">${phoneShell(searchHTML)}</div>${calloutHTML(0,38)}${calloutHTML(1,3)}
  <div class="w" style="position:absolute;left:0;top:1650px;width:1080px;text-align:center;font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים והדמויות לדוגמה.</div>`);
cov.appendChild(smallWM());
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'לאיזו הייתם פונים?'};

bg('#fff',0,DUR);

/* ---------- the live phone ---------- */
const phone=$(`left:${PHX}px;top:${PHY}px;width:460px;height:940px;z-index:5`,phoneShell(searchHTML));
at(phone,COVER_END,E0,{anim:'none',fo:.2});
const scr=phone.firstElementChild.firstElementChild;
const cards=[0,1].map(k=>scr.querySelector('.card'+k));
const cos=[0,1].map(k=>{const el=$(`left:0;top:0;width:1080px;height:1920px;z-index:6`,calloutHTML(k,k?3:38));at(el,COVER_END,E0,{anim:'none',fo:.2});return el});

/* count timeline: listing 1 keeps climbing, listing 2 stays; each like adds one */
const UP1=[1.3,2.2,3.6,4.9,6.3,7.7];
const L1=9.55,L2=10.55;
UP1.forEach(t=>ev(t,'pin',.8));
[L1,L2].forEach(t=>{ev(t,'pop',.9);ev(t+.15,'ding',1.15)});
const count=(k,t)=>k===0?38+UP1.filter(x=>t>=x).length+(t>=L1?1:0):3+(t>=L2?1:0);
const lastBump=(k,t)=>{const xs=(k===0?UP1.concat([L1]):[L2]).filter(x=>t>=x);return xs.length?xs[xs.length-1]:-9};

/* finger + ripple (inside the screen) */
const finger=$(`left:0;top:0;width:64px;height:64px;border-radius:32px;background:rgba(17,17,17,.26);border:4px solid #fff;box-shadow:0 4px 12px rgba(17,17,17,.2);display:none;z-index:9`,'',scr);
const ripple=$(`left:0;top:0;width:64px;height:64px;border-radius:32px;border:5px solid ${BLUE};display:none;z-index:9`,'',scr);
/* "+1" floats from each new applicant */
const plus=[0,1].map(()=>$(`left:0;top:0;height:46px;padding:0 14px;border-radius:23px;background:${BLUE};color:#fff;font:700 28px/46px R;direction:ltr;display:none;z-index:8`,'+1',scr));

/* ---------- captions (top) + the prompt ---------- */
caption(392,['חלום,','או סיכוי?'],COVER_END,P0,{say:'חלום, או סיכוי?',fs:112,cols:[INK,BLUE],fo:.12,sfx:'thud'});
const promptHTML=`<div style="position:absolute;left:110px;top:0;width:860px;height:224px;border-radius:60px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:30px;direction:rtl">
  <div style="flex:none;width:84px;height:84px;border-radius:42px;background:${BLUE};display:flex;align-items:center;justify-content:center">
   <svg width="48" height="48" viewBox="0 0 48 48"><path d="M8 8 H40 Q44 8 44 12 V30 Q44 34 40 34 H22 L12 42 V34 H8 Q4 34 4 30 V12 Q4 8 8 8Z" fill="#fff"/></svg></div>
  <div class="w" style="font:600 92px/1.0 F;color:${INK};text-align:center">${N('1')} או ${N('2')}?<br><span style="color:${BLUE}">בתגובות.</span></div></div>`;
at($(`left:0;top:392px;width:1080px;height:224px;z-index:9`,promptHTML),P0,B2,{say:'אחת או שתיים?',dy:30,s0:.85,fo:.15,sfx:'pop2'});
window.PROMPT={t:2.6,text:'1 או 2? בתגובות.'};
caption(392,['בהומי רואים','כמה כבר הגישו.'],B2,B3,{say:'בהומי רואים כמה הגישו.',fs:108,cols:[INK,BLUE],fo:.12,sfx:'whoosh2'});
caption(392,['יודעים מול מה','עומדים.'],B3,E0,{say:'יודעים מול מה עומדים.',fs:108,cols:[INK,BLUE],fo:.12,sfx:'pop'});

/* ---------- brand ending (feature: endCard, at most 1.5 s) ---------- */
endCard(E0,DUR,'רואים כמה הגישו. בכל הארץ.');

/* ---------- footnote ---------- */
at($(`left:0;top:1650px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים והדמויות לדוגמה.</div>`),COVER_END,E0,{anim:'none',fo:0});

/* ---------- per-frame state ---------- */
function update(t){
  // the phone floats gently
  phone.style.transform=`translateY(${Math.sin(t*2.1)*6}px)`;
  [0,1].forEach(k=>{
    const c=cards[k];const n=count(k,t);c.querySelector('.n').textContent=n;
    const lb=lastBump(k,t),bq=Math.sin(seg(t,lb,.35)*Math.PI);
    // the feature beat: both chips light up blue; a bump pulses the chip on every new applicant
    const lit=t>=B2&&t<E0?Math.min(1,seg(t,B2+.15+k*.35,.3)):0;
    const cnt=c.querySelector('.cnt');
    cnt.style.borderColor=lit>0||bq>.05?BLUE:SOFT;cnt.style.transform=`scale(${1+bq*.12+(lit?Math.sin((t-B2)*4.5)*.03*lit:0)})`;cnt.style.transformOrigin='100% 50%';
    const bn=cos[k].querySelector('.bn');bn.textContent=n;bn.parentElement.style.transform=`scale(${1+bq*.15})`;
    // hearts
    const liked=t>=(k?L2:L1);const hb=c.querySelector('.hb');hb.innerHTML=heartSVG(liked?BLUE:'#fff');
    hb.style.background=liked?SOFT:'#fff';hb.style.transform=`scale(${1+Math.sin(seg(t,k?L2:L1,.3)*Math.PI)*.18})`;
    // card 1's photo is alive (the sun breathes, the plant sways)
    c.style.boxShadow=lit?`0 0 0 ${Math.round(4*lit)}px ${PALE}`:'none';
  });
  const sun=cards[0].querySelector('.sun');sun.setAttribute('r',20+Math.sin(t*3)*3);
  cards[0].querySelector('.leaf').setAttribute('transform',`rotate(${Math.sin(t*2.4)*4} 82 126)`);
  // "+1" floats above the chip on each new applicant
  [0,1].forEach(k=>{const lb=lastBump(k,t),q=seg(t,lb,.7);const el=plus[k];
    if(q>0&&q<1){show(el,true);el.style.opacity=1-seg(q,.6,.4);el.style.transform=`translate(${300}px,${CARD[k]+190-q*70}px)`}else show(el,false)});
  // finger: hovers between the two listings during the hook and the prompt, then likes 1 and 2
  let f=null;
  if(t>=COVER_END+.2&&t<B2){const k=(Math.sin((t-COVER_END)*1.6-1.2)+1)/2;f={x:250+Math.sin(t*1.3)*30,y:CARD[0]+150+k*(CARD[1]-CARD[0]),d:false}}
  for(const [tt,k] of [[L1,0],[L2,1]]){if(t>=tt-.6&&t<tt+.35){const q=inOut(seg(t,tt-.6,.6));const [hx,hy]=HEART[k];f={x:hx+150*(1-q),y:hy+90*(1-q),d:t>=tt&&t<tt+.15};break}}
  if(f){show(finger,true);finger.style.transform=`translate(${f.x-32}px,${f.y-32}px) scale(${f.d?.85:1})`}else show(finger,false);
  const rp=[[L1,0],[L2,1]].find(([tt])=>t>=tt&&t<tt+.4);
  if(rp){show(ripple,true);const q=seg(t,rp[0],.4);const [hx,hy]=HEART[rp[1]];ripple.style.opacity=1-q;ripple.style.transform=`translate(${hx-32}px,${hy-32}px) scale(${1+q*1.4})`}else show(ripple,false);
}

function render(t){runItems(t);update(t);turtle(null)}
window.BEATS={payoff:B2,outro:E0};
window.AUDIO={dur:DUR,seed:1058,sections:[[0,B2,'MIN',.22,0,1],[B2,DUR,'DET',.24,1,1]],ticks:[0.4,2.6]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
