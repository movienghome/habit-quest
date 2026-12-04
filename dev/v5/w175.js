/* ================= v13.62 (w175): HP = 몸·마음 막대의 평균 (사용자 12/4 '몸 86·마음 90인데 HP 100은 이상해') =================
   지금까지: HP = 시작값 + 몸 변화 + 마음 변화(합) → 둘 다 오르면 어느 막대보다 높고 100에서 잘렸음.
   새 규칙(`C.f6from175`=처음 켜진 게임 날부터, 지난 날 HP는 옛 규칙 그대로): HP = 🔋 컨디션 영역(몸·마음) 막대 값의 평균 — 막대는 이미 시작값·몸 최대·이월·식사·방치를 다 담고 있음.
   · 카드별 'HP에 넣기'(hk101='c')처럼 컨디션 영역 밖에 적혀도 HP에 들어가던 기록의 컨디션은 영역 수로 나눠 더함. ⚔ 용기 기록은 v13.63(w176)부터 이 통로에서 뺌 — 용기 점수는 그 카드 영역(보통 마음) 막대로만 HP에 들어감.
   · 되돌리기: `C.f6off175=1`(켠 알림의 '되돌리기'). 설명 창 계산식은 w146 `body146`·`how146`이 `D.avg`/`hpa175.on`을 보고 바꿔 그림.
   · 같이: 카드 편집 창에서 컨디션 영역이 아닌 카드(생활·작품 등, 용기·HP에 넣기 제외)는 🔋 입력칸을 가림(값은 그대로 저장). */
(function(){
const on175=day=>{try{return !!(day&&C&&C.f6from175&&C.f6off175!==1&&String(day.date||'')>=C.f6from175&&on101()&&new101(day))}catch(_){return false}};
function cs175(){return C.areas.filter(a=>akOf101(a.id)==='c')}
function parts175(day){const cs=cs175(),av=areaValues(day)||{};let ex=0;
  (day.entries||[]).forEach(e=>{if(e&&e.cond&&e.area&&C.areas.some(a=>a.id===e.area)&&akOf101(e.area)!=='c'&&inHP101(e)&&!brv101(e))ex+=e.cond});
  const n=cs.length||1,bars=cs.map(a=>({id:a.id,n:a.name,v:av[a.id]==null?0:av[a.id]}));
  const sum=bars.reduce((t,b)=>t+b.v,0);
  return {n,bars,ex,exAvg:Math.round(ex/n),hp:clamp(Math.round((sum+ex)/n),0,100)}}
window.hpa175={on:on175,parts:parts175};
overallOf=(function(prev){return function(day){const base=prev.apply(this,arguments);
  try{if(on175(day)&&cs175().length)return parts175(day).hp}catch(e){console.error(e)}
  return base}})(overallOf);
render=(function(prev){return function(){
  try{if(C&&typeof ready72==='function'&&ready72()&&on101()&&!C.f6from175){C.f6from175=gk76();save('config');
    setTimeout(()=>{try{toastAct('❤️ HP가 이제 몸·마음 막대의 평균이에요(오늘부터 — 지난 날 HP는 그대로). 막대보다 높게 나오지 않아요.','되돌리기',()=>{C.f6off175=1;save('config');render()},9000)}catch(_){}},2400)}}catch(e){console.error(e)}
  return prev.apply(this,arguments)}})(render);
/* ---- 카드 편집: 컨디션 영역이 아닌 카드는 🔋 칸 가림 ---- */
function deco175(){
  const sc=$('sheetC');if(!sc)return;const lab=[...sc.querySelectorAll('input[data-ae="cond"]')].map(i=>i.closest('label'))[0];if(!lab)return;
  const sel=sc.querySelector('select[data-ae="area"]'),hk=sc.querySelector('select[data-ae="hk101"]');
  const S=sheetCtx,a=S&&S.aedit&&C.actions.find(x=>x.id===S.aedit);
  const area=sel?sel.value:(a&&a.area),inHP=(area&&akOf101(area)==='c')||(hk&&hk.value==='c')||(a&&a.brave);
  lab.style.display=inHP?'':'none';
  sc.querySelectorAll('.vtable [data-aeo][data-f="cond"]').forEach(i=>{i.style.opacity=inHP?'':'.3';i.title=inHP?'':'이 영역은 HP에 안 들어가서 컨디션 점수를 쓰지 않아요'});
  let note=sc.querySelector('.n175');
  if(!inHP){if(!note){note=document.createElement('p');note.className='tiny muted n175';note.textContent='🔋 컨디션 점수는 HP(몸·마음)에 들어가는 카드에만 써요 — 이 카드는 XP·골드만 들어가요.';lab.parentElement.insertBefore(note,lab)}}
  else if(note)note.remove()}
openActionEditor=(function(prev){return function(){const r=prev.apply(this,arguments);try{deco175()}catch(e){console.error(e)}return r}})(openActionEditor);
document.addEventListener('change',e=>{const t=e.target;if(t&&t.matches&&t.matches('select[data-ae="area"],select[data-ae="hk101"]'))try{deco175()}catch(_){}},true);
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['❤️ HP = 몸·마음 평균','홈 전투 카드 HP 숫자 누르기 → 맨 위 계산식','HP는 몸·마음 막대 값의 평균이에요(12/4부터 — 지난 날 HP는 옛 규칙). 막대보다 높게 나오지 않고, 한 영역이 바닥이어도 다른 영역이 반을 받쳐요.',()=>{location.hash='home'}]])}})(F67);
})();
