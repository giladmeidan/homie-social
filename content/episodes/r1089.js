// Reel H89 (1089) — Roommate moment · style A (illustrated) · unvoiced, loops. Idea L21 (the box in the freezer nobody knows)
// cut to one night: an ice cream tub in the shared freezer. 23:00, three roommates, three spoons. The lid is frozen shut,
// it finally pops: soup, from last winter. Nobody throws it out: it goes back in, and the next roommate shows up with a spoon.
// Cover (black, light panel): "קופסת גלידה. / יש בה גלידה?" + the open freezer with the frosted tub and three roommates with spoons.
// Prompt pill "שלחו למי שכבר / עם כפית ביד." at 1.4 s, returns on the brand ending.
const DUR=10.8;
const COVER_END=0.4,P0=1.4,P1=4.4,B1=1.4,B2=2.7,B3=4.4,B4=5.4,B5=7.3,B6=8.4,E0=9.8;
const OUT0=1.6,OUT1=2.4,LIFT=6.1,LID1=7.45,BACK0=7.6,BACK1=8.25;
const SCENES=[['a',0,B3],['b',B3,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C',WALL='#EEF3FB';

/* ---------- small static wordmark, frame 0 until the brand ending ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
smallWM.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(smallWM,0,E0,{anim:'none',fo:0});

/* ---------- the tub: cx = centre, by = bottom ---------- */
const T_FR=[262,348],T_CO=[680,646];
function tubSVG(cx,by,o){                       // o: rot, s, lid (0 closed .. 1 gone), block (0..1 the frozen soup lifted), frost
  const lid=o.lid||0;let s=`<g transform="translate(${cx.toFixed(1)} ${by.toFixed(1)}) scale(${o.s||1}) rotate(${(o.rot||0).toFixed(2)})">`;
  if(lid>0){s+=`<ellipse cx="0" cy="-92" rx="80" ry="17" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
    const k=o.block||0,y=-92-k*62;                 // the frozen block of soup, stuck to the spoon
    s+=`<clipPath id="tb${o.id||''}"><path d="M-73 -400 H73 V-92 Q73 -78 0 -77 Q-73 -78 -73 -92Z"/></clipPath><g clip-path="url(#tb${o.id||''})">
      <path d="M-70 ${y} V${y+76} Q0 ${y+100} 70 ${y+76} V${y}Z" fill="${PALE}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M-52 ${y+58} q10 -13 20 0 q10 13 20 0 M6 ${y+70} q10 -13 20 0 q10 13 20 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="-32" cy="${y+34}" r="12" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="34" cy="${y+40}" r="12" fill="#fff" stroke="${INK}" stroke-width="4"/>
      <circle cx="2" cy="${y+46}" r="6" fill="${BLUE}"/><circle cx="56" cy="${y+58}" r="6" fill="${BLUE}"/><circle cx="-56" cy="${y+26}" r="6" fill="${BLUE}"/>
      <ellipse cx="0" cy="${y}" rx="70" ry="14" fill="${SOFT}" stroke="${INK}" stroke-width="5"/>
      <circle cx="-30" cy="${y-1}" r="8" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="30" cy="${y+2}" r="6" fill="${BLUE}"/></g>`;
    if(o.spoon)s+=spoonSVG(26,y-4,30,1);}
  s+=`<path d="M-80 -92 ${lid>0?'Q0 -62 80 -92':'H80'} L66 -6 Q64 0 56 0 H-56 Q-64 0 -66 -6Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M-74.500 -58 H74.500 L68.500 -20 H-68.500Z" fill="${BLUE}"/>
      <text x="0" y="-27" text-anchor="middle" font-family="F" font-weight="600" font-size="35" fill="#fff" direction="rtl">גלידה</text>`;
  if(lid<1){const lx=lid*150,ly=-lid*(1-lid)*4*90-lid*70,r=lid*200;
    s+=`<g opacity="${(1-clamp((lid-.7)/.3)).toFixed(2)}" transform="translate(${lx.toFixed(1)} ${(-100+ly).toFixed(1)}) rotate(${r.toFixed(1)})"><rect x="-88" y="-13" width="176" height="24" rx="10" fill="${INK}"/>
      ${o.frost===0?'':`<path d="M-90 -8 Q-80 -30 -58 -20 Q-42 -36 -20 -22 Q0 -36 20 -22 Q44 -36 58 -20 Q82 -30 90 -8 Q70 -2 50 -8 Q30 2 10 -7 Q-14 3 -34 -7 Q-60 2 -90 -8Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`}</g>`}
  return s+`</g>`}
function spoonSVG(x,y,rot,down){return `<g transform="translate(${x} ${y}) rotate(${rot}) ${down?'scale(1 -1)':''}"><rect x="-5" y="-4" width="10" height="66" rx="5" fill="#fff" stroke="${INK}" stroke-width="4"/>${down?'':`<ellipse cx="0" cy="-20" rx="15" ry="21" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M-6 -27 Q-3 -33 3 -33" stroke="${PALE}" stroke-width="4" fill="none" stroke-linecap="round"/>`}</g>`}

/* ---------- roommates (behind the counter) ---------- */
const RM=[{x:480,hair:'curly',shirt:BLUE,born:.42},{x:612,hair:'bun',shirt:'#fff',born:.7},{x:744,hair:'short',shirt:PALE,born:.98}];
function face(i,t){const blink=((t*1000+i*430|0)%1900)<110;
  if(t<OUT0)return {eyes:'wide',brow:'up',mouth:'grin',look:-1,lookY:-.6};
  if(t<B2)return {eyes:'wide',brow:'up',mouth:'grin',look:[1,0,-1][i],lookY:t<2.2?0:1};
  if(t<B3)return i===1?{eyes:'closed',brow:'angry',mouth:'wavy',sweat:1}:{eyes:blink?'shut':'open',brow:'up',mouth:'smile',look:[1,0,-1][i],lookY:1};
  if(t<B4)return {eyes:'wide',brow:'up',mouth:'grin',look:[1,0,-1][i],lookY:1,hearts:t>B3+.15+i*.12};
  if(t<LIFT)return {eyes:'wide',brow:'up',mouth:'o',look:[1,0,-1][i],lookY:1};
  if(t<B5)return [{eyes:'narrow',brow:'sad',mouth:'frown',look:1},{eyes:'wide',brow:'sad',mouth:'flat',look:0,lookY:1},{eyes:'roll',brow:'flat',mouth:'flat'}][i];
  if(t<B6)return {eyes:blink?'shut':'open',brow:i===2?'sus':'flat',mouth:i===1?'smirk':'flat',look:-1,lookY:-.4};
  return {eyes:t<B6+.6?'open':'narrow',brow:i===1?'sus':'up',mouth:'smirk',look:-1,lookY:0}}
function mate(i,t,cv){const r=RM[i];let dy=i===1?-24-(cv?0:44*(inOut(clamp((t-B4)/.25))-inOut(clamp((t-B5)/.25)))):0;const up=dy;if(!cv){const p=clamp((t-r.born)/.26);if(p<=0)return '';dy=up+(1-outBack(p))*220}
  const spoon=cv||t<B4||(t<LIFT&&i!==1);let bob=0;
  if(!cv&&t<B2&&t>r.born+.3)bob=Math.abs(Math.sin(t*9+i))*-9;
  if(!cv&&t>=B3&&t<B4)bob=Math.abs(Math.sin(t*13+i))*-12;
  const f=cv?{eyes:'wide',brow:'up',mouth:'grin',look:-1,lookY:-.6}:face(i,t);
  let s=`<g transform="translate(${r.x} ${(408+dy+bob).toFixed(1)})">${charSVG(Object.assign({w:156,hair:r.hair,shirt:r.shirt},f))}`;
  s+=`<rect x="17.500" y="194" width="121" height="76" fill="${r.shirt}"/><path d="M15.800 197 V270 M140.300 197 V270" stroke="${INK}" stroke-width="3.600"/>`;   // torso goes on behind the counter
  if(spoon)s+=`${spoonSVG(i===2?14:138,122,i===2?-9:9)}<circle cx="${i===2?14:138}" cy="172" r="15" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
  return s+`</g>`}

/* ---------- the kitchen, 900 x 690 ---------- */
const rf=rng(89),FL=Array.from({length:16},()=>[rf(),rf(),rf()]);
function roomSVG(t,cv){
  let vb='0 0 900 690';
  if(!cv){const k=inOut(clamp((t-B3)/.55))*(1-inOut(clamp((t-B5)/.3)));if(k>0){const w=900-k*390,h=w*690/900;vb=`${((900-w)*1).toFixed(1)} ${((690-h)*.97).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`}}
  const tb=!cv&&t>=B6;
  let s=`<svg viewBox="${vb}" width="900" height="690" style="display:block"><rect x="0" y="0" width="900" height="690" fill="${WALL}"/>`;
  // night window + time chip
  s+=`<rect x="530" y="150" width="310" height="200" rx="16" fill="${INK}"/><circle cx="765" cy="215" r="34" fill="#fff"/><circle cx="750" cy="206" r="30" fill="${INK}"/>
      <circle cx="590" cy="200" r="5" fill="#fff"/><circle cx="650" cy="260" r="4" fill="#fff"/><circle cx="610" cy="310" r="4" fill="#fff"/><path d="M685 150 V350" stroke="${WALL}" stroke-width="9"/>`;
  const cw=tb?260:170;s+=`<rect x="${685-cw/2}" y="44" width="${cw}" height="70" rx="35" fill="${tb?BLUE:INK}"/><text x="685" y="94" text-anchor="middle" font-family="F" font-weight="600" font-size="44" fill="#fff" direction="rtl">${tb?'מחר, 23:00':'23:00'}</text>`;
  // the fridge: freezer on top (open), fridge below (closed)
  s+=`<rect x="100" y="24" width="330" height="700" rx="26" fill="#fff" stroke="${INK}" stroke-width="8"/>
      <path d="M100 384 H430" stroke="${INK}" stroke-width="7"/><rect x="386" y="414" width="18" height="110" rx="9" fill="${INK}"/>
      <rect x="122" y="46" width="286" height="318" rx="12" fill="${PALE}"/>
      <path d="M122 60 Q122 46 136 46 H394 Q408 46 408 60 V84 Q386 112 364 86 Q340 124 312 88 Q286 108 262 86 Q232 126 204 88 Q176 112 156 88 Q136 106 122 84Z" fill="#fff"/>
      <path d="M122 206 H408" stroke="${INK}" stroke-width="6"/>
      <rect x="146" y="146" width="104" height="57" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M180 148 V202 M215 148 V202 M148 174 H248" stroke="${INK}" stroke-width="4"/>
      <path d="M278 203 L286 134 Q330 122 380 134 L388 203Z" fill="${BLUE}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><text x="333" y="182" text-anchor="middle" font-family="F" font-weight="600" font-size="30" fill="#fff" direction="rtl">אפונה</text>
      <path d="M122 364 V340 Q140 322 160 344 Q176 330 190 350 H336 Q352 326 372 344 Q392 326 408 342 V364Z" fill="#fff"/>`;
  s+=`<path d="M100 32 L18 74 V356 L100 380Z" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/><rect x="38" y="160" width="16" height="96" rx="8" fill="${BLUE}"/>`;
  // where the tub is
  const wig=cv?0:Math.sin(t*22)*2.2;let tub='',inFr=true;
  if(cv||t<OUT0)tub=tubSVG(T_FR[0],T_FR[1],{rot:wig,s:1.2});
  else if(t<OUT1||(t>=BACK0&&t<BACK1)){const back=t>=BACK0,k0=back?1-(t-BACK0)/(BACK1-BACK0):(t-OUT0)/(OUT1-OUT0),k=inOut(clamp(k0));
    tub=tubSVG(T_FR[0]+(T_CO[0]-T_FR[0])*k,T_FR[1]+(T_CO[1]-T_FR[1])*k-Math.sin(k*Math.PI)*120,{rot:Math.sin(k*Math.PI)*10,s:1.2-.2*k});inFr=false}
  else if(t<BACK0){inFr=false;let o={};
    if(t<B2)o.rot=Math.sin((t-OUT1)*30)*3*(1-clamp((t-OUT1)/.3));
    else if(t<B4){const amp=t<B3?3.4:5+(t-B3)*3;o.rot=Math.sin(t*38)*amp*(((t*2.2)%1)<.68?1:.15)}
    else{o.lid=t<LID1?clamp((t-B4)/.4)||.01:0;o.block=t<B5?outBack(clamp((t-LIFT)/.35)):0;o.spoon=t>=B4+.35&&t<B5;o.frost=0;if(t>=LID1)o.frost=1}
    tub=tubSVG(T_CO[0],T_CO[1],o)}
  else tub=tubSVG(T_FR[0],T_FR[1],{rot:t<BACK1+.3?Math.sin((t-BACK1)*30)*3:wig*.5,s:1.2});
  if(inFr)s+=tub;
  // cold mist falling out of the freezer
  for(const [a,b,c] of FL){const p=((cv?.5:t)*(.35+c*.4)+b)%1;s+=`<circle cx="${(130+a*280+Math.sin(p*6+a*9)*10).toFixed(1)}" cy="${(352+p*150).toFixed(1)}" r="${(5+c*7).toFixed(1)}" fill="${a>.5?'#fff':PALE}" stroke="${a>.5?PALE:'none'}" stroke-width="2" opacity="${(1-p).toFixed(2)}"/>`}
  // roommates, the counter
  for(let i=0;i<3;i++)s+=mate(i,t,cv);
  s+=`<rect x="462" y="598" width="460" height="56" rx="12" fill="#fff" stroke="${INK}" stroke-width="7"/><rect x="482" y="654" width="440" height="60" fill="${PALE}" stroke="${INK}" stroke-width="6"/>`;
  if(!inFr)s+=tub;
  // frost flying off
  if(!cv&&t>=OUT0&&t<B4+.7){const src=t<OUT1?null:T_CO;if(src)for(const [a,b,c] of FL.slice(0,t<B2?6:14)){const p=(t*(1.1+c)+b)%1;s+=`<circle cx="${(src[0]+(a-.5)*170*(1+p*.7)).toFixed(1)}" cy="${(src[1]-104-Math.sin(p*2.6)*46+p*p*90).toFixed(1)}" r="${(3+c*4).toFixed(1)}" fill="#fff" stroke="${INK}" stroke-width="2.500" opacity="${(1-p).toFixed(2)}"/>`}}
  // tomorrow: the next one, with a spoon
  if(tb){const p=outBack(clamp((t-B6)/.3));const y=466+(1-p)*260-Math.abs(Math.sin(t*8))*8;
    s+=`<g transform="translate(262 ${y.toFixed(1)})">${charSVG({w:186,hair:'side',shirt:INK,eyes:'wide',brow:'up',mouth:'grin',look:-.2,lookY:-1})}${spoonSVG(8,142,-10)}<circle cx="8" cy="196" r="17" fill="#fff" stroke="${INK}" stroke-width="4"/></g>`}
  return s+`</svg>`}
const PANEL=`left:90px;top:716px;width:900px;height:690px;border-radius:40px;overflow:hidden;background:${WALL}`;

/* ---------- COVER (black, light panel): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(400,'קופסת גלידה.','#fff',124)}${hl(540,'יש בה גלידה?','#2563EB',124)}
  <div style="position:absolute;${PANEL}">${roomSVG(0,1)}</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'קופסת גלידה. יש בה גלידה?'};

bg(INK,0,E0);bg('#fff',E0,DUR);
const room=$(PANEL);let last='';
at(room,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const s=roomSVG(Math.round(t*30)/30,0);if(s!==last){room.innerHTML=s;last=s}}});

/* ---------- hook + beats ---------- */
const LB='#2563EB';
caption(400,['״מישהו אמר'],COVER_END,P0,{fs:120,c:'#fff',fo:.06,sfx:'thud'});
caption(540,['גלידה?״'],COVER_END+.2,P0,{fs:124,c:LB,fo:.06,sfx:'pop2',anim:'stamp'});
caption(375,['23:00. שלוש כפיות.'],B1,B2,{fs:100,fo:.06});
caption(375,['המכסה קפוא.'],B2,B3,{fs:104,fo:.06,sfx:'swish'});
caption(400,['ועכשיו…'],B3,B4,{fs:120,fo:.05});
caption(540,['גלידה!'],B3+.35,B4,{fs:128,c:LB,fo:.05,sfx:'pop2',anim:'stamp'});
caption(400,['…מרק.'],B4+.1,B5,{fs:140,fo:.06,sfx:'dun',anim:'stamp'});
caption(550,['מהחורף הקודם.'],LIFT,B5,{fs:112,c:LB,fo:.06,sfx:'pop2'});
caption(400,['זורקים?'],B5,B6,{fs:120,fo:.06});
caption(540,['מחזירים.'],B5+.45,B6,{fs:124,c:LB,fo:.06,sfx:'pop2',anim:'stamp'});
caption(400,['״יש גלידה?״'],B6,E0,{fs:120,fo:0,sfx:'boing'});
caption(540,['״בטח.״'],B6+.6,E0,{fs:128,c:LB,fo:0,sfx:'pop2',anim:'stamp'});

/* ---------- sounds ---------- */
RM.forEach(r=>ev(r.born,'boing',.5));
ev(OUT0,'whoosh',.4);ev(OUT1,'thud',.8);
[2.85,3.3,3.75,4.2].forEach(x=>ev(x,'pin',.9));[4.6,4.85,5.1].forEach(x=>ev(x,'pin',1.1));
ev(B4,'pop',1);ev(B4+.4,'pin',1.2);ev(LIFT,'swish',.6);ev(LID1,'thud',.5);ev(BACK0,'whoosh2',.4);ev(BACK1,'thud',.8);
ev(E0,'whoosh2',.3);

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:150px;top:0;width:780px;height:206px;border-radius:56px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="font:600 90px/1.02 F;color:${INK};white-space:nowrap">שלחו למי שכבר</div><div class="w" style="font:600 90px/1.02 F;color:${BLUE};white-space:nowrap">עם כפית ביד.</div></div>`;
const pr=$(`left:0;top:496px;width:1080px;height:206px;z-index:9`,promptHTML);
at(pr,P0,P1,{dy:40,s0:.85,fo:.1,sfx:'pop2'});
const pr2=$(`left:0;top:820px;width:1080px;height:206px;z-index:9`,promptHTML);
at(pr2,E0+.12,DUR,{dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:1.4,text:'שלחו למי שכבר עם כפית ביד.'};

at($(`left:0;top:1800px;width:1080px;text-align:center;font:500 38px/1.2 R;color:${GREY};white-space:nowrap`,'<span class="w">הדמויות והמצבים בדיוניים</span>'),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B4,outro:E0};
window.AUDIO={dur:DUR,seed:1089,sections:[[0,B4,'CG',.09,1,0],[B4,B5,'MIN',.08,0,0],[B5,DUR,'POP',.09,1,1]],ticks:[0.4,1.4]};
window.STRETCH=1.0;
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
