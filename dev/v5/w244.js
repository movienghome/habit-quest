/* ================= v13.184 (w244): 📌 빠른 기록·카드 기록이 🧽 관리·☑ 일퀘 할 일도 같이 끝냄 (사용자 12/15 '가계부 기록을 빠른 기록에서 체크하니까 관리-일퀘에서 체크 표시가 안 된 채로 남아있어') =================
   원인: `habAuto`(v5n)는 카드를 직접 기록하면 그 카드의 '🔁 습관' 할 일(`t.hab`) **하나**만 끝냈음. 관리(`t.care76`)·일퀘(`t.quest`)로 따로 만든 반복 할 일(같은 카드 `t.aid`, `hab` 없음)은
   기록이 있어도 '오늘 함'이 안 됐음(`didToday106`은 기록의 tid가 있어야 함). 고침: 습관 할 일이 없을 때 같은 카드의 관리·일퀘 반복 할 일을 찾아 같은 길(e.tid·prevDue — 기록을 지우면 되돌아감)로 끝냄.
   후보 = 열린 반복 할 일(루틴 머리·관리 블록·단계 제외) 중 `t.aid`가 같고 관리·일퀘이며 차례(due)가 오늘 이하. 둘 이상이면 제목이 카드 이름과 같은 것, 그래도 여럿이면 건드리지 않음(엉뚱한 걸 끝내지 않게).
   관리는 '한 날'부터 다시 셈(completeTask w76과 같음). 점수는 카드 기록 그대로(할 일 쪽 점수 없음). */
(function(){
function cand244(a,day){
  const L=Object.values(TASKS).filter(t=>t&&t.status===0&&t.aid===a.id&&(t.care76||t.quest)&&t.rep&&t.rep.f&&t.rep.f!=='x'&&!t.rid&&!t.cb76&&t.due&&t.due<=day.date&&!(typeof isStep62==='function'&&isStep62(t)));
  if(L.length<=1)return L[0]||null;
  const M=L.filter(t=>String(t.title||'').trim()===String(a.name||'').trim());
  return M.length===1?M[0]:null}
const prev=habAuto;
habAuto=function(day,e){
  prev.apply(this,arguments);
  try{
    if(e.tid||!C.mig57||!day||day.date!==dateKey())return;
    if(!(e.kind==='act'&&e.aid&&e.type==='good'))return;
    const a=C.actions.find(x=>x.id===e.aid);if(!a)return;
    const t=cand244(a,day);if(!t)return;
    e.tid=t.id;e.prevDue=t.due;e.prevStatus=0;e.prevCnt=t.cnt||0;
    t.cnt=(t.cnt||0)+1;t.last=day.date;
    const fromDone=t.care76||t.rep.after;
    let nx=nextDue(t.rep,fromDone?day.date:t.due),g=0;while(nx&&nx<=day.date&&g++<60)nx=nextDue(t.rep,nx);
    if(nx)t.due=nx;else{t.status=2;t.doneAt=day.date}
    saveTask(t);
  }catch(x){console.error(x)}};
})();
