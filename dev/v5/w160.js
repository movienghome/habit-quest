/* ================= v13.44 (12/2 오후, 사용자 요청): 세부 옵션 끌어서 순서 · 옵션 삭제 되돌리기 · 기준형 카드 표시 =================
   ① 옵션 표(카드 편집 → 세부 옵션) 줄 맨 앞 ⋮⋮ 손잡이를 끌어 순서 바꾸기 — 기존 끌기(`data-drag="row:id"`+`data-drop="reorder:opts160"`)에 얹고,
      놓으면 `a.opts` 순서만 바꿈(옵션 id·기록 연결 그대로). 바꾸면 편집 창을 다시 그림(＋ 옵션·× 삭제와 같은 길).
   ② × 삭제 → 알림 '되돌리기' + 옵션 표 아래 `↩ '이름' 되돌리기` 단추(폰은 알림이 창 뒤에 가려서). 원래 자리·값·id 그대로.
   ③ 기준형 카드(`mixed149`: 옵션마다 ▲·▼가 섞임)는 카드 겉모양이 나쁜/좋은 카드처럼 보이던 것을 글자 `⇄ 기준형`으로 — 기록하기 줄(이중 테두리 □ + 점수 칸 자리에 `⇄ 기준형`),
      편집 목록 마크(▲/▼ → ⇄), 편집 창 제목(▲/▼ → ⇄). 카드 목록 메타 칩은 w149 metaChips가 `⇄ 기준형 🔋+6 ~ −25`로. 색만으로 구분하지 않음(글자·테두리 모양). */
(function(){
const mixedA=a=>{try{return !!(a&&typeof window.mixed149==='function'&&window.mixed149(a))}catch(e){return false}};
const cardOf=id=>(C.actions||[]).find(x=>x&&x.id===id);
const curCard=()=>{const S=window.sheetCtx||(typeof sheetCtx!=='undefined'?sheetCtx:null);return S&&S.aedit?cardOf(S.aedit):null};

/* ---- ③ 기준형 표시 ---- */
function decoMix160(){
  document.querySelectorAll('.act[data-info^="act:"]').forEach(el=>{const a=cardOf(el.dataset.info.slice(4)),m=mixedA(a);
    el.classList.toggle('mix160',m);
    {const n=el.querySelector('.n'),f=n&&n.firstChild;   // 이름 앞 ▲/▼ (거르기 '모두'일 때 w5 템플릿이 찍음) → 섞인 카드는 ⇄
      if(f&&f.nodeType===3){if(m&&/^[▲▼] /.test(f.nodeValue))f.nodeValue='⇄ '+f.nodeValue.slice(2)}}
    if(m){const x=el.querySelector('.xp');if(x&&!x.classList.contains('mixt160')){x.classList.add('mixt160');x.textContent=(window.mixRg149&&window.mixRg149(a))||'';x.title='기준형 카드 — 옵션마다 좋음·나쁨이 달라요(눌러서 옵션 고르기)'}}});
  document.querySelectorAll('.dchip [data-aedit]').forEach(bt=>{const ch=bt.closest('.dchip'),a=cardOf(bt.dataset.aedit),m=mixedA(a);ch.classList.toggle('mix160c',m);
    if(m){const b=ch.querySelector('.bn > b');if(b&&b.textContent!=='⇄'){b.textContent='⇄';b.setAttribute('aria-label','기준형');b.title='기준형 카드'}}});
  document.querySelectorAll('.erow2[data-rowid] .mk').forEach(mk=>{const a=cardOf(mk.closest('.erow2').dataset.rowid);
    if(mixedA(a)){mk.className='mk mix160m';mk.textContent='⇄';mk.title='기준형 카드'}})}
window.hdr160=function(){const a=curCard(),sel=document.querySelector('#sheetC [data-ae="type"]');if(!a||!sel)return;
  const m=mixedA(a);let c=sel.parentElement.querySelector('.mixchip160');
  if(m&&!c){sel.insertAdjacentHTML('afterend','<span class="g96 mixc160 mixchip160" title="옵션마다 좋음(▲)·나쁨(▼)이 달라요 — 종류 칸은 옵션에 판정이 없을 때의 기본값">⇄ 기준형 카드</span>')}
  else if(!m&&c)c.remove();
  sel.title=m?'기본값(옵션마다 판정이 따로 있어요)':''};
render=(function(prev){return function(){const r=prev.apply(this,arguments);try{decoMix160()}catch(e){console.error(e)}return r}})(render);

/* ---- ① 옵션 표 끌기 손잡이 ---- */
function decoDD160(){const a=curCard();if(!a||!(a.opts||[]).length)return;const sc=document.getElementById('sheetC');if(!sc)return;
  const tb=sc.querySelector('.vtable.cr150t')||sc.querySelector('.vtable.tp149t');if(!tb||tb.classList.contains('dd160'))return;
  tb.classList.add('dd160');tb.dataset.drop='reorder:opts160';
  [...tb.querySelectorAll(':scope > .vrow')].forEach(rw=>{
    if(rw.classList.contains('head')){rw.insertAdjacentHTML('afterbegin','<span></span>');return}
    const nm=rw.querySelector('[data-aeo][data-f="name"]');if(!nm)return;const o=a.opts[+nm.dataset.aeo];if(!o)return;
    rw.dataset.rowid=o.id;
    rw.insertAdjacentHTML('afterbegin',`<span class="hand160" data-drag="row:${esc(o.id)}" data-dragmode="now" title="끌어서 순서 바꾸기" aria-label="${esc(o.name)} 끌어서 순서 바꾸기">⋮⋮</span>`)})}
dndEnd=(function(prev){return function(x,y){const d=DND&&DND.drop;
  if(d&&d.type==='reorder'&&d.col==='opts160'){const id=DND.id;dndAbort();const a=curCard();if(!a||!a.opts)return;
    const o=a.opts.find(z=>z.id===id);if(!o)return;const rest=a.opts.filter(z=>z!==o);let i=d.before?rest.findIndex(z=>z.id===d.before):rest.length;if(i<0)i=rest.length;
    if(rest.indexOf(o)===-1&&a.opts.indexOf(o)===i)return;
    rest.splice(i,0,o);a.opts=rest;save('config');openActionEditor(a.id);toast('옵션 순서를 바꿨어요');return}
  return prev.apply(this,arguments)}})(dndEnd);

/* ---- ② 삭제 되돌리기 ---- */
window.OU160=null;
function undo160(){const u=window.OU160;if(!u)return;window.OU160=null;const a=cardOf(u.aid);if(!a)return;a.opts=a.opts||[];
  if(a.opts.some(x=>x.id===u.o.id))return;a.opts.splice(Math.min(u.i,a.opts.length),0,u.o);save('config');
  const S=typeof sheetCtx!=='undefined'?sheetCtx:null;if(S&&S.aedit===a.id)openActionEditor(a.id);else render()}
addEventListener('click',e=>{const t=e.target&&e.target.closest;if(!t)return;
  const u=e.target.closest('[data-ou160]');if(u){e.preventDefault();e.stopPropagation();undo160();return}
  const b=e.target.closest('[data-aeodel]');if(!b)return;const a=curCard();if(!a||!a.opts)return;const i=+b.dataset.aeodel,o=a.opts[i];if(!o)return;
  e.preventDefault();e.stopPropagation();
  const snap=JSON.parse(JSON.stringify(o));a.opts.splice(i,1);if(!a.opts.length)delete a.opts;save('config');window.OU160={aid:a.id,o:snap,i};
  openActionEditor(a.id);toastAct(`옵션 '${snap.name}' 지웠어요`,'되돌리기',undo160,7000)},true);
function decoOU160(){const a=curCard(),u=window.OU160;if(!u||!a||u.aid!==a.id)return;const sc=document.getElementById('sheetC');if(!sc||sc.querySelector('[data-ou160]'))return;
  const add=sc.querySelector('[data-aeoadd]');if(add)add.insertAdjacentHTML('afterend',`<div class="ou160"><button type="button" class="chipbtn" data-ou160="1">↩ '${esc(u.o.name)}' 되돌리기</button></div>`)}

openActionEditor=(function(prev){return function(id){
  if(window.OU160&&window.OU160.aid&&id&&window.OU160.aid!==id)window.OU160=null;   // 다른 카드를 열면 되돌리기 접음
  const r=prev.apply(this,arguments);try{decoDD160();decoOU160();window.hdr160()}catch(e){console.error(e)}return r}})(openActionEditor);

/* ---- 지난 날 칸의 ○ = 그 날 했어요(didDay133) — 시간표 블록·월 달력 날 목록·하루/주 보기·칩 모두 (예전엔 completeTask = 오늘로 기록돼 그 날은 그대로였음) ---- */
const dayOfEl160=el=>{const c=el&&el.closest&&el.closest('[data-drop^="col:"],[data-drop^="allday:"],[data-drop^="day:"],[data-calday]');if(!c)return null;
  const dv=c.dataset.drop,k=dv?dv.slice(dv.indexOf(':')+1):c.dataset.calday;return /^\d{4}-\d\d-\d\d$/.test(k||'')?k:null};
const pastOK160=(t,k)=>{if(!t||t.status!==0||!k||k>=midKey68()||t.rid||t.cb76)return false;
  if(typeof wx91==='function'&&wx91(t)&&t.sl91&&t.sl91[k]!==undefined)return true;      // 주 N회 정한 자리
  return !!(t.rep&&t.rep.f&&t.rep.f!=='x'&&t.due===k)};                                   // 그 날이 차례인 반복
addEventListener('click',e=>{try{const b=e.target.closest&&e.target.closest('[data-tdone]');if(!b)return;
  const t=TASKS[b.dataset.tdone],k=dayOfEl160(b);if(!pastOK160(t,k))return;
  e.preventDefault();e.stopImmediatePropagation();didDay133(t.id,k)}catch(x){console.error(x)}},true);
/* ---- 주 N회 = '한 날'을 센다(하루에 몇 번 적어도 1) · 기록하기에서 카드로 적은 기록(tid 없음)도 그 날을 채움 (사용자 12/2: 25분씩 5번 = 시간 표시, 주 3~5일이 목표) ---- */
const cardDay160=(t,k)=>{try{if(!t||!t.aid)return 0;const d=DAYS[k];if(!d)return 0;let n=0;
  (d.entries||[]).forEach(e=>{if(!e||e.kind!=='act'||e.aid!==t.aid)return;
    if(t.av151){const v=(typeof mgVid151==='function'?mgVid151(e):e.vid)||null;if(v&&v!==t.av151)return}n++});return n}catch(e){return 0}};
dayCnt99=(function(prev){return function(t,k){const r=prev.apply(this,arguments);
  try{if(r&&t&&typeof wx91==='function'&&wx91(t)){const m=r.n>0?1:(cardDay160(t,k)>0?1:0);if(m!==r.n)return Object.assign({},r,{n:m})}}catch(e){}return r}})(dayCnt99);
wkCnt91=function(t,ws){let n=0;if(!t||!ws)return 0;for(let i=0;i<7;i++){const c=dayCnt99(t,addDays(ws,i));if(c&&(c.n||c.tr))n++}return n};
slotDoneOn91=(function(prev){return function(t,k){return prev.apply(this,arguments)||cardDay160(t,k)>0}})(slotDoneOn91);
doneTasks84=(function(prev){return function(k){const r=prev.apply(this,arguments);
  try{const d=DAYS[k],aids=new Set((d&&d.entries||[]).filter(e=>e&&e.kind==='act'&&e.aid).map(e=>e.aid));if(!aids.size)return r;
    const have=new Set(r.list.map(x=>x.t.id)),extra=[];
    Object.values(TASKS).forEach(t=>{if(!t||have.has(t.id)||t.status!==0||!t.aid||!aids.has(t.aid)||typeof wx91!=='function'||!wx91(t)||t.cb76||t.ml80)return;
      if(cardDay160(t,k)<1||(t.sl91&&t.sl91[k]!==undefined))return;const e=(d.entries||[]).find(x=>x&&x.kind==='act'&&x.aid===t.aid);extra.push({t,e:Object.assign({},e,{tid:t.id}),once:false})});
    if(extra.length)return {list:r.list.concat(extra),raw:r.raw}}catch(e){console.error(e)}return r}})(doneTasks84);

/* 카드로 적은 날의 자리 블록: 안 사라지고 '끝남' 모양(✓·취소선·점선)으로 남음 — 끌어 시각 바꾸기·길이 조절은 그대로 */
tasksOn=(function(prev){return function(k){const a=prev.apply(this,arguments);
  try{const ids=new Set(a.map(x=>x.id));Object.values(TASKS).forEach(t=>{if(!t||ids.has(t.id)||t.status!==0||typeof wx91!=='function'||!wx91(t)||!t.sl91||t.sl91[k]===undefined)return;
    if(k<addDays(weekStart(midKey68()),-14)||cardDay160(t,k)<1)return;
    const c=Object.assign({},t,{due:k,time:t.sl91[k]||null,cd160:1});if(t.sd119&&+t.sd119[k]>0)c.dur=+t.sd119[k];a.push(c)})}catch(e){console.error(e)}return a}})(tasksOn);
function decoCD160(){try{document.querySelectorAll('#calMain [data-tdone], #calDay [data-tdone], #calPane [data-tdone], #tt84slot [data-tdone], #pl93 [data-tdone], .dp64 [data-tdone]').forEach(btn=>{
  const t=TASKS[btn.dataset.tdone];if(!t||!t.sl91||btn.classList.contains('cdck160'))return;const k=dayOfEl160(btn);
  if(!k||t.sl91[k]===undefined||cardDay160(t,k)<1||slotDoneEntries160(t,k))return;
  const el=btn.closest('.blk,.trow,.d64,.cchip,[data-ctask]')||btn.parentElement,blk=el.classList.contains('blk');
  el.classList.add('cd160');if(!blk)el.classList.add('done');
  el.title=(t.title||'')+' · 기록하기 카드로 적은 날(끝남)'+(blk?' — 끌어서 시각, 손잡이로 길이를 바꿔요':'');
  const s=document.createElement('span');s.className=btn.className+' on129 cdck160';s.textContent='✓';s.setAttribute('aria-label',(t.title||'')+' 끝남');btn.replaceWith(s)})}catch(e){console.error(e)}}
const slotDoneEntries160=(t,k)=>{try{return ((DAYS[k]||{}).entries||[]).some(e=>e&&e.tid===t.id)}catch(e){return false}};
render=(function(prev){return function(){const r=prev.apply(this,arguments);try{decoCD160()}catch(e){}return r}})(render);
renderCal=(function(prev){return function(){const r=prev.apply(this,arguments);try{decoCD160()}catch(e){}return r}})(renderCal);
if(typeof dp63==='function')dp63=(function(prev){return function(){const r=prev.apply(this,arguments);try{decoCD160()}catch(e){}return r}})(dp63);

/* ---- 할 일 맨 위 칩 줄이기(사용자 12/2): 오늘·내일·전체(+지금 고른 칩)만 한 줄에 두고 나머지는 `더 ▾`로 펼침 ---- */
const KEEP160=new Set(['today','tomorrow','all']);   // + 시간표 칩 · 고른 칩
function decoTC160(){try{const box=document.getElementById('tChips');if(!box)return;
  const chips=[...box.children].filter(x=>x.classList.contains('chipbtn')&&!x.classList.contains('tf160')&&!x.classList.contains('ls70b')),open=!!(ui&&ui.tf160);
  const on=x=>x.getAttribute('aria-pressed')==='true'||x.classList.contains('on')||x.classList.contains('act');
  let hid=0;chips.forEach(x=>{const keep=KEEP160.has(x.dataset.tsel)||on(x)||/시간표/.test(x.textContent);x.classList.toggle('h160',!open&&!keep);if(!open&&!keep)hid++});
  box.classList.toggle('fold160',!open);
  chips.forEach(x=>{const f=x.firstChild;if(f&&f.nodeType===3&&/^\p{Extended_Pictographic}/u.test(f.nodeValue)&&!x.querySelector('.em160')){   // 접힌 줄에선 앞 그림을 숨겨 한 줄에 들어가게
    const m=/^(\p{Extended_Pictographic}\uFE0F?)\s*/u.exec(f.nodeValue);if(m){const sp=document.createElement('span');sp.className='em160';sp.textContent=m[1]+' ';f.nodeValue=f.nodeValue.slice(m[0].length);x.insertBefore(sp,f)}}});
  box.querySelectorAll('.ls70b,select').forEach(x=>x.classList.toggle('h160',!open));
  let t=box.querySelector('.tf160');if(!t){t=document.createElement('button');t.type='button';t.className='chipbtn tf160';t.dataset.tf160='1';box.appendChild(t)}
  t.textContent=open?'접기 ▴':'더 ▾';t.setAttribute('aria-expanded',open?'true':'false');t.title=open?'칩을 접어요':'다른 보기(캘린더·시간표·다음 7일·집중·마감·용기·루틴·목록 …)를 펼쳐요'}catch(e){console.error(e)}}
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tf160]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();ui.tf160=!ui.tf160;decoTC160()},true);
render=(function(prev){return function(){const r=prev.apply(this,arguments);try{decoTC160()}catch(e){}return r}})(render);
renderTasks=(function(prev){return function(){const r=prev.apply(this,arguments);try{decoTC160()}catch(e){}return r}})(renderTasks);

/* ---- 🛏 잠든 시각(bt151)은 기록하기 탭 한 일 목록에서도 맨 아래(가장 이른 줄) ---- */
function bt160(){try{const day=curDay(),ul=document.getElementById('log');if(!ul||!day)return;
  (day.entries||[]).filter(e=>e&&e.sl141==='bt151').forEach(e=>{const li=ul.querySelector('li[data-entry="'+day.date+'|'+e.id+'"]');if(li&&li!==ul.lastElementChild)ul.appendChild(li)})}catch(e){console.error(e)}}
renderLog=(function(prev){return function(){const r=prev.apply(this,arguments);try{bt160()}catch(e){}return r}})(renderLog);

/* ---- v13.49(12/2 사용자): 홈 오늘 한 일 날짜 칩(어제·그저께)이 안 보임 ----
   원인: `homeLog98`은 홈이 아닐 땐 안 그리는데(w98 `curView()!=='home'`), `route()`는 render를 안 불러서 다른 탭에서 홈으로 오면 날짜 칩(`.dc142`, w142)이
   그 뒤 첫 render가 올 때까지 없었음(옛 목록도 그대로). → 홈으로 들어오는 순간(hashchange)에 한 번 다시 그림. */
addEventListener('hashchange',()=>setTimeout(()=>{try{if(curView()==='home')homeLog98()}catch(e){console.error(e)}},0));
})();
