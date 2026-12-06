/* v13.85 (w203): 범례(그래프·달력 아래 '견본 + 글자' 설명) 공통 부품 — 사용자 12/6 "범례는 요소마다 구분을 확실히"
   · lg203(items,note): items=[{k:'line|dash|dots|dot|bar|fill|ring|g',c:색변수,t:글자,g:글자견본}] → 요소마다 테두리 칩(견본+글자가 한 덩어리·nowrap, 줄바꿈은 칩 단위)
   · 안내 문구(note, 예 '눌러 보면 숫자')는 칩 밖 별도 줄 `.lgn`. 견본은 모양(선/점선/점/막대)이 달라 색만으로 구분하지 않음.
   · 새 범례를 만들 땐 직접 ' · '로 잇지 말고 이 함수를 쓸 것(몸무게 그래프 w192·충동 달력 w169·유리병·컨디션 달력). */
function lg203(items,note){
  const S=(k,c)=>{c=c||'var(--muted)';
    const b={line:`<path d="M1 6H21" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`,
      dash:`<path d="M1 6H21" stroke="${c}" stroke-width="1.8" stroke-dasharray="6 4"/>`,
      dots:`<path d="M1 6H21" stroke="${c}" stroke-width="3" stroke-dasharray="2 3"/>`,
      dot:`<circle cx="11" cy="6" r="3.4" fill="var(--panel)" stroke="${c}" stroke-width="1.5"/>`,
      bar:`<rect x="5" y="1" width="12" height="10" rx="2" fill="${c}" opacity=".55"/>`,
      fill:`<rect x="5" y="1" width="12" height="10" rx="3" fill="${c}"/>`,
      ring:`<rect x="5.5" y="1.5" width="11" height="9" rx="3" fill="none" stroke="${c}" stroke-width="1.6"/>`}[k];
    return b?`<svg class="lgs" viewBox="0 0 22 12" width="22" height="12" aria-hidden="true">${b}</svg>`:''};
  const esc_=x=>String(x==null?'':x).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
  return `<div class="lgw203"><div class="lgd" role="list">${items.filter(Boolean).map(it=>`<span class="lgi" role="listitem">${it.k==='g'?`<b class="lgg"${it.c?` style="color:${it.c}"`:''} aria-hidden="true">${esc_(it.g)}</b>`:S(it.k,it.c)}<span>${it.h?it.t:esc_(it.t)}</span></span>`).join('')}</div>${note?`<p class="lgn">${esc_(note)}</p>`:''}</div>`}
