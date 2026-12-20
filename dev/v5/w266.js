/* ================= v13.222 (w266): 지운 기록이 엉뚱하게 지워지던 것 고침 + 🗑 지운 기록 보관함·되돌리기 (사용자 12/20 '하나 지우려고 했는데 입력한 게 지워졌네') =================
   원인: 날의 기록 목록(`day.entries`)은 **새 기록이 맨 앞**(applyEntry가 unshift)인데, 할 일 화면 '오늘 습관' 줄(`todayHabits`, v5j·v5n)의 ✓ 칩(되돌리기)은
         같은 카드 기록 중 `es[es.length-1]` = **가장 오래된 기록**을 지웠음. 운동을 두 번 적고(첫째는 페이스 있음·둘째는 없음) ✓를 눌러 '방금 건 지우기' 하면 첫째(페이스 있는 쪽)가 지워짐.
   고침: ① `todayHabits`가 돌려주는 `last`를 같은 카드의 **가장 늦은 기록**(시각 `tk68` 큰 순, 같으면 최근 입력)으로 다시 잡음(w245 `lastOf`와 같은 기준).
         ② `removeEntry` 맨 바깥 감쌈 — 사람이 누른 지우기(입력 1.2초 안)는 지운 기록 통째 사본을 `C.trash266`(최대 40개·30일)에 두고, 알림에 `되돌리기` 단추(8초).
         ③ 더보기 → 계정·백업 아래 `🗑 지운 기록 n` 단추 → 목록(이름·시각·거리·페이스)·[되돌리기]. 되돌림은 `applyEntry`(XP·골드·구슬 다시 더함, 할 일 상태는 그대로).
   기록하기·할 일 상태(t.cnt 등)는 건드리지 않음 — 할 일이 있던 기록이면 되돌린 뒤 할 일은 필요하면 직접 체크. */
(function(){
const cl=o=>JSON.parse(JSON.stringify(o));
/* ---------- ① '마지막' = 가장 늦은 기록 ---------- */
todayHabits=(function(prev){return function(){const out=prev.apply(this,arguments);
  try{const es0=((DAYS[dateKey()]||{}).entries)||[];
    out.forEach(x=>{if(!x||!x.a||!(x.n>1))return;
      const L=es0.map((e,i)=>({e,i})).filter(o=>o.e&&o.e.kind==='act'&&o.e.aid===x.a.id).sort((p,q)=>tk68(q.e).localeCompare(tk68(p.e))||(p.i-q.i));
      if(L.length)x.last=L[0].e})}catch(e){console.error(e)}
  return out}})(todayHabits);

/* ---------- ② 지운 기록 보관 ---------- */
let LAST=0;['pointerdown','click','keydown','touchend'].forEach(t=>addEventListener(t,()=>{LAST=Date.now()},true));
const SKIP=new Set(['quest','chest','boss','wbrave','badge']);
function pace(sec){sec=Math.round(+sec||0);if(!sec)return '';return Math.floor(sec/60)+"'"+String(sec%60).padStart(2,'0')+'"'}
function sum266(e){
  let s=String(e.name||'기록');
  try{const w=e.wk231;if(w&&Array.isArray(w.ex)){const r=w.ex.filter(x=>+x.km>0);
    if(r.length){const km=r.reduce((a,x)=>a+(+x.km||0),0),p=r.find(x=>+x.pc)||r[0];s+=` · ${Math.round(km*100)/100}km`+(p&&+p.pc?' · '+pace(p.pc):'')}
    if(+w.dur)s+=` · ${w.dur}분`}}catch(x){}
  return s}
function keep266(date,e){
  const L=(C.trash266=(C.trash266||[]).filter(x=>x&&x.e&&Date.now()-(+x.at||0)<30*864e5));
  L.unshift({d:date,at:Date.now(),e:cl(e)});if(L.length>40)L.length=40;save('config')}
removeEntry=(function(prev){return function(date,id){
  const d=DAYS[date],e=d&&(d.entries||[]).find(x=>x&&x.id===id);
  const ui0=e&&!SKIP.has(e.kind)&&!e.sl141&&!e.an66&&!e.nd263&&Date.now()-LAST<1200;
  const snap=ui0?cl(e):null;
  const r=prev.apply(this,arguments);
  try{if(snap&&!((DAYS[date]||{}).entries||[]).some(x=>x&&x.id===id)){keep266(date,snap);
    toastAct(`🗑 지웠어요 · ${sum266(snap)}`,'되돌리기',()=>restore266(snap.id),8000)}}catch(x){console.error(x)}
  return r}})(removeEntry);
function restore266(id){
  const L=C.trash266||[],i=L.findIndex(x=>x&&x.e&&x.e.id===id);if(i<0){toast('보관함에 없어요');return}
  const it=L[i],d=dayOf(it.d);
  if((d.entries||[]).some(x=>x&&x.id===it.e.id)){C.trash266=L.filter((_,j)=>j!==i);save('config');toast('이미 되돌려져 있어요');return}
  const e=cl(it.e),keep=ui.off;ui.off=0;
  try{commit(()=>{applyEntry(d,e)},[it.d])}finally{ui.off=keep}
  C.trash266=(C.trash266||[]).filter(x=>!(x&&x.e&&x.e.id===id));save('config');render();
  toast(`↩ 되돌렸어요 · ${sum266(e)}`)}
window.restore266=restore266;

/* ---------- ③ 더보기 → 계정·백업 아래 보관함 ---------- */
function open266(){
  const L=(C.trash266||[]).filter(x=>x&&x.e);
  const rows=L.length?L.map(x=>`<div class="tr266r"><div><b>${esc(sum266(x.e))}</b><div class="tiny muted">${esc(fmtD(x.d))} ${esc(x.e.t||'')} 기록 · ${esc(new Date(x.at).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'numeric',minute:'2-digit'}))}에 지움</div></div><button type="button" class="chipbtn" data-tr266="${esc(x.e.id)}">↩ 되돌리기</button></div>`).join('')
    :'<p class="muted small">최근 30일 안에 지운 기록이 없어요.</p>';
  openSheet(`<div class="sh"><h3>🗑 지운 기록</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div><p class="tiny muted" style="margin:0 0 8px">기록 줄의 ×·✓·되돌리기로 지운 기록을 30일 동안(최대 40개) 보관해요. 되돌리면 XP·골드도 다시 들어와요.</p>${rows}`)}
function draw266(){
  const box=$('acctBox');if(!box)return;
  let r=$('tr266');if(!r){r=document.createElement('div');r.id='tr266';r.className='reads141';const a=$('reads141');(a||box).after(r)}
  const n=(C.trash266||[]).filter(x=>x&&x.e).length;
  const h=`<button type="button" class="chipbtn" data-tr266open="1" aria-label="지운 기록 보기">🗑 지운 기록 ${n}</button><span class="tiny muted">잘못 지운 기록은 여기서 되돌려요</span>`;
  if(r.dataset.h!==h){r.dataset.h=h;r.innerHTML=h}}
render=(function(prev){return function(){const r=prev.apply(this,arguments);try{draw266()}catch(e){console.error(e)}return r}})(render);
addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-tr266open],[data-tr266]');if(!t)return;e.preventDefault();e.stopPropagation();
  if(t.dataset.tr266open){open266();return}
  const id=t.dataset.tr266;closeSheet();restore266(id)},true);
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['🗑 지운 기록 되돌리기','더보기 → 계정·백업 → 🗑 지운 기록 n','잘못 지운 기록을 30일 동안(최대 40개) 보관해요. 지운 직후 알림의 되돌리기로도 돼요.',()=>{location.hash='#more'},'지운 기록 휴지통 복구 되돌리기']])}})(F67);
})();
