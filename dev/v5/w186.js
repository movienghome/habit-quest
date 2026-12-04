/* ================= v13.70 (w186): 기록하기 카드 타일 정리 + 카드 영역·점수 한 번 고치기(사용자 12/4) =================
   ① 타일(.t96 .act): 영역 줄 `.ar186` = 주 영역 칩(.ar180, w180) + 보조 영역 글자(.ar103g, w103·w183). 모양은 v186.css(같은 높이·이름/영역/점수 줄 고정).
      `.why96`(w96 '요즘 이 시간 ×n'·'오늘 차례')은 짧게(⏰×n·📅 차례), 원래 글자는 title로.
   ② 한 번짜리 C.mig186(사용자 12/4 '모두 덤 방식이 낫다 · 나머지 방향 다 좋아'): 옛 ⇆ 나눔(a.ar2·a.r2) → 덤(a.ar2s, 몫 그대로·주 영역 100%) ·
      이름으로 고른 카드에 보조 영역 덤과 🔋를 맞춤 · 폭식/야식 참음 + 야식 나쁜 카드 합치기(doMerge151). 지난 기록은 안 바꿈(e.ar2·e.ar2s가 찍혀 있음).
      결과는 C.mig186.d, 되돌리기는 C.mig186.u(바꾸기 전 카드 값) — 알림 '되돌리기'. */
(function(){
const live=a=>a&&!a.doneAt&&!a.mg;
const nmx=s=>String(s||'').replace(/\s+/g,'');
const A=()=>Array.isArray(C.actions)?C.actions:[];
const aid=nm=>((C.areas||[]).find(x=>x.name===nm)||{}).id||'';
const isM=id=>typeof akOf101==='function'&&akOf101(id)==='m';

/* ---------- ① 타일 ---------- */
function short(t){t=String(t||'');let m=t.match(/요즘 이 시간(?:\s*×\s*(\d+))?/);if(m)return '⏰'+(m[1]?'×'+m[1]:'');if(/오늘 차례/.test(t))return '📅 차례';return t}
function deco(){const G=document.getElementById('actGroups'),B=document.getElementById('braveActs');
  [G,B].forEach(R=>{if(!R||!R.classList.contains('t96'))return;
    R.querySelectorAll('.act').forEach(r=>{const ab=r.querySelector('.ab');if(!ab)return;
      const a1=r.querySelector('.ar180:not(.ar186 .ar180)'),gs=[...r.querySelectorAll('.ar103g:not(.ar186 .ar103g)')];if(!a1&&!gs.length)return;
      let w=r.querySelector('.ar186');if(!w){w=document.createElement('span');w.className='ar186';ab.appendChild(w)}
      if(a1)w.insertBefore(a1,w.firstChild);gs.forEach(g=>{g.textContent=g.textContent.replace('＋','+');w.appendChild(g)})});
    R.querySelectorAll('.act .why96:not([data-w186])').forEach(y=>{const f=y.textContent;y.dataset.w186='1';y.title=f;y.textContent=short(f)})})}
window.deco186=deco;
renderLog=(function(prev){return function(){const r=prev.apply(this,arguments);try{deco()}catch(e){console.error(e)}return r}})(renderLog);
let raf=0;new MutationObserver(()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;try{deco()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});

/* ---------- ② 한 번짜리 카드 고치기 ---------- */
function setAr(a,id,p,D){if(!a||!id||id===a.area||isM(id))return;const L=Array.isArray(a.ar2s)?a.ar2s.filter(Boolean):[];const x=L.find(z=>z.a===id);
  if(x){if(x.p===p)return;x.p=p}else L.push({a:id,p});a.ar2s=L;D.push(a.name+' +'+((C.areas.find(z=>z.id===id)||{}).name||id)+' '+p+'%')}
function minCond(a,n,D){if(a.opts&&a.opts.length){let ch=0;a.opts.forEach(o=>{if(o&&o.tp!=='bad'&&o.tp!=='mid'&&a.type!=='bad'&&Math.abs(+((o.cond!=null&&o.cond!=='')?o.cond:a.cond)||0)<n){o.cond=n;ch=1}});
    if(a.type==='good'&&Math.abs(+a.cond||0)<n){a.cond=n;ch=1}if(ch)D.push(a.name+' 🔋+'+n);return}
  if(a.type==='good'&&Math.abs(+a.cond||0)<n){a.cond=n;D.push(a.name+' 🔋+'+n)}}
function find(re,f){return A().filter(a=>live(a)&&re.test(nmx(a.name))&&(!f||f(a)))}
function mig(){if(!C||C.mig186||typeof ready72!=='function'||!ready72()||!Array.isArray(C.actions))return 0;
  const U={};A().forEach(a=>{if(a&&a.id)U[a.id]=JSON.stringify(a)});
  C.mig186={at:gk76(),d:[]};const D=C.mig186.d,mind=aid('마음')||'mind',body=aid('몸')||'body';
  try{   // 폭식/야식: 참음 카드 + 나쁜 야식 카드 → 한 카드(▲ 참음 ▼ 먹음)
    const g=find(/(폭식|야식).*참/,a=>a.type==='good')[0],bs=find(/야식|폭식/,a=>a.type==='bad'&&!a.mg151),mg=window.doMerge151;
    if(g&&bs.length&&mg){const T=mg(g.id,bs.map(x=>x.id),'폭식/야식',g.area,'mg186ys');if(T){D.push('합침 '+g.name+' + '+bs.map(x=>x.name).join(' + ')+' → '+T.name);
      (T.opts||[]).forEach(o=>{if(o.tp==='good'&&Math.abs(+o.cond||0)<5)o.cond=5});setAr(T,mind,30,D)}}
    else if(g){minCond(g,5,D);setAr(g,mind,30,D)}}catch(e){console.error(e)}
  try{   // 옛 나눔 → 덤(몫 그대로, 주 영역은 100%)
    A().forEach(a=>{if(!live(a)||!a.ar2)return;const s=typeof ar2Of103==='function'?ar2Of103(a):a.ar2,p=typeof r2Of103==='function'?r2Of103(a):(+a.r2||50);
      if(s&&!isM(s)){setAr(a,s,p,D);delete a.ar2;delete a.r2}})}catch(e){console.error(e)}
  try{
    A().filter(a=>live(a)&&(a.sl152||/^수면시간$/.test(nmx(a.name)))).forEach(a=>setAr(a,mind,50,D));
    A().filter(a=>live(a)&&(a.bt151||/^취침시각$/.test(nmx(a.name)))).forEach(a=>setAr(a,mind,50,D));
    find(/^(술|과음|음주)$/).forEach(a=>setAr(a,mind,50,D));
    find(/^충동구매$/).forEach(a=>{setAr(a,mind,30,D);
      let ch=0;(a.opts||[]).forEach(o=>{if(o&&(o.tp==='bad'||(!o.tp&&a.type==='bad'))&&!Math.abs(+((o.gold!=null&&o.gold!=='')?o.gold:a.gold)||0)){o.gold=20;ch=1}});if(!(a.opts||[]).length&&a.type==='bad'&&!(+a.gold)){a.gold=-20;ch=1}
      if(ch)D.push(a.name+' ▼ 💰−20')});
    find(/^무지출데이$/).forEach(a=>{minCond(a,2,D);setAr(a,mind,30,D)});
    find(/^절약했다$/).forEach(a=>{minCond(a,2,D);setAr(a,mind,30,D)});
    find(/피드/,a=>/쇼츠/.test(a.name)).forEach(a=>setAr(a,body,20,D));
    find(/걱정|뉴스/,a=>a.type==='bad').forEach(a=>setAr(a,body,20,D));
    find(/^30분이상걷기$/).forEach(a=>setAr(a,mind,30,D));
    find(/^산책$/).forEach(a=>setAr(a,body,30,D));
    find(/^집청소$/).forEach(a=>setAr(a,mind,20,D));
    find(/시나리오/,a=>a.type==='good').forEach(a=>setAr(a,mind,30,D))}catch(e){console.error(e)}
  C.mig186.u=Object.keys(U).filter(id=>{const a=A().find(x=>x.id===id);return a&&JSON.stringify(a)!==U[id]}).map(id=>U[id]);
  save('config');
  if(D.length)setTimeout(()=>{try{toastAct(`🃏 카드 영역·점수 ${D.length}건 고침(12/4 답대로) — 편집 → 행동/습관에서 보기`,'되돌리기',undo)}catch(_){toast(`🃏 카드 영역·점수 ${D.length}건 고침`)}},1800);
  return D.length}
function undo(){const m=C.mig186;if(!m||!Array.isArray(m.u))return;
  try{const T=A().find(a=>a&&a.id==='mg186ys'&&a.mg151);if(T&&window.unmerge151)window.unmerge151(T.id,true)}catch(e){console.error(e)}
  m.u.forEach(s=>{try{const o=JSON.parse(s),i=A().findIndex(a=>a&&a.id===o.id);if(i>=0)C.actions[i]=o}catch(e){}});
  m.u=[];m.undone=gk76();save('config');render();toast('🃏 카드 고친 것을 되돌렸어요')}
window.mig186=mig;window.undo186=undo;
render=(function(prev){return function(){try{if(typeof tOK64!=='function'||tOK64())mig()}catch(e){console.error(e)}return prev.apply(this,arguments)}})(render);

F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['🃏 카드 타일 영역 줄','기록하기 → 📌 자주 쓰는 카드(칸 보기)','칸마다 이름 · 영역 · 점수 줄이 같은 자리에 있어요. 진한 칩이 주 영역, 옆의 작은 `+마음`은 덤을 받는 보조 영역이에요. `⏰×3`은 요즘 이 시간에 자주 했다는 뜻.',()=>{location.hash='#log'},'타일 영역 보조 칩']])}})(F67);
})();
