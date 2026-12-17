/* v13.80 (w198): 주 N회 '안/못 함'·미루기가 누른 블록의 날에 먹게 · 루틴은 오늘 목록에서 빼 한 줄 칩으로 · 캘린더 추가 기본 목록 Fixed
   (사용자 12/6 "시나리오 쓰기처럼 주n회 배치했는데 안/못 했을 때 건너뛰기·미루기가 아무 작용을 안 해 — 안/못 함이면 시간표에서 사라져야 해" ·
    "오늘 칸이나 할일 화면에서 루틴은 따로 표시 — 일퀘·관리처럼 간결히(A 일퀘처럼 한 줄 칩)" · "캘린더 할 일 추가는 fixed가 기본 목록" — 세 가지 다 카드로 승인)
   ① 원인: 시간표 블록 우클릭(폰 꾹) 메뉴의 `⏭ 오늘은 건너뛰기`(w141 skipToday61 감쌈)는 누른 블록의 날이 아니라 늘 '오늘' 자리만 지웠고(오늘 자리가 없으면 아무 일도 없음),
      `⏩ 이번 차례 미루기…`(w130)는 마감일(t.due)만 옮겨 시간표 자리(t.sl91)는 그대로였음 — 지난 날 못 한 자리는 3주 남음.
      → 주 N회 자리 블록의 우클릭(꾹) 메뉴에서 그 블록의 날(srcDate91)로: `🚫 날짜 안/못 함`(그 날 자리만 사라짐 · 주 횟수 그대로 · ☠ 없음 · 되돌리기) ·
        `⏩ 날짜 자리 미루기…`(고른 날로 시각·길이 그대로 옮김 · ☠ 없음 · 이미 자리 있는 날은 안 됨 · 되돌리기). 날 창(daySheet120)의 `이 날 빼기`도 `🚫 이 날 안/못 함`으로 이름을 바꾸고 `⏩ 다른 날로 미루기` 추가.
      → 할 일 목록 줄 우클릭은 그대로(오늘 자리 건너뛰기 — w141).
   ② 루틴 칩: 오늘 목록(할 일 '오늘' 화면 `#tList`·홈 오늘 칸 `#htList`)의 루틴 머리 줄(끝내지 않은 것)을 목록에서 빼고 `⏱ 루틴` 한 줄(`.q131.r198`)에 칩으로: ○ = 루틴 시작(startRun) · 이름 = 열기(data-ctask).
      표시만 — 루틴 머리·단계·점수·알림은 그대로. 끝낸 루틴은 늘 있던 대로 '✓ 끝냄'. 다른 목록·전체·날짜 화면은 그대로.
   ③ 캘린더 추가(calAdd132 — BD132가 켜진 동안)는 `^목록`을 안 적으면 Fixed 목록(fixId122, 목록이 있을 때만). w179 칩도 기본이 Fixed로 보임. */
(function(){
const TD=()=>midKey68();
/* ---------- ① 주 N회 자리 안/못 함·미루기 ---------- */
let SL198=null,MS198=null;
function slOf198(e){SL198=null;
  try{const el=e.target.closest&&e.target.closest('.blk[data-ctask]:not(.done),.cchip[data-ctask]:not(.done)');if(!el||el.classList.contains('bar83'))return;
    const t=TASKS[el.dataset.ctask];if(!t||!wx91(t))return;const k=srcDate91(el);if(k&&t.sl91&&t.sl91[k]!==undefined)SL198={id:t.id,k}}catch(x){}}
// 마우스 오른쪽 단추는 pointerdown 때 메뉴가 열리고(contextmenu보다 먼저) 폰 꾹은 contextmenu로 열려서 둘 다에서 누른 블록을 기억. 다른 곳을 누르면 지워짐.
addEventListener('pointerdown',slOf198,true);addEventListener('contextmenu',slOf198,true);
let TM198=null;window.ms198=()=>MS198;
taskMenu61=(function(prev){return function(t,x,y){const s=SL198;SL198=null;MS198=(s&&t&&s.id===t.id)?s:null;
  TM198=(t&&t.status===0&&!t.rid&&!t.rstep&&!(typeof isCare76==='function'&&isCare76(t))&&!(typeof isRtKid71==='function'&&isRtKid71(t)))?t:null;
  try{return prev.apply(this,arguments)}finally{MS198=null;TM198=null}}})(taskMenu61);
/* ---- 메뉴 정리(사용자 12/6 시안 A + '끝내기는 필요 없음 · 묶음에 넣기·복사해서 새로는 처음에'): 열기 / 안·못 함·미루기 / 묶음에 넣기·복사 / 😶 막힐 때 ▸ / ⋯ 더 보기 ▸ / 지우기 — 그려진 뒤 DOM을 정리(다른 모듈이 더한 항목도 '더 보기'로 들어감) */
function tidy198(){const m=$('m61');if(!m)return;
  const T=b=>b.textContent.replace(/\s+/g,' ').trim();
  const cls=b=>{const x=T(b);
    if(/^✎ 열기/.test(x))return 'open';if(/^✓ 끝내기/.test(x))return 'done';
    if((/안\/못 함|미루기|건너뛰기|하그둘 꼬리표/.test(x))&&!/^⏩ 다음 주 월요일/.test(x))return 'move';
    if(/^📦 묶음에 넣기/.test(x))return 'pack';if(/^📄 복사해서 새로/.test(x))return 'copy';if(/^🗑 지우기/.test(x))return 'del';
    if(/^(🌱|😶|☝|🎯)/.test(x))return 'stuck';return 'more'};
  const bs=[...m.querySelectorAll(':scope > button[role="menuitem"]')],g={};bs.forEach(b=>{(g[cls(b)]=g[cls(b)]||[]).push(b)});
  m.querySelectorAll(':scope > hr').forEach(h=>h.remove());
  const hr=()=>document.createElement('hr'),sub=(k,l,list)=>{if(!list||!list.length)return [];const b=document.createElement('button');b.type='button';b.setAttribute('role','menuitem');b.className='sub198';b.dataset.sub198=k;b.setAttribute('aria-expanded','false');
    b.innerHTML=`${l} <span class="ar198" aria-hidden="true">▸</span>`;list.forEach(x=>{x.classList.add('in198');x.hidden=true;x.dataset.g198=k});return [b,...list]};
  if(g.move)g.move.sort((a,b)=>/하그둘 꼬리표/.test(T(a))-/하그둘 꼬리표/.test(T(b)));
  const seq=[...(g.open||[]),...(g.move||[]).length?[hr(),...g.move]:[],hr(),...(g.pack||[]),...(g.copy||[]),...sub('stuck','😶 막힐 때',g.stuck),...sub('more','⋯ 더 보기',g.more),...(g.del||[]).length?[hr(),...g.del]:[]];
  (g.done||[]).forEach(b=>{b.hidden=true;seq.push(b)});
  seq.forEach(n=>m.appendChild(n))}
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#m61 [data-sub198]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  const m=$('m61'),k=b.dataset.sub198,open=b.getAttribute('aria-expanded')!=='true';
  b.setAttribute('aria-expanded',open);b.querySelector('.ar198').textContent=open?'▾':'▸';
  m.querySelectorAll(`[data-g198="${k}"]`).forEach(x=>{x.hidden=!open});
  const r=m.getBoundingClientRect();if(r.bottom>innerHeight-8)m.style.top=Math.max(8,innerHeight-8-r.height)+'px'},true);
function skipSlot198(t,k){if(!t||!t.sl91||t.sl91[k]===undefined)return;
  const had=t.sl91[k],hl=t.sd119&&t.sd119[k],oldSkip=(t.skip61||[]).slice();
  delete t.sl91[k];if(t.sd119)delete t.sd119[k];if(t.sd119&&!Object.keys(t.sd119).length)delete t.sd119;if(!Object.keys(t.sl91).length)delete t.sl91;
  if(k<=TD())t.skip61=[...new Set([...(t.skip61||[]).filter(d=>d>=addDays(k,-14)),k])];
  delete t.skull;saveTask(t);try{syncDailies(C);save('config')}catch(e){}ui.calKeepScroll=true;render();
  toastAct(`'${t.title}' ${fmtD(k)}(${wdOf(k)}) 자리를 뺐어요 (안/못 함 · ☠ 없이 · 주 횟수는 그대로)`,'되돌리기',()=>{t.sl91=t.sl91||{};t.sl91[k]=had;if(hl){t.sd119=t.sd119||{};t.sd119[k]=hl}if(oldSkip.length)t.skip61=oldSkip;else delete t.skip61;saveTask(t);try{syncDailies(C);save('config')}catch(e){}render()},7000)}
function moveSlot198(t,k,to){if(!t||!t.sl91||t.sl91[k]===undefined||!to||to===k)return;
  if(t.sl91[to]!==undefined){toast(`${fmtD(to)}(${wdOf(to)})에는 이미 자리가 있어요`);return}
  const had=t.sl91[k],hl=t.sd119&&t.sd119[k];
  delete t.sl91[k];t.sl91[to]=had;if(t.sd119){delete t.sd119[k]}if(hl){t.sd119=t.sd119||{};t.sd119[to]=hl}
  saveTask(t);ui.calKeepScroll=true;render();
  toastAct(`'${t.title}' ${fmtD(k)} 자리를 ${fmtD(to)}(${wdOf(to)})로 옮겼어요 (☠ 없이)`,'되돌리기',()=>{delete t.sl91[to];if(t.sd119)delete t.sd119[to];t.sl91[k]=had;if(hl){t.sd119=t.sd119||{};t.sd119[k]=hl}saveTask(t);render()},7000)}
function pickMove198(t,k,x,y){dayMenu130(x,y,{title:`⏩ '${esc(t.title.slice(0,14))}' ${esc(fmtD(k))} 자리 언제로?`,base:k,cur:k,onPick:to=>moveSlot198(TASKS[t.id]||t,k,to)})}
menu61=(function(prev){return function(x,y,title,items){
  try{const m=MS198;if(m&&Array.isArray(items)){const t=TASKS[m.id],k=m.k;
    if(t&&t.sl91&&t.sl91[k]!==undefined){const L=it=>it&&typeof it==='object'?String(it.l||''):'',lab=`${esc(fmtD(k))}(${esc(wdOf(k))})`;
      const sk={l:`🚫 ${lab} 안/못 함 <small class="muted">그 날 자리만 사라져요 · ☠ 없음</small>`,f:()=>skipSlot198(t,k)};
      const mv={k130:1,keep:1,l:`⏩ ${lab} 자리 미루기… <small class="muted">내일·다음 주·날짜</small>`,f:()=>{const r=($('m61')||document.body).getBoundingClientRect();closeMenu61();pickMove198(t,k,r.left,r.top)}};
      items=items.filter(it=>!/^⏭ 오늘은 건너뛰기/.test(L(it))&&!/^⏩ 다음 주 월요일로/.test(L(it))&&!/^⏩ 내일로 미루기/.test(L(it)));
      const i=items.findIndex(it=>/^📅 오늘로/.test(L(it)));
      items=i>=0?items.slice(0,i+1).concat([sk,mv],items.slice(i+1)):[sk,mv].concat(items)}}}catch(e){console.error(e)}
  const r=prev.call(this,x,y,title,items);try{if(TM198)tidy198()}catch(e){console.error(e)}return r}})(menu61);
daySheet120=(function(prev){return function(id,k){const r=prev.apply(this,arguments);
  try{const sc=$('sheetC'),rm=sc&&sc.querySelector('[data-d120="rm"]');
    if(rm){rm.textContent='🚫 이 날 안/못 함';rm.title='이 날 자리가 시간표에서 사라져요 · 주 횟수는 그대로 · ☠ 없음';
      if(!sc.querySelector('[data-mv198]'))rm.insertAdjacentHTML('afterend',`<button type="button" class="btn ghost" data-mv198="${esc(id)}|${esc(k)}" title="이 날 자리를 다른 날로 옮겨요 · ☠ 없음">⏩ 다른 날로 미루기</button>`)}}catch(e){console.error(e)}
  return r}})(daySheet120);
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-mv198]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  const [id,k]=b.dataset.mv198.split('|'),t=TASKS[id];if(!t)return;const rc=b.getBoundingClientRect();closeSheet();setTimeout(()=>pickMove198(t,k,rc.left,Math.max(8,rc.top-40)),30)},true);
window.skipSlot198=skipSlot198;window.moveSlot198=moveSlot198;

/* ---------- ② 오늘 목록의 루틴 → 한 줄 칩 ---------- */
const isHead=t=>!!(t&&t.rid&&!t.rstep&&t.status===0);
function tmOf(t,r){try{return (typeof ptime123==='function'&&ptime123(r,TD()))||t.time||''}catch(e){return t.time||''}}
function chips198(L,home){if(!L||L.querySelector('.r198'))return;
  const heads=[];
  [...L.querySelectorAll('.trow[data-task]')].forEach(row=>{if(row.classList.contains('done')||row.closest('.tcomp,.twont,.care76,.q131'))return;
    const t=TASKS[row.dataset.task];if(isHead(t)){const r=(C.routines||[]).find(x=>x.id===t.rid);if(r){heads.push({t,r,row})}}});
  if(!heads.length)return;
  const ids=new Set(heads.map(h=>h.t.id));
  [...L.querySelectorAll('.trow[data-task]')].forEach(row=>{const t=TASKS[row.dataset.task];if(t&&t.parent&&ids.has(t.parent)&&isRtKid71(t))row.remove()});
  const tm=h=>tmOf(h.t,h.r)||'99:99';
  heads.sort((a,b)=>tm(a).localeCompare(tm(b)));
  const html=heads.map(({t,r})=>{const nm=String(t.title||r.name||'루틴').replace(/^⏱\s*/,'').trim(),sh=nm.split(' · ')[0],tt=tmOf(t,r);
    return `<span class="c76c q" data-r198="${esc(t.id)}"><button type="button" class="tchk" data-rt198="${esc(t.id)}" aria-label="${esc(nm)} 시작" title="루틴 시작"></button><span class="c76n" data-ctask="${esc(t.id)}" role="button" tabindex="0" title="${esc(nm)}${tt?' · '+esc(tt):''} (눌러서 열기)" data-a131="1">${esc(sh)}${tt?` <small>${esc(tt)}</small>`:''}</span></span>`}).join('');
  const d=document.createElement('div');d.className='q131 r198';d.innerHTML=`<span class="c76h q131h" title="오늘의 루틴">⏱ 루틴</span>${html}`;
  heads.forEach(h=>h.row.remove());
  const at=home?(L.querySelector('.care76')||L.querySelector(':scope > .tiny.muted')||L.querySelector('.todayHabits,.hab76')):(L.querySelector('.q131:not(.r198)')||L.querySelector('.tc131:not(.top132)'));
  if(at&&at.parentElement===L)L.insertBefore(d,at);else{const last=[...L.querySelectorAll(':scope > .trow')].pop();if(last)last.after(d);else L.prepend(d)}
  // 목록 묶음 머리 숫자 맞추기 · 비면 묶음 감춤
  L.querySelectorAll('.tgroup').forEach(g=>{const n=g.querySelectorAll('.trow[data-task]').length;const h=g.querySelector(':scope > .ghead');
    if(h&&!g.classList.contains('tcomp')&&!g.classList.contains('twont')){if(!n&&!g.querySelector('.tgroup'))g.style.display='none';else h.innerHTML=h.innerHTML.replace(/(오늘|지난 할 일|밀린)([^0-9<]*)\d+/,(m,a,b)=>a+b+n)}})}
tcBuild131=(function(prev){return function(){const r=prev.apply(this,arguments);try{chips198($('tList'),false)}catch(e){console.error(e)}return r}})(tcBuild131);
renderHomeV5=(function(prev){return function(){const r=prev.apply(this,arguments);try{chips198($('htList'),true)}catch(e){console.error(e)}return r}})(renderHomeV5);
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rt198]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  const t=TASKS[b.dataset.rt198],r=t&&(C.routines||[]).find(x=>x.id===t.rid);if(r)startRun({routine:r})},true);

/* ---------- ②-2 (v13.101) 내일·다음 7일(·지난·오늘 묶음)도 루틴·일퀘·관리는 묶음 안 한 줄 칩 ---------- */
// 전엔 오늘 목록만 칩이고, 내일·다음 7일엔 루틴이 큰 줄로 나오고 일퀘·관리(반복)는 아예 안 보였음(hid76) → 날짜 묶음마다 `⏱ 루틴 ☑ 일퀘 🧽 관리` 한 줄 칩. 미리 시작·끝내기는 안 되게 ○ 없이 이름(눌러서 열기)만.
function futKey209(k,td){return k==='d0'?[null,addDays(td,-1)]:k==='d1'?[td,td]:k==='d2'?[addDays(td,1),addDays(td,1)]:k==='d3'?[addDays(td,2),addDays(td,7)]:null}
function dow209(k){const m=String(dayName68(k)).match(/\((.)\)/);return m?m[1]:''}
function chipsFut209(L){if(!L||L.querySelector('.f209,.f209b'))return;
  const sel=(C.ui.tasks||{}).sel;if(sel!=='tomorrow'&&sel!=='week')return;
  const td=dateKey(),chip=(t,nm,when,ic)=>`<span class="c76c q" data-f209="${esc(t.id)}"><span class="c76n" data-ctask="${esc(t.id)}" role="button" tabindex="0" title="${esc(nm)}${when?' · '+esc(when):''} (눌러서 열기)" data-a131="1">${ic}${esc(nm)}${when?` <small>${esc(when)}</small>`:''}</span></span>`;
  const hidden=Object.values(TASKS).filter(t=>t&&t.status===0&&t.due&&(qHide76(t)||isCare76(t)));
  const mk=(k,g)=>{const rg=futKey209(k,td);if(!rg)return null;const [lo,hi]=rg;const wk=k==='d3'||sel==='week'&&k!=='d1'&&k!=='d0';
    const whenOf=t=>{const d=wk&&t.due!==addDays(td,1)?dow209(t.due):'',tm=t.time||'';return (d+' '+tm).trim()};
    const heads=g?[...g.querySelectorAll('.trow[data-task]')].filter(row=>{if(row.classList.contains('done')||row.closest('.tcomp,.twont'))return false;const t=TASKS[row.dataset.task];return isHead(t)&&(C.routines||[]).some(x=>x.id===t.rid)}).map(row=>({row,t:TASKS[row.dataset.task]})):[];
    const inR=t=>(!lo||t.due>=lo)&&t.due<=hi&&(k!=='d1'||true);
    // 오늘(d1)엔 밀린 일퀘·관리도 같이(오늘 목록과 같은 기준)
    const hd=hidden.filter(t=>k==='d1'?t.due<=td:k==='d0'?false:inR(t)).sort((a,b)=>String(a.due).localeCompare(String(b.due))||(a.order||0)-(b.order||0));
    const qs=hd.filter(t=>qHide76(t)),cs=hd.filter(t=>isCare76(t));
    if(!heads.length&&!(sel!=='week'&&cs.length))return null;
    heads.sort((a,b)=>String(a.t.due).localeCompare(String(b.t.due))||String(a.t.time||'99:99').localeCompare(String(b.t.time||'99:99')));
    const seg=(lab,ttl,arr)=>arr.length?`<span class="c76h q131h" title="${ttl}">${lab}</span>${arr.join('')}`:'';
    const rts=heads.map(({t})=>{const nm=String(t.title||'루틴').replace(/^⏱\s*/,'').trim().split(' · ')[0];return chip(t,nm,whenOf(t),'')});
    const html=sel==='week'?'':seg('🧽 관리','그날 차례인 관리',cs.map(t=>chip(t,t.title,whenOf(t),'')));
    const d=document.createElement('div');d.className='q131 f209';d.innerHTML=html;
    return {d,heads,cs}};
  (sel==='week'?['d0','d1','d2','d3']:['d2']).forEach(k=>{
    const h=L.querySelector(`:scope>.tgroup>.ghead[data-tgcollapse="${k}"]`);let g=h?h.parentElement:null;
    if(g&&h.classList.contains('shut'))return;
    const r=mk(k,g);if(!r)return;
    r.heads.forEach(x=>x.row.remove());
    if(sel==='tomorrow'&&r.cs.length){const c=TC131(),on=!!c.fcare,bar=document.createElement('div');bar.className='tc131 f209b';bar.setAttribute('role','group');
      bar.innerHTML=`<button type="button" class="chipbtn tc131b${on?' on':''}" data-tc131="fcare" aria-pressed="${on}" aria-expanded="${on}" title="내일 차례인 관리 · 눌러서 ${on?'접기':'펼치기'}">🧽 관리 ${r.cs.length}<span class="ar131" aria-hidden="true">${on?'▾':'▸'}</span></button>`;
      if(g)g.after(bar);else{const em=L.querySelector(':scope > .empty');if(em)em.remove();L.append(bar)}
      if(on)bar.after(r.d)}
    if(sel==='tomorrow'||!r.d.children.length){const n0=g?g.querySelectorAll('.trow[data-task]').length:0,c0=g&&g.querySelector(':scope>.ghead .c');if(c0)c0.textContent=n0;if(g&&!n0)g.style.display='none';return}
    if(!g){ // 그 날짜 묶음이 비어 있었다면 칩만 있는 묶음을 순서에 맞게 만듦
      g=document.createElement('div');g.className='tgroup';
      g.innerHTML=`<button class="ghead" data-tgcollapse="${k}">${ic('chev')}${{d0:'지난 할 일',d1:'오늘',d2:'내일',d3:'다음 7일'}[k]} <span class="c">0</span></button>`;
      const nx=[...L.querySelectorAll(':scope>.tgroup>.ghead[data-tgcollapse]')].find(x=>x.dataset.tgcollapse>k);
      if(nx)nx.parentElement.before(g);else{const em=L.querySelector(':scope > .empty');if(em)em.remove();L.append(g)}}
    const hh=g.querySelector(':scope>.ghead'),dr=g.querySelector(':scope>[data-drop]');
    if(hh)hh.after(r.d);else g.prepend(r.d);
    // 머리 숫자 = 남은 일반 줄 수 · 줄도 칩도 없으면 감춤
    const n=g.querySelectorAll('.trow[data-task]').length,c=hh&&hh.querySelector('.c');if(c)c.textContent=n;
    if(!n&&!r.d.children.length)g.style.display='none'});
  // 칩 안 일퀘·관리만 있는 묶음의 '0' 대신 숫자를 감춤
  L.querySelectorAll(':scope>.tgroup').forEach(g=>{const c=g.querySelector(':scope>.ghead .c');if(c&&c.textContent==='0'&&g.querySelector('.f209'))c.style.display='none'})}
renderTasks=(function(prev){return function(){const r=prev.apply(this,arguments);try{if(curView()==='tasks'&&!(ui.tq71&&ui.tq71.trim()))chipsFut209($('tList'))}catch(e){console.error(e)}return r}})(renderTasks);

/* ---------- ③ 캘린더 추가 기본 목록 Fixed ---------- */
addTaskFrom=(function(prev){return function(raw,o){
  try{if(BD132&&curView()!=='tasks'){const f=fixId122();if((C.lists||[]).some(l=>l.id===f)&&!(o&&o.list))o=Object.assign({},o,{list:f})}}catch(e){console.error(e)}
  return prev.call(this,raw,o)}})(addTaskFrom);

F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['🚫 주 N회 안/못 함·⏩ 자리 미루기','캘린더 시간표의 시나리오 쓰기 같은 블록 → 우클릭(폰 꾹) 또는 눌러서 뜨는 날 창','그 블록의 날 자리만 시간표에서 사라져요(안/못 함 — 주 횟수는 그대로, ☠ 없음). 미루기는 그 날 자리를 고른 날로 시각·길이 그대로 옮겨요. 알림에서 되돌릴 수 있어요.'],
  ['⏱ 오늘의 루틴 칩','할 일 → 오늘 · 홈 오늘 칸의 `⏱ 루틴` 줄','오늘 할 루틴은 목록 대신 한 줄 칩(시각 순)으로 보여요. ○는 시작, 이름은 열기. 끝낸 루틴은 ✓ 끝냄에 있어요.']])}})(F67);
})();
