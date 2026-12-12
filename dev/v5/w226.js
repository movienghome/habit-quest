/* v13.133 (w226): 루틴 타이머를 '기록 없이 그만두기'로 끝내도 이미 끝낸 단계가 있으면 그날 루틴은 한 걸로 침
   (사용자 12/12 "아침에 Eos를 타이머로 일부 하고 건너뛰기도 했는데 홈 오늘 칸에 Eos가 그대로 떠 있어")
   원인: 타이머 단계는 기록하기 카드(act 기록)로만 남고 루틴 단계 할 일은 체크되지 않아 rtPart73이 '오늘 한 단계'를 못 셈 →
   '완주/여기까지'(finishRoutine)로 끝내지 않고 그만두면 머리(t.rid)가 오늘 차례로 남았음.
   고침: endRun(그만두기, keep 아님)이 루틴 실행에서 끝낸 단계가 1개 이상이면 머리만 다음 차례로(완주 기록·보너스 없음 — 이미 한 단계 점수만). */
(function(){
const prev=endRun;
endRun=function(keep){
  let R=null,n=0;try{if(!keep&&RUN&&RUN.kind==='routine'&&Array.isArray(RUN.log)){n=RUN.log.filter(x=>!x.skip).length;if(n)R=RUN}}catch(e){}
  const x=prev.apply(this,arguments);
  try{if(R){const r=(C.routines||[]).find(z=>z.id===R.id),D=dateKey(),h=r&&rtH62(r,false);
    if(h&&h.status===0&&h.due&&h.due<=D){
      if(h.rep&&h.rep.f){let nx=nextDue(h.rep,h.due);while(nx&&nx<=D)nx=nextDue(h.rep,nx);if(!nx)return x;h.due=nx}
      else{h.status=2;h.doneAt=D}
      if(D>=(h.last||''))h.last=D;h.cnt=(h.cnt||0)+1;delete h.skull;saveTask(h);
      setTimeout(()=>{try{render();toast(`✓ '${r.name}' 오늘 한 걸로 쳤어요 (${n}/${R.steps.length}단계)`)}catch(e){}},50)}}}catch(e){console.error(e)}
  return x};
window.endRun=endRun;
})();
