// Reel H108 (1108) — Pain point · style C · voiced. N13: "30 פניות, אפס תשובות" (seeker pain: applying to every listing into the void). Slot 2026-12-31 13.
// Cover (white): "30 פניות. / אפס תשובות." + a wall of 30 small listing cards, every one stamped with a blue ✓ (sent), counter chip "נשלחו · 30".
// Hook: "פנייה / לכל מודעה." while the stamps cascade card by card and the counter runs 0 -> 30 (the stamping cascade; new pattern)
// -> prompt "כמה שלחתם עד / תשובה? בתגובות." at 2.6 s; one card gets "נקרא", the others fade grey (silence)
// -> zoom on one listing: grey envelopes rain onto it and bury your blue one: "שלכם, / בתחתית הערימה."
// -> "בהומי? / רואים כמה הגישו." one small demo list (41 / 3 / 17 already applied), a tap on the 3 -> "נשלח ✓" -> prompt again + wordmark.
const DUR=11.7;
const COVER_END=0.4,P0=2.6,READ=3.3,PILE=4.4,B3=7.0,WM=10.8;
const SCENES=[['a',0,PILE],['b',PILE,B3],['c',B3,DUR]];
const full=(z,html)=>$(`left:0;top:0;width:1080px;height:1920px;z-index:${z}`,html);

/* ---------- small static wordmark (frame 0 to the brand ending) ---------- */
const smallWM=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return m};
at(smallWM(),0,WM,{anim:'none',fo:0});

/* ---------- the wall of 30 listings ---------- */
const GX=90,GY=690,COLS=5,ROWS=6,CWD=164,CHT=92,GAPX=20,GAPY=17;
const N=COLS*ROWS,READI=12;
const STAMP=i=>0.5+i*0.055;                              // stamp i lands (cascade 0.5 -> 2.1 s)
const cardPos=i=>{const r=Math.floor(i/COLS),c=i%COLS;return [GX+(COLS-1-c)*(CWD+GAPX),GY+r*(CHT+GAPY)]};  // RTL: first card top right
const miniCard=(i,t,o)=>{const [x,y]=cardPos(i);
  const s=o.cover?1:outBack(seg(t,STAMP(i),.18));
  const grey=o.cover?0:seg(t,READ+.5+((i*7)%N)*.012,.5)*(i===READI?0:1);   // after "נקרא": the other ticks fade to grey (silence)
  const tc=grey>0?`rgba(37,99,235,${(1-grey*.7).toFixed(3)})`:BLUE;
  let h=`<div style="position:absolute;left:${x}px;top:${y}px;width:${CWD}px;height:${CHT}px;border-radius:18px;background:#fff;border:5px solid ${INK};box-sizing:border-box">
    <div style="position:absolute;right:10px;top:10px;width:62px;height:62px;border-radius:10px;background:${SOFT}">
      <svg width="62" height="62" viewBox="0 0 62 62"><path d="M14 42 L14 28 L31 16 L48 28 L48 42Z" fill="none" stroke="${PALE}" stroke-width="5" stroke-linejoin="round"/></svg></div>
    <div style="position:absolute;right:84px;top:20px;width:56px;height:10px;border-radius:5px;background:${PALE}"></div>
    <div style="position:absolute;right:84px;top:42px;width:38px;height:10px;border-radius:5px;background:${PALE}"></div></div>`;
  if(s>0&&(o.cover||t>=STAMP(i)))h+=`<div style="position:absolute;left:${x-12}px;top:${y-14}px;width:50px;height:50px;border-radius:25px;background:${tc};transform:scale(${s.toFixed(3)})">
    <svg width="50" height="50" viewBox="0 0 50 50"><path d="M14 26 L22 34 L37 17" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
  return h};
const counterHTML=n=>`<div style="position:absolute;left:390px;top:1352px;width:300px;height:64px;border-radius:32px;background:${INK};color:#fff;text-align:center;font:700 40px/64px R;direction:rtl" class="w">נשלחו · ${n}</div>`;
const gridHTML=(t,o={})=>{let h='';for(let i=0;i<N;i++)h+=miniCard(i,t,o);
  // "נקרא" on one card
  if(!o.cover&&t>=READ){const [x,y]=cardPos(READI);const k=outBack(seg(t,READ,.25));
    h+=`<div style="position:absolute;left:${x-20}px;top:${y+CHT-30}px;width:${CWD+40}px;height:58px;border-radius:29px;background:${BLUE};color:#fff;text-align:center;font:700 36px/58px R;transform:scale(${k.toFixed(3)})" class="w">נקרא ✓✓</div>`}
  const n=o.cover?N:Math.min(N,Math.max(0,Math.floor((t-0.5)/0.055)+1));
  h+=counterHTML(t<0.5&&!o.cover?0:n);return h};

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(392,'30 פניות.',INK,124)}${hl(530,'אפס תשובות.',BLUE,124)}
  ${gridHTML(3,{cover:true})}`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'30 פניות. אפס תשובות.'};

bg('#fff',0,DUR);

/* ---------- the wall: stamps cascade, then silence ---------- */
const gr=full(3,'');let grLast='';
at(gr,COVER_END,PILE+.45,{anim:'none',fo:0,up:(l,t)=>{const s=gridHTML(t);if(s!==grLast){gr.innerHTML=s;grLast=s}
  const out=inOut(seg(t,PILE,.4));gr.style.transform=`scale(${1-out*.25})`;gr.style.transformOrigin='540px 1000px';gr.style.opacity=String(1-out)}});
for(let i=0;i<N;i+=3)ev(STAMP(i),'pin',.35);
ev(READ,'msg',.6);ev(READ+.6,'dun',.35);

/* ---------- hook, then the prompt takes its place (by 3 s) ---------- */
caption(392,['פנייה','לכל מודעה.'],COVER_END,P0,{say:'פנייה לכל מודעה.',fs:124,cols:[INK,BLUE],fo:.1,sfx:''});
const promptHTML=`<div style="position:absolute;left:60px;top:0;width:960px;height:262px;border-radius:60px;background:${INK};display:flex;align-items:center;justify-content:center">
  <div class="w" style="font:600 90px/1.14 F;color:#fff;text-align:center;direction:rtl;white-space:nowrap">כמה שלחתם עד<br>תשובה? <span style="color:${NAMEC}">בתגובות.</span></div></div>`;
at($(`left:0;top:404px;width:1080px;height:262px;z-index:9`,promptHTML),P0,B3,{say:'כמה שלחתם?',dy:40,s0:.85,fo:.12,sfx:'pop2'});
window.PROMPT={t:2.6,text:'כמה שלחתם עד תשובה? בתגובות.'};

/* ---------- the pile: your blue envelope buried under everyone else's ---------- */
const BX=240,BY=740,BW=600,BH=420;
const ENV=[[0,0,-4],[140,6,5],[290,-2,-3],[60,-60,7],[210,-66,-6],[350,-58,4],[20,-122,-8],[160,-128,3],[300,-120,-5],[90,-186,6],[240,-190,-4],[170,-250,2]];
const ENVT=i=>PILE+.55+i*.12;
const envSVG=(c,st)=>`<svg width="170" height="108" viewBox="0 0 170 108"><rect x="4" y="4" width="162" height="100" rx="12" fill="${c}" stroke="${st}" stroke-width="6"/><path d="M8 10 L85 62 L162 10" fill="none" stroke="${st}" stroke-width="6" stroke-linejoin="round"/></svg>`;
const pileHTML=t=>{const k=outBack(seg(t,PILE+.1,.35));
  let h=`<div style="position:absolute;left:${BX}px;top:${BY}px;width:${BW}px;height:${BH}px;border-radius:40px;background:#fff;border:7px solid ${INK};box-sizing:border-box;transform:scale(${(.6+.4*k).toFixed(3)});opacity:${Math.min(1,seg(t,PILE+.1,.15)).toFixed(3)}">
    <div style="position:absolute;right:30px;top:30px;width:200px;height:150px;border-radius:22px;background:${SOFT}">
      <svg width="200" height="150" viewBox="0 0 200 150"><path d="M56 112 L56 70 L100 40 L144 70 L144 112Z" fill="none" stroke="${PALE}" stroke-width="9" stroke-linejoin="round"/></svg></div>
    <div class="w" style="position:absolute;right:256px;top:44px;font:700 46px/1.1 R;color:${INK};direction:rtl">חדר · דוגמה</div>
    <div style="position:absolute;right:256px;top:112px;width:240px;height:16px;border-radius:8px;background:${PALE}"></div>
    <div style="position:absolute;right:256px;top:146px;width:160px;height:16px;border-radius:8px;background:${PALE}"></div></div>`;
  // yours first (blue), then the grey ones fall on top
  const base=BY+BH-150;
  const yk=outBack(seg(t,PILE+.35,.3));
  if(t>=PILE+.35)h+=`<div style="position:absolute;left:${BX+215}px;top:${(base-(1-yk)*500).toFixed(1)}px;transform:rotate(-2deg)">${envSVG(BLUE,BL2)}</div>`;
  ENV.forEach((e,i)=>{const a=ENVT(i);if(t<a)return;const p=outCubic(seg(t,a,.28));
    h+=`<div style="position:absolute;left:${BX+e[0]}px;top:${(base+e[1]*.5-40-(1-p)*380).toFixed(1)}px;opacity:${Math.min(1,p*2.5).toFixed(3)};transform:rotate(${e[2]}deg)">${envSVG('#fff',MUTED)}</div>`});
  return h};
const pl=full(5,'');let plLast='';
at(pl,PILE,B3+.4,{anim:'none',fo:0,up:(l,t)=>{const s=pileHTML(t);if(s!==plLast){pl.innerHTML=s;plLast=s}
  const out=inOut(seg(t,B3,.35));pl.style.transform=`translate(0,${out*260}px)`;pl.style.opacity=String(1-out)}});
ev(PILE+.35,'swish',.5);ENV.forEach((e,i)=>{if(i%2===0)ev(ENVT(i)+.2,'pop',.3)});ev(ENVT(ENV.length-1)+.25,'thud',.8);
caption(1225,['שלכם,','בתחתית הערימה.'],PILE+.2,B3,{say:'ושלכם? בתחתית.',fs:88,cols:[INK,BLUE],fo:.12,sfx:''});

/* ---------- payoff: see how many already applied ---------- */
caption(392,['בהומי?','רואים כמה הגישו.'],B3,WM,{say:'בהומי, רואים כמה הגישו.',fs:116,cols:[INK,BLUE],fo:.1,sfx:'whoosh2'});
const LX=110,LY=760,LW=860,LH=560,RH=140;
const LIST=[['חדר · דוגמה א׳',41],['חדר · דוגמה ב׳',3],['חדר · דוגמה ג׳',17]];
const TAP=B3+1.7;
const listHTML=t=>{const cnt=outCubic(seg(t,B3+.4,.7));
  return `<div style="position:absolute;left:${LX}px;top:${LY}px;width:${LW}px;height:${LH}px;border-radius:44px;background:#fff;border:7px solid ${INK};box-sizing:border-box;direction:rtl">
  <div class="w" style="position:absolute;left:0;top:30px;width:100%;text-align:center;font:500 40px/1.1 R;color:${MUTED}">כבר הגישו</div>
  ${LIST.map((r,i)=>{const on=i===1&&t>=TAP;const k=on?(1+.06*Math.sin(Math.PI*seg(t,TAP,.3))):1;const y=100+i*(RH+14);
    return `<div style="position:absolute;right:30px;top:${y}px;width:${LW-74}px;height:${RH}px;border-radius:30px;background:${on?BLUE:SOFT};transform:scale(${k.toFixed(3)})">
      <div style="position:absolute;right:20px;top:20px;width:100px;height:100px;border-radius:18px;background:${on?'#fff':PALE}"></div>
      <div class="w" style="position:absolute;right:146px;top:${on&&t>=TAP+.4?22:46}px;font:700 42px/1.1 R;color:${on?'#fff':INK}">${r[0]}</div>
      ${on&&t>=TAP+.4?`<div class="w" style="position:absolute;right:146px;top:80px;font:700 36px/1.1 R;color:#fff;opacity:${seg(t,TAP+.4,.2).toFixed(3)}">נשלח ✓</div>`:''}
      <div class="w" style="position:absolute;left:22px;top:28px;width:150px;height:84px;border-radius:42px;background:${on?'#fff':INK};color:${on?BLUE:'#fff'};text-align:center;font:700 50px/84px R;direction:ltr">${Math.round(r[1]*cnt)}</div></div>`}).join('')}</div>`};
const ls=full(6,'');let lsLast='';
at(ls,B3,WM,{anim:'none',fo:.12,up:(l,t)=>{const s=listHTML(t);if(s!==lsLast){ls.innerHTML=s;lsLast=s}
  const k=outBack(seg(t,B3+.1,.35));ls.style.transform=`translate(0,${(1-k)*300}px)`;ls.style.opacity=String(Math.min(1,seg(t,B3+.1,.15)))}});
// the finger tap on the row with 3
const fing=full(7,`<svg style="position:absolute;left:0;top:0" width="1080" height="1920"><circle cx="0" cy="0" r="34" fill="${INK}" opacity=".85"/></svg>`);
at(fing,B3+1.2,TAP+.45,{anim:'none',fo:0,up:(l,t)=>{const c=fing.querySelector('circle');const p=outCubic(seg(t,B3+1.2,.4));
  const x=LX+300,y=LY+100+(RH+14)+RH/2;c.setAttribute('cx',(x+(1-p)*140).toFixed(1));c.setAttribute('cy',(y+(1-p)*260).toFixed(1));
  c.setAttribute('r',t>=TAP&&t<TAP+.15?'28':'34');fing.style.opacity=String(1-seg(t,TAP+.25,.2))}});
ev(B3+.4,'swish',.4);ev(TAP,'ding',.9);ev(TAP+.4,'pop2',.6);

/* ---------- prompt again + brand ending ---------- */
at($(`left:0;top:404px;width:1080px;height:262px;z-index:9`,promptHTML),WM,DUR,{anim:'up',dy:30,fo:0,sfx:'pop2',v:.6});
wordmark(WM,DUR);

/* ---------- footnote ---------- */
at($(`left:0;top:1450px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${MUTED}">הדמויות והמצבים בדיוניים. נתוני הדגמה.</div>`),COVER_END,WM,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B3,outro:WM};
window.AUDIO={dur:DUR,seed:1108,sections:[[0,P0,'FC',.17,0,1],[P0,B3,'MIN',.16,1,0],[B3,DUR,'POP',.21,1,1]],ticks:[0.4,2.6]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
