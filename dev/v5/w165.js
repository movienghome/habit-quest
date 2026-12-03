/* v13.57 (w165): 홈 배치 1단(폰)·2단(PC·아이패드) 따로 저장 (사용자 12/3 "홈 배치가 자꾸 달라지는 게 폰·아이패드·노트북·PC가 각기 저장되는 게 아니라 그러는 걸까?" → 추천안 '1단·2단 따로 저장' 선택)
   원인: `C.ui.home`=[[칸,보임,L|R],…] 하나뿐 → 2단은 L/R 칸으로 갈라 보이고 1단은 이 배열 순서대로 이어 붙여 보여서, 한쪽에서 끌어 놓은 결과가 다른 쪽에선 엉뚱하게 나타남.
   고침: 1단 전용 `C.ui.home1`=[[칸,보임,'L'],…] (순서·보임만, L/R 칸 없음)을 따로 둠. 2단은 그대로 `C.ui.home`.
   · 처음 한 번: `home1` = 지금 `home` 배열 순서 그대로 복사(폰에 지금 보이는 모양이 안 바뀜) → 저장은 한 번만(`DONE165`).
   · 1단일 때만 `applyHome`·`applyHomeEdit`·끌어서 순서(`reorder:home` 드롭)·👁 보이기/숨기기가 `home1`을 읽고 씀. 2단은 건드리지 않음.
   · 홈 배치 프리셋(`homePreset`)·기본값으로(`homeReset`)·내 배치로(`x60hmine`)는 둘 다 같은 모양으로 맞춤(2단 칸 목록을 위에서 아래로 이어 1단 순서로).
   · 새 홈 칸(HOME_BLOCKS)은 `home1`에 없으면 끝에 보임으로 끼움(저장은 폰에서 배치를 고칠 때).
   normConfig는 `UIKEEP61`에 `home1`을 더해 보존. 새 저장 키 `C.ui.home1`. */
(function(){
try{if(Array.isArray(UIKEEP61)&&!UIKEEP61.includes('home1'))UIKEEP61.push('home1')}catch(e){console.error(e)}
let DONE165=false,MK165=false;
const two=()=>{try{return !!homeTwo()}catch(e){return false}};
const copy=h=>(Array.isArray(h)?h:[]).filter(x=>x&&x[0]).map(x=>[x[0],x[1]?1:0,'L']);
function h1(store){
  let a=C.ui.home1;
  if(!Array.isArray(a)||!a.length){a=copy(C.ui.home);if(store)C.ui.home1=a}
  try{document.querySelectorAll('.hblock[data-hid]').forEach(bl=>{const id=bl.dataset.hid;if(id&&typeof HOME_BLOCKS!=='undefined'&&HOME_BLOCKS[id]&&!a.some(h=>h&&h[0]===id))a.push([id,1,'L'])})}catch(e){}
  return a}
function apply1(){
  const g=$('homeGrid');if(!g)return;const a=h1();
  a.forEach(x=>{const el=g.querySelector(`[data-hid="${x[0]}"]`);if(!el)return;el.hidden=!x[1];g.appendChild(el)})}
applyHome=(function(prev){return function(){const r=prev.apply(this,arguments);try{if(!two())apply1()}catch(e){console.error(e)}return r}})(applyHome);
applyHomeEdit=(function(prev){return function(){const r=prev.apply(this,arguments);
  try{if(!two()&&ui.homeEdit){const a=h1();
    document.querySelectorAll('#homeGrid .hblock').forEach(el=>{const id=el.dataset.hid,it=a.find(x=>x[0]===id)||[id,1],on=!!it[1],h=el.querySelector(':scope>.hedit');if(!h)return;
      const b=h.querySelector('[data-hvis]');if(b){b.setAttribute('aria-pressed',String(!on));b.setAttribute('aria-label',on?'숨기기':'보이기');b.title=on?'숨기기':'다시 보이기';
        b.textContent=/보임|숨김/.test(b.textContent)?(on?'👁 보임':'🚫 숨김'):(on?'👁':'🚫')}
      el.hidden=false;el.classList.toggle('hoff',!on)})}}catch(e){console.error(e)}
  return r}})(applyHomeEdit);
// 1단일 때 👁 보이기·숨기기 → home1 (다른 처리보다 먼저)
addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-hvis]');if(!b||two())return;
  e.preventDefault();e.stopImmediatePropagation();
  const it=h1(true).find(x=>x[0]===b.dataset.hvis);if(!it)return;it[1]=it[1]?0:1;save('config');applyHome();applyHomeEdit()},true);
// 1단일 때 끌어서 순서 바꾸기 → home1
dndEnd=(function(prev){return function(){
  const d=DND&&DND.drop;
  if(d&&d.type==='reorder'&&d.col==='home'&&!two()){const id=DND.id;dndAbort();
    const a=h1(true),it=a.find(h=>h[0]===id);if(!it)return;
    const rest=a.filter(h=>h!==it);let i=d.before?rest.findIndex(h=>h[0]===d.before):rest.length;if(i<0)i=rest.length;rest.splice(i,0,it);
    C.ui.home1=rest;save('config');render();return}
  return prev.apply(this,arguments)}})(dndEnd);
// 프리셋·기본값으로·내 배치로: 둘 다 같은 모양으로 맞춤
const sync1=()=>{try{C.ui.home1=copy(C.ui.home);save('config');render()}catch(e){console.error(e)}};
if(typeof homePreset==='function')homePreset=(function(prev){return function(){const r=prev.apply(this,arguments);try{C.ui.home1=copy(C.ui.home);save('config')}catch(e){console.error(e)}return r}})(homePreset);
addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('#homeReset,[data-x60hmine]');if(b)setTimeout(sync1,30)},true);
// 처음 한 번: 서버 설정이 들어온 뒤(6초) 지금 폰에 보이는 모양(home 배열 순서)을 home1으로 복사해 서버에 올림 — 첫 화면의 기본값을 복사하지 않도록 늦춤
function make165(){try{if(DONE165||!(typeof ready!=='undefined'&&ready)||!C||!C.ui||!Array.isArray(C.ui.home))return;DONE165=true;
  if(!Array.isArray(C.ui.home1)||!C.ui.home1.length){C.ui.home1=copy(C.ui.home);save('config')}}catch(e){console.error(e)}}
window.make165=make165;
render=(function(prev){return function(){
  try{if(!DONE165&&!MK165&&typeof ready!=='undefined'&&ready){MK165=true;setTimeout(make165,6000)}}catch(e){console.error(e)}
  return prev.apply(this,arguments)}})(render);
})();
