// Reel H102 (1102) — Pick one · style C (clean editorial: a line-drawn landing on white, thin lines, lots of space) · voiced. C39: where is the spare key kept?
// Slot "2026-12-28 13" (Monday 13:00 → Pick one).
// Cover (white): "המפתח הרזרבי. / איפה הוא?" + the landing outside the flat drawn in line: your door with the one key in the lock, the doormat,
//   a plant, the neighbours' door across, a phone; four blue numbered circles already on the spots and four numbered chips
//   (1 אצל השכנים / 2 מתחת לשטיח / 3 אצל בעלי הדירה / 4 אין רזרבי), the spare key hanging on its string between the doors.
// Hook "בכל בית / במקום אחר.": the spare key swings on its string like a pendulum between the doors (new pattern: the pendulum)
//   -> prompt pill "איפה אצלכם? מספר." at 2.7 s, on screen to the brand ending -> one dry beat per answer -> wordmark ending.
// No lockouts, no break-ins, no real numbers; the word for keys is never spoken (H59).
const DUR=13.6;
const COVER_END=0.4,P0=2.7,B0=4.9,E0=12.9;
const BT=[B0,6.8,8.7,11.15,E0];
const SCENES=[['a',0,B0],['b',B0,DUR]];
Tt.style.zIndex=50;

/* ---------- small static wordmark, frame 0 until the brand ending ---------- */
const wm=$(`left:0;top:282px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
wm.querySelector('svg').style.cssText='width:200px;height:auto;display:block';
at(wm,0,E0,{anim:'none',fo:0});

/* ---------- the landing outside the flat (900 x 396) ---------- */
const PX=90,PY=726,PW=900,PH=396,FL=330;
const PIV=[560,0],LEN=196;                 // the spare key's string
const SPOT=[[730,128],[390,356],[96,92],[455,150]];   // where the four number circles sit (panel coords)
const keySVG=(c)=>`<circle cx="0" cy="0" r="13" fill="none" stroke="${c}" stroke-width="7"/><path d="M0 13 V52 M0 38 H12 M0 48 H10" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`;
const landSVG=`
  <rect width="${PW}" height="${PH}" fill="#fff"/>
  <rect y="${FL}" width="${PW}" height="${PH-FL}" fill="${SOFT}"/><path d="M0 ${FL} H${PW}" stroke="${INK}" stroke-width="6"/>
  <!-- the phone (landlord), floating, dashed outline = far away -->
  <g class="ph"><rect x="40" y="96" width="112" height="190" rx="20" fill="#fff" stroke="${INK}" stroke-width="6"/>
    <rect x="54" y="122" width="84" height="132" rx="6" fill="${SOFT}"/>
    <circle cx="96" cy="160" r="17" fill="none" stroke="${INK}" stroke-width="4"/><path d="M70 202 H122 M78 220 H114" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M84 270 H108" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g>
  <g class="ring" opacity="0"><path d="M168 130 Q184 160 168 190 M186 116 Q210 160 186 204" stroke="${BLUE}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M24 130 Q8 160 24 190 M6 116 Q-18 160 6 204" stroke="${BLUE}" stroke-width="6" fill="none" stroke-linecap="round"/></g>
  <g class="moon" opacity="0"><path d="M150 40 A26 26 0 1 0 176 78 A20 20 0 1 1 150 40Z" fill="${INK}"/></g>
  <!-- plant -->
  <path d="M206 ${FL} L214 278 H254 L262 ${FL}Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M234 278 Q222 236 200 226 M234 278 Q240 230 262 214 M234 278 Q232 246 236 212" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <!-- your door -->
  <rect x="292" y="44" width="196" height="${FL-44}" fill="#fff" stroke="${INK}" stroke-width="7"/>
  <rect x="312" y="66" width="156" height="104" rx="4" fill="none" stroke="${INK}" stroke-width="3" opacity=".45"/>
  <rect x="312" y="190" width="156" height="118" rx="4" fill="none" stroke="${INK}" stroke-width="3" opacity=".45"/>
  <circle cx="455" cy="196" r="9" fill="${INK}"/>
  <g class="lock"><circle class="glow" cx="455" cy="232" r="26" fill="${BLUE}" opacity="0"/>
    <g transform="translate(455 232) rotate(90)"><circle cx="0" cy="0" r="9" fill="none" stroke="${INK}" stroke-width="5"/><path d="M0 9 V30" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g></g>
  <!-- the doormat (lifts at one corner) -->
  <g class="mat"><path d="M268 372 L284 340 H496 L512 372Z" fill="${INK}"/><path d="M300 356 H480" stroke="#fff" stroke-width="3" stroke-dasharray="10 10" opacity=".6"/></g>
  <g class="under" opacity="0"><g transform="translate(468 352) rotate(-90) scale(.55)">${keySVG(BLUE)}</g></g>
  <g class="box" opacity="0"><rect x="530" y="282" width="78" height="48" rx="4" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M569 282 V330 M530 298 H608" stroke="${BLUE}" stroke-width="5"/></g>
  <!-- the neighbours' door across -->
  <rect x="640" y="44" width="186" height="${FL-44}" fill="${INK}" stroke="${INK}" stroke-width="7"/>
  <g class="ndoor"><rect x="640" y="44" width="186" height="${FL-44}" fill="${SOFT}" stroke="${INK}" stroke-width="7"/><circle cx="664" cy="196" r="9" fill="${INK}"/></g>
  <g class="suit" opacity="0"><rect x="836" y="236" width="56" height="94" rx="10" fill="${BLUE}" stroke="${INK}" stroke-width="5"/>
    <path d="M852 236 V222 H876 V236" stroke="${INK}" stroke-width="5" fill="none"/><path d="M846 260 H882" stroke="#fff" stroke-width="4"/></g>
  <!-- the spare key on its string -->
  <g class="pend"><path d="M${PIV[0]} ${PIV[1]} V${LEN-22}" stroke="${INK}" stroke-width="3"/>
    <g transform="translate(${PIV[0]} ${LEN})"><rect x="-34" y="-30" width="68" height="40" rx="10" fill="${BLUE}" stroke="${INK}" stroke-width="4"/><circle cx="0" cy="-20" r="5" fill="#fff" stroke="${INK}" stroke-width="3"/>
      <g transform="translate(0 30)">${keySVG(INK)}</g></g></g>
  <!-- the number circles -->
  ${SPOT.map(([x,y],i)=>`<g class="sp s${i}" transform="translate(${x} ${y})"><circle r="29" fill="${BLUE}" stroke="#fff" stroke-width="5"/><text y="12" text-anchor="middle" font-family="R" font-weight="700" font-size="36" fill="#fff">${i+1}</text></g>`).join('')}`;

/* ---------- four numbered chips, RTL ---------- */
const CW=436,CHH=94,COLX=[554,90],ROWY=[1142,1246];
const OPTS=[
  {n:'1',label:'אצל השכנים',    l1:'אצל השכנים.',    fs:128,sub:'עד שהם בחו״ל.',          say:'אצל השכנים.'},
  {n:'2',label:'מתחת לשטיח',   l1:'מתחת לשטיח.',   fs:128,sub:'כולם יודעים. גם השליח.',  say:'מתחת לשטיח.'},
  {n:'3',label:'אצל בעלי הדירה',l1:'אצל בעלי הדירה.',fs:112,sub:'עונים מחר בבוקר.',        say:'אצל בעלי הדירה.'},
  {n:'4',label:'אין רזרבי',    l1:'אין רזרבי.',    fs:128,sub:'רק אחד. לא שוכחים.',      say:'אין רזרבי.'}];
const chipHTML=(o,i)=>`<div class="c${i}" style="position:absolute;left:${COLX[i%2]}px;top:${ROWY[i>>1]}px;width:${CW}px;height:${CHH}px;border-radius:47px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;gap:16px;padding:0 15px;direction:rtl">
   <div class="nb" style="width:62px;height:62px;border-radius:50%;background:${BLUE};color:#fff;text-align:center;font:700 42px/62px R;flex:none">${o.n}</div><div class="lb w" style="font:700 ${i===2?40:46}px/1 R;color:${INK};white-space:nowrap">${o.label}</div></div>`;
const sceneHTML=()=>`<div style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px;border-radius:32px;overflow:hidden;background:#fff;box-shadow:0 0 0 6px ${INK}">
   <svg style="position:absolute;left:0;top:0" width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}">${landSVG}</svg></div>`+OPTS.map(chipHTML).join('');

const ease=x=>1-Math.pow(1-clamp(x),3);
function animate(root,t,act,cover){
  const q=s=>root.querySelector(s);const l=act>=0?t-BT[act]:0;const pre=act<0;
  /* the pendulum: swings from the first frame after the cover, slows during the beats */
  let ang=0,po=1;
  if(!cover){const amp=pre?30:8;ang=amp*Math.sin((t-COVER_END)*3.4)}
  if(act===0){po=0}                                   // the spare went next door
  else if(act===1||act===2){po=0}
  else if(act===3){po=1-ease(seg(l,.2,.4))}           // no spare at all: the string fades out
  const pend=q('.pend');pend.setAttribute('transform',`rotate(${ang.toFixed(2)} ${PIV[0]} ${PIV[1]})`);pend.setAttribute('opacity',po);
  /* beat 0: the neighbours' door opens a crack, a suitcase appears */
  const nd=q('.ndoor');const op=act===0?Math.sin(Math.PI*seg(l,.15,.9))*.32:0;
  nd.setAttribute('transform',`translate(${826*op} 0) scale(${1-op} 1)`);
  q('.suit').setAttribute('opacity',act===0&&l>.75?1:0);
  q('.suit').setAttribute('transform',act===0?`translate(0 ${(1-outBack(seg(l,.75,.3)))*-40})`:'');
  /* beat 1: the mat lifts at its right corner, the key underneath, then a parcel lands */
  const lift=act===1?Math.sin(Math.PI*seg(l,.1,1.2))*-14:0;
  q('.mat').setAttribute('transform',`rotate(${lift.toFixed(2)} 268 372)`);
  q('.under').setAttribute('opacity',act===1&&l>.2&&l<1.3?1:0);
  q('.box').setAttribute('opacity',act===1&&l>.85?1:0);
  q('.box').setAttribute('transform',act===1?`translate(0 ${(1-outBack(seg(l,.85,.3)))*-90})`:'');
  /* beat 2: the phone rings and rings, then night */
  const ringing=act===2&&l>.1&&l<1.5;
  q('.ph').setAttribute('transform',ringing?`rotate(${(Math.sin(l*48)*4).toFixed(2)} 96 190)`:'');
  q('.ring').setAttribute('opacity',ringing&&Math.floor(l*6)%2===0?1:0);
  q('.moon').setAttribute('opacity',act===2&&l>1.4?1:0);
  /* beat 3: the one key in the lock glows */
  q('.glow').setAttribute('opacity',act===3?(.35+.25*Math.sin(l*9))*seg(l,.4,.3):0);
  /* number circles */
  SPOT.forEach((s,i)=>{const g=q('.s'+i),on=act===i,k=on?outBack(seg(l,0,.3)):0;
    g.setAttribute('transform',`translate(${s[0]} ${s[1]}) scale(${1+.25*k})`);g.setAttribute('opacity',pre||on?1:.25)});
  /* chips */
  let hi=-1;if(!cover&&pre&&t>=P0&&t<B0)hi=Math.floor((t-P0)/.45)%4;
  OPTS.forEach((o,i)=>{const c=q('.c'+i),on=act===i,k=on?outBack(seg(l,0,.3)):0;
    c.style.transform=`scale(${1+.07*k+(hi===i?.04:0)})`;c.style.opacity=pre||on?1:.32;c.style.zIndex=on?2:1;
    c.style.background=on?BLUE:'#fff';c.style.borderColor=on||hi===i?BLUE:INK;c.querySelector('.lb').style.color=on?'#fff':INK;const nb=c.querySelector('.nb');nb.style.background=on?'#fff':BLUE;nb.style.color=on?BLUE:'#fff'});
}
const actAt=t=>{if(t<B0||t>=E0)return -1;for(let i=0;i<4;i++)if(t<BT[i+1])return i;return -1};

/* ---------- COVER (white): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(392,'המפתח הרזרבי.',INK,112)}${hl(512,'איפה הוא?',BLUE,112)}${sceneHTML()}`);
animate(cov,0,-1,true);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'המפתח הרזרבי. איפה הוא?'};

bg('#fff',0,DUR);

/* ---------- the live scene ---------- */
const scene=$(`left:0;top:0;width:1080px;height:1920px`,sceneHTML());
at(scene,COVER_END,E0,{anim:'none',fo:0,up:(l,t)=>animate(scene,t,actAt(t),false)});
[0.95,1.87,2.8,3.72].forEach(x=>ev(x,'swish',.3));
ev(BT[0]+.2,'whoosh',.4);ev(BT[0]+.8,'pop',.35);
ev(BT[1]+.15,'swish',.4);ev(BT[1]+.9,'thud',.45);
[0,1,2].forEach(j=>ev(BT[2]+.15+j*.45,'ding',.3));ev(BT[2]+1.45,'pin',.4);
ev(BT[3]+.25,'whoosh2',.35);ev(BT[3]+.6,'ding',.4);

/* ---------- hook ---------- */
caption(408,['בכל בית','במקום אחר.'],COVER_END,B0,{say:'בכל בית אחרת.',fs:118,cols:[INK,BLUE],fo:.1,v:.5});

/* ---------- the prompt (by 3 s), stays to the brand ending ---------- */
const pr=$(`left:0;top:1358px;width:1080px;height:130px;z-index:9`,`<div style="position:absolute;left:60px;top:0;width:960px;height:130px;border-radius:65px;background:${BLUE};display:flex;align-items:center;justify-content:center;direction:rtl">
  <div class="w" style="display:flex;direction:rtl;gap:22px;font:600 92px/1 F;color:#fff"><div>איפה אצלכם?</div><div style="color:${PALE}">מספר.</div></div></div>`);
at(pr,P0,E0,{say:'ואצלכם, איפה?',dy:40,s0:.85,fo:.15,sfx:'pop2',
  up:(l,t)=>{const k=t>=BT[3]?Math.sin(clamp((t-BT[3]-1.1)/.4)*Math.PI)*.05:0;if(l>.4)pr.style.transform=`scale(${1+k})`}});
window.PROMPT={t:2.7,text:'איפה אצלכם? מספר.'};

/* ---------- one beat per answer ---------- */
OPTS.forEach((o,i)=>{const a=BT[i],b=BT[i+1];
  caption(420,[o.l1],a+.05,b,{say:o.say,fs:o.fs,c:INK,fo:.08,sfx:i?'pop2':'pop',v:.6});
  at($(`left:0;top:578px;width:1080px;text-align:center;font:500 62px/1.1 R;color:${INK}`,`<div class="w">${o.sub}</div>`),a+.6,b,{dy:20,fo:.08})});

/* ---------- brand ending ---------- */
wordmark(E0,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B0,outro:BT[3]};
window.AUDIO={dur:DUR,seed:1102,sections:[[0,B0,'POP',.14,0,1],[B0,BT[2],'FC',.15,1,0],[BT[2],DUR,'DET',.15,1,1]],ticks:[0.4,2.7]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
