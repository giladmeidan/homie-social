// Reel H101 (1101) — Renting smart story · style B · voiced. S12: "הפיקדון חוזר?" (follow-up of H29: the same
//   transfer note, a year later). One moment, one tip: the note you wrote on the transfer is what finds it.
// Cover (black): "הפיקדון? / איפה ההעברה?" + a white phone with a year of transfer history (rows, months, ₪ ••••)
//   and an empty search bar; small line "שנה אחרי. יום היציאה."
// Hook "גוללים. / וגוללים." while the list scrolls fast (the endless scroll) -> prompt "שמרו. בעוד שנה תודו." at 2.9 s
// -> beat 1 "מחפשים: / ״פיקדון״." the search bar types, the list empties to one blue row "פיקדון · דצמבר"
// -> beat 2 "שורה אחת. / כי כתבתם על מה." the row opens: למי / סכום / פירוט "פיקדון · הדירה" circled in blue
// -> brand ending (0.9 s) with the prompt.
const DUR=13.2;
const COVER_END=0.4,P0=2.9,B1=6.2,B2=8.4,WM=12.3;
const SCENES=[['a',0,B1],['b',B1,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C',LINEC='#D6DCE6';

/* ---------- small static wordmark (white on black), frame 0 until the brand ending ---------- */
const wmW=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';m.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));return m};
at(wmW(),0,WM,{anim:'none',fo:0});

/* ---------- the phone with the transfer history (demo data, no real bank) ---------- */
const PX=170,PY=720,PW=740,PH=640,RH=112,LTOP=150,LH=PH-LTOP-24;
const MONTHS=['נובמבר','אוקטובר','ספטמבר','אוגוסט','יולי','יוני','מאי','אפריל','מרץ','פברואר','ינואר'];
const OTHER=['חשמל','סופר','ועד בית','ארנונה','מים','אינטרנט','העברה','סופר','חשמל','העברה','מים'];
const ROWS=[];MONTHS.forEach((m,i)=>{ROWS.push(['שכר דירה · '+m,m]);ROWS.push([OTHER[i],m])});
const arrow=(c=BLUE,bgc=SOFT)=>`<svg width="64" height="64" viewBox="0 0 58 58"><circle cx="29" cy="29" r="27" fill="${bgc}"/><path d="M15 23 H41 L34 16 M43 35 H17 L24 42" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const rowHTML=([title,m],hi)=>`<div style="position:relative;width:${PW-40}px;height:${RH}px;direction:rtl;border-bottom:3px solid ${LINEC};box-sizing:border-box;background:${hi?SOFT:'#fff'}">
  <div style="position:absolute;right:16px;top:24px">${arrow()}</div>
  <div class="w" style="position:absolute;right:100px;top:14px;font:700 40px/1.2 R;color:${INK};white-space:nowrap">${title}</div>
  <div class="w" style="position:absolute;right:100px;top:62px;font:500 30px/1.2 R;color:${GREY};white-space:nowrap">${m}</div>
  <div class="w" style="position:absolute;left:20px;top:34px;font:700 38px/1.2 R;color:${INK};direction:ltr;unicode-bidi:isolate">₪ ••••</div></div>`;
const LIST=ROWS.map(r=>rowHTML(r)).join('');
const LOOP=ROWS.length*RH;
const phoneHTML=(off)=>`<div style="position:absolute;left:0;top:0;width:${PW}px;height:${PH}px;border-radius:52px;background:#fff;border:10px solid #fff;box-sizing:border-box;overflow:hidden;direction:rtl">
  <div style="position:absolute;right:20px;top:22px;display:flex;align-items:center;gap:14px">${arrow(BLUE,SOFT)}
    <div class="w" style="font:700 46px/1 R;color:${INK}">העברות</div></div>
  <div class="srch" style="position:absolute;left:20px;top:20px;width:340px;height:76px;border-radius:38px;border:4px solid ${LINEC};box-sizing:border-box;background:#fff">
    <svg style="position:absolute;right:18px;top:16px" width="38" height="38" viewBox="0 0 38 38"><circle cx="16" cy="16" r="11" stroke="${INK}" stroke-width="5" fill="none"/><path d="M24 24 L34 34" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></svg>
    <div class="q w" style="position:absolute;right:66px;top:0;font:700 38px/68px R;color:${INK};white-space:nowrap"></div>
    <div class="ph w" style="position:absolute;right:66px;top:0;font:500 36px/68px R;color:#B7BDC8">חיפוש</div>
    <div class="cur" style="position:absolute;top:16px;width:5px;height:38px;background:${BLUE};display:none"></div></div>
  <div style="position:absolute;left:10px;top:${LTOP-24}px;width:${PW-40}px;height:3px;background:${INK}"></div>
  <div class="vp" style="position:absolute;left:10px;top:${LTOP-20}px;width:${PW-40}px;height:${LH+20}px;overflow:hidden">
    <div class="list" style="position:absolute;left:0;top:0;transform:translateY(${-off}px)">${LIST}${LIST}</div>
    <div class="res" style="position:absolute;left:0;top:0;width:${PW-40}px;display:none">
      <div class="r1" style="border:5px solid ${BLUE};border-radius:20px;overflow:hidden">${rowHTML(['פיקדון · דצמבר','לפני שנה'],true)}</div>
      <div class="det" style="position:relative;margin-top:16px;height:250px;border-radius:24px;background:#fff;border:4px solid ${LINEC};box-sizing:border-box;direction:rtl;display:none">
        ${[['למי','נ. לוי',18],['סכום','<span style="direction:ltr;unicode-bidi:isolate">₪ ••••</span>',94]].map(([k,v,y])=>`<div class="w" style="position:absolute;right:30px;top:${y}px;font:500 38px/62px R;color:${GREY}">${k}</div><div class="w" style="position:absolute;right:170px;top:${y}px;font:700 40px/62px R;color:${INK}">${v}</div>`).join('')}
        <div class="w" style="position:absolute;right:30px;top:170px;font:500 38px/62px R;color:${GREY}">פירוט</div>
        <div class="note w" style="position:absolute;right:150px;top:164px;padding:0 20px;border-radius:20px;font:700 42px/70px R;color:#fff;background:${BLUE};white-space:nowrap">פיקדון · הדירה</div>
      </div></div>
  </div>
  <div class="cnt w" style="position:absolute;left:24px;top:${PH-90}px;padding:6px 22px;border-radius:26px;background:${INK};color:#fff;font:700 34px/1.2 R;display:none">תוצאה אחת</div>
</div>`;

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  <div style="position:absolute;left:0;top:280px;width:1080px;display:flex;justify-content:center">${WORDMARK.replace('<svg ','<svg style="width:200px;height:auto" ').replace(/<path /g,'<path fill="#fff" ')}</div>
  ${hl(410,'הפיקדון?','#fff',118)}${hl(545,'איפה ההעברה?',BLUE,118)}
  <div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px">${phoneHTML(RH*5)}</div>
  <div class="w" style="position:absolute;left:0;top:1395px;width:1080px;text-align:center;font:500 52px/1.2 R;color:#fff">שנה אחרי. יום היציאה.</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'הפיקדון? איפה ההעברה?'};

/* ---------- live scene (black) ---------- */
bg(INK,0,WM);
const ph=$(`left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px`,phoneHTML(0));
const q=s=>ph.querySelector(s);
const scrollOff=t=>{const x=Math.max(0,t-COVER_END);
  // fast during the hook (speeding up), slower under the prompt, stops at the search
  const a=x<2.5?600*x+700*x*x:600*2.5+700*6.25+1500*(x-2.5);return RH*5+a};
const TQ=B1+.3,TF=B1+1.15;                     // typing starts, the list filters
at(ph,COVER_END,WM,{anim:'none',fo:0,up:(l,t)=>{
  const tt=Math.min(t,B1);let off=scrollOff(tt)%LOOP;
  q('.list').style.transform=`translateY(${-off}px)`;
  q('.list').style.filter=t>1.2&&t<P0?`blur(${Math.min(3,(t-1.2)*3)}px)`:'none';
  // search: type "פיקדון"
  const word='פיקדון',n=Math.round(word.length*clamp((t-TQ)/.7));
  q('.q').textContent=word.slice(0,n);q('.ph').style.display=n>0?'none':'block';
  const typing=t>=TQ-.3&&t<TF+.3;q('.srch').style.borderColor=t>=TQ-.3?BLUE:LINEC;
  const cur=q('.cur');cur.style.display=typing&&Math.floor(t*4)%2===0?'block':'none';
  cur.style.right=(72+(n>0?q('.q').getBoundingClientRect().width:0))+'px';
  // filter: the rows drop away, one result rises
  const f=seg(t,TF,.35);q('.list').style.opacity=1-f;q('.list').style.transform+=` translateY(${f*120}px)`;
  const r=t>=TF+.2;show(q('.res'),r);q('.res').style.transform=`translateY(${(1-outBack(seg(t,TF+.2,.4)))*260}px)`;
  show(q('.cnt'),t>=TF+.5);q('.cnt').style.transform=`scale(${outBack(seg(t,TF+.5,.3))})`;
  // beat 2: the row opens, the note pulses
  const d=t>=B2+.2;show(q('.det'),d);q('.det').style.opacity=seg(t,B2+.2,.25);q('.det').style.transform=`translateY(${(1-outCubic(seg(t,B2+.2,.35)))*-40}px)`;
  const nk=seg(t,B2+.8,.35);q('.note').style.transform=`scale(${1+.12*Math.sin(nk*Math.PI)+(t>B2+1.2?.04*Math.sin(t*5):0)})`;
  q('.note').style.transformOrigin='100% 50%';
}});
[0.5,0.9,1.25,1.55,1.85,2.1,2.35,2.6].forEach(x=>ev(x,'swish',.3));
[0,1,2,3,4,5].forEach(i=>ev(TQ+i*.12,'pin',.35));ev(TF,'whoosh',.5);ev(TF+.3,'ding',.9);ev(TF+.5,'pop',.5);ev(B2+.25,'pop2',.6);ev(B2+.85,'ding',1.0);

/* ---------- hook: the endless scroll ---------- */
caption(410,['גוללים.','וגוללים.'],COVER_END,B1,{say:'גוללים, וגוללים.',fs:120,cols:['#fff',BLUE],fo:.1,sfx:'thud'});

/* ---------- the prompt (by 3 s), under the phone, stays to the end ---------- */
const promptHTML=(fs=90)=>`<div style="position:absolute;left:70px;top:0;width:940px;height:150px;border-radius:75px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:24px;direction:rtl">
  <svg width="50" height="66" viewBox="0 0 54 70"><path d="M6 4 H48 V64 L27 48 L6 64 Z" fill="${BLUE}"/></svg>
  <div class="w" style="font:600 ${fs}px/1 F;color:${INK};white-space:nowrap">שמרו. בעוד שנה תודו.</div></div>`;
at($(`left:0;top:1395px;width:1080px;height:150px;z-index:9`,promptHTML()),P0,WM,{say:'תשמרו. בעוד שנה תודו.',dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:2.9,text:'שמרו. בעוד שנה תודו.'};

/* ---------- beat 1: the search ---------- */
caption(410,['מחפשים:','״פיקדון״.'],B1,B2,{say:'מחפשים פִּקָּדוֹן.',fs:120,cols:['#fff',BLUE],fo:.1,sfx:'whoosh'});

/* ---------- beat 2: one row, because the note said what it was ---------- */
caption(410,['שורה אחת.','כי כתבתם על מה.'],B2,WM,{say:'שורה אחת. כי כתבתם על מה.',fs:116,cols:['#fff',BLUE],fo:.1,sfx:'whoosh2'});

/* ---------- footnote ---------- */
at($(`left:0;top:1600px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הנתונים לדוגמה. טיפים כלליים.</div>`),COVER_END,WM,{anim:'none',fo:0});

/* ---------- brand ending (white) ---------- */
bg('#fff',WM,DUR);
at($(`left:0;top:1395px;width:1080px;height:150px;z-index:9`,promptHTML(88)),WM,DUR,{anim:'none',fo:0});
wordmark(WM,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B1,outro:B2};
window.AUDIO={dur:DUR,seed:1101,sections:[[0,B1,'DET',.14,1,0],[B1,WM,'MIN',.14,0,1],[WM,DUR,'CG',.15,1,1]],ticks:[0.4,2.9]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
