// Reel H98 (1098) — Feature / promo (promo: homie is for all of Israel, private people only, free) · style C · voiced. P19. Slot 2026-12-26 13.
// Cover (white): "משכירים חדר / בבאר שבע?" + a street pole with a paper "להשכרה" note (two tear-off tabs gone, a third in
//   the wind) beside a drawn phone (demo) with the same room already published, stamped "בחינם".
// Hook "פתק על עמוד? / הרוח לוקחת." — the tabs flap and tear off one by one in the wind
//   -> prompt "שלחו למי שתולים / פתקים על עמודים." at 3.0 s, the note peels off the pole and flies into the phone
// -> "בהומי, מפרסמים / מכל הארץ." the note lands as a listing ("פורסם"), city chips pop beside the empty pole
// -> "בחינם. / ובלי תיווך." a "בחינם" stamp lands on the listing, the private-people line turns blue + the prompt again
// -> endCard (1.4 s).
const DUR=13.8;
const COVER_END=0.4,P0=3.0,B2=6.2,B3=9.4,E0=12.4;
const SCENES=[['a',0,B2],['b',B2,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';

/* ---------- small static wordmark, frame 0 to the end card ---------- */
const smallWM=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return m};
at(smallWM(),0,E0,{anim:'none',fo:0});

/* ---------- layout ---------- */
const PX=100,PY=705,PW=420,PH=690;          // phone
const SX=PX+16,SY=PY+16,SW=PW-32,SH=PH-32;  // phone screen
const POLEX=880,POLEW=36;                   // street pole (centre x)
const NX=585,NY=790,NW=380,NH=440;          // the paper note
const TABN=7,TABW=46,TABG=6,TABY=272,TABH=150;
const tabX=k=>14+k*(TABW+TABG);

/* ---------- the pole ---------- */
const poleHTML=`<svg style="position:absolute;left:0;top:0" width="1080" height="1920" viewBox="0 0 1080 1920">
  <rect x="${POLEX-POLEW/2}" y="650" width="${POLEW}" height="900" rx="8" fill="#fff" stroke="${INK}" stroke-width="7"/>
  <path d="M${POLEX-POLEW/2} 760 H${POLEX+POLEW/2} M${POLEX-POLEW/2} 1300 H${POLEX+POLEW/2}" stroke="${INK}" stroke-width="6"/>
  <circle cx="${POLEX}" cy="${1000}" r="5" fill="${INK}"/><circle cx="${POLEX}" cy="${1120}" r="5" fill="${INK}"/></svg>`;
// tape strips left on the pole after the note is gone
const tapeHTML=(x,y,r)=>`<div style="position:absolute;left:${x}px;top:${y}px;width:96px;height:34px;background:${PALE};opacity:.95;border-radius:4px;transform:rotate(${r}deg)"></div>`;

/* ---------- the note ---------- */
const phoneIc=(c)=>`<svg width="26" height="26" viewBox="0 0 26 26"><path d="M7 3 L11 3 L13 9 L10 11 Q12 16 15 17 L17 14 L23 16 L23 20 Q22 24 18 23 Q5 20 3 7 Q3 3 7 3Z" fill="${c}"/></svg>`;
const tabHTML=k=>`<div class="tab" data-k="${k}" style="position:absolute;left:${tabX(k)}px;top:${TABY}px;width:${TABW}px;height:${TABH}px;background:#fff;
  border:3px solid ${INK};border-top:3px dashed ${INK};box-sizing:border-box;transform-origin:50% 0">
  <div style="position:absolute;left:7px;top:8px">${phoneIc(BLUE)}</div>
  <div style="position:absolute;left:18px;top:44px;width:6px;height:90px;border-radius:3px;background:${GREY}"></div></div>`;
const noteInner=(torn)=>`<div style="position:absolute;left:0;top:0;width:${NW}px;height:${NH}px">
  <div style="position:absolute;left:0;top:0;width:${NW}px;height:${TABY}px;background:#fff;border:5px solid ${INK};border-bottom:none;box-sizing:border-box;direction:rtl">
    <div class="w" style="position:absolute;left:0;right:0;top:26px;text-align:center;font:600 80px/1 F;color:${INK}">להשכרה</div>
    <div class="w" style="position:absolute;left:0;right:0;top:128px;text-align:center;font:700 40px/1 R;color:${INK}">חדר בדירת שותפים</div>
    <div class="w" style="position:absolute;left:0;right:0;top:186px;text-align:center;font:700 40px/1 R;color:${BLUE}">באר שבע</div></div>
  ${[...Array(TABN).keys()].filter(k=>!torn.includes(k)).map(tabHTML).join('')}
  ${tapeHTML(-30,-14,-24)}${tapeHTML(NW-66,-14,22)}</div>`;

/* ---------- wind lines ---------- */
const windHTML=(off)=>`<svg style="position:absolute;left:0;top:0" width="1080" height="1920" viewBox="0 0 1080 1920"><defs><clipPath id="wc"><rect x="545" y="0" width="535" height="1920"/></clipPath></defs><g clip-path="url(#wc)">
  ${[[1250,1000],[1320,1060],[1390,1120]].map(([y,x0],i)=>`<path d="M${x0-off-(i*40)} ${y} q-60 -30 -120 0 t-120 0" fill="none" stroke="${BLUE}" stroke-width="7" stroke-linecap="round" opacity=".55"/>`).join('')}</g></svg>`;

/* ---------- the phone ---------- */
const phoneFrame=`<div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:56px;background:${INK}"></div>
`;
const roomPhoto=`<svg width="${SW-36}" height="190" viewBox="0 0 352 190"><rect width="352" height="190" rx="20" fill="${SOFT}"/>
  <rect x="206" y="28" width="104" height="88" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M258 28 V116 M206 72 H310" stroke="${INK}" stroke-width="4"/>
  <path d="M36 160 V112 H168 V160" fill="none" stroke="${INK}" stroke-width="5"/><rect x="46" y="96" width="48" height="24" rx="9" fill="#fff" stroke="${INK}" stroke-width="4"/>
  <path d="M22 166 H330" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></svg>`;
const formHTML=`<div style="position:absolute;left:${SX}px;top:${SY}px;width:${SW}px;height:${SH}px;border-radius:42px;background:#fff;overflow:hidden;direction:rtl">
  <div class="w" style="position:absolute;right:28px;top:56px;font:700 44px/1 R;color:${INK}">מודעה חדשה</div>
  ${[['סוג','חדר בדירת שותפים',false],['עיר','באר שבע',true],['תמונות','',false]].map(([l,v,b],i)=>`
   <div style="position:absolute;left:24px;right:24px;top:${136+i*118}px;height:96px;border-radius:22px;border:4px solid ${b?BLUE:INK};box-sizing:border-box">
     <div class="w" style="position:absolute;right:20px;top:-18px;padding:0 10px;background:#fff;font:500 28px/1.2 R;color:${MUTED}">${l}</div>
     <div class="w" style="position:absolute;right:22px;top:24px;font:700 36px/1.2 R;color:${b?BL2:INK}">${v}</div>
     ${i===2?`<div style="position:absolute;right:22px;top:18px;display:flex;gap:12px">${[0,1,2].map(()=>`<div style="width:74px;height:56px;border-radius:10px;background:${SOFT};border:3px solid ${INK}"></div>`).join('')}</div>`:''}</div>`).join('')}
  <div class="btn w" style="position:absolute;left:40px;right:40px;top:${SH-150}px;height:100px;border-radius:50px;background:${BLUE};color:#fff;font:700 46px/100px R;text-align:center">פרסום</div></div>`;
const listingHTML=(stamp,blueLine)=>`<div style="position:absolute;left:${SX}px;top:${SY}px;width:${SW}px;height:${SH}px;border-radius:42px;background:#fff;overflow:hidden;direction:rtl">
  <div class="w" style="position:absolute;right:28px;top:58px;font:700 34px/1 R;color:${INK}">המודעה שלכם</div>
  <div class="w" style="position:absolute;left:24px;top:50px;height:48px;padding:0 14px;border-radius:24px;background:${SOFT};font:700 26px/48px R;color:${BL2}">פורסם</div>
  <div style="position:absolute;left:18px;top:130px">${roomPhoto}</div>
  <div class="w" style="position:absolute;right:28px;top:344px;font:700 42px/1.1 R;color:${INK}">חדר בדירת שותפים</div>
  <div class="w" style="position:absolute;right:28px;top:404px;font:500 36px/1.1 R;color:${MUTED}">באר שבע</div>
  <div class="pl w" style="position:absolute;right:24px;left:24px;top:470px;height:76px;border-radius:38px;background:${blueLine?BLUE:SOFT};color:${blueLine?'#fff':BL2};font:700 32px/76px R;text-align:center">מפרסמים: אנשים פרטיים</div>
  <div class="st w" style="position:absolute;left:44px;top:150px;padding:4px 26px;border:8px solid ${BLUE};border-radius:18px;background:rgba(255,255,255,.94);font:600 80px/1.1 F;color:${BLUE};transform:rotate(-9deg);opacity:${stamp?1:0}">בחינם</div></div>`;

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const FLYC=[430,1120,-38];                    // the tab in flight on the cover: x, y, rot
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  <div style="position:absolute;left:0;top:280px;width:1080px;display:flex;justify-content:center">${WORDMARK.replace('<svg ','<svg style="width:200px;height:auto" ')}</div>
  ${hl(400,'משכירים חדר',INK,118)}${hl(530,'בבאר שבע?',BLUE,118)}
  ${poleHTML}
  <div style="position:absolute;left:${NX}px;top:${NY}px;transform:rotate(-3deg);transform-origin:100% 0">${noteInner([1,4])}</div>
  ${windHTML(40)}
  ${phoneFrame}${listingHTML(true,false)}
  <div style="position:absolute;left:${FLYC[0]+60}px;top:${FLYC[1]-160}px;transform:rotate(${FLYC[2]}deg)">${tabHTML(9).replace('class="tab"','class="x"').replace(/left:\d+px;top:\d+px/,'left:0;top:0')}</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'משכירים חדר בבאר שבע?'};

bg('#fff',0,DUR);

/* ---------- live: the pole (whole reel until the end card) ---------- */
at($(`left:0;top:0;width:1080px;height:1920px;z-index:2`,poleHTML),COVER_END,E0,{anim:'none',fo:0});
// tape remnants once the note is gone
at($(`left:0;top:0;width:1080px;height:1920px;z-index:3`,`<div style="position:absolute;left:${POLEX-40}px;top:${NY-8}px;width:80px;height:30px;background:${PALE};border-radius:4px;transform:rotate(18deg)"></div>`),5.25,E0,{anim:'none',fo:0});

/* ---------- live: the note ---------- */
const TORN0=[1,4];
const TEAR=[[6,0.45],[2,1.35],[5,2.15],[0,2.95],[3,3.7]];   // tab, time it tears off
TEAR.forEach(([k,t])=>ev(t,'swish',.5));
const note=$(`left:${NX}px;top:${NY}px;width:${NW}px;height:${NH}px;z-index:6;transform-origin:100% 0`,noteInner(TORN0));
const tabs=[...note.querySelectorAll('.tab')];
const PEEL=4.2,FREE=5.2,LAND=B2;           // left tape lets go, right tape lets go, lands in the phone
ev(PEEL,'pop',.5);ev(FREE,'whoosh',.7);
at(note,COVER_END,LAND,{anim:'none',fo:0,up:(l,t)=>{
  tabs.forEach(d=>{const k=+d.dataset.k;const tr=TEAR.find(x=>x[0]===k);const tt=tr?tr[1]:99;
    if(t<tt){d.style.transform=`rotate(${Math.sin(t*13+k*1.3)*9}deg)`;d.style.opacity='1';return}
    const f=t-tt;                               // flying away to the left and up
    d.style.transform=`translate(${-520*f-60*f*f}px,${-260*f+120*f*f}px) rotate(${-25-260*f}deg)`;d.style.opacity=String(1-seg(f,.9,.4))});
  let rot=-3+Math.sin(t*5)*1.2,x=0,y=0,s=1;
  if(t>=PEEL){const p=seg(t,PEEL,.5);rot=-3-22*outBack(p)+Math.sin(t*9)*4*p}
  if(t>=FREE){const f=inOut(seg(t,FREE,LAND-FREE));                // to the phone screen
    x=(SX+SW/2-NW/2-NX)*f;y=(SY+SH/2-NH/2-NY)*f-140*Math.sin(f*Math.PI);rot=-25+(25+0)*f+Math.sin(f*Math.PI)*-30;s=1-.15*f}
  note.style.transform=`translate(${x}px,${y}px) rotate(${rot}deg) scale(${s})`;
  note.style.opacity=String(1-seg(t,LAND-.18,.18))}});
// tape pieces on the note
// wind lines (scene a)
const wind=$(`left:0;top:0;width:1080px;height:1920px;z-index:7`);let wl='';
at(wind,COVER_END,B2,{anim:'none',fo:0,up:(l,t)=>{const off=Math.round(((t*420)%640));const s=windHTML(off);if(s!==wl){wind.innerHTML=s;wl=s}
  wind.style.opacity=String(1-seg(t,B2-.4,.4))}});

/* ---------- live: the phone ---------- */
at($(`left:0;top:0;width:1080px;height:1920px;z-index:4`,phoneFrame),COVER_END,E0,{anim:'none',fo:0});
const form=$(`left:0;top:0;width:1080px;height:1920px;z-index:5`,formHTML);
const btn=form.querySelector('.btn');
at(form,COVER_END,LAND+.05,{anim:'none',fo:0,up:(l,t)=>{btn.style.transform=`scale(${1+.05*Math.sin(t*7)})`}});
const lst=$(`left:0;top:0;width:1080px;height:1920px;z-index:5`,listingHTML(false,false));
const st=lst.querySelector('.st'),pl=lst.querySelector('.pl');
const STAMP=B3+.35,PRIV=B3+1.0;
ev(LAND,'ding',1.0);ev(STAMP,'thud',.9);ev(PRIV,'ding',.7);
at(lst,LAND,E0,{anim:'pop',s0:.92,dy:0,fo:0,up:(l,t)=>{const k=seg(t,STAMP,.28);
  st.style.opacity=String(clamp(k*4));st.style.transform=`rotate(-9deg) scale(${k>0?1.9-.9*outBack(k):1.9})`;
  const on=t>=PRIV;pl.style.background=on?BLUE:SOFT;pl.style.color=on?'#fff':BL2;
  pl.style.transform=`scale(${1+Math.sin(seg(t,PRIV,.3)*Math.PI)*.08})`}});

/* ---------- hook ---------- */
caption(400,['פתק על עמוד?','הרוח לוקחת.'],COVER_END,B2,{say:'פתק על עמוד?',fs:118,cols:[INK,BLUE],fo:.15,sfx:'thud'});

/* ---------- the prompt (on screen at 3.0 s) ---------- */
const promptHTML=`<div style="position:absolute;left:90px;top:0;width:900px;height:200px;border-radius:56px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:28px;direction:rtl">
  <div style="width:80px;height:80px;flex:none;border-radius:40px;background:${BLUE};display:flex;align-items:center;justify-content:center">
    <svg width="44" height="44" viewBox="0 0 46 46"><path d="M40 6 L6 20 L19 25 L24 40 Z" fill="#fff"/><path d="M40 6 L19 25" stroke="${BLUE}" stroke-width="3"/></svg></div>
  <div class="w" style="font:600 78px/1.04 F;color:${INK};text-align:center">שלחו למי שתולים<br><span style="color:${BLUE}">פתקים על עמודים.</span></div></div>`;
at($(`left:0;top:1425px;width:1080px;height:200px;z-index:9`,promptHTML),P0,B2+.45,{say:'תשלחו למי שתולים פתקים.',dy:40,s0:.85,fo:.2,sfx:'pop2'});
window.PROMPT={t:3.0,text:'שלחו למי שתולים פתקים על עמודים.'};

/* ---------- beat 2: on homie, from all over the country ---------- */
caption(400,['בהומי, מפרסמים','מכל הארץ.'],B2,B3,{say:'בהומי, מכל הארץ.',fs:118,cols:[INK,BLUE],fo:.1,sfx:'whoosh2'});
const CITIES=['חיפה','ירושלים','באר שבע','אילת'];
CITIES.forEach((c,i)=>{const me=c==='באר שבע';const tt=B2+.55+i*.4;
  const e=$(`left:575px;top:${820+i*125}px;width:270px;height:96px;z-index:8;border-radius:48px;box-sizing:border-box;border:5px solid ${me?BLUE:INK};
    background:${me?BLUE:'#fff'};display:flex;align-items:center;justify-content:center`,`<div class="w" style="font:700 44px/1 R;color:${me?'#fff':INK}">${c}</div>`);
  at(e,tt,E0,{s0:.6,dy:20,fo:.2,sfx:'pop',v:.6,up:(l,t)=>{e.style.opacity=String(t>=B3&&!me?1-.6*seg(t,B3,.4):1);
    e.style.transform=`translateY(${Math.sin(t*3+i)*5}px)`}})});

/* ---------- beat 3: free, and no brokers ---------- */
caption(400,['בחינם.','ובלי תיווך.'],B3,E0,{say:'בחינם, ובלי תיווך.',fs:118,cols:[INK,BLUE],fo:.15,sfx:'pop'});
at($(`left:0;top:1425px;width:1080px;height:200px;z-index:9`,promptHTML),11.0,E0,{anim:'up',dy:30,fo:.15,sfx:'pop2',v:.5});

/* ---------- brand ending (feature: endCard, at most 1.5 s) ---------- */
endCard(E0,DUR,'מפרסמים חדר. בכל הארץ.');

/* ---------- footnote ---------- */
at($(`left:0;top:1665px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים לדוגמה.</div>`),COVER_END,E0,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B2,outro:E0};
window.AUDIO={dur:DUR,seed:1098,sections:[[0,B2,'FC',.24,0,1],[B2,DUR,'POP',.26,1,1]],ticks:[0.4,3.0]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
