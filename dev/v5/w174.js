/* ================= v13.61 (w174): 생활 카드 ↔ 관리 묶기 (사용자 12/4) =================
   · 같은 카드(예: 집 청소)로 이어진 관리를 하루에 여러 개 끝내면 '오늘 한 일'(홈·기록하기)에 한 줄 `🧽 집 청소 · 관리 7개 ▸`로 묶고,
     눌러서 어떤 관리를 했는지 펼쳐 봄. 점수는 안 바꿈(각 기록이 그대로 — 묶음 줄은 합계만 보여 줌). 같은 생활 카드를 하루 두 번 이상(설거지 등) 적으면 `설거지 · 3번`.
   · 관리의 카드 = 그 할 일의 `t.aid` › 묶음 머리(폴더)의 `t.aid`(위로 올라감). 그래서 머리 '욕실 청소'를 집 청소 카드에 이으면 안의 관리도 집 청소로 묶임.
   · 생활(🧺 관리 영역) 카드의 🔋 컨디션 글자는 숨김(HP에 안 들어가니까 — 기록·카드 데이터는 그대로). 용기 카드·카드별 'HP에 넣기'(hk101='c')는 그대로 보임.
   · 홈 생활 막대 안에 오늘 끝낸 관리 수 `✓n`.
   · 한 번짜리 `C.mig174`: 이름에 욕실/화장실+청소가 든 관리 묶음 머리가 카드에 안 이어져 있으면 '집 청소' 카드에 이음(기록 `C.mig174r`, 알림에 되돌리기). */
(function(){
const CAP=()=>typeof LOGCAP98==='number'?LOGCAP98:8;
function cardOk(id){return id&&Array.isArray(C.actions)&&C.actions.some(a=>a.id===id&&!a.doneAt)}
function effCard174(t){let x=t,g=0;while(x&&g++<5){if(x.aid&&cardOk(x.aid))return x.aid;x=x.parent&&TASKS[x.parent]}return null}
window.effCard174=effCard174;
const careT=e=>{const t=e&&e.tid&&TASKS[e.tid];return t&&(typeof isCare76==='function'&&isCare76(t))?t:null};
const kOf=a=>{try{return akOf101(a.area)}catch(_){return ''}};
// 기록 한 줄의 묶음 열쇠: {id, care}  (care=관리에서 온 기록)
function keyOf174(e){
  if(!e||e.kind==='quest'||e.kind==='jar'||e.kind==='buy')return null;
  const t=careT(e);
  if(t){const id=effCard174(t);return id?{id,care:1}:null}
  if(e.kind==='act'&&e.aid){const a=C.actions.find(x=>x.id===e.aid);if(a&&!a.brave&&kOf(a)==='k')return {id:a.id,care:0}}
  return null}
window.keyOf174=keyOf174;

/* ---------- 줄 표시: 열쇠 붙이기 + 생활 컨디션 글자 숨기기 ---------- */
logRow=(function(prev){return function(date,e){let h=prev.apply(this,arguments);
  try{
    if(e&&e.cond&&e.area&&C.areas.some(a=>a.id===e.area)&&!e.brave&&e.kind!=='courage'&&akOf101(e.area)==='k'&&!inHP101(e)){
      const ar=C.areas.find(a=>a.id===e.area),c=(ar?ar.name:'')+' '+(e.cond>0?'+':'−')+Math.abs(e.cond);
      if(h.indexOf(c)>=0)h=h.replace(c+' ','').replace(c,'')}
    if(e&&e.kind==='routine'&&typeof h==='string'&&/^<li/.test(h)){const md=/ \((\d+)\/\d+\)$/.exec(String(e.name||''));h=h.replace(/^<li/,`<li data-rn174="${esc(String(e.name||'').replace(/ \(\d+\/\d+\)$| 완주$/,''))}"${md?` data-rd174="${md[1]}"`:''}`)}
    const k=keyOf174(e);
    if(k&&typeof h==='string'&&/^<li/.test(h))h=h.replace(/^<li/,`<li data-g174="${esc(k.id)}" data-c174="${k.care}" data-x174="${+e.xp||0}" data-o174="${+e.gold||0}"`)}
  catch(err){console.error(err)}
  return h}})(logRow);

/* ---------- 묶기 (DOM) ---------- */
const OPENED=new Set();   // v13.150: 묶음 줄은 기본 접힘 — 눌러서 펼친 것만 세션 동안 기억
function cardName(id){const a=C.actions.find(x=>x.id===id);return a?a.name:''}
const xpOf=li=>{const m=/XP\s*\+?(\d+)/.exec((li.querySelector(':scope > .num.tiny')||{}).textContent||'');return m?+m[1]:0};
// v13.150: 루틴 한 번 = 한 줄(⏱ 루틴 이름 · n단계 ▸) — 요약 줄·단계 줄은 눌러야 펼침
function routines174(ul){
  const steps={};[...ul.children].forEach(li=>{const c=li.querySelector&&li.querySelector(':scope > span > .rt74');if(c)(steps[c.textContent.trim()]=steps[c.textContent.trim()]||[]).push(li)});
  Object.keys(steps).forEach(nm=>{const L=steps[nm],sum=[...ul.children].find(li=>li.dataset&&li.dataset.rn174===nm);
    const all=sum?[sum,...L]:L,first=all[0],tm=(first.querySelector('.num')||{}).textContent||'';
    let xp=0;all.forEach(li=>{xp+=xpOf(li)});
    const key=(ul.id||'u')+'|rt|'+nm,open=OPENED.has(key);
    /* v13.230: 단계 수 = 그날 ✓ 된 루틴 단계 수(루틴 편집·체크 창의 ✓와 같은 셈) — 단계 기록 줄이 따로 안 묶였어도(몸무게·카드 직접 기록 등) 모자라게 안 보이게. 줄 수가 더 많으면 그 수 */
    let nStep=L.length;try{[...ul.children].forEach(li=>{if(li.dataset&&li.dataset.rn174===nm&&li.dataset.rd174)nStep=Math.max(nStep,+li.dataset.rd174||0)});const rt=(C.routines||[]).find(r=>String(r.name||'').trim()===nm),dd=(all[0].querySelector('[data-date]')||{dataset:{}}).dataset.date||dateKey();
      if(rt)nStep=Math.max(nStep,(rt.steps||[]).filter(s=>TASKS[s.tid]&&stOn69(TASKS[s.tid],dd)).length)}catch(x){}
    const w=document.createElement('li');w.className='g174w';w.dataset.g174w=key;
    w.innerHTML=`<button type="button" class="g174h" data-g174t="${esc(key)}" aria-expanded="${open}" title="눌러서 단계 보기"><span class="num muted">${esc(tm)}</span><span class="mk good">⏱</span><span><b>${esc(nm)}</b> · ${nStep}단계 <span class="tiny muted g174s">${open?'▾ 접기':'▸ 펼치기'}</span></span><span class="num muted tiny">${xp?'XP +'+xp:''}</span><span></span></button><ul class="g174l"${open?'':' hidden'}></ul>`;
    first.before(w);const inner=w.querySelector('.g174l');all.forEach(li=>inner.appendChild(li))})}
function group174(ul,showAll){
  if(!ul)return;
  [...ul.querySelectorAll(':scope > li.more98')].forEach(x=>x.remove());
  try{routines174(ul)}catch(e){console.error(e)}
  const by={};[...ul.children].forEach(li=>{const k=li.dataset&&li.dataset.g174;if(k)(by[k]=by[k]||[]).push(li)});
  Object.keys(by).forEach(k=>{const L=by[k];if(L.length<2||!cardName(k))return;
    let care=0,card=0,xp=0,gold=0;
    L.forEach(li=>{if(li.dataset.c174==='1')care++;else card++;xp+=+li.dataset.x174||0;gold+=+li.dataset.o174||0});
    const parts=[];if(care)parts.push(`관리 ${care}개`);if(card)parts.push(care?`카드 ${card}번`:`${card}번`);
    const first=L[0],tm=(first.querySelector('.num')||{}).textContent||'';
    const key=(ul.id||'u')+'|'+k,open=OPENED.has(key);
    const w=document.createElement('li');w.className='g174w';w.dataset.g174w=key;
    const fx=[xp?'XP +'+xp:'',gold?(gold>0?'+':'−')+Math.abs(gold)+'G':''].filter(Boolean).join(' ');
    w.innerHTML=`<button type="button" class="g174h" data-g174t="${esc(key)}" aria-expanded="${open}" title="눌러서 어떤 것을 했는지 보기"><span class="num muted">${esc(tm)}</span><span class="mk good">${care?'🧽':'▲'}</span><span><b>${esc(cardName(k))}</b> · ${esc(parts.join(' · '))} <span class="tiny muted g174s">${open?'▾ 접기':'▸ 펼치기'}</span></span><span class="num muted tiny">${esc(fx)}</span><span></span></button><ul class="g174l"${open?'':' hidden'}></ul>`;
    first.before(w);const inner=w.querySelector('.g174l');L.forEach(li=>inner.appendChild(li))});
  const top=[...ul.children].filter(li=>!li.classList.contains('more98'));
  if(top.length>CAP()){
    if(!showAll)top.slice(CAP()).forEach(li=>{li.hidden=true});
    ul.insertAdjacentHTML('beforeend',`<li class="more98"><button type="button" data-c98more="1">${showAll?'접기':'＋ '+(top.length-CAP())+'개 더 보기'}</button></li>`)}}
addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-g174t]');if(!b)return;
  e.preventDefault();e.stopPropagation();const key=b.dataset.g174t,w=b.parentElement,l=w&&w.querySelector('.g174l');if(!l)return;
  const o=l.hidden;l.hidden=!o;if(o)OPENED.add(key);else OPENED.delete(key);b.setAttribute('aria-expanded',String(o));
  const s=b.querySelector('.g174s');if(s)s.textContent=o?'▾ 접기':'▸ 펼치기'},true);

// 홈: 8개 자르기 전에 묶고 나서 자름(원래는 줄 수로 먼저 잘라서 묶음 개수가 모자랐음)
homeLog98=(function(prev){return function(){
  const ul=$('homeLog');if(!ul||curView()!=='home')return prev.apply(this,arguments);
  const want=typeof LOGALL98!=='undefined'?LOGALL98:false;let r;
  try{LOGALL98=true}catch(_){}
  try{r=prev.apply(this,arguments)}finally{try{LOGALL98=want}catch(_){}}
  try{group174(ul,want)}catch(e){console.error(e)}
  return r}})(homeLog98);
// 기록하기 탭 오늘 한 일
if(typeof renderLog==='function')renderLog=(function(prev){return function(){const r=prev.apply(this,arguments);try{group174($('log'),true)}catch(e){console.error(e)}return r}})(renderLog);

/* ---------- 카드 타일·목록: 생활 카드는 🔋 글자 숨김 ---------- */
metaChips=(function(prev){return function(a){let h=prev.apply(this,arguments);
  try{if(typeof h==='string'&&a&&a.area&&!a.brave&&kOf(a)==='k'&&hkOf101(a)!=='c')h=h.replace(/<span class="[^"]*">🔋[^<]*<\/span>\s?/g,'')}catch(e){console.error(e)}
  return h}})(metaChips);

/* ---------- 홈 생활 막대: 오늘 끝낸 관리 수 ---------- */
function todayCare(){let n=0;try{const d=DAYS[gk76()];((d&&d.entries)||[]).forEach(e=>{if(careT(e))n++})}catch(_){}return n}
renderHome=(function(prev){return function(){const r=prev.apply(this,arguments);
  try{const el=$('areaBars');if(el){const n=todayCare();
    el.querySelectorAll('.k148 .track').forEach(tr=>{let b=tr.querySelector('.n174');
      if(!n){if(b)b.remove();return}
      if(!b){b=document.createElement('i');b.className='n174';tr.appendChild(b)}
      b.textContent='✓'+n;b.title='오늘 끝낸 관리 '+n+'개';b.setAttribute('aria-label','오늘 끝낸 관리 '+n+'개')})}}catch(e){console.error(e)}
  return r}})(renderHome);
infoFor=(function(prev){return function(k){const r=prev.apply(this,arguments);
  try{if(r&&k&&String(k).startsWith('area:')&&akOf101(String(k).slice(5))==='k'&&typeof r.b==='string'&&r.b.indexOf('cs148')>=0){const n=todayCare();
    r.b=r.b.replace('<p class="num">',`<p class="num">오늘 끝낸 관리 <b>${n}개</b></p><p class="num">`)}}catch(e){console.error(e)}
  return r}})(infoFor);

/* ---------- 한 번짜리: 욕실 청소 묶음 머리를 집 청소 카드에 잇기 ---------- */
function mig174(){
  if(!C||C.mig174||typeof ready72!=='function'||!ready72()||!tasksReady||(typeof tOK64==='function'&&!tOK64()))return false;
  C.mig174=1;
  const cards=(C.actions||[]).filter(a=>a&&!a.doneAt&&String(a.name||'').replace(/\s+/g,'')==='집청소');
  const F=folds132();
  const heads=Object.values(TASKS).filter(t=>t&&t.status===0&&isCare76(t)&&F.has(t.id)&&!t.aid&&/(욕실|화장실)/.test(t.title||'')&&/청소/.test(t.title||''));
  C.mig174r={at:gk76(),cards:cards.length,heads:heads.length};
  if(cards.length===1&&heads.length>=1){
    const done=heads.map(t=>{t.aid=cards[0].id;saveTask(t);return t});
    C.mig174r.n=done.length;C.mig174r.ids=done.map(t=>t.id);
    save('config');
    setTimeout(()=>toastAct(`🧽 '${done.map(t=>t.title).join("·")}' 묶음을 '집 청소' 카드에 이었어요 — 안의 관리를 끝내면 오늘 한 일에 집 청소 · 관리 n개로 묶여요`,'되돌리기',()=>{done.forEach(t=>{delete t.aid;saveTask(t)});C.mig174r.undone=1;save('config');render()},9000),2400);
    return true}
  save('config');return false}
render=(function(prev){return function(){let ch=false;try{ch=mig174()}catch(e){console.error(e)}return prev.apply(this,arguments)}})(render);
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['🧽 오늘 한 일 묶음(집 청소 · 관리 n개)','홈 → 오늘 한 일(또는 기록하기 탭 오늘 한 일) → `🧽 집 청소 · 관리 7개` 줄 누르기','같은 카드로 이어진 관리를 하루에 둘 이상 끝내면 한 줄로 묶어 보여 주고, 눌러서 어떤 관리를 했는지 펼쳐 봐요. 점수는 그대로. 설거지처럼 카드로만 하는 생활 카드도 `설거지 · 3번`으로 묶여요. 홈 생활 막대 안 ✓n은 오늘 끝낸 관리 수.',()=>{location.hash='home'}]])}})(F67);
})();
