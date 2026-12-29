/* ================= v13.201 (w255): 시나리오 4타임 줄·🎁 보너스 중복·작업일지 25분 안 채워도 1타임 (사용자 12/17) =================
   ① 🎁 보너스(`kind:'badge'`·`e.bk240`)가 같은 키로 두 줄 들어간 것: 이제 정해진 id(`bn…`)라 기기끼리 합칠 때 한 줄이고(w240 `give`), 이미 쌓인 중복은 이 파일이 한 줄만 남기고 지움(XP·골드 되돌림, `C.mig255bk`에 보관 · 콘솔 `undoMig255()`).
   ② 🤝 '하나 그리고 둘' 일정에서 🍅를 시작하면 이름이 달라 새 종류('하나 그리고 둘')가 생겨 시나리오 카드·구슬과 끊기던 것 → w137 `kind137`이 원래 할 일(`t.hg119`) 이름으로 종류를 찾음.
   ③ 작업일지(종류 이름에 '작업일지')는 타이머를 '여기까지 기록'으로 그만둬도(1분 이상) 한 타임(`f:1`, 시간 `s`=타이머에 잰 그대로)·구슬 하나로 기록. 작품 통계(w243)의 시간은 작업일지만 기록한 그대로. */
(function(){
/* ① 이미 쌓인 보너스 중복 정리 — 최근 14일 */
function dedupe(){try{
  if(typeof ready72==='function'&&!ready72())return;
  const td=dateKey(),bk=C.mig255bk=C.mig255bk||[];let n=0,xp=0,gold=0;
  for(let i=0;i<14;i++){const date=addDays(td,-i),day=DAYS[date];if(!day||!Array.isArray(day.entries))continue;
    const seen={};
    day.entries.slice().reverse().forEach(e=>{if(!e||e.kind!=='badge'||!e.bk240)return;
      if(!seen[e.bk240]){seen[e.bk240]=1;return}
      bk.push({d:date,e:JSON.parse(JSON.stringify(e))});n++;xp+=e.xp||0;gold+=e.gold||0;
      const keep=ui.off;ui.off=Math.max(0,diffDays(dateKey(),date));try{commit(()=>unapplyEntry(day,e),[date])}finally{ui.off=keep}})}
  if(n){save('config');setTimeout(()=>{try{toast(`🎁 같은 보너스가 두 번 들어간 ${n}줄을 지웠어요 (−${xp} XP · −${gold} 💰) — 되돌리기는 콘솔 undoMig255()`,9000)}catch(e){}},1200);try{render()}catch(e){}}
}catch(e){console.error(e)}}
let busy=0;
render=(function(prev){return function(){const r=prev.apply(this,arguments);if(!busy){busy=1;try{dedupe()}finally{busy=0}}return r}})(render);
window.undoMig255=function(){const bk=C.mig255bk||[];let n=0;bk.forEach(o=>{const day=DAYS[o.d];if(!day)return;const e=JSON.parse(JSON.stringify(o.e));e.id=e.id+'_r';commit(()=>applyEntry(day,e),[o.d]);n++});C.mig255bk=[];save('config');return n};
/* ③ 작업일지: 25분 안 채워도 1타임 */
pStop88=(function(prev){return function(rec){
  try{if(rec&&PM88&&PM88.phase==='work'&&!PM88.hold&&/작업일지|일기/.test(PM88.kind||'')){const el=pEl88();
    if(el>=60000){const mins=Math.max(1,Math.round(el/60000));let m=0;
      try{if(PM88.jar&&(C.jars||[]).find(j=>j.id===PM88.jar)){addMarble66(PM88.jar,PM88.mt,'🍅 '+PM88.kind+' '+mins+'분');m=1}}catch(e){console.error(e)}
      pLog88({id:pCid213(),k:PM88.kind,s:Math.round(el/1000),f:1,m});
      toast(`🍅 ${PM88.kind} ${mins}분을 한 타임으로 기록했어요${m?' · 구슬 하나':''}`);
      PM88=null;PSTOP88=0;pSave88();pAfter88();return}}}catch(e){console.error(e)}
  return prev.apply(this,arguments)}})(pStop88);
})();
