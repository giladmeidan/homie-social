// Reel H111 (1111) — Feature / promo (owner feature: a mutual like opens a chat, from the roommates' side) · style C · voiced. P21: "הלייק חזר. מי כותב ראשון?". Slot 2027-01-01 20.
// Cover (black, white panel): "הצ׳אט נפתח. / מה כותבים?" + the roommates' round table from above, a phone lying in the middle
//   with the open chat (demo: "לייק הדדי · הצ׳אט פתוח", no messages yet), three chairs, three hands over the phone and
//   three numbered drafts: 1 היי! נעים מאוד. / 2 מתי נוח לבוא? / 3 מביאים אורחים?
// Hook "לייק הדדי. / ועכשיו?" while two hearts merge on the phone and three hands reach for it at once
// -> prompt pill "מה כותבים / ראשון? מספר." at 2.4 s while the three drafts type in one by one
// -> "שתיים נמחקות. / אחת נשלחת." drafts 1 and 3 backspace away, draft 2 flies into the chat and is sent
// -> "בהומי, צ׳אט נפתח / רק בלייק הדדי." the other side is typing, a reply lands
// -> endCard (1.4 s).
const DUR=13.6;
const COVER_END=0.4,P0=2.4,B3=5.3,B4=9.2,E0=12.2;
const SCENES=[['a',0,B3],['b',B3,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';

/* ---------- small static wordmark (ink copy for the white scene, white copy over the black cover) ---------- */
const mkWM=(white)=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:${white?71:70}`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
  if(white)m.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));return m};
at(mkWM(false),0,E0,{anim:'none',fo:0});
at(mkWM(true),0,COVER_END,{anim:'none',fo:0});

/* ---------- layout (stage coords) ---------- */
const CX=540,CY=1060,TR=290;            // table
const SEATS=[270,150,30];               // chairs 1 (top), 2 (lower left), 3 (lower right)
const rad=a=>a*Math.PI/180;
const pol=(r,a)=>[CX+r*Math.cos(rad(a)),CY+r*Math.sin(rad(a))];
const PW=260,PH=500,PX=CX-PW/2,PY=CY-PH/2;   // phone lying on the table
const REACH=[[300,262],[300,150],[300,150]];  // arm: from chair radius -> hand radius (fully in)
const DR=['היי! נעים מאוד.','מתי נוח לבוא?','מביאים אורחים?'];
const DPOS=[{right:60,top:668},{left:60,top:1326},{right:60,top:1326}];  // drafts next to their chairs

/* ---------- table, chairs (static svg) ---------- */
const chair=(a)=>{const [x,y]=pol(350,a);
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a-90})">
    <rect x="-52" y="34" width="104" height="24" rx="10" fill="${INK}"/>
    <rect x="-46" y="-40" width="92" height="80" rx="18" fill="#fff" stroke="${INK}" stroke-width="6"/></g>`};
const tableSVG=`<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0;overflow:visible">
  ${SEATS.map(chair).join('')}
  <circle cx="${CX}" cy="${CY}" r="${TR}" fill="#F4F4F4" stroke="${INK}" stroke-width="8"/>
  <circle cx="${CX}" cy="${CY}" r="${TR-34}" fill="none" stroke="#E4E4E4" stroke-width="3"/></svg>`;

/* ---------- arms (svg, posed per frame) ---------- */
const armsSVG=`<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0;overflow:visible">
  ${[0,1,2].map(i=>`<g class="arm${i}"><line class="ln" stroke="${INK}" stroke-width="30" stroke-linecap="round"/>
    <circle class="hd" r="26" fill="#fff" stroke="${INK}" stroke-width="7"/><circle class="fg" r="9" fill="${i==1?BLUE:INK}"/></g>`).join('')}</svg>`;
const poseArms=(el,k,wig)=>[0,1,2].forEach(i=>{const a=SEATS[i],[r0,r1]=REACH[i];
  const r=r0-(r0-r1)*k[i]-(wig?wig[i]:0);
  const [x0,y0]=pol(r0+30,a),[x1,y1]=pol(r,a),[xf,yf]=pol(r-20,a);
  const g=el.querySelector('.arm'+i),ln=g.querySelector('.ln');
  ln.setAttribute('x1',x0.toFixed(1));ln.setAttribute('y1',y0.toFixed(1));ln.setAttribute('x2',x1.toFixed(1));ln.setAttribute('y2',y1.toFixed(1));
  g.querySelector('.hd').setAttribute('cx',x1.toFixed(1));g.querySelector('.hd').setAttribute('cy',y1.toFixed(1));
  g.querySelector('.fg').setAttribute('cx',xf.toFixed(1));g.querySelector('.fg').setAttribute('cy',yf.toFixed(1));
  g.setAttribute('opacity',k[i]>0.02?1:0)});

/* ---------- phone (chat screen, demo) ---------- */
const heartSVG=(c,s)=>`<svg width="${s}" height="${s}" viewBox="-2 -6 48 52" style="display:block"><path d="M0 12 C0 -4 22 -4 22 10 C22 -4 44 -4 44 12 C44 28 22 38 22 42 C22 38 0 28 0 12Z" fill="${c}"/></svg>`;
const tick2=`<svg width="30" height="18" viewBox="0 0 30 18" style="display:block"><path d="M2 10 L7 15 L16 4 M12 13 L14 15 L26 3" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const dots=(c)=>`<div style="display:flex;gap:7px;direction:ltr">${[0,1,2].map(j=>`<div class="dt" style="width:11px;height:11px;border-radius:6px;background:${c}"></div>`).join('')}</div>`;
const chatHTML=(st)=>`
  <div style="position:absolute;left:0;top:0;width:${PW-20}px;height:118px;background:#fff;border-bottom:3px solid ${SOFT}"></div>
  <div style="position:absolute;right:16px;top:26px;width:50px;height:50px;border-radius:25px;background:${SOFT}"></div>
  <div class="w" style="position:absolute;right:76px;top:30px;font:600 25px/1 F;color:${INK};white-space:nowrap">הצ׳אט פתוח</div>
  <div class="hh" style="position:absolute;right:76px;top:66px;height:32px;padding:0 12px;border-radius:16px;background:${SOFT};display:flex;align-items:center;gap:6px;transform-origin:100% 50%">
    <div class="w" style="font:700 18px/1 R;color:${BL2};white-space:nowrap">לייק הדדי</div>${heartSVG(BLUE,18)}${heartSVG(BLUE,18)}</div>
  ${st.sent?'':`<div class="w" style="position:absolute;left:0;top:210px;width:${PW-20}px;text-align:center;font:500 20px/1.3 R;color:${GREY}">עדיין אין הודעות</div>`}
  ${st.sent?`<div class="sb" style="position:absolute;left:14px;top:150px;max-width:200px;padding:12px 14px;border-radius:20px 20px 20px 6px;background:${BLUE};box-sizing:border-box;transform-origin:0 100%">
     <div class="w" style="font:700 22px/1.15 R;color:#fff;white-space:nowrap;direction:rtl">${DR[1]}</div><div style="margin-top:6px">${tick2}</div></div>`:''}
  ${st.typing?`<div style="position:absolute;right:14px;top:246px;width:80px;height:44px;border-radius:20px 20px 6px 20px;background:#EDEDED;display:flex;align-items:center;justify-content:center">${dots(GREY)}</div>`:''}
  ${st.reply?`<div class="rb" style="position:absolute;right:14px;top:246px;padding:12px 16px;border-radius:20px 20px 6px 20px;background:#EDEDED;transform-origin:100% 100%">
     <div class="w" style="font:700 22px/1.15 R;color:${INK};white-space:nowrap;direction:rtl">מחר בערב?</div></div>`:''}
  <div style="position:absolute;left:12px;top:${PH-20-70}px;width:${PW-44}px;height:46px;border-radius:23px;border:3px solid ${SOFT};box-sizing:border-box"></div>`;
const phoneHTML=(st)=>`<div style="position:absolute;left:0;top:0;width:${PW}px;height:${PH}px;border-radius:44px;background:${INK};box-shadow:0 22px 44px rgba(17,17,17,.18)">
  <div class="scr" style="position:absolute;left:10px;top:10px;width:${PW-20}px;height:${PH-20}px;border-radius:36px;background:#fff;overflow:hidden">${chatHTML(st)}</div></div>`;

/* ---------- drafts (numbered, next to each chair) ---------- */
const posCSS=p=>Object.entries(p).map(([k,v])=>`${k}:${v}px`).join(';');
const draftHTML=(i,txt,typing)=>`<div class="dr" style="position:absolute;${posCSS(DPOS[i])};height:84px;padding:0 24px 0 16px;border-radius:42px;background:#fff;border:4px solid ${INK};box-sizing:border-box;display:flex;align-items:center;gap:14px;direction:rtl;white-space:nowrap">
   <div style="flex:none;width:54px;height:54px;border-radius:27px;background:${i==1?BLUE:INK};color:#fff;font:700 34px/54px R;text-align:center">${i+1}</div>
   ${typing?dots(INK):`<div class="w" style="font:700 40px/1 R;color:${INK}">${txt}</div>`}</div>`;

/* ---------- COVER (black, white panel): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(380,'הצ׳אט נפתח.','#fff',112)}${hl(502,'מה כותבים?',BLUE,112)}
  <div style="position:absolute;left:30px;top:640px;width:1020px;height:810px;border-radius:44px;background:#fff"></div>
  ${tableSVG}<div class="ar" style="position:absolute;left:0;top:0;width:1080px;height:1920px">${armsSVG}</div>
  <div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px">${phoneHTML({})}</div>
  ${[0,1,2].map(i=>draftHTML(i,DR[i],false)).join('')}
  <div class="w" style="position:absolute;left:0;top:1650px;width:1080px;text-align:center;font:500 34px/1.2 R;color:#A8A8A8">הדגמה. הנתונים והדמויות לדוגמה.</div>`);
poseArms(cov.querySelector('.ar'),[1,1,1]);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'הצ׳אט נפתח. מה כותבים?'};

bg('#fff',0,DUR);

/* ---------- live scene ---------- */
const tbl=$(`left:0;top:0;width:1080px;height:1920px;z-index:3`,tableSVG);
at(tbl,COVER_END,E0,{anim:'none',fo:.2});
const phone=$(`left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;z-index:4`,phoneHTML({}));
at(phone,COVER_END,E0,{anim:'none',fo:.2});
const scr=phone.querySelector('.scr');
const arms=$(`left:0;top:0;width:1080px;height:1920px;z-index:5;pointer-events:none`,armsSVG);
at(arms,COVER_END,E0,{anim:'none',fo:.2});

const HEARTS=0.55;                       // the two hearts on the phone bump (the like just came back)
const REACH_T=[0.6,0.8,1.0];             // hands reach in
const TYPE=[2.55,3.15,3.75],TXT=[3.0,3.6,4.2];   // drafts: typing dots, then the words
const ERASE=[6.0,null,6.75],ED=.55;      // drafts 1 and 3 backspace away
const LIFT=7.55,LAND=8.25;               // draft 2 flies into the chat
const BACK=[8.0,8.7,8.2];                // hands pull back
const TYPING=9.9,REPLY=10.7;             // the other side types, a reply lands
const drafts=[0,1,2].map(i=>{const el=$(`left:0;top:0;width:1080px;height:1920px;z-index:8;pointer-events:none`,draftHTML(i,'',true));
  at(el,TYPE[i],i==1?LIFT:ERASE[i]+ED,{anim:'none',fo:0});return el});
const flyer=$(`left:0;top:0;width:1080px;height:1920px;z-index:9;pointer-events:none`,draftHTML(1,DR[1],false));
at(flyer,LIFT,LAND+.02,{anim:'none',fo:0});

ev(HEARTS,'ding',1.0);ev(HEARTS+.05,'pop',.6);
REACH_T.forEach(t=>ev(t,'swish',.7));
TYPE.forEach(t=>ev(t,'msg',.7));TXT.forEach(t=>ev(t,'pop',.6));
[ERASE[0],ERASE[2]].forEach(t=>{ev(t,'swish',.6);ev(t+ED-.05,'pin',.6)});
ev(LIFT,'whoosh',.8);ev(LAND,'pop2',.9);ev(LAND+.1,'ding',.8);
ev(TYPING,'msg',.6);ev(REPLY,'pop',.8);

/* ---------- captions (top) + the prompt ---------- */
caption(392,['לייק הדדי.','ועכשיו?'],COVER_END,P0,{say:'לייק הדדי.',fs:112,cols:[INK,BLUE],fo:.12,sfx:'pop'});
const promptHTML=`<div style="position:absolute;left:60px;top:0;width:960px;height:236px;border-radius:62px;background:${SOFT};border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:26px;direction:rtl">
  <div style="flex:none;width:84px;height:84px;border-radius:42px;background:${BLUE};display:flex;align-items:center;justify-content:center">
    <svg width="48" height="48" viewBox="0 0 48 48"><path d="M8 10 H40 Q44 10 44 14 V30 Q44 34 40 34 H22 L12 42 V34 H8 Q4 34 4 30 V14 Q4 10 8 10Z" fill="#fff"/></svg></div>
  <div class="w" style="font:600 90px/1.02 F;color:${INK};text-align:center;white-space:nowrap">מה כותבים<br><span style="color:${BLUE}">ראשון? מספר.</span></div></div>`;
at($(`left:0;top:392px;width:1080px;height:236px;z-index:9`,promptHTML),P0,B3,{say:'מה כותבים ראשון?',dy:30,s0:.85,fo:.15,sfx:'pop2'});
window.PROMPT={t:2.4,text:'מה כותבים ראשון? מספר.'};
caption(392,['שתיים נמחקות.','אחת נשלחת.'],B3,B4,{say:'שתיים נמחקות, אחת נשלחת',fs:112,cols:[INK,BLUE],fo:.12,sfx:'whoosh2'});
caption(392,['בהומי, צ׳אט נפתח','רק בלייק הדדי.'],B4,E0,{say:'בהומי, רק בלייק הדדי.',fs:100,cols:[INK,BLUE],fo:.12,sfx:'pop'});

/* ---------- brand ending (feature / promo: endCard, at most 1.5 s) ---------- */
endCard(E0,DUR,'לייק הדדי פותח צ׳אט.');

/* ---------- footnote ---------- */
at($(`left:0;top:1650px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדגמה. הנתונים והדמויות לדוגמה.</div>`),COVER_END,E0,{anim:'none',fo:0});

/* ---------- per-frame state ---------- */
let lastKey='';const lastD=['','',''];
function update(t){
  // hands: reach in, hover and jostle over the phone, pull back after the send
  const k=[0,1,2].map(i=>{const inn=outBack(seg(t,REACH_T[i],.45)),out=inOut(seg(t,BACK[i],.5));
    const tap=i==1?Math.sin(seg(t,LAND-.1,.3)*Math.PI)*.18:0;return Math.max(0,inn*(1-out)+tap)});
  const wig=[0,1,2].map(i=>(t<BACK[i]?Math.sin(t*6.2+i*2.1)*12:0));
  poseArms(arms,k,wig);
  phone.style.transform=`rotate(${Math.sin(t*2.3)*2.2}deg) translateY(${Math.sin(t*1.9+1)*4}px)`;
  // drafts: typing dots -> words -> backspace (1 and 3) / lift and fly (2)
  drafts.forEach((d,i)=>{let txt=DR[i],typing=t<TXT[i];
    if(ERASE[i]!=null&&t>=ERASE[i]){const q=seg(t,ERASE[i],ED*.8);txt=DR[i].slice(0,Math.round(DR[i].length*(1-q)))}
    const key=(typing?'T':'')+txt;
    if(key!==lastD[i]){d.innerHTML=draftHTML(i,txt||'\u00a0',typing);lastD[i]=key}
    const dr=d.querySelector('.dr');const pop=outBack(seg(t,TYPE[i],.3)),bump=Math.sin(seg(t,TXT[i],.3)*Math.PI)*.1;
    const gone=ERASE[i]!=null?seg(t,ERASE[i]+ED*.8,ED*.2):0;
    dr.style.transformOrigin='50% 50%';
    dr.style.transform=`translateY(${Math.sin(t*2.6+i*1.9)*5}px) scale(${(.4+.6*pop+bump)*(1-gone)})`;
    if(typing)dr.querySelectorAll('.dt').forEach((x,j)=>x.style.transform=`translateY(${-Math.max(0,Math.sin(t*9-j*1.2))*8}px)`)});
  // the flying draft
  if(t>=LIFT&&t<LAND+.02){const q=inOut(seg(t,LIFT,LAND-LIFT));const dr=flyer.querySelector('.dr');
    const x=(PX+30-60)*q,y=(PY+150-1326)*q-Math.sin(q*Math.PI)*160;
    dr.style.transformOrigin='0 0';dr.style.transform=`translate(${x}px,${y}px) scale(${1-.45*q})`;dr.style.opacity=1-seg(q,.85,.15)}
  // phone screen
  const st={sent:t>=LAND,typing:t>=TYPING&&t<REPLY,reply:t>=REPLY};
  const key=JSON.stringify(st);if(key!==lastKey){scr.innerHTML=chatHTML(st);lastKey=key}
  scr.querySelector('.hh').style.transform=`scale(${1+Math.sin(seg(t,HEARTS,.4)*Math.PI)*.35+(t>B4&&t<E0?Math.sin(seg(t,B4+.2,.4)*Math.PI)*.25:0)})`;
  const sb=scr.querySelector('.sb');if(sb)sb.style.transform=`scale(${.6+.4*outBack(seg(t,LAND,.3))})`;
  const rb=scr.querySelector('.rb');if(rb)rb.style.transform=`scale(${.6+.4*outBack(seg(t,REPLY,.3))})`;
  if(st.typing)scr.querySelectorAll('.dt').forEach((x,j)=>x.style.transform=`translateY(${-Math.max(0,Math.sin(t*9-j*1.2))*6}px)`);
}

function render(t){runItems(t);update(t);turtle(null)}
window.BEATS={payoff:B3,outro:E0};
window.AUDIO={dur:DUR,seed:1111,sections:[[0,B3,'MIN',.22,0,1],[B3,E0,'FC',.24,1,0],[E0,DUR,'POP',.24,1,1]],ticks:[0.4,2.4]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
