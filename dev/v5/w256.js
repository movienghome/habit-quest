/* ---- v13.203 (w256.js): 시간표 종일 칸 — 끝낸 ☑ 일퀘·🔁 습관 낱개 칩을 '일퀘 줄'·'습관 줄' 하나로 합침(공간 절약, 사용자 12/17) ----
   표시만 합침(할 일·기록은 그대로). 같은 종류 끝낸 칩이 둘 이상일 때만: `✓ ☑ 일퀘 3 · 가계부 기록 · 채소 한 번 먹기 …`(이름은 한 줄에 말줄임) — 누르면 목록 창(이름 누르면 상세).
   일퀘 = t.hab&&t.quest, 습관 = t.hab&&!t.quest(관리 t.care76은 w173 묶음이 따로). 한 개뿐이면 이름이 보이게 그대로 둠. 월 보기·시각 있는 ✓ 블록은 그대로. */
(function(){
const idOf=x=>String(x.dataset.drag||'').replace(/^done105:/,'');
const KIND={q:['☑','일퀘'],h:['🔁','습관']};
const kindOf=t=>!t||!t.hab||t.care76?'':(t.quest?'q':'h');
function fold(){const pane=$('calPane');if(!pane||!calShown())return;
  pane.querySelectorAll('.tgall [data-drop^="allday:"]').forEach(c=>{const k=c.dataset.drop.slice(7);
    c.querySelectorAll('.g256').forEach(x=>x.remove());
    const grp={q:[],h:[]};
    c.querySelectorAll('.dd84').forEach(x=>{const id=idOf(x)||x.dataset.ctask,t=TASKS[id],kd=kindOf(t);if(kd)grp[kd].push({x,t})});
    ['q','h'].forEach(kd=>{const g=grp[kd];if(g.length<2)return;
      g.forEach(o=>o.x.remove());
      const names=g.map(o=>o.t.title).join(' · '),ids=g.map(o=>o.t.id).join(',');
      c.insertAdjacentHTML('beforeend',`<div class="cchip done d84 g256" role="button" tabindex="0" data-g256="${kd}" data-k256="${esc(k)}" data-ids256="${esc(ids)}" title="끝낸 ${KIND[kd][1]} ${g.length}개 — 눌러서 보기">✓ ${KIND[kd][0]} ${KIND[kd][1]} <b>${g.length}</b><span class="n256"> · ${esc(names)}</span></div>`)})})}
allday84=(function(prev){return function(){const r=prev.apply(this,arguments);try{fold()}catch(e){console.error(e)}return r}})(allday84);
function show(kd,k,ids){const rows=ids.map(id=>TASKS[id]).filter(Boolean);if(!rows.length)return;
  openSheet(`<div class="sh"><h3>✓ 끝낸 ${KIND[kd][0]} ${KIND[kd][1]} · ${esc(fmtD(k))}(${wdOf(k)}) ${rows.length}개</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div>
    <ul class="b173l">${rows.map(t=>`<li><button type="button" class="b173r" data-o173="${t.id}"><s>✓ ${esc(t.title)}</s></button></li>`).join('')}</ul>
    <p class="small muted" style="margin:8px 0 0">이름을 누르면 그 할 일 상세가 열려요.</p>`)}
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;const b=T.closest('[data-g256]');if(!b)return;
  e.preventDefault();e.stopPropagation();show(b.dataset.g256,b.dataset.k256,String(b.dataset.ids256||'').split(',').filter(Boolean))},true);
addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const b=e.target&&e.target.closest&&e.target.closest('[data-g256]');if(!b)return;e.preventDefault();b.click()},true);
})();
