/* ================= v13.259 (w284): 카드 세부 옵션 '기본 옵션' (사용자 1/2 "기록하기·빠른 기록에서 기본으로 설정된 세부옵션이 있으면 좋겠다") =================
   카드 데이터 `a.dv` = 기본 옵션 id. 시간대(부터·까지)로 자동 고른 옵션이 없을 때 이 옵션을 미리 골라 둠(시간대가 맞으면 시간대가 이김).
   · `pickVariant`를 감쌈 → 기록 창 '어떻게 했나요?'(기록하기·📌 빠른 기록·홈 ✓)의 처음 선택 + 창 없이 바로 기록되는 길(타이머·✓ 블록·여러 개 끝내기)이 같은 기본을 씀.
   · 카드 편집 창 세부 옵션 표 아래 `⭐ 기본 옵션` 고르기(옵션 2개 이상일 때만). 카드 편집은 '완료'를 눌러야 저장(AE55)이라 a.dv도 같이 되돌려짐.
   · 안 바꾼 것: 창은 그대로 뜸(기본은 미리 눌려 있을 뿐, 다른 걸 누르면 바뀜). 옵션을 지우면 기본도 저절로 풀림(pickVariant가 없는 id는 무시). */
(function(){
pickVariant=(function(prev){return function(a,h){
  const v=prev.apply(this,arguments);if(v)return v;
  try{if(a&&a.dv){const o=(a.opts||[]).find(x=>x&&x.id===a.dv);if(o)return o}}catch(e){}
  return null}})(pickVariant);
let sig='';
function box(){return document.querySelector('[data-dv284box]')}
function html(a){
  const os=a.opts||[],cur=os.some(o=>o.id===a.dv)?a.dv:'';
  return '<label class="f dv284" data-dv284box="1"><span>⭐ 기본 옵션 <span class="tiny muted">(기록 창에서 미리 골라져요)</span></span><select data-dv284="1" aria-label="기본 옵션">'
    +'<option value="">없음 (시간대 · 직접 고름)</option>'
    +os.map(o=>'<option value="'+esc(o.id)+'" '+(o.id===cur?'selected':'')+'>'+esc(o.name||'옵션')+'</option>').join('')+'</select></label>'}
function ensure(){
  const id=(typeof sheetCtx==='object'&&sheetCtx||{}).aedit;if(!id){sig='';return}
  const a=(C.actions||[]).find(x=>x.id===id);if(!a)return;
  const add=document.querySelector('#sheetC [data-aeoadd]');
  if(!add||(a.opts||[]).length<2){const b=box();if(b)b.remove();sig='';return}
  const s=a.id+'|'+a.dv+'|'+a.opts.map(o=>o.id+':'+o.name).join(',');
  if(box()&&s===sig)return;sig=s;const b=box();if(b)b.remove();
  add.insertAdjacentHTML('afterend',html(a))}
let raf=0;new MutationObserver(()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;try{ensure()}catch(e){console.error(e)}})}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('input',()=>{setTimeout(()=>{try{ensure()}catch(e){}},0)},true);
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.matches||!t.matches('[data-dv284]'))return;e.stopPropagation();
  const id=(typeof sheetCtx==='object'&&sheetCtx||{}).aedit;const a=(C.actions||[]).find(x=>x.id===id);if(!a)return;
  if(t.value)a.dv=t.value;else delete a.dv;save('config');sig=''},true);
})();
