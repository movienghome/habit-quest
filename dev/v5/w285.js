/* ================= v13.260 (w285): 홈 '내일·모레·날짜' 보기에서 주 N회 할 일 `🚫 안/못 함`을 누르면 그 보기 목록에서 사라짐 (사용자 1/2 "내일 할일에서 '오늘 안 함'을 누르면 목록에서 사라지게") ===============
   원인: 홈 오늘 칸을 '내일'로 바꿔 본 목록(w223 `dayTasks`)에서 우클릭 `🚫 오늘 안/못 함`은 '오늘'만 skip61에 넣는데(w267), 이 목록은 skip61을 안 보고 마감일만 봐서 줄이 그대로 남았음.
   고침: ① 이 목록 줄의 우클릭·꾹은 w270 `skipDay270`과 같은 길 — 메뉴가 `🚫 1/3(일) 안/못 함`(보고 있는 날짜)으로 바뀌고 그 날 skip61·마감을 옮김(주 횟수·☠·점수 그대로, 되돌리기 알림)
   ② `dayTasks`는 주 N회가 그 날 skip61에 들어 있으면 뺌(w223 직접). 오늘 보기는 w267 그대로. */
addEventListener('pointerdown',e=>{try{const d=window.HDAY223&&window.HDAY223();if(!d)return;const r=e.target.closest&&e.target.closest('#htList .trow[data-task]');if(!r)return;
  const t=TASKS[r.dataset.task];if(t&&wx91(t))DK270={id:t.id,k:d}}catch(x){}},true);
addEventListener('contextmenu',e=>{try{const d=window.HDAY223&&window.HDAY223();if(!d)return;const r=e.target.closest&&e.target.closest('#htList .trow[data-task]');if(!r)return;
  const t=TASKS[r.dataset.task];if(t&&wx91(t))DK270={id:t.id,k:d}}catch(x){}},true);
