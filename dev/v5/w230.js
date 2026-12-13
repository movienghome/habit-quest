/* ================= v13.138 (w230): 홈 오늘 칸에서 내일·모레·날짜 칩을 고르면 오늘 화면처럼 — 루틴·일퀘·관리는 한 줄 칩(`⏱ 루틴 ☑ 일퀘 🧽 관리`)으로 (사용자 12/12) =================
   원인: w223이 다른 날은 `taskRow` 목록만 그려 오늘 칸의 칩 줄(w198 루틴 칩·w76 일퀘/관리 줄)이 없었음. ○ 없이 이름(눌러서 열기)만 — 미리 끝내기는 안 됨(w198 ②-2와 같은 규칙). */
(function(){
const isHd=t=>!!(t&&t.rid&&!t.rstep&&t.status===0);
function paint230(){
  const d=window.HDAY223&&HDAY223();const L=$('htList');if(!d||!L)return;
  L.querySelectorAll('.f209,.f230').forEach(x=>x.remove());
  const td=dateKey(),all=Object.values(TASKS).filter(t=>t&&t.status===0&&t.due===d);
  const heads=all.filter(t=>isHd(t)&&(C.routines||[]).some(x=>x.id===t.rid));
  const hid=new Set(heads.map(t=>t.id));
  const qs=all.filter(t=>!isHd(t)&&!hid.has(t.parent)&&typeof qHide76==='function'&&qHide76(t)&&!(typeof isCare76==='function'&&isCare76(t)));
  const cs=all.filter(t=>typeof isCare76==='function'&&isCare76(t));
  // 큰 줄로 떠 있던 루틴(머리·단계)·일퀘·관리는 칩으로 옮김
  const mv=new Set([...heads,...qs,...cs].map(t=>t.id));
  L.querySelectorAll('.trow[data-task]').forEach(r=>{const t=TASKS[r.dataset.task];if(t&&(mv.has(t.id)||(t.parent&&hid.has(t.parent)&&typeof isRtKid71==='function'&&isRtKid71(t))))r.remove()});
  if(!mv.size)return;
  const chip=(t,nm,tm)=>`<span class="c76c q" data-f209="${esc(t.id)}"><span class="c76n" data-ctask="${esc(t.id)}" role="button" tabindex="0" title="${esc(nm)}${tm?' · '+esc(tm):''} (눌러서 열기)" data-a131="1">${esc(nm)}${tm?` <small>${esc(tm)}</small>`:''}</span></span>`;
  const byT=(a,b)=>String(a.time||'99:99').localeCompare(String(b.time||'99:99'))||(a.order||0)-(b.order||0);
  const seg=(lab,ttl,arr)=>arr.length?`<span class="c76h q131h" title="${ttl}">${lab}</span>${arr.join('')}`:'';
  const html=seg('⏱ 루틴','그날 할 루틴',heads.sort(byT).map(t=>chip(t,String(t.title||'루틴').replace(/^⏱\s*/,'').trim().split(' · ')[0],t.time||'')))
    +seg('☑ 일퀘','그날 할 일퀘',qs.sort(byT).map(t=>chip(t,t.title,t.time||'')));
  // 🧽 관리는 오늘 칸과 같은 모양: ▾/▸ 접기(오늘과 같은 설정 `cfg76().fold`) + `🧽 관리 n` 머리 + 칩(많으면 +n) — v13.143
  let care='';
  if(cs.length){
    const fold=!!(typeof cfg76==='function'&&cfg76().fold),MAX=innerWidth<600?5:8,cc=cs.sort(byT).map(t=>chip(t,t.title,t.time||'')),more=cc.length-MAX;
    care=`<div class="care76 f230"><button type="button" class="c76h f106" data-c106f="1" aria-expanded="${!fold}" title="${fold?'관리 줄 펴기':'관리 줄 접기'}">${fold?'▸':'▾'}</button><button type="button" class="c76h" data-c230o="${d}" title="그날 차례인 관리 자세히">🧽 관리 <b>${cs.length}</b></button>${fold?'':cc.slice(0,MAX).join('')+(more>0?`<button type="button" class="c76h" data-c230o="${d}">+${more}</button>`:'')}</div>`}
  const el=document.createElement('div');el.className='f209 f230';el.innerHTML=(html?`<div class="q131">${html}</div>`:'')+care;
  const first=L.querySelector('.trow[data-task]');
  // 오늘 칸과 같은 순서: 할 일 줄 → 칩 줄 (안내 글 `📅 … 할 일` 앞)
  const note=[...L.querySelectorAll(':scope > .tiny.muted')].pop();
  if(note)note.before(el);else L.append(el);
  L.querySelectorAll(':scope > .empty').forEach(x=>x.remove());
  const n=L.querySelectorAll('.trow[data-task]').length,c=$('htCount');if(c)c.textContent=n?n+'개':'';
}
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-c230o]');if(!b)return;e.preventDefault();e.stopPropagation();try{careSheet76(b.dataset.c230o)}catch(x){console.error(x)}},true);
renderHomeV5=(function(prev){return function(){const r=prev.apply(this,arguments);try{paint230()}catch(e){console.error(e)}return r}})(renderHomeV5);
})();
