// Reel H93 (1093) — Experiment (b) · style A (illustrated) · VOICED. Idea X11: a voice test on a Roommate moment.
// Remake of H54 "הארגז שלא נפתח" (IG 0.82x typical, 2.9 s watch, 90% skip, 10.4 s, unvoiced). What is tested:
// does a conversational voice lower the skip rate of a Roommate moment? Same cover headline and key visual
// (the taped "כבלים" box as a side table at month 9), the same scene and loop. Changed: the voice (hook, prompt,
// punch and payoff spoken), a new hook "תשעה חודשים. / ארגז אחד." (answers the cover's question), the caption
// beats "הטלפון: 1%." / "צריך כבל." / "מה יש בו בכלל?" / "ונסגר. עד הכבל הבא." cut (the 1% bubble, the phone
// going to your hand and the re-closing box stay as pictures), the prompt at 3.0 s so the hook can be said,
// and a black frame with a white panel (H92's cover was white).
const DUR=10.0;
const COVER_END=0.4,P0=3.0,P1=6.0;
const T_PHONE=3.2,T_NEED=4.2,T_OPEN=4.7,T_WHAT=5.0,T_CABLES=6.0,T_PLUG=7.0,T_CLOSE=8.45,E0=9.3;
const SCENES=[['a',0,T_OPEN],['b',T_OPEN,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C';
const SX=60,SY=700;
const ZOOM='transform:scale(1.15);transform-origin:510px 1100px';
const WALL='left:60px;top:740px;width:960px;height:700px;background:#fff;border-radius:44px;overflow:hidden';
const wall=$(`${WALL};z-index:5`);
const grp=$(`left:-60px;top:-740px;width:1080px;height:1920px;${ZOOM}`,'',wall);                               // scene svg origin on the page (900 x 700)

/* ---------- small static wordmark, frame 0 until the brand ending ---------- */
const smallWM=$(`left:0;top:290px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
smallWM.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(smallWM,0,E0,{anim:'none',fo:0});

/* ---------- what lands on the box, and when (month chip follows) ---------- */
const LAND={keys:0.6,mug:1.05,plant:1.5,lamp:1.95,phone:2.4};
const MONTHS=[[0,1],[0.6,2],[1.05,4],[1.5,6],[1.95,8],[2.4,9],[T_CLOSE+.7,10]];
const monthAt=(t,cv)=>{if(cv)return 9;let m=1;MONTHS.forEach(([a,v])=>{if(t>=a)m=v});return m};
// open amount (0 closed, 1 open) and how far the things on top are lifted
const openK=(t)=>clamp(Math.min(seg(t,T_OPEN,.28),1-seg(t,T_CLOSE+.25,.2)));
const liftK=(t)=>clamp(Math.min(outCubic(seg(t,T_OPEN-.15,.3)),1-outBack(seg(t,T_CLOSE+.45,.3))));
const cableK=(t)=>clamp(Math.min(outCubic(seg(t,T_WHAT+.05,.75)),1-seg(t,T_CLOSE,.3)));

function itemY(name,t,cv){if(cv)return 0;const a=LAND[name];if(t<a-.3)return null;
  const drop=t<a?-260*(1-inOut(seg(t,a-.3,.3))):0;const bounce=t>=a&&t<a+.2?-14*Math.sin(seg(t,a,.2)*Math.PI):0;
  return drop+bounce-95*liftK(t)}
function boxSquash(t,cv){if(cv)return 1;let s=1;Object.values(LAND).forEach(a=>{const l=t-a;if(l>=0&&l<.22)s-=.05*Math.sin(l/.22*Math.PI)});
  const c=t-(T_CLOSE+.45);if(c>=0&&c<.3)s-=.06*Math.sin(c/.3*Math.PI);return s}

function sceneSVG(t,cv){
  let s=`<svg viewBox="0 0 900 700" width="900" height="700" style="overflow:visible;display:block">`;
  // the room: floor, skirting, a wall socket
  s+=`<path d="M0 640 H900" stroke="${INK}" stroke-width="8"/><path d="M0 612 H900" stroke="${PALE}" stroke-width="6"/>
`;
  const sq=boxSquash(t,cv),ok=cv?0:openK(t);
  s+=`<g transform="translate(450 640) scale(${(2-sq).toFixed(3)} ${sq.toFixed(3)}) translate(-450 -640)">`;
  // the box: front face, label, tape
  s+=`<rect x="270" y="400" width="360" height="240" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
      <path d="M270 400 H630" stroke="${INK}" stroke-width="8"/>
      <rect x="378" y="500" width="144" height="74" rx="8" fill="#fff" stroke="${INK}" stroke-width="5"/>
      <text x="450" y="551" text-anchor="middle" font-family="F" font-weight="600" font-size="44" fill="${INK}" direction="rtl">כבלים</text>
      <path d="M292 620 L320 620 M580 620 L608 620" stroke="${PALE}" stroke-width="6" stroke-linecap="round"/>`;
  // closed lid with the blue tape (fades out as the flaps open)
  if(ok<1){const tp=1-ok;
    s+=`<g opacity="${tp.toFixed(2)}"><path d="M270 400 L302 356 H598 L630 400Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M436 400 L440 356 H460 L464 400Z" fill="${BLUE}"/><rect x="436" y="400" width="28" height="64" fill="${BLUE}"/></g>`}
  if(ok>0){const k=outBack(ok);
    s+=`<path d="M270 400 L302 356 H598 L630 400Z" fill="${INK}" opacity="${ok.toFixed(2)}"/>`;
    // the two flaps, swinging out
    const lx=270-70*k,ly=400-90*k,rx=630+70*k;
    s+=`<g opacity="${ok.toFixed(2)}"><path d="M270 400 L302 356 L${(302-70*k).toFixed(1)} ${(356-90*k).toFixed(1)} L${lx.toFixed(1)} ${ly.toFixed(1)}Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M630 400 L598 356 L${(598+70*k).toFixed(1)} ${(356-90*k).toFixed(1)} L${rx.toFixed(1)} ${ly.toFixed(1)}Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
        <rect x="${(250-70*k).toFixed(1)}" y="${(344-90*k).toFixed(1)}" width="20" height="40" fill="${BLUE}" transform="rotate(-38 ${(260-70*k).toFixed(1)} ${(364-90*k).toFixed(1)})"/>
        <rect x="${(630+70*k).toFixed(1)}" y="${(344-90*k).toFixed(1)}" width="20" height="40" fill="${BLUE}" transform="rotate(38 ${(640+70*k).toFixed(1)} ${(364-90*k).toFixed(1)})"/></g>`}
  // the cables spilling out
  const ck=cv?0:cableK(t);
  if(ck>0){const C=[['M330 392 C300 300 360 250 330 200 C305 160 350 130 380 150',3.1],['M380 392 C390 290 330 270 360 220 C390 170 440 210 420 250',2.6],
      ['M440 392 C450 300 500 250 470 190 C450 150 500 120 520 150',1.9],['M500 392 C470 320 540 280 560 230 C575 190 540 160 520 180',2.3],
      ['M560 392 C600 320 620 260 590 220 C560 180 610 150 640 180',2.8],['M410 392 C380 330 450 300 430 260',1.5],['M520 392 C540 340 490 320 500 280',1.7]];
    C.forEach(([d,w],i)=>{const k=clamp(ck*1.25-i*.04);const L=520;
      s+=`<path d="${d}" fill="none" stroke="${i%3===1?INK:BLUE}" stroke-width="${(w*4).toFixed(1)}" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${(L*(1-k)).toFixed(1)}"/>`});
    // a plug end on two of them
    if(ck>.8){const o=clamp((ck-.8)*5);s+=`<g opacity="${o.toFixed(2)}"><rect x="368" y="136" width="26" height="30" rx="5" fill="${INK}"/><path d="M374 136 V124 M388 136 V124" stroke="${INK}" stroke-width="5"/>
        <rect x="508" y="134" width="26" height="30" rx="5" fill="${INK}"/><path d="M514 134 V122 M528 134 V122" stroke="${INK}" stroke-width="5"/></g>`}}
  s+=`</g>`;
  // the things on top of the box
  const Y=(n)=>itemY(n,t,cv),fade=cv?1:1-liftK(t);
  const g=(n,inner)=>{const y=Y(n);if(y===null)return '';return `<g transform="translate(0 ${(y+(1-sq)*240).toFixed(1)})" opacity="${n==='lamp'||n==='plant'||n==='mug'||n==='keys'?fade.toFixed(2):1}">${inner}</g>`};
  // doily + mug with steam
  const st=cv?0:t*3;
  s+=g('mug',`<path d="M282 384 q12 -8 24 0 q12 -8 24 0 q12 -8 24 0 q12 -8 24 0 L366 392 H286Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <rect x="298" y="318" width="50" height="66" rx="9" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M348 334 q22 0 22 18 q0 18 -22 18" fill="none" stroke="${INK}" stroke-width="6"/>
      <rect x="298" y="332" width="50" height="12" fill="${BLUE}"/>
      <path d="M312 ${(300-6*Math.sin(st)).toFixed(1)} q-8 -14 0 -28 q8 -14 0 -28 M332 ${(296-6*Math.sin(st+1.5)).toFixed(1)} q-8 -14 0 -28" fill="none" stroke="${PALE}" stroke-width="6" stroke-linecap="round"/>`);
  // keys
  s+=g('keys',`<circle cx="392" cy="382" r="13" fill="none" stroke="${INK}" stroke-width="5"/><path d="M402 386 L430 392 M424 390 V398 M380 390 L366 398 M370 396 L372 404" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
      <rect x="396" y="370" width="20" height="12" rx="4" fill="${BLUE}"/>`);
  // plant
  const sw=cv?0:Math.sin(t*2.6)*3;
  s+=g('plant',`<g transform="rotate(${sw.toFixed(1)} 506 330)"><path d="M506 330 C496 290 470 278 458 262 M506 330 C510 286 530 270 548 252 M506 330 C506 296 504 274 506 248" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="460" cy="262" rx="20" ry="11" fill="${BLUE}"/><ellipse cx="546" cy="252" rx="19" ry="11" fill="${BLUE}"/><ellipse cx="506" cy="246" rx="11" ry="19" fill="${BLUE}"/></g>
      <path d="M484 326 H528 L522 386 H490Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`);
  // lamp
  s+=g('lamp',`<ellipse cx="588" cy="386" rx="34" ry="8" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M588 384 V200" stroke="${INK}" stroke-width="7"/>
      <path d="M538 206 H638 L614 132 H562Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M548 190 H628" stroke="${PALE}" stroke-width="6"/>`);
  return s+`</svg>`}

/* ---------- the phone (own layer, so it can go to your hand) ---------- */
function phoneHTML(bat,charging,dim){
  const fillW=Math.max(3,Math.round(34*bat));
  return `<svg viewBox="0 0 46 92" width="46" height="92" style="overflow:visible;display:block"><rect x="2" y="2" width="42" height="88" rx="9" fill="${INK}"/>
    <rect x="7" y="10" width="32" height="70" rx="4" fill="${dim?'#3A3A3A':'#fff'}"/>
    ${dim?'':`<rect x="11" y="38" width="22" height="13" rx="3" fill="none" stroke="${INK}" stroke-width="2.5"/><rect x="33" y="42" width="3" height="5" fill="${INK}"/>
    <rect x="13" y="40" width="${Math.max(1,Math.round(18*bat))}" height="9" fill="${bat<.1?INK:BLUE}"/>`}
    ${charging?`<path d="M25 18 L17 32 H24 L20 44" fill="none" stroke="${BLUE}" stroke-width="3" stroke-linejoin="round" transform="translate(0 32)"/>`:''}</svg>`}
const PH_BOX=[SX+426,SY+296];                     // phone standing on the box
const PH_HAND=[SX+640,SY+520];                    // phone in your hand
function phonePos(t){
  if(t<LAND.phone-.3)return null;
  let [x,y]=PH_BOX;if(t<LAND.phone)y-=260*(1-inOut(seg(t,LAND.phone-.3,.3)));
  const toHand=inOut(seg(t,T_NEED,.35)),back=inOut(seg(t,T_CLOSE,.35)),k=toHand*(1-back);
  x+= (PH_HAND[0]-PH_BOX[0])*k;y+=(PH_HAND[1]-PH_BOX[1])*k-Math.sin(k*Math.PI)*80;
  return [x,y]}
const ph=$(`left:0;top:0;width:46px;height:92px;z-index:12;transform-origin:23px 46px`,'',grp);let lastP='';
at(ph,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const p=phonePos(t);if(!p){ph.style.opacity=0;return}ph.style.opacity=1;
  const buzz=t>=T_PHONE&&t<T_NEED?Math.sin(t*70)*5:0;ph.style.transform=`translate(${(p[0]+buzz).toFixed(1)}px,${p[1].toFixed(1)}px) scale(1.5)`;
  const charging=t>=T_PLUG+.25&&t<T_CLOSE;const bat=charging?clamp(.01+seg(t,T_PLUG+.25,1.1)*.6):(t>=T_PHONE?.01:.55);
  const s=phoneHTML(bat,charging,false);if(s!==lastP){ph.innerHTML=s;lastP=s}}});
// the cable from the box to the phone in your hand
const cab=$(`left:${SX}px;top:${SY}px;width:900px;height:700px;z-index:11`,'',grp);let lastC='';
at(cab,T_PLUG,T_CLOSE+.15,{anim:'none',fo:.15,up:(l,t)=>{const k=outCubic(seg(t,T_PLUG,.4));const L=700;
  const s=`<svg viewBox="0 0 900 700" width="900" height="700" style="overflow:visible"><path d="M470 360 C480 250 560 200 640 260 C690 300 640 460 665 560" fill="none" stroke="${BLUE}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${L}" stroke-dashoffset="${(L*(1-k)).toFixed(0)}"/></svg>`;
  if(s!==lastC){cab.innerHTML=s;lastC=s}}});

/* ---------- the battery bubble (1%) ---------- */
const batB=$(`left:${SX+330}px;top:${SY+120}px;width:260px;height:120px;z-index:13`,`<div style="position:relative;width:260px;height:110px;border-radius:30px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:18px;direction:ltr">
  <svg width="96" height="50" viewBox="0 0 96 50"><rect x="3" y="3" width="80" height="44" rx="9" fill="none" stroke="${INK}" stroke-width="6"/><rect x="85" y="16" width="9" height="18" rx="3" fill="${INK}"/><rect x="11" y="11" width="7" height="28" rx="2" fill="${INK}"/></svg>
  <div class="w" style="font:700 56px/1 R;color:${INK}">1%</div>
  <div style="position:absolute;left:112px;bottom:-22px;width:34px;height:34px;background:#fff;border-right:5px solid ${INK};border-bottom:5px solid ${INK};transform:rotate(45deg)"></div></div>`,grp);
at(batB,T_PHONE,T_NEED,{dy:30,s0:.6,fo:.1,sfx:'pop2'});

/* ---------- you (the owner of the box), beside it ---------- */
function you(t,cv){
  if(cv)return {eyes:'narrow',brow:'sus',mouth:'flat',look:-1,lookY:0};
  if(t<T_PHONE)return {eyes:((t*1000|0)%2200<110)?'shut':'open',brow:'flat',mouth:'smile',look:-1,lookY:1};
  if(t<T_NEED)return {eyes:'wide',brow:'sad',mouth:'o',look:-1,lookY:-1,sweat:true};
  if(t<T_WHAT)return {eyes:'open',brow:'up',mouth:'flat',look:-1,lookY:1};
  if(t<T_CABLES)return {eyes:'wide',brow:'up',mouth:'o',look:-1,lookY:0};
  if(t<T_PLUG)return {eyes:'narrow',brow:'flat',mouth:'wavy',look:-1,lookY:0};
  if(t<T_CLOSE)return {eyes:'closed',brow:'up',mouth:'grin',look:0,lookY:0};
  return {eyes:'open',brow:'flat',mouth:'smirk',look:-1,lookY:1};
}
const YOU=(o)=>charSVG(Object.assign({w:200,hair:'curly',shirt:BLUE},o));

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const chipHTML=(m)=>`<div class="w" style="height:76px;padding:0 30px;border-radius:38px;background:${INK};color:#fff;font:700 46px/76px R;white-space:nowrap">חודש ${m}</div>`;
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(400,'הארגז הזה','#fff',118)}${hl(530,'עוד סגור?',NAMEC,118)}
  <div style="position:absolute;${WALL}"><div style="position:absolute;left:-60px;top:-740px;width:1080px;height:1920px;${ZOOM}"><div style="position:absolute;left:${SX}px;top:${SY}px">${sceneSVG(0,1)}</div>
  <div style="position:absolute;left:${PH_BOX[0]}px;top:${PH_BOX[1]}px;transform:scale(1.5);transform-origin:23px 46px">${phoneHTML(.55,false,false)}</div>
  <div style="position:absolute;left:710px;top:1063px">${YOU(you(0,1))}</div></div>
  <div style="position:absolute;left:20px;top:250px">${chipHTML(9)}</div></div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'הארגז הזה עוד סגור?'};

bg(INK,0,E0);bg('#fff',E0,DUR);

/* ---------- the live scene ---------- */
const sc=$(`left:${SX}px;top:${SY}px;width:900px;height:700px`,'',grp);let lastS='';
at(sc,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const tt=Math.round(t*30)/30;const s=sceneSVG(tt,0);if(s!==lastS){sc.innerHTML=s;lastS=s}}});
const chip=$(`left:20px;top:250px;z-index:8`,'',wall);let lastCh='';
at(chip,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const m=monthAt(t,0);const s=chipHTML(m);if(s!==lastCh){chip.innerHTML=s;lastCh=s}
  const p=MONTHS.reduce((a,[x])=>t>=x?x:a,0);const k=seg(t,p,.18);chip.style.transform=`scale(${1+.18*Math.sin(k*Math.PI)})`}});
const me=$(`left:710px;top:1063px;width:200px;height:254px;z-index:10`,'',grp);let lastM='';
at(me,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const tt=Math.round(t*30)/30;const s=YOU(you(tt,0));if(s!==lastM){me.innerHTML=s;lastM=s}}});

/* ---------- hook + beats (narration-first; the voice reads the hook, the prompt, the punch and the payoff) ---------- */
caption(400,['תשעה חודשים.'],COVER_END+.02,P0,{say:'תשעה חודשים.',fs:118,c:'#fff',fo:.06,sfx:'thud'});
caption(525,['ארגז אחד.'],COVER_END+.15,P0,{say:false,fs:118,c:NAMEC,fo:.06});
caption(400,[`תשעה חודשים. <span style="color:${NAMEC}">ארגז אחד.</span>`],P0,T_CABLES,{say:false,fs:74,c:'#fff',fo:.06});
caption(525,['…כבלים.'],T_CABLES,T_PLUG,{say:'כְּבָלִים.',fs:124,c:NAMEC,fo:.06,sfx:'pop2',anim:'stamp'});
caption(400,['תשעה חודשים.'],T_PLUG,E0,{say:false,fs:108,c:'#fff',fo:.06,sfx:'swish'});
caption(525,['בשביל כבל אחד.'],T_PLUG+.05,E0,{say:'בשביל כֶּבֶל אחד.',fs:110,c:NAMEC,fo:.06,sfx:'pop2',anim:'stamp'});

/* ---------- sounds ---------- */
ev(0.42,'whoosh2',.3);
Object.values(LAND).forEach(a=>ev(a,'thud',.55));
MONTHS.slice(1).forEach(([a])=>ev(a,'pin',.9));
for(let i=0;i<6;i++)ev(T_PHONE+.1+i*.2,'dun',.25);
ev(T_NEED,'whoosh',.4);ev(T_OPEN-.1,'swish',.8);ev(T_OPEN+.1,'boing',.6);
ev(T_WHAT+.1,'whoosh2',.5);ev(T_PLUG+.3,'ding',1.2);ev(T_PLUG+1.2,'ding',1.4);
ev(T_CLOSE+.3,'thud',.7);ev(T_CLOSE+.5,'swish',.5);ev(E0,'whoosh2',.3);

/* ---------- the prompt (on screen at 3.0 s, read by the voice) ---------- */
const pill=(fill,fg,ac)=>`<div style="position:absolute;left:150px;top:0;width:780px;height:220px;border-radius:56px;background:${fill};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="font:600 90px/1.05 F;color:${fg};white-space:nowrap">שלחו למי שעוד</div><div class="w" style="font:600 90px/1.05 F;color:${ac};white-space:nowrap">לא פרקו ארגז.</div></div>`;
const pr=$(`left:0;top:520px;width:1080px;height:220px;z-index:9`,pill('#fff',INK,BLUE));
at(pr,P0,P1,{say:'תִּשְׁלְחוּ למי שלא פרקו.',dy:40,s0:.85,fo:.15,sfx:'pop2'});
const pr2=$(`left:0;top:820px;width:1080px;height:220px;z-index:9`,pill(INK,'#fff',NAMEC));
at(pr2,E0+.1,DUR,{dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:3.0,text:'שלחו למי שעוד לא פרקו ארגז.'};

at($(`left:0;top:1800px;width:1080px;text-align:center;font:500 38px/1.2 R;color:#9A9A9A;white-space:nowrap`,'<span class="w">הדמויות והמצבים בדיוניים</span>'),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:T_CABLES,outro:E0};
window.AUDIO={dur:DUR,seed:1093,sections:[[0,T_OPEN,'FC',.09,1,0],[T_OPEN,DUR,'DET',.09,1,1]],ticks:[0.4,3.0]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
