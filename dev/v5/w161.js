/* v13.52 (12/2 사용자 "같은 날 ○ 두 번이면 기록이 두 번 쌓임 — 고쳐줘. 여러 번 한 건 기록하기 카드로 하니까"):
   주 N회 할 일(`rep.f==='x'`)·관리는 '그날 했나'가 기준(하루에 몇 번이든 1)인데 ○를 또 누르면 기록·경험치가 한 줄 더 쌓였음(두 기기에서 동시에 눌렀을 때 등).
   → 그날(curDay — 지난 날 '했어요'도 그 날) 이 할 일로 이미 적은 기록이 있으면 새로 안 적고 알려 줌. 여러 번 한 건 기록하기 카드로 적으면 됨(카드는 그대로 여러 번). */
(function(){
completeTask=(function(prev){return function(t,ctx){
  try{if(t&&t.rep&&(t.rep.f==='x'||isCare76(t))&&t.status===0){const day=curDay();
    if(day&&(day.entries||[]).some(e=>e&&e.tid===t.id)){toast(`'${t.title}'은 이 날 이미 했어요 · 여러 번 했으면 기록하기 카드로 적어요`);return}}}catch(e){console.error(e)}
  return prev.apply(this,arguments)}})(completeTask);

/* 관리 기록을 순서 없이 되돌릴 때(어제 걸 지우는데 오늘 것이 남는 등): 옛 되돌리기는 '그 기록 직전 상태'로 돌려서 남은 기록보다 앞선 due·last가 됨
   → 남은 기록 중 가장 나중 날 L을 찾아 last=L · due가 L 이하면 L+n일(n일마다 관리만)로 바로잡음. */
undoTaskFrom=(function(prev){return function(e){
  const r=prev.apply(this,arguments);
  try{const t=e&&e.tid&&TASKS[e.tid];if(t&&isCare76(t)&&t.rep.f==='d'&&t.status===0){
    let L=null;Object.keys(DAYS).forEach(k=>{if(k>dateKey()||(L&&k<=L))return;if((DAYS[k].entries||[]).some(x=>x&&x.tid===t.id))L=k});
    if(L){let ch=false;if(t.last!==L){t.last=L;ch=true}const nd=addDays(L,Math.max(1,+t.rep.i||1));if(!t.due||t.due<=L){t.due=nd;ch=true}if(ch)saveTask(t)}}}catch(x){console.error(x)}
  return r}})(undoTaskFrom);
})();
