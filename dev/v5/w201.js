/* ================= v13.83 (12/6 사용자 요청 — 미니멀 3: 기록하기 탭 반복 줄 정리) =================
   ① 영역마다 맨 아래에 있던 `＋ 추가` 칩 줄을 없애고 영역 제목 오른쪽 작은 ＋(`.gp201`)로 — 누르면 그 영역 맨 위(제목 바로 밑)에 입력 줄이 펼쳐짐(`form.add141f.open142`, 입력·저장은 w141 그대로, 열림 기억 `ui.addOpen142`는 w142 그대로).
   ② 영역마다 접혀 있던 `⚔ 용기 카드 n개 (용기 칸에도 있어요)` 줄을 없앰 — 영역 묶음에선 용기 카드를 숨김(`.bv201h`, w180 `hideBrave`). 찾는 중·⚔ 용기 거르기일 땐 그대로 보임.
   표시만 바꿈(카드·기록·점수 그대로). */
(function(){
function deco(){try{const G=document.getElementById('actGroups');if(!G)return;
  G.querySelectorAll(':scope > .ghead[data-gcollapse^="a:"]').forEach(h=>{
    const ac=h.nextElementSibling,f=ac&&ac.classList&&ac.classList.contains('acts')?ac.querySelector(':scope > form.add141f'):null,old=h.querySelector('.gp201');
    if(!f){if(old)old.remove();return}
    const on=f.classList.contains('open142');
    if(old){old.classList.toggle('on',on);old.setAttribute('aria-pressed',on);return}
    const nm=(h.textContent||'').trim().replace(/\s+\d+$/,'');
    const b=document.createElement('span');b.className='gp201'+(on?' on':'');b.setAttribute('role','button');b.tabIndex=0;b.setAttribute('aria-pressed',on);
    b.setAttribute('aria-label',nm+' 영역에 카드 추가');b.title=nm+' 영역에 추가';b.textContent='＋';
    const c=h.querySelector('.c');if(c&&c.nextSibling)h.insertBefore(b,c.nextSibling);else h.appendChild(b)})}catch(e){console.error(e)}}
renderLog=(function(prev){return function(){const r=prev.apply(this,arguments);try{deco()}catch(e){}return r}})(renderLog);
function toggle(b){const h=b.closest('.ghead'),ac=h&&h.nextElementSibling,f=ac&&ac.querySelector(':scope > form.add141f');if(!f)return;
  const id=f.dataset.area,inp=f.querySelector('input');
  if(f.classList.contains('open142')&&!(inp&&inp.value)){(ui.addOpen142=ui.addOpen142||{})[id]=0;f.classList.remove('open142');b.classList.remove('on');b.setAttribute('aria-pressed',false);if(inp)inp.blur();return}
  (ui.addOpen142=ui.addOpen142||{})[id]=1;f.classList.add('open142');b.classList.add('on');b.setAttribute('aria-pressed',true);if(inp)inp.focus()}
addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('.gp201');if(!b)return;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();toggle(b)},true);
addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.matches&&e.target.matches('.gp201')){e.preventDefault();e.stopPropagation();toggle(e.target)}},true);
// 입력 줄을 닫으면(Esc·빈 채로 벗어남, w142) ＋ 표시도 맞춤
document.addEventListener('focusout',()=>setTimeout(()=>{try{deco()}catch(e){}},200),true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')setTimeout(()=>{try{deco()}catch(x){}},0)},true);
})();
