/* v13.91 (w205): 🍅 뽀모도로로 한 일이 시간표에 실제 한 시간으로 남음 (사용자 12/6 — 시나리오 쓰기 3타임 했는데 시간표에 시간이 안 떴음)
   원인: 뽀모도로가 끝나면 w106 `pLink106`이 반복 할 일을 '오늘 한 걸로'(하루 한 번)·구슬만 기록했고, 그 기록엔 시각 정보가 없어
   시간표엔 종일 칸 ✓ 칩으로만 떴음(`e.ct105`·`e.st`·`e.dur` 없음 → 시각·길이를 알 길이 없음).
   고침(`pLog88` 맨 바깥 감쌈 `pt205`, 꽉 채운 일 한 타임마다):
   ① 뽀모도로 줄에 `a`(시작 'HH:MM') 기록 · 구슬 기록(`kind:'jar'`, 이번 타임 것)에 `st`(시작)·`dur`(분) → 캘린더 '실제로 한 시간' 줄에 막대.
   ② 그 타임이 할 일을 오늘 한 걸로 만든 것이면(`row.tid`) 그 기록에 `ct105`=시작 시각·`cdur205`=분·`pm205`=1 → 시간표에 그 시각 ✓ 블록(길이 = 실제 한 분).
   ③ 같은 할 일의 다음 타임이 30분 안에 이어지면(쉬는 시간 포함) `cdur205`를 끝까지 늘려 ✓ 블록 하나로 이음. 30분 넘게 떨어지면 따로 두고 막대 줄에만 남김.
   ④ ✓ 블록 높이: `e.cdur205`가 있으면 그것, 없으면 예전대로 할 일 길이(w105 `calAfter77` 직접 고침).
   ⑤ 같이 고친 옛 버그: w106 `pLink106`이 방금 만든 할 일 기록을 `entries.slice(n0)`로 찾았는데 새 기록은 배열 맨 앞에 들어가서(unshift) 늘 못 찾았음
      → 뽀모도로 줄에 `tid`가 안 남고 `✓ … 오늘 한 걸로 기록했어요 · 되돌리기` 알림도 한 번도 안 떴음. 기록 id를 전후로 비교해 찾도록 다시 선언.
   ⑥ 홈 '오늘' 카드 줄에도 `✓ 오늘 함`(w106 `doneMark106`은 할 일 탭만 달았음 → 홈 오늘 카드에선 오늘 한 주 N회 줄이 안 한 것처럼 보였음). 같은 표시 `.c106ok`를 홈 줄에도 `render` 맨 바깥에서.
   새 저장 키 없음(기록 필드 `cdur205`·`pm205`·뽀모도로 줄 `a`). 시각을 사용자가 손으로 바꾸면(`setCt105`) `pm205`는 그대로 두되 이어 늘리기는 안 함(시작 시각이 달라졌으면 멈춤). */
(function(){
const hm=d=>('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);
function cur205(){const d=curDay();return {k:d.date||gk76(),d}}
function patch205(k,e,f){try{const n=clone(e);f(n);replaceEntry(k,e,n);return n}catch(x){console.error(x);return null}}
pLink106=function(row){const c=C.pomo88||{};if(c.link106===0)return;const t=pTask106(row.k);if(!t||didToday106(t))return;
  const day=curDay(),date=day.date,before=new Set((day.entries||[]).map(x=>x.id));
  try{completeTask(t,{direct:1})}catch(e){console.error(e);return}
  const d2=DAYS[date]||day,e=(d2.entries||[]).find(x=>x.tid===t.id&&!before.has(x.id));if(!e)return;row.tid=t.id;save('config');
  toastAct(`✓ '${t.title}'도 오늘 한 걸로 기록했어요 · 🍅 ${row.k}`,'되돌리기',()=>{try{removeEntry(date,e.id)}catch(x){console.error(x)}},7000)};
pLog88=(function(prev){return function(row){
  const k0=(function(){try{return gk76()}catch(e){return null}})();
  const r=prev.apply(this,arguments);
  try{if(row&&row.f===1&&row.k){
    const w=Math.round((row.s||0)/60)||pget88().w,end=new Date(),st=new Date(end.getTime()-w*60000),sh=hm(st),eh=hm(end);
    row.a=sh;
    const k=k0||gk76(),day=DAYS[k];if(!day)return r;
    // ① 이번 타임 구슬 기록(🍅 노트가 붙은 가장 마지막 jar 기록 중 아직 시각 없는 것)
    const j=(day.entries||[]).filter(e=>e.kind==='jar'&&/🍅/.test(e.note||'')&&!e.st).pop();
    if(j)patch205(k,j,n=>{n.st=sh;n.dur=w});
    // ② ③ 오늘 한 걸로 만든 할 일 기록
    const t=pTask106(row.k),ents=(DAYS[k].entries||[]).filter(e=>t&&e.tid===t.id);
    const e=ents[ents.length-1];
    if(e&&row.tid===t.id&&!e.pm205){patch205(k,e,n=>{n.ct105=sh;n.cdur205=w;n.pm205=1;n.pe205=eh})}
    else if(e&&e.pm205&&e.pe205){
      const gap=toMin(sh)-toMin(e.pe205);
      if(gap>=-2&&gap<=30)patch205(k,e,n=>{n.cdur205=Math.max(1,toMin(eh)-toMin(n.ct105));n.pe205=eh})}
    try{save('config')}catch(x){}
  }}catch(x){console.error(x)}
  return r}})(pLog88);
function homeMark205(){try{const g=gk76();document.querySelectorAll('#homeGrid .trow[data-task]').forEach(el=>{const t=TASKS[el.dataset.task];
  if(!t||t.status!==0||!(t.rep&&t.rep.f)||el.querySelector('.c106ok'))return;const did=t.last===g||(t.pd73&&t.pd73.d===g);if(!did)return;
  const m=el.querySelector('.tm')||el.querySelector('.tb');if(m)m.insertAdjacentHTML('beforeend','<span class="c106ok" title="오늘 이미 했어요 · 줄에 보이는 날짜는 다음 차례예요">✓ 오늘 함</span>')})}catch(e){console.error(e)}}
render=(function(prev){return function(){const r=prev.apply(this,arguments);homeMark205();return r}})(render);
})();
