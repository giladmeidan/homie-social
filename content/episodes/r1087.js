// Reel H87 (1087) — Renting smart story · style B · voiced. S11: "הביקור השני" (cut to one moment and two tip beats:
//   come back at the hour you will be home, and check the parking and what is downstairs). Slot 2026-12-20 20.
// Cover (black): "ראיתם בבוקר? / תחזרו בערב." + one white street panel split down the middle: right half 11:00
//   (blue sun, empty parking bays, the restaurant's shutter down), left half 21:00 (night sky, moon, every bay full,
//   the restaurant open with blue fumes rising to the flat's window). Chips 11:00 / 21:00.
// Hook "בבוקר? שקט. / ובערב?" while the same street fast-forwards: the clock chip runs 11:00 -> 21:00, the sky goes dark,
//   cars roll into every bay, the shutter rolls up -> prompt "שמרו לסיור השני." at 3.0 s (stays)
// -> beat 1 "בערב: / איפה חונים?" your blue car circles the block on a dashed loop, the P sign says "מלא"
// -> beat 2 "ומה עולה / מהמסעדה?" blue fumes rise from the restaurant into the flat's window
// -> payoff "סיור שני. / בשעה שלכם." a chip "סיור 2 · 21:00" ticks -> white brand ending (0.8 s) with the prompt.
const DUR=13.6;
const COVER_END=0.4,P0=3.0,B1=5.8,B2=8.7,B3=11.4,WM=12.8;
const SCENES=[['a',0,B1],['b',B1,DUR]];
Tt.style.zIndex=50;
const GREY='#6B7280',ROAD='#DDE3EC';

/* ---------- small static wordmark (white on black), frame 0 until the brand ending ---------- */
const wmW=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';m.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));return m};
at(wmW(),0,WM,{anim:'none',fo:0});

/* ---------- the street panel (900 x 600) ---------- */
const PX=90,PY=700,PW=900,PH=600;
const BAYX=[40,206,372,538,704];            // five parking bays along the curb
const car=(fill,w=150)=>`<svg width="${w}" height="${w*.46}" viewBox="0 0 150 69" style="display:block;overflow:visible">
  <path d="M10 44 Q12 28 30 26 L46 10 Q52 4 62 4 H96 Q106 4 112 12 L124 26 Q142 28 144 44 V52 H6 Z" fill="${fill}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M52 12 H72 V26 H40 Z M80 12 H100 L112 26 H80 Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="38" cy="54" r="12" fill="${INK}"/><circle cx="38" cy="54" r="4" fill="#fff"/><circle cx="114" cy="54" r="12" fill="${INK}"/><circle cx="114" cy="54" r="4" fill="#fff"/></svg>`;
// state: 'day' | 'night' (for the static cover halves); the live panel is driven by up()
const panelHTML=(st)=>{const N=st==='night';return `<div style="position:absolute;left:0;top:0;width:${PW}px;height:${PH}px;border-radius:36px;overflow:hidden;background:${SOFT}">
  <div class="sky" style="position:absolute;left:0;top:0;width:${PW}px;height:470px;background:${INK};opacity:${N?1:0}"></div>
  <div class="stars" style="position:absolute;left:0;top:0;width:${PW}px;height:300px;opacity:${N?1:0}">
    ${[[60,60],[210,40],[250,150],[110,200],[790,250],[860,180],[700,40]].map(([x,y])=>`<div style="position:absolute;left:${x}px;top:${y}px;width:8px;height:8px;border-radius:4px;background:#fff"></div>`).join('')}</div>
  <div class="sun" style="position:absolute;left:96px;top:60px;width:104px;height:104px;border-radius:52px;background:${BLUE};opacity:${N?0:1}"></div>
  <div class="moon" style="position:absolute;left:770px;top:60px;width:84px;height:84px;border-radius:42px;background:#fff;opacity:${N?1:0}">
    <div style="position:absolute;left:30px;top:-8px;width:70px;height:70px;border-radius:35px;background:${INK}"></div></div>
  <!-- the building -->
  <div style="position:absolute;left:300px;top:70px;width:420px;height:400px;background:#fff;border:7px solid ${INK};border-bottom:none;box-sizing:border-box;border-radius:10px 10px 0 0"></div>
  ${[[0,110],[1,110],[2,110],[0,225],[2,225]].map(([c,y])=>`<div class="win" style="position:absolute;left:${335+c*130}px;top:${y}px;width:90px;height:80px;border:6px solid ${INK};border-radius:6px;box-sizing:border-box;background:${N?BLUE:'#fff'}"></div>`).join('')}
  <!-- the flat: middle window, first floor -->
  <div class="flat" style="position:absolute;left:460px;top:220px;width:100px;height:90px;border:9px solid ${BLUE};border-radius:8px;box-sizing:border-box;background:${N?PALE:'#fff'}">
    <div style="position:absolute;left:38px;top:0;width:6px;height:72px;background:${INK}"></div></div>
  <div class="tag w" style="position:absolute;left:576px;top:236px;padding:6px 14px;border-radius:20px;background:${BLUE};color:#fff;font:700 30px/1.1 R;direction:rtl;white-space:nowrap">הדירה</div>
  <!-- fumes from the restaurant up to the flat -->
  <svg class="fume" style="position:absolute;left:440px;top:240px;opacity:${N?1:0}" width="140" height="120" viewBox="0 0 140 120" fill="none" stroke="${BLUE}" stroke-width="8" stroke-linecap="round">
    <path class="f1" d="M30 118 Q10 90 30 66 Q50 42 30 16"/><path class="f2" d="M70 118 Q50 90 70 66 Q90 42 70 16"/><path class="f3" d="M110 118 Q90 90 110 66 Q130 42 110 16"/></svg>
  <!-- the restaurant on the ground floor -->
  <div style="position:absolute;left:330px;top:345px;width:360px;height:44px;border-radius:8px;background:${INK}"></div>
  <div class="w" style="position:absolute;left:330px;top:349px;width:360px;text-align:center;font:700 32px/36px R;color:#fff;direction:rtl">מסעדה</div>
  <div style="position:absolute;left:340px;top:396px;width:340px;height:74px;background:${N?BLUE:'#fff'};border:5px solid ${INK};border-bottom:none;box-sizing:border-box" class="shop">
    <svg style="position:absolute;left:130px;top:8px" width="80" height="56" viewBox="0 0 80 56" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M14 6 V50 M6 6 V22 Q14 30 22 22 V6 M60 6 Q46 18 60 30 V50"/></svg></div>
  <div class="shutter" style="position:absolute;left:340px;top:396px;width:340px;height:${N?0:74}px;overflow:hidden;background:#fff;border:5px solid ${INK};border-bottom:none;box-sizing:border-box">
    ${[0,1,2,3,4].map(i=>`<div style="position:absolute;left:0;top:${8+i*14}px;width:340px;height:5px;background:${INK}"></div>`).join('')}</div>
  <!-- P sign -->
  <div style="position:absolute;left:150px;top:300px;width:8px;height:170px;background:${INK}"></div>
  <div style="position:absolute;left:114px;top:250px;width:80px;height:80px;border-radius:14px;background:#fff;border:6px solid ${INK};box-sizing:border-box;font:700 54px/68px R;text-align:center;color:${BLUE}">P</div>
  <div class="full w" style="position:absolute;left:104px;top:340px;padding:4px 12px;border-radius:14px;background:${INK};color:#fff;font:700 28px/1.1 R;opacity:${N?1:0};border:3px solid #fff">מלא</div>
  <!-- the street and the bays -->
  <div style="position:absolute;left:0;top:470px;width:${PW}px;height:130px;background:${ROAD};border-top:7px solid ${INK}"></div>
  ${BAYX.slice(1).map(x=>`<div style="position:absolute;left:${x-8}px;top:490px;width:6px;height:90px;background:#fff"></div>`).join('')}
  ${BAYX.map((x,i)=>`<div class="car c${i}" style="position:absolute;left:${x+6}px;top:510px;opacity:${(N||i===3)?1:0}">${car('#fff')}</div>`).join('')}
  <!-- your car circling the block (beat 1) -->
  <svg class="loop" style="position:absolute;left:0;top:0;opacity:0" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}" fill="none" stroke="${BLUE}" stroke-width="7" stroke-dasharray="22 16" stroke-linecap="round"><ellipse cx="510" cy="330" rx="350" ry="250"/></svg>
  <div class="mycar" style="position:absolute;left:0;top:0;opacity:0;transform-origin:60px 28px">${car(BLUE,120)}</div>
  <!-- clock chip -->
  <div class="clk w" style="position:absolute;left:28px;top:24px;padding:8px 20px;border-radius:26px;background:#fff;border:5px solid ${INK};font:700 44px/1.1 R;color:${INK};direction:ltr">${N?'21:00':'11:00'}</div>
  <!-- payoff chip -->
  <div class="tour w" style="position:absolute;right:24px;top:24px;padding:10px 22px;border-radius:26px;background:${BLUE};color:#fff;font:700 40px/1.1 R;direction:rtl;white-space:nowrap;display:none">סיור 2 · 21:00 ✓</div>
</div>`};

/* ---------- COVER (black): frame 0, fully drawn, the panel split day | night ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  <div style="position:absolute;left:0;top:280px;width:1080px;display:flex;justify-content:center">${WORDMARK.replace('<svg ','<svg style="width:200px;height:auto" ').replace(/<path /g,'<path fill="#fff" ')}</div>
  ${hl(410,'ראיתם בבוקר?','#fff',112)}${hl(545,'תחזרו בערב.',BLUE,112)}
  <div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px">${panelHTML('day')}</div>
  <div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;clip-path:inset(0 450px 0 0)">${panelHTML('night')}</div>
  <div style="position:absolute;left:${PX+447}px;top:${PY-14}px;width:6px;height:${PH+28}px;background:#fff"></div>
  <div class="w" style="position:absolute;left:0;top:1340px;width:1080px;display:flex;justify-content:center;gap:300px;direction:ltr">
    <div style="font:700 56px/1 R;color:#fff">21:00</div><div style="font:700 56px/1 R;color:${BLUE}">11:00</div></div>
  <div class="w" style="position:absolute;left:0;top:1560px;width:1080px;text-align:center;font:500 34px/1.2 R;color:${GREY}">טיפים כלליים. הדירה לדוגמה.</div>`);
cov.querySelectorAll('.clk').forEach(c=>c.style.display='none');
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'ראיתם בבוקר? תחזרו בערב.'};

/* ---------- live scene (black) ---------- */
bg(INK,0,WM);
const st=$(`left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px`,panelHTML('day'));
const S_=s=>st.querySelector(s),SA=s=>st.querySelectorAll(s);
const T0=COVER_END+.2,T1=2.8;                 // the fast-forward 11:00 -> 21:00
const ARR=[1.0,1.35,1.7,2.05];                 // bays 0,1,2,4 fill (bay 3 is parked from the start)
at(st,COVER_END,WM,{anim:'none',fo:0,up:(l,t)=>{
  const n=inOut(seg(t,T0,T1-T0));             // 0 day -> 1 night
  S_('.sky').style.opacity=n;S_('.stars').style.opacity=seg(t,T1-.4,.4);
  const sp=seg(t,T0,1.6);S_('.sun').style.transform=`translate(${sp*40}px,${sp*330}px)`;S_('.sun').style.opacity=1-seg(t,T0+1.2,.5);
  S_('.moon').style.opacity=t>=B3+.2?0:seg(t,1.6,.6);S_('.moon').style.transform=`translate(0,${(1-outCubic(seg(t,1.6,.9)))*200}px)`;
  const hr=11+Math.min(10,Math.floor(seg(t,T0,T1-T0)*10.99));
  S_('.clk').textContent=`${hr}:00`;S_('.clk').style.transform=`scale(${t<T1+.1?1+.06*Math.sin(t*30):1})`;
  SA('.win').forEach((w,i)=>{w.style.background=t>=T0+.9+i*.18?BLUE:'#fff'});
  S_('.flat').style.background=t>=T1-.2?PALE:'#fff';
  // cars roll into the free bays
  [0,1,2,4].forEach((b,i)=>{const p=seg(t,ARR[i],.45);const c=S_('.c'+b);c.style.opacity=t>=ARR[i]?1:0;c.style.transform=`translate(${(1-outCubic(p))*-420}px,0)`});
  S_('.full').style.opacity=t>=2.3?1:0;S_('.full').style.transform=`scale(${outBack(seg(t,2.3,.3))})`;
  // the shutter rolls up, the shop lights
  const sh=seg(t,1.9,.6);S_('.shutter').style.height=`${Math.round(74*(1-sh))}px`;S_('.shop').style.background=sh>.5?BLUE:'#fff';
  // fumes: a little from the night, big in beat 2
  const fOn=t>=2.4;const big=t>=B2&&t<B3;
  S_('.fume').style.opacity=fOn?(big?1:.45):0;
  ['.f1','.f2','.f3'].forEach((s,i)=>{const k=((t*.9+i*.33)%1);const p=S_('.fume '+s);p.style.transform=`translate(0,${-k*(big?60:30)}px)`;p.style.opacity=(1-k)*(big?1:.8)});
  S_('.fume').style.transform=`translate(0,${big?-10:0}px) scale(${big?1.7:1})`;S_('.fume').style.transformOrigin='50% 100%';
  // beat 1: your blue car circles the block
  const lp=t>=B1+.2&&t<B2;S_('.loop').style.opacity=lp?1:0;S_('.loop').style.strokeDashoffset=`${-t*120}`;
  const mc=S_('.mycar');mc.style.opacity=lp?1:0;
  if(lp){const a=(t-(B1+.2))*2.6+Math.PI/2;const x=510+350*Math.cos(a),y=330+250*Math.sin(a);
    const tx=-350*Math.sin(a),ty=250*Math.cos(a);mc.style.transform=`translate(${x-60}px,${y-28}px) rotate(${Math.atan2(ty,tx)}rad)`;}
  S_('.full').style.outline=lp?`6px solid ${BLUE}`:'none';
  // the flat window pulses in beat 2
  S_('.flat').style.transform=`scale(${big?1+.05*Math.sin(t*8):1})`;
  // payoff chip
  const pc=t>=B3+.2;show(S_('.tour'),pc);S_('.tour').style.transform=`scale(${pc?outBack(seg(t,B3+.2,.3)):0})`;S_('.tour').style.transformOrigin='100% 0';
}});
ARR.forEach(a=>ev(a+.35,'thud',.5));ev(2.3,'pin',.6);ev(1.9,'swish',.5);ev(T1,'ding',.5);
[0,1,2].forEach(i=>ev(B1+.25+i*2.4/2.6*1.0,'whoosh',.35));ev(B2+.1,'whoosh2',.5);ev(B3+.2,'ding',.7);

/* ---------- hook: the question, answered by the fast-forward ---------- */
caption(410,['בבוקר? שקט.','ובערב?'],COVER_END,B1,{say:'בבוקר שקט. ובערב?',fs:120,cols:['#fff',BLUE],fo:.1,sfx:'thud'});

/* ---------- the prompt (by 3 s), under the panel, stays to the end ---------- */
const promptHTML=(fs=90)=>`<div style="position:absolute;left:70px;top:0;width:940px;height:150px;border-radius:75px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:24px;direction:rtl">
  <svg width="50" height="66" viewBox="0 0 54 70"><path d="M6 4 H48 V64 L27 48 L6 64 Z" fill="${BLUE}"/></svg>
  <div class="w" style="font:600 ${fs}px/1 F;color:${INK};white-space:nowrap">שמרו לסיור השני.</div></div>`;
at($(`left:0;top:1330px;width:1080px;height:150px;z-index:9`,promptHTML()),P0,WM,{say:'תשמרו לסיור השני.',dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:3.0,text:'שמרו לסיור השני.'};

/* ---------- beat 1: parking at night ---------- */
caption(410,['בערב:','איפה חונים?'],B1,B2,{say:'בערב, איפה חונים?',fs:120,cols:['#fff',BLUE],fo:.1,sfx:'whoosh'});

/* ---------- beat 2: what comes up from downstairs ---------- */
caption(410,['ומה עולה','מהמסעדה?'],B2,B3,{say:'ומה עולה מהמסעדה?',fs:120,cols:['#fff',BLUE],fo:.1,sfx:'whoosh2'});

/* ---------- payoff ---------- */
caption(410,['סיור שני.','בשעה שלכם.'],B3,WM,{say:'סיור שני.',fs:120,cols:['#fff',BLUE],fo:.1,sfx:'pop2'});

/* ---------- footnote ---------- */
at($(`left:0;top:1560px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">טיפים כלליים. הדירה לדוגמה.</div>`),COVER_END,WM,{anim:'none',fo:0});

/* ---------- brand ending (white) ---------- */
bg('#fff',WM,DUR);
at($(`left:0;top:1330px;width:1080px;height:150px;z-index:9`,promptHTML(88)),WM,DUR,{anim:'none',fo:0});
wordmark(WM,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B1,outro:B3};
window.AUDIO={dur:DUR,seed:1087,sections:[[0,B1,'MIN',.14,0,1],[B1,B3,'DET',.15,1,1],[B3,DUR,'CG',.15,1,0]],ticks:[0.4,3.0]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
