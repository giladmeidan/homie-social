// Reel H48 (1048) — Pain point · style C · voiced. N5: "עוד מתקשרים" (an owner's room was rented long ago, the messages keep coming). Slot 2026-12-01 13.
// Cover (white): "השכרתם מזמן. / עוד מתקשרים." + a buzzing phone (lock screen "דצמבר", three stacked "is the room free?" messages)
//   next to the old listing card stamped "הושכר".
// Hook: the phone buzzes, a new message lands every month (אוגוסט -> דצמבר) -> "״החדר / עוד פנוי?״"
// -> prompt "תייגו מי / שהשכירו חדר." at 2.75 s, while blue "הושכר." replies fly out again and again
// -> "בהומי, המודעה / יורדת לבד." the card gets "יום 90 · ירדה" and drops, the phone goes quiet -> wordmark.
const DUR=11.2;
const COVER_END=0.4,P0=2.75,B3=6.3,WM=10.35;
const SCENES=[['a',0,B3],['b',B3,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';

/* ---------- small static wordmark (frame 0 to the brand ending) ---------- */
const smallWM=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return m};
at(smallWM(),0,WM,{anim:'none',fo:0});

/* ---------- the old listing card (demo data), 400 x 440 ---------- */
const KX=120,KY=850,KW=400,KH=440;
const photoSVG=`<svg viewBox="0 0 352 170" width="352" height="170"><rect width="352" height="170" rx="18" fill="${SOFT}"/>
  <rect x="214" y="26" width="96" height="80" rx="6" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M262 26 V106 M214 66 H310" stroke="${INK}" stroke-width="4"/>
  <path d="M40 146 V100 H170 V146" fill="none" stroke="${INK}" stroke-width="5"/><rect x="50" y="84" width="46" height="22" rx="9" fill="#fff" stroke="${INK}" stroke-width="4"/>
  <path d="M24 150 H330" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></svg>`;
const cardHTML=`<div style="position:absolute;left:0;top:0;width:${KW}px;height:${KH}px;background:#fff;border:6px solid ${INK};border-radius:32px;box-sizing:border-box;direction:rtl">
  <div style="position:absolute;left:18px;top:18px">${photoSVG}</div>
  <div class="w" style="position:absolute;right:26px;top:208px;font:700 40px/1.15 R;color:${INK}">חדר בדירת שותפים</div>
  <div class="w" style="position:absolute;right:26px;top:262px;font:500 34px/1.2 R;color:${MUTED}">רמת גן</div>
  <div class="age w" style="position:absolute;right:26px;top:330px;height:70px;padding:0 26px;border-radius:35px;background:${SOFT};font:700 36px/70px R;color:${BL2}">עלתה ביולי</div>
  <div class="stamp w" style="position:absolute;left:46px;top:46px;padding:4px 26px;border:8px solid ${BLUE};border-radius:18px;background:rgba(255,255,255,.93);font:600 78px/1.1 F;color:${BLUE};transform:rotate(-9deg)">הושכר</div></div>`;

/* ---------- the phone, 420 x 640: lock screen with stacked messages ---------- */
const PX=545,PY=735,PW=420,PH=640;
const NOTES=['החדר עוד פנוי?','אפשר לבוא מחר?','היי, לגבי החדר…','עוד פנוי??','החדר עוד פנוי?'];
const noteHTML=(txt,when)=>`<div class="nt" style="position:absolute;left:22px;width:336px;height:118px;background:#fff;border-radius:26px;box-shadow:0 4px 0 rgba(17,17,17,.12);direction:rtl;overflow:hidden">
  <div class="w" style="position:absolute;right:22px;top:16px;font:500 26px/1 R;color:${GREY}">הודעה · ${when}</div>
  <div class="w" style="position:absolute;right:22px;top:54px;font:700 40px/1.2 R;color:${INK};white-space:nowrap">${txt}</div>
  <div style="position:absolute;left:20px;top:18px;width:22px;height:22px;border-radius:11px;background:${BLUE}"></div></div>`;
const phoneHTML=(month,notes)=>`<div style="position:absolute;left:0;top:0;width:${PW}px;height:${PH}px;background:${INK};border-radius:58px">
  <div class="scr" style="position:absolute;left:20px;top:20px;width:380px;height:600px;background:${SOFT};border-radius:42px;overflow:hidden">
    <div style="position:absolute;left:150px;top:16px;width:80px;height:22px;border-radius:11px;background:${INK}"></div>
    <div class="mon w" style="position:absolute;left:0;top:58px;width:380px;text-align:center;font:600 74px/1 F;color:${INK}">${month}</div>
    <div class="nts" style="position:absolute;left:0;top:160px;width:380px;height:440px">${notes}</div>
    <div class="calm w" style="position:absolute;left:0;top:300px;width:380px;text-align:center;font:700 40px/1.3 R;color:${BL2};opacity:0">אין הודעות<br>חדשות.</div>
  </div></div>`;
const coverNotes=[['החדר עוד פנוי?','עכשיו'],['אפשר לבוא מחר?','לפני שבוע'],['היי, לגבי החדר…','לפני חודש']]
  .map(([x,w],i)=>noteHTML(x,w).replace('class="nt" style="','class="nt" style="top:'+(i*136)+'px;')).join('');

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  <div style="position:absolute;left:0;top:280px;width:1080px;display:flex;justify-content:center">${WORDMARK.replace('<svg ','<svg style="width:200px;height:auto" ')}</div>
  ${hl(425,'השכרתם מזמן.',INK,120)}${hl(560,'עוד מתקשרים.',BLUE,120)}
  <div style="position:absolute;left:${KX}px;top:${KY}px;width:${KW}px;height:${KH}px;transform:rotate(-4deg)">${cardHTML}</div>
  <div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;transform:rotate(3deg)">${phoneHTML('דצמבר',coverNotes)}</div>
  <svg style="position:absolute;left:${PX+PW-14}px;top:${PY+120}px" width="70" height="140" viewBox="0 0 70 140"><path d="M14 20 Q40 70 14 120 M40 6 Q74 70 40 134" stroke="${BLUE}" stroke-width="8" fill="none" stroke-linecap="round"/></svg>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'השכרתם מזמן. עוד מתקשרים.'};

bg('#fff',0,DUR);

/* ---------- the listing card: stays, then gets its 90 days and drops (beat 3) ---------- */
const card=$(`left:${KX}px;top:${KY}px;width:${KW}px;height:${KH}px;z-index:4`,cardHTML);
const age=card.querySelector('.age');
at(card,COVER_END,DUR,{anim:'none',fo:0,up:(l,t)=>{
  const k=t>=B3+.9;age.textContent=k?'יום 90 · ירדה':'עלתה ביולי';age.style.background=k?BLUE:SOFT;age.style.color=k?'#fff':BL2;
  const pulse=k&&t<B3+1.3?1+Math.sin((t-B3-.9)/.4*Math.PI)*.1:1;age.style.transform=`scale(${pulse})`;age.style.transformOrigin='right center';
  const g=outCubic(seg(t,B3+2.2,.6));
  card.style.transform=`rotate(${-4+g*-14}deg) translateY(${g*520}px)`;card.style.opacity=String(1-g)}});
ev(B3+.9,'ding',.6);ev(B3+2.2,'swish',.6);

/* ---------- the phone: a new message every "month", buzzing (motion right after the cover) ---------- */
const MONTHS=['אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
const ARR=[0.45,1.45,2.45,3.55,4.65];           // a message lands
const phone=$(`left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;z-index:5`,phoneHTML('אוגוסט',''));
const nts=phone.querySelector('.nts'),mon=phone.querySelector('.mon'),calm=phone.querySelector('.calm');
const live=NOTES.map((x,i)=>{const d=document.createElement('div');d.innerHTML=noteHTML(x,'עכשיו');const n=d.firstElementChild;nts.appendChild(n);return n});
ARR.forEach(a=>{ev(a,'msg',.8)});
at(phone,COVER_END,DUR,{anim:'none',fo:0,up:(l,t)=>{
  let m=0;ARR.forEach((a,i)=>{if(t>=a)m=i});mon.textContent=MONTHS[m];
  // newest on top, older ones pushed down; only the last three visible
  const gone=outCubic(seg(t,B3+.3,.6));
  live.forEach((n,i)=>{const a=ARR[i];if(t<a){n.style.opacity='0';return}
    const newer=ARR.filter((b,j)=>j>i&&t>=b).map(b=>outCubic(seg(t,b,.3))).reduce((s,x)=>s+x,0);
    const e=outBack(seg(t,a,.32));
    n.style.top=(newer*136-(1-e)*60)+'px';n.style.opacity=String(clamp(e*2)*(newer>2.6?clamp(3.4-newer):1)*(1-gone));
    n.style.transform=`translateX(${gone*-420}px)`});
  calm.style.opacity=String(outCubic(seg(t,B3+1.0,.4)));
  // buzz on each message, quiet after the payoff
  let bz=0;ARR.forEach(a=>{if(t>=a&&t<a+.45)bz=Math.sin((t-a)*70)*9*(1-(t-a)/.45)});
  phone.style.transform=`rotate(${3+(t<B3?bz*.35:0)}deg) translateX(${t<B3?bz:0}px)`}});

/* buzz marks beside the phone while it rings */
const buzz=$(`left:${PX+PW-14}px;top:${PY+120}px;width:70px;height:140px;z-index:6`,`<svg width="70" height="140" viewBox="0 0 70 140"><path d="M14 20 Q40 70 14 120 M40 6 Q74 70 40 134" stroke="${BLUE}" stroke-width="8" fill="none" stroke-linecap="round"/></svg>`);
at(buzz,COVER_END,B3,{anim:'none',fo:.2,up:(l,t)=>{let on=0;ARR.forEach(a=>{if(t>=a&&t<a+.5)on=1});buzz.style.opacity=String(on);buzz.style.transform=`translateX(${Math.sin(t*40)*4}px)`}});

/* ---------- your reply, again and again: "הושכר." flies out ---------- */
const REP=[3.05,4.15,5.25];
REP.forEach((a,i)=>{const r=$(`left:${PX+40}px;top:${PY+PH-150}px;z-index:7`,`<div class="w" style="padding:14px 34px 18px;background:${BLUE};border-radius:36px 36px 10px 36px;color:#fff;font:700 46px/1.1 R;direction:rtl;white-space:nowrap">הושכר.</div>`);
  at(r,a,a+.8,{anim:'none',fo:.25,sfx:'swish',v:.45,up:(l,t)=>{const e=outCubic(seg(l,0,.8));r.style.transform=`translate(${-e*40}px,${-e*300}px) scale(${.8+e*.25})`}})});
at($(`left:${KX}px;top:${KY+KH+30}px;width:${KW}px;text-align:center;z-index:7`,`<div class="w" style="font:700 40px/1.2 R;color:${BL2}">״הושכר.״ ×<span class="rc">1</span></div>`),3.05,B3,{anim:'up',dy:20,fo:.2});
{const el=ITEMS[ITEMS.length-1].el,rc=el.querySelector('.rc');ITEMS[ITEMS.length-1].up=(l,t)=>{rc.textContent=String(REP.filter(a=>t>=a).length+3)}}

/* ---------- hook ---------- */
caption(425,['״החדר','עוד פנוי?״'],COVER_END,B3,{say:'החדר עוד פנוי?',fs:120,cols:[INK,BLUE],fo:.15,sfx:'thud'});

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:110px;top:0;width:860px;height:200px;border-radius:56px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:30px;direction:rtl">
  <div style="width:80px;height:80px;border-radius:40px;background:${BLUE};display:flex;align-items:center;justify-content:center;font:700 54px/1 R;color:#fff">@</div>
  <div class="w" style="font:600 90px/1.02 F;color:${INK};text-align:center">תייגו מי<br>שהשכירו חדר.</div></div>`;
at($(`left:0;top:1405px;width:1080px;height:200px;z-index:9`,promptHTML),P0,B3,{say:'תתייגו מי שהשכירו חדר.',dy:40,s0:.85,fo:.2,sfx:'pop2'});
window.PROMPT={t:2.75,text:'תייגו מי שהשכירו חדר.'};

/* ---------- beat 3: how it goes on homie (one small demo element: the card's day chip) ---------- */
caption(425,['בהומי, המודעה','יורדת לבד.'],B3,WM,{say:'בהומי, המוֹדָעָה יורדת לבד.',fs:118,cols:[INK,BLUE],fo:.1,sfx:'whoosh2'});
at($(`left:0;top:1420px;width:1080px;text-align:center;z-index:9`,`<div class="w" style="font:500 56px/1.25 R;color:${MUTED}">אחרי 90 יום. והטלפון נח.</div>`),B3+1.2,WM,{anim:'up',dy:30,fo:.12});

/* ---------- prompt again + brand ending ---------- */
at($(`left:0;top:1405px;width:1080px;height:200px;z-index:9`,promptHTML),WM,DUR,{anim:'up',dy:30,fo:0,sfx:'pop2',v:.6});
wordmark(WM,DUR);

/* ---------- footnote ---------- */
at($(`left:0;top:1650px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדמויות והמצבים בדיוניים. נתוני הדגמה.</div>`),COVER_END,DUR,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B3,outro:WM};
window.AUDIO={dur:DUR,seed:1048,sections:[[0,B3,'FC',.15,0,1],[B3,DUR,'DET',.17,1,1]],ticks:[0.45,2.75]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
