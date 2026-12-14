/* ================= w236 (v13.165): 관리 줄 기본 접힘 · 루틴을 끝냈는데 홈에 미체크로 남는 것 스스로 고침 =================
   ① 관리 줄(홈 오늘·할 일 오늘·캘린더 줄)은 처음부터 접힌 ▸ 상태(사용자 12/14). 접힘은 기기별 localStorage `hq-cf165`(기본 접힘, 설정 동기화에서 뺌 — v13.170).
   ② 루틴(Eos 등)을 타이머로 끝냈는데(건너뛰기 섞음) 홈에 ○로 남는 문제: 끝낸 기록(kind:'routine')은 있는데 머리 할 일이 오늘 차례로 남은 걸 발견하면
      다음 차례로 넘김(heal165). 머리 저장이 다른 기기에 안 넘어갔거나 되돌려진 경우도 어느 기기에서 열든 고쳐짐. 기록은 건드리지 않음.
   ③ 루틴 끝낸 직후 홈이 바로 다시 그려지게(칩이 한 번 더 남던 것). */
(function(){
// 접힘은 기기별(localStorage hq-cf165, 기본 접힘) — 설정(C.care76.fold)에 두면 낡은 기기가 설정을 덮어써 새로고침마다 펴졌음
window.fold165=function(){if(window.FORCE131)return 0;try{return localStorage.getItem('hq-cf165')==='0'?0:1}catch(e){return 1}};
window.setFold165=function(v){try{localStorage.setItem('hq-cf165',v?'1':'0')}catch(e){}};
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
