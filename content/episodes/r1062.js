// Reel H62 (1062) — Pain point · style B · voiced. N9: "״ראיתי מודעה״ ב-23:40" (letting a room, the calls come at night). Slot 2026-12-08 13.
// Cover (white): "23:40. / ״ראיתי מודעה.״" + a dark night panel: the phone ringing on the nightstand (23:40, unknown number,
//   blue glow), the bubble "ראיתי מודעה.", and you in bed with your eyes wide open.
// Hook: the phone rings again at 23:52 -> "״רק שאלה / קטנה…״"
// -> prompt "מה הכי מאוחר / שהתקשרו? בתגובות." at 2.55 s, while a big clock runs 00:15 / 00:31 / 00:48, one call each,
//    and you pull the blanket over your head
// -> "בהומי, צ׳אט / רק בלייק הדדי." the phone goes quiet (3 requests waiting for a like), you sleep, 08:30 a heart fills:
//    "לייק הדדי. הצ׳אט נפתח." -> prompt again + wordmark.
const DUR=11.2;
const COVER_END=0.4,P0=2.55,B3=6.2,WM=10.4;
const SCENES=[['a',0,B3],['b',B3,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';

/* ---------- small static wordmark (frame 0 to the brand ending) ---------- */
const smallWM=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return m};
at(smallWM(),0,WM,{anim:'none',fo:0});

/* ---------- the night panel (900 x 640): nightstand + phone, bed + you, window + moon ---------- */
const NX=90,NY=730,NW=900,NH=640;
const handset=(c)=>`<svg width="44" height="44" viewBox="0 0 64 64"><path d="M18 8 L26 8 L30 22 L24 27 Q30 38 37 40 L42 34 L56 38 L56 46 Q56 56 46 56 Q14 52 8 18 Q8 8 18 8Z" fill="${c}"/></svg>`;
const heart=(fill)=>`<svg width="64" height="58" viewBox="0 0 64 58"><path d="M32 54 C10 38 4 28 4 18 C4 9 11 4 18 4 C25 4 29 8 32 13 C35 8 39 4 46 4 C53 4 60 9 60 18 C60 28 54 38 32 54Z" fill="${fill}" stroke="${BLUE}" stroke-width="5"/></svg>`;
// phone: 200 x 340, standing on the nightstand
const phoneHTML=`<div class="ph" style="position:absolute;left:70px;top:58px;width:200px;height:340px;background:${INK};border:6px solid #fff;border-radius:34px;box-sizing:border-box">
  <div class="scr" style="position:absolute;left:8px;top:8px;width:172px;height:312px;border-radius:24px;background:${SOFT};overflow:hidden;direction:rtl">
    <div class="ring" style="position:absolute;left:0;top:0;width:172px;height:312px">
      <div class="tm w" style="position:absolute;left:0;top:26px;width:172px;text-align:center;font:600 54px/1 F;color:${INK}">23:40</div>
      <div class="w" style="position:absolute;left:0;top:104px;width:172px;text-align:center;font:500 22px/1 R;color:${MUTED}">שיחה נכנסת</div>
      <div class="w" style="position:absolute;left:0;top:136px;width:172px;text-align:center;font:700 26px/1.15 R;color:${INK}">מספר<br>לא מוכר</div>
      <div style="position:absolute;left:18px;top:236px;width:56px;height:56px;border-radius:28px;background:#fff;border:3px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;transform:rotate(135deg)">${handset(INK)}</div>
      <div class="ans" style="position:absolute;left:98px;top:236px;width:56px;height:56px;border-radius:28px;background:${BLUE};display:flex;align-items:center;justify-content:center">${handset('#fff')}</div>
    </div>
    <div class="calm" style="position:absolute;left:0;top:0;width:172px;height:312px;opacity:0">
      <div class="tm2 w" style="position:absolute;left:0;top:26px;width:172px;text-align:center;font:600 54px/1 F;color:${INK}">01:10</div>
      <div class="hr" style="position:absolute;left:54px;top:104px">${heart('#fff')}</div>
      <div class="q1 w" style="position:absolute;left:0;top:184px;width:172px;text-align:center;font:700 28px/1.2 R;color:${INK}">3 פניות</div>
      <div class="q2 w" style="position:absolute;left:0;top:224px;width:172px;text-align:center;font:500 24px/1.25 R;color:${MUTED}">מחכות<br>ללייק.</div>
    </div>
  </div></div>
  <svg class="glow" style="position:absolute;left:10px;top:150px" width="320" height="160" viewBox="0 0 320 160"><path d="M44 20 Q10 80 44 140 M22 4 Q-14 80 22 156 M276 20 Q310 80 276 140 M298 4 Q334 80 298 156" stroke="${BLUE}" stroke-width="8" fill="none" stroke-linecap="round"/></svg>`;
const nightstand=`<svg style="position:absolute;left:40px;top:398px" width="260" height="242" viewBox="0 0 260 242"><rect x="4" y="4" width="252" height="240" rx="10" fill="${DARK2}" stroke="#fff" stroke-width="6"/><path d="M4 92 H256" stroke="#fff" stroke-width="5"/><circle cx="130" cy="50" r="9" fill="#fff"/></svg>`;
const windowSVG=`<svg style="position:absolute;left:620px;top:50px" width="220" height="200" viewBox="0 0 220 200"><rect x="5" y="5" width="210" height="190" rx="10" fill="none" stroke="#fff" stroke-width="6"/><path d="M110 5 V195 M5 100 H215" stroke="#fff" stroke-width="4"/>
  <path class="moon" d="M72 28 A30 30 0 1 0 92 82 A24 24 0 1 1 72 28Z" fill="#fff"/><circle cx="160" cy="40" r="4" fill="#fff"/><circle cx="180" cy="150" r="4" fill="#fff"/><circle cx="40" cy="150" r="3" fill="#fff"/></svg>`;
// bed: mattress + pillow + you + blanket (blanket is its own layer so it can rise)
const bedSVG=`<svg style="position:absolute;left:330px;top:300px" width="570" height="340" viewBox="0 0 570 340">
  <rect x="0" y="40" width="22" height="300" rx="8" fill="#fff"/>
  <rect x="22" y="230" width="560" height="70" rx="12" fill="${DARK2}" stroke="#fff" stroke-width="6"/>
  <ellipse cx="110" cy="208" rx="86" ry="34" fill="#fff"/></svg>`;
const headHTML=`<div class="head" style="position:absolute;left:372px;top:362px;width:160px;height:160px">
  <svg width="160" height="160" viewBox="0 0 120 120"><circle cx="60" cy="62" r="54" fill="#fff" stroke="${INK}" stroke-width="4"/>
   <path d="M10 56 Q14 8 60 8 Q106 8 110 56 Q92 30 60 32 Q30 30 10 56Z" fill="${INK}"/>
   <g class="eo"><circle cx="42" cy="66" r="11" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="78" cy="66" r="11" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="42" cy="66" r="5" fill="${INK}"/><circle cx="78" cy="66" r="5" fill="${INK}"/></g>
   <g class="ec" style="display:none"><path d="M32 68 Q42 76 52 68 M68 68 Q78 76 88 68" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/></g>
   <path class="sw" d="M100 30 Q108 44 100 50 Q92 44 100 30Z" fill="${BLUE}" style="display:none"/></svg></div>`;
const blanketHTML=`<div class="bl" style="position:absolute;left:352px;top:470px;width:548px;height:170px">
  <svg width="548" height="170" viewBox="0 0 548 170"><path d="M0 40 Q60 0 140 22 Q260 50 380 20 Q470 0 560 30 L560 170 L0 170Z" fill="${DARK2}" stroke="#fff" stroke-width="6"/>
  <path d="M40 80 Q200 110 360 76 M120 120 Q280 146 470 110" stroke="#fff" stroke-width="3" fill="none" opacity=".45"/></svg></div>`;
const zzHTML=`<div class="zz w" style="position:absolute;left:500px;top:300px;font:600 64px/1 F;color:${BLUE};opacity:0">Z<span style="font-size:44px">z</span></div>`;
const bubbleHTML=(txt)=>`<div class="bub w" style="position:absolute;left:290px;top:70px;max-width:330px;padding:18px 26px 22px;background:#fff;border-radius:34px 34px 34px 8px;font:700 38px/1.15 R;color:${INK};direction:rtl;white-space:nowrap">${txt}</div>`;
const nightHTML=(bub)=>`<div style="position:absolute;left:0;top:0;width:${NW}px;height:${NH}px;background:${INK};border-radius:48px;overflow:hidden">
  ${windowSVG}${bedSVG}${headHTML}${blanketHTML}${zzHTML}${nightstand}${phoneHTML}${bub}</div>`;

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  <div style="position:absolute;left:0;top:280px;width:1080px;display:flex;justify-content:center">${WORDMARK.replace('<svg ','<svg style="width:200px;height:auto" ')}</div>
  ${hl(420,'23:40',INK,120)}${hl(556,'״ראיתי מודעה.״',BLUE,120)}
  <div style="position:absolute;left:${NX}px;top:${NY}px;width:${NW}px;height:${NH}px">${nightHTML(bubbleHTML('ראיתי מודעה.'))}</div>
  ${sub(1420,'כשמפרסמים חדר.',MUTED)}`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'23:40 ״ראיתי מודעה.״'};

bg('#fff',0,DUR);

/* ---------- the live night panel ---------- */
const CALLS=[[0.45,'23:52',''],[2.95,'00:15','עוד פנוי?'],[4.1,'00:31','אפשר לבוא עכשיו?'],[5.25,'00:48','שלום? שומעים?']];
const night=$(`left:${NX}px;top:${NY}px;width:${NW}px;height:${NH}px;z-index:4`,nightHTML(bubbleHTML('')));
const N=(s)=>night.querySelector(s);
const ph=N('.ph'),ring=N('.ring'),calm=N('.calm'),tm=N('.tm'),tm2=N('.tm2'),glow=N('.glow'),ans=N('.ans'),bub=N('.bub'),
  head=N('.head'),eo=N('.eo'),ec=N('.ec'),sw=N('.sw'),bl=N('.bl'),zz=N('.zz'),hr=N('.hr'),q1=N('.q1'),q2=N('.q2');
const MUT=B3+.15;          // the phone goes quiet
at(night,COVER_END,DUR,{anim:'none',fo:0,up:(l,t)=>{
  // which call is on
  let c=-1;CALLS.forEach(([a],i)=>{if(t>=a)c=i});
  const quiet=t>=MUT;
  tm.textContent=c>=0?CALLS[c][1]:'23:40';
  // ringing: a buzz burst every 0.5 s while a call is on
  const rp=c>=0&&!quiet?((t-CALLS[c][0])%0.55):9;const bz=rp<.3?Math.sin(rp*80)*7*(1-rp/.3):0;
  ph.style.transform=`translateX(${bz}px) rotate(${bz*.4}deg)`;
  glow.style.opacity=String(!quiet&&rp<.4?1:quiet?0:.35);
  ans.style.transform=`scale(${!quiet?1+Math.sin(t*9)*.08:1})`;
  // the caller's line
  const txt=c>=1&&!quiet?CALLS[c][2]:'';
  if(bub.textContent!==txt)bub.textContent=txt;
  const bk=c>=1?outBack(seg(t,CALLS[c][0],.3)):0;
  bub.style.opacity=String(txt?clamp(bk*2):0);bub.style.transform=`scale(${.7+.3*bk})`;bub.style.transformOrigin='0% 100%';
  // the screen: ringing -> quiet requests -> 08:30 mutual like
  const qk=outCubic(seg(t,MUT,.35));
  ring.style.opacity=String(1-qk);calm.style.opacity=String(qk);
  const like=t>=B3+2.0;tm2.textContent=t>=B3+1.7?'08:30':'01:10';
  hr.innerHTML=heart(like?BLUE:'#fff');
  hr.style.transform=`scale(${like?1+Math.sin(clamp((t-B3-2.0)/.4)*Math.PI)*.35:1})`;
  q1.textContent=like?'לייק הדדי.':'3 פניות';q2.innerHTML=like?'הצ׳אט<br>נפתח.':'מחכות<br>ללייק.';
  q1.style.color=like?BLUE:INK;
  // you: eyes open (sweat from 00:31), blanket rises over your head at 00:31, sleep after the quiet, wake at 08:30
  const sleeping=quiet&&!like;
  eo.style.display=sleeping?'none':'';ec.style.display=sleeping?'':'none';
  sw.style.display=(!quiet&&t>=CALLS[2][0])?'':'none';
  const up=(t>=CALLS[2][0]&&!quiet)?outCubic(seg(t,CALLS[2][0],.35)):quiet?1-outCubic(seg(t,MUT,.4)):0;
  bl.style.transform=`translateY(${-up*96}px)`;
  head.style.transform=`translateY(${!quiet&&c>=0?Math.sin(t*3)*3:0}px)`;
  zz.style.opacity=String(sleeping?clamp(seg(t,MUT+.3,.3)*2):0);
  zz.style.transform=`translateY(${sleeping?-((t*40)%40):0}px)`;
}});
CALLS.forEach(([a])=>{ev(a,'ding',1.3);ev(a+.55,'ding',1.45)});
ev(MUT,'swish',.6);ev(B3+2.0,'ding',.8);

/* ---------- hook (a new call right after the cover) ---------- */
caption(420,['״רק שאלה','קטנה…״'],COVER_END,P0,{say:'רק שאלה קטנה…',fs:120,cols:[INK,BLUE],fo:.15,sfx:'thud'});

/* ---------- the night clock (kinetic, 00:15 -> 00:48) ---------- */
const clk=$(`left:0;top:410px;width:1080px;text-align:center;z-index:6`,`<div class="w ck" style="font:600 190px/1 F;color:${BLUE}">00:15</div>
  <div class="w" style="margin-top:18px;font:500 60px/1.1 R;color:${MUTED}">עוד שיחה.</div>`);
const ck=clk.querySelector('.ck');
at(clk,P0,B3,{anim:'up',dy:30,fo:.15,up:(l,t)=>{let c=1;CALLS.forEach(([a],i)=>{if(t>=a)c=i});const s=Math.max(c,1);ck.textContent=CALLS[s][1];
  const k=seg(t,CALLS[s][0],.25);ck.style.transform=`scale(${1+(1-outBack(k))*.25})`}});

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:70px;top:0;width:940px;height:220px;border-radius:56px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="font:600 90px/1.05 F;color:${INK};text-align:center">מה הכי מאוחר<br><span style="color:${BLUE}">שהתקשרו? בתגובות.</span></div></div>`;
at($(`left:0;top:1400px;width:1080px;height:220px;z-index:9`,promptHTML),P0,B3,{say:'מה הכי מאוחר? בתגובות.',dy:40,s0:.85,fo:.2,sfx:'pop2'});
window.PROMPT={t:2.55,text:'מה הכי מאוחר שהתקשרו? בתגובות.'};

/* ---------- beat 3: how it goes on homie (one small demo element: the phone's request screen) ---------- */
caption(420,['בהומי, צ׳אט','רק בלייק הדדי.'],B3,WM,{say:true,fs:118,cols:[INK,BLUE],fo:.1,sfx:'whoosh2'});
at($(`left:0;top:1430px;width:1080px;text-align:center;z-index:9`,`<div class="w" style="font:500 58px/1.25 R;color:${MUTED}">מדברים כשגם אתם רוצים.</div>`),B3+1.0,WM,{anim:'up',dy:30,fo:.12});

/* ---------- prompt again + brand ending ---------- */
at($(`left:0;top:1400px;width:1080px;height:220px;z-index:9`,promptHTML),WM,DUR,{anim:'up',dy:30,fo:0,sfx:'pop2',v:.6});
wordmark(WM,DUR);

/* ---------- footnote ---------- */
at($(`left:0;top:1660px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדמויות והמצבים בדיוניים. נתוני הדגמה.</div>`),COVER_END,DUR,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B3,outro:WM};
window.AUDIO={dur:DUR,seed:1062,sections:[[0,B3,'CG',.17,0,1],[B3,DUR,'MIN',.2,1,1]],ticks:[0.45,2.55]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
