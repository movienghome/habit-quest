/* ---- v13.58 (w172.js): 📌 빠른 기록 카드 편집 (사용자 12/3 "누르면 지금처럼 기록 · 길게 누르거나 ⋯로 편집") ----
   누르기=기록(그대로) · 길게 누르기(0.48초, 폰·마우스 모두)/우클릭=그 카드 편집 창(openActionEditor) · 줄 끝 ⋯ = 편집 모드(카드를 누르면 편집이 열림, ✎ 끝으로 나옴 — 세션 동안만). */
(function(){
let PE=0,T=0,X=0,Y=0,FIRED=0;
const chip=e=>e.target&&e.target.closest&&e.target.closest('#pin141 [data-p141]');
window.pinTog171=()=>`<button type="button" class="chipbtn pt171" data-pt171="1" aria-pressed="${PE?'true':'false'}" aria-label="${PE?'편집 모드 끝내기':'카드 편집 모드'}" title="${PE?'눌러서 끝내기':'카드 편집 (카드를 길게 눌러도 돼요)'}">${PE?'✎ 끝':'⋯'}</button>`;
window.pinEdit171=a=>{if(FIRED){FIRED=0;return true}if(PE){openActionEditor(a.id);return true}return false};
function open(b){FIRED=1;try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}
  /* v13.188: 길게 누르기·우클릭은 편집 창이 아니라 카드 메뉴(통계·편집·오늘 기록 취소…, 관리 칩과 같은 방식) — 순서는 끌어서 바꿈 */
  const a=C.actions.find(z=>z.id===b.dataset.p141);if(!a)return;const r=b.getBoundingClientRect(),x=(X||r.left+r.width/2),y=(Y||r.bottom);lastPt={x,y};if(typeof actMenu61==='function')actMenu61(a,x,y);else openActionEditor(a.id)}
addEventListener('pointerdown',e=>{const b=chip(e);if(!b||e.button>0)return;FIRED=0;clearTimeout(T);X=e.clientX;Y=e.clientY;T=setTimeout(()=>{T=0;open(b)},480)},true);
['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>{clearTimeout(T);T=0},true));
addEventListener('pointermove',e=>{if(T&&(Math.abs(e.clientX-X)>8||Math.abs(e.clientY-Y)>8)){clearTimeout(T);T=0}},true);
addEventListener('contextmenu',e=>{const b=chip(e);if(!b)return;e.preventDefault();clearTimeout(T);T=0;X=e.clientX;Y=e.clientY;open(b)},true);
addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-pt171]');if(!b)return;e.preventDefault();e.stopPropagation();PE=PE?0:1;render();if(PE)toast('카드를 누르면 편집이 열려요')},true);
renderHome=(function(prev){return function(){const r=prev.apply(this,arguments);try{const p=$('pin141');if(p)p.classList.toggle('pe171',!!PE)}catch(e){}return r}})(renderHome);
})();
