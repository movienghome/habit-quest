/* v13.159 (w233): 🧽 관리 ⋯ 메뉴 정리 (사용자 12/13 "열기가 메뉴 맨 위에 가야 인지적으로 맞다" · 안 B 수정판: 이번 차례 건너뛰기가 지난 날 했어요보다 위 · 시간표에 놓기는 열기 바로 밑)
   기준: 가장 기본·자주 쓰는 동작이 위 · 같은 종류는 묶음 · 위험한 동작은 맨 아래 · 같은 동작은 할 일 ⋯ 메뉴와 같은 이름. 할 일 메뉴·블록 메뉴는 이미 `✎ 열기`가 맨 위였음.
   순서: ✎ 열기 / 📅 시간표에 놓기…(놓은 자리가 있을 때만 ✕ 놓은 자리 빼기) · ↻ 주기 바꾸기 / 📊 언제 했나·통계 · ⏭ 이번 차례 건너뛰기 / ⏪ 지난 날 했어요… / 📆 이번 차례 날짜 변경… · 🧽 관리에서 빼기.
   표시 순서·이름만 바꿈(동작·함수는 그대로). 관리 창 줄 ⋯(careMenu76)·할 일 줄·시간표 블록 우클릭(taskMenu61 → w130 careMenu130) 모두 menu61 한 곳에서 정리. 마법사(w93) 일퀘 메뉴는 w93에서 직접 `상세 열기` 맨 위로. */
(function(){
let CT=null;
const L=it=>it&&typeof it==='object'?String(it.l||''):'';
function reorder233(t,items){
  items=items.slice();
  const take=re=>{const i=items.findIndex(z=>re.test(L(z)));return i<0?null:items.splice(i,1)[0]};
  const open=take(/^✎ 열기/),place=take(/^📅 (시간표에 놓기|놓은 자리 바꾸기)/),un=take(/^✕ 놓은 자리 빼기/),rep=take(/^↻ 주기/),stat=take(/^📊 언제 했나/),skip=take(/^⏭ 이번 차례/);const okk=take(/^🙆 아직 안 해도 됨/);
  let past=take(/지난 날 했어요/);const move=take(/^📆 (다른 날짜로 지정하기|이번 차례 날짜)/),out=take(/관리에서 빼기/);
  if(!past&&t&&t.status===0&&window.pastMenu159&&window.didDay133)past={k159:1,keep:1,l:'📅 지난 날 했어요… <small class="muted">어제·그저께·날짜</small>',
    f:()=>{const r=($('m61')||document.body).getBoundingClientRect();closeMenu61();pastMenu159(r.left,r.top,{title:`📅 '${esc(t.title.slice(0,16))}' 언제 했어요?`,onPick:k=>didDay133(t.id,k)})}};
  if(past)past=Object.assign({},past,{l:L(past).replace(/^📅/,'⏪')});     // 📅는 '시간표에 놓기'와 겹쳐서
  const mv=move&&Object.assign({},move,{l:'📆 이번 차례 날짜 변경… <small class="muted">이 차례만</small>'});   // 할 일 ⋯ 메뉴 '이번 차례 날짜 변경'과 같은 이름
  const extra=items.filter(z=>z&&z!=='-');
  const G=[[open,place,un&&!un.dis?un:null],[rep,stat],[skip,okk,past,mv].concat(extra),[out]].map(g=>g.filter(Boolean)).filter(g=>g.length);
  const r=[];G.forEach((g,i)=>{if(i)r.push('-');r.push(...g)});return r}
careMenu76=(function(prev){return function(t){const old=CT;CT=(t&&t.status===0)?t:null;try{return prev.apply(this,arguments)}finally{CT=old}}})(careMenu76);
window.careMenu76=careMenu76;
taskMenu61=(function(prev){return function(t){const old=CT;CT=(t&&t.status===0&&typeof isCare76==='function'&&isCare76(t))?t:null;try{return prev.apply(this,arguments)}finally{CT=old}}})(taskMenu61);
menu61=(function(prev){return function(x,y,title,items){
  try{if(CT&&Array.isArray(items)&&/^🧽/.test(String(title||''))&&items.some(z=>/^✎ 열기/.test(L(z))))items=reorder233(CT,items)}catch(e){console.error(e)}
  return prev.call(this,x,y,title,items)}})(menu61);
window.reorder233=reorder233;
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['🧽 관리 ⋯ 메뉴 순서','할 일 → 🧽 관리 → 관리 줄 ⋯ (또는 시간표 블록 우클릭·꾹)','맨 위 `✎ 열기` → `📅 시간표에 놓기` → `↻ 주기`·`📊 통계` → `⏭ 건너뛰기`·`⏪ 지난 날 했어요`·`📆 날짜 변경` → 맨 아래 `🧽 관리에서 빼기`. 놓은 자리가 없으면 `놓은 자리 빼기`는 안 보여요.']])}})(F67);
})();
