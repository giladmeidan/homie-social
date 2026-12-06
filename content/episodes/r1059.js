// Reel H59 (1059) — Renting smart story · style B · voiced. S9: "לפני שעוזבים" (cut to one moment, two tip beats:
//   the same photo angles as on move-in day, and the keys returned with a written message). Slot 2026-12-06 20.
// Cover (black): "עוזבים דירה? / צלמו כמו בכניסה." + a white panel: the empty room on the last day (window, AC unit,
//   switch, three keys on the floor) and the phone held up showing the move-in photo of the same corner (sofa, plant, "יום הכניסה").
// Hook: the phone sways, the old photo on it -> "ככה / קיבלתם אותה." -> prompt "שמרו ליום היציאה." at 2.6 s (stays)
// -> beat 1: the phone turns to the camera, the old sofa as a dashed ghost, it lines up, shutter, "יום היציאה" ("מצלמים / מאותה פינה.")
// -> beat 2: the three keys hop into the phone, a message "החזרתי 3 מפתחות." is sent and answered ("ומפתחות? / בהודעה.")
// -> payoff: both photos side by side with a tick, "יוצאים / כמו שנכנסתם." -> white brand ending (0.8 s) with the prompt.
const DUR=13.8;
const COVER_END=0.4,P0=2.6,B1=5.5,B2=8.4,E0=11.1,WM=13.0;
const SCENES=[['a',0,B1],['b',B1,DUR]];
Tt.style.zIndex=50;
const GREY='#6B7280',LINEC='#D6DCE6';

/* ---------- small static wordmark (white on black), frame 0 until the brand ending ---------- */
const wmW=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';m.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));return m};
at(wmW(),0,WM,{anim:'none',fo:0});

/* ---------- the room (white panel) ---------- */
const PX=90,PY=720,PW=900,PH=600;
const keySVG=(c=INK)=>`<svg width="86" height="40" viewBox="0 0 86 40"><circle cx="18" cy="20" r="15" fill="none" stroke="${c}" stroke-width="7"/><path d="M33 20 H82 M64 20 V33 M76 20 V30" stroke="${c}" stroke-width="7" stroke-linecap="round"/></svg>`;
// the corner, drawn in a 600 x 430 box (wall + floor), used big in the room and small on the phone
const corner=(o={})=>`<svg width="${o.w||600}" height="${o.h||430}" viewBox="0 0 600 430" preserveAspectRatio="xMidYMid slice">
  <rect x="0" y="0" width="600" height="430" fill="${SOFT}"/><rect x="0" y="330" width="600" height="100" fill="#fff"/>
  <path d="M0 330 H600" stroke="${INK}" stroke-width="6"/><path d="M0 318 H600" stroke="${INK}" stroke-width="3" opacity=".35"/>
  <rect x="60" y="70" width="210" height="200" rx="10" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M165 70 V270 M60 170 H270" stroke="${INK}" stroke-width="5"/>
  <rect class="sun" x="92" y="100" width="40" height="40" rx="20" fill="${BLUE}"/>
  <rect x="44" y="268" width="242" height="14" rx="7" fill="${INK}"/>
  <rect x="340" y="56" width="200" height="60" rx="12" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M360 98 H520" stroke="${INK}" stroke-width="4"/>
  <rect x="350" y="200" width="34" height="48" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="362" y="212" width="10" height="20" rx="3" fill="${INK}"/>
  ${o.furn?`<g><rect x="300" y="236" width="270" height="88" rx="22" fill="${BLUE}"/><rect x="282" y="262" width="44" height="68" rx="14" fill="${BL2}"/><rect x="548" y="262" width="44" height="68" rx="14" fill="${BL2}"/>
    <rect x="80" y="300" width="56" height="30" rx="6" fill="${INK}"/><path d="M108 300 C90 260 70 250 66 226 M108 300 C112 256 126 240 140 222 M108 300 C104 270 100 250 108 214" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/></g>`:''}
  ${o.ghost?`<g class="ghost" fill="none" stroke="${BLUE}" stroke-width="6" stroke-dasharray="16 12"><rect x="300" y="236" width="270" height="88" rx="22"/><path d="M108 300 C90 260 70 250 66 226 M108 300 C104 270 100 250 108 214"/></g>`:''}
</svg>`;
const roomHTML=`<div style="position:absolute;left:0;top:0;width:${PW}px;height:${PH}px;border-radius:36px;overflow:hidden;background:#fff">
  <div style="position:absolute;left:0;top:0">${corner({w:900,h:645})}</div>
  <div class="keys" style="position:absolute;left:150px;top:520px;width:300px;height:60px">
    ${[0,1,2].map(i=>`<div class="k" style="position:absolute;left:${i*92}px;top:${i%2?6:0}px;transform:rotate(${[-12,8,-4][i]}deg)">${keySVG()}</div>`).join('')}</div>
  <div class="bk w" style="position:absolute;left:28px;top:24px;height:64px;padding:0 28px;border-radius:32px;background:${INK};color:#fff;font:700 40px/64px R;direction:rtl">היום האחרון</div></div>`;

/* ---------- the phone, 300 x 560: three screens (old photo / camera / chat) ---------- */
const PHX=650,PHY=770,SW=272,SH=470;
const stamp=(t,c)=>`<div style="position:absolute;left:0;top:340px;width:${SW}px;display:flex;justify-content:center"><div class="w" style="height:58px;padding:0 22px;border-radius:29px;background:${c};color:#fff;font:700 34px/58px R;direction:rtl">${t}</div></div>`;
const phoneHTML=`<div class="ph" style="position:absolute;left:0;top:0;width:300px;height:560px;border-radius:44px;background:${INK}">
  <div style="position:absolute;left:14px;top:46px;width:${SW}px;height:${SH}px;border-radius:18px;overflow:hidden;background:#fff">
    <div class="sA" style="position:absolute;left:0;top:0">
      <div style="position:absolute;left:0;top:0;width:${SW}px;height:330px;overflow:hidden">${corner({w:272,h:330,furn:true})}</div>
      ${stamp('יום הכניסה',INK)}
      <div class="w" style="position:absolute;left:0;top:414px;width:${SW}px;text-align:center;font:500 30px/1 R;color:${GREY};direction:rtl">התמונות · כניסה</div></div>
    <div class="sB" style="position:absolute;left:0;top:0;display:none">
      <div class="cam" style="position:absolute;left:0;top:0;width:${SW}px;height:330px;overflow:hidden">${corner({w:272,h:330,ghost:true})}</div>
      <svg style="position:absolute;left:14px;top:14px" width="244" height="302" viewBox="0 0 244 302" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round">
        <path d="M2 34 V2 H34 M210 2 H242 V34 M242 268 V300 H210 M34 300 H2 V268"/></svg>
      <div class="flash" style="position:absolute;left:0;top:0;width:${SW}px;height:330px;background:#fff;opacity:0"></div>
      <div class="st2" style="display:none">${stamp('יום היציאה',BLUE)}</div>
      <div class="shut" style="position:absolute;left:${SW/2-34}px;top:398px;width:68px;height:68px;border-radius:34px;border:7px solid ${INK};box-sizing:border-box"><div style="position:absolute;left:7px;top:7px;width:40px;height:40px;border-radius:20px;background:${BLUE}"></div></div></div>
    <div class="sC" style="position:absolute;left:0;top:0;width:${SW}px;height:${SH}px;display:none;direction:rtl">
      <div style="position:absolute;left:0;top:0;width:${SW}px;height:74px;background:${SOFT};border-bottom:3px solid ${LINEC}"></div>
      <div class="w" style="position:absolute;right:20px;top:0;font:700 32px/74px R;color:${INK}">בעלי הדירה</div>
      <div class="kin" style="position:absolute;right:16px;top:104px;width:196px;height:60px;border-radius:22px 22px 6px 22px;background:${SOFT}">
        ${[0,1,2].map(i=>`<div class="ki" style="position:absolute;left:${10+i*60}px;top:12px;transform:scale(.62);transform-origin:0 0">${keySVG(BLUE)}</div>`).join('')}</div>
      <div class="m1 w" style="position:absolute;right:16px;top:178px;width:248px;padding:14px 14px;box-sizing:border-box;border-radius:22px 22px 6px 22px;background:${BLUE};color:#fff;font:600 28px/1.2 R;white-space:nowrap">החזרתי 3 מפתחות.</div>
      <div class="m1s w" style="position:absolute;right:20px;top:274px;font:500 26px/1 R;color:${GREY}">נשלח ✓✓</div>
      <div class="m2 w" style="position:absolute;left:16px;top:316px;padding:14px 16px;white-space:nowrap;box-sizing:border-box;border-radius:22px 22px 22px 6px;background:#EEF0F3;color:${INK};font:600 28px/1.2 R">קיבלתי. תודה!</div></div>
  </div>
  <div style="position:absolute;left:115px;top:18px;width:70px;height:12px;border-radius:6px;background:#3A3A3A"></div></div>`;

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  <div style="position:absolute;left:0;top:280px;width:1080px;display:flex;justify-content:center">${WORDMARK.replace('<svg ','<svg style="width:200px;height:auto" ').replace(/<path /g,'<path fill="#fff" ')}</div>
  ${hl(410,'עוזבים דירה?','#fff',112)}${hl(540,'צלמו כמו בכניסה.',BLUE,104)}
  <div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px">${roomHTML}</div>
  <div style="position:absolute;left:${PHX}px;top:${PHY}px;width:300px;height:560px;transform:rotate(-4deg)">${phoneHTML}</div>
  <div class="w" style="position:absolute;left:0;top:1560px;width:1080px;text-align:center;font:500 34px/1.2 R;color:${GREY}">טיפים כלליים, לא ייעוץ משפטי. הדירה לדוגמה.</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'עוזבים דירה? צלמו כמו בכניסה.'};

/* ---------- live scene (black) ---------- */
bg(INK,0,WM);
const room=$(`left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px`,roomHTML);
const R_=s=>room.querySelector(s);
const ph=$(`left:${PHX}px;top:${PHY}px;width:300px;height:560px;z-index:5`,phoneHTML);
const P_=s=>ph.querySelector(s);
const KHOP=B2+.25;
at(room,COVER_END,WM,{anim:'none',fo:0,up:(l,t)=>{
  R_('.sun').setAttribute('transform',`translate(0 ${6*Math.sin(t*2.2)})`);
  R_('.keys').querySelectorAll('.k').forEach((k,i)=>{const a=KHOP+i*.22,p=seg(t,a,.45);
    const jig=t<a?2*Math.sin(t*9+i*2):0;
    k.style.transform=`translate(${outCubic(p)*(640-i*60)}px,${-outCubic(p)*360-Math.sin(p*Math.PI)*120+jig}px) rotate(${[-12,8,-4][i]+p*200}deg) scale(${1-p*.5})`;
    k.style.opacity=p>=1?0:1});
  room.style.opacity=t>=E0?0:1}});
at(ph,COVER_END,WM,{anim:'none',fo:0,up:(l,t)=>{
  // hand-held sway; at beat 1 the phone searches for the angle and settles
  const settle=outCubic(seg(t,B1+.2,1.0));
  const sw=t<B1?1:(1-settle)*1.4;
  const rot=-4+3*Math.sin(t*2.4)*sw*(t<B1?.6:1), dx=14*Math.sin(t*1.7)*sw, dy=8*Math.sin(t*2.9)*sw;
  const lift=t>=E0?-outCubic(seg(t,E0,.4))*40:0;
  ph.style.transform=`translate(${dx-(t>=B1&&t<B2?40*settle:0)}px,${dy+lift}px) rotate(${t>=B1&&t<E0?rot*(1-settle)+0:rot}deg)`;
  const mode=t<B1?'A':(t<B2?'B':'C');
  show(P_('.sA'),mode==='A'||t>=E0);show(P_('.sB'),mode==='B'&&t<E0);show(P_('.sC'),mode==='C'&&t<E0);
  // camera: the room drifts until it lines up with the dashed ghost of the old sofa
  const off=(1-settle);P_('.cam svg').style.transform=`translate(${-38*off*Math.cos(t*3)}px,${22*off}px) scale(${1+.12*off})`;
  const shot=B1+1.4;P_('.flash').style.opacity=t>=shot?Math.max(0,1-(t-shot)/.35):0;
  show(P_('.st2'),t>=shot);P_('.shut').style.transform=`scale(${t>=shot&&t<shot+.2?.85:1})`;
  P_('.ghost').style.opacity=t>=shot?.35:.9;
  // chat: keys land in the first bubble, then the message, then the reply
  P_('.kin').querySelectorAll('.ki').forEach((k,i)=>{k.style.opacity=t>=KHOP+i*.22+.45?1:0});
  const m1=t>=B2+1.25,m2=t>=B2+2.1;show(P_('.m1'),m1);show(P_('.m1s'),m1);show(P_('.m2'),m2);
  P_('.m1').style.transform=`scale(${m1?outBack(seg(t,B2+1.25,.3)):0})`;P_('.m1').style.transformOrigin='100% 100%';
  P_('.m2').style.transform=`scale(${m2?outBack(seg(t,B2+2.1,.3)):0})`;P_('.m2').style.transformOrigin='0 100%';
  ph.style.opacity=t>=E0?0:1}});
ev(B1+1.4,'pin',.9);[0,1,2].forEach(i=>ev(KHOP+i*.22+.42,'pin',.35));ev(B2+1.25,'pop2',.7);ev(B2+2.1,'pop2',.6);

/* ---------- payoff: the two photos side by side, the same corner, a tick ---------- */
const pairHTML=`<div style="position:absolute;left:0;top:0;width:900px;height:600px;direction:rtl">
  ${[['יום הכניסה',INK,true,470],['יום היציאה',BLUE,false,30]].map(([t,c,f,x])=>`<div style="position:absolute;left:${x}px;top:60px;width:400px;height:440px;border-radius:30px;background:#fff;overflow:hidden">
    <div style="position:absolute;left:0;top:0;width:400px;height:330px;overflow:hidden">${corner({w:400,h:330,furn:f})}</div>
    <div style="position:absolute;left:0;top:354px;width:400px;display:flex;justify-content:center"><div class="w" style="height:62px;padding:0 26px;border-radius:31px;background:${c};color:#fff;font:700 36px/62px R">${t}</div></div></div>`).join('')}
  <div class="tk" style="position:absolute;left:408px;top:228px;width:84px;height:84px"><svg width="84" height="84" viewBox="0 0 70 70"><circle cx="35" cy="35" r="33" fill="${BLUE}" stroke="${INK}" stroke-width="4"/><path d="M19 36 L30 47 L51 24" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>`;
const pair=$(`left:${PX}px;top:${PY}px;width:900px;height:600px;z-index:6`,pairHTML);
at(pair,E0,WM,{anim:'pop',dy:60,s0:.9,fo:.1,sfx:'whoosh2',up:(l)=>{pair.querySelector('.tk').style.transform=`scale(${outBack(seg(l,.45,.35))})`}});
ev(E0+.45,'ding',1.1);

/* ---------- hook ---------- */
caption(410,['ככה','קיבלתם אותה.'],COVER_END,B1,{say:'ככה קיבלתם אותה.',fs:120,cols:['#fff',BLUE],fo:.1,sfx:'thud'});

/* ---------- the prompt (by 3 s), under the room, stays to the end ---------- */
const promptHTML=(fs=86)=>`<div style="position:absolute;left:90px;top:0;width:900px;height:140px;border-radius:70px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:26px;direction:rtl">
  <svg width="50" height="66" viewBox="0 0 54 70"><path d="M6 4 H48 V64 L27 48 L6 64 Z" fill="${BLUE}"/></svg>
  <div class="w" style="font:600 ${fs}px/1 F;color:${INK}">שמרו ליום היציאה.</div></div>`;
at($(`left:0;top:1365px;width:1080px;height:140px;z-index:9`,promptHTML()),P0,WM,{say:'תשמרו ליום היציאה.',dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:2.6,text:'שמרו ליום היציאה.'};

/* ---------- beat 1: the same corner, the same angle ---------- */
caption(410,['מצלמים','מאותה פינה.'],B1,B2,{say:'מצלמים מאותה פינה.',fs:120,cols:['#fff',BLUE],fo:.1,sfx:'whoosh'});

/* ---------- beat 2: the keys, with a message ---------- */
caption(410,['ומפתחות?','בהודעה.'],B2,E0,{say:'ומפתחות? בהודעה.',fs:120,cols:['#fff',BLUE],fo:.1,sfx:'whoosh2'});

/* ---------- payoff ---------- */
caption(410,['יוצאים','כמו שנכנסתם.'],E0,WM,{say:'כמו שנכנסתם.',fs:120,cols:['#fff',BLUE],fo:.1,sfx:'pop'});

/* ---------- footnote ---------- */
at($(`left:0;top:1560px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">טיפים כלליים, לא ייעוץ משפטי. הדירה לדוגמה.</div>`),COVER_END,WM,{anim:'none',fo:0});

/* ---------- brand ending (white) ---------- */
bg('#fff',WM,DUR);
at($(`left:0;top:1365px;width:1080px;height:140px;z-index:9`,promptHTML(82)),WM,DUR,{anim:'none',fo:0});
wordmark(WM,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B1,outro:E0};
window.AUDIO={dur:DUR,seed:1059,sections:[[0,B1,'CG',.14,0,1],[B1,E0,'POP',.15,1,1],[E0,DUR,'DET',.15,1,0]],ticks:[0.4,2.6]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
