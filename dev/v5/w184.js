/* v13.68 (w184): 홈 정리 (사용자 12/4 밤 '개선 후보 1번 홈 정리' 고름 → 폰 미리보기 보고 "좋아")
   폰 홈이 화면 4장(약 3,400px)·칸 16개라 매일 쓰는 칸이 아래로 밀림 → 칸을 합치고 덜 쓰는 칸은 한 줄로.
   ① ⚡ 용기 냈어요 큰 띠(brave) → 👾 전투 제목 옆 칩 `⚡ 용기`(누르면 같은 goBrave)
   ② 경보판이 비었으면(‘특별한 경보가 없어요’만) 칸을 숨기고 전투 제목 옆 `✓ 경보 없음` 칩 — 경보가 생기면 칸이 그대로 다시 보임
   ③ 🍬 지금 어때?(dopa) + 지금 하면 좋은 것(sugg) = 탭 두 개(한 번에 한 칸만 보임 · 이 기기 세션 동안 고른 탭 유지)
   ④ 빠른 기록 · 할 일(quick)의 입력 줄을 📌 빠른 기록(pin141) 칸 아래 `✎ 직접 적기` 접힘 줄로 옮기고 quick 칸은 숨김
   ⑤ 접힌 칸(🍽 식사·몸무게·🎲 뽑기·사냥·유리병)은 제목 옆에 요약 한 줄 — 제목 줄을 누르면 펼침
   ⑥ 한 번짜리 이주 `C.mig184`: 폰(1단) 배치 `C.ui.home1` 순서를 전투→일퀘→오늘→지금 어때→빠른 기록→오늘 한 일→식사→뽑기→유리병(나머지는 그 뒤 옛 순서)으로,
      오늘의 팁은 숨김, 식사·뽑기·유리병은 접음(`C.ui.collapsed`). PC(2단 `C.ui.home`) 순서는 안 건드림 — ①~⑤ 합치기·요약은 PC에도.
   합치기는 **표시만**: 칸·설정·`data-hid`는 그대로라 홈 배치(👁·끌기)·되돌리기 다 됨. 어느 한쪽 칸을 👁로 숨겼으면 합치지 않음.
   그리는 곳: `render`·`applyHome` 맨 바깥 감쌈 `deco184()` (alerts는 render 감쌈들(w92 row93 등) 뒤에 채워져서 render 맨 바깥이어야 함). */
(function(){
const ORDER184=['profile','battle','quests','today','dopa','pin141','todaylog','meal141','gacha','jars'];
const FOLD184=['meal141','gacha','jars'];
let TAB184='d';try{TAB184=sessionStorage.getItem('hq-tab184')==='s'?'s':'d'}catch(e){}
const hb=id=>document.querySelector('#homeGrid .hblock[data-hid="'+id+'"]');
const on=el=>!!el&&!el.hidden;
function mig184(){
  if(C.mig184||typeof ready==='undefined'||!ready||!C.ui)return;
  let a=C.ui.home1;
  if(!Array.isArray(a)||!a.length)a=(Array.isArray(C.ui.home)?C.ui.home:[]).filter(x=>x&&x[0]).map(x=>[x[0],x[1]?1:0,'L']);
  const front=[];ORDER184.forEach(id=>{const it=a.find(x=>x&&x[0]===id);if(it)front.push(it)});
  const rest=a.filter(x=>x&&!front.includes(x));
  const tip=rest.find(x=>x[0]==='tip');if(tip)tip[1]=0;
  C.ui.home1=[...front,...rest];
  C.ui.collapsed=C.ui.collapsed||{};FOLD184.forEach(id=>{C.ui.collapsed[id]=true});
  C.mig184={at:Date.now()};
  try{save('config')}catch(e){console.error(e)}
  try{applyHome()}catch(e){console.error(e)}
}
function chips184(){
  const b=hb('battle'),t=b&&b.querySelector('.ptitle h2');if(!t)return;
  let w=t.querySelector('.bc184');if(!w){w=document.createElement('span');w.className='bc184';t.appendChild(w)}
  const br=hb('brave'),al=hb('alerts'),ul=document.getElementById('alerts');
  const bOn=on(b);
  const brv=bOn&&on(br);
  br&&br.classList.toggle('x184',!!brv);
  const empty=!!ul&&(!ul.children.length||(ul.children.length===1&&/특별한 경보가 없어요/.test(ul.textContent)));
  const alv=bOn&&on(al)&&empty;al&&al.classList.toggle('x184',!!alv);
  const xp=(document.getElementById('braveHomeXp')||{}).textContent||'';
  const h=(brv?`<button type="button" class="c184 bv184" data-bv184="1" title="용기 냈어요 — ${esc(xp)}" aria-label="용기 냈어요 기록">⚡ 용기</button>`:'')
    +(alv?'<span class="c184 ok184" title="지금은 특별한 경보가 없어요">✓ 경보 없음</span>':'');
  if(w.innerHTML!==h)w.innerHTML=h;
}
function tabs184(){
  const d=hb('dopa'),s=hb('sugg');
  const both=on(d)&&on(s)&&!d.classList.contains('collapsed')&&!s.classList.contains('collapsed');
  [d,s].forEach(x=>x&&x.classList.remove('x184','tw184'));
  document.querySelectorAll('.tb184').forEach(x=>{if(!both)x.remove()});
  if(!both)return;
  if(d.nextElementSibling!==s)d.after(s);
  const bar=`<span class="tb184" role="tablist"><button type="button" role="tab" data-tab184="d" aria-selected="${TAB184==='d'}">🍬 지금 어때?</button><button type="button" role="tab" data-tab184="s" aria-selected="${TAB184==='s'}">💡 하면 좋은 것</button></span>`;
  [d,s].forEach(x=>{x.classList.add('tw184');const t=x.querySelector('.ptitle');if(!t)return;const o=t.querySelector('.tb184');if(o)o.outerHTML=bar;else t.insertAdjacentHTML('afterbegin',bar)});
  (TAB184==='d'?s:d).classList.add('x184');
}
function quick184(){
  const q=hb('quick'),p=hb('pin141'),pp=p&&p.querySelector('.panel'),f=document.getElementById('quickForm');
  const both=on(q)&&on(p)&&!!pp&&!!f;
  let box=document.getElementById('qk184');
  if(!both){
    if(box){const qp=q&&q.querySelector('.panel');if(qp){[...box.querySelectorAll(':scope>.qb184>*')].forEach(x=>qp.appendChild(x))}box.remove()}
    q&&q.classList.remove('x184');return}
  if(!box){pp.insertAdjacentHTML('beforeend','<details class="qk184" id="qk184"><summary>✎ 직접 적기 · 할 일로</summary><div class="qb184"></div></details>');box=document.getElementById('qk184')}
  const qb=box.querySelector('.qb184'),qp=q.querySelector('.panel');
  if(qp)[...qp.children].filter(x=>!x.classList.contains('ptitle')).forEach(x=>qb.appendChild(x));
  q.classList.add('x184');
}
function sum184(id){
  const el=hb(id);if(!el)return '';
  if(id==='meal141')return [...el.querySelectorAll('#meal141 .frow')].slice(0,3).map(r=>{const n=((r.querySelector('b')||{}).textContent||'').replace(/\s*(먹은\s*)?횟수$/,'').trim(),v=((r.querySelector('.v')||{}).textContent||'').trim();return n&&v!==''?n+' '+v:''}).filter(Boolean).join(' · ');
  if(id==='gacha'){const n=el.querySelectorAll('#hGacha [data-rrun]').length;return '🎲 뽑기'+(n?' · ⏱ 루틴 '+n+'개':'')}
  if(id==='jars')return [...el.querySelectorAll('#homeJars > a')].slice(0,3).map(a=>{const s=a.querySelectorAll('span');return s.length>1?s[0].textContent.trim()+' '+s[1].textContent.trim():''}).filter(Boolean).join(' · ');
  return ''}
function fold184(){
  FOLD184.forEach(id=>{const el=hb(id),t=el&&el.querySelector('.ptitle');if(!t)return;
    let s=t.querySelector('.sm184');const c=el.classList.contains('collapsed');
    if(!c){if(s)s.remove();return}
    const tx=sum184(id);if(!s){s=document.createElement('small');s.className='sm184';const h=t.querySelector('h2');if(h)h.after(s);else t.prepend(s)}
    if(s.textContent!==tx)s.textContent=tx})}
function deco184(){
  if(!document.getElementById('homeGrid'))return;
  try{mig184()}catch(e){console.error(e)}
  if(typeof ui!=='undefined'&&ui.homeEdit){document.querySelectorAll('#homeGrid .x184').forEach(x=>x.classList.remove('x184'));return}
  [chips184,tabs184,quick184,fold184].forEach(f=>{try{f()}catch(e){console.error(e)}})}
window.deco184=deco184;
render=(function(prev){return function(){const r=prev.apply(this,arguments);try{deco184()}catch(e){console.error(e)}return r}})(render);
applyHome=(function(prev){return function(){const r=prev.apply(this,arguments);try{deco184()}catch(e){console.error(e)}return r}})(applyHome);
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;
  const b=T.closest('[data-bv184]');if(b){e.preventDefault();e.stopPropagation();try{goBrave()}catch(x){console.error(x)}return}
  const tb=T.closest('[data-tab184]');if(tb){e.preventDefault();e.stopPropagation();TAB184=tb.dataset.tab184==='s'?'s':'d';try{sessionStorage.setItem('hq-tab184',TAB184)}catch(x){}tabs184();return}
  // 접힌 칸: 제목 줄 아무 데나 누르면 펼침(단추·링크는 그대로)
  const t=T.closest('#homeGrid .hblock.collapsed .ptitle');
  if(t&&!T.closest('button,a,input,select,summary,[data-md159]')){const cb=t.querySelector('.colbtn[data-collapse]');if(cb&&FOLD184.includes(cb.dataset.collapse)){e.preventDefault();cb.click()}}
},true);
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['🏠 홈 정리','홈 → 전투 제목 옆 `⚡ 용기`·`✓ 경보 없음` · 지금 어때? 탭 · 📌 빠른 기록 `✎ 직접 적기`','용기 띠·빈 경보판은 칩으로, 지금 어때?/하면 좋은 것은 탭으로, 빠른 기록 입력 줄은 📌 칸 안으로. 접힌 칸은 제목 옆 요약 · 제목 줄을 누르면 펼침.']])}})(F67);
})();
