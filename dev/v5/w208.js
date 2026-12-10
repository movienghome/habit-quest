/* v13.95 (w208): 시나리오 쓰기(주 N회) 블록 우클릭(폰 꾹) 메뉴 첫 화면에 `🤝 하그둘 꼬리표 달기/끄기` + 카드 ⋯ 메뉴의 꼬리표 단추 바로잡기
   (사용자 12/6 "시나리오칩은 하그둘 꼬리표 달기/끄기를 드롭다운 메뉴 첫 화면에 · 카드엔 '꼬리표 끄기'가 있는데 캘린더엔 '시나리오 쓰기'로 보여 — 꼬리표 단 날은 '하나 그리고 둘'로 바꾸기로 했는데")
   ① 원인: w99의 `🤝 하그둘 꼬리표 켜기/끄기`는 `t.hg99` 깃발만 껐다 켬(제목·목록 안 바뀜) — 11/23·11/25 결정(꼬리표 단 날 = 제목 '하나 그리고 둘' + Fixed 정해진 일정, `hgMake120`)은
      w120이 이 단추를 '만남 날 정하기'로 바꿔치려 했으나 menu61 감쌈 순서가 거꾸로(w120이 먼저 훑고 w99가 나중에 단추를 더함)라 옛 깃발 단추가 그대로 남았음. 또 `hgMake120`이 `t.hg99=1`을 달아 두므로 하루라도 하그둘로 바꾼 할 일은 늘 '끄기'로 보였음.
      → w99 단추를 `꼬리표 달기`(날 고르기 `hgPick120`)로 바꿈(깃발 켜고 끄기 없앰 — 깃발은 `hgMake120`이 알아서).
   ② 블록 메뉴: 주 N회 자리 블록 = `🤝 12/08(화) 하그둘 꼬리표 달기`(그 날만 `hgMake120` → 제목 '하나 그리고 둘'·Fixed·되돌리기 알림) · 하나 그리고 둘 일정 블록 = `🤝 하그둘 꼬리표 끄기`(`hgBack120` — 끝낸 건 못 되돌림). 첫 화면(안/못 함·미루기 묶음)에 놓임(`tidy198` cls). */
(function(){
let TK208=null;
Object.defineProperty(window,'TK208',{get:()=>TK208,configurable:true});   // v13.128: w210 ⑦이 IIFE 밖에서 읽어 ReferenceError(메뉴를 열 때마다 콘솔 오류, 하그둘 항목 거르기 안 됨)
taskMenu61=(function(prev){return function(t,x,y){TK208=t;try{return prev.apply(this,arguments)}finally{TK208=null}}})(taskMenu61);
const L=it=>it&&typeof it==='object'?String(it.l||''):'';
menu61=(function(prev){return function(x,y,title,items){
  try{const t=TK208;if(t&&t.status===0&&Array.isArray(items)&&!items.some(i=>/하그둘 꼬리표/.test(L(i)))){
    const m=typeof window.ms198==='function'?window.ms198():null;let it=null;
    if(m&&m.id===t.id&&wx91(t)&&t.sl91&&t.sl91[m.k]!==undefined){const k=m.k;
      it={h208:1,l:`🤝 ${esc(fmtD(k))}(${esc(wdOf(k))}) 하그둘 꼬리표 달기 <small class="muted">이 날 제목이 '하나 그리고 둘'(Fixed)로</small>`,f:()=>hgMake120(t.id,k)}}
    else if(t.hg119&&TASKS[t.hg119])it={h208:1,l:`🤝 하그둘 꼬리표 끄기 <small class="muted">${esc(TASKS[t.hg119].title)} 날로 되돌리기</small>`,f:()=>hgBack120(t.id)};
    if(it){const i=items.findIndex(z=>/자리 미루기/.test(L(z)));items=i>=0?items.slice(0,i+1).concat([it],items.slice(i+1)):[it].concat(items)}}}catch(e){console.error(e)}
  const r=prev.call(this,x,y,title,items);try{tidy208()}catch(e){console.error(e)}return r}})(menu61);
/* ---- v13.95b(사용자 12/7 "A안 · 오늘로는 드래그가 빨라서 필요없고, 날짜 변경을 두 번째 단 맨 위에 · 반복 그만두기 필요없음 · 복사해서 새로 → 복사"):
   `tidy198`이 그린 블록·할 일 우클릭 메뉴를 한 번 더 손봄 — ⏩ 미루기…(날짜 고르기) → `📅 날짜 변경…`으로 이름 바꿔 묶음에 넣기 위로 · `📅 오늘로`·`🚫 반복 그만두기` 뺌 · `복사해서 새로` → `복사` ·
   ⋯ 더 보기 안 `☑ 일퀘로`·`🧽 관리로`·루틴 둘은 칩 한 줄(`.ch208` — 일퀘·관리·루틴 ▸ 누르면 `루틴에 넣기…`·`이 할 일을 루틴으로` 두 줄이 펼쳐짐). 빼낸 항목은 상세 ⋯·카드에 그대로 있음. */
function tidy208(){const m=document.getElementById('m61');if(!m||!m.querySelector('[data-sub198="more"]'))return;
  const T=b=>b.textContent.replace(/\s+/g,' ').trim(),bs=()=>[...m.querySelectorAll(':scope > button[role="menuitem"]')];
  bs().forEach(b=>{const x=T(b);if(/^📅 오늘로/.test(x)||/^🚫 반복 그만두기/.test(x))b.remove()});
  const cp=bs().find(b=>/^📄 복사해서 새로/.test(T(b)));if(cp)cp.textContent='📄 복사';
  const pack=bs().find(b=>/^📦 묶음에 넣기/.test(T(b)));
  const dt=bs().find(b=>!b.dataset.g198&&/^⏩/.test(T(b))&&/미루기…/.test(T(b)));
  if(dt&&pack){const hasD=/\d+\/\d+\(/.test(T(dt));dt.innerHTML=dt.innerHTML.replace('⏩','📅').replace(/자리 미루기…|미루기…/,'날짜 변경…');pack.before(dt)}
  // 일퀘·관리·루틴 → 칩 한 줄
  const more=[...m.querySelectorAll('[data-g198="more"]')],pick=re=>more.find(b=>re.test(T(b)));
  const q=pick(/^☑ 일퀘로/),c=pick(/^🧽 관리로/),r1=pick(/^⏱ 루틴에 넣기/),r2=pick(/^⏱ 이 할 일을 루틴으로/);
  const sub=m.querySelector('[data-sub198="more"]');
  if(sub&&(q||c||r1||r2)){
    const row=document.createElement('div');row.className='ch208 in198';row.dataset.g198='more';row.hidden=true;row.setAttribute('role','group');
    row.style.cssText='display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:6px 12px 8px 30px';
    const chip=(l,src,fn)=>{if(!src)return;const b=document.createElement('button');b.type='button';b.className='chip208';b.textContent=l;
      b.style.cssText='border:1px solid var(--line);border-radius:999px;padding:3px 10px;background:var(--panel);color:inherit;font:inherit;font-size:13px;cursor:pointer';
      b.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();fn?fn():src.click()},true);row.appendChild(b)};
    const lbl=document.createElement('span');lbl.textContent='↪ 바꾸기';lbl.style.cssText='opacity:.7;font-size:13px';row.appendChild(lbl);
    chip('☑ 일퀘',q);chip('🧽 관리',c);
    if(r1||r2)chip('⏱ 루틴 ▸',r1||r2,()=>{[r1,r2].forEach(b=>{if(b){b.dataset.g198='more';b.classList.add('in198');b.hidden=false}});row.hidden=true;
      const mr=m.getBoundingClientRect();if(mr.bottom>innerHeight-8)m.style.top=Math.max(8,innerHeight-8-mr.height)+'px'});
    [q,c,r1,r2].forEach(b=>{if(b){b.hidden=true;delete b.dataset.g198;b.classList.remove('in198')}});
    // 칩 줄은 더 보기 바로 뒤, 루틴 두 줄은 칩 뒤(칩 ▸를 누를 때까지 숨김)
    sub.after(row);let ref=row;[r1,r2].forEach(b=>{if(b){ref.after(b);ref=b;b.dataset.g198='more2';b.hidden=true}});
    // 더 보기를 펼칠 때 g198=more만 풀리므로, 루틴 두 줄은 칩이 열 때까지 그대로 숨음
  }
  // 겹친 구분선 정리
  let prevHr=true;[...m.querySelectorAll(':scope > *')].forEach(n=>{if(n.tagName==='HR'){if(prevHr)n.remove();else prevHr=true}else if(!n.hidden)prevHr=false});}
})();
