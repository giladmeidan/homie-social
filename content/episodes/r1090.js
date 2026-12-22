// Reel H90 (1090) — Pain point · style C · voiced. N12: "סיור שלישי, אותו ״לא מתאים״" (seeker pain: viewings that end at the door). Slot 2026-12-22 13.
// Cover (white): "סיור שלישי. / ״אה, לא מתאים.״" + a line-drawn stairwell with three flat doors: the first two already struck
//   with a blue X, the third open, the resident in the doorway with "״אנחנו ישנים בעשר.״", you beside it sweating.
// Hook: "עוד דלת. / עוד ״לא״." while you go door to door: each opens, says its reason, slams, gets an X
// -> prompt "כמה סיורים עד / ״מתאים״? בתגובות." at 2.7 s; you slump on the step, chip "סיור 3 השבוע"
// -> "בהומי, הסיבות / לפני הסיור." each door flips into a small demo match card with its ✗ reason
//    (אורחים / תאריך כניסה / שעות שינה) -> prompt again + wordmark.
const DUR=11.2;
const COVER_END=0.4,P0=2.7,B3=6.3,WM=10.4;
const SCENES=[['a',0,B3],['b',B3,DUR]];
const GREY='#8C8C8C';
const full=(z,html)=>$(`left:0;top:0;width:1080px;height:1920px;z-index:${z}`,html);
const svg=inner=>`<svg style="position:absolute;left:0;top:0" width="1080" height="1920" viewBox="0 0 1080 1920">${inner}</svg>`;

/* ---------- small static wordmark (frame 0 to the brand ending) ---------- */
const smallWM=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return m};
at(smallWM(),0,WM,{anim:'none',fo:0});

/* ---------- the stairwell: three doors in a row (door 1 on the right) ---------- */
const PX=60,PY=730,PW=960,PH=660,FL=1300;           // panel, floor line
const DW=200,DH=380,DT=FL-DH;                          // door size
const DX=[750,440,130];                                // left x of door 1 (right), 2, 3 (left)
const NUM=['3','5','8'];
const REASON=[['״בלי אורחים,','בסדר?״'],['״נכנסים','רק במרץ.״'],['״אנחנו ישנים','בעשר.״']];
const CHIP=['אורחים','תאריך כניסה','שעות שינה'];
const PCT=['61%','54%','47%'];
const panel=svg(`<rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" rx="40" fill="${SOFT}" stroke="${INK}" stroke-width="6"/>
  <path d="M${PX+3} ${FL} H${PX+PW-3}" stroke="${INK}" stroke-width="6"/>
  <path d="M${PX+3} ${FL+44} H${PX+PW-3}" stroke="${PALE}" stroke-width="5"/>`);
// a door: k = how far it is open (0 closed .. 1 open), x = struck
const doorSVG=(i,k,x)=>{const L=DX[i];const w=DW*(1-.78*k);
  return svg(`<rect x="${L-10}" y="${DT-10}" width="${DW+20}" height="${DH+10}" fill="#fff" stroke="${INK}" stroke-width="6"/>
  <rect x="${L}" y="${DT}" width="${DW}" height="${DH}" fill="${k>0?INK:'#fff'}"/>
  <rect x="${L}" y="${DT}" width="${w}" height="${DH}" fill="#fff" stroke="${INK}" stroke-width="6"/>
  ${k<.5?`<circle cx="${L+w-30}" cy="${DT+DH*.55}" r="10" fill="${INK}"/><rect x="${L+w/2-34}" y="${DT+44}" width="68" height="54" rx="10" fill="#fff" stroke="${INK}" stroke-width="5"/>
  <text x="${L+w/2}" y="${DT+86}" text-anchor="middle" font-family="R" font-weight="700" font-size="40" fill="${INK}">${NUM[i]}</text>`:''}
  <rect x="${L+20}" y="${FL-6}" width="${DW-40}" height="14" rx="6" fill="${PALE}"/>
  ${x>0?`<g transform="translate(${L+DW/2} ${DT+DH/2}) scale(${x})" opacity="${Math.min(1,x)}"><path d="M-70 -70 L70 70 M70 -70 L-70 70" stroke="${BLUE}" stroke-width="26" stroke-linecap="round"/></g>`:''}`)};
const resHTML=(i,o)=>`<div style="position:absolute;left:${DX[i]+DW*.22-6}px;top:${DT+40}px">${charSVG(Object.assign({w:150,hair:['curly','short','long'][i],shirt:'#fff',look:-1},o))}</div>`;
const YW=210;
const youHTML=(x,y,o)=>`<div style="position:absolute;left:${x}px;top:${y}px">${charSVG(Object.assign({w:YW,hair:'side',shirt:BLUE,look:-1},o))}</div>`;
const WORRY={eyes:'wide',brow:'up',mouth:'wavy',sweat:true};
const bubHTML=(i,fs=46)=>{const L=Math.min(Math.max(DX[i]+DW/2-190,PX+16),PX+PW-396);
  return `<div class="w" style="position:absolute;left:${L}px;top:${PY+34}px;width:380px;padding:14px 10px 18px;border-radius:40px 40px ${i===2?'40px 10px':'10px 40px'};background:${INK};color:#fff;border:6px solid #fff;font:700 ${fs}px/1.12 R;direction:rtl;text-align:center;box-sizing:border-box">${REASON[i][0]}<br>${REASON[i][1]}</div>`};

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(392,'סיור שלישי.',INK,124)}${hl(528,'״אה, לא מתאים.״',BLUE,116)}
  ${panel}${doorSVG(0,0,1)}${doorSVG(1,0,1)}${doorSVG(2,1,0)}${resHTML(2,{eyes:'open',mouth:'smile',brow:'flat'})}
  ${youHTML(345,FL-YW*1.12,WORRY)}${bubHTML(2)}`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'סיור שלישי. ״אה, לא מתאים.״'};

bg('#fff',0,DUR);
at(full(1,panel),COVER_END,DUR,{anim:'none',fo:0});

/* ---------- door to door (hook) ---------- */
// T[i] = door i opens; it slams at T[i]+.55 and gets its X (door 3 stays open until 3.0)
const CT=[6.6,6.95,7.3];
const T=[0.5,1.2,1.9],SLAM=[1.05,1.75,3.0];
const doors=[0,1,2].map(i=>{const d=full(3,'');let last='';
  at(d,COVER_END,B3+.3+i*.3,{anim:'none',fo:0,up:(l,t)=>{const op=outCubic(seg(t,T[i],.16))*(1-outCubic(seg(t,SLAM[i],.1)));
    const x=t>=SLAM[i]?outBack(seg(t,SLAM[i]+.05,.22)):0;const s=doorSVG(i,op,x);if(s!==last){d.innerHTML=s;last=s}
    const sh=t>SLAM[i]&&t<SLAM[i]+.2?Math.sin(t*120)*5:0;d.style.transform=`translate(${sh}px,0)`;
    const f=seg(t,B3+i*.3,.3);d.style.opacity=String(1-f)}});return d});
T.forEach((a,i)=>{ev(a,'swish',.5);ev(SLAM[i],'thud',.9);ev(SLAM[i]+.08,'dun',.35)});
// residents peek out while their door is open
[0,1,2].forEach(i=>{const r=full(4,'');let last='';
  at(r,T[i]+.05,SLAM[i],{anim:'none',fo:0,up:(l,t)=>{const s=resHTML(i,{eyes:'open',brow:'flat',mouth:(t-T[i])<.45?'talk':'smile',talk:Math.abs(Math.sin(t*22))});
    if(s!==last){r.innerHTML=s;last=s}r.style.transform=`translate(0,${(1-outCubic(seg(t,T[i]+.05,.2)))*30}px)`}})});
// their reason, in a bubble above the doors
[0,1,2].forEach(i=>at(full(8,bubHTML(i)),T[i]+.12,SLAM[i]+(i===2?.15:0),{dy:20,s0:.7,fo:.08,sfx:'msg',v:.5}));
// you: walk from door 1 to 2 to 3, then slump on the step
const YB=FL-YW*1.12;
const youX=t=>{const p=[[0,880],[.5,860],[1.05,860],[1.25,560],[1.75,560],[1.95,345],[99,345]];
  for(let j=1;j<p.length;j++)if(t<p[j][0]){const k=inOut(seg(t,p[j-1][0],p[j][0]-p[j-1][0]));return p[j-1][1]+(p[j][1]-p[j-1][1])*k}return 345};
const you=full(5,'');let youLast='';
at(you,COVER_END,DUR,{anim:'none',fo:0,up:(l,t)=>{let o,x=youX(t),y=YB,rot=0;
  if(t<3.05)o=Object.assign({},t>T[0]+.1?WORRY:{eyes:'open',brow:'flat',mouth:'smile'},{look:-1});
  else if(t<B3+.4)o={eyes:(t%1.6)<.12?'shut':'closed',brow:'sad',mouth:'frown',sweat:true};
  else o={eyes:(t%1.9)<.1?'shut':'open',brow:'flat',mouth:t>8.2?'grin':'smile',look:-1};
  if(t>=3.05){const k=inOut(seg(t,3.05,.35))*(1-inOut(seg(t,B3+.2,.35)));y=YB+k*38;x=345+k*20;rot=-k*4}
  const walking=(t>1.05&&t<1.25)||(t>1.75&&t<1.95)||(t>0.4&&t<0.5);const bob=walking?Math.abs(Math.sin(t*24))*-10:0;
  const s=youHTML(0,0,o);if(s!==youLast){you.innerHTML=s;youLast=s}
  you.style.transform=`translate(${x}px,${y+bob}px) rotate(${rot}deg)`;you.style.opacity=String(1-seg(t,CT[0]-.1,.2)+seg(t,WM,.2))}});
// chip: third viewing this week
at(full(9,`<div class="w" style="position:absolute;left:640px;top:${FL+12}px;height:66px;padding:0 30px;border-radius:33px;background:${INK};color:#fff;font:700 40px/66px R;direction:rtl;white-space:nowrap">סיור 3 השבוע</div>`),3.3,B3+.2,{dy:20,s0:.7,fo:.12,sfx:'pop'});

/* ---------- hook, then the prompt takes its place (by 3 s) ---------- */
caption(392,['עוד דלת.','עוד ״לא״.'],COVER_END,P0,{say:'עוד דלת, עוד לא.',fs:128,cols:[INK,BLUE],fo:.1,sfx:''});
const promptHTML=`<div style="position:absolute;left:70px;top:0;width:940px;height:262px;border-radius:60px;background:${INK};display:flex;align-items:center;justify-content:center">
  <div class="w" style="font:600 90px/1.14 F;color:#fff;text-align:center;direction:rtl;white-space:nowrap">כמה סיורים עד<br>״מתאים״? <span style="color:${NAMEC}">בתגובות.</span></div></div>`;
at($(`left:0;top:404px;width:1080px;height:262px;z-index:9`,promptHTML),P0,B3,{say:'כמה סיורים עד שמתאים?',dy:40,s0:.85,fo:.12,sfx:'pop2'});
window.PROMPT={t:2.7,text:'כמה סיורים עד ״מתאים״? בתגובות.'};

/* ---------- payoff: each door turns into its match card ---------- */
caption(386,['בהומי, הסיבות','לפני הסיור.'],B3,WM,{say:'בהומי, הסיבות לפני הסיור.',fs:120,cols:[INK,BLUE],fo:.1,sfx:'whoosh2'});
const cardHTML=i=>`<div style="position:absolute;left:${DX[i]-14}px;top:${DT-30}px;width:${DW+28}px;height:${DH+20}px;border-radius:34px;background:#fff;border:6px solid ${INK};box-sizing:border-box;direction:rtl">
  <div class="w" style="position:absolute;left:0;top:22px;width:100%;text-align:center;font:500 30px/1.15 R;color:${MUTED}">חדר · דירה ${NUM[i]}</div>
  <div class="w" style="position:absolute;left:0;top:70px;width:100%;text-align:center;font:700 84px/1 R;color:${INK}">${PCT[i]}</div>
  <div class="w" style="position:absolute;left:0;top:162px;width:100%;text-align:center;font:500 28px/1.1 R;color:${MUTED}">התאמה</div>
  <div style="position:absolute;left:12px;top:214px;width:${DW+4-24}px;height:72px;border-radius:20px;background:${SOFT};font:700 30px/72px R;color:${MUTED};text-align:center">✓ תקציב</div>
  <div class="w" style="position:absolute;left:12px;top:298px;width:${DW+4-24}px;height:72px;border-radius:20px;background:${BLUE};font:700 ${i===1?27:30}px/72px R;color:#fff;text-align:center;white-space:nowrap">✗ ${CHIP[i]}</div></div>`;
[0,1,2].forEach(i=>{const c=full(6,cardHTML(i));c.style.transformOrigin=`${DX[i]+DW/2}px ${DT+DH/2}px`;
  at(c,CT[i],WM,{anim:'none',fo:.12,up:(l,t)=>{const k=outBack(seg(t,CT[i],.3));c.style.transform=`scaleX(${Math.max(.02,k)})`}});ev(CT[i],'ding',.9+i*.15)});
at($(`left:0;top:668px;width:1080px;text-align:center;z-index:9`,`<div class="w" style="font:700 52px/1.1 R;color:${INK}">רואים את זה לפני שנוסעים.</div>`),8.0,WM,{anim:'up',dy:20,fo:.1,sfx:'pop'});

/* ---------- prompt again + brand ending ---------- */
at($(`left:0;top:404px;width:1080px;height:262px;z-index:9`,promptHTML),WM,DUR,{anim:'up',dy:30,fo:0,sfx:'pop2',v:.6});
wordmark(WM,DUR);

/* ---------- footnote ---------- */
at($(`left:0;top:1440px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${MUTED}">הדמויות והמצבים בדיוניים. נתוני הדגמה.</div>`),COVER_END,DUR,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B3,outro:WM};
window.AUDIO={dur:DUR,seed:1090,sections:[[0,B3,'DET',.24,1,1],[B3,DUR,'FC',.28,1,0]],ticks:[0.4,2.7]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
