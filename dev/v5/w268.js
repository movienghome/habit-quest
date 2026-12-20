/* ===== v13.227 (w268, 12/20 사용자): 홈 '오늘 한 일' 줄 우클릭(폰은 꾹) = 그 기록의 카드 메뉴(기록하기·위 고정·오늘 기록 취소·설명·통계·편집·편집 목록에서 보기) =====
   · v13.213의 통계·기록하기에서 고치기·다른 날 보기·편집 화면 메뉴는 없앰(사용자: 필요 없음).
   · 줄 → 카드: 기록의 `e.aid` → 할 일로 끝낸 줄은 `t.aid` → 일퀘 줄은 그 일퀘의 카드(`q.action`). 카드가 없는 줄은 할 일 메뉴, 그것도 없으면 ✎ 고치기·🗑 지우기.
   · 제목 줄·빈 곳·식사 횟수 줄은 메뉴를 띄우지 않고 브라우저 기본 메뉴(홈 칸 접기·순서는 원래 오늘 한 일엔 없었음). */
function entOfLi268(li){let x=li.querySelector(':scope > [data-rm][data-date]');
  if(!x&&li.classList.contains('g174w')){   /* 묶음 머리(같은 카드 여러 번·관리 n개): 맨 위 기록의 카드 / 루틴 묶음은 메뉴 없음 */
    if(String(li.dataset.g174w||'').includes('|rt|'))return null;x=li.querySelector('.g174l > li > [data-rm][data-date]')}
  if(!x)return null;const d=dayOf(x.dataset.date),e=(d.entries||[]).find(z=>z.id===x.dataset.rm);return e?{d,e,x}:null}
function cardOf268(e){let a=e.aid&&C.actions.find(z=>z.id===e.aid);if(a)return a;
  if(e.kind==='task'&&e.tid){const t=TASKS[e.tid];if(t&&t.aid){a=C.actions.find(z=>z.id===t.aid);if(a)return a}}
  if(e.kind==='quest'){const q=(C.dailies||[]).find(z=>z.id===e.qid);if(q&&q.action&&!String(q.action).startsWith('@')){a=C.actions.find(z=>z.id===q.action);if(a)return a}}
  return null}
/* 줄을 받아 메뉴를 여는 함수를 돌려줌(열 수 없는 줄이면 null) */
function logMenu268(li){const r=entOfLi268(li);if(!r)return null;const {e,x}=r,a=cardOf268(e);
  if(a)return (px,py)=>actMenu61(a,px,py);
  const t=e.kind==='task'&&e.tid&&TASKS[e.tid];if(t&&typeof taskMenu61==='function')return (px,py)=>taskMenu61(t,px,py);
  return (px,py)=>menu61(px,py,esc(e.name||'기록'),[
    {l:'✎ 고치기',dis:!li.hasAttribute('data-entry'),f:()=>li.click()},
    '-',{l:'🗑 이 기록 지우기',bad:1,f:()=>x.click()}])}
