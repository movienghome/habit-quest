/* ===== v13.229 (w269, 12/20 사용자): 루틴 6/7을 했는데 '1단계'만 남던 것 — 타이머 단계 기록이 빠졌을 때 안전망 + 루틴 편집 화면의 '오늘 함' 표시 없앰 =====
   증상(사용자 스샷): 오늘 한 일 `Eos (6/7) ⏱26분`(타이머로 끝낸 요약 줄)인데 단계 줄은 `옷 입기` 하나뿐(홈 `Eos · 1단계`), 루틴 편집엔 몸무게 기록·옷 입기만 `오늘 함` → 점수도 +8뿐.
   코드·재현(타이머 완주/건너뜀/여기까지, 체크 창, 목록 체크, 카드·옵션·관리·반복·마감 다른 단계 23종)에선 같은 일이 안 생겨서 원인은 사용자 데이터 쪽 조건으로 보임(실데이터는 못 봄).
   안전망: 타이머에서 ✓ 한 단계가 끝난 뒤에도 그 단계 할 일이 '오늘 함'이 아니고 점수 창(시트)도 안 떴으면 기록이 빠진 것 → 그 자리에서 직접 기록(카드 단계는 카드 기록)하고 알림. 빠진 이유(할 일 상태)는
   `localStorage['hq-rtmiss269']`에 남겨 다음에 볼 수 있게 함. 편집 화면(`o.edit`)의 단계 줄은 '오늘 함'·✓·흐림을 안 보임(체크 창·목록의 '오늘 함'은 그대로). */
(function(){
const LS='hq-rtmiss269';
function sheetOpen(){const s=$('sheet');return !!(s&&!s.hidden)}
function rescue(t,st){
  const day=curDay(),date=day.date;let e;
  const a=t.aid&&C.actions.find(x=>x.id===t.aid);
  if(a){e=actEntry(a,{vid:(pickVariant(a)||{}).id});if(t.title!==a.name)e.name=t.title}
  else{const b=taskBase(t);let xp=b.xp;if(recoveryActive())xp=Math.round(xp*C.recovery.mult);
    e={kind:'task',type:'good',name:t.title,area:areaOfTask(t),xp,gold:b.gold,cond:b.cond}}
  if(!e.area){delete e.area;e.cond=0}
  e.tid=t.id;e.prevDue=t.due||null;e.prevStatus=t.status;e.prevCnt=t.cnt||0;
  t.cnt=(t.cnt||0)+1;t.last=date;delete t.skull;
  commit(()=>applyEntry(day,e));saveTask(t);return e}
const prev=routineStep62;
routineStep62=function(k){
  let t=null,st=null,rid=null;
  try{if(RUN&&RUN.kind==='routine'){st=RUN.steps[RUN.si];t=st&&st.tid&&TASKS[st.tid];rid=RUN.id}}catch(e){}
  const snap=t?{id:t.id,title:t.title,status:t.status,last:t.last||null,due:t.due||null,rep:t.rep||null,aid:t.aid||null,cb:!!t.cb76,ml:!!t.ml80,care:!!t.care76}:null;
  const r=prev.apply(this,arguments);
  try{if(k==='done'&&t&&st&&st.aid!=='@weigh'&&!stDone62(t)&&!sheetOpen()&&C.mig62){
    const e=rescue(t,st);
    try{const L=JSON.parse(localStorage.getItem(LS)||'[]');L.push({at:new Date().toISOString(),rid,snap});localStorage.setItem(LS,JSON.stringify(L.slice(-30)))}catch(x){}
    console.warn('루틴 단계 기록이 빠져 다시 기록',snap);
    setTimeout(()=>{try{toast(`'${t.title}' 단계 기록이 빠져서 다시 남겼어요 (+${e.xp} XP)`);render()}catch(x){}},400)}}catch(x){console.error(x)}
  return r};
window.routineStep62=routineStep62;
// 루틴 편집 화면 단계 줄: '오늘 함'·✓·흐림 없음
stRow62=(function(p){return function(r,s,i,o){let h=p.apply(this,arguments);
  try{if(o&&o.edit){h=h.replace(/ ?<span class="tiny muted">오늘 함<\/span>/,'').replace(/<button type="button" class="tiny muted[^>]*>오늘 함[^<]*<\/button>/,'')
    .replace('class="st62 ok"','class="st62 "').replace(/<span class="no">✓<\/span>/,`<span class="no">${i+1}</span>`)}}catch(e){}return h}})(stRow62);
})();
