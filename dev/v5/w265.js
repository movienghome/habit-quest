/* ================= v13.224 (w265): 루틴 단계로 한 명상(같은 이름 카드 없는 단계)이 카드 통계에 안 잡히던 것 (사용자 12/20 '아침 루틴으로 명상 몇 번 했는데 명상 카드 통계에는 반영 안 된 듯') =================
   원인: 루틴 단계는 할 일(`t`)이라, 카드(`t.aid`)가 이어진 단계만 완료 때 카드 기록(`kind:'act'`·`aid`)이 됨. 단계를 손으로 '명상'이라 적어 만든(카드를 안 이은) 단계는 일반 할 일 기록(`kind:'task'`)이라
         카드 통계(횟수·시간·점수 — 모두 `e.aid`로 셈)에 아예 없음. (Lethe 명상은 mig104가 이었지만 다른 루틴 단계는 안 이어졌음)
   고침: ① 단계를 끝낼 때(`completeTask` 감쌈) 이름이 정확히 같은(이모지·공백 뺌) 카드가 하나뿐이면 그 카드를 단계에 이어(`t.aid`) 카드 기록으로 남김.
         ② 이미 한 기록도 한 번 맞춤(앱이 준비되면 1회): 루틴 단계였던 일반 기록 중 이름이 같은 카드가 하나뿐인 것을 카드 기록으로 바꿈 — XP·골드는 그대로, 영역·점수(`cond`)·보조 영역만 카드 값으로.
            바꾼 것은 `C.mig265bk`에 보관 + 알림 [되돌리기] · 콘솔 `undoMig265()`. 단계 할 일도 같은 카드에 이음(`t.aid`). */
(function(){
const norm=s=>String(s||'').replace(/[\s\u200d\ufe0f·・•\-–—_.,!?()\[\]~:：]|\p{Extended_Pictographic}/gu,'').toLowerCase();
const cl=o=>JSON.parse(JSON.stringify(o));
function cardFor(title){const n=norm(title);if(n.length<2)return null;
  const cs=(C.actions||[]).filter(a=>a&&a.type==='good'&&!a.doneAt&&a.id!=='@weigh'&&norm(a.name)===n);
  return cs.length===1?cs[0]:null}
function isStepT(t){try{return !!t&&typeof isStep62==='function'&&isStep62(t)}catch(e){return false}}
window.cardFor265=cardFor;
/* ① 앞으로 */
completeTask=(function(prev){return function(t){
  try{if(t&&t.status===0&&!t.aid&&!t.brave&&isStepT(t)){const a=cardFor(t.title);if(a)t.aid=a.id}}catch(e){console.error(e)}
  return prev.apply(this,arguments)}})(completeTask);
/* ② 이미 한 기록 한 번 */
let busy=0,doneThisLoad=0;
function run(){try{
  if(busy||doneThisLoad||typeof ready72==='function'&&!ready72())return;if(!ready||!tasksReady)return;
  if(typeof SRV59!=='undefined'&&SRV59&&!SRV59.c)return;
  busy=1;doneThisLoad=1;
  const bk=C.mig265bk=C.mig265bk||[],add=[],linkedT=[],fx={};let n=0;const by={};
  Object.keys(DAYS).forEach(k=>{const day=DAYS[k];if(!day||!Array.isArray(day.entries))return;
    day.entries.forEach(e=>{if(!e||e.kind!=='task'||e.aid||!e.tid||e.type!=='good')return;const t=TASKS[e.tid];if(!isStepT(t))return;
      const a=cardFor(e.name||t.title);if(!a)return;
      add.push({d:k,id:e.id,b:{kind:e.kind,type:e.type,area:e.area,cond:e.cond,ar2:e.ar2,r2:e.r2,name:e.name}});
      (fx[k]=fx[k]||[]).push([e,a]);n++;by[a.name]=(by[a.name]||0)+1});});
  Object.keys(fx).forEach(k=>commitFix(k,fx[k]));
  Object.values(TASKS).forEach(t=>{if(t&&t.status!==-1&&!t.aid&&isStepT(t)){const a=cardFor(t.title);if(a){t.aid=a.id;linkedT.push(t.id);try{saveTask(t)}catch(e){}}}});
  if(!n&&!linkedT.length)return;
  C.mig265bk=bk.concat(add).slice(-300);C.mig265tk=(C.mig265tk||[]).concat(linkedT).slice(-300);save('config');
  if(!n)return;
  setTimeout(()=>{try{const m=`🧘 루틴 단계로 한 기록 ${n}줄을 카드 기록으로 바꿨어요 (${Object.keys(by).map(x=>x+' '+by[x]).join(' · ')}) · 카드 통계에 들어가요`;
    if(typeof toastAct==='function')toastAct(m,'되돌리기',()=>{try{window.undoMig265()}catch(x){console.error(x)}},12000);else toast(m)}catch(e){}},1200);
}catch(e){console.error(e)}finally{busy=0}}
function commitFix(k,list){const keep=ui.off;ui.off=Math.max(0,diffDays(dateKey(),k));
  try{commit(()=>{list.forEach(([e,a])=>{e.kind='act';e.aid=a.id;e.type='good';if(a.area)e.area=a.area;e.cond=+a.cond||0;
    if(a.ar2){e.ar2=a.ar2;e.r2=+a.r2||50}else{delete e.ar2;delete e.r2}
    e.fx265=1})},[k])}finally{ui.off=keep}}
window.undoMig265=function(){const bk=C.mig265bk||[];let n=0;
  bk.forEach(o=>{const day=DAYS[o.d];if(!day)return;const e=(day.entries||[]).find(x=>x&&x.id===o.id&&x.fx265);if(!e)return;
    const keep=ui.off;ui.off=Math.max(0,diffDays(dateKey(),o.d));
    try{commit(()=>{Object.keys(o.b).forEach(f=>{if(o.b[f]===undefined)delete e[f];else e[f]=o.b[f]});delete e.aid;delete e.fx265},[o.d])}finally{ui.off=keep}n++});
  (C.mig265tk||[]).forEach(id=>{const t=TASKS[id];if(t&&t.aid){delete t.aid;try{saveTask(t)}catch(e){}}});
  C.mig265bk=[];C.mig265tk=[];C.mig265off=1;save('config');try{render()}catch(x){}return n};
window.rerun265=function(){doneThisLoad=0;C.mig265off=0;run()};
let rb=0;
render=(function(prev){return function(){const r=prev.apply(this,arguments);if(!rb&&!C.mig265off){rb=1;try{run()}finally{rb=0}}return r}})(render);
})();
