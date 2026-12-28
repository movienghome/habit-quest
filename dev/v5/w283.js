/* ================= v13.252 (w283): 🧽 어항 환수가 주기에 안 맞게 '오늘 차례'로 뜨던 것 · 📦 묶음 날짜 변경은 통째로 · Ctrl+Shift+R 관리 줄에서도 (사용자 12/28) =================
   ① 원인(찾은 것): 카드(기록하기)로 적은 기록이 '지난 날'이거나 '아직 차례 전'이면 같은 카드의 관리·완료 후 N일 반복 할 일의 차례(due)가 안 넘어갔음 —
      `habAuto`(v5n)·w244 `cand244`는 '오늘' 기록·차례가 오늘 이하일 때만 처리. 그러면 통계 달력(카드 기록 기준)엔 12/25 ✓ 인데 할 일은 옛 차례(12/22 등)에 남아 '오늘 차례'로 뜸.
      고침: 위 두 길이 못 잡은 카드 기록(지난 날·차례 전)도 같은 길(e.tid·prevDue — 기록을 지우면 되돌아감)로 '한 날'부터 다시 셈(`cardCare283`). 후보가 하나(또는 이름이 카드와 같은 하나)일 때만.
   ② 이미 어긋난 것 바로잡기(`heal283`, render 앞): 열린 관리·완료 후 N일 'n일마다' 할 일에 이 할 일의 끝낸 기록(e.tid)이 t.last보다 나중인데 차례가 그 날 + n일보다 앞이면(다른 기기가 옛 값으로 덮은 뒤 등) 차례를 한 날 + n일로. 끝낸 뒤에 사용자가 직접 날짜를 바꿨으면(`t.dset72`) 안 건드림. 한 세션에 같은 할 일 2번까지. (v13.253 뒤 고침: `t.last`가 이미 그 날이어도·습관 표시(habRoll이 차례를 오늘로 당김)가 있어도 바로잡음, 사용자 직접 날짜 선택은 `t.mv283` 표시로만 존중)
   ④ 🙆 관리 ⋯ 메뉴 `아직 안 해도 됨`(`okYet283`, w130 메뉴 줄·w233 순서) — 사용자 12/28 안 A.
   ③ 묶음(머리 + 묶인 할 일 `t.parent`) 날짜를 바꾸면 묶인 할 일도 같은 일수만큼 같이 이동 — 미루기(`postpone`)·관리 '다른 날짜로'(`move130` — w130 안에서 `window.UI283` 깃발)·할 일 상세 날짜(`tsCommit`)·캘린더 끌어 놓기(`dndEnd`, 한 개 끌 때)·목록 여러 개 고르기 오늘/내일(`bulk`). 끝낸 일·루틴 단계·날짜 없는 하위는 그대로. 끝내서 다음 차례로 넘어가는 건 해당 없음(사용자가 날짜를 고른 길만). */
(function(){
const kids283=t=>(typeof kidsOf==='function'?kidsOf(t.id):[]).filter(k=>k&&k.status===0&&!k.rid&&!(typeof isStep62==='function'&&isStep62(k)));
/* ---- ③ 묶음 통째 이동 ---- */
let BUSY283=false;window.UI283=0;
saveTask=(function(prev){return function(t){
  try{if(window.UI283>0&&t&&t.id&&typeof SN72!=='undefined'){const p0=SN72.get(t.id);if(p0&&t.due!==p0.due&&t.status===0)t.mv283=midKey68()}}catch(e){}
  try{if(window.UI283>0&&!BUSY283&&t&&t.id&&t.status===0&&!t.rid&&typeof SN72!=='undefined'){const p=SN72.get(t.id);
    if(p&&p.due&&t.due&&t.due!==p.due){const ks=kids283(t).filter(k=>k.due);
      if(ks.length&&!(ui&&ui.msel&&ui.msel.size>1&&[...ui.msel].some(id=>(TASKS[id]||{}).parent===t.id))){
        const d=diffDays(t.due,p.due);BUSY283=true;
        try{ks.forEach(k=>{k.due=addDays(k.due,d);if(k.end71)k.end71=addDays(k.end71,d);if(k.cs126)delete k.cs126;saveTask(k)})}finally{BUSY283=false}
        window.__moved283=(window.__moved283||0)+ks.length;
        setTimeout(()=>{try{toast(`📦 묶인 할 일 ${ks.length}개도 같이 옮겼어요`)}catch(e){}},120)}}}}catch(e){console.error(e);BUSY283=false}
  return prev.apply(this,arguments)}})(saveTask);
function flag(f){return function(){window.UI283++;try{return f.apply(this,arguments)}finally{window.UI283--}}}
postpone=flag(postpone);
tsCommit=flag(tsCommit);
dndEnd=flag(dndEnd);
bulk=flag(bulk);

/* ---- ① 카드 기록 → 관리·완료 후 반복 할 일 차례 (지난 날·차례 전) ---- */
function cand283(a){
  const L=Object.values(TASKS).filter(t=>t&&t.status===0&&t.aid===a.id&&t.rep&&t.rep.f==='d'&&(t.rep.after||t.care76)&&!t.rid&&!t.cb76&&!(typeof isStep62==='function'&&isStep62(t))&&!(typeof isFold132==='function'&&isFold132(t)));
  if(L.length<=1)return L[0]||null;
  const M=L.filter(t=>String(t.title||'').trim()===String(a.name||'').trim());
  return M.length===1?M[0]:null}
function cardCare283(day,e){
  if(e.tid||!C.mig57||!day||!day.date||!(e.kind==='act'&&e.aid&&e.type==='good'))return;
  const D=day.date,td=dateKey();if(D>td)return;
  const a=(C.actions||[]).find(x=>x.id===e.aid);if(!a)return;
  const t=cand283(a);if(!t||(t.last&&t.last>=D))return;
  e.tid=t.id;e.prevDue=t.due||null;e.prevStatus=0;e.prevCnt=t.cnt||0;
  t.cnt=(t.cnt||0)+1;t.last=D;
  const nd=addDays(D,Math.max(1,+t.rep.i||1));
  if(!t.due||nd>t.due){t.due=nd;delete t.skull}
  saveTask(t)}
{const prev=habAuto;habAuto=function(day,e){prev.apply(this,arguments);try{cardCare283(day,e)}catch(x){console.error(x)}}}

/* ---- ② 어긋난 차례 바로잡기 ---- */
const HC283={};
function heal283(){
  if(typeof ready72!=='function'||!ready72()||typeof tasksReady==='undefined'||!tasksReady||!tOK64())return;
  const td=midKey68();
  Object.values(TASKS).forEach(t=>{
    if(!t||t.status!==0||!t.rep||t.rep.f!=='d'||!(t.rep.after||t.care76)||!t.due||t.due>td||t.rid||t.cb76||(HC283[t.id]||0)>=2)return;
    if(typeof isFold132==='function'&&isFold132(t))return;
    const ac=t.aid&&(C.actions||[]).find(x=>x.id===t.aid),own=!!(ac&&cand283(ac)===t);   // 카드(기록하기)로만 적은 기록도 — 그 카드의 후보가 이 할 일 하나일 때
    let D=null;for(let i=0;i<=60;i++){const k=addDays(td,-i),d=DAYS[k];if(d&&(d.entries||[]).some(e=>e&&(e.tid===t.id||(own&&!e.tid&&e.kind==='act'&&e.type==='good'&&e.aid===t.aid)))){D=k;break}}
    if(!D||(t.mv283&&t.mv283>=D))return;   // 끝낸 뒤 사용자가 날짜를 직접 고른 것(mv283)만 존중 — dset72는 habRoll 같은 자동 저장에도 찍혀 못 씀
    const nd=addDays(D,Math.max(1,+t.rep.i||1));if(nd<=t.due)return;
    HC283[t.id]=(HC283[t.id]||0)+1;if(!t.last||t.last<D)t.last=D;t.due=nd;delete t.skull;saveTask(t)})}
render=(function(prev){return function(){try{heal283()}catch(e){console.error(e)}return prev.apply(this,arguments)}})(render);
window.heal283=heal283;


/* ---- 🙆 관리 '아직 안 해도 됨'(사용자 12/28, 안 A) — 이번 차례를 주기의 절반만큼 미루고 날짜를 `t.ok283`(최근 5번)에 쌓음. 최근 5번 중 3번이면 'n일마다'는 주기 늘리기를 제안(받아야만 바뀜) ---- */
function half283(t){const r=t.rep,i=Math.max(1,+r.i||1);
  if(r.f==='d')return Math.max(1,Math.ceil(i/2));
  if(r.f==='w')return Math.max(1,Math.ceil(7*i/((r.wd&&r.wd.length)||1)/2));
  if(r.f==='m')return Math.max(1,Math.ceil(30*i/((r.md&&r.md.length)||1)/2));return 1}
window.okLabel283=t=>t&&t.rep&&t.rep.f&&t.rep.f!=='x'?`+${half283(t)}일${(t.ok283||[]).length?' · '+(t.ok283||[]).length+'번째':''}`:'';
window.okYet283=function(t){
  if(!t||!t.rep||!t.rep.f||t.rep.f==='x'||!t.due)return;
  const td=midKey68(),snap=clone(t),n=half283(t),base=t.due>td?t.due:td,nd=addDays(base,n);
  delete t.cs126;t.due=nd;delete t.skull;t.dset72=Date.now();t.mv283=td;t.ok283=[...(t.ok283||[]),td].slice(-5);
  const back=()=>{Object.keys(t).forEach(x=>delete t[x]);Object.assign(t,clone(snap));saveTask(t);render()};
  const offer=t.rep.f==='d'&&t.ok283.length>=3;
  if(offer)t.ok283=[];
  saveTask(t);render();
  if(offer){const i=Math.max(1,+t.rep.i||1),ni=Math.ceil(i*1.5);
    toastAct(`🙆 '${t.title}' 아직 안 해도 됨이 최근 5번 중 3번이에요 · 주기를 ${i}일 → ${ni}일로 늘릴까요?`,`${ni}일로 늘리기`,()=>{t.rep={...t.rep,i:ni};saveTask(t);render();toast(`'${t.title}' 이제 ${repLabel(t.rep)}`)},9000)}
  else toastAct(`🙆 '${t.title}' 아직 안 해도 됨 · 다음 ${dueLabel(nd)} (${(t.ok283||[]).length}번째)`,'되돌리기',back,7000)};

/* ---- 내일로 미루기 단축키(Ctrl+Shift+R·Alt+R)가 관리 창 줄 위에서도 (줄 `data-d128r`) ---- */
document.addEventListener('mouseover',e=>{const r=e.target.closest&&e.target.closest('[data-d128r]');if(r&&!e.target.closest('[data-task],[data-ctask]'))hoverTask=r.dataset.d128r});
})();
