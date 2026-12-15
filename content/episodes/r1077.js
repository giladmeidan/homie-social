// Reel H77 (1077) — Roommate moment · style A (illustrated) · unvoiced. Idea L17 cut to one moment, a whodunnit:
// the flat's one charger leaves the living-room outlet (a blue sleeve pulls it out: the clue). 22:00, three roommates on
// the sofa, every phone at 1%. You question everyone. Then, in your own room: the charger, on your headphones, 100%.
// You bring it back: "״מצאתי! / מאחורי הספה.״", with the headphones around your neck and two roommates looking at you.
// Cover (black): "מי לקח / את המטען?" + the three of them on the sofa, phones at 1%, the empty outlet with a dashed ghost.
// Prompt pill "תייגו את מי / שלקחו את המטען." at 1.4 s, returns on the brand ending.
const DUR=10.4;
const COVER_END=0.4,P0=1.4,P1=4.5,B1=1.4,B2=2.6,B3=4.5,LIGHT=5.35,B4=6.0,B5=7.4,E0=9.4;
const SCENES=[['a',0,B3],['b',B3,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C',WALL='#F4F6FA',LINEC='#D6DEEA';

/* ---------- small static wordmark, frame 0 until the brand ending (white on black) ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
smallWM.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(smallWM,0,E0,{anim:'none',fo:0});

/* ---------- props ---------- */
const tx=(x,y,s,fs,fill,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="F" font-weight="600" font-size="${fs}" fill="${fill}">${s}</text>`;
function outletSVG(x,y){return `<g transform="translate(${x} ${y})"><rect x="-78" y="-78" width="156" height="156" rx="26" fill="#fff" stroke="${INK}" stroke-width="7"/>
  <circle r="52" fill="${LINEC}" stroke="${INK}" stroke-width="5"/><circle cx="-19" cy="-12" r="9" fill="${INK}"/><circle cx="19" cy="-12" r="9" fill="${INK}"/><circle cx="0" cy="21" r="9" fill="${INK}"/></g>`}
// the charger brick, centred on the outlet
const brick=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="-44" y="-56" width="88" height="112" rx="20" fill="${BLUE}" stroke="${INK}" stroke-width="7"/><path d="M6 -28 L-14 6 H2 L-6 30 L16 -6 H0Z" fill="#fff"/></g>`;
const cable=d=>`<path d="${d}" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${BLUE}" stroke-width="7" stroke-linecap="round"/>`;
function phone(x,y,pct,rot,bolt,buzz){const w=bolt?62:Math.max(6,pct*2.2);
  return `<g transform="translate(${(x+(buzz||0)).toFixed(1)} ${y}) rotate(${rot})"><rect x="-58" y="-84" width="116" height="168" rx="20" fill="#fff" stroke="${INK}" stroke-width="8"/>
   <rect x="-36" y="-54" width="68" height="34" rx="8" fill="none" stroke="${INK}" stroke-width="5"/><rect x="34" y="-45" width="7" height="16" rx="3" fill="${INK}"/><rect x="-31" y="-49" width="${(w*.93).toFixed(1)}" height="24" rx="4" fill="${BLUE}"/>
   ${tx(0,42,pct+'%',50,bolt?BLUE:INK)}</g>
   <circle cx="${x-58}" cy="${y+30}" r="20" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="${x+58}" cy="${y+30}" r="20" fill="#fff" stroke="${INK}" stroke-width="6"/>`}
// over-ear headphones: lying (big) or around the neck
const phonesBig=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-70 10 Q-74 -92 0 -92 Q74 -92 70 10" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>
  <rect x="-96" y="-18" width="48" height="84" rx="22" fill="${INK}"/><rect x="48" y="-18" width="48" height="84" rx="22" fill="${INK}"/><rect x="-60" y="-10" width="20" height="68" rx="10" fill="${PALE}" stroke="${INK}" stroke-width="5"/><rect x="40" y="-10" width="20" height="68" rx="10" fill="${PALE}" stroke="${INK}" stroke-width="5"/></g>`;
const neckPhones=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-74 -8 Q0 62 74 -8" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><rect x="-104" y="-44" width="46" height="78" rx="20" fill="${INK}"/><rect x="58" y="-44" width="46" height="78" rx="20" fill="${INK}"/><rect x="-68" y="-36" width="18" height="62" rx="9" fill="${PALE}" stroke="${INK}" stroke-width="5"/><rect x="50" y="-36" width="18" height="62" rx="9" fill="${PALE}" stroke="${INK}" stroke-width="5"/></g>`;
const sayB=(x,y,w,txt,k,tone)=>{const blue=tone==='blue';return k<=0?'':`<g transform="translate(${x} ${y}) scale(${k.toFixed(3)})"><path d="M-16 -14 L0 26 L22 -14Z" fill="${blue?BLUE:'#fff'}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="${-w/2}" y="-96" width="${w}" height="88" rx="34" fill="${blue?BLUE:'#fff'}" stroke="${INK}" stroke-width="6"/><rect x="-11" y="-20" width="27" height="14" fill="${blue?BLUE:'#fff'}"/>${tx(0,-36,txt,48,blue?'#fff':INK)}</g>`};
const pop=(t,a)=>t<a?0:outBack(clamp((t-a)/.28));
const blink=(t,o)=>(((t+o)*1000|0)%1900<110);

/* ---------- the living room ---------- */
const OX=130,OY=270;                       // the outlet
const PX=[345,575,805];                    // נ׳ · ד׳ · you
const GRAB=.72,GONE=1.15;
function livingSVG(t,cv){const end=!cv&&t>=B5,hook=!cv&&t<B1;
  let s=`<rect x="0" y="0" width="960" height="780" rx="40" fill="${WALL}"/>`;
  // window with a moon
  s+=`<g transform="translate(220 0)"><rect x="500" y="36" width="150" height="150" rx="14" fill="${INK}" stroke="${INK}" stroke-width="7"/><circle cx="592" cy="96" r="30" fill="#fff"/><circle cx="578" cy="88" r="26" fill="${INK}"/><path d="M575 36 V186 M500 111 H650" stroke="${WALL}" stroke-width="5"/></g>`;
  s+=`<line x1="20" y1="738" x2="940" y2="738" stroke="${INK}" stroke-width="6"/>`;
  // the interrogation light
  if(!cv&&t>=B2&&t<B3){const i=t<3.5?0:1,x=PX[i];s+=`<path d="M${x-26} 0 H${x+26} L${x+150} 738 H${x-150}Z" fill="${PALE}" opacity=".75"/><path d="M${x-44} 0 H${x+44} L${x+30} 30 H${x-30}Z" fill="${INK}"/>`}
  // sofa back
  s+=`<rect x="232" y="440" width="690" height="270" rx="56" fill="#fff" stroke="${INK}" stroke-width="7"/>`;
  // outlet, and what is in it
  s+=outletSVG(OX,OY);
  if(cv){s+=`<rect x="${OX-44}" y="${OY-56}" width="88" height="112" rx="20" fill="#fff" fill-opacity=".85" stroke="${BLUE}" stroke-width="7" stroke-dasharray="16 12"/>${tx(OX,OY+30,'?',84,BLUE)}
     <path d="M${OX} ${OY+60} Q${OX-6} 470 ${OX+40} 520 T${OX+10} 690" fill="none" stroke="${BLUE}" stroke-width="7" stroke-dasharray="16 14" stroke-linecap="round"/>`}
  else if(hook){const out=t<GRAB?0:inOut(clamp((t-GRAB)/(GONE-GRAB)));const bx=OX+out*1000,by=OY-Math.sin(out*Math.PI)*40;
    const w=Math.sin(t*18)*10*(out>0?1:.4);
    if(out<1){s+=cable(`M${bx} ${by+56} Q${bx-10-out*180} ${by+200} ${bx+40-out*260} ${by+250+w} T${bx+10-out*330} ${by+410-out*160}`)+brick(bx,by);
      const hin=inOut(clamp((t-COVER_END)/(GRAB-COVER_END-.04)));const hx=t<GRAB?1040+(bx+58-1040)*hin:bx+58;
      s+=`<g transform="translate(${hx.toFixed(1)} ${by.toFixed(1)})"><rect x="26" y="-34" width="1100" height="68" rx="30" fill="${BLUE}" stroke="${INK}" stroke-width="7"/><rect x="18" y="-38" width="34" height="76" rx="14" fill="#fff" stroke="${INK}" stroke-width="7"/><circle cx="0" cy="0" r="36" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M-30 -10 H-4 M-32 8 H-6" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>`}}
  else if(end){s+=cable(`M${OX} ${OY+56} Q${OX-30} 520 ${OX+70} 640 T${PX[0]-2} 716`)+brick(OX,OY)}
  else{const a=t-B1;if(a<.6){for(let i=0;i<3;i++){const r=96+i*18;s+=`<path d="M${OX+r} ${OY-20} l22 -8 M${OX+r} ${OY+20} l22 8" stroke="${LINEC}" stroke-width="6" stroke-linecap="round"/>`}}}
  // the time
  const clock=cv?'22:00':hook?'20:00':end?'22:15':t<B2?'22:00':'22:05';
  s+=`<rect x="34" y="34" width="192" height="78" rx="39" fill="${INK}"/>`+tx(130,91,clock,50,'#fff');
  // the three of you
  const asked=!cv&&t>=B2&&t<B3?(t<3.5?0:1):-1;
  const F=[{hair:'curly',shirt:'#fff'},{hair:'long',shirt:INK},{hair:'side',shirt:BLUE}];
  if(!hook)for(let i=0;i<3;i++){const x=PX[i];let dy=0;if(!cv&&t<B1+.7){const e=outBack(clamp((t-B1-i*.1)/.34));dy=(1-e)*-420;if(t<B1+i*.1)continue}
    let f;
    if(cv)f=[{eyes:'wide',brow:'up',mouth:'flat',look:1},{eyes:'wide',brow:'sad',mouth:'wavy',look:1},{eyes:'narrow',brow:'angry',mouth:'frown',look:-1}][i];
    else if(end)f=i===2?{eyes:blink(t,0)?'shut':'open',brow:'up',mouth:'grin',look:t>8.5?1:-1,lookY:t>8.5?-1:0,sweat:t>=8.4}:{eyes:t>=8.2?'narrow':'open',brow:t>=8.2?'sus':'up',mouth:t>=8.2?'flat':'o',look:t>=7.7?1:-1,lookY:0};
    else if(t<B2)f={eyes:t>2.05?'wide':'open',brow:t>2.05?'sad':'flat',mouth:t>2.05?'o':'flat',look:0,lookY:1};
    else if(i===2)f={eyes:'narrow',brow:'angry',mouth:'frown',look:-1};
    else f=asked===i?{eyes:'wide',brow:'up',mouth:'talk',talk:Math.max(0,talkAt(t,[i?3.6:2.75],.5)),look:1,sweat:true}:{eyes:blink(t,i)?'shut':'open',brow:'flat',mouth:'flat',look:i?-1:1};
    const lean=!cv&&i===2&&asked>=0?-18-Math.abs(Math.sin(t*6))*8:0;
    s+=`<g transform="translate(${(x-104+lean).toFixed(1)} ${(382+dy).toFixed(1)})">${charSVG(Object.assign({w:208},F[i],f))}</g>`;
    if(end&&i===2)s+=neckPhones(x,572)}
  // sofa seat
  s+=`<rect x="212" y="636" width="730" height="96" rx="34" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M460 640 V728 M690 640 V728" stroke="${LINEC}" stroke-width="6"/>`;
  // phones in hand
  if(!hook)for(let i=0;i<3;i++){let dy=0;if(!cv&&t<B1+.7){if(t<B1+i*.1)continue;dy=(1-outBack(clamp((t-B1-i*.1)/.34)))*-420}
    const p=cv?1:end?(i===0?Math.min(9,1+Math.floor((t-B5)*4)):1):Math.max(1,3-Math.floor((t-B1-i*.1)/.3));
    const bz=!cv&&!end&&t>2&&t<B2?Math.sin(t*70)*4:0;
    s+=`<g transform="translate(0 ${dy.toFixed(1)})">${phone(PX[i]-(i===2?0:0),end&&i===2?690:660,p,[-5,3,5][i],false,bz)}</g>`}
  // what they say
  if(!cv&&t>=B2&&t<B3){s+=sayB(PX[0]+8,366,250,'לא אצלי.',pop(t,2.75)*(t<3.5?1:0),0)+sayB(PX[1]+8,366,290,'בדקתי. אין.',pop(t,3.6),0)}
  if(end)s+=sayB(PX[0]+50,366,330,'איפה הוא היה?',pop(t,B5+.1)*(t<8.15?1:0),0);
  return s}

/* ---------- your room ---------- */
function roomSVG(t){const on=t>=LIGHT,w=on?WALL:'#3B3B3B',ln=INK;
  let s=`<rect x="0" y="0" width="960" height="780" rx="40" fill="${w}"/>`;
  // ceiling lamp
  s+=`<path d="M480 0 V54" stroke="${ln}" stroke-width="7"/><path d="M430 104 Q436 54 480 54 Q524 54 530 104Z" fill="${on?BLUE:'#6B6B6B'}" stroke="${ln}" stroke-width="7"/>`;
  if(on)s+=`<path d="M400 134 l-26 22 M480 134 v34 M560 134 l26 22" stroke="${BLUE}" stroke-width="8" stroke-linecap="round"/>`;
  s+=`<line x1="20" y1="738" x2="940" y2="738" stroke="${ln}" stroke-width="6"/>`;
  const dim=on?1:.28;
  s+=`<g opacity="${dim}"><rect x="690" y="520" width="250" height="150" rx="26" fill="#fff" stroke="${INK}" stroke-width="7"/><rect x="640" y="590" width="306" height="112" rx="30" fill="${BLUE}" stroke="${INK}" stroke-width="7"/><rect x="820" y="500" width="112" height="80" rx="24" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M666 702 V738 M920 702 V738" stroke="${INK}" stroke-width="10"/></g>`;
  // nightstand, outlet, the charger, the headphones
  s+=`<g opacity="${dim}"><rect x="40" y="574" width="300" height="164" rx="18" fill="#fff" stroke="${INK}" stroke-width="7"/><path d="M40 652 H340" stroke="${INK}" stroke-width="6"/><circle cx="190" cy="614" r="8" fill="${INK}"/><circle cx="190" cy="694" r="8" fill="${INK}"/>${outletSVG(124,250)}</g>`;
  if(on){const k=1+Math.max(0,.18-(t-LIGHT))*1.2;s+=cable(`M124 306 Q110 420 60 460 T118 545`)+`<g transform="translate(124 250) scale(${k.toFixed(3)}) translate(-124 -250)">${brick(124,250)}</g>`+phonesBig(212,506,1);
    const b=pop(t,B4);if(b>0)s+=`<g transform="translate(330 372) scale(${b.toFixed(3)})"><rect x="-92" y="-42" width="184" height="84" rx="42" fill="${BLUE}" stroke="${INK}" stroke-width="6"/>${tx(0,19,'100%',54,'#fff')}</g>`}
  else{const g=.5+.5*Math.sin(t*9);s+=`<circle cx="124" cy="250" r="${(20+g*16).toFixed(1)}" fill="${BLUE}" opacity=".45"/><circle cx="124" cy="250" r="13" fill="${BLUE}"/>`}
  // you, walking in from the bed side with your phone at 1%
  const e=outCubic(clamp((t-B3)/.6)),x=980+(400-980)*e,hop=t<B3+.6?-Math.abs(Math.sin((t-B3)*14))*16:0;
  const f=!on?{eyes:'open',brow:'flat',mouth:'frown',look:-1}:t<B4?{eyes:'wide',brow:'up',mouth:'o',look:-1,lookY:0}:t<6.75?{eyes:'wide',brow:'sad',mouth:'wavy',look:-1,sweat:true}:{eyes:'narrow',brow:'sus',mouth:'smirk',look:t%.5<.25?-1:1,sweat:true};
  s+=`<g transform="translate(${x.toFixed(1)} ${(408+hop).toFixed(1)})">${charSVG(Object.assign({w:262,hair:'side',shirt:BLUE},f))}</g>`;
  s+=phone(x+236,664+hop,1,10,false,0);
  return s}

const wrap=(inner,id)=>`<svg viewBox="0 0 960 780" width="960" height="780" style="display:block"><defs><clipPath id="${id}"><rect width="960" height="780" rx="40"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g></svg>`;

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const PANEL_CSS=`left:108px;top:760px;width:960px;height:780px;transform:scale(0.9);transform-origin:0 0`;
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(395,'מי לקח','#fff',136)}${hl(540,'את המטען?',BLUE,136)}
  <div style="position:absolute;${PANEL_CSS}">${wrap(livingSVG(0,1),'cc')}</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'מי לקח את המטען?'};

bg(INK,0,E0);
bg('#fff',E0,DUR);

/* ---------- the live scene ---------- */
const roomBox=$(`left:0;top:0;width:1080px;height:1920px`);const room=$(PANEL_CSS,'',roomBox);let lastR='';
at(roomBox,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const tt=Math.round(t*30)/30;const s=wrap(tt>=B3&&tt<B5?roomSVG(tt):livingSVG(tt,0),'cl');if(s!==lastR){room.innerHTML=s;lastR=s}}});

/* ---------- hook + beats (one line while the prompt is up) ---------- */
caption(400,['היה פה.'],COVER_END,P0,{fs:120,c:'#fff',fo:.06});
caption(535,['וכבר לא.'],GRAB+.1,P0,{fs:120,c:BLUE,fo:.06,sfx:'pop2',anim:'stamp'});
caption(400,[`22:00. <span style="color:${BLUE}">כולם על 1%.</span>`],B1,B2,{fs:104,c:'#fff',fo:.06});
caption(400,['חוקרים את כולם.'],B2,B3,{fs:108,c:'#fff',fo:.06,sfx:'swish'});
caption(400,['ואז, בחדר שלכם:'],B3,B4,{fs:108,c:'#fff',fo:.06,sfx:'swish'});
caption(535,['…המטען.'],LIGHT,B4,{fs:124,c:BLUE,fo:.06,sfx:'dun',anim:'stamp'});
caption(400,['לקחתם אותו'],B4,B5,{fs:112,c:'#fff',fo:.06});
caption(535,['לאוזניות.'],B4+.25,B5,{fs:124,c:BLUE,fo:.06,sfx:'pop2',anim:'stamp'});
caption(400,['״מצאתי!'],B5+.1,E0,{fs:120,c:'#fff',fo:.06,sfx:'ding'});
caption(535,['מאחורי הספה.״'],8.15,E0,{fs:120,c:BLUE,fo:.06,sfx:'boing',anim:'stamp'});

/* ---------- sounds ---------- */
ev(0.42,'whoosh2',.4);ev(GRAB,'pin',1.2);ev(GRAB+.08,'whoosh',.5);
[0,1,2].forEach(i=>ev(B1+i*.1+.2,'thud',.6));
[1.8,2.0,2.2].forEach(t=>ev(t,'pin',.8));
ev(2.75,'pop',.9);ev(3.5,'swish',.4);ev(3.6,'pop',.9);
[4.6,4.8,5.0].forEach(t=>ev(t,'pin',.5));ev(LIGHT-.03,'pin',1.4);
ev(B5,'whoosh2',.3);ev(E0,'whoosh2',.3);

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:130px;top:0;width:820px;height:220px;border-radius:56px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="font:600 92px/1.05 F;color:${INK};white-space:nowrap">תייגו את מי</div><div class="w" style="font:600 92px/1.05 F;color:${BLUE};white-space:nowrap">שלקחו את המטען.</div></div>`;
const pr=$(`left:0;top:528px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr,P0,P1,{dy:40,s0:.85,fo:.15,sfx:'pop2'});
const pr2=$(`left:0;top:820px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr2,E0+.15,DUR,{dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:1.4,text:'תייגו את מי שלקחו את המטען.'};

at($(`left:0;top:1800px;width:1080px;text-align:center;font:500 38px/1.2 R;color:${GREY};white-space:nowrap`,'<span class="w">הדמויות והמצבים בדיוניים</span>'),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:LIGHT,outro:E0};
window.AUDIO={dur:DUR,seed:1077,sections:[[0,B3,'MIN',.15,1,0],[B3,DUR,'FC',.15,1,1]],ticks:[0.4,1.4]};
window.STRETCH=1.0;
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
