// Reel H63 (1063) — Roommate moment · style A (illustrated) · unvoiced, loops. Idea L14 cut to one moment:
// the kitchen whiteboard has one row, "קנינו נייר טואלט", and three columns. Two are empty; yours runs off the board
// and down the wall, next to a tower of rolls. Month 4 you stop buying to see what happens: the tower runs out,
// the roommates show up with "נגמר הנייר!" and look at you. A new pack lands and the marker adds one more line. Yours.
// Cover (black): "מי קונה / נייר טואלט?" + the board with your overflowing column, the tower of rolls, you beside it.
// Prompt pill "תייגו את מי / שתמיד קונים." at 1.4 s, returns on the brand ending.
const DUR=10.4;
const COVER_END=0.4,P0=1.4,P1=4.4,B1=1.4,B2=2.9,B3=4.4,B4=6.0,B5=7.6,E0=9.4;
const SCENES=[['a',0,B3],['b',B3,DUR]];
Tt.style.zIndex=50;
const GREY='#8C8C8C',LINEC='#D6DEEA',WALL='#F4F6FA';

/* ---------- small static wordmark, frame 0 until the brand ending (white on black) ---------- */
const smallWM=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
smallWM.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
smallWM.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));
at(smallWM,0,E0,{anim:'none',fo:0});

/* ---------- the story in numbers (demo, drawn only) ---------- */
// lines in your column: [time, count]
const LINES=[];
{let n=46;for(let t=0.45;t<1.4;t+=0.08){n++;LINES.push([t,n])}           // hook: lines keep coming
 for(let t=1.55;t<2.8;t+=0.09){n++;LINES.push([t,n])}                     // month 2
 for(let t=3.9;t<4.38;t+=0.04){n++;LINES.push([t,n])}                     // month 3, after the marker hesitates
 LINES.push([8.15,n+1])}                                                  // month 5: one more. yours.
const N_END=LINES[LINES.length-1][1];
const lineCount=t=>{let n=46;for(const [et,v] of LINES)if(et<=t)n=v;return n};
// rolls in the tower: [time, count]
const ROLLS=[[0.4,6],[0.7,7],[1.1,8],[1.75,11],[3.3,14]];
const R_DOWN0=4.7,R_DOWN1=5.85;                                           // month 4: the tower runs out
const PACK_T=7.75;                                                        // a new pack lands
function rollCount(t){if(t>=PACK_T)return 4;if(t>=R_DOWN0){return Math.max(0,14-Math.floor((t-R_DOWN0)/(R_DOWN1-R_DOWN0)*14.999))}
  let n=6;for(const [rt,v] of ROLLS)if(rt<=t)n=v;return n}
const MONTH=[[0,1],[1.4,2],[2.9,3],[4.4,4],[7.6,5]];
const month=t=>{let m=1;for(const [mt,v] of MONTH)if(mt<=t)m=v;return m};
const HES0=3.05,HES1=3.8;                                                 // the marker goes to נ׳, hesitates, comes back
const RM_IN=6.15;                                                         // roommates arrive

/* ---------- drawing ---------- */
const COLX=[490,300,110];                       // אתם · נ׳ · ד׳ (board coords, RTL)
function tallyRows(n,cx,newest){let s='';
  for(let i=0;i<n;i++){const row=Math.floor(i/10),k=i%10,g=Math.floor(k/5),j=k%5;
    const gx=cx+18-g*78,cy=190+row*52;const c=(newest&&i===n-1)?BLUE:INK;
    s+= j<4?`<line x1="${gx-j*12}" y1="${cy-18}" x2="${gx-j*12}" y2="${cy+18}" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`
           :`<line x1="${gx+8}" y1="${cy+14}" x2="${gx-44}" y2="${cy-14}" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`}
  return s}
function markerAt(x,y,rot){return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot})"><rect x="-13" y="-110" width="26" height="96" rx="9" fill="${BLUE}" stroke="${INK}" stroke-width="5"/><path d="M-9 -14 L0 5 L9 -14Z" fill="${INK}"/><rect x="-13" y="-132" width="26" height="24" rx="6" fill="${INK}"/></g>`}
function boardSVG(t,cv){const n=cv?N_END:lineCount(t);
  let s=`<svg viewBox="0 0 600 440" width="600" height="440" style="overflow:visible;display:block">
   <rect x="6" y="6" width="588" height="428" rx="24" fill="#fff" stroke="${INK}" stroke-width="8"/>
   <text x="300" y="62" text-anchor="middle" font-family="F" font-weight="600" font-size="46" fill="${INK}">קנינו נייר טואלט</text>
   <line x1="30" y1="86" x2="570" y2="86" stroke="${INK}" stroke-width="5"/>
   <rect x="${COLX[0]-88}" y="98" width="176" height="44" rx="14" fill="${SOFT}"/>`;
  ['אתם','נ׳','ד׳'].forEach((nm,j)=>{s+=`<text x="${COLX[j]}" y="134" text-anchor="middle" font-family="F" font-weight="600" font-size="42" fill="${j===0?BLUE:INK}">${nm}</text>`});
  s+=`<line x1="30" y1="150" x2="570" y2="150" stroke="${LINEC}" stroke-width="4"/>
      <line x1="395" y1="98" x2="395" y2="420" stroke="${LINEC}" stroke-width="4"/><line x1="205" y1="98" x2="205" y2="420" stroke="${LINEC}" stroke-width="4"/>`;
  const newest=!cv&&LINES.some(([et])=>t>=et&&t-et<.3);
  s+=tallyRows(n,COLX[0],newest||(!cv&&t>=8.15&&t<E0));
  // the marker
  if(cv){s+=markerAt(150,432,90)}
  else{const last=n-1,row=Math.floor(last/10),k=last%10,g=Math.floor(k/5),j=k%5;
    let mx=COLX[0]+18-g*78-j*12+8,my=190+row*52+28;const drawing=LINES.some(([et])=>t>=et&&t-et<.12);
    if(t>=HES0&&t<HES1+.1){const go=outCubic(clamp((t-HES0)/.3)),back=outCubic(clamp((t-HES1)/.1));
      const hx=COLX[1]+10+Math.sin(t*16)*10,hy=200+Math.sin(t*11)*6;mx=mx+(hx-mx)*go*(1-back);my=my+(hy-my)*go*(1-back)}
    s+=markerAt(mx,my+(drawing?-6:0),205)}
  return s+`</svg>`}
function rollSVG(x,y,k){return `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-36" y="-60" width="72" height="60" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <ellipse cx="0" cy="-60" rx="36" ry="10" fill="#fff" stroke="${INK}" stroke-width="5"/><ellipse cx="0" cy="-60" rx="11" ry="4" fill="${LINEC}" stroke="${INK}" stroke-width="3"/>
  <line x1="-36" y1="-22" x2="36" y2="-22" stroke="${PALE}" stroke-width="4"/></g>`}
const RPOS=[];for(let r=0;r<5;r++)for(let c=0;c<3;c++)RPOS.push([82+c*78-(r%2)*0,736-r*64]);   // 15 spots, bottom first
function panelSVG(t,cv){const T=cv?0:t;
  let s=`<svg viewBox="0 0 960 780" width="960" height="780" style="overflow:visible;display:block">
    <rect x="0" y="0" width="960" height="780" rx="40" fill="${WALL}"/>
    <line x1="20" y1="740" x2="940" y2="740" stroke="${INK}" stroke-width="6"/>`;
  s+=`<g transform="translate(330 30)">${boardSVG(t,cv)}</g>`;
  // the tower of rolls (left)
  const rc=cv?14:rollCount(t);
  for(let i=0;i<rc;i++){const [x,y]=RPOS[i];let dy=0,k=1;
    let born=-9;if(!cv){if(t>=PACK_T)born=PACK_T+i*.06;else{let prev=0;for(const [rt,v] of ROLLS){if(i>=prev&&i<v){born=rt+(i-prev)*.07;break}prev=v}}}
    const a=t-born;if(!cv&&a>=0&&a<.35){dy=-(1-outBack(clamp(a/.35)))*260}
    s+=rollSVG(x,y+4+dy,k)}
  // month 4: the empty tube rolling on the floor
  if(!cv&&t>=R_DOWN1&&t<PACK_T){const a=t-R_DOWN1;const x=160+Math.sin(a*3)*26;
    s+=`<g transform="translate(${x.toFixed(1)} 712) rotate(${(Math.sin(a*3)*60).toFixed(1)})"><circle r="28" fill="#D7B98E" stroke="${INK}" stroke-width="5"/><circle r="12" fill="${WALL}" stroke="${INK}" stroke-width="4"/></g>`}
  // month chip
  s+=`<rect x="30" y="28" width="210" height="72" rx="36" fill="${BLUE}"/><text x="135" y="78" text-anchor="middle" font-family="F" font-weight="600" font-size="44" fill="#fff">חודש ${cv?3:month(t)}</text>`;
  // the roommates (month 4, from the left, where the tower was)
  if(!cv&&t>=RM_IN&&t<PACK_T+1.6){const e=outBack(clamp((t-RM_IN)/.45));const ox=-330+e*330;
    const pleased=t>=8.3;
    s+=`<g transform="translate(${(ox+10).toFixed(1)} 520)">${charSVG({w:160,hair:'curly',shirt:'#fff',eyes:pleased?'closed':'open',brow:pleased?'flat':'up',mouth:pleased?'smile':'flat',look:1})}</g>
        <g transform="translate(${(ox+150).toFixed(1)} 534)">${charSVG({w:148,hair:'long',shirt:INK,eyes:pleased?'closed':'open',brow:pleased?'flat':'sus',mouth:pleased?'smile':'flat',look:1})}</g>`}
  // you (right of the tower, under the board)
  let face;
  if(cv)face={eyes:'narrow',brow:'sus',mouth:'smirk',look:-1,lookY:-1};
  else if(t<B3)face={eyes:'open',brow:'flat',mouth:'flat',look:-1,lookY:-1};
  else if(t<RM_IN+.2)face={eyes:'narrow',brow:'sus',mouth:'smirk',look:-1,lookY:0};
  else if(t<PACK_T)face={eyes:'wide',brow:'up',mouth:'o',sweat:true,look:-1,lookY:0};
  else face={eyes:'closed',brow:'sad',mouth:'flat',look:0,lookY:0};
  const yb=(!cv&&t<B3)?-Math.abs(Math.sin(t*5))*6:0;
  s+=`<g transform="translate(345 ${(470+yb).toFixed(1)})">${charSVG(Object.assign({w:212,hair:'side',shirt:BLUE},face))}</g>`;
  // arms folded (month 4): a blue bar over the chest
  if(!cv&&t>=B3&&t<RM_IN+.2)s+=`<rect x="380" y="688" width="142" height="34" rx="17" fill="${BLUE}" stroke="${INK}" stroke-width="6"/>`;
  return s+`</svg>`}

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const PANEL_CSS=`left:108px;top:760px;width:960px;height:780px;transform:scale(0.9);transform-origin:0 0`;
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  ${hl(400,'מי קונה','#fff',118)}${hl(530,'נייר טואלט?',BLUE,118)}
  <div style="position:absolute;${PANEL_CSS}">${panelSVG(0,1)}</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'מי קונה נייר טואלט?'};

bg(INK,0,E0);
bg('#fff',E0,DUR);

/* ---------- the live scene ---------- */
const roomBox=$(`left:0;top:0;width:1080px;height:1920px`);const room=$(PANEL_CSS,'',roomBox);let lastR='';
at(roomBox,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>{const tt=Math.round(t*30)/30;const s=panelSVG(tt,0);if(s!==lastR){room.innerHTML=s;lastR=s}}});

/* ---------- "נגמר הנייר!" ---------- */
const say=$(`left:150px;top:1010px;z-index:8;direction:rtl`,
  `<div style="position:relative;background:#fff;border-radius:40px;padding:16px 40px 20px;border:5px solid ${INK}">
    <div class="w" style="font:700 64px/1.1 R;color:${INK};white-space:nowrap">נגמר הנייר!</div>
    <div style="position:absolute;width:34px;height:34px;background:#fff;border-right:5px solid ${INK};border-bottom:5px solid ${INK};transform:rotate(45deg);bottom:-20px;right:70px"></div></div>`);
at(say,6.5,PACK_T,{dy:24,s0:.6,sfx:'pop',v:.8,fo:.12});

/* ---------- hook + beats ---------- */
caption(400,['שלושה שותפים.'],COVER_END,P0,{fs:112,c:'#fff',fo:.06,sfx:'swish'});
caption(525,['קונה אחד.'],COVER_END,P0,{fs:112,c:BLUE,fo:.06});
caption(400,[`חודש 2. <span style="color:${BLUE}">שוב אתם.</span>`],B1,B2,{fs:104,c:'#fff',fo:.06});
caption(400,[`חודש 3. <span style="color:${BLUE}">רגע…</span>`],B2,3.85,{fs:104,c:'#fff',fo:.04,sfx:'swish'});
caption(400,[`חודש 3. <span style="color:${BLUE}">שוב אתם.</span>`],3.85,B3,{fs:104,c:'#fff',fo:.06});
caption(400,['חודש 4:'],B3,B4,{fs:108,c:'#fff',fo:.06,sfx:'swish'});
caption(525,['לא קונים.'],B3+.25,B4,{fs:112,c:BLUE,fo:.06,anim:'stamp',sfx:'pop2'});
caption(400,['וכולם'],B4+.5,B5,{fs:108,c:'#fff',fo:.06,sfx:'swish'});
caption(525,['מסתכלים עליכם.'],B4+.75,B5,{fs:112,c:BLUE,fo:.06});
caption(400,['עוד קו.'],B5+.5,E0,{fs:112,c:'#fff',fo:.06,sfx:'swish'});
caption(525,['שלכם.'],8.25,E0,{fs:118,c:BLUE,fo:.06,anim:'stamp',sfx:'boing'});

/* ---------- sounds ---------- */
ev(0.42,'whoosh2',.3);
LINES.forEach(([et],i)=>{if(et<B2?i%2===0:true)ev(et,'pin',et>8?1.3:.9)});
ROLLS.slice(1).forEach(([rt])=>ev(rt+.25,'thud',.6));
ev(HES0,'swish',.4);ev(HES1,'swish',.4);
for(let i=0;i<14;i+=2)ev(R_DOWN0+i*(R_DOWN1-R_DOWN0)/14,'pop',.8);
ev(R_DOWN1,'dun',.8);
ev(RM_IN,'whoosh2',.4);
ev(PACK_T+.2,'thud',1);
ev(E0,'whoosh2',.3);

/* ---------- the prompt (by 3 s) ---------- */
const promptHTML=`<div style="position:absolute;left:150px;top:0;width:780px;height:220px;border-radius:56px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="font:600 90px/1.05 F;color:${INK};white-space:nowrap">תייגו את מי</div><div class="w" style="font:600 90px/1.05 F;color:${BLUE};white-space:nowrap">שתמיד קונים.</div></div>`;
const pr=$(`left:0;top:528px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr,P0,P1,{dy:40,s0:.85,fo:.15,sfx:'pop2'});
const pr2=$(`left:0;top:820px;width:1080px;height:220px;z-index:9`,promptHTML);
at(pr2,E0+.15,DUR,{dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:1.4,text:'תייגו את מי שתמיד קונים.'};

at($(`left:0;top:1800px;width:1080px;text-align:center;font:500 38px/1.2 R;color:${GREY};white-space:nowrap`,'<span class="w">הדמויות והמצבים בדיוניים</span>'),COVER_END,E0,{anim:'none',fo:0});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B5,outro:E0};
window.AUDIO={dur:DUR,seed:1063,sections:[[0,B4,'POP',.08,0,1],[B4,DUR,'DET',.09,1,1]],ticks:[0.4,1.4]};
window.STRETCH=1.0;
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
