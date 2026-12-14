/* ================= w236 (v13.165): 관리 줄 기본 접힘 · 루틴을 끝냈는데 홈에 미체크로 남는 것 스스로 고침 =================
   ① 관리 줄(홈 오늘·할 일 오늘·캘린더 줄)은 처음부터 접힌 ▸ 상태(사용자 12/14). 한 번만 접힘으로 맞추고(C.care76.m165) 그 뒤 ▸/▾는 사용자가 정한 대로.
   ② 루틴(Eos 등)을 타이머로 끝냈는데(건너뛰기 섞음) 홈에 ○로 남는 문제: 끝낸 기록(kind:'routine')은 있는데 머리 할 일이 오늘 차례로 남은 걸 발견하면
      다음 차례로 넘김(heal165). 머리 저장이 다른 기기에 안 넘어갔거나 되돌려진 경우도 어느 기기에서 열든 고쳐짐. 기록은 건드리지 않음.
   ③ 루틴 끝낸 직후 홈이 바로 다시 그려지게(칩이 한 번 더 남던 것). */
(function(){
const cf=cfg76;
cfg76=function(){const c=cf.apply(this,arguments);
  try{if(c&&!c.m165&&typeof ready72==='function'&&ready72()){c.m165=1;c.fold=1;save('config')}}catch(e){}
  return c};
window.cfg76=cfg76;

function heal165(){
  try{if(!ready72()||typeof tasksReady==='undefined'||!tasksReady)return;
    const D=dateKey(),es=(DAYS[D]&&DAYS[D].entries)||[];if(!es.length)return;
    (C.routines||[]).forEach(r=>{try{
      if(RUN&&RUN.kind==='routine'&&RUN.id===r.id)return;
      if(!es.some(e=>e.kind==='routine'&&e.rid===r.id))return;
      const h=rtH62(r,false);if(!h||h.status!==0||!h.due||h.due>D)return;
      if(h.rep&&h.rep.f){let nx=nextDue(h.rep,h.due);while(nx&&nx<=D)nx=nextDue(h.rep,nx);if(!nx)return;h.due=nx}
      else{h.status=2;h.doneAt=D}
      if(D>=(h.last||''))h.last=D;delete h.skull;saveTask(h);
      setTimeout(()=>{try{render()}catch(e){}},50)}catch(e){console.error(e)}})}catch(e){console.error(e)}}
render=(function(prev){return function(){try{heal165()}catch(e){}return prev.apply(this,arguments)}})(render);
window.heal165=heal165;

finishRoutine=(function(prev){return function(){const x=prev.apply(this,arguments);setTimeout(()=>{try{render()}catch(e){}},400);return x}})(finishRoutine);
})();
