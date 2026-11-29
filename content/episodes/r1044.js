// Reel H44 (1044) — Feature / promo (seeker feature) · style C · voiced. P8: "בחרו סיבה אחת". Slot 2026-11-29 13.
// Cover (white): "מה הכי חשוב / בדירת שותפים?" + one demo match card (ring 86%) with the three numbered reasons
//   already on it (1 תקציב / 2 שעות שינה / 3 ניקיון), "בוחרים רק אחת."
// Hook: the three reason rows shuffle like a ranking while the ring fills -> "רק אחת / קובעת."
// -> prompt "איזו סיבה? / מספר בתגובות." at 2.5 s (stays to the end card)
// -> sweep: each reason lights in turn with one line of what it means on the card ("תקציב, שינה, / או ניקיון?")
// -> payoff: all three tick, "בהומי, כל ציון / עם הסיבות." -> endCard (1.4 s).
const DUR=13.3;
const COVER_END=0.4,P0=2.5,S0=4.8,SD=1.2,PAY=8.4,E0=11.9;
const SCENES=[['a',0,PAY],['b',PAY,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';

/* ---------- small static wordmark, frame 0 to the end ---------- */
const smallWM=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return m};
at(smallWM(),0,DUR,{anim:'none',fo:0});

/* ---------- the demo match card, 780 x 640 ---------- */
const PX=150,PY=690,PW=780,PH=560;
const REASONS=['תקציב','שעות שינה','ניקיון'];
const SUBS=['שכר הדירה, בלי הפתעות.','שקט כשאתם ישנים.','כיור ריק בבוקר.'];
const SLOTY=[118,224,330];
const check=(c)=>`<svg width="40" height="40" viewBox="0 0 34 34"><path d="M6 18 L14 26 L28 9" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const rowHTML=(i)=>`<div class="row" style="position:absolute;right:36px;top:${SLOTY[i]}px;width:470px;height:92px;border-radius:46px;border:4px solid ${BLUE};background:#fff;box-sizing:border-box;display:flex;align-items:center;gap:18px;padding-right:14px;direction:rtl">
  <div class="num w" style="width:70px;height:70px;border-radius:35px;background:${BLUE};color:#fff;font:700 46px/70px R;text-align:center;flex:none">${i+1}</div>
  <div class="ck" style="flex:none;display:flex">${check(BLUE)}</div>
  <div class="lb w" style="font:700 50px/1 R;color:${INK};white-space:nowrap">${REASONS[i]}</div></div>`;
const cardHTML=()=>`<div style="position:absolute;left:0;top:0;width:${PW}px;height:${PH}px;background:#fff;border:6px solid ${INK};border-radius:34px;box-sizing:border-box;direction:rtl;overflow:hidden">
  <div class="w" style="position:absolute;right:40px;top:30px;font:700 42px/1 R;color:${INK}">חדר בדירת שותפים · תל אביב</div>
  <div style="position:absolute;left:30px;right:30px;top:94px;height:4px;background:${INK}"></div>
  <div class="ring" style="position:absolute;left:44px;top:126px;width:200px;height:200px">${ringHTML(200,24)}</div>
  <div class="w" style="position:absolute;left:44px;top:340px;width:200px;text-align:center;font:500 40px/1 R;color:${MUTED}">התאמה</div>
  ${[0,1,2].map(rowHTML).join('')}
  <div style="position:absolute;left:30px;right:30px;top:440px;height:2px;background:#E4E4E4"></div>
  <div class="foot w" style="position:absolute;left:0;width:${PW}px;top:470px;text-align:center;font:500 48px/1.2 R;color:${MUTED}">ציון התאמה, עם הסיבות.</div></div>`;

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  <div style="position:absolute;left:0;top:280px;width:1080px;display:flex;justify-content:center">${WORDMARK.replace('<svg ','<svg style="width:200px;height:auto" ')}</div>
  ${hl(400,'מה הכי חשוב',INK,118)}${hl(530,'בדירת שותפים?',BLUE,118)}
  <div class="cc" style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px">${cardHTML()}</div>
  ${sub(1300,'בוחרים רק אחת.')}`);
setRing(cov.querySelector('.ring'),.86,'86%');
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'מה הכי חשוב בדירת שותפים?'};

bg('#fff',0,DUR);

/* ---------- the card (one element through both scenes) ---------- */
const card=$(`left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;z-index:4`,cardHTML());
const ring=card.querySelector('.ring'),foot=card.querySelector('.foot');
const rows=[...card.querySelectorAll('.row')];
// hook: the rows shuffle like a ranking nobody can settle (order = which reason sits in which slot)
const ORD=[[0,1,2],[1,2,0],[2,0,1],[0,2,1],[1,0,2],[0,1,2]];
const SH0=0.45,SHD=0.42;
for(let k=1;k<ORD.length;k++)ev(SH0+k*SHD-.2,'swish',.45);
const TICK=[PAY+.25,PAY+.6,PAY+.95];
TICK.forEach(t=>ev(t,'ding',1.0));
for(let i=0;i<3;i++)ev(S0+i*SD,'pop',.7);
at(card,COVER_END,E0,{anim:'none',fo:.25,up:(l,t)=>{
  // ring fills to 86% during the hook, pulses on the payoff
  const rk=outCubic(seg(t,COVER_END,1.1));setRing(ring,.86*rk,Math.round(86*rk)+'%');
  const pul=t>=PAY?1+Math.sin(seg(t,PAY+1.1,.5)*Math.PI)*.08:1;ring.style.transform=`scale(${pul})`;
  // slot positions: shuffle steps between SH0 and SH0+5*SHD, then back in order
  let k=Math.floor((t-SH0)/SHD);k=clamp(k,0,ORD.length-2);const e=inOut(seg(t,SH0+k*SHD,SHD*.8));
  const active=t>=S0&&t<PAY?Math.floor((t-S0)/SD):-1;
  rows.forEach((r,i)=>{const y0=SLOTY[ORD[k].indexOf(i)],y1=SLOTY[ORD[k+1].indexOf(i)];
    const y=t<SH0?SLOTY[i]:y0+(y1-y0)*e;
    const on=active===i,dim=active>=0&&!on;
    const tk=t>=PAY?outBack(seg(t,TICK[i],.3)):0;
    r.style.top=y+'px';r.style.opacity=dim?'.35':'1';
    r.style.background=on||(t>=PAY&&tk>.5)?BLUE:'#fff';
    r.querySelector('.lb').style.color=on||(t>=PAY&&tk>.5)?'#fff':INK;
    const nb=r.querySelector('.num');nb.style.background=on||(t>=PAY&&tk>.5)?'#fff':BLUE;nb.style.color=on||(t>=PAY&&tk>.5)?BLUE:'#fff';
    r.querySelector('.ck').innerHTML=check(on||(t>=PAY&&tk>.5)?'#fff':BLUE);
    const pop=on?1+Math.sin(seg(t,S0+i*SD,.3)*Math.PI)*.06:(t>=PAY?1+Math.sin(seg(t,TICK[i],.3)*Math.PI)*.08:1);
    r.style.transform=`scale(${pop})`});
  foot.textContent=active>=0?SUBS[active]:(t>=PAY?'שלוש מתוך שלוש. עם הסיבות.':'ציון התאמה, עם הסיבות.');
  foot.style.color=active>=0?BL2:MUTED;foot.style.fontWeight=active>=0?'700':'500';
  const bob=t<S0?Math.sin(t*3.0)*5:0;card.style.transform=`translateY(${bob}px)`}});

/* ---------- hook ---------- */
caption(400,['רק אחת','קובעת.'],COVER_END,S0,{say:'רק אחת קובעת.',fs:118,cols:[INK,BLUE],fo:.15,sfx:'thud'});

/* ---------- the prompt (on screen at 2.5 s, stays to the end card) ---------- */
const promptHTML=`<div style="position:absolute;left:110px;top:0;width:860px;height:200px;border-radius:56px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:34px;direction:rtl">
  <div style="width:84px;height:84px;border-radius:42px;background:${BLUE};display:flex;align-items:center;justify-content:center;flex:none">
    <svg width="48" height="48" viewBox="0 0 48 48"><path d="M8 10 H40 V32 H22 L13 40 V32 H8 Z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg></div>
  <div class="w" style="font:600 84px/1.02 F;color:${INK};text-align:center">איזו סיבה?<br>מספר בתגובות.</div></div>`;
at($(`left:0;top:1268px;width:1080px;height:200px;z-index:9`,promptHTML),P0,E0,{say:'איזו? בתגובות.',dy:40,s0:.85,fo:.2,sfx:'pop2'});
window.PROMPT={t:2.5,text:'איזו סיבה? מספר בתגובות.'};

/* ---------- sweep: each reason in turn ---------- */
caption(400,['תקציב, שינה,','או ניקיון?'],S0,PAY,{say:'תקציב, שינה, או ניקיון?',fs:118,cols:[INK,BLUE],fo:.12,sfx:'whoosh2'});

/* ---------- payoff: the feature ---------- */
caption(400,['בהומי, כל ציון','עם הסיבות.'],PAY,E0,{say:'בהומי, כל ציון עם הסיבות.',fs:118,cols:[INK,BLUE],fo:.15,sfx:'pop'});

/* ---------- brand ending (feature: endCard, at most 1.5 s) ---------- */
endCard(E0,DUR,'בחינם. בכל הארץ.');

/* ---------- footnote ---------- */
at($(`left:0;top:1650px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים לדוגמה.</div>`),COVER_END,E0,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:PAY,outro:E0};
window.AUDIO={dur:DUR,seed:1044,sections:[[0,PAY,'DET',.24,1,0],[PAY,DUR,'POP',.26,0,1]],ticks:[0.4,2.5]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
