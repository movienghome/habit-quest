/* ================= v13.63 (w176): 나쁜 날 판정 '가 + 나' · 용기 점수는 영역 막대로만 HP에 (사용자 12/4) =================
   ① 나쁜 날(badDay): 그날 ▼ 기록이 있고 (가) 컨디션 순변화(HP에 드는 기록의 cond 합)가 마이너스이거나 (나) ▼ 합이 −`C.bd176thr`(기본 10) 이하일 때.
      ▼가 있지만 둘 다 아니면 '흠 있는 날'(`skip176`) — 나쁜 날도 깨끗한 날도 아니라 연쇄를 끊지도 늘리지도 않음(v5b·w98 연쇄 loop가 건너뜀).
      컨디션 점수를 모르는 ▼(cond 0 · HP에 안 드는 카드)가 있으면 옛 규칙대로 나쁜 날. `C.bd176from`(처음 켜진 날)부터, 앞선 날은 옛 규칙. 되돌리기 `C.bd176off=1`.
   ② ⚔ 용기 기록은 영역과 관계없이 HP에 넣던 통로를 새 HP 규칙(w175 `on175`)에서 뺌(w175 `parts175`). 용기 점수는 그 카드 영역 막대로만. HP 설정 창에 '안 들어가는 용기 카드' 목록. */
function bdOn176(k){return !!(C&&C.bd176from&&C.bd176off!==1&&String(k||'')>=C.bd176from)}
function bdThr176(){return Math.max(1,Math.round(+(C&&C.bd176thr)||10))}
function skip176(k){try{if(!bdOn176(k))return false;const d=DAYS[k];return !!(d&&(d.entries||[]).some(e=>e&&e.kind==='act'&&e.type==='bad')&&!badDay(k))}catch(_){return false}}
(function(){
badDay=(function(prev){return function(k){const r=prev.apply(this,arguments);
  try{if(!r||!bdOn176(k))return r;
    const d=DAYS[k];let net=0,down=0,blind=false;
    (d.entries||[]).forEach(e=>{if(!e)return;const c=+e.cond||0,bad=e.kind==='act'&&e.type==='bad';
      if(bad&&(!c||!inHP101(e)))blind=true;
      if(c&&inHP101(e)){net+=c;if(bad)down+=c}});
    return blind||net<0||-down>=bdThr176()}catch(e){console.error(e);return r}}})(badDay);
render=(function(prev){return function(){
  try{if(C&&typeof ready72==='function'&&ready72()&&on101()&&!C.bd176from){C.bd176from=gk76();save('config');
    let n=0;const show=()=>{try{const t=$('toast');if(t&&t.classList.contains('on')&&++n<8){setTimeout(show,2500);return}   // 다른 알림이 떠 있으면 끝난 뒤에
      toastAct('⚠ 나쁜 날은 이제 그날 컨디션이 줄었거나 ▼ 합이 −'+bdThr176()+'점 이상일 때만이에요(오늘부터). 사소한 ▼ 하나는 연쇄를 안 올려요.','되돌리기',()=>{C.bd176off=1;save('config');render()},9000)}catch(_){}};
    setTimeout(show,5200)}}catch(e){console.error(e)}
  return prev.apply(this,arguments)}})(render);
akPanel101=(function(prev){return function(){
  let on=false;try{on=!!(window.hpa175&&hpa175.on(curDay()))}catch(_){}
  if(!on)return prev.apply(this,arguments);
  const keep=C.bv101;let h;C.bv101=0;try{h=prev.apply(this,arguments)}finally{C.bv101=keep}
  const out=C.actions.filter(x=>x.brave&&+x.cond&&akOf101(x.area)!=='c'&&hkOf101(x)!=='c');
  const note=`<span class="tiny muted">⚔ 용기 점수는 그 카드 영역(보통 🔋 마음) 막대로만 HP에 들어가요${out.length?` · 지금 HP에 안 들어가는 용기 카드 ${out.length}개: ${out.slice(0,6).map(x=>esc(x.name)).join(', ')}${out.length>6?' …':''} — 위 영역 목록에서 눌러 🔋로 바꾸면 들어가요`:''}</span>
      <label>⚠ 나쁜 날 ▼ 기준 −<input type="number" min="1" max="60" data-f176="thr" value="${bdThr176()}">점</label>`;
  return h.replace(/<button[^>]*data-bv101[\s\S]*?<\/button>/,note)}})(akPanel101);
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.dataset||t.dataset.f176!=='thr')return;e.stopPropagation();
  const v=Math.round(+t.value);if(!isFinite(v)||v<1)return;C.bd176thr=Math.min(60,v);save('config');render();toast('나쁜 날 ▼ 기준을 −'+C.bd176thr+'점으로 바꿨어요')},true);
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['⚠ 나쁜 날 판정','편집 → 영역 → 🔋 HP에 넣을 영역 → ⚠ 나쁜 날 ▼ 기준','그날 컨디션이 줄었거나 ▼ 합이 기준 이상일 때만 나쁜 날이에요. 사소한 ▼ 하나만 있는 날은 연쇄를 끊지도 늘리지도 않아요.',()=>{location.hash='edit'}]])}})(F67);
})();
