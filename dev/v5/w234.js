/* ================= v13.159 (w234): 💪 운동은 어디서 기록하든 몸(메인)+마음(보조 덤) — 자동 연결 · 이전 기록 소급 (사용자 12/13) =================
   문제: 이름이 '운동'인 할 일이 운동 카드(`t.aid`)에 이어져 있지 않으면 기록이 카드 없는 `kind:'task'`(영역 없음·cond 0)로 남아 몸 점수도 마음 덤(`a.ar2s`)도 안 붙었음.
   ① 앞으로: `completeTask`로 운동 할 일(주 N회 칩·할 일 목록·홈 모두 같은 길)을 기록할 때 카드에 안 이어져 있으면 운동 카드에 이음(`t.aid`, 할 일 상세에서 바꿀 수 있음) +
      `applyEntry` 안전망 — 카드 없이 들어온 이름 '운동' 기록(`kind:'task'`·영역 없음)에도 카드의 주 영역·cond·덤(`e.ar2s`)을 찍음.
   ② 이전 기록: `C.mig234` 한 번짜리(서버 확인 뒤 이어서 새로 불러온 날도 훑음) — 이름이 '운동'(또는 `wk231` 있는) 기록 중 덤이 아직 없는 것에 카드의 덤을 찍고
      영역·cond가 없던 것은 카드 값으로 채움. 고친 기록은 `e.m234=1`(중복 방지) · 되돌리기용 원래 값 `C.mig234.bk`.
      카드에 보조 영역이 하나도 없으면 사용자 요청('운동 보조 영역=마음')대로 마음 30% 덤을 한 번 달아 줌(`C.mig234.card`).
   되돌리기: 몸 기록 → 운동 칸 위 `↩ 되돌리기`(`undo234`, 이후엔 다시 안 함 `C.mig234.off`). */
(function(){
const EXN=/^운동( ·.*)?$/;
const card=()=>(C.actions||[]).find(a=>String(a.name||'').trim()==='운동')||null;
const aux=a=>{try{return window.ar2sOf183?ar2sOf183(a):[]}catch(e){return []}};
const isExE=e=>!!(e&&e.type!=='bad'&&(e.kind==='act'||e.kind==='task'||e.kind==='routine')&&(e.wk231||EXN.test(String(e.name||'').trim())));
function ensureAux(a){if(aux(a).length||a.ar2)return 0;const m=(C.areas||[]).find(z=>z.name==='마음'||z.id==='mind');if(!m||m.id===a.area)return 0;a.ar2s=[{a:m.id,p:30}];return 1}
const dumpOf=(a)=>aux(a).filter(x=>x.a!==a.area);

/* ① 앞으로 — 카드에 이어 붙이기 */
completeTask=(function(prev){return function(t,ctx){let link=false;
  try{if(t&&!t.aid&&String(t.title||'').trim()==='운동'&&!(ctx&&ctx.direct)){const a=card();if(a){t.aid=a.id;link=true}}}catch(e){console.error(e)}
  const r=prev.apply(this,arguments);if(link){try{saveTask(t)}catch(e){console.error(e)}}return r}})(completeTask);
applyEntry=(function(prev){return function(day,e){try{if(e&&!e.aid&&e.type!=='bad'&&(e.kind==='task'||e.kind==='routine')&&EXN.test(String(e.name||'').trim())&&e.ar2s===undefined&&!e.m234){
    const a=card();if(a){if(!e.area||!e.cond){e.area=a.area;e.cond=+a.cond||0}const L=dumpOf(a).filter(x=>x.a!==e.area);if(L.length&&e.cond)e.ar2s=L;e.m234=1}}}catch(x){console.error(x)}
  return prev.apply(this,arguments)}})(applyEntry);

/* ② 이전 기록 소급 */
let last=0;
function run(force){
  if(!C||(C.mig234&&C.mig234.off))return;
  try{if(typeof ready72!=='function'||!ready72()||(window.daysPartial216&&daysPartial216()))return}catch(e){return}
  if(!force&&Date.now()-last<3000)return;last=Date.now();
  const a=card();if(!a||!Array.isArray(C.areas)||!a.area)return;
  const M=C.mig234=C.mig234||{at:gk76(),n:0,bk:[]};if(!Array.isArray(M.bk))M.bk=[];
  let cfg=false;if(M.card===undefined){M.card=ensureAux(a)?1:0;cfg=true}
  const L=dumpOf(a);let n=0;const days=[];
  if(L.length&&(+a.cond||0)>0)Object.keys(DAYS).forEach(k=>{const d=DAYS[k];if(!d||!Array.isArray(d.entries))return;let ch=false;
    d.entries.forEach((e,i)=>{if(!isExE(e)||e.ar2s!==undefined||e.m234)return;
      const bk={k,i,id:e.id||null,a:'area' in e?e.area:null,c:'cond' in e?e.cond:null};
      if(!e.area||!e.cond){e.area=a.area;e.cond=+a.cond||0}
      const P=L.filter(x=>x.a!==e.area);if(!P.length||!e.cond){e.area=bk.a===null?undefined:bk.a;e.cond=bk.c===null?undefined:bk.c;if(e.area===undefined)delete e.area;if(e.cond===undefined)delete e.cond;return}
      e.ar2s=P;e.m234=1;M.bk.push(bk);n++;ch=true});
    if(ch)days.push(k)});
  if(n||cfg){M.n=(M.n||0)+n;days.forEach(k=>save(k));save('config');
    if(n)setTimeout(()=>{try{toast(`🧠 이전 운동 ${n}건에 마음 점수를 더했어요 · 몸 기록 → 운동 칸에서 되돌릴 수 있어요`)}catch(e){}},1200);
    try{render()}catch(e){}}}
render=(function(prev){return function(){const r=prev.apply(this,arguments);try{run()}catch(e){console.error(e)}return r}})(render);
function undo(){const M=C.mig234;if(!M||!Array.isArray(M.bk))return;let n=0;
  M.bk.forEach(b=>{const d=DAYS[b.k];if(!d||!d.entries)return;const e=(b.id&&d.entries.find(x=>x&&x.id===b.id))||d.entries[b.i];if(!e||!e.m234)return;
    delete e.ar2s;delete e.m234;if(b.a===null)delete e.area;else e.area=b.a;if(b.c===null)delete e.cond;else e.cond=b.c;n++;save(b.k)});
  M.bk=[];M.n=0;M.off=1;save('config');try{render()}catch(e){}try{toast('↩ 이전 운동 '+n+'건의 마음 점수를 되돌렸어요')}catch(e){}}
window.undo234=undo;
window.note234=()=>{const M=C&&C.mig234;return M&&!M.off&&M.n>0?`<div class="mu" style="margin:-2px 0 6px">🧠 이전 운동 ${M.n}건에 마음 점수를 더했어요 · <u style="cursor:pointer;color:var(--accent)" data-w234="undo">↩ 되돌리기</u></div>`:''};
addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-w234=undo]');if(!b)return;ev.preventDefault();ev.stopPropagation();undo()},true);
window.__w234={run,undo,isExE,card};
})();
