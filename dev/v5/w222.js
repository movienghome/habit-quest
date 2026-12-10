/* ================= v13.127 (w222): 홈 '오늘' 칸 ☑ 여러 개 고르기 — 할 일 화면의 여러 개 고르기(ui.msel·drawMsel·bulk)를 그대로 씀 ================= */
(function(){
const home=()=>{try{return curView()==='home'}catch(e){return false}};
const rows=()=>[...document.querySelectorAll('#htList .trow[data-task]')];
function chip222(){const tt=document.querySelector('.htoday .ptitle');if(!tt)return;const row=tt.querySelector('.row')||tt;
  let b=tt.querySelector('#hSelBtn');
  if(!b){b=document.createElement('button');b.type='button';b.id='hSelBtn';b.className='chipbtn h222';
    b.innerHTML='☑<span class="l222"> 여러 개</span>';const at=row.querySelector('a[href="#cal"]')||null;row.insertBefore(b,at)}
  b.title='할 일을 여러 개 골라 한꺼번에 내일·모레·날짜로 옮기거나 끝내요';b.setAttribute('aria-label','여러 개 고르기');b.setAttribute('aria-pressed',!!ui.mselOn)}
function sync222(){const S=ui.msel||(ui.msel=new Set());
  rows().forEach(r=>r.classList.toggle('msel',S.has(r.dataset.task)));
  const sb=$('hSelBtn');if(sb)sb.setAttribute('aria-pressed',!!ui.mselOn);
  const bar=$('mselBar');if(bar&&home()&&$('htList')&&bar.previousElementSibling!==$('htList'))$('htList').after(bar)}
// 홈에서 옮긴 뒤 보이지 않게 된 할 일은 고른 목록에서 뺌(개수가 틀어지지 않게)
function prune222(){if(!home()||!ui.msel||!ui.msel.size)return;const vis=new Set(rows().map(r=>r.dataset.task));
  [...ui.msel].forEach(id=>{if(!vis.has(id))ui.msel.delete(id)});drawMsel()}
drawMsel=(function(prev){return function(){const r=prev.apply(this,arguments);try{sync222()}catch(e){console.error(e)}return r}})(drawMsel);
renderHomeV5=(function(prev){return function(){const r=prev.apply(this,arguments);try{chip222();sync222();prune222()}catch(e){console.error(e)}return r}})(renderHomeV5);
bulk=(function(prev){return function(op,val){
  if(op==='all'&&home()){const S=ui.msel||(ui.msel=new Set());rows().forEach(r=>{const t=TASKS[r.dataset.task];if(t&&t.status===0&&!r.classList.contains('wont'))S.add(t.id)});drawMsel();return}
  return prev.apply(this,arguments)}})(bulk);
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#hSelBtn');if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  ui.mselOn=!ui.mselOn;if(!ui.mselOn&&ui.msel)ui.msel.clear();ui.mselLast=null;drawMsel();chip222()},true);
// 홈 줄 누르면 고르기(Ctrl·Shift도) — 할 일 화면 v5j 처리와 같은 방식
addEventListener('click',e=>{if(typeof lpFired!=='undefined'&&lpFired)return;
  const row=e.target.closest&&e.target.closest('#htList .trow[data-task]');if(!row||row.classList.contains('wont'))return;
  const multi=e.ctrlKey||e.metaKey||e.shiftKey||ui.mselOn;if(!multi)return;
  if(!ui.mselOn&&e.target.closest('button'))return;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  const id=row.dataset.task,S=ui.msel||(ui.msel=new Set());
  if(e.shiftKey&&ui.mselLast){const ids=rows().map(r=>r.dataset.task),a=ids.indexOf(ui.mselLast),c=ids.indexOf(id);if(a>=0&&c>=0)ids.slice(Math.min(a,c),Math.max(a,c)+1).forEach(x=>S.add(x))}
  else if(S.has(id))S.delete(id);else S.add(id);
  ui.mselLast=id;getSelection&&getSelection().removeAllRanges();drawMsel()},true);
// 화면을 옮기면 고르기를 끔(홈·할 일 화면이 같은 고르기 상태를 써서 헷갈리지 않게)
addEventListener('hashchange',()=>{try{if(ui.mselOn||(ui.msel&&ui.msel.size))mselClear()}catch(e){}});
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['☑ 홈 오늘 여러 개 고르기','홈 → 오늘 칸 제목 줄 ☑ 칩','할 일 화면의 ☑ 여러 개와 같아요. 줄을 눌러 고른 뒤 아래 막대에서 📅 오늘·🌤 내일·📅 날짜…(모레·이번 주말·다음 주 월요일·일주일 뒤·직접 고르기)로 한꺼번에 옮기거나 목록·중요도·🎯집중·✓ 완료·하지 않음·지우기를 해요. 옮기면 되돌리기가 떠요. Ctrl·Shift 클릭으로도 고를 수 있어요.']])}})(F67);
})();
