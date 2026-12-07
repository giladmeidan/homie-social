// Reel H61 (1061) — Roommate moment · style A (illustrated) · unvoiced, loops. Idea L12 cut to one moment:
// 06:30, a dark kitchen. A roommate tiptoes so as not to wake you, and every careful move sets off something louder:
// the keys drop off their hook, the kettle whistles, the fridge door beeps, the spoon rings in the cup.
// Then you walk in, already holding a mug: "גם לי." — "כבר ערים. / מ-06:31."
// Cover (black): "בשקט, / כדי לא להעיר." + the whole noisy kitchen at once (keys on the floor, kettle whistling,
// fridge open and beeping, spoon in the cup) and the roommate frozen on tiptoe, sweating.
// Prompt pill "שלחו לשותפים / של הבוקר." at 1.4 s, returns on the brand ending.
const DUR=10.4;
const COVER_END=0.4,P0=1.4,P1=4.4,B1=1.4,B2=2.9,B3=4.4,B4=5.9,B5=7.0,E0=9.4;
const SCENES=[['a',0,B5],['b',B5,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C',WALL='#4A4A4A',DIM='#6B6B6B',NIGHT='#0B1220';

/* ---------- small static wordmark, frame 0 until the brand ending (white on the dark kitchen) ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
smallWM.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(smallWM,0,E0,{anim:'none',fo:0});

/* ---------- timing of the noises (episode time) ---------- */
const K_DROP=1.55,K_HIT=1.85;                 // keys leave the hook, hit the floor
const KET_A=3.15,KET_B=4.35;                  // kettle whistles
const FR_OPEN=4.7,FR_SHUT=5.9;                // fridge door
const BEEPS=[4.95,5.25,5.55];                 // fridge beeps
const CLINKS=[6.15,6.4,6.65,6.9];             // spoon in the cup
const YOU_IN=7.0;                             // you walk in with a mug

// expanding blue rings: the sound of an object
function rings(x,y,t,k,sp){let s='';for(let i=0;i<3;i++){const ph=((t*(sp||1.8)+i/3)%1);const r=24+ph*120;const o=(1-ph)*k;
  s+=`<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="none" stroke="${BLUE}" stroke-width="8" opacity="${o.toFixed(2)}"/>`}return s}

// where the roommate stands (x of the head centre) and how high the tiptoe bob is
const PATH=[[COVER_END,560],[1.3,430],[2.9,430],[3.15,320],[4.4,320],[4.65,600],[5.9,600],[6.1,540],[DUR,540]];
function roomX(t){for(let i=1;i<PATH.length;i++){const [t1,x1]=PATH[i],[t0,x0]=PATH[i-1];if(t<=t1){return x0+(x1-x0)*inOut(clamp((t-t0)/Math.max(t1-t0,.001)))}}return 540}
function moving(t){for(let i=1;i<PATH.length;i++){const [t1,x1]=PATH[i],[t0,x0]=PATH[i-1];if(t>=t0&&t<t1&&x0!==x1)return true}return false}

function faceRoommate(t,cv){
  if(cv)return {eyes:'wide',brow:'up',mouth:'o',sweat:true,look:0,lookY:0};
  const noisy=(t>=K_HIT&&t<K_HIT+.9)||(t>=KET_A&&t<KET_B)||(t>=BEEPS[0]&&t<BEEPS[2]+.4)||(t>=CLINKS[0]&&t<CLINKS[3]+.3);
  if(t>=YOU_IN+.15)return {eyes:'wide',brow:'up',mouth:t>=8.2?'wavy':'o',sweat:true,look:-1,lookY:0};
  if(noisy)return {eyes:'wide',brow:'up',mouth:'o',sweat:true,look:0,lookY:0};
  return {eyes:'narrow',brow:'up',mouth:'flat',look:moving(t)?-1:0,lookY:0};
}

function kitchenSVG(o){const t=o.t,cv=!!o.cover;
  let s=`<svg viewBox="0 0 960 680" width="960" height="680" style="overflow:visible;display:block">`;
  // walls, floor
  s+=`<line x1="0" y1="640" x2="960" y2="640" stroke="${WALL}" stroke-width="5"/>`;
  // window, first light of the morning
  s+=`<rect x="90" y="50" width="200" height="140" rx="10" fill="${NIGHT}" stroke="${DIM}" stroke-width="7"/><line x1="190" y1="50" x2="190" y2="190" stroke="${DIM}" stroke-width="5"/>
      <path d="M97 183 Q190 150 283 183Z" fill="${BLUE}" opacity="0.55"/>`;
  // the key hook and the keys
  s+=`<rect x="352" y="96" width="70" height="14" rx="7" fill="${DIM}"/><line x1="387" y1="110" x2="387" y2="126" stroke="${DIM}" stroke-width="6" stroke-linecap="round"/>`;
  // the roommate (behind the counter)
  const rx=cv?590:roomX(t);const bob=cv?-16:(moving(t)?-Math.abs(Math.sin(t*9))*16:-6);
  s+=`<g transform="translate(${(rx-100).toFixed(1)} ${(178+bob).toFixed(1)})">${charSVG(Object.assign({w:200,hair:'bun',shirt:'#fff'},faceRoommate(t,cv)))}</g>`;
  // counter
  s+=`<rect x="40" y="380" width="620" height="22" rx="6" fill="#E6E6E6" stroke="${INK}" stroke-width="6"/>
      <rect x="56" y="402" width="588" height="238" fill="#262626" stroke="${DIM}" stroke-width="5"/>
      <line x1="252" y1="402" x2="252" y2="640" stroke="${DIM}" stroke-width="4"/><line x1="448" y1="402" x2="448" y2="640" stroke="${DIM}" stroke-width="4"/>
      <line x1="226" y1="470" x2="226" y2="520" stroke="${GREY}" stroke-width="6" stroke-linecap="round"/><line x1="278" y1="470" x2="278" y2="520" stroke="${GREY}" stroke-width="6" stroke-linecap="round"/>
      <line x1="474" y1="470" x2="474" y2="520" stroke="${GREY}" stroke-width="6" stroke-linecap="round"/>`;
  let ky=0,kr=0,onFloor=false;
  if(cv){ky=236;kr=80;onFloor=true}
  else if(t>=K_DROP){const k=t-K_DROP;const fall=Math.min(k*k*5200,236);ky=fall;kr=Math.min(k*260,80);onFloor=t>=K_HIT;
    if(onFloor){const b=t-K_HIT;ky=236-Math.max(0,Math.sin(b*14)*28*Math.exp(-b*6))}}
  else{kr=Math.sin(t*5)*6}
  s+=`<g transform="translate(387 ${130+ky}) rotate(${kr.toFixed(1)})"><circle cx="0" cy="0" r="16" fill="none" stroke="${BLUE}" stroke-width="7"/>
      <path d="M-6 14 L-14 60 L-6 60 L-8 52 L-2 50 L-3 42 L2 14Z" fill="#D9D9D9" stroke="${INK}" stroke-width="3"/>
      <path d="M6 14 L16 54 L24 52 L20 44 L26 42 L18 12Z" fill="#fff" stroke="${INK}" stroke-width="3"/></g>`;
  const keyRing=cv||(t>=K_HIT&&t<K_HIT+1.0);
  if(keyRing)s+=rings(400,366,cv?0.3:t-K_HIT,cv?1:clamp(1-(t-K_HIT-.6)/.4),2.2);
  // kettle
  const ket=cv||(t>=KET_A&&t<KET_B);const shake=ket?Math.sin(t*60)*3:0;
  s+=`<g transform="translate(${(160+shake).toFixed(1)} 380)"><path d="M-58 0 L-48 -78 Q0 -96 48 -78 L58 0Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M48 -66 Q86 -60 92 -40 Q72 -40 56 -30" fill="none" stroke="#D9D9D9" stroke-width="8"/><path d="M-40 -86 Q0 -130 40 -86" fill="none" stroke="#D9D9D9" stroke-width="8"/>
      <rect x="-14" y="-104" width="28" height="12" rx="5" fill="#D9D9D9"/><circle cx="-26" cy="-22" r="7" fill="${ket?BLUE:DIM}"/></g>`;
  if(ket){const k=cv?0.4:t-KET_A;for(let i=0;i<3;i++){const ph=((k*1.4+i/3)%1);const y=-46-ph*120;const x=252+Math.sin(ph*6+i)*14+ph*30;
      s+=`<circle cx="${x.toFixed(0)}" cy="${(380+y).toFixed(0)}" r="${(12+ph*22).toFixed(0)}" fill="#fff" opacity="${(0.75*(1-ph)).toFixed(2)}"/>`}
    s+=rings(252,336,cv?0.6:t,cv?1:clamp(1-(t-KET_B+.3)/.3),2.0)}
  // cup and spoon
  const clink=CLINKS.some(c=>t>=c&&t<c+.18);const stir=(t>=CLINKS[0]-.1&&t<CLINKS[3]+.3)?Math.sin(t*22)*14:0;
  s+=`<g transform="translate(470 380)"><path d="M-30 0 L-34 -58 H34 L30 0Z" fill="${BLUE}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M34 -46 Q56 -44 52 -24 Q48 -12 32 -14" fill="none" stroke="${INK}" stroke-width="6"/>
      <line x1="${(4+stir).toFixed(1)}" y1="-48" x2="${(16+stir*1.6).toFixed(1)}" y2="-104" stroke="#BDBDBD" stroke-width="8" stroke-linecap="round"/></g>`;
  if(!cv&&(t>=CLINKS[0]&&t<CLINKS[3]+.45))s+=rings(476,326,t,(clink?1:0.7),2.6);
  // fridge (door swings open: the front panel narrows to the right and the light shows)
  const op=cv?1:(t>=FR_OPEN&&t<FR_SHUT?outCubic(clamp((t-FR_OPEN)/.25)):(t>=FR_SHUT?1-outCubic(clamp((t-FR_SHUT)/.2)):0));
  s+=`<rect x="700" y="70" width="210" height="570" rx="16" fill="#1A1A1A" stroke="${DIM}" stroke-width="6"/>`;
  if(op>0.02){s+=`<rect x="712" y="82" width="186" height="546" rx="8" fill="#F2F6FF" opacity="${op.toFixed(2)}"/>
      <line x1="712" y1="250" x2="898" y2="250" stroke="${PALE}" stroke-width="6" opacity="${op.toFixed(2)}"/><line x1="712" y1="400" x2="898" y2="400" stroke="${PALE}" stroke-width="6" opacity="${op.toFixed(2)}"/>
      <rect x="740" y="200" width="40" height="50" rx="6" fill="#fff" stroke="${INK}" stroke-width="4" opacity="${op.toFixed(2)}"/><rect x="800" y="342" width="70" height="58" rx="10" fill="${BLUE}" opacity="${op.toFixed(2)}"/>
      <path d="M700 640 L560 640 L700 450Z" fill="${BLUE}" opacity="${(op*0.18).toFixed(2)}"/>`}
  const dw=210-170*op;
  s+=`<rect x="${(910-dw).toFixed(1)}" y="70" width="${dw.toFixed(1)}" height="570" rx="14" fill="#2A2A2A" stroke="${DIM}" stroke-width="6"/>
      <line x1="${(910-dw).toFixed(1)}" y1="300" x2="910" y2="300" stroke="${DIM}" stroke-width="5"/>
      <rect x="${(910-dw+14).toFixed(1)}" y="${op>.5?330:180}" width="12" height="80" rx="6" fill="${GREY}"/>`;
  const beepOn=cv||BEEPS.some(b=>t>=b&&t<b+.22);
  s+=`<circle cx="810" cy="96" r="9" fill="${beepOn?BLUE:DIM}"/>`;
  if(cv||(t>=BEEPS[0]&&t<BEEPS[2]+.5))s+=rings(810,96,cv?0.2:t,cv?1:(beepOn?1:.6),2.4);
  // you, in the doorway, already with a mug
  if(!cv&&t>=YOU_IN){const e=outBack(clamp((t-YOU_IN)/.4));const yx=-270+e*250;
    const blink=((t*1000|0)%2400)<110;
    s+=`<g transform="translate(${yx.toFixed(1)} 330)">${charSVG({w:240,hair:'short',shirt:BLUE,eyes:blink?'shut':'narrow',brow:t>=8.0?'sus':'flat',mouth:t>=7.35&&t<7.9?'talk':'smirk',talk:Math.abs(Math.sin(t*20)),look:1})}
      <g transform="translate(196 236)"><path d="M-30 0 L-34 -64 H34 L30 0Z" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M34 -50 Q58 -48 54 -26 Q50 -12 32 -14" fill="none" stroke="${INK}" stroke-width="6"/>
      <path d="M-8 -76 q-8 -14 0 -26 M10 -76 q-8 -14 0 -26" fill="none" stroke="${PALE}" stroke-width="5" stroke-linecap="round"/></g></g>`}
  return s+`</svg>`}

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(400,'בשקט,','#fff',118)}${hl(530,'כדי לא להעיר.',BLUE,118)}
  <div style="position:absolute;left:12px;top:700px;transform:scale(1.1);transform-origin:0 0">${kitchenSVG({t:0,cover:1})}</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'בשקט, כדי לא להעיר.'};

bg(INK,0,E0);
bg('#fff',E0,DUR);

/* ---------- the live kitchen ---------- */
const room=$(`left:12px;top:700px;width:960px;height:680px;transform:scale(1.1);transform-origin:0 0`);let lastR='';
at(room,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const tt=Math.round(t*30)/30;const s=kitchenSVG({t:tt});if(s!==lastR){room.innerHTML=s;lastR=s}}});

/* ---------- "גם לי." ---------- */
const say=$(`left:70px;top:900px;z-index:8;direction:rtl`,
  `<div style="position:relative;background:#fff;border-radius:40px;padding:16px 40px 20px;border:5px solid ${INK}">
    <div class="w" style="font:700 66px/1.1 R;color:${INK};white-space:nowrap">גם לי.</div>
    <div style="position:absolute;width:34px;height:34px;background:#fff;border-right:5px solid ${INK};border-bottom:5px solid ${INK};transform:rotate(45deg);bottom:-20px;left:60px"></div></div>`);
at(say,7.3,E0,{dy:24,s0:.6,sfx:'pop',v:.7,fo:.12});

/* ---------- hook + beats (one line while the prompt is up) ---------- */
caption(400,['על קצות'],COVER_END,P0,{fs:112,c:'#fff',fo:.06,sfx:'swish'});
caption(525,['האצבעות.'],COVER_END,P0,{fs:112,c:BLUE,fo:.06});
caption(400,[`06:31. <span style="color:${BLUE}">המפתחות.</span>`],B1,B2,{fs:104,c:'#fff',fo:.06});
caption(400,[`06:32. <span style="color:${BLUE}">הקומקום.</span>`],B2,B3,{fs:104,c:'#fff',fo:.06,sfx:'swish'});
caption(400,[`06:33. <span style="color:${BLUE}">המקרר.</span>`],B3,B4,{fs:104,c:'#fff',fo:.06,sfx:'swish'});
caption(400,['…והכפית.'],B4,B5,{fs:108,c:'#fff',fo:.06,sfx:'swish'});
caption(400,['כבר ערים.'],7.7,E0,{fs:112,c:'#fff',fo:.06,sfx:'boing'});
caption(530,['מ-06:31.'],8.2,E0,{fs:112,c:BLUE,fo:.06,sfx:'pop2',anim:'stamp'});

/* ---------- sounds of the morning ---------- */
ev(0.45,'whoosh2',.3);
ev(K_DROP,'swish',.5);ev(K_HIT,'thud',1);ev(K_HIT+.08,'pin',1.2);ev(K_HIT+.22,'pin',.8);
ev(KET_A,'whoosh',.8);ev(KET_A+.35,'ding',.7);ev(KET_A+.85,'ding',.6);
ev(FR_OPEN,'swish',.4);BEEPS.forEach(b=>ev(b,'pin',1.1));ev(FR_SHUT,'thud',.5);
CLINKS.forEach(c=>ev(c,'pin',1.3));
ev(YOU_IN,'whoosh2',.4);
ev(E0,'whoosh2',.3);

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:150px;top:0;width:780px;height:220px;border-radius:56px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="font:600 90px/1.05 F;color:${INK};white-space:nowrap">שלחו לשותפים</div><div class="w" style="font:600 90px/1.05 F;color:${BLUE};white-space:nowrap">של הבוקר.</div></div>`;
const pr=$(`left:0;top:528px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr,P0,P1,{dy:40,s0:.85,fo:.15,sfx:'pop2'});
const pr2=$(`left:0;top:820px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr2,E0+.15,DUR,{dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:1.4,text:'שלחו לשותפים של הבוקר.'};

at($(`left:0;top:1800px;width:1080px;text-align:center;font:500 38px/1.2 R;color:${GREY};white-space:nowrap`,'<span class="w">הדמויות והמצבים בדיוניים</span>'),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:YOU_IN,outro:E0};
window.AUDIO={dur:DUR,seed:1061,sections:[[0,B5,'DET',.08,0,1],[B5,DUR,'FC',.09,1,1]],ticks:[0.4,1.4]};
window.STRETCH=1.0;
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
