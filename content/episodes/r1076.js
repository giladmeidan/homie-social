// Reel H76 (1076) — Pain point · style C · voiced. N11: "9 שיחות שלא נענו" (follow-up of H62, the morning after). Slot 2026-12-15 13.
// Cover (white): "9 שיחות / שלא נענו." + the morning kitchen: you with a mug, sweating, beside a big phone with a missed-call
//   list where every row is "מספר לא מוכר", and a blue badge "9".
// Hook: "למי / חוזרים קודם?" while the list scrolls and the finger cannot pick between identical rows
// -> prompt "עונים למספר לא מוכר? / בתגובות." at 2.8 s -> you call one back: "התקשרתם אליי?" / "מי זה?"
// -> "בהומי רואים / כמה הגישו." the nine rows fly into three people (4 + 3 + 2 calls) on a small demo count card
//    "כבר הגישו 3" ("9 שיחות. 3 אנשים.") -> prompt again + wordmark.
const DUR=11.4;
const COVER_END=0.4,P0=2.8,CALL=4.0,B3=6.4,WM=10.6;
const SCENES=[['a',0,B3],['b',B3,DUR]];
const GREY='#8C8C8C';
const full=(z,html)=>$(`left:0;top:0;width:1080px;height:1920px;z-index:${z}`,html);
const svg=inner=>`<svg style="position:absolute;left:0;top:0" width="1080" height="1920" viewBox="0 0 1080 1920">${inner}</svg>`;

/* ---------- small static wordmark (frame 0 to the brand ending) ---------- */
const smallWM=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return m};
at(smallWM(),0,WM,{anim:'none',fo:0});

/* ---------- the kitchen in the morning ---------- */
const PX=60,PY=740,PW=960,PH=660,TB=1290;
const room=svg(`<rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" rx="40" fill="${SOFT}" stroke="${INK}" stroke-width="6"/>
  <rect x="110" y="790" width="250" height="164" rx="14" fill="#fff" stroke="${INK}" stroke-width="6"/>`);
const sunSVG=(k,id='wn')=>{const y=935-k*85;return svg(`<defs><clipPath id="${id}"><rect x="113" y="793" width="244" height="158" rx="11"/></clipPath></defs>
  <g clip-path="url(#${id})"><circle cx="235" cy="${y}" r="46" fill="${BLUE}"/>${[...Array(12)].map((_,i)=>{const a=i*Math.PI/6+k*.8;return `<path d="M${235+60*Math.cos(a)} ${y+60*Math.sin(a)} L${235+78*Math.cos(a)} ${y+78*Math.sin(a)}" stroke="${BLUE}" stroke-width="8" stroke-linecap="round"/>`}).join('')}
  <path d="M113 957 V926 H160 V910 H205 V934 H262 V918 H310 V930 H357 V957Z" fill="${INK}"/></g><path d="M235 793 V951" stroke="${INK}" stroke-width="5"/>`)};
const tableSVG=svg(`<path d="M63 ${TB} H1017 V1360 Q1017 1397 980 1397 H100 Q63 1397 63 1360 Z" fill="#fff"/><path d="M63 ${TB} H1017" stroke="${INK}" stroke-width="6"/>`);
const mugSVG=t=>svg(`<path d="M372 1222 H450 V1290 Q450 1318 424 1318 H398 Q372 1318 372 1290 Z" fill="${BLUE}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M372 1240 H352 Q336 1240 336 1262 Q336 1284 372 1284" fill="none" stroke="${INK}" stroke-width="6"/>
  ${[395,425].map((x,i)=>{const w=Math.sin(t*5+i*2)*8;return `<path d="M${x} 1206 q${w} -14 0 -28 q${-w} -14 0 -26" fill="none" stroke="${GREY}" stroke-width="5" stroke-linecap="round"/>`}).join('')}`);
const YX=96,YT=974,YW=256;
const youHTML=o=>`<div style="position:absolute;left:${YX}px;top:${YT}px">${charSVG(Object.assign({w:YW,hair:'bun',shirt:'#fff',look:1},o))}</div>`;
const WORRY={eyes:'wide',brow:'up',mouth:'wavy',sweat:true};

/* ---------- the phone: nine identical missed calls ---------- */
const FX=500,FY=772,FW=478,FH=602,RH=92,RTOP=106;         // phone box; rows are relative to it
const TIMES=['07:41','07:38','07:20','07:19','07:18','07:02','06:55','06:54','06:40'];
const missed=`<svg width="50" height="50" viewBox="0 0 50 50"><path d="M8 14 L24 30 L42 12" fill="none" stroke="${BLUE}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 46 Q25 32 45 46" fill="none" stroke="${BLUE}" stroke-width="7" stroke-linecap="round"/><path d="M8 30 V14 H24" fill="none" stroke="${BLUE}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const row=(i,on)=>`<div style="position:absolute;left:14px;top:${i*RH}px;width:${FW-56}px;height:${RH-10}px;border-radius:22px;background:${on?BLUE:'#fff'};box-sizing:border-box;border:4px solid ${on?BLUE:PALE};display:flex;align-items:center;gap:12px;padding:0 16px;direction:rtl">
  ${on?missed.replaceAll(BLUE,'#fff'):missed}<div class="w" style="flex:1;font:700 39px/1 R;color:${on?'#fff':INK};text-align:right;white-space:nowrap">מספר לא מוכר</div><div style="font:500 30px/1 R;color:${on?'#fff':MUTED};direction:ltr">${TIMES[i]}</div></div>`;
const phoneHTML=(scroll,sel,n)=>`<div style="position:absolute;left:0;top:0;width:${FW}px;height:${FH}px;border-radius:56px;background:#fff;border:14px solid ${INK};box-sizing:border-box;overflow:hidden">
   <div class="w" style="position:absolute;left:0;top:26px;width:${FW-28}px;text-align:center;font:700 42px/1.2 R;color:${INK}">שיחות שלא נענו</div>
   <div style="position:absolute;left:0;top:${RTOP-10}px;width:${FW-28}px;height:${FH-28-RTOP+10}px;overflow:hidden;border-top:4px solid ${PALE}"><div style="position:absolute;left:0;top:${12-scroll}px;width:100%">${TIMES.map((_,i)=>n&&i>=n?'':row(i,i===sel)).join('')}</div></div></div>
  <div style="position:absolute;left:-46px;top:-40px;width:124px;height:124px;border-radius:62px;background:${BLUE};border:8px solid #fff;box-sizing:border-box;font:700 78px/104px R;color:#fff;text-align:center">9</div>`;

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(384,'9 שיחות',BLUE,136)}${hl(520,'שלא נענו.',INK,136)}${sub(664,'הבוקר אחרי שפרסמתם חדר.').replace('500 60px','500 50px')}
  ${room}${sunSVG(.6)}${youHTML(WORRY)}${tableSVG}${mugSVG(.3)}
  <div style="position:absolute;left:${FX}px;top:${FY}px;width:${FW}px;height:${FH}px">${phoneHTML(0,-1)}</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'9 שיחות שלא נענו.'};

bg('#fff',0,DUR);

/* ---------- the live scene ---------- */
at(full(2,room),COVER_END,DUR,{anim:'none',fo:0});
const sun=full(2,'');at(sun,COVER_END,DUR,{anim:'none',fo:0,up:(l,t)=>{sun.innerHTML=sunSVG(clamp(.6+t*.045),'wn2')}});
at(full(4,tableSVG),COVER_END,DUR,{anim:'none',fo:0});
const mug=full(5,'');at(mug,COVER_END,DUR,{anim:'none',fo:0,up:(l,t)=>{mug.innerHTML=mugSVG(t)}});

const you=full(3,'');let youLast='';
at(you,COVER_END,DUR,{anim:'none',fo:0,up:(l,t)=>{let o;
  if(t<CALL+.2)o=Object.assign({},WORRY,{lookY:Math.sin(t*5),eyes:(t%1.5)<.1?'shut':'wide'});
  else if(t<CALL+1.05)o={eyes:'open',brow:'up',mouth:'talk',talk:Math.abs(Math.sin(t*20))};
  else if(t<B3)o={eyes:t<CALL+1.5?'wide':'narrow',brow:'sus',mouth:'flat',sweat:true};
  else o={eyes:(t%1.9)<.1?'shut':'open',brow:'flat',mouth:t>7.5?'grin':'smile'};
  const s=youHTML(o);if(s!==youLast){you.innerHTML=s;youLast=s}
  you.style.transform=t<CALL?`translate(${Math.sin(t*11)*4}px,0)`:'none'}});

// list scroll: runs down and up the list, then stops for the call; SEL = the row the finger is on
const scrollAt=t=>{if(t<CALL-.5){const k=seg(t,COVER_END,CALL-.5-COVER_END);return 190*(1-Math.cos(k*Math.PI*4))}return 0};
const phone=$(`left:${FX}px;top:${FY}px;width:${FW}px;height:${FH}px;z-index:6`);let phLast='';
at(phone,COVER_END,B3+.75,{anim:'none',fo:0,up:(l,t)=>{const sel=t>=CALL?1:-1;const n=t>=B3?Math.max(0,9-Math.floor((t-B3)/.05)):9;
  const s=n>0?phoneHTML(scrollAt(t),n>1?sel:-1,n):phoneHTML(0,99,-1).replace(/<div style="position:absolute;left:14px[\s\S]*?<\/div><\/div>/g,'');
  if(s!==phLast){phone.innerHTML=s;phLast=s}
  const buzz=[0.45,1.15,1.85,2.5].some(b=>t>b&&t<b+.28)?Math.sin(t*90)*7:0;
  const g=inOut(seg(t,B3+.35,.4));phone.style.transform=`translate(${buzz}px,${g*260}px) scale(${1-g*.4})`;phone.style.opacity=String(1-seg(t,B3+.45,.28))}});
[0.45,1.15,1.85,2.5].forEach(b=>ev(b,'thud',.4));

// the finger: cannot decide, then taps row 2
const fingerSVG=`<svg width="150" height="190" viewBox="0 0 150 190"><path d="M58 18 Q58 4 72 4 Q86 4 86 18 V86 Q96 74 110 80 Q122 86 118 100 L112 150 Q108 184 72 184 Q40 184 30 156 L12 112 Q6 96 20 92 Q32 90 40 104 L58 128 Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M86 86 V112 M100 92 V116" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></svg>`;
const finger=$(`left:0;top:0;width:150px;height:190px;z-index:8;transform-origin:72px 4px`,fingerSVG);
at(finger,COVER_END,CALL+.75,{anim:'none',fo:.15,up:(l,t)=>{const k=inOut(seg(t,CALL-.5,.4));
  const x0=690+Math.sin(t*3.1)*70,y0=1090+Math.sin(t*5.3)*120;const x=x0+(690-x0)*k,y=y0+(FY+RTOP+RH+70-y0)*k;
  const tap=Math.sin(seg(t,CALL-.08,.25)*Math.PI);finger.style.transform=`translate(${x-72}px,${y-4}px) scale(${1-.14*tap})`}});
ev(CALL,'pin',.8);

/* ---------- the call back ---------- */
const bub=(css,txt,tone,fs)=>`<div class="w" style="position:absolute;${css};padding:16px 34px 20px;background:${tone==='blue'?BLUE:INK};color:#fff;border:6px solid #fff;font:700 ${fs}px/1.1 R;direction:rtl;white-space:nowrap">${txt}</div>`;
at(full(9,bub('left:92px;top:860px;border-radius:40px 40px 40px 10px','התקשרתם אליי?','blue',54)),CALL+.2,B3,{dy:24,s0:.7,fo:.12,sfx:'msg'});
at(full(10,bub('left:560px;top:1090px;border-radius:44px 44px 10px 44px','״מי זה?״','ink',96)),CALL+1.2,B3,{dy:30,s0:.6,fo:.12,sfx:'boing'});

/* ---------- hook, then the prompt takes its place (by 3 s) ---------- */
caption(392,['למי','חוזרים קודם?'],COVER_END,P0,{say:'למי חוזרים קודם?',fs:136,cols:[BLUE,INK],fo:.1,sfx:'thud'});
const promptHTML=`<div style="position:absolute;left:70px;top:0;width:940px;height:262px;border-radius:60px;background:${INK};display:flex;align-items:center;justify-content:center">
  <div class="w" style="font:600 92px/1.14 F;color:#fff;text-align:center;direction:rtl;white-space:nowrap">עונים למספר לא מוכר?<br><span style="color:${NAMEC}">בתגובות.</span></div></div>`;
at($(`left:0;top:404px;width:1080px;height:262px;z-index:9`,promptHTML),P0,B3,{say:'עונים לְמִסְפָּר לא מֻכָּר?',dy:40,s0:.85,fo:.12,sfx:'pop2'});
window.PROMPT={t:2.8,text:'עונים למספר לא מוכר? בתגובות.'};

/* ---------- payoff: nine calls, three people ---------- */
caption(386,['בהומי רואים','כמה הגישו.'],B3,WM,{say:'בהומי רואים כמה הִגִּישׁוּ.',fs:120,cols:[INK,BLUE],fo:.1,sfx:'whoosh2'});
const CX=468,CY=800,CW=526,AV=[[CX+435-75,'short',INK,4],[CX+263-75,'long',BLUE,3],[CX+91-75,'curly','#fff',2]];
const card=full(6,`<div style="position:absolute;left:${CX}px;top:${CY}px;width:${CW}px;height:470px;border-radius:44px;background:#fff;border:6px solid ${INK};box-sizing:border-box"></div>
  <div class="w" style="position:absolute;left:${CX}px;top:${CY+24}px;width:${CW}px;text-align:center;font:700 42px/1.2 R;color:${INK}">חדר בדירת שותפים</div>
  <div class="cnt" style="position:absolute;left:${CX+36}px;top:${CY+336}px;width:${CW-72}px;height:100px;border-radius:50px;background:${BLUE};color:#fff;font:700 58px/100px R;text-align:center;direction:rtl"></div>`);
at(card,B3+.5,DUR,{dy:60,s0:.8,fo:0,sfx:'pop2',up:(l,t)=>{const n=[7.35,7.75,8.15].filter(x=>t>=x).length;const c=card.querySelector('.cnt');c.textContent='כבר הגישו: '+n;
  const k=Math.max(...[7.35,7.75,8.15].map(x=>Math.sin(seg(t,x,.3)*Math.PI)));c.style.transform=`scale(${1+k*.08})`}});
AV.forEach(([x,h,s,n],i)=>{const T=[7.35,7.75,8.15][i];ev(T,'ding',.9+i*.15);
  at(full(7,`<div style="position:absolute;left:${x}px;top:${CY+98}px;width:150px;height:150px;border-radius:75px;background:${SOFT};border:6px solid ${INK};box-sizing:border-box;overflow:hidden"><div style="position:absolute;left:9px;top:10px">${charSVG({w:120,hair:h,shirt:s,eyes:'open',mouth:'smile'})}</div></div>
   <div class="w" style="position:absolute;left:${x-11}px;top:${CY+262}px;width:172px;text-align:center;font:700 38px/1.2 R;color:${MUTED};direction:rtl">${n} שיחות</div>`),T,DUR,{dy:30,s0:.6,fo:0})});
// the nine calls fly from the phone to the three people (4 + 3 + 2)
const WHO=[0,0,0,0,1,1,1,2,2];
WHO.forEach((w,i)=>{const a=B3+(8-i)*.05,b=[7.35,7.75,8.15][w];const p=$(`left:0;top:0;width:210px;height:56px;z-index:8`,`<div class="w" style="width:210px;height:56px;border-radius:28px;background:#fff;border:4px solid ${BLUE};box-sizing:border-box;font:700 28px/47px R;color:${BL2};text-align:center">מספר לא מוכר</div>`);
  at(p,a,b+.05,{anim:'none',fo:0,up:(l,t)=>{const g=inOut(seg(t,b-.4,.42));const fl=outCubic(seg(t,a,.35));
    const hx=[500,720,880][i%3]-60+Math.sin(t*4+i)*10,hy=CY+40+Math.floor(i/3)*0+[-10,0,10][i%3]+i*30;
    const x1=740+(hx-740)*fl,y1=(FY+150+i*50)+(hy-(FY+150+i*50))*fl;const tx=AV[w][0]-25,ty=CY+150;
    p.style.transform=`translate(${x1+(tx-x1)*g}px,${y1+(ty-y1)*g}px) scale(${1-g*.6})`;p.style.opacity=String(clamp(fl*3)*(1-seg(t,b-.03,.08)))}})});
at($(`left:0;top:670px;width:1080px;text-align:center`,`<div class="w" style="font:700 54px/1.1 R;color:${INK}">9 שיחות. 3 אנשים.</div>`),8.3,WM,{anim:'up',dy:20,fo:.1,sfx:'pop'});

/* ---------- prompt again + brand ending ---------- */
at($(`left:0;top:404px;width:1080px;height:262px;z-index:9`,promptHTML),WM,DUR,{anim:'up',dy:30,fo:0,sfx:'pop2',v:.6});
wordmark(WM,DUR);

/* ---------- footnote ---------- */
at($(`left:0;top:1430px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${MUTED}">הדמויות והמצבים בדיוניים. נתוני הדגמה.</div>`),COVER_END,DUR,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B3,outro:WM};
window.AUDIO={dur:DUR,seed:1076,sections:[[0,B3,'POP',.24,1,0],[B3,DUR,'DET',.28,1,1]],ticks:[0.4,2.8]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
