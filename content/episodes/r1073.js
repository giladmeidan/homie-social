// Reel H73 (1073) — Renting smart story · style B · voiced. S10: "נכנסים לחדר של מישהו שיוצא" (cut to one moment and
//   two tip beats: ask the roommate who is leaving why they leave, and how the bills are split). Slot 2026-12-13 20.
// Cover (black): "נכנסים לחדר? / שאלו למה התפנה." + a white panel: the room being emptied (taped boxes, a window),
//   the roommate who is leaving taping the last box, you at the door with a blue bubble "למה עוזבים?" and their typing dots.
// Hook "״למה / עוזבים?״" while the tape gun runs and a box lands -> prompt "שמרו לפני שנכנסים." at 3.0 s (stays)
// -> beat 1: the answer "״הבר למטה. עד שתיים.״", blue waves and notes come up under the window ("התשובה? / על הדירה.")
// -> beat 2: "ואיך מחלקים?" -> "״לפי חדר. זה הכי גדול.״", a blue arrow runs across the floor ("ואיך מחלקים / חשבונות?")
// -> the last box goes onto the stack -> white brand ending (0.8 s) with the prompt.
const DUR=13.8;
const COVER_END=0.4,P0=3.0,B1=6.0,B2=8.8,E0=12.0,WM=13.0;
const SCENES=[['a',0,B1],['b',B1,DUR]];
Tt.style.zIndex=50;
const GREY='#6B7280',LINEC='#D6DCE6';

/* ---------- small static wordmark (white on black), frame 0 until the brand ending ---------- */
const wmW=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';m.querySelectorAll('path').forEach(p=>p.setAttribute('fill','#fff'));return m};
at(wmW(),0,WM,{anim:'none',fo:0});

/* ---------- the room (white panel 900 x 600) ---------- */
const PX=90,PY=700,PW=900,PH=600;
const box=(w,h,label,tape=true)=>`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;overflow:visible">
  <rect x="3" y="3" width="${w-6}" height="${h-6}" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/>
  ${tape?`<rect x="${w/2-14}" y="3" width="28" height="${h*.45}" fill="${BLUE}"/>`:''}
  ${label?`<text x="${w/2}" y="${h*.78}" text-anchor="middle" font-family="R" font-weight="700" font-size="${Math.round(h*.24)}" fill="${INK}" direction="rtl">${label}</text>`:''}</svg>`;
const roomHTML=`<div style="position:absolute;left:0;top:0;width:${PW}px;height:${PH}px;border-radius:36px;overflow:hidden;background:${SOFT}">
  <div style="position:absolute;left:0;top:470px;width:${PW}px;height:130px;background:#fff;border-top:6px solid ${INK}"></div>
  <!-- door frame (left), you peek in -->
  <div style="position:absolute;left:18px;top:150px;width:200px;height:326px;border:7px solid ${INK};border-bottom:none;border-radius:10px 10px 0 0;background:#fff;box-sizing:border-box"></div>
  <!-- window -->
  <div style="position:absolute;left:262px;top:170px;width:176px;height:170px;border:7px solid ${INK};border-radius:10px;background:#fff;box-sizing:border-box">
    <div style="position:absolute;left:78px;top:0;width:6px;height:156px;background:${INK}"></div><div style="position:absolute;left:0;top:76px;width:162px;height:6px;background:${INK}"></div>
    <div class="moon" style="position:absolute;left:104px;top:18px;width:38px;height:38px;border-radius:19px;background:${BLUE}"></div></div>
  <div style="position:absolute;left:248px;top:336px;width:204px;height:14px;border-radius:7px;background:${INK}"></div>
  <!-- noise from the bar downstairs: waves and notes rising under the window -->
  <svg class="waves" style="position:absolute;left:236px;top:340px;opacity:0" width="230" height="140" viewBox="0 0 230 140" fill="none" stroke="${BLUE}" stroke-width="7" stroke-linecap="round">
    <path class="w1" d="M40 120 Q115 80 190 120"/><path class="w2" d="M20 96 Q115 40 210 96"/><path class="w3" d="M4 70 Q115 0 226 70"/></svg>
  <div class="notes" style="position:absolute;left:250px;top:300px;width:220px;height:200px;opacity:0">
    ${[0,1,2].map(i=>`<svg class="nt" style="position:absolute;left:${30+i*62}px;top:120px" width="44" height="60" viewBox="0 0 44 60"><path d="M14 46 V8 L40 2 V38" stroke="${BLUE}" stroke-width="6" fill="none"/><ellipse cx="10" cy="48" rx="10" ry="8" fill="${BLUE}"/><ellipse cx="36" cy="40" rx="10" ry="8" fill="${BLUE}"/></svg>`).join('')}</div>
  <!-- the stack of taped boxes -->
  <div style="position:absolute;left:452px;top:372px">${box(178,104,'מטבח')}</div>
  <div style="position:absolute;left:470px;top:276px">${box(146,100,'ספרים')}</div>
  <div class="top3" style="position:absolute;left:478px;top:176px;opacity:0">${box(132,104,'חדר')}</div>
  <!-- the floor arrow (beat 2): the room is the big one -->
  <div class="arr" style="position:absolute;left:236px;top:520px;width:640px;height:60px;opacity:0">
    <svg width="640" height="60" viewBox="0 0 640 60" fill="none" stroke="${BLUE}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 30 H630 M30 10 L10 30 L30 50 M610 10 L630 30 L610 50"/></svg></div>
  <!-- you, at the door -->
  <div class="you" style="position:absolute;left:24px;top:330px">${charSVG({w:190,hair:'short',shirt:BLUE,look:1,brow:'up',mouth:'o'})}</div>
  <!-- the roommate who is leaving, with the last box -->
  <div class="rm" style="position:absolute;left:660px;top:318px">
    <div class="rmf">${charSVG({w:220,hair:'curly',shirt:'#fff',look:-.6,mouth:'smile'})}</div>
    <div class="cb" style="position:absolute;left:-28px;top:160px">${box(190,120,'',false)}
      <div class="tp" style="position:absolute;left:83px;top:3px;width:28px;height:0;background:${BLUE}"></div>
      <svg class="gun" style="position:absolute;left:64px;top:-40px" width="70" height="62" viewBox="0 0 70 62"><circle cx="35" cy="22" r="20" fill="#fff" stroke="${INK}" stroke-width="6"/><circle cx="35" cy="22" r="7" fill="${BLUE}"/><path d="M35 42 V60 M20 60 H50" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></svg></div></div>
  <!-- bubbles -->
  <div class="qb w" style="position:absolute;right:${PW-440}px;top:34px;max-width:400px;padding:18px 28px;border-radius:30px 30px 30px 8px;background:${BLUE};color:#fff;font:600 46px/1.15 F;direction:rtl;white-space:nowrap">למה עוזבים?</div>
  <div class="qb2 w" style="position:absolute;right:${PW-440}px;top:34px;max-width:400px;padding:18px 28px;border-radius:30px 30px 30px 8px;background:${BLUE};color:#fff;font:600 46px/1.15 F;direction:rtl;white-space:nowrap;display:none">ואיך מחלקים?</div>
  <div class="dots" style="position:absolute;right:40px;top:40px;width:150px;height:84px;border-radius:30px 30px 8px 30px;background:#fff;border:5px solid ${INK};box-sizing:border-box">
    ${[0,1,2].map(i=>`<div class="d" style="position:absolute;left:${30+i*32}px;top:30px;width:18px;height:18px;border-radius:9px;background:${INK}"></div>`).join('')}</div>
  <div class="a1 w" style="position:absolute;right:30px;top:30px;padding:16px 26px;border-radius:30px 30px 8px 30px;background:#fff;border:5px solid ${INK};color:${INK};font:600 44px/1.15 F;direction:rtl;text-align:right;white-space:nowrap;display:none">״הבר למטה.<br>עד שתיים.״</div>
  <div class="a2 w" style="position:absolute;right:30px;top:30px;padding:16px 26px;border-radius:30px 30px 8px 30px;background:#fff;border:5px solid ${INK};color:${INK};font:600 44px/1.15 F;direction:rtl;text-align:right;white-space:nowrap;display:none">״לפי חדר.<br>זה הכי גדול.״</div>
</div>`;

/* ---------- COVER (black): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:${INK};z-index:60`,`
  <div style="position:absolute;left:0;top:280px;width:1080px;display:flex;justify-content:center">${WORDMARK.replace('<svg ','<svg style="width:200px;height:auto" ').replace(/<path /g,'<path fill="#fff" ')}</div>
  ${hl(410,'נכנסים לחדר?','#fff',112)}${hl(545,'שאלו למה התפנה.',BLUE,104)}
  <div class="cr" style="position:absolute;left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px">${roomHTML}</div>
  <div class="w" style="position:absolute;left:0;top:1560px;width:1080px;text-align:center;font:500 34px/1.2 R;color:${GREY}">הדמויות והמצבים בדיוניים. טיפים כלליים.</div>`);
{const c=s=>cov.querySelector('.cr '+s);c('.top3').style.opacity=1;c('.tp').style.height='60px';c('.gun').style.left='64px';c('.gun').style.top='20px';}
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.2,title:'נכנסים לחדר? שאלו למה התפנה.'};

/* ---------- live scene (black) ---------- */
bg(INK,0,WM);
const room=$(`left:${PX}px;top:${PY}px;width:${PW}px;height:${PH}px`,roomHTML);
const R_=s=>room.querySelector(s);
const DROP=1.1,TAPE0=COVER_END,LAST=E0;
at(room,COVER_END,WM,{anim:'none',fo:0,up:(l,t)=>{
  // the box drops onto the stack in the hook
  const pd=seg(t,DROP,.4);R_('.top3').style.opacity=t>=DROP?1:0;
  R_('.top3').style.transform=`translate(0,${-(1-outCubic(pd))*220}px) rotate(${(1-pd)*-8}deg)`;
  // tape gun runs over the last box again and again (packing never stops), until it goes onto the stack
  const cyc=((t-TAPE0)%1.6+1.6)%1.6,run=Math.min(1,cyc/1.0);
  R_('.tp').style.height=`${Math.round(10+run*92)}px`;
  R_(".gun").style.top=`${-6+run*70}px`;R_('.gun').style.transform=`rotate(${run*360}deg)`;
  // the roommate bobs while packing; the last box flies to the stack at the end
  const pl=seg(t,LAST,.55);
  R_('.rmf').style.transform=`translate(0,${4*Math.sin(t*5)}px)`;
  R_(".cb").style.transform=t>=LAST?`translate(${-outCubic(pl)*180}px,${-outCubic(pl)*405-Math.sin(pl*Math.PI)*90}px) scale(${1-pl*.28})`:`translate(0,${3*Math.sin(t*5+1)}px)`;
  show(R_('.gun'),t<LAST);
  // you lean in at the door
  R_('.you').style.transform=`translate(${10*Math.sin(t*1.6)}px,${t<B1?0:-6}px)`;
  // bubbles: your question, their typing dots, then the answers
  const q1=t<B2,a1=t>=B1+.25&&t<B2,q2=t>=B2&&t<LAST,a2=t>=B2+.9&&t<LAST;
  show(R_('.qb'),q1);show(R_('.qb2'),q2);show(R_('.a1'),a1);show(R_('.a2'),a2);
  show(R_('.dots'),(t<B1+.25)||(t>=B2&&t<B2+.9));
  R_('.dots').querySelectorAll('.d').forEach((d,i)=>{d.style.transform=`translate(0,${-8*Math.max(0,Math.sin(t*9-i*.9))}px)`});
  R_('.qb2').style.transform=`scale(${q2?outBack(seg(t,B2,.3)):0})`;R_('.qb2').style.transformOrigin='0 100%';
  R_('.a1').style.transform=`scale(${a1?outBack(seg(t,B1+.25,.3)):0})`;R_('.a1').style.transformOrigin='100% 100%';
  R_('.a2').style.transform=`scale(${a2?outBack(seg(t,B2+.9,.3)):0})`;R_('.a2').style.transformOrigin='100% 100%';
  // beat 1: the bar downstairs comes up under the window
  const nz=t>=B1+.3&&t<B2+.2;
  R_('.waves').style.opacity=nz?1:0;R_('.notes').style.opacity=nz?1:0;
  ['.w1','.w2','.w3'].forEach((s,i)=>{R_('.waves '+s).style.opacity=.35+.65*Math.max(0,Math.sin(t*7-i*1.1))});
  R_('.notes').querySelectorAll('.nt').forEach((n,i)=>{const k=((t*1.1+i*.33)%1);n.style.transform=`translate(${10*Math.sin(t*4+i)}px,${-k*150}px)`;n.style.opacity=1-k});
  R_('.moon').style.transform=`translate(0,${4*Math.sin(t*2)}px)`;
  // beat 2: the floor arrow pulses across the room
  const ar=seg(t,B2+1.0,.5);R_('.arr').style.opacity=t>=B2+1.0&&t<WM?1:0;
  R_('.arr').style.transform=`scaleX(${outCubic(ar)}) scale(${1+.04*Math.sin(t*6)})`;R_('.arr').style.transformOrigin='50% 50%';
}});
ev(DROP+.38,'thud',.8);[0,1,2,3,4,5,6].forEach(i=>ev(TAPE0+i*1.6+.1,'swish',.25));
ev(B1+.25,'pop2',.7);ev(B2,'pop2',.6);ev(B2+.9,'pop2',.7);ev(B2+1.0,'whoosh',.5);ev(LAST+.5,'thud',.8);

/* ---------- hook: the question itself ---------- */
caption(410,['למה','עוזבים?'],COVER_END,P0+.05,{say:'למה עוזבים?',fs:124,cols:['#fff',BLUE],fo:.1,sfx:'thud'});
caption(410,['שואלים','לפני שנכנסים.'],P0+.05,B1,{say:false,fs:112,cols:['#fff',BLUE],fo:.1});

/* ---------- the prompt (by 3 s), under the room, stays to the end ---------- */
const promptHTML=(fs=90)=>`<div style="position:absolute;left:70px;top:0;width:940px;height:150px;border-radius:75px;background:#fff;border:5px solid ${INK};box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:24px;direction:rtl">
  <svg width="50" height="66" viewBox="0 0 54 70"><path d="M6 4 H48 V64 L27 48 L6 64 Z" fill="${BLUE}"/></svg>
  <div class="w" style="font:600 ${fs}px/1 F;color:${INK};white-space:nowrap">שמרו לפני שנכנסים.</div></div>`;
at($(`left:0;top:1320px;width:1080px;height:150px;z-index:9`,promptHTML()),P0,WM,{say:'תשמרו לפני שנכנסים.',dy:40,s0:.85,fo:0,sfx:'pop2'});
window.PROMPT={t:3.0,text:'שמרו לפני שנכנסים.'};

/* ---------- beat 1: why they leave says something about the flat ---------- */
caption(410,['התשובה?','על הדירה.'],B1,B2,{say:'התשובה, על הדירה.',fs:120,cols:['#fff',BLUE],fo:.1,sfx:'whoosh'});

/* ---------- beat 2: how the bills are split ---------- */
caption(410,['ואיך מחלקים','חשבונות?'],B2,WM,{say:'ואיך מְחַלְּקִים חשבונות?',fs:116,cols:['#fff',BLUE],fo:.1,sfx:'whoosh2'});

/* ---------- footnote ---------- */
at($(`left:0;top:1560px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${GREY}">הדמויות והמצבים בדיוניים. טיפים כלליים.</div>`),COVER_END,WM,{anim:'none',fo:0});

/* ---------- brand ending (white) ---------- */
bg('#fff',WM,DUR);
at($(`left:0;top:1320px;width:1080px;height:150px;z-index:9`,promptHTML(88)),WM,DUR,{anim:'none',fo:0});
wordmark(WM,DUR);

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B1,outro:E0};
window.AUDIO={dur:DUR,seed:1073,sections:[[0,B1,'FC',.14,0,1],[B1,B2,'POP',.15,1,0],[B2,DUR,'CG',.15,1,1]],ticks:[0.4,3.0]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
