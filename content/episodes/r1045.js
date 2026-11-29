// Reel H45 (1045) — Renting smart story · style B · voiced. S8: "מה המצלמה לא מראה" (cut to one moment, two tip beats). Slot 2026-11-29 20.
// Cover (black): "בסרטון: שקט. / בסיור: אוטובוס." + two white cards side by side: right "בסרטון" = a phone playing a muted
//   video tour of a calm room; left "בסיור" = the same window for real, a blue bus passing with sound waves coming in.
// Hook: the video plays on mute while the bus drives past and the glass rattles -> "הסרטון? / מושתק." -> prompt "שמרו לסיור הבא." at 2.95 s
// -> beat 1: the real window slides open, the waves grow ("בסיור, פותחים / חלון." · ושומעים את הרחוב.)
// -> beat 2: both cards turn to the tap; on video it shines, for real the lever turns all the way and it only drips ("ופותחים / ברז.")
// -> payoff: the real card ticks, "הסיור / מחליט." + the prompt again -> white brand ending (0.8 s).
const DUR=13.6;
const COVER_END=0.4,P0=2.95,B1=5.6,B2=8.8,E0=11.0,WM=12.8;
const SCENES=[['a',0,B1],['b',B1,DUR]];
Tt.style.zIndex=50;
const GREY='#6B7280',LINEC='#D6DCE6';

/* ---------- small static wordmark (white on black), frame 0 until the brand ending ---------- */
const wmW=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';m.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));return m};
at(wmW(),0,WM,{anim:'none',fo:0});

/* ---------- the two cards, 430 x 600 each ---------- */
const CY=720,CW=430,CH=600,XV=560,XR=90;   // XV = video card (right, read first), XR = real visit card (left)
const pill=(t)=>`<div style="position:absolute;left:0;top:26px;width:${CW}px;display:flex;justify-content:center"><div class="w" style="height:72px;padding:0 34px;border-radius:36px;background:${INK};color:#fff;font:700 44px/72px R">${t}</div></div>`;
// the real window: frame 350 x 300, a bus passes outside, two sliding panes
const windowHTML=`<div class="win" style="position:absolute;left:40px;top:120px;width:350px;height:300px">
  <div style="position:absolute;left:0;top:0;width:350px;height:300px;border-radius:14px;overflow:hidden;background:${SOFT}">
    <div style="position:absolute;left:0;top:236px;width:350px;height:64px;background:#fff"></div>
    <div style="position:absolute;left:0;top:232px;width:350px;height:6px;background:${INK}"></div>
    <div class="bus" style="position:absolute;left:0;top:112px;width:230px;height:126px">
      <svg width="230" height="126" viewBox="0 0 230 126"><rect x="4" y="4" width="222" height="96" rx="18" fill="${BLUE}" stroke="${INK}" stroke-width="6"/>
      ${[0,1,2,3].map(i=>`<rect x="${18+i*50}" y="20" width="38" height="36" rx="6" fill="#fff"/>`).join('')}
      <rect x="4" y="70" width="222" height="8" fill="${INK}"/><circle cx="52" cy="104" r="18" fill="${INK}"/><circle cx="178" cy="104" r="18" fill="${INK}"/>
      <circle cx="52" cy="104" r="6" fill="#fff"/><circle cx="178" cy="104" r="6" fill="#fff"/></svg></div></div>
  <div class="pl" style="position:absolute;left:0;top:0;width:175px;height:300px;border:8px solid ${INK};box-sizing:border-box;border-radius:14px 0 0 14px;background:rgba(255,255,255,.18)">
    <div style="position:absolute;left:30px;top:40px;width:10px;height:90px;background:#fff;opacity:.8;transform:rotate(20deg)"></div></div>
  <div class="pr" style="position:absolute;left:175px;top:0;width:175px;height:300px;border:8px solid ${INK};box-sizing:border-box;border-radius:0 14px 14px 0;background:rgba(255,255,255,.18)">
    <div style="position:absolute;left:30px;top:40px;width:10px;height:90px;background:#fff;opacity:.8;transform:rotate(20deg)"></div></div>
  <div style="position:absolute;left:-14px;top:296px;width:378px;height:16px;border-radius:8px;background:${INK}"></div></div>
  <svg class="waves" style="position:absolute;left:65px;top:430px" width="300" height="150" viewBox="0 0 300 150">
  ${[0,1,2].map(i=>`<path class="wv" d="M${110-i*40} ${14+i*34} Q150 ${44+i*48} ${190+i*40} ${14+i*34}" stroke="${BLUE}" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')}</svg>`;
// the tap: spout, lever, basin; drops fall from the spout
const tapSVG=(w,h,shine)=>`<svg width="${w}" height="${h}" viewBox="0 0 350 420"><rect x="40" y="20" width="270" height="40" rx="14" fill="${SOFT}" stroke="${INK}" stroke-width="6"/>
  <path d="M150 60 V110 H230 Q262 110 262 142 V160" stroke="${INK}" stroke-width="26" fill="none" stroke-linejoin="round"/>
  <path d="M150 60 V110 H230 Q262 110 262 142 V160" stroke="#fff" stroke-width="12" fill="none" stroke-linejoin="round"/>
  <g class="lever"><rect x="118" y="34" width="64" height="30" rx="10" fill="${INK}"/><rect x="146" y="-2" width="12" height="44" rx="6" fill="${INK}" transform="rotate(0 152 46)"/></g>
  <path d="M30 300 H320 Q320 400 175 400 Q30 400 30 300 Z" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
  <ellipse cx="200" cy="330" rx="16" ry="7" fill="${INK}"/>
  ${shine?`<path d="M300 170 L310 196 L336 206 L310 216 L300 242 L290 216 L264 206 L290 196 Z" fill="${BLUE}"/><path d="M80 190 L86 204 L100 210 L86 216 L80 230 L74 216 L60 210 L74 204 Z" fill="${BLUE}"/>`:''}</svg>`;
const realTapHTML=`<div class="tap" style="position:absolute;left:40px;top:120px;width:350px;height:420px">${tapSVG(350,420,false)}
  ${[0,1,2].map(i=>`<div class="dr" style="position:absolute;left:254px;top:160px;width:16px;height:22px;border-radius:50% 50% 50% 50% / 60% 60% 40% 40%;background:${BLUE}"></div>`).join('')}</div>`;
// the phone with the video tour
const roomSVG=`<svg width="226" height="300" viewBox="0 0 226 300"><rect x="0" y="0" width="226" height="300" fill="${SOFT}"/>
  <rect x="58" y="34" width="110" height="92" rx="8" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M113 34 V126" stroke="${INK}" stroke-width="5"/>
  <path d="M0 218 H226" stroke="${INK}" stroke-width="4"/><rect x="34" y="168" width="158" height="58" rx="18" fill="${BLUE}"/><rect x="24" y="186" width="30" height="48" rx="12" fill="${BL2}"/><rect x="172" y="186" width="30" height="48" rx="12" fill="${BL2}"/>
  <rect x="150" y="100" width="44" height="64" rx="6" fill="#fff" stroke="${INK}" stroke-width="4" opacity="0"/></svg>`;
const phoneHTML=`<div class="ph" style="position:absolute;left:90px;top:112px;width:250px;height:460px;border-radius:40px;background:${INK}">
  <div style="position:absolute;left:12px;top:40px;width:226px;height:380px;border-radius:16px;overflow:hidden;background:${SOFT}">
    <div class="scrA" style="position:absolute;left:0;top:0">${roomSVG}</div>
    <div class="scrB" style="position:absolute;left:18px;top:30px;display:none">${tapSVG(190,228,true)}</div>
    <div style="position:absolute;left:0;top:300px;width:226px;height:80px;background:#fff"></div>
    <svg style="position:absolute;left:16px;top:322px" width="34" height="38" viewBox="0 0 34 38"><path d="M4 2 L32 19 L4 36 Z" fill="${INK}"/></svg>
    <div style="position:absolute;left:62px;top:336px;width:146px;height:10px;border-radius:5px;background:${LINEC}"><div class="prog" style="position:absolute;left:0;top:0;height:10px;width:40%;border-radius:5px;background:${BLUE}"></div></div>
    <div class="mute" style="position:absolute;right:12px;top:12px;width:66px;height:66px;border-radius:33px;background:${INK}">
      <svg width="66" height="66" viewBox="0 0 66 66"><path d="M14 26 H24 L36 16 V50 L24 40 H14 Z" fill="#fff"/><path d="M42 24 L56 42 M56 24 L42 42" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg></div></div>
  <div style="position:absolute;left:95px;top:16px;width:60px;height:10px;border-radius:5px;background:#3A3A3A"></div></div>`;
const videoCardHTML=`<div class="cd" style="position:absolute;left:0;top:0;width:${CW}px;height:${CH}px;border-radius:36px;background:#fff;border:6px solid #fff;box-sizing:border-box;direction:rtl">${pill('בסרטון')}${phoneHTML}</div>`;
const realCardHTML=`<div class="cd" style="position:absolute;left:0;top:0;width:${CW}px;height:${CH}px;border-radius:36px;background:#fff;border:6px solid #fff;box-sizing:border-box;direction:rtl">${pill('בסיור')}
  <div class="grA">${windowHTML}</div><div class="grB" style="display:none">${realTapHTML}</div>
  <div class="ok" style="position:absolute;left:24px;top:20px;width:84px;height:84px;display:none"><svg width="84" height="84" viewBox="0 0 70 70"><circle cx="35" cy="35" r="33" fill="${BLUE}"/><path d="M19 36 L30 47 L51 24" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>`;
const busX=(t)=>(((t-COVER_END)*180+290)%640)-230;   // 60 px at the cover, passes every ~3.6 s

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  <div style="position:absolute;left:0;top:280px;width:1080px;display:flex;justify-content:center">${WORDMARK.replace('<svg ','<svg style="width:200px;height:auto" ').replace(/<path /g,'<path fill="#fff" ')}</div>
  ${hl(410,'בסרטון: שקט.','#fff',112)}${hl(540,'בסיור: אוטובוס.',BLUE,112)}
  <div style="position:absolute;left:${XV}px;top:${CY}px;width:${CW}px;height:${CH}px">${videoCardHTML}</div>
  <div class="cr" style="position:absolute;left:${XR}px;top:${CY}px;width:${CW}px;height:${CH}px">${realCardHTML}</div>`);
cov.querySelector('.cr .bus').style.transform=`translateX(${busX(COVER_END)}px)`;
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'בסרטון: שקט. בסיור: אוטובוס.'};

/* ---------- live scene (black) ---------- */
bg(INK,0,WM);
const vc=$(`left:${XV}px;top:${CY}px;width:${CW}px;height:${CH}px`,videoCardHTML);
const rc=$(`left:${XR}px;top:${CY}px;width:${CW}px;height:${CH}px`,realCardHTML);
const V=s=>vc.querySelector(s),R_=s=>rc.querySelector(s);
at(vc,COVER_END,WM,{anim:'none',fo:0,up:(l,t)=>{
  V('.prog').style.width=(40+((t-COVER_END)*9)%60)+'%';
  const tapOn=t>=B2;show(V('.scrA'),!tapOn);show(V('.scrB'),tapOn);
  V('.mute').style.transform=`scale(${1+.08*Math.max(0,Math.sin(t*6))})`;
  vc.style.opacity=t>=B1&&t<B2?.55:(t>=E0?.45:1)}});
at(rc,COVER_END,WM,{anim:'none',fo:0,up:(l,t)=>{
  const tapOn=t>=B2;show(R_('.grA'),!tapOn);show(R_('.grB'),tapOn);
  // the window: bus, rattling glass, the right pane slides open at beat 1
  const bx=busX(t);R_('.bus').style.transform=`translateX(${bx}px)`;
  const near=clamp(1-Math.abs(bx-60)/220);const op=outCubic(seg(t,B1+.3,.45));
  const rat=near*Math.sin(t*70)*3*(1-op);
  R_('.pl').style.transform=`translateX(${rat}px)`;R_('.pr').style.transform=`translateX(${-op*168+rat}px)`;
  const amp=.55+.45*op;
  R_('.waves').querySelectorAll('.wv').forEach((p,i)=>{const k=.5+.5*Math.sin(t*7-i*1.1);p.style.opacity=(.25+.75*k*Math.max(near,.35))*amp;});
  R_('.waves').style.transform=`scale(${.8+.35*op})`;R_('.waves').style.transformOrigin='150px 0';
  // the tap: the lever turns all the way, it still only drips
  const lv=outBack(seg(t,B2+.35,.4));R_('.lever').setAttribute('transform',`rotate(${-48*lv} 150 50)`);
  R_('.grB').querySelectorAll('.dr').forEach((d,i)=>{const ph=((t-B2)*0.9+i/3)%1;d.style.transform=`translateY(${ph*150}px)`;d.style.opacity=t>=B2+.2&&ph<.92?1:0});
  // payoff: the real visit wins
  const won=t>=E0;R_('.cd').style.borderColor=won||(t>=B1&&t<E0)?BLUE:'#fff';show(R_('.ok'),won);
  R_('.ok').style.transform=`scale(${won?outBack(seg(t,E0+.1,.35)):0})`}});
[1.15,4.75,8.35].forEach(t=>ev(t,'whoosh2',.45));
ev(B1+.3,'swish',.9);ev(B2+.35,'pin',.6);[0,1,2,3].forEach(i=>ev(B2+.8+i*1.1,'pin',.25));ev(E0+.1,'ding',1.1);

/* ---------- hook ---------- */
caption(410,['הסרטון?','מושתק.'],COVER_END,B1,{say:'הסרטון? מושתק.',fs:124,cols:['#fff',BLUE],fo:.1,sfx:'thud'});

/* ---------- the prompt (by 3 s), under the cards ---------- */
const promptHTML=(fs=88)=>`<div style="position:absolute;left:90px;top:0;width:900px;height:140px;border-radius:70px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:26px;direction:rtl">
  <svg width="50" height="66" viewBox="0 0 54 70"><path d="M6 4 H48 V64 L27 48 L6 64 Z" fill="${BLUE}"/></svg>
  <div class="w" style="font:600 ${fs}px/1 F;color:${INK}">שמרו לסיור הבא.</div></div>`;
at($(`left:0;top:1365px;width:1080px;height:140px;z-index:9`,promptHTML()),P0,B1,{say:'תשמרו לסיור הבא.',dy:40,s0:.85,fo:.15,sfx:'pop2'});
window.PROMPT={t:2.95,text:'שמרו לסיור הבא.'};

/* ---------- beat 1: open the window ---------- */
caption(410,['בסיור, פותחים','חלון.'],B1,B2,{say:'בסיור, פותחים חלון.',fs:124,cols:['#fff',BLUE],fo:.1,sfx:'whoosh'});
at($(`left:0;top:1390px;width:1080px;text-align:center;z-index:9`,`<div class="w" style="font:500 56px/1.2 R;color:${PALE}">ושומעים את הרחוב.</div>`),B1+.6,B2,{anim:'up',dy:30,fo:.12});

/* ---------- beat 2: open the tap ---------- */
caption(410,['ופותחים','ברז.'],B2,E0,{say:'ופותחים ברז.',fs:124,cols:['#fff',BLUE],fo:.1,sfx:'whoosh2'});
at($(`left:0;top:1390px;width:1080px;text-align:center;z-index:9`,`<div class="w" style="font:500 56px/1.2 R;color:${PALE}">את הלחץ, המצלמה לא מראה.</div>`),B2+.7,E0,{anim:'up',dy:30,fo:.12});

/* ---------- payoff + the prompt again ---------- */
caption(410,['הסיור','מחליט.'],E0,WM,{say:'הסיור מחליט.',fs:124,cols:['#fff',BLUE],fo:.1,sfx:'pop'});

/* ---------- footnote ---------- */
at($(`left:0;top:1560px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">טיפים כלליים. הדירה לדוגמה.</div>`),COVER_END,WM,{anim:'none',fo:0});

/* ---------- brand ending (white) ---------- */
bg('#fff',WM,DUR);
at($(`left:0;top:1365px;width:1080px;height:140px;z-index:9`,promptHTML(84)),E0,DUR,{anim:'up',dy:30,fo:0,sfx:'pop2',v:.6});
wordmark(WM,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B1,outro:E0};
window.AUDIO={dur:DUR,seed:1045,sections:[[0,B1,'MIN',.13,1,0],[B1,E0,'CG',.15,0,1],[E0,DUR,'FC',.15,1,1]],ticks:[0.4,2.95]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
