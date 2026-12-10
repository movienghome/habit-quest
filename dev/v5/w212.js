/* v13.108 (w212): 🍅 뽀모도로 전체 화면 모드 (사용자 12/7: 시안 A 바탕 · 내가 모은 유리병이 보이게(동기부여) · 링 크다/촌스러움 → 얇은 줄 · 폰트 세련되게 · 미니멀 ·
   단축키는 한 번 더 확인(F 빼고) · 끝내기·그만도 확인 · 줄은 '🔮 카드 제목')
   ① 열기: 🍅 창 `⛶ 전체 화면`(돌고 있을 때) · 플로팅 ⋯ 메뉴 `⛶ 전체 화면`. 열면 브라우저 전체 화면도 시도(`requestFullscreen`), 화면 꺼짐 방지(`wakeLock`).
   ② 가운데: 이 종류에 이어진 **실제 유리병**(`jarSVG(j)` — 사용자가 꾸민 모양·색·구슬 그대로, 병이 없으면 생략) · 가는 숫자(weight 300) · 가는 진행 줄 · `🔮 카드 제목`(없으면 병 이름) · `n번째 타임 · 오늘 m타임`.
      위쪽 작은 아이콘: ⏳ 5분 전 알림 · 🔔 소리 · 🌙 밤 모드(`hq_pfs209`, 이 기기만) · ⛶ 브라우저 전체 화면 · ✕ 닫기. 아래: 딴짓(이유 칩 → 기존 `ds:`) · 크고 둥근 ⏸/▶ · 끝내기.
   ③ 확인: 끝내기·그만·여기까지 단추는 확인 창(`기록하고 끝내기 / 기록 없이 / 계속하기`) · 키보드 단축키(스페이스 일시정지·N 쉬기/다음·E 끝내기·D 딴짓·Esc 닫기)는 눌러도 `확인 창`이 먼저 뜨고 Enter 또는 같은 키 한 번 더로 실행, Esc 취소. F(전체 화면)만 바로.
   ④ 집중=초록·쉬기=파랑·끝남=호박색 + 글자 상태. 쉬는 시간엔 몸 풀기 한 줄. 끝난 타임엔 병에 구슬이 떨어짐(`jarSVG(j,true)`). 타이머가 사라지면(다른 기기에서 끝냄 등) 자동으로 닫힘. */
const PFSK209='hq_pfs209';
let PFS209=null,PFSN209=null,PFSB209='',PFSJ209='',PFSC209=0,PFSD209=null,PFSTM209=0,PFSWL209=null;
function pfsCfg209(){let o={};try{o=JSON.parse(localStorage.getItem(PFSK209)||'{}')}catch(e){}return o}
function pfsSet209(k,v){const o=pfsCfg209();o[k]=v;try{localStorage.setItem(PFSK209,JSON.stringify(o))}catch(e){}}
const PI209={
  pause:'<svg viewBox="0 0 24 24"><rect x="6.5" y="5" width="3.6" height="14" rx="1.2"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.2"/></svg>',
  play:'<svg viewBox="0 0 24 24"><path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l11-6.8a.8.8 0 0 0 0-1.4l-11-6.8A.8.8 0 0 0 8 5.2z"/></svg>',
  bell:'<svg viewBox="0 0 24 24" class="l"><path d="M6 17h12l-1.6-2.2V10.5a4.4 4.4 0 0 0-8.8 0v4.3zM10 20a2 2 0 0 0 4 0"/></svg>',
  glass:'<svg viewBox="0 0 24 24" class="l"><path d="M7 4h10M7 20h10M8 4c0 5 8 5 8 8s-8 3-8 8M16 4c0 5-8 5-8 8s8 3 8 8"/></svg>',
  moon:'<svg viewBox="0 0 24 24" class="l"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',
  full:'<svg viewBox="0 0 24 24" class="l"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  x:'<svg viewBox="0 0 24 24" class="l"><path d="M6 6l12 12M18 6L6 18"/></svg>'};
const pfsCss209=`#pfs209{--bg:#f6f5f1;--ink:#1d201e;--mut:#8b918c;--ln:#e3e2dc;--ac:#2f5d46;--ac2:#e4ece6;position:fixed;inset:0;z-index:100001;background:var(--bg);color:var(--ink);display:flex;flex-direction:column;align-items:center;
  font-family:"Pretendard","SF Pro Display","Inter","Noto Sans KR",system-ui,sans-serif;--panel:var(--bg);transition:background .6s}
#pfs209[hidden]{display:none}
#pfs209[data-ph=brk]{--bg:#f1f4f9;--ac:#3f58ad;--ac2:#e3e9f8;--ln:#dde3ef}
#pfs209[data-ph=hold]{--ac:#a8742a;--ac2:#f6ecd9}
#pfs209.night{--bg:#0e1210;--ink:#e8eee9;--mut:#79877e;--ln:#26302a;--ac:#8fcfa8;--ac2:#1d2a22}
#pfs209.night[data-ph=brk]{--bg:#0e1118;--ac:#9db3f3;--ac2:#1d2438;--ln:#262d3c}
#pfs209.night[data-ph=hold]{--ac:#e6b865;--ac2:#33291a}
#pfs209 svg{width:20px;height:20px;fill:currentColor}#pfs209 svg.l{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.pfs-top{width:100%;max-width:880px;display:flex;justify-content:space-between;align-items:flex-start;padding:max(18px,env(safe-area-inset-top)) 22px 0}
.pfs-k{display:flex;flex-direction:column;gap:3px;min-width:0}.pfs-k b{font-size:13px;font-weight:600;letter-spacing:.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pfs-k span{font-size:11px;letter-spacing:.14em;color:var(--ac);font-weight:600}
.pfs-ic{display:flex;gap:2px}.pfs-ic button{border:0;background:none;color:var(--ink);opacity:.38;width:38px;height:38px;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;position:relative}
.pfs-ic button:hover{opacity:.8;background:var(--ac2)}.pfs-ic button[aria-pressed=true]{opacity:.9}.pfs-ic button[aria-pressed=true]::after{content:'';position:absolute;bottom:3px;width:4px;height:4px;border-radius:50%;background:var(--ac)}
.pfs-mid{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;width:100%;min-height:0;padding:0 22px}
.pfs-ring{position:relative;width:min(70vw,44vh,360px);aspect-ratio:1;margin-bottom:clamp(14px,3vh,28px)}
#pfs209 .pfs-rs{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke-linecap:round}#pfs209 .pfs-rs circle{fill:none;stroke-width:5}.pfs-rs .bg{stroke:var(--ln)}.pfs-rs .fg{stroke:var(--ac);transition:stroke-dashoffset .5s linear}
.pfs-in{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:0 14%}
.pfs-dots{display:flex;gap:9px;flex-wrap:wrap;justify-content:center;max-width:min(80vw,320px);min-height:10px}.pfs-dots i{width:8px;height:8px;border-radius:50%;border:1.5px solid var(--mut);opacity:.7}.pfs-dots i.on{background:var(--ac);border-color:var(--ac);opacity:1}
.pfs-jar{position:absolute;right:22px;bottom:max(104px,calc(env(safe-area-inset-bottom) + 96px));width:34px;cursor:pointer;text-align:center;opacity:.9}#pfs209 .pfs-jar svg{width:100%;height:auto;overflow:visible;fill:none}.pfs-jar:empty{display:none}.pfs-jar .n{display:block;font-size:11px;color:var(--mut);margin-top:2px}
.pfs-jar.big{position:fixed;inset:0;width:auto;right:auto;bottom:auto;background:color-mix(in srgb,var(--bg) 92%,transparent);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:3;opacity:1}.pfs-jar.big svg{width:min(46vw,200px)}.pfs-jar.big .n{font-size:14px;margin-top:10px}
.pfs-time{font-size:clamp(46px,min(15vw,8.4vh),84px);font-weight:200;letter-spacing:-.025em;font-variant-numeric:tabular-nums;line-height:1}
.pfs-line{font-size:13px;font-weight:600;max-width:100%;text-align:center;color:var(--mut)}.pfs-sub{font-size:12px;color:var(--mut);margin-top:5px;letter-spacing:.02em;text-align:center}
.pfs-chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:12px}.pfs-chips[hidden]{display:none}
.pfs-chips button{border:0;border-radius:999px;background:var(--ac2);color:var(--ink);font-size:12px;padding:7px 13px;cursor:pointer;font-family:inherit}
.pfs-btm{display:flex;align-items:center;justify-content:center;gap:clamp(14px,5vw,34px);padding:6px 22px max(22px,env(safe-area-inset-bottom));min-height:96px}
.pfs-go{width:62px;height:62px;border-radius:50%;border:0;background:var(--ink);color:var(--bg);cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:0 6px 18px rgba(0,0,0,.14)}.pfs-go svg{width:24px;height:24px}
.pfs-go.w{width:auto;border-radius:999px;padding:0 26px;height:50px;font-size:14px;font-weight:600;font-family:inherit;letter-spacing:.02em}
.pfs-sd{border:0;background:none;color:var(--mut);font-size:12.5px;letter-spacing:.04em;cursor:pointer;padding:10px 6px;font-family:inherit;min-width:56px}.pfs-sd:hover{color:var(--ink)}
.pfs-keys{display:none;position:absolute;bottom:8px;left:0;right:0;text-align:center;font-size:10.5px;letter-spacing:.06em;color:var(--mut);opacity:.7;pointer-events:none}
@media (hover:hover) and (min-height:560px){.pfs-keys{display:block}}
.pfs-dlg{position:absolute;inset:0;background:rgba(10,14,12,.28);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px}.pfs-dlg[hidden]{display:none}
.pfs-card{background:var(--bg);color:var(--ink);border-radius:20px;padding:22px 22px 16px;width:min(340px,100%);box-shadow:0 18px 50px rgba(0,0,0,.25);text-align:center}
.pfs-card h4{margin:0 0 4px;font-size:16px;font-weight:600}.pfs-card p{margin:0 0 16px;font-size:12.5px;color:var(--mut)}
.pfs-card .a{display:flex;flex-direction:column;gap:8px}.pfs-card button{border:0;border-radius:12px;padding:12px;font-size:13.5px;font-weight:600;cursor:pointer;background:var(--ac2);color:var(--ink);font-family:inherit}
.pfs-card button.p{background:var(--ink);color:var(--bg)}.pfs-card button small{font-weight:400;opacity:.6;margin-left:6px}
body.fs209on #pomoPop88{display:none!important}`;
function pfsCard209(){try{const c=cardOf207(PM88.kind);return c&&c.name||''}catch(e){return ''}}
function pfsJar209(){try{const k=pget88('-').kinds.find(z=>z.id===PM88.kid)||{name:PM88.kind};const m=pJar88(k);return m&&(C.jars||[]).find(j=>j.id===m.jar)||null}catch(e){return null}}
function fs209Open(){
  if(!PM88){toast('뽀모도로를 시작한 뒤에 전체 화면을 열 수 있어요');return}
  if(!PFS209){const st=document.createElement('style');st.textContent=pfsCss209;document.head.appendChild(st);
    const el=document.createElement('div');el.id='pfs209';el.hidden=true;
    el.innerHTML=`<div class="pfs-top"><div class="pfs-k"><b></b><span></span></div><div class="pfs-ic">
      <button type="button" data-pfs="warn" title="5분 전 알림" aria-label="5분 전 알림">${PI209.glass}</button><button type="button" data-pfs="snd" title="소리" aria-label="소리">${PI209.bell}</button>
      <button type="button" data-pfs="night" title="밤 모드" aria-label="밤 모드">${PI209.moon}</button><button type="button" data-pfs="full" title="브라우저 전체 화면 (F)" aria-label="브라우저 전체 화면">${PI209.full}</button>
      <button type="button" data-pfs="close" title="닫기 (Esc)" aria-label="닫기">${PI209.x}</button></div></div>
      <div class="pfs-mid"><div class="pfs-ring"><svg class="pfs-rs" viewBox="0 0 220 220" aria-hidden="true"><circle class="bg" cx="110" cy="110" r="104"/><circle class="fg" cx="110" cy="110" r="104" transform="rotate(-90 110 110)" stroke-dasharray="653.5" stroke-dashoffset="653.5"/></svg><div class="pfs-in"><div class="pfs-time"></div><div class="pfs-line"></div></div></div><div class="pfs-dots"></div><div class="pfs-sub"></div><div class="pfs-chips" hidden></div></div><div class="pfs-jar" data-pfs="jar" title="유리병 보기"></div>
      <div class="pfs-btm"></div><div class="pfs-keys">스페이스 일시정지 · N 쉬기·다음 · E 끝내기 · D 딴짓 · F 전체 화면 · Esc 닫기</div><div class="pfs-dlg" hidden></div>`;
    document.body.appendChild(el);PFS209=el;
    el.addEventListener('click',pfsClick209)}
  PFS209.hidden=false;PFS209.classList.toggle('night',!!pfsCfg209().night);document.body.classList.add('fs209on');
  PFSB209='';PFSJ209='';PFSC209=0;try{const sh=$('sheet');if(sh&&!sh.hidden&&typeof closeSheet==='function')closeSheet()}catch(e){}
  fs209Paint(true);clearInterval(PFSTM209);PFSTM209=setInterval(()=>fs209Paint(false),400);
  try{PFS209.requestFullscreen&&PFS209.requestFullscreen().catch(()=>{})}catch(e){}
  try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(w=>{PFSWL209=w}).catch(()=>{})}catch(e){}}
function fs209Close(){if(!PFS209||PFS209.hidden)return;PFS209.hidden=true;document.body.classList.remove('fs209on');clearInterval(PFSTM209);PFSD209=null;
  try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}
  try{PFSWL209&&PFSWL209.release();PFSWL209=null}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&PFS209&&!PFS209.hidden&&!PFSWL209){try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(w=>{PFSWL209=w}).catch(()=>{})}catch(e){}}});
function fs209Paint(force){const el=PFS209;if(!el||el.hidden)return;
  if(!PM88){fs209Close();return}
  const P=PM88,w=P.phase==='work',hold=!!P.hold,rem=P.dur-pEl88(),g=pget88(),td=gk76();
  const ph=hold?'hold':w?'work':'brk';el.dataset.ph=ph;
  const set=(q,v)=>{const e=el.querySelector(q);if(e&&e.textContent!==v)e.textContent=v};
  set('.pfs-k b',P.kind);
  set('.pfs-k span',hold?(w?'끝났어요':'쉬는 시간 끝'):w?(P.dsOn?'딴짓 중':P.run?'집중 중':'일시정지'):(P.long?'긴 휴식':P.run?'쉬는 중':'일시정지'));
  set('.pfs-time',hold?(w?'끝!':'다시 시작'):pFmt88(rem));
  const fg=el.querySelector('.pfs-rs .fg');if(fg)fg.style.strokeDashoffset=String(653.5*(1-(hold?1:Math.min(1,pEl88()/P.dur))));
  const j=pfsJar209(),card=pfsCard209(),n=P.n||0,today=(g.log||[]).filter(x=>x.d===td&&x.f).length;
  set('.pfs-line',hold?(w?'수고했어요':'다음 타임을 할까요?'):w?(card||(j?j.name:'')?'🔮 '+(card||j.name):''):'');
  set('.pfs-sub',w?(hold?'오늘 '+today+'타임 했어요':(n+1)+'번째 타임 · 오늘 '+today+'타임'):hold?'':'물 한 모금 · 눈 멀리 보기 · 어깨 돌리기');
  // 병: 구슬 수가 바뀔 때만 다시 그림(새 구슬이면 떨어지는 동작)
  const dots=el.querySelector('.pfs-dots'),goal=+g.goal>0?+g.goal:4,nd=Math.min(12,Math.max(goal,today)),dsig=nd+':'+Math.min(today,nd);
  if(dots.dataset.s!==dsig){dots.dataset.s=dsig;dots.innerHTML=Array.from({length:nd},(_,i)=>`<i class="${i<today?'on':''}"></i>`).join('')}
  const jb=el.querySelector('.pfs-jar');
  try{const sig=j?j.id+':'+jarLayout(j).cur.length+':'+(j.look66||'')+(j.tint66||''):'';
    if(sig!==PFSJ209){const grew=PFSJ209&&sig.split(':')[0]===PFSJ209.split(':')[0]&&+sig.split(':')[1]>+PFSJ209.split(':')[1];PFSJ209=sig;
      if(grew&&j)ui.newMarble=j.id;jb.innerHTML=j?jarSVG(j,!!grew)+`<span class="n">×${jarLayout(j).cur.length}</span>`:''}}catch(e){console.error(e);jb.innerHTML=''}
  // 위 아이콘 켜짐
  const tg=(k,on)=>{const b=el.querySelector('[data-pfs='+k+']');if(b)b.setAttribute('aria-pressed',on?'true':'false')};
  const c=C.pomo88||{};tg('warn',!!c.warn);tg('snd',c.snd!==false);tg('night',!!pfsCfg209().night);tg('full',!!document.fullscreenElement);
  // 아래 단추(상태가 바뀔 때만 다시 그림)
  const sig2=[ph,P.run?1:0,P.dsOn?1:0,PFSC209,PI209?1:0].join('|');
  if(force||sig2!==PFSB209){PFSB209=sig2;const b=el.querySelector('.pfs-btm');
    if(hold){b.innerHTML=w?`<button type="button" class="pfs-sd" data-pfs="end">여기까지</button>${pBrk88().m>0?`<button type="button" class="pfs-go w" data-pfs="brk">${pBrk88().long?'긴 휴식 '+pBrk88().m+'분':'쉬기 '+pBrk88().m+'분'}</button>`:''}<button type="button" class="pfs-sd" data-pfs="next">바로 다음</button>`
      :`<button type="button" class="pfs-sd" data-pfs="end">여기까지</button><button type="button" class="pfs-go w" data-pfs="next">다음 ${g.w}분 시작</button>`}
    else b.innerHTML=(w?`<button type="button" class="pfs-sd" data-pfs="ds">${P.dsOn?'↩ 다시 집중':'딴짓'}</button>`:`<button type="button" class="pfs-sd" data-pfs="plus">＋5분</button>`)
      +`<button type="button" class="pfs-go" data-pfs="pp" aria-label="${P.run?'일시정지':'계속'}">${P.run?PI209.pause:PI209.play}</button><button type="button" class="pfs-sd" data-pfs="${w?'end':'stop'}">${w?'끝내기':'그만'}</button>`;
    const ch=el.querySelector('.pfs-chips');ch.hidden=!(PFSC209&&w&&!P.dsOn);
    if(!ch.hidden)ch.innerHTML=REAS207.map(r=>`<button type="button" data-pfsr="${r}">${r}</button>`).join('')}
  const ch=el.querySelector('.pfs-chips');if(ch)ch.hidden=!(PFSC209&&w&&!P.dsOn&&!hold)}
/* 확인 창 */
function pfsDlg209(title,msg,acts,key){const d=PFS209.querySelector('.pfs-dlg');PFSD209={acts,key};
  d.innerHTML=`<div class="pfs-card" role="alertdialog" aria-modal="true"><h4>${title}</h4><p>${msg||''}</p><div class="a">${acts.map((a,i)=>`<button type="button" class="${a.p?'p':''}" data-pfsd="${i}">${a.l}${a.k?`<small>${a.k}</small>`:''}</button>`).join('')}</div></div>`;d.hidden=false;
  const f=d.querySelector('button.p')||d.querySelector('button');f&&f.focus()}
function pfsDlgClose209(){const d=PFS209&&PFS209.querySelector('.pfs-dlg');if(d)d.hidden=true;PFSD209=null}
function pfsAfter209(){PFSB209='';fs209Paint(true)}
function pfsEnd209(){const P=PM88;if(!P)return;const m=Math.floor(pEl88()/60000);
  if(P.hold)return pfsDlg209('여기까지 할까요?','',[{l:'끝내기',p:1,k:'Enter',f:()=>pAct88('end')},{l:'계속하기',f:()=>{}}]);
  if(P.phase==='break')return pfsDlg209('쉬는 시간을 끝낼까요?','',[{l:'끝내기',p:1,k:'Enter',f:()=>pAct88('end')},{l:'계속 쉬기',f:()=>{}}]);
  if(m>=1)return pfsDlg209('여기서 끝낼까요?',m+'분 했어요',[{l:'기록하고 끝내기',p:1,k:'Enter',f:()=>{pAct88('stop');pAct88('rec')}},{l:'기록 없이 끝내기',f:()=>pAct88('end')},{l:'계속하기',f:()=>{}}]);
  pfsDlg209('끝낼까요?','1분이 안 돼 기록 없이 끝나요',[{l:'끝내기',p:1,k:'Enter',f:()=>pAct88('end')},{l:'계속하기',f:()=>{}}])}
function pfsPP209(){const P=PM88;if(!P)return;if(P.hold)return;pAct88(P.run?'pause':'resume')}
function pfsClick209(e){
  const d=e.target.closest('[data-pfsd]');if(d){const a=PFSD209&&PFSD209.acts[+d.dataset.pfsd];pfsDlgClose209();if(a&&a.f)try{a.f()}catch(x){console.error(x)}pfsAfter209();return}
  if(e.target.classList.contains('pfs-dlg')){pfsDlgClose209();return}
  const r=e.target.closest('[data-pfsr]');if(r){PFSC209=0;pAct88('ds:'+r.dataset.pfsr);pfsAfter209();return}
  const b=e.target.closest('[data-pfs]');if(!b)return;const a=b.dataset.pfs,P=PM88;
  if(a==='close')fs209Close();
  else if(a==='jar'){b.classList.toggle('big')}
  else if(a==='full'){try{document.fullscreenElement?document.exitFullscreen():PFS209.requestFullscreen()}catch(x){}}
  else if(a==='night'){const on=!pfsCfg209().night;pfsSet209('night',on?1:0);PFS209.classList.toggle('night',on);fs209Paint(true)}
  else if(a==='warn'){const c=pset88();c.warn=!c.warn;save('config');toast(c.warn?'⏳ 5분 전 알림을 켰어요':'5분 전 알림을 껐어요');fs209Paint(true)}
  else if(a==='snd'){const c=pset88();c.snd=c.snd===false;save('config');fs209Paint(true)}
  else if(a==='pp'){pfsPP209();pfsAfter209()}
  else if(a==='ds'){if(P&&P.dsOn)pAct88('ds:end');else PFSC209=PFSC209?0:1;pfsAfter209()}
  else if(a==='plus'){if(P&&!P.hold){P.dur+=300000;pSave88();pfsAfter209()}}
  else if(a==='brk'){pAct88('brk');pfsAfter209()}
  else if(a==='next'){pAct88('next');pfsAfter209()}
  else if(a==='end'||a==='stop')pfsEnd209()}
/* 키보드: F만 바로, 나머지는 확인 창 → Enter 또는 같은 키 한 번 더 */
addEventListener('keydown',e=>{if(!PFS209||PFS209.hidden||e.ctrlKey||e.metaKey||e.altKey)return;
  const t=e.target;if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))return;
  const k=e.key.length===1?e.key.toLowerCase():e.key;
  if(PFSD209){if(k==='Escape'){e.preventDefault();e.stopPropagation();pfsDlgClose209();return}
    if(k==='Enter'||k===PFSD209.key){e.preventDefault();e.stopPropagation();const a=PFSD209.acts.find(x=>x.p)||PFSD209.acts[0];pfsDlgClose209();try{a.f&&a.f()}catch(x){console.error(x)}pfsAfter209()}return}
  const P=PM88;if(!P)return;
  if(k==='f'){e.preventDefault();e.stopPropagation();try{document.fullscreenElement?document.exitFullscreen():PFS209.requestFullscreen()}catch(x){}return}
  if(k===' '&&!P.hold){e.preventDefault();e.stopPropagation();pfsDlg209(P.run?'일시정지할까요?':'다시 시작할까요?','',[{l:P.run?'일시정지':'계속',p:1,k:'Enter · 스페이스',f:pfsPP209},{l:'취소',k:'Esc',f:()=>{}}],' ');return}
  if(k==='n'&&P.hold){e.preventDefault();e.stopPropagation();const w=P.phase==='work'&&pBrk88().m>0;pfsDlg209(w?'쉬는 시간을 시작할까요?':'다음 타임을 시작할까요?','',[{l:w?'쉬기 시작':'다음 시작',p:1,k:'Enter · N',f:()=>pAct88(w?'brk':'next')},{l:'취소',k:'Esc',f:()=>{}}],'n');return}
  if(k==='e'){e.preventDefault();e.stopPropagation();pfsEnd209();return}
  if(k==='d'&&P.phase==='work'&&!P.hold){e.preventDefault();e.stopPropagation();pfsDlg209(P.dsOn?'다시 집중할까요?':'딴짓을 기록할까요?','',[{l:P.dsOn?'다시 집중':'딴짓 기록',p:1,k:'Enter · D',f:()=>{if(P.dsOn)pAct88('ds:end');else PFSC209=1}},{l:'취소',k:'Esc',f:()=>{}}],'d');return}
  if(k==='Escape'){e.preventDefault();e.stopPropagation();pfsDlg209('전체 화면을 닫을까요?','타이머는 계속 돌아요',[{l:'닫기',p:1,k:'Enter · Esc',f:fs209Close},{l:'계속 보기',f:()=>{}}],'Escape')}},true);
/* 들어가는 길 */
pOpen88=(function(prev){return function(){const r=prev.apply(this,arguments);try{
  const sc=$('sheetC');if(!sc||!sheetCtx||!sheetCtx.pomo88||!PM88)return r;const row=sc.querySelector('.p207f');
  if(row&&!row.querySelector('[data-fs209]'))row.insertAdjacentHTML('beforeend','<button type="button" class="btn ghost sm" data-fs209="1">⛶ 전체 화면</button>')}catch(e){console.error(e)}return r}})(pOpen88);
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-fs209]');if(!b)return;e.preventDefault();e.stopPropagation();fs209Open()},true);
flMenu207=(function(prev){return function(root){const h=prev.apply(this,arguments);if(root&&root.dataset&&root.dataset.pip)return h;return `<button type="button" data-fl207="full">⛶ 전체 화면</button>`+h}})(flMenu207);
flAct207=(function(prev){return function(a,root,el){if(a==='full'){const m=root.querySelector('.fl88mn');if(m)m.hidden=true;fs209Open();return}return prev.apply(this,arguments)}})(flAct207);
