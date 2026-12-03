/* v13.57 (w166): 충동 적기 ① 뒤늦게 편집(적은 시각·끝낸 시각·상황 태그·메모·금액) ② 대응책 여러 개 + 순서 (사용자 12/3 "뒤늦게 기록을 편집하거나 메모를 붙이거나 시간을 조절하거나 대응책을 다시 적든가 상황 설명을 붙이든가 · 대응책은 여러 개 중복 선택·순서 선택 — 오늘은 꾹 참고, 집에 도착하자마자 삶은 계란을 먹었어")
   (캘린더로 성공·실패 통계 보기는 '둘로 나누기' 선택에 따라 다음 채팅.)
   · 새 필드 `x.rs`=[대응 이름…](순서대로, 최대 6개·이름 20자) — `DAYS[날].imp110[]` 안(normDay 감쌈이 보존). 옛 `x.fl`(마지막 대응)·`x.w`(기다리기 마감)는 그대로 두고 `rs`의 마지막과 맞춤 → 옛 코드(ftxt110·hint110·'해 본 건 n/m')가 계속 맞음.
   · 대응 칩(든든한 것·💪 그냥 꾹 참기)을 누르면 기존처럼 기다리기가 시작되고 `rs`에도 차례로 쌓임(`fill110`·`tough110` 감쌈). 창의 모든 줄(참는 중·오늘 결과·못 참았던 때 돌아보기)에 `✎ 편집`.
   · 편집 칸(`fdet110` 다시 선언): 적은 시각 · 끝낸 시각(결과가 정해진 줄) · 대응(순서) = 고른 순서 칩(◀ ▶ ✕) + 고를 칩(든든한 것·💪·직접 적기) · 상황 태그 · 메모. 편집은 점수·XP를 안 건드림(대응·시간·메모는 기록만).
   · 끝낸 시각을 고치면 그 결과 기록(`e.t`)의 시각도 같이. 새 저장 키 없음(day 안 필드 `rs`). */
(function(){
const RS_MAX=6;
function rsOf(x){return Array.isArray(x.rs)?x.rs:(x.fl?[x.fl]:[])}
function sync(x,rs){if(rs.length)x.rs=rs;else delete x.rs;const last=rs[rs.length-1];if(last)x.fl=String(last).slice(0,14);else if(x.fl&&!rs.length)delete x.fl}
function addRs(id,nm,base){const f=find110(id);if(!f||!nm)return;const rs=(base||rsOf(f.x)).slice();if(rs.length>=RS_MAX)return;rs.push(String(nm).slice(0,20));sync(f.x,rs);save(f.k)}
normDay=(function(prev){return function(k,raw){const d=prev.apply(this,arguments);
  try{if(raw&&Array.isArray(raw.imp110)&&Array.isArray(d.imp110))d.imp110.forEach((o,i)=>{const r=raw.imp110[i];if(r&&Array.isArray(r.rs)){const a=r.rs.slice(0,RS_MAX).map(z=>String(z).slice(0,20)).filter(Boolean);if(a.length)o.rs=a}if(r&&r.sid)o.sid=String(r.sid)})}catch(e){}return d}})(normDay);
fill110=(function(prev){return function(id,i){const nm=cfg110().fill[i],f=find110(id),b0=f?rsOf(f.x).slice():[];const r=prev.apply(this,arguments);try{if(nm)addRs(id,nm,b0)}catch(e){console.error(e)}return r}})(fill110);
tough110=(function(prev){return function(id){const f=find110(id),b0=f?rsOf(f.x).slice():[];const r=prev.apply(this,arguments);try{addRs(id,TG110,b0)}catch(e){console.error(e)}return r}})(tough110);
ftxt110=(function(prev){return function(x){
  try{const rs=rsOf(x);if(rs.length>1||(rs.length&&x.rs)){const bits=[];if((x.sit||[]).length)bits.push('🏷 '+x.sit.join('·'));if(x.m)bits.push('“'+x.m+'”');
      bits.push('대응: '+rs.map((z,i)=>(rs.length>1?'①②③④⑤⑥'[i]+' ':'')+(z===TG110?'💪 '+z:z)).join(' → '));
      return `<div class="tiny muted">${bits.map(esc).join(' · ')}</div>`}}catch(e){console.error(e)}
  return prev.apply(this,arguments)}})(ftxt110);
const endT=x=>{if(x.gt)return x.gt;const e=(x.s==='h'||x.s==='w')&&entryOf110(x);return e&&e.t&&/^\d{1,2}:\d{2}$/.test(e.t)?e.t:''};
fdet110=function(x){const sit=x.sit||[],rs=rsOf(x),c=cfg110(),id=x.id;
  const opts=[...c.fill,TG110].filter(n=>!rs.includes(n));
  const picked=rs.length?rs.map((z,i)=>`<span class="im166p"><b>${'①②③④⑤⑥'[i]||i+1}</b> ${esc(z===TG110?'💪 '+z:z)}<button type="button" class="x" data-im166m="${id}|${i}|-1" aria-label="앞으로"${i?'':' disabled'}>◀</button><button type="button" class="x" data-im166m="${id}|${i}|1" aria-label="뒤로"${i<rs.length-1?'':' disabled'}>▶</button><button type="button" class="x" data-im166x="${id}|${i}" aria-label="빼기">✕</button></span>`).join(''):'<span class="tiny muted">아직 없어요 — 아래에서 고른 순서대로 쌓여요</span>';
  const tmEnd=x.s&&x.s!=='p'?`<label class="tiny">끝낸 시각 <input type="time" class="imt110" data-im166t="${id}|gt" value="${esc(endT(x))}"></label>`:'';
  return `<div class="im110e im166"><div class="tiny muted">나중에 고쳐도 돼요 — 점수는 그대로고 기록만 바뀌어요</div>
    <div class="row" style="gap:10px;flex-wrap:wrap;margin-top:6px"><label class="tiny">적은 시각 <input type="time" class="imt110" data-im166t="${id}|t" value="${esc(/^\d{1,2}:\d{2}$/.test(x.t||'')?x.t:'')}"></label>${tmEnd}</div>
    <div class="c76g" style="margin-top:8px">대응 <small class="muted">· 한 일을 순서대로 (예: 꾹 참기 → 삶은 계란)</small></div>
    <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:4px">${picked}</div>
    <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:4px">${opts.map(n=>`<button type="button" class="chipbtn" data-im166a="${id}|${esc(n)}">${n===TG110?'💪 ':''}${esc(n)} ＋</button>`).join('')}</div>
    <div class="row" style="gap:6px;margin-top:4px;flex-wrap:nowrap"><input type="text" class="imm110" id="im166i-${id}" maxlength="20" autocomplete="off" placeholder="직접 적기 (예: 삶은 계란 두 개)"><button type="button" class="btn ghost sm" data-im166c="${id}">＋ 추가</button></div>
    <div class="c76g" style="margin-top:8px">그때 어땠어요?</div>
    <div class="row" style="gap:4px;flex-wrap:wrap;margin-top:4px">${SIT110.map(z=>`<button type="button" class="chipbtn" data-imsit110="${id}:${esc(z)}" aria-pressed="${sit.includes(z)}">${sit.includes(z)?'✓ ':''}${z}</button>`).join('')}</div>
    <div class="row" style="gap:6px;margin-top:4px;flex-wrap:nowrap"><input type="text" class="imm110" data-imm110="${id}" maxlength="100" autocomplete="off" placeholder="상황·내가 한 행동 (예: 야근 후 배달앱을 열었다)" value="${esc(x.m||'')}"></div>
    <button type="button" class="linkbtn tiny" data-imed110="${id}">접기</button></div>`};
// 모든 줄에 ✎ 편집 + 편집 칸 + (못 참음 줄이 아닌) 줄의 대응·상황 요약
redraw110=(function(prev){return function(){const r=prev.apply(this,arguments);
  try{const L=$('imp110L');if(!L)return r;
    L.querySelectorAll('.im110r').forEach(row=>{
      const idEl=row.querySelector('[data-imam110],[data-imd110],[data-imu110],[data-imed110]');if(!idEl)return;
      const id=idEl.dataset.imam110||idEl.dataset.imd110||idEl.dataset.imu110||idEl.dataset.imed110;const f=find110(id);if(!f)return;
      if(!row.querySelector('[data-imed110]')){const nm=row.querySelector('.nm');const btn=`<button type="button" class="linkbtn" data-imed110="${esc(id)}">✎ 편집</button>`;if(nm)nm.insertAdjacentHTML('afterend',btn);else row.insertAdjacentHTML('beforeend',btn)}
      if(f.s!=='g'){const sm=ftxt110(f.x);if(sm&&!row.querySelector('.im166sum'))row.insertAdjacentHTML('beforeend',sm.replace('<div class="tiny muted">','<div class="tiny muted im166sum">'))}
      if(IM110.ed===id&&!row.querySelector('.im110e'))row.insertAdjacentHTML('beforeend',fdet110(f.x))})}catch(e){console.error(e)}
  return r}})(redraw110);
// 편집 칸 동작
addEventListener('click',e=>{if(!(sheetCtx&&sheetCtx.imp110))return;const T=e.target;if(!T||!T.closest)return;let b;
  const done=()=>{e.preventDefault();e.stopPropagation()};
  if((b=T.closest('[data-im166a]'))){done();const i=b.dataset.im166a.indexOf('|');addRs(b.dataset.im166a.slice(0,i),b.dataset.im166a.slice(i+1));redraw110();return}
  if((b=T.closest('[data-im166c]'))){done();const id=b.dataset.im166c,inp=document.getElementById('im166i-'+id),v=inp&&inp.value.trim();if(v){addRs(id,v);redraw110()}return}
  if((b=T.closest('[data-im166x]'))){done();const q=b.dataset.im166x.split('|'),f=find110(q[0]);if(f){const rs=rsOf(f.x).slice();rs.splice(+q[1],1);sync(f.x,rs);if(!rs.length)delete f.x.fl;save(f.k)}redraw110();return}
  if((b=T.closest('[data-im166m]'))){done();const q=b.dataset.im166m.split('|'),f=find110(q[0]);if(f){const rs=rsOf(f.x).slice(),i=+q[1],j=i+(+q[2]);if(j>=0&&j<rs.length){[rs[i],rs[j]]=[rs[j],rs[i]];sync(f.x,rs);save(f.k)}}redraw110();return}
},true);
addEventListener('keydown',e=>{const t=e.target;if(!t||!t.id||t.id.indexOf('im166i-')!==0||e.key!=='Enter')return;if(e.isComposing||e.keyCode===229)return;e.preventDefault();e.stopPropagation();
  const id=t.id.slice(7),v=t.value.trim();if(v){addRs(id,v);redraw110()}},true);
addEventListener('change',e=>{const t=e.target;if(!t||!t.matches||!t.matches('[data-im166t]'))return;e.stopPropagation();
  const q=t.dataset.im166t.split('|'),f=find110(q[0]);if(!f)return;const v=t.value;
  if(!/^\d{1,2}:\d{2}$/.test(v)){toast('시각을 골라 주세요');return}
  const x=f.x;if(q[1]==='t')x.t=v;else{x.gt=v;const en=(x.s==='h'||x.s==='w')&&entryOf110(x);if(en){en.t=v;save(x.hk)}}
  save(f.k);toast('시각을 고쳤어요');setTimeout(redraw110,0)},true);

/* ---- 절약 카드 자동 체크 (사용자 12/3 선택: 자동 체크하되 점수는 0) ----
   '안 먹었어요·안 샀어요'(참음 확정)로 정할 때 금액이 적혀 있고 이름에 절약·아낌이 든 좋은 카드가 있으면 그 카드를 같이 기록함 — XP·골드·컨디션 0(보상은 기존 '참았다' 카드 한 번만, 중복 보상 없음).
   기록 id는 `x.sid`(되돌리기·지우기 때 같이 지움). 카드가 없으면 아무것도 안 함. */
const savCard=()=>C.actions.find(a=>a&&a.type==='good'&&!a.doneAt&&/절약|아꼈|아낌/.test(a.name||'')&&!/참았/.test(a.name||''))||null;
hold110=(function(prev){return function(id){
  const f0=find110(id),was=f0&&f0.x.s;const r=prev.apply(this,arguments);
  try{const f=find110(id);if(f&&f.x.s==='h'&&was!=='h'&&f.x.a>0&&!f.x.sid&&guard()){const a=savCard();
      if(a){const d=today(),e=actEntry(a,{});e.xp=0;e.gold=0;e.cond=0;e.id=uid();e.note='아낀 약 '+won110(f.x.a)+' · '+IK110[f.x.k][0]+' '+f.x.n;e.imp110=f.x.id;
        commit(()=>{applyEntry(d,e);f.x.sid=e.id},[d.date,f.k]);toast('💰 ‘'+a.name+'’도 같이 기록했어요 (점수 없이)')}}}catch(e){console.error(e)}
  return r}})(hold110);
undo110=(function(prev){return function(id){
  try{const f=find110(id);if(f&&f.x.sid){const k=f.x.hk||f.k;try{removeEntry(k,f.x.sid)}catch(e){console.error(e)}delete f.x.sid}}catch(e){console.error(e)}
  return prev.apply(this,arguments)}})(undo110);
})();
