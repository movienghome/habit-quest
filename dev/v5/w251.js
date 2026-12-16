/* ================= v13.195 (w251): 시나리오 '마음 덤 100%'가 실제 카드엔 안 들어가 있던 것 고침 (사용자 12/16 점검 요청) =================
   원인: 타임별 점수(w241 `a.tm240`)의 마음 칸은 '카드의 마음 덤 몫(`a.ar2s`의 p)에 곱하는 %'인데, 12/15에 정한 10·5·4·3·2·1은 카드 덤이 100%라는 전제였음.
        그런데 한 번짜리 `C.mig241`은 표(`tm240`)만 달고 덤 몫은 안 건드렸고, 시나리오 카드의 덤 몫은 옛 값(`C.mig186` 30% 등)이라
        실제 마음 점수는 10·5·4·3·2·1이 아니라 그 몫만큼 줄어든 값(예: 50%면 5·3·2·2…)이었음. (시험 t309는 카드를 100%로 직접 맞춰 놓고 돌려서 못 잡았음.)
   고침: 한 번짜리 `C.mig251`(되돌릴 값 `C.mig251bk`) — 타임별 점수 표가 켜진 좋은 카드의 마음 덤 몫을 100%로(없으면 추가).
        최근 3일(오늘 포함)의 그 카드 기록은 w242 `fixScore242`로 타임별 점수를 다시 매김(그 이전 날은 지난 일이라 그대로). 알림의 '되돌리기'는 몫을 옛 값으로 돌리고 같은 날을 다시 매김. */
(function(){
const mindId=()=>{const m=(C.areas||[]).find(x=>x&&x.name==='마음');return m?m.id:'mind'};
const cards=()=>(C.actions||[]).filter(a=>a&&a.tm240&&a.type==='good'&&!a.hid&&!a.doneAt);
const recent=()=>[0,1,2].map(i=>addDays(dateKey(),-i));
function rescoreDays(ids){let n=0;recent().forEach(d=>{const day=DAYS[d];if(!day||!(day.entries||[]).some(e=>e&&ids.has(e.aid)&&e.tm240))return;
  try{const r=window.fixScore242(d);if(r&&!r.err)n+=(r.rescored||0)+(r.split||0)}catch(x){console.error(x)}});return n}
function run(){
  if(!C||C.mig251||typeof ready72!=='function'||!ready72()||!Array.isArray(C.actions)||!C.mig241||typeof window.fixScore242!=='function')return;
  const L=cards();C.mig251=1;
  if(!L.length){save('config');return}
  const mi=mindId(),bk={},ids=new Set();
  L.forEach(a=>{if(a.area===mi)return;const arr=Array.isArray(a.ar2s)?a.ar2s.filter(Boolean):[];const x=arr.find(z=>z.a===mi);
    if(x&&+x.p>=100)return;
    bk[a.id]=x?+x.p:null;if(x)x.p=100;else arr.push({a:mi,p:100});a.ar2s=arr;ids.add(a.id)});
  C.mig251bk=bk;save('config');
  if(!ids.size)return;
  const n=rescoreDays(ids),names=L.filter(a=>ids.has(a.id)).map(a=>a.name).join('·');
  setTimeout(()=>{try{
    const msg=`🔧 ${names}: 마음 점수가 정한 대로(첫 타임 10 · 5·4·3·2·1) 들어가게 카드의 마음 덤을 100%로 고쳤어요${n?' · 최근 3일 기록 '+n+'건 다시 매김':''}`;
    if(typeof toastAct==='function')toastAct(msg,'되돌리기',undo);else toast(msg)}catch(e){}},2400)}
function undo(){const bk=C.mig251bk||{},mi=mindId(),ids=new Set();
  Object.keys(bk).forEach(id=>{const a=(C.actions||[]).find(z=>z.id===id);if(!a)return;let arr=Array.isArray(a.ar2s)?a.ar2s.filter(Boolean):[];
    if(bk[id]==null)arr=arr.filter(z=>z.a!==mi);else{const x=arr.find(z=>z.a===mi);if(x)x.p=bk[id]}
    if(arr.length)a.ar2s=arr;else delete a.ar2s;ids.add(id)});
  save('config');const n=rescoreDays(ids);try{toast('↩ 마음 덤을 옛 값으로 돌렸어요'+(n?' · '+n+'건 다시 매김':''))}catch(e){}}
render=(function(prev){return function(){try{if(typeof tOK64!=='function'||tOK64())run()}catch(e){console.error(e)}return prev.apply(this,arguments)}})(render);
})();
