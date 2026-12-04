/* ================= v13.66 (w182): 12/4 사용자 답 반영 — 옵션 용기 · 하루 합계(📏) · 카드 정리 한 번 =================
   ① 옵션 용기 o.brave(용기 크기 id): 그 옵션으로 기록하면 사후 용기와 같은 모양(e.brave·e.pts·e.bz82, 점수는 원래와 용기 크기 중 큰 쪽).
      e.bv82는 안 붙임(옵션 자체가 용기라 '나중에 붙임'이 아님). 카드 합치기(w151 optsOf)가 용기 카드의 좋음 옵션에 o.brave를 옮겨 줌.
      편집: 세부 옵션 줄 `기준` → 팝오버 맨 아래 ⚔ 줄(용기 아님 · 크기들). 용기 옵션은 `기준` 글자 뒤에 ⚔.
   ② 하루 합계 a.sum182(📏 양 카드): 같은 날 같은 카드를 또 적으면 앞 기록과 합쳐 한 줄(양 = 합계, 옵션·점수 = 합계 범위로 다시).
      applyEntry 맨 바깥 감쌈 — 새 기록(id 없음)만. 앞 기록은 e.prev182에 사본을 두고, 합친 줄을 되돌리면(removeEntry) 앞 기록이 돌아옴.
      편집: `기준` → 📏 양 팝오버에 ☐ 하루 합계로 판정. 피드·쇼츠 카드(이름에 피드+쇼츠, 📏)는 한 번짜리 C.mig182가 켬(사용자 12/4).
   ③ 한 번짜리 C.mig182 카드 정리(사용자 12/4 '예'): 미뤄 온 연락(용기) → 연락 답장에 합침(옵션에 용기) · 선풍기 청소 → 집 청소에 합침 ·
      팟캐스트 작업 → 생활 영역. 이미 됐거나 카드가 없으면 건너뜀. 새 카드가 생기는 합치기는 정해진 id(여러 기기 동시 실행 대비). */
(function(){
const byId=id=>(C.actions||[]).find(a=>a&&a.id===id);
const live=a=>a&&!a.doneAt&&!a.mg;
const nmx=s=>String(s||'').replace(/\s+/g,'');

/* ---------- ① 옵션 용기 ---------- */
function optOf(e){const a=e&&byId(e.aid);return a&&e.vid?(a.opts||[]).find(o=>o&&o.id===e.vid):null}
actEntry=(function(prev){return function(a,o){const e=prev.apply(this,arguments);
  try{if(e&&e.kind==='act'&&e.type==='good'&&!e.brave&&e.vid){const v=(a&&(a.opts||[]).find(x=>x&&x.id===e.vid))||optOf(e);
    if(v&&v.brave){const s=bz82(v.brave);if(s){e.xp=Math.max(+e.xp||0,+s.xp||0);e.gold=Math.max(+e.gold||0,+s.gold||0);e.brave=1;e.pts=+s.pts||1;e.bz82=s.id;e.ob182=1}}}}catch(x){console.error(x)}
  return e}})(actEntry);

/* ---------- ② 하루 합계 ---------- */
let MERGING=false;
applyEntry=(function(prev){return function(day,e){
  try{if(!MERGING&&e&&!e.id&&e.kind==='act'&&e.q152!=null&&day&&Array.isArray(day.entries)){const a=byId(e.aid);
    if(a&&a.sum182){const ids=typeof mgIds151==='function'?mgIds151(a):new Set([a.id]);
      const olds=day.entries.filter(x=>x&&x.kind==='act'&&ids.has(x.aid)&&x.q152!=null);
      if(olds.length){const tot=Math.round((olds.reduce((s,x)=>s+(+x.q152||0),0)+(+e.q152||0))*100)/100;
        const ne=actEntry(a,{q152:tot,date:day.date,exceptId:olds[0].id});
        if(ne){MERGING=true;try{olds.forEach(x=>unapplyEntry(day,x))}finally{MERGING=false}
          const pv=[];olds.forEach(x=>{if(x.prev182)pv.push(...x.prev182);else{const c=clone(x);delete c.prev182;pv.push(c)}});
          Object.keys(e).forEach(k=>{if(k!=='t'&&k!=='ar2s')delete e[k]});Object.assign(e,ne,{sum182:pv.length+1,prev182:pv});
          const u=(a.unit152||'').trim(),nm=(String(ne.name||'').split(' · ')[1])||'';
          setTimeout(()=>{try{toast(`📏 오늘 ${a.name} 합계 ${tot}${u} (${pv.length+1}번)${nm?' → '+nm:''}`)}catch(_){}},400)}}}}}catch(x){console.error(x)}
  return prev.apply(this,arguments)}})(applyEntry);
removeEntry=(function(prev){return function(date,id){const d=DAYS[date],e=d&&(d.entries||[]).find(x=>x&&x.id===id);
  const pv=e&&Array.isArray(e.prev182)?clone(e.prev182):null;const r=prev.apply(this,arguments);
  try{const d2=DAYS[date];if(pv&&pv.length&&d2&&!(d2.entries||[]).some(x=>x&&x.id===id)){const keep=ui.off;ui.off=Math.max(0,diffDays(dateKey(),date));
    MERGING=true;try{commit(()=>{pv.slice().reverse().forEach(x=>{if(!d2.entries.some(y=>y&&y.id===x.id))applyEntry(d2,x)})},[date])}finally{MERGING=false;ui.off=keep}
    render();setTimeout(()=>{try{toast(`마지막에 더한 것만 빼고 앞 기록 ${pv.length}개는 되살렸어요`)}catch(_){}},500)}}catch(x){console.error(x)}
  return r}})(removeEntry);

/* ---------- 편집: `기준` 팝오버에 ⚔ 용기 줄 · 📏 하루 합계 ---------- */
function curA182(){const S=sheetCtx;return S&&S.aedit&&byId(S.aedit)}
function deco(){const sc=document.getElementById('sheetC');const a=curA182();if(!sc||!a)return;
  sc.querySelectorAll('[data-cr150]').forEach(b=>{const o=(a.opts||[])[+b.dataset.cr150];const on=!!(o&&o.brave);
    if(on&&!b.querySelector('.bv182'))b.insertAdjacentHTML('beforeend','<span class="bv182" aria-label="용기 옵션"> ⚔</span>');
    else if(!on){const x=b.querySelector('.bv182');if(x)x.remove()}});
  sc.querySelectorAll('[data-cr150p]').forEach(p=>{const i=+p.dataset.cr150p,o=(a.opts||[])[i];if(!o)return;
    const good=(typeof vt149==='function'?vt149(a,o):a.type)!=='bad';
    const bh=good?`<span class="row150 ob182r"><span class="tiny muted">⚔ 이 옵션은 용기</span> ${[['','아님'],...(C.courageSizes||[]).map(z=>[z.id,z.name])].map(([k,l])=>`<button type="button" class="chipbtn" data-ob182="${i}:${esc(k)}" aria-pressed="${(o.brave||'')===k}">${esc(l)}</button>`).join('')}</span>`:'';
    const qm=!!p.querySelector('[data-cr150f$=":lo"]');
    const sh=qm?`<label class="row150 sm182r tiny"><input type="checkbox" data-sm182="1" ${a.sum182?'checked':''}> 하루 합계로 판정 <span class="muted">— 같은 날 또 적으면 앞 기록과 합쳐 한 줄(예: 20분 + 50분 = 70분 → 1~2시간)</span></label>`:'';
    const ob=p.querySelector('.ob182r'),sm=p.querySelector('.sm182r');
    if(ob)ob.remove();if(sm)sm.remove();p.insertAdjacentHTML('beforeend',sh+bh)})}
let T182=0;new MutationObserver(()=>{if(T182)return;T182=setTimeout(()=>{T182=0;try{const sc=document.getElementById('sheetC');if(sc&&sc.querySelector('[data-cr150p]:not([data-d182]),[data-cr150]:not([data-d182])')){deco();sc.querySelectorAll('[data-cr150p],[data-cr150]').forEach(x=>x.setAttribute('data-d182','1'))}}catch(e){console.error(e)}},30)})
  .observe(document.documentElement,{childList:true,subtree:true});
addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-ob182]');if(!t)return;e.preventDefault();e.stopPropagation();
  const a=curA182();if(!a)return;const [is,k]=String(t.dataset.ob182).split(':'),o=(a.opts||[])[+is];if(!o)return;
  if(k)o.brave=k;else delete o.brave;save('config');deco();toast(k?`⚔ '${o.name}'은 용기 옵션 — 이 옵션으로 적으면 용기 기록`:`'${o.name}' 용기 표시를 뺐어요`)},true);
addEventListener('change',e=>{const t=e.target;if(!t||!t.dataset||t.dataset.sm182==null)return;e.stopPropagation();const a=curA182();if(!a)return;
  if(t.checked)a.sum182=1;else delete a.sum182;save('config');toast(t.checked?'📏 하루 합계로 판정해요':'📏 기록마다 따로 판정해요')},true);

/* ---------- ③ 한 번짜리 카드 정리 ---------- */
function find(re,f){return (C.actions||[]).filter(a=>live(a)&&re.test(nmx(a.name))&&(!f||f(a)))}
function mig(){if(!C||C.mig182||!ready72()||!Array.isArray(C.actions))return;
  C.mig182={at:gk76(),d:[]};const D=C.mig182.d,mg=window.doMerge151;
  try{   // 피드·쇼츠 하루 합계
    find(/피드/,a=>/쇼츠/.test(a.name)&&typeof anyQ152==='function'&&anyQ152(a)).forEach(a=>{if(!a.sum182){a.sum182=1;D.push('sum:'+a.name)}})}catch(e){console.error(e)}
  try{   // 미뤄 온 연락(용기) → 연락 답장
    const ss=find(/미뤄온연락/),t=find(/^연락답장$/)[0],bv=(ss.find(x=>x.brave)||{}).brave||'m';
    if(ss.length&&t&&mg){const T=mg(t.id,ss.map(x=>x.id),t.name,t.area,'mg182ct');if(T){D.push('mg:'+ss[0].name+'→'+T.name);
      (T.opts||[]).forEach(o=>{if(/미뤄\s*온\s*연락/.test(o.name)&&!o.brave&&o.tp!=='bad')o.brave=bv})}}}catch(e){console.error(e)}
  try{   // 선풍기 청소 → 집 청소
    const ss=find(/선풍기청소/),t=find(/^집청소$/)[0];
    if(ss.length&&t&&mg){const T=mg(t.id,ss.map(x=>x.id),t.name,t.area,'mg182fn');if(T)D.push('mg:'+ss[0].name+'→'+T.name)}}catch(e){console.error(e)}
  try{   // 팟캐스트 작업 → 생활
    const L=(C.areas||[]).find(x=>x.id==='life'||x.name==='생활'),as=L?find(/팟캐스트작업/,a=>a.area!==L.id):[];
    as.forEach(a=>{a.area=L.id});if(as.length)D.push('area:'+as[0].name)}catch(e){console.error(e)}
  save('config');
  if(D.length)setTimeout(()=>{try{toast(`🧹 카드 정리 ${D.length}건(12/4 답대로): `+D.map(x=>x.split(':')[1]).join(' · '))}catch(_){}},1500);
  return D.length}
render=(function(prev){return function(){let n=0;try{if(typeof tOK64!=='function'||tOK64())n=mig()}catch(e){console.error(e)}return prev.apply(this,arguments)}})(render);
window.mig182=mig;

F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['⚔ 옵션 용기','편집 → 행동/습관 → 카드 이름 → 세부 옵션 → 옵션 줄 `기준` → 맨 아래 ⚔ 이 옵션은 용기','카드 전체가 아니라 옵션 하나만 용기로 정할 수 있어요(예: 연락 답장 · 미뤄 온 연락). 그 옵션으로 적으면 용기 기록이 되고 점수는 원래 점수와 용기 크기 점수 중 큰 쪽.',()=>{location.hash='#edit'},'용기 옵션'],
  ['📏 하루 합계로 판정','편집 → 행동/습관 → 📏 양 카드 → 세부 옵션 → `기준` → 📏 양 → ☐ 하루 합계로 판정','막간마다 조금씩 적어도 같은 날 기록이 한 줄로 합쳐지고, 합계 양으로 옵션·점수를 다시 골라요(예: 피드·쇼츠 20분 + 50분 = 70분 → 1~2시간). 합친 줄을 되돌리면 마지막에 더한 것만 빠져요.',()=>{location.hash='#edit'},'막간 누적 피드 쇼츠']])}})(F67);
})();
