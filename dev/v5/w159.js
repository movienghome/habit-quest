/* ---- v13.42 (w159.js): 12/2 사용자 요청 셋 ----
   ① 🌙 잠든 시각 이름: 늦게 잠 카드의 ▲ 좋음 옵션(23시 전·자정 전)으로 기록된 줄은 '🌙 늦게 잠 · 자정 전'이 아니라 '🌙 잠든 시각 · 자정 전'으로 보임
      (표시만 — 카드 이름·옛 기록 e.name은 그대로. 카드 이름을 바꾸는 이주 금지 규칙 때문. ▼ 옵션은 그대로 '늦게 잠').
   ② 홈 🍽 식사 · 몸무게 칸에 날짜 칩(📅 오늘 ▾ → 오늘·어제·그저께·날짜): 고른 날(ui.md159k, 저장 안 함·새로고침하면 오늘)의 식사·몸무게를 보고 적음.
      글자·기록은 w141 fill141/click/submit이 `md159off()`를 읽음(ui.off를 그 클릭 동안만 맞췄다가 0으로 되돌림 — 홈의 다른 기록이 지난 날로 가지 않게).
      고르면 홈 '오늘 한 일' 날짜(ui.hl142)도 같이 맞춰서 방금 적은 기록이 바로 보임. 📌 빠른 기록은 늘 오늘.
   ③ 🧽 관리 ⋯ 메뉴(관리 창 ⋯·시간표/칩 우클릭·꾹)에 '📅 지난 날 했어요…'(어제·그저께·날짜) — `didDay133`(withDay69+completeTask, 다음 차례는 그날부터 셈)를 그대로 씀.
      옛 '📊 언제 했나 · 통계'(달력으로 안 한 날 누르기)도 그대로. 날짜 고르기 부품은 `pastMenu159`(지난 날 전용, w130 dayMenu130은 앞날 전용). */
(function(){
const td=()=>dateKey();
const lbl=k=>typeof d69lbl==='function'?d69lbl(k):k;

/* ---------- 지난 날 고르기 한 부품 ---------- */
function pastMenu159(x,y,o){o=o||{};const T=td(),n=o.withToday?[0,1,2]:[1,2],pick=k=>{closeMenu61();try{o.onPick(k)}catch(e){console.error(e)}};
  const items=n.map(d=>{const k=addDays(T,-d);return {l:`${['오늘','어제','그저께'][d]} <small class="muted">${esc(fmtD(k))}(${esc(wdOf(k))})</small>`,dis:o.cur===k,f:()=>pick(k)}});
  const i=items.length+1;
  items.push('-',{html:`<div class="m61f dm130"><input type="date" id="pd159" max="${esc(o.withToday?T:addDays(T,-1))}" value="${esc(o.cur&&o.cur<T?o.cur:addDays(T,-1))}" aria-label="날짜 고르기"><button type="button" class="btn sm" data-m61="${i}">이 날로</button></div>`,keep:1,
    f:()=>{const v=($('pd159')||{}).value,mx=o.withToday?T:addDays(T,-1);if(!/^\d{4}-\d\d-\d\d$/.test(v||'')||v>mx){toast('지난 날짜를 골라요');return}pick(v)}});
  menu61(x,y,o.title||'📅 언제로?',items)}
window.pastMenu159=pastMenu159;
addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='pd159'){e.preventDefault();e.stopPropagation();const b=document.querySelector('#m61 .dm130 [data-m61]');if(b)b.click()}},true);

/* ---------- ② 홈 식사 · 몸무게 날짜 ---------- */
window.md159off=function(){const k=ui.md159k;if(!k)return 0;const o=diffDays(td(),k);return o>0?o:0};
function chip159(){const row=document.querySelector('[data-hid="meal141"] .ptitle .row');if(!row)return;
  let b=row.querySelector('[data-md159]');const off=window.md159off();
  if(!b){row.insertAdjacentHTML('afterbegin','<button type="button" class="chipbtn" data-md159="1" aria-haspopup="menu"></button>');b=row.querySelector('[data-md159]')}
  const w=off?lbl(addDays(td(),-off)):'오늘';b.textContent='📅 '+w;b.setAttribute('aria-pressed',off>0?'true':'false');
  b.title='식사·몸무게를 적을 날 — 눌러서 어제·그저께·날짜 고르기';b.setAttribute('aria-label','식사 몸무게를 적을 날 고르기 · 지금 '+w)}
renderHome=(function(prev){return function(){const r=prev.apply(this,arguments);try{chip159()}catch(e){console.error(e)}return r}})(renderHome);
function setMd159(k){ui.md159k=(k&&k<td())?k:null;ui.hl142=window.md159off();render()}
addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-md159]');if(!b)return;e.preventDefault();e.stopPropagation();
  const r=b.getBoundingClientRect();pastMenu159(r.left,r.bottom+4,{title:'📅 식사·몸무게 적을 날',withToday:true,cur:td()===(ui.md159k||td())?td():ui.md159k,onPick:setMd159})},true);

/* ---------- ① 잠든 시각 이름 ---------- */
logRow=(function(prev){return function(date,e){let h=prev.apply(this,arguments);
  try{if(e&&e.kind==='act'&&e.aid&&typeof h==='string'&&String(e.name||'').indexOf('늦게 잠')>=0){
    const a=(C.actions||[]).find(x=>x&&x.id===e.aid);
    if(a&&a.bt151&&!a.mg&&typeof etp149==='function'&&etp149(e)==='good'){
      const nm=e.name.replace('늦게 잠','잠든 시각');h=h.split(esc(e.name)).join(esc(nm))}}}catch(x){console.error(x)}
  return h}})(logRow);

/* ---------- ③ 관리 ⋯ 메뉴에 지난 날 했어요 ---------- */
let CM159=null;
taskMenu61=(function(prev){return function(t){CM159=(t&&typeof isCare76==='function'&&isCare76(t)&&t.status===0)?t:null;try{return prev.apply(this,arguments)}finally{CM159=null}}})(taskMenu61);
careMenu76=(function(prev){return function(t){CM159=(t&&t.status===0)?t:null;try{return prev.apply(this,arguments)}finally{CM159=null}}})(careMenu76);
window.careMenu76=careMenu76;
menu61=(function(prev){return function(x,y,title,items){
  try{const t=CM159;if(t&&Array.isArray(items)&&!items.some(it=>it&&it.k159)){
    const it={k159:1,l:'📅 지난 날 했어요… <small class="muted">어제·그저께·날짜</small>',keep:1,
      f:()=>{const r=($('m61')||document.body).getBoundingClientRect();closeMenu61();
        pastMenu159(r.left,r.top,{title:`📅 '${esc(t.title.slice(0,16))}' 언제 했어요?`,onPick:k=>didDay133(t.id,k)})}};
    items=items.slice();let at=items.findIndex(z=>z&&typeof z==='object'&&/^⏭/.test(String(z.l||'')));
    if(at>=0)at+=1;else{at=items.lastIndexOf('-');if(at<0)at=items.length}
    items.splice(at,0,it)}}catch(e){console.error(e)}
  return prev.call(this,x,y,title,items)}})(menu61);

F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['📅 식사·몸무게 날짜 고르기','홈 → 🍽 식사 · 몸무게 → 제목 줄 오른쪽 `📅 오늘` 칩 → 오늘·어제·그저께·날짜','고른 날의 식사 횟수·몸무게를 보고 적어요(홈 오늘 한 일 날짜도 같이 바뀌어 방금 기록이 보여요). 새로고침하면 오늘로 돌아와요. 📌 빠른 기록은 늘 오늘.'],
  ['📅 관리 지난 날 했어요','할 일 → 🧽 관리 → 관리 줄 ⋯ → `📅 지난 날 했어요…` → 어제·그저께·날짜','그날 한 기록으로 적고 다음 차례도 그날부터 세요(알림에서 되돌리기).']])}})(F67);
})();
