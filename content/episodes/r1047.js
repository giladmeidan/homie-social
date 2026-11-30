// Reel H47 (1047) — Roommate moment · style A (illustrated) · unvoiced, loops. Idea L7 cut to one moment:
// the first night in the new flat. Two roommates on mattresses in the dark, and every new sound gets a whispered guess:
// a buzz behind the door ("המקרר?"), a drip in the pipe ("הדוד?"), steps on the ceiling ("…השכנים?").
// Then quiet, one of them falls asleep and snores, and the other stares: "ואת זה? / לא שמענו בסיור."
// Cover (black): "לילה ראשון. / מה זה הרעש?" + the dark room with all three sounds going and both of them awake.
// Prompt pill "שלחו למי שעברו / איתכם דירה." at 1.4 s, returns on the brand ending.
const DUR=10.4;
const COVER_END=0.4,P0=1.4,P1=4.4,B1=0.4,B2=2.6,B3=4.6,B4=6.6,B5=7.2,E0=9.4;
const SCENES=[['a',0,B4],['b',B4,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C',WALL='#4A4A4A',DIM='#6B6B6B';

/* ---------- small static wordmark, frame 0 until the brand ending (white on the night scene) ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
smallWM.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(smallWM,0,E0,{anim:'none',fo:0});

/* ---------- the room (one 960 x 720 svg; page y = 700 + y) ---------- */
const LX=260,RX=700,HEADT=362;            // the two heads (left, right)
const DRIPS=[2.75,3.25,3.75,4.2];         // drops from the pipe joint
const STEPS=[4.7,4.95,5.2,5.45,5.7,5.95,6.2]; // footsteps on the ceiling, right to left
const SNORE=[7.25,7.95,8.65];             // snore puffs

function waves(x,y,t,on,k){if(!on)return '';let s='';
  for(let i=0;i<3;i++){const ph=((t*1.6+i/3)%1);const r=30+ph*130;const o=(1-ph)*k;
    s+=`<path d="M${x-r*0.55} ${y-r} Q${x-r*1.05} ${y} ${x-r*0.55} ${y+r}" fill="none" stroke="${BLUE}" stroke-width="9" stroke-linecap="round" opacity="${o.toFixed(2)}"/>`}
  return s}

function roomSVG(o){const t=o.t,cv=!!o.cover;
  const buzz=cv||(t>=B1&&t<B2+.15)||(t>=E0);              // fridge behind the door
  const dripOn=cv||(t>=B2&&t<B3+.2);
  const stepOn=cv||(t>=B3&&t<B4);
  let s=`<svg viewBox="0 0 960 720" width="960" height="720" style="overflow:visible;display:block">`;
  // the flat upstairs: a slab and footprints
  s+=`<line x1="0" y1="62" x2="960" y2="62" stroke="${WALL}" stroke-width="5"/><line x1="0" y1="74" x2="960" y2="74" stroke="${WALL}" stroke-width="5"/>`;
  const nStep=cv?7:STEPS.filter(x=>t>=x).length;
  for(let i=0;i<nStep;i++){const x=820-i*105,y=i%2?28:44;const age=cv?0:t-STEPS[i];const fade=cv?1:(stepOn?1:clamp(1-(t-B4)/.3));
    const pop=cv?1:outBack(clamp(age/.18));
    s+=`<g transform="translate(${x} ${y}) scale(${pop.toFixed(2)})" opacity="${fade.toFixed(2)}"><ellipse cx="0" cy="0" rx="26" ry="13" fill="${BLUE}"/><circle cx="-34" cy="0" r="9" fill="${BLUE}"/></g>`}
  // walls and floor
  s+=`<line x1="30" y1="74" x2="30" y2="430" stroke="${WALL}" stroke-width="5"/><line x1="930" y1="74" x2="930" y2="430" stroke="${WALL}" stroke-width="5"/>
      <line x1="0" y1="430" x2="960" y2="430" stroke="${WALL}" stroke-width="5"/>`;
  // window with the moon
  s+=`<rect x="120" y="110" width="190" height="130" rx="10" fill="#0B1220" stroke="${DIM}" stroke-width="7"/><line x1="215" y1="110" x2="215" y2="240" stroke="${DIM}" stroke-width="5"/>
      <circle cx="262" cy="160" r="30" fill="#fff"/><circle cx="276" cy="150" r="27" fill="#0B1220"/>`;
  // the pipe and its drip
  s+=`<rect x="52" y="74" width="20" height="356" fill="${DIM}"/><rect x="44" y="196" width="36" height="26" rx="6" fill="#8A8A8A"/>`;
  if(dripOn){let dy=0,show=true,splash=0;
    if(cv){dy=150}else{const last=DRIPS.filter(x=>t>=x).pop();if(last===undefined){show=false}else{const k=t-last;dy=Math.min(k*k*1900,205);splash=k>.33?clamp((k-.33)/.3):0;show=k<.33}}
    if(show)s+=`<path d="M62 ${226+dy} q-12 18 0 26 q12 -8 0 -26Z" fill="${BLUE}"/>`;
    if(cv||splash>0){const sp=cv?.5:splash;s+=`<ellipse cx="62" cy="430" rx="${14+40*sp}" ry="${5+10*sp}" fill="none" stroke="${BLUE}" stroke-width="6" opacity="${(1-sp*.8).toFixed(2)}"/>`}}
  // the ceiling lamp (swings with the steps)
  const sw=cv?10:(t>=B3&&t<B4+1.2?Math.sin((t-B3)*7)*14*clamp(1-(t-B4)/1.2):0);
  s+=`<g transform="rotate(${sw.toFixed(1)} 480 74)"><line x1="480" y1="74" x2="480" y2="140" stroke="${DIM}" stroke-width="5"/><path d="M446 140 H514 L534 182 H426Z" fill="${DIM}"/></g>`;
  // the door, ajar, fridge light in the gap
  s+=`<rect x="790" y="140" width="130" height="290" fill="none" stroke="${DIM}" stroke-width="7"/>
      <rect x="800" y="150" width="${buzz?16:6}" height="280" fill="${BLUE}" opacity="${buzz?0.9:0.35}"/>
      <path d="M${buzz?820:810} 150 L912 140 L912 430 L${buzz?820:810} 430Z" fill="#1A1A1A" stroke="${DIM}" stroke-width="5"/><circle cx="830" cy="295" r="7" fill="${DIM}"/>`;
  s+=waves(780,300,cv?0.35:t,buzz,1);
  // pillows
  [LX,RX].forEach(cx=>{s+=`<rect x="${cx-140}" y="410" width="280" height="120" rx="40" fill="#E6E6E6" stroke="${INK}" stroke-width="6"/>`});
  // heads (charSVG, 200 wide)
  const L=o.L,R=o.R;
  s+=`<g transform="translate(${LX-100} ${HEADT})">${charSVG(Object.assign({w:200,hair:'curly',shirt:'#fff'},L))}</g>`;
  s+=`<g transform="translate(${RX-100} ${HEADT})">${charSVG(Object.assign({w:200,hair:'short',shirt:BLUE},R))}</g>`;
  // mattresses and blankets (the foreground)
  s+=`<rect x="70" y="640" width="380" height="70" rx="14" fill="#2A2A2A" stroke="${DIM}" stroke-width="5"/><rect x="510" y="640" width="380" height="70" rx="14" fill="#2A2A2A" stroke="${DIM}" stroke-width="5"/>`;
  s+=`<path d="M80 650 Q80 548 260 540 Q440 548 440 650Z" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M90 600 Q260 578 430 600" fill="none" stroke="#D0D0D0" stroke-width="6"/>`;
  s+=`<path d="M520 650 Q520 548 700 540 Q880 548 880 650Z" fill="${BLUE}" stroke="${INK}" stroke-width="6"/><path d="M530 600 Q700 578 870 600" fill="none" stroke="${BL2}" stroke-width="6"/>`;
  // snore: blue Z's rising from the right sleeper
  if(!cv&&t>=SNORE[0]&&t<E0){SNORE.forEach((st,i)=>{const k=t-st;if(k<0||k>1.6)return;const y=350-k*100,x=RX-110-k*30+i*8;const o2=clamp(1-(k-1)/.6);
    s+=`<text x="${x.toFixed(0)}" y="${y.toFixed(0)}" font-family="F" font-weight="600" font-size="${(72+k*44).toFixed(0)}" fill="${BLUE}" opacity="${o2.toFixed(2)}">Z</text>`})}
  return s+`</svg>`}

// how the two of them look at time t
function faces(t,cover){
  if(cover)return {L:{eyes:'wide',brow:'up',mouth:'flat',look:1,lookY:-1},R:{eyes:'wide',brow:'up',mouth:'flat',look:-1,lookY:-1}};
  const blink=(t*1000|0)%2600<120;
  if(t<B2)return {L:{eyes:blink?'shut':'open',brow:'up',mouth:t>=1.5&&t<2.6?'talk':'flat',talk:Math.abs(Math.sin(t*20)),look:1,lookY:0},R:{eyes:'open',brow:'flat',mouth:'flat',look:1,lookY:-1}};
  if(t<B3)return {L:{eyes:'open',brow:'flat',mouth:'flat',look:-1,lookY:0},R:{eyes:blink?'shut':'open',brow:'up',mouth:t>=3.3&&t<4.6?'talk':'flat',talk:Math.abs(Math.sin(t*20)),look:-1,lookY:0}};
  if(t<B4)return {L:{eyes:'wide',brow:'up',mouth:t>=5.3&&t<6.6?'talk':'o',talk:Math.abs(Math.sin(t*20)),look:0,lookY:-1},R:{eyes:'wide',brow:'up',mouth:'o',look:0,lookY:-1}};
  if(t<B5)return {L:{eyes:'closed',brow:'flat',mouth:'smile',look:0},R:{eyes:'closed',brow:'flat',mouth:'smile',look:0}};
  // snoring (R) vs staring (L)
  const sn=SNORE.some(st=>t>=st&&t<st+.45);
  return {L:{eyes:'wide',brow:t>=7.7?'sus':'up',mouth:'flat',look:1,lookY:0,sweat:t>=8.3},R:{eyes:'shut',brow:'flat',mouth:sn?'o':'wavy',look:0}};
}

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const fc=faces(0,1);
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(400,'לילה ראשון.','#fff',118)}${hl(530,'מה זה הרעש?',BLUE,118)}
  <div style="position:absolute;left:60px;top:720px">${roomSVG({t:0,cover:1,L:fc.L,R:fc.R})}</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'לילה ראשון. מה זה הרעש?'};

bg(INK,0,E0);
bg('#fff',E0,DUR);

/* ---------- the live room ---------- */
const room=$(`left:60px;top:720px;width:960px;height:720px`);let lastR='';
at(room,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const tt=Math.round(t*30)/30;const f=faces(tt,0);const s=roomSVG({t:tt,L:f.L,R:f.R});if(s!==lastR){room.innerHTML=s;lastR=s}}});

/* ---------- whispered guesses ---------- */
const whisper=(x,y,txt,a,b,tail)=>{const el=$(`left:${x}px;top:${y}px;z-index:8;direction:rtl`,
  `<div style="position:relative;background:#fff;border-radius:40px;padding:18px 40px 22px;border:5px solid ${INK}">
    <div class="w" style="font:700 64px/1.1 R;color:${INK};white-space:nowrap">${txt}</div>
    <div style="position:absolute;width:34px;height:34px;background:#fff;border-right:5px solid ${INK};border-bottom:5px solid ${INK};transform:rotate(45deg);bottom:-20px;${tail}"></div></div>`);
  return at(el,a,b,{dy:24,s0:.6,sfx:'pop',v:.6,fo:.12})};
whisper(150,940,'המקרר?',1.5,B2,'left:90px');
whisper(560,940,'הדוד?',3.3,B3,'left:70px');
whisper(150,940,'…השכנים?',5.3,B4,'left:110px');

/* ---------- hook + beats (one line while the prompt is up) ---------- */
caption(400,['לילה ראשון.'],COVER_END,P0,{fs:108,c:'#fff',fo:.06,sfx:'thud'});
caption(525,['כל רעש חדש.'],COVER_END,P0,{fs:108,c:BLUE,fo:.06});
caption(400,[`זמזום. <span style="color:${BLUE}">בדלת.</span>`],P0,B2,{fs:104,c:'#fff',fo:.06,sfx:'swish'});
caption(400,[`טפטוף. <span style="color:${BLUE}">בצינור.</span>`],B2,B3,{fs:104,c:'#fff',fo:.06,sfx:'swish'});
caption(400,[`צעדים. <span style="color:${BLUE}">בתקרה.</span>`],B3,B4,{fs:104,c:'#fff',fo:.06,sfx:'swish'});
caption(400,['ואז, שקט.'],B4,B5,{fs:108,c:'#fff',fo:.06});
caption(400,['ואת זה?'],B5+.4,E0,{fs:112,c:'#fff',fo:.06,sfx:'boing'});
caption(530,['לא שמענו בסיור.'],B5+1.0,E0,{fs:104,c:BLUE,fo:.06,sfx:'pop2',anim:'stamp'});

/* ---------- sounds of the night ---------- */
ev(0.45,'whoosh2',.3);
DRIPS.forEach(d=>ev(d+.32,'pin',1.3));
STEPS.forEach(s2=>ev(s2,'thud',.45));
SNORE.forEach(s2=>ev(s2,'dun',.8));
ev(E0,'whoosh2',.3);

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:150px;top:0;width:780px;height:220px;border-radius:56px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="font:600 90px/1.05 F;color:${INK};white-space:nowrap">שלחו למי שעברו</div><div class="w" style="font:600 90px/1.05 F;color:${BLUE};white-space:nowrap">איתכם דירה.</div></div>`;
const pr=$(`left:0;top:528px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr,P0,P1,{dy:40,s0:.85,fo:.15,sfx:'pop2'});
const pr2=$(`left:0;top:820px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr2,E0+.15,DUR,{dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:1.4,text:'שלחו למי שעברו איתכם דירה.'};

at($(`left:0;top:1800px;width:1080px;text-align:center;font:500 38px/1.2 R;color:${GREY};white-space:nowrap`,'<span class="w">הדמויות והמצבים בדיוניים</span>'),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B5,outro:E0};
window.AUDIO={dur:DUR,seed:1047,sections:[[0,B4,'MIN',.08,1,0],[B4,DUR,'CG',.09,1,1]],ticks:[0.4,1.4]};
window.STRETCH=1.0;
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
