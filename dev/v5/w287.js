/* ================= v13.263 (w287): 같은 이름 중복 카드 흡수 (사용자 1/2 '영화보기 카드가 두 개였어 — 합칠 건 합쳐, 기록·통계도') =================
   편집 → 행동/습관 맨 위 `🔁 같은 이름 카드 n묶음`: 이름(이모지·띄어쓰기 무시)·종류가 같은 카드를 묶어 보여 주고,
   남길 카드를 누르면 나머지를 흡수 — 옛 기록은 그대로 두고(e.aid 안 바꿈) 옛 카드에 `a.mg=남길 id`만 달아
   통계·횟수·방치·누적 배수(mgIds151)·새 기록 받기(actEntry 감쌈)가 남길 카드 하나로 모이게 함.
   연결(할 일·루틴 단계·📌·워치)은 w151 moveLinks로 옮기고 `K.ab287=[{s,mv,done}]`에 적어 ↩ 풀기(삭제 없음). */
(function(){
const A=()=>C.actions||[];
const byId=id=>A().find(x=>x&&x.id===id)||null;
const nm=s=>String(s||'').replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}]/gu,'').replace(/\s+/g,'').toLowerCase();
const live=a=>a&&!a.mg&&!a.doneAt&&(!!a.dopaOnly||!(typeof why151==='function'&&why151(a)));   // v13.264: 도파민 전용 카드도 같은 이름이면 묶음에 넣음
const tp=a=>a.type==='bad'?'bad':'good';
const cntOf=a=>{let n=0;const S=typeof mgIds151==='function'?mgIds151(a):new Set([a.id]);Object.keys(DAYS||{}).forEach(k=>((DAYS[k]||{}).entries||[]).forEach(e=>{if(e&&e.aid&&S.has(e.aid))n++}));return n};
const groups=window.dupGroups287=()=>{const g={};A().forEach(a=>{if(a&&a.name&&live(a)){const k=nm(a.name)+'|'+tp(a);if(nm(a.name))(g[k]=g[k]||[]).push(a)}});return Object.values(g).filter(x=>x.length>1&&x.some(a=>!a.dopaOnly))};
const sc=a=>`${a.cond||0}·${a.gold||0}·${a.xp||0}`;
window.absorb287=function(keepId,ids,quiet){const K=byId(keepId);if(!K)return 0;const td=gk76();let n=0;
  (ids||[]).forEach(id=>{const s=byId(id);if(!s||s.id===K.id||s.mg||s.doneAt||s.mg151)return;
    const mv=[],dp={};if(typeof mvLinks151==='function')mvLinks151(s,K,undefined,mv);
    if(s.dopa&&!K.dopa){dp.k=K.dopa===undefined?1:0;K.dopa=s.dopa;dp.ch=1;['dur','effort'].forEach(f=>{if(s[f]!=null&&K[f]==null){K[f]=s[f];(dp.f=dp.f||[]).push(f)}})}   // 도파민 메뉴에서 안 사라지게 코스·시간을 남길 카드로
    s.mg=K.id;s.mgo={};s.ab287=1;s.doneAt=td;(K.ab287l=K.ab287l||[]).push({s:s.id,mv,dp});n++});
  if(n){save('config');try{syncDailies(C)}catch(e){}render();
    if(!quiet)toastAct(`🔁 '${K.name}'에 같은 이름 카드 ${n}장을 합쳤어요 — 기록·통계는 한 카드로 모여요`,'되돌리기',()=>{window.unabsorb287(K.id)},9000)}
  return n};
window.unabsorb287=function(keepId){const K=byId(keepId);if(!K||!(K.ab287l||[]).length)return 0;let n=0;
  K.ab287l.slice().reverse().forEach(r=>{const s=byId(r.s);if(typeof undoLinks151==='function')undoLinks151(K,r.mv);if(r.dp&&r.dp.ch){delete K.dopa;(r.dp.f||[]).forEach(f=>delete K[f])}if(s&&s.ab287){delete s.mg;delete s.mgo;delete s.ab287;delete s.doneAt;n++}});
  delete K.ab287l;save('config');try{syncDailies(C)}catch(e){}render();toast(`↩ 합치기를 풀었어요 · 카드 ${n}장 되살림`);return n};
const H=G=>`<details class="dg287" open><summary>🔁 같은 이름 카드 <b class="num">${G.length}</b>묶음</summary><div class="dg287b">${G.slice(0,8).map(g=>{const best=g.filter(a=>!a.dopaOnly).sort((a,b)=>((b.cond||0)+(b.gold||0)+(b.xp||0))-((a.cond||0)+(a.gold||0)+(a.xp||0)))[0];
  return `<div class="dg287g"><b>${esc(g[0].name)}</b> <span class="tiny muted">— 남길 카드를 눌러요</span><div class="dg287r">${g.map(a=>a.dopaOnly?`<span class="chipbtn" style="opacity:.8">🍬 ${esc(a.name)} · 점수 ${sc(a)} · 기록 ${cntOf(a)}개 · 도파민 메뉴 전용 → 합치면 남길 카드가 도파민 메뉴에 들어가요</span>`:`<button type="button" class="chipbtn" data-dg287="${esc(a.id)}|${esc(g.filter(x=>x!==a).map(x=>x.id).join(','))}">${a===best?'⭐ ':''}${tp(a)==='bad'?'▼':'▲'} ${esc(a.name)} · 점수 ${sc(a)} · 기록 ${cntOf(a)}개${(a.opts||[]).filter(Boolean).length?` · 옵션 ${(a.opts||[]).filter(Boolean).length}`:''}</button>`).join('')}</div></div>`}).join('')}
  <p class="tiny muted" style="margin:4px 0 0">점수는 영역·골드·XP 순. 고른 카드에 다른 카드의 기록·통계·연결이 모이고 나머지는 숨겨져요(↩ 되돌리기 가능).</p></div></details>`;
const UH=K=>`<p class="tiny dg287u">🔁 '${esc(K.name)}'에 카드 ${(K.ab287l||[]).length}장 합침 <button type="button" class="chipbtn" data-dgu287="${esc(K.id)}">↩ 풀기</button></p>`;
/* v13.264: 안 묶인 같은 이름 카드(종류 다름·도파민 전용·숨김)와 '없음' 상태를 보여 줌 — 칸이 안 보이면 없는 건지 모르겠다는 사용자 1/2 지적 */
const why=a=>a.mg?'이미 합침':a.doneAt?'숨김':a.dopaOnly?'도파민 메뉴 전용':(typeof why151==='function'&&why151(a))||'';
window.nearDups287=()=>{const g={};A().forEach(a=>{if(a&&a.name&&nm(a.name)&&!a.mg&&!a.doneAt)(g[nm(a.name)]=g[nm(a.name)]||[]).push(a)});
  const gi=new Set(groups().map(x=>nm(x[0].name)+'|'+tp(x[0])));
  return Object.values(g).filter(x=>x.length>1).filter(x=>!(x.every(a=>tp(a)===tp(x[0]))&&gi.has(nm(x[0].name)+'|'+tp(x[0]))))};
const areaNm=a=>{try{return ((C.areas||[]).find(z=>z.id===a.area)||{}).name||a.area||'?'}catch(e){return '?'}};
const NH=N=>N.length?`<p class="tiny muted" style="margin:4px 0 0">⚠ 이름은 같은데 안 묶은 카드: ${N.slice(0,6).map(g=>'<b>'+esc(g[0].name)+'</b> → '+g.map(a=>`${tp(a)==='bad'?'▼ 나쁜':'▲ 좋은'}·${esc(areaNm(a))}${why(a)?' ('+why(a)+')':''}`).join(' / ')).join(' · ')}</p>`:'';
function deco(){if(typeof ui==='undefined'||ui.edit!=='actions')return;const eb=$('editBody');if(!eb)return;
  eb.querySelectorAll(':scope > .dg287,:scope > .dg287u').forEach(x=>x.remove());
  const G=groups(),U=A().filter(a=>a&&(a.ab287l||[]).length);let h=U.map(UH).join('');if(G.length)h+=H(G);const N=nearDups287();
  if(!G.length)h+=`<div class="tiny muted dg287" style="margin:0 0 6px">🔁 같은 이름 카드 <b>없음</b> ✓ (이름·종류가 같은 카드가 둘 이상이면 이 자리에 떠요)${NH(N)}</div>`;
  else if(N.length)h=h.replace('</details>',NH(N)+'</details>');
  eb.insertAdjacentHTML('afterbegin',h)}
renderEdit=(function(prev){return function(){const r=prev.apply(this,arguments);try{deco()}catch(e){console.error(e)}return r}})(renderEdit);
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;let b;
  if((b=T.closest('[data-dg287]'))){e.preventDefault();e.stopPropagation();const [k,ids]=b.dataset.dg287.split('|');window.absorb287(k,ids.split(',').filter(Boolean));return}
  if((b=T.closest('[data-dgu287]'))){e.preventDefault();e.stopPropagation();window.unabsorb287(b.dataset.dgu287);return}},true);
})();
