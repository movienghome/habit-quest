/* ---- v13.59 (w173.js): 관리↔위생 기본 목록 · 시간표 끝낸 관리 묶음 칩 (사용자 12/3 요청) ----
   ① 🧽 관리 화면에서 할 일을 적으면 기본 목록이 Personal(`defList71`)이 아니라 이름에 '위생'(또는 hygiene)이 든 목록.
      거꾸로 위생 목록에 적는 할 일(사이드바에서 위생 목록을 골라 적거나 `^위생`)은 기본이 관리(`%`를 붙여 `parseQuick`→`careOn77` 길을 그대로 탐).
      `^목록`·`~목록`을 직접 적었거나 `#태그`가 목록에 묶여 있으면 그 목록이 이김. 위생 목록이 없으면 아무것도 안 바꿈.
   ② 캘린더 시간표(주·3일·1일) 종일 칸의 '끝낸 관리'(✓ 취소선 칩) 둘 이상은 한 칩 `✓ 🧽 관리 n개 함`으로 묶음 — 누르면 무엇을 했는지 목록 창.
      시각이 있는 끝낸 관리 블록(시간표 격자)·관리 아닌 끝낸 칩(↻ 일퀘 등)·월 보기는 그대로. 한 개뿐이면 이름이 보이게 그대로 둠.
   ③(v13.60) 놓은 관리 낱개 칩도 머리 칩 하나로 합치고 `📅 놓음 m` 개수 표시. */
(function(){
const hyg=()=>{try{return (C.lists||[]).find(l=>/위생|hygiene/i.test(l.name||''))||null}catch(e){return null}};
const careView=()=>{try{const ae=document.activeElement;return curView()==='tasks'&&(C.ui.tasks||{}).sel==='care'&&!!ae&&ae.id==='tAdd'}catch(e){return false}};
addTaskFrom=(function(prev){return function(raw,o){
  try{const h=hyg();
    if(h&&typeof raw==='string'){o=Object.assign({},o);
      const pq=parseQuick(raw),ex=/(^|\s)[\^~]\S/.test(raw);
      if(careView()&&!ex&&!o.list&&!tagList71(pq.tags))o.list=h.id;          // 관리 화면 → 위생 목록
      const rl=ex?pq.list:(pq.list||o.list||tagList71(pq.tags)||defList71());
      if(rl===h.id&&pq.care77==null&&!/(^|\s)%/.test(raw))raw=String(raw)+' %'}   // 위생 목록 → 관리
  }catch(e){console.error(e)}
  return prev.call(this,raw,o)}})(addTaskFrom);

/* ---------- ② 끝낸 관리 묶음 ---------- */
const idOf=x=>String(x.dataset.drag||'').replace(/^done105:/,'');
function bundle(){const pane=$('calPane');if(!pane||!calShown())return;
  pane.querySelectorAll('.tgall [data-drop^="allday:"]').forEach(c=>{const k=c.dataset.drop.slice(7);
    c.querySelectorAll('.b173').forEach(x=>x.remove());
    const ch=[...c.querySelectorAll('.dd84')].filter(x=>{const t=TASKS[idOf(x)];return t&&t.care76&&!t.cb76});
    if(ch.length<2)return;
    const ids=ch.map(idOf);ch.forEach(x=>x.remove());
    c.insertAdjacentHTML('beforeend',`<div class="cchip done d84 b173" role="button" tabindex="0" data-b173="${esc(k)}" data-ids173="${ids.join(',')}" title="끝낸 관리 ${ids.length}개 — 눌러서 보기">✓ 🧽 관리 ${ids.length}개 함</div>`)})}
/* ③ 시간표에 '놓은 관리'(종일 칸 낱개 칩)는 `n 관리` 머리 칩 하나로 합치고 머리에 `· 📅 놓음 m`을 같이 적음(누르면 그날 관리 창 — 놓은 것이 맨 위 묶음).
      머리 칩이 없는 날(안 놓은 차례가 없음)은 `🧽 놓음 m` 칩 하나를 새로 둠. 시각이 있어 시간표 격자에 놓인 관리는 그대로. */
function foldPl(){const pane=$('calPane');if(!pane||!calShown())return;const td=midKey68();
  pane.querySelectorAll('.tgall [data-drop^="allday:"]').forEach(c=>{const k=c.dataset.drop.slice(7);
    const ch=[...c.querySelectorAll('.cchip[data-ctask]:not(.done)')].filter(x=>{const t=TASKS[x.dataset.ctask];return t&&!t.cb76&&typeof plOn126==='function'&&plOn126(t)&&t.cs126.d===k});
    if(ch.length){c.dataset.pl173=ch.length;ch.forEach(x=>x.remove())}
    const m=+c.dataset.pl173||0;c.querySelectorAll('.p173,.b173p').forEach(x=>x.remove());if(!m)return;
    const hd=c.querySelector('[data-ctask^="cb76_"]'),tx=`<span class="p173"> · 📅 놓음 <b>${m}</b></span>`;
    if(hd&&hd.classList.contains('cchip')){if(!hd.querySelector('.n76')){const n=careRest126(k>td?k:td).length;hd.classList.add('cb76');hd.innerHTML=`🧽 <b class="n76">${n}</b><span class="t76"> 관리</span>`}hd.insertAdjacentHTML('beforeend',tx)}
    else c.insertAdjacentHTML('afterbegin',`<div class="cchip cb76 b173p" role="button" tabindex="0" data-b173p="${esc(k)}" title="이 날 놓은 관리 ${m}개 — 눌러서 보기">🧽${tx.replace(' · ',' ')}</div>`)})}
allday84=(function(prev){return function(){const r=prev.apply(this,arguments);try{bundle();foldPl()}catch(e){console.error(e)}return r}})(allday84);
function show(k,ids){const rows=ids.map(id=>TASKS[id]).filter(Boolean);if(!rows.length)return;
  sheetCtx={b173:k};
  openSheet(`<div class="sh"><h3>✓ 끝낸 관리 · ${esc(fmtD(k))}(${wdOf(k)}) ${rows.length}개</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div>
    <ul class="b173l">${rows.map(t=>`<li><button type="button" class="b173r" data-o173="${t.id}"><s>✓ ${esc(t.title)}</s></button></li>`).join('')}</ul>
    <p class="small muted" style="margin:8px 0 0">이름을 누르면 그 할 일 상세가 열려요.</p>`)}
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;let b;
  if((b=T.closest('[data-b173]'))){e.preventDefault();e.stopPropagation();show(b.dataset.b173,String(b.dataset.ids173||'').split(',').filter(Boolean));return}
  if((b=T.closest('[data-b173p]'))){e.preventDefault();e.stopPropagation();careSheet76(b.dataset.b173p);return}
  if((b=T.closest('[data-o173]'))){e.preventDefault();e.stopPropagation();const id=b.dataset.o173;if(TASKS[id])openTaskSheet(id)}},true);
addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const b=e.target&&e.target.closest&&e.target.closest('[data-b173],[data-b173p]');if(!b)return;e.preventDefault();b.click()},true);
})();
