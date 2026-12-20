/* v13.226 (w267): 주 N회(rep.f==='x') 할 일 '🚫 오늘 안/못 함' — 마감이 앞날이라 목록 '내일·다음 7일'에 떠 있는 주 N회 할 일은 '오늘은 건너뛰기'가 아무 일도 안 했음
   (skipToday61이 due<=오늘일 때만 due를 옮김). 사용자 12/20 "편집 강의 들을 시간이 없는데 목록에 자꾸 떠 있어서 스트레스".
   ① 마감이 오늘·지난 날이거나 오늘 자리(sl91)가 있으면 예전 그대로(자리만 뺌 / 마감을 다음 주로). ② 그 밖(마감이 앞날)엔 오늘 skip61에 넣고 목록에서 오늘 하루만 숨김
   (taskMatches 맨 바깥 — '전체'·끝낸 일·검색은 그대로). 주 횟수(n/N)·☠·점수·⚠ 계산은 그대로, 되돌리기 알림. 내일이 되면 다시 뜸. */
const k267=()=>midKey68();
const hid267=t=>!!(t&&typeof wx91==='function'&&wx91(t)&&Array.isArray(t.skip61)&&t.skip61.includes(k267()));
taskMatches=(function(prev){return function(t,sel){
  try{if(hid267(t)&&sel!=='all'&&sel!=='done'&&!(typeof ui!=='undefined'&&ui.tq71&&String(ui.tq71).trim()))return false}catch(e){}
  return prev.apply(this,arguments)}})(taskMatches);
skipToday61=(function(prev){return function(t){
  try{if(t&&typeof wx91==='function'&&wx91(t)){
      const k=k267(),hasSlot=!!(t.sl91&&t.sl91[k]!==undefined),due=!!(t.due&&t.due<=dateKey());
      if(!hasSlot&&!due){
        const old=(t.skip61||[]).slice();
        t.skip61=[...new Set([...old.filter(d=>d>=addDays(k,-14)),k])];saveTask(t);save('config');render();
        const N=+t.rep.n||3,n=wkCnt91(t,weekStart(k));
        toastAct(`'${t.title}' 오늘은 안/못 함으로 뒀어요 (오늘 목록에서만 숨김 · 이번 주 ${n}/${N} 그대로 · ☠ 없음 · 내일 다시 떠요)`,'되돌리기',()=>{if(old.length)t.skip61=old;else delete t.skip61;saveTask(t);save('config');render()},8000);
        return}}}catch(e){console.error(e)}
  return prev.apply(this,arguments)}})(skipToday61);
