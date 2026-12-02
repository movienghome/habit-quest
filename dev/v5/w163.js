/* v13.54 (11/14 사용자 요청 N2 "할 일을 '관리' 목록 위로 끌어다 놓으면 관리로 들어가게"):
   할 일 화면에서 할 일 줄을 `🧽 관리`(왼쪽 목록의 🧽 관리 · 오늘 목록 끝의 🧽 관리 n 칩)에 끌어 놓으면 관리로 들어감.
   · 반복이 있으면 바로 관리로(알림 '되돌리기') · 반복이 없으면 기존 주기 메뉴(매일·n일마다·평일·요일·주 N회·✎ 자세히)가 그 자리에서 뜸 — 새 창·새 규칙 없음, 클릭 수는 끌기 한 번 + (반복 없을 때) 메뉴 한 번
   · 여러 개 고름(☑)이면 한꺼번에(반복 없던 것만 같은 주기 적용) · 이미 관리거나 루틴·단계·식단 칸이면 안 받음(관리로 옮기기 창 `ok`와 같은 조건)
   · 눌러서 옮기기(상세 🧽 · 우클릭 · 입력칸 %)와 같은 함수(`careToggle76`·`careOn77`·`cycleMenu77`)만 거침. 새 저장 키 없음. */
(function(){
const okCare=t=>!!(t&&t.status===0&&!t.care76&&!t.rid&&!t.cb76&&!t.ml80&&!isStep62(t));
const careEl=(x,y)=>{if(DND.ghost)DND.ghost.style.display='none';let u=null;try{u=document.elementFromPoint(x,y)}finally{if(DND.ghost)DND.ghost.style.display=''}
  return u&&u.closest?u.closest('[data-tsel="care"],.c76h'):null};
dndMove=(function(prev){return function(x,y){prev.apply(this,arguments);
  try{if(!(DND.on&&DND.kind==='task')||!okCare(TASKS[DND.id]))return;const el=careEl(x,y);if(!el)return;
    clearHi();DND.drop={type:'tosmart',k:'care'};el.classList.add('drop-hi')}catch(e){console.error(e)}}})(dndMove);
bulkDrop=(function(prev){return function(id,drop){
  if(!(drop&&drop.type==='tosmart'&&drop.k==='care'))return prev.apply(this,arguments);
  const ids=(ui.msel&&ui.msel.has(id))?mselIds():[id],ts=ids.map(i=>TASKS[i]).filter(okCare);
  if(!ts.length){toast('이미 관리거나 관리로 옮길 수 없는 할 일이에요');return}
  const el=document.querySelector('[data-tsel="care"]')||document.querySelector('.c76h'),r=el&&el.getBoundingClientRect();
  lastPt=r?{x:r.left+r.width/2,y:r.bottom}:{x:innerWidth/2,y:innerHeight/2};
  if(ts.length===1){careToggle76(ts[0]);return}
  const bak=ts.map(t=>({id:t.id,rep:t.rep?clone(t.rep):null,due:t.due||null}));
  const go=n=>{ts.forEach(t=>careOn77(t,(t.rep&&t.rep.f)?0:n));save('config');render();
    toastAct(`🧽 ${ts.length}개를 관리로 옮겼어요 · 원래 목록에도 그대로 있어요`,'되돌리기',()=>{bak.forEach(b=>{const t=TASKS[b.id];if(!t)return;setCare76(t,false);t.rep=b.rep;t.due=b.due;saveTask(t)});render()},7000)};
  if(ts.some(t=>!(t.rep&&t.rep.f)))cycleMenu77(ts.find(t=>!(t.rep&&t.rep.f)),lastPt.x,lastPt.y,go);else go(0)}})(bulkDrop);
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['🧽 끌어서 관리로 넣기','할 일 화면 → 할 일 줄을 꾹(PC는 그냥) 눌러 왼쪽 🧽 관리 또는 목록 끝 🧽 관리 칩 위에 놓기','반복이 있으면 바로 관리로 들어가고, 반복이 없으면 주기 메뉴(매일·며칠마다·요일·주 N회)가 떠요. ☑ 여러 개를 고른 채 끌면 한꺼번에예요',()=>{location.hash='tasks'},'끌어서 관리로 넣기 드래그 관리 등록']])}})(F67);
})();
