/* ================= v13.245 (w278): 기록하기 카드 영역 A안 — 한 줄 행 + 머리 정리 (사용자 12/25 '와이 A로 적용') =================
   표시만 바꿈(점수·기록·설정 키 그대로). 모든 스킨 같은 배치(스킨 선택자 없음). 폰·PC 같은 비중 — 폰 1열, PC 2열(CSS v278.css).
   · 머리(#actTools): 탭 줄 한 줄(가로 밀기) + 오른쪽 `⚙ 보기 ▾`(묶기·정렬·☰ 목록/▦ 타일·↕ 옮기기·도파민 전용 안내를 한곳에). 편집 화면 w235 `tool235`와 같은 모양.
   · PC: `/` 키를 누르면 카드 찾기(w142 🔍)가 열리고 입력칸에 커서(입력 중·창 열림·수정키 땐 무시). */
(function(){
function bar278(){
  const tl=document.getElementById('actTools');if(!tl||tl.querySelector('.tr278'))return;
  const seg=tl.querySelector(':scope > .seg3');if(!seg)return;
  const row=document.createElement('div');row.className='tr278';
  const more=document.createElement('details');more.className='mo278';
  more.innerHTML='<summary class="sm278" title="묶기·정렬·보기 방식" aria-label="보기 설정">⚙ 보기 ▾</summary><div class="mp278"></div>';
  const mp=more.querySelector('.mp278');
  [...tl.children].forEach(c=>{if(c===seg)return;mp.appendChild(c)});
  seg.classList.add('sg278');row.appendChild(seg);row.appendChild(more);tl.appendChild(row);tl.classList.add('tb278');
  const on=seg.querySelector('[aria-pressed="true"]');if(on&&seg.scrollWidth>seg.clientWidth)try{seg.scrollLeft=Math.max(0,on.offsetLeft-seg.clientWidth/2+on.offsetWidth/2)}catch(x){}}
renderLog=(function(prev){return function(){const r=prev.apply(this,arguments);try{bar278()}catch(e){console.error(e)}return r}})(renderLog);
document.addEventListener('click',e=>{const o=document.querySelector('.mo278[open]');if(o&&!o.contains(e.target))o.removeAttribute('open')});
document.addEventListener('keydown',e=>{
  if(e.key!=='/'||e.ctrlKey||e.metaKey||e.altKey)return;
  const t=e.target;if(t&&t.closest&&t.closest('input,textarea,select,[contenteditable="true"]'))return;
  if((location.hash||'').replace('#','')!=='log')return;
  if([...document.querySelectorAll('[data-sheet],.sheet.on,#pk61,#m61')].some(x=>x.offsetParent))return;
  const b=document.getElementById('aq142b'),i=document.getElementById('aq141i');if(!b||!b.offsetParent)return;
  e.preventDefault();if(!ui.aqOpen142)b.click();setTimeout(()=>{const q=document.getElementById('aq141i');q&&q.focus()},0)});
})();
