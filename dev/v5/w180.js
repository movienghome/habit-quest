/* ================= v13.64 (12/4 밤 사용자 요청) =================
   ① '안 한 걸로 되돌리기'가 눈에 띄게 — HP 창·'왜 이 상태?'의 기록 줄에 `↩ 안 함`(w146 직접, `data-un180="날짜|기록id"`) · 루틴 단계 줄의 `오늘 함`을 `오늘 함 ↩` 단추로
      (`data-un180s="단계 할 일 id"` → 오늘 그 단계 기록을 모두 `removeEntry`). 지우기는 늘 `removeEntry` 하나(되돌리기 알림·점수 되감기 그대로).
   ② 기록하기 영역 묶음 안 ⚔ 용기 카드는 용기 칸에 이미 있으니 묶음 끝 `details.bv180`('⚔ 용기 카드 n개')로 접음(펼침은 세션 `BV180`, 찾기 중엔 펼침). 📌 자주 쓰는은 그대로.
   ③ 📌 자주 쓰는 카드 타일 맨 앞에 영역 이름 작은 글자(`.ar180`).
   (④ 카드로 채운 날 블록 `.blk.cd160`을 끝낸 블록처럼 희미하게 — v180.css) */
(function(){
const BV=window.BV180=window.BV180||{};
function reopen(){try{if(typeof infoKey!=='undefined'&&infoKey&&!$('pop').hidden){openInfo(infoKey)}}catch(e){}}
addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-un180],[data-un180s]');if(!b)return;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  try{
    if(b.dataset.un180){const p=b.dataset.un180.split('|');removeEntry(p[0],p[1])}
    else{const tid=b.dataset.un180s,k=gk76(),es=(((DAYS[k]||{}).entries)||[]).filter(x=>x&&x.tid===tid);
      if(!es.length){toast('오늘 기록이 이 기기에 없어요 — 다른 날 기록이면 홈 → 오늘 한 일 날짜 칩에서 지워요');return}
      es.slice().forEach(x=>removeEntry(k,x.id))}
  }catch(x){console.error(x)}
  setTimeout(reopen,60)},true);
addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.matches&&e.target.matches('.un180s')){e.preventDefault();e.target.click()}},true);

/* ---- ① 루틴 단계 '오늘 함' → '오늘 함 ↩' ---- */
function decoOK(){try{document.querySelectorAll('.st62n:not(.ok180)').forEach(n=>{const sp=n.querySelector('.tiny.muted');if(!sp||sp.textContent.trim()!=='오늘 함')return;
  const tid=n.dataset.x60task;if(!tid)return;n.classList.add('ok180');
  const bt=document.createElement('span');bt.className='un180s';bt.setAttribute('role','button');bt.tabIndex=0;bt.dataset.un180s=tid;
  bt.title='오늘 안 한 걸로 되돌리기(기록과 점수도 같이 빠져요)';bt.textContent='오늘 함 ↩';sp.replaceWith(bt)})}catch(e){}}

/* ---- ② 영역 묶음 안 용기 카드 접기 · ③ 📌 자주 쓰는 영역 글자 ---- */
/* v13.83(w201): 접힌 '⚔ 용기 카드 n개' 줄을 없앰 — 용기 카드는 용기 칸·⚔ 용기 거르기에 이미 있어서 영역 묶음에선 숨김(찾는 중·용기 거르기 땐 그대로 보임) */
function hideBrave(){const G=document.getElementById('actGroups');if(!G||!C||!C.actions)return;
  const q=document.getElementById('aq141i'),show=!!(q&&q.value&&q.value.trim())||((C.ui&&C.ui.list)||{}).filter==='brave';
  G.querySelectorAll('.acts:not(.now96) > .act[data-info^="act:"]').forEach(r=>{if(r.closest('.pin133,.now96w'))return;
    const a=C.actions.find(x=>x.id===r.dataset.info.slice(4));r.classList.toggle('bv201h',!!(a&&a.brave)&&!show)})}
function decoLog(){try{const G=document.getElementById('actGroups');if(!G||!C||!C.actions)return;
  const card=r=>C.actions.find(x=>x.id===r.dataset.info.slice(4));
  hideBrave();
  G.querySelectorAll('.pin133 .act[data-info^="act:"]:not(.ar180d)').forEach(r=>{const a=card(r);r.classList.add('ar180d');if(!a||!a.area)return;
    const ar=(C.areas||[]).find(x=>x.id===a.area);if(!ar)return;
    const sp=document.createElement('span');sp.className='ar180';sp.textContent=ar.name;sp.title='영역: '+ar.name;
    const m=r.querySelector('.mxs');if(m)m.insertBefore(sp,m.firstChild);else{const ab=r.querySelector('.ab');if(ab)ab.appendChild(sp)}})}catch(e){console.error(e)}}
renderLog=(function(prev){return function(){const r=prev.apply(this,arguments);try{decoLog()}catch(e){}return r}})(renderLog);
let raf=0;new MutationObserver(()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;decoOK()})}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('input',e=>{if(e.target&&e.target.id==='aq141i')hideBrave()},true);
})();
