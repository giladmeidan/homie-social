// Reel H80 (1080) — Pain point · style B · voiced. N16: "יעל דירה 2" (follow-up of H76, the numbers you did save). Slot 2026-12-17 13.
// Cover (white, blue panel): "מי זאת / ״יעל דירה 2״?" + a ringing phone with that contact name, you sweating, a thought bubble with a flat and "?".
// Hook: "יעל? / איזו דירה?" while the thought bubble flips between three flats (balcony / stairs / tiny room)
// -> prompt "באיזה שם שמרתם? / בתגובות." at 2.9 s while more saved names drop in -> you pick up and guess: "הדירה עם המרפסת?" / "אין פה מרפסת."
// -> "בהומי, הצ׳אט נפתח / בלייק הדדי." a demo chat with the flat's picture on top -> prompt again + wordmark.
const DUR=11.9;
const COVER_END=0.5,P0=2.9,CALL=4.5,B3=6.4,WM=11.0;
const SCENES=[['a',0,B3],['b',B3,DUR]];
const full=(z,html)=>$(`left:0;top:0;width:1080px;height:1920px;z-index:${z}`,html);
const svg=inner=>`<svg style="position:absolute;left:0;top:0" width="1080" height="1920" viewBox="0 0 1080 1920">${inner}</svg>`;

/* ---------- small static wordmark (frame 0 to the brand ending) ---------- */
const smallWM=()=>{const m=$(`left:0;top:280px;width:1080px;display:flex;justify-content:center;z-index:70`,WORDMARK);
  m.querySelector('svg').style.cssText='width:200px;height:auto;display:block';return m};
at(smallWM(),0,WM,{anim:'none',fo:0});

/* ---------- panel, you ---------- */
const panel=svg(`<rect x="60" y="740" width="960" height="660" rx="40" fill="${BLUE}"/>`);
const YW=270,YX=715,YT=1400-YW*380/300;
const youHTML=o=>`<div style="position:absolute;left:0;top:740px;width:1080px;height:660px;overflow:hidden;border-radius:40px"><div style="position:absolute;left:${YX}px;top:${YT-740}px">${charSVG(Object.assign({w:YW,hair:'curly',shirt:'#fff',look:-1},o))}</div></div>`;
const WORRY={eyes:'wide',brow:'sus',mouth:'wavy',sweat:true};

/* ---------- three flats you saw this week (400x230) ---------- */
const st=`stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
const flatIn=k=>k===0?`<rect x="90" y="14" width="220" height="202" fill="#fff" ${st}/><rect x="165" y="44" width="70" height="92" fill="${PALE}" ${st}/><path d="M200 44V136" ${st}/>
   <path d="M60 136H340V200H60Z" fill="#fff" ${st}/>${[95,130,165,200,235,270,305].map(x=>`<path d="M${x} 138V198" ${st}/>`).join('')}<path d="M292 132 q-26 -44 4 -58 q30 14 4 58Z" fill="${BLUE}" ${st}/>`
 :k===1?`<path d="M40 212H110V172H180V132H250V92H320V212Z" fill="${PALE}" ${st}/><rect x="262" y="10" width="54" height="82" fill="${BLUE}" ${st}/><circle cx="303" cy="54" r="5" fill="#fff"/><path d="M70 120L210 40" ${st} fill="none"/><path d="M186 34L212 39L202 64" fill="none" ${st}/>`
 :`<path d="M50 14H350V212H50Z" fill="#fff" ${st}/><rect x="58" y="130" width="284" height="56" rx="10" fill="${BLUE}" ${st}/><rect x="66" y="108" width="74" height="34" rx="12" fill="#fff" ${st}/><path d="M66 186V208M334 186V208" ${st}/><rect x="226" y="34" width="76" height="52" fill="${PALE}" ${st}/>`;
const flat=(k,w)=>`<svg width="${w}" height="${w*230/400}" viewBox="0 0 400 230" style="display:block">${flatIn(k)}</svg>`;
const thought=(k,q=1)=>`<div style="position:absolute;left:545px;top:772px;width:440px;height:262px;border-radius:70px;background:#fff">
   <div style="position:absolute;left:24px;top:44px">${flat(k,300)}</div><div class="w" style="position:absolute;left:334px;top:52px;width:86px;text-align:center;font:600 160px/1 F;color:${BLUE};transform:rotate(${(q-1)*10}deg)">?</div></div>
  <div style="position:absolute;left:700px;top:1042px;width:38px;height:38px;border-radius:19px;background:#fff"></div><div style="position:absolute;left:726px;top:1088px;width:22px;height:22px;border-radius:11px;background:#fff"></div>`;

/* ---------- the phone ---------- */
const FX=112,FY=772,FW=392,FH=596;
const hand=(c,rot)=>`<svg width="70" height="70" viewBox="0 0 70 70" style="transform:rotate(${rot}deg)"><path d="M10 42 Q35 16 60 42 L54 54 L42 48 V40 Q35 37 28 40 V48 L16 54Z" fill="${c}"/></svg>`;
const btn=(x,bgc,rot)=>`<div style="position:absolute;left:${x}px;top:${FH-28-146}px;width:108px;height:108px;border-radius:54px;background:${bgc};display:flex;align-items:center;justify-content:center">${hand('#fff',rot)}</div>`;
const phoneHTML=inCall=>`<div style="position:absolute;left:0;top:0;width:${FW}px;height:${FH}px;border-radius:56px;background:#fff;border:14px solid ${INK};overflow:hidden">
  <div class="w" style="position:absolute;left:0;top:40px;width:${FW-28}px;text-align:center;font:500 38px/1.2 R;color:${MUTED}">${inCall?'בשיחה':'שיחה נכנסת'}</div>
  <div style="position:absolute;left:${(FW-28)/2-75}px;top:104px;width:150px;height:150px;border-radius:75px;background:${SOFT};border:6px solid ${INK};font:600 96px/132px F;color:${BLUE};text-align:center">?</div>
  <div class="w" style="position:absolute;left:0;top:282px;width:${FW-28}px;text-align:center;font:700 66px/1.2 R;color:${INK};direction:rtl">יעל דירה 2</div>
  ${inCall?btn((FW-28)/2-54,INK,0):btn(44,INK,0)+btn(FW-28-152,BLUE,225)}</div>`;
const phoneBox=(z,inner)=>$(`left:${FX}px;top:${FY}px;width:${FW}px;height:${FH}px;z-index:${z}`,inner);
const arcs=k=>svg([0,1].map(i=>{const r=26+i*26,o=clamp(1-i*.25);return `<path d="M${FX-8-i*16} ${980-r} Q${FX-30-i*22} 980 ${FX-8-i*16} ${980+r} M${FX+FW+8+i*16} ${1180-r} Q${FX+FW+30+i*22} 1180 ${FX+FW+8+i*16} ${1180+r}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity="${k*o}"/>`}).join(''));

/* ---------- COVER (white + blue panel): frame 0, fully drawn ---------- */
const cov=$(`left:0;top:0;width:1080px;height:1920px;background:#fff;z-index:60`,`
  ${hl(388,'מי זאת',INK,130)}${hl(520,'״יעל דירה 2״?',BLUE,150)}
  ${panel}${arcs(1)}${thought(0)}${youHTML(WORRY)}<div style="position:absolute;left:${FX}px;top:${FY}px;width:${FW}px;height:${FH}px">${phoneHTML(false)}</div>`);
at(cov,0,COVER_END,{anim:'none',fo:0});
window.COVER={t:0.25,title:'מי זאת ״יעל דירה 2״?'};

bg('#fff',0,DUR);
at(full(2,panel),COVER_END,DUR,{anim:'none',fo:0});

/* ---------- you ---------- */
const you=full(5,'');let youLast='';
at(you,COVER_END,DUR,{anim:'none',fo:0,up:(l,t)=>{let o;
  if(t<CALL)o=Object.assign({},WORRY,{lookY:t<P0?-1:Math.sin(t*6),eyes:(t%1.5)<.1?'shut':'wide'});
  else if(t<CALL+.8)o={eyes:'open',brow:'up',mouth:'talk',talk:Math.abs(Math.sin(t*20))};
  else if(t<B3)o={eyes:'wide',brow:'up',mouth:'o',sweat:true};
  else o={eyes:(t%1.9)<.1?'shut':'open',brow:'flat',mouth:t>7.6?'grin':'smile'};
  const s=youHTML(o);if(s!==youLast){you.innerHTML=s;youLast=s}
  you.style.transform=t<CALL?`translate(${Math.sin(t*11)*3}px,0)`:'none'}});

/* ---------- the ringing phone ---------- */
const RING=t=>t<CALL&&(t%.95)<.6;
const wav=full(3,'');at(wav,COVER_END,CALL,{anim:'none',fo:0,up:(l,t)=>{wav.innerHTML=arcs(RING(t)?.55+.45*Math.sin(t*30):0)}});
const phone=phoneBox(6,phoneHTML(false));
at(phone,COVER_END,CALL,{anim:'none',fo:0,up:(l,t)=>{phone.style.transform=RING(t)?`translate(${Math.sin(t*80)*6}px,0) rotate(${Math.sin(t*64)*1.6}deg)`:'none'}});
[0.95,1.9,2.85,3.8].forEach(b=>ev(b,'thud',.35));
const phone2=phoneBox(6,phoneHTML(true));
at(phone2,CALL,B3+.4,{anim:'none',fo:0,up:(l,t)=>{const g=inOut(seg(t,B3,.4));phone2.style.transform=`translate(${-g*620}px,0)`;phone2.style.clipPath=`inset(0 0 0 ${clamp(g*620-(FX-60),0,FW)}px)`}});
ev(CALL,'pin',.8);

/* ---------- hook: which flat? the thought bubble cannot settle ---------- */
caption(384,['יעל?','איזו דירה?'],COVER_END,P0,{say:'יעל? איזו דירה?',fs:136,cols:[BLUE,INK],fo:.1,sfx:'thud'});
const FL=[[.5,0],[.95,1],[1.35,2],[1.75,0],[2.1,1],[2.45,2]];
FL.slice(1).forEach(([b])=>ev(b,'pin',.5));
const th=full(4,'');let thLast='';at(th,COVER_END,P0,{anim:'none',fo:.1,up:(l,t)=>{const cur=FL.filter(f=>t>=f[0]).pop();const s=thought(cur[1],1+Math.round(Math.sin(t*9)*6)/6);if(s!==thLast){th.innerHTML=s;thLast=s}
  const b=th.firstElementChild;b.style.transform=`scale(${1+.07*Math.sin(seg(t,cur[0],.25)*Math.PI)})`}});

/* ---------- prompt (by 3 s) + the other names you saved ---------- */
const promptHTML=`<div style="position:absolute;left:80px;top:0;width:920px;height:262px;border-radius:60px;background:${INK};display:flex;align-items:center;justify-content:center">
  <div class="w" style="font:600 102px/1.12 F;color:#fff;text-align:center;direction:rtl;white-space:nowrap">באיזה שם שמרתם?<br><span style="color:${NAMEC}">בתגובות.</span></div></div>`;
at($(`left:0;top:404px;width:1080px;height:262px;z-index:9`,promptHTML),P0,B3,{say:'באיזה שם שמרתם?',dy:40,s0:.85,fo:.12,sfx:'pop2'});
window.PROMPT={t:2.9,text:'באיזה שם שמרתם? בתגובות.'};
['יעל דירה','דירה מרפסת??','לא לענות דירה'].forEach((n,i)=>{const a=P0+.15+i*.38;
  const el=$(`left:545px;top:${772+i*96}px;width:440px;height:84px;z-index:4`,`<div class="w" style="width:440px;height:84px;border-radius:42px;background:#fff;font:700 50px/80px R;color:${INK};text-align:center;direction:rtl">${n}</div>`);
  at(el,a,CALL+.1,{dy:-60,s0:.7,fo:.12,sfx:'msg',rot:[-1.5,1.2,-1][i]})});

/* ---------- you pick up and guess ---------- */
const bub=(css,txt,bgc,fg,fs)=>`<div class="w" style="position:absolute;${css};padding:18px 34px 22px;background:${bgc};color:${fg};font:700 ${fs}px/1.15 R;direction:rtl;text-align:center">${txt}</div>`;
at(full(7,bub('left:562px;top:800px;border-radius:44px 44px 10px 44px','היי! הדירה<br>עם המרפסת?','#fff',INK,58)),CALL+.15,B3,{dy:24,s0:.7,fo:.12,sfx:'msg'});
at(full(8,bub('left:92px;top:1136px;border-radius:44px 44px 44px 10px;border:6px solid #fff','״אין פה<br>מרפסת.״',INK,'#fff',92)),CALL+.95,B3,{dy:30,s0:.6,fo:.12,sfx:'boing'});

/* ---------- payoff: a chat that carries the flat's picture ---------- */
caption(392,['בהומי, הצ׳אט נפתח','בלייק הדדי.'],B3,WM,{say:'בהומי, צ׳אט נפתח בלייק הדדי.',fs:112,cols:[INK,BLUE],fo:.1,sfx:'whoosh2'});
at($(`left:0;top:654px;width:1080px;text-align:center`,`<div class="w" style="font:700 54px/1.1 R;color:${INK};direction:rtl">בלי לשמור ״יעל דירה 3״.</div>`),8.6,WM,{anim:'up',dy:20,fo:.1,sfx:'pop'});
const CX=104,CY=772,CW=586,CH=600;
const heart=(c,w)=>`<svg width="${w}" height="${w}" viewBox="0 0 44 44"><path d="M0 14 C0 -3 22 -3 22 11 C22 -3 44 -3 44 14 C44 29 22 39 22 43 C22 39 0 29 0 14Z" fill="${c}"/></svg>`;
const card=$(`left:${CX}px;top:${CY}px;width:${CW}px;height:${CH}px;z-index:6`,`<div style="position:absolute;inset:0;border-radius:50px;background:#fff;border:6px solid ${INK}"></div>
  <div style="position:absolute;right:30px;top:28px;width:200px;height:124px;border-radius:24px;background:${SOFT};display:flex;align-items:center;justify-content:center">${flat(0,186)}</div>
  <div class="w" style="position:absolute;right:252px;top:34px;font:700 46px/1.2 R;color:${INK};direction:rtl">חדר עם מרפסת</div>
  <div class="w" style="position:absolute;right:252px;top:94px;font:500 38px/1.2 R;color:${MUTED};direction:rtl">רמת גן</div>
  <div style="position:absolute;left:6px;top:176px;width:${CW-12}px;height:4px;background:${PALE}"></div>`);
at(card,B3+.3,DUR,{dy:60,s0:.85,fo:0,sfx:'pop2'});
const HT=7.35;
[[-1,0],[1,0]].forEach(([s])=>{const h=$(`left:${CX+CW/2-60}px;top:1080px;width:120px;height:120px;z-index:8`,heart(BLUE,120));
  at(h,B3+.6,HT+.75,{anim:'none',fo:.12,up:(l,t)=>{const g=inOut(seg(t,B3+.6,HT-B3-.6));const k=Math.sin(seg(t,HT,.35)*Math.PI);h.style.transform=`translate(${s*(1-g)*190}px,0) scale(${1+k*.5})`}})});
ev(HT,'ding',1.2);
const cb=(y,side,txt,bgc,fg,a)=>at($(`left:${CX+30}px;top:${CY+y}px;width:${CW-60}px;z-index:7;display:flex;justify-content:${side==='r'?'flex-end':'flex-start'}`,`<div class="w" style="padding:14px 32px 18px;border-radius:${side==='r'?'38px 38px 38px 8px':'38px 38px 8px 38px'};background:${bgc};color:${fg};font:700 52px/1.2 R;direction:rtl">${txt}</div>`),a,DUR,{dy:24,s0:.7,fo:0,sfx:'msg'});
cb(206,'l','היי! זו יעל.',SOFT,INK,8.15);
cb(310,'l','מהדירה עם המרפסת.',SOFT,INK,8.75);
cb(444,'r','זוכרים! מתי לבוא?',BLUE,'#fff',9.6);

/* ---------- prompt again + brand ending ---------- */
at($(`left:0;top:404px;width:1080px;height:262px;z-index:9`,promptHTML),WM,DUR,{anim:'up',dy:30,fo:0,sfx:'pop2',v:.6});
wordmark(WM,DUR);

/* ---------- footnote ---------- */
at($(`left:0;top:1424px;width:1080px;text-align:center`,`<div class="w" style="font:500 34px/1.2 R;color:${MUTED}">הדמויות והמצבים בדיוניים. נתוני הדגמה.</div>`),COVER_END,DUR,{anim:'none',fo:0});

function render(t){runItems(t);turtle(null)}
window.BEATS={payoff:B3,outro:WM};
window.AUDIO={dur:DUR,seed:1080,sections:[[0,B3,'FC',.24,0,1],[B3,DUR,'CG',.26,1,1]],ticks:[0.5,2.9]};
window.STRETCH=1.0;
window.VOICE={duck:0.7};   // narration = the say marks above
window.render=render;window.EVENTS=EVENTS;window.SCENES=SCENES;window.DUR=DUR;render(0);
