/* v13.75 (w195): 끝낸 루틴 블록 · 홈 '오늘' 정렬 고르기 (사용자 12/5 "eos 루틴 완주했는데 또 시간표 블록에서 사라졌어" · "홈화면 오늘 칸에서도 정렬이 가능하게, 보통은 시간순")
   ① 끝낸 루틴 블록: 끝낸 블록(doneBlk77)은 '그날 e.tid가 그 할 일인 기록'만 그림 → 루틴은 기록이 단계(e.tid=단계 할 일)와 완주 보너스(kind 'routine', e.rid)로만
      남고 머리(t.rid)엔 기록이 없어서, 단계를 하면 머리가 다음 회차로 넘어가며(w73 rtPart73·완주) 그날 블록이 통째로 사라졌음.
      → doneBlk77 맨 바깥 감쌈: 그날 그 루틴의 완주 기록이나 단계 기록이 있고 머리가 그날 차례가 아니면(넘어갔으면) ✓ 블록.
        자리 = 기록의 ct105(끌어 옮긴 시각) › 이 날만 옮긴 시각(t.tx83) › 그날 프리셋 시각(ptime123) › 머리 시각. 길이 = 그날 단계 분 합(rtMin83).
      → 끌어 옮기기(done105)는 그 루틴의 완주 기록에 ct105를 적음(entOf105 감쌈). ✓ 풀기는 단계마다라 안내만(w129 unDone129).
   ② 홈 '오늘' 정렬: 제목 줄 `⇅` 칩 → 시간순(기본) · 지난 것 먼저(예전 방식) · 중요도 · 직접 순서(할 일 화면 '직접(끌기)'와 같은 t.order). `C.ui.htSort`.
      시간순 = 시각 있는 일을 이른 시각부터(지난 날 일도 그 시각 자리), 시각 없는 일은 뒤에 — 지난 것 먼저 · 중요도 · 직접 순서.
      시각은 목록 줄이 보이는 그날 시각: 루틴은 이 날만 시각 › 그날 프리셋 시각, 다른 일은 tm106(정한 날 자리·놓은 관리 포함). */
(function(){
/* ---------- ① 끝낸 루틴 블록 ---------- */
const rtEnt195=(k,r,h)=>{const es=(DAYS[k]&&DAYS[k].entries)||[];
  return es.filter(x=>x.kind==='routine'&&x.rid===r.id).pop()||es.filter(x=>{const t=x.tid&&TASKS[x.tid];return t&&t.parent===h.id}).pop()||null};
function rtTime195(r,h,k){return (h.tx83&&h.tx83.d===k&&h.tx83.m)||(typeof ptime123==='function'&&ptime123(r,k))||h.time||''}
window.rtTime195=rtTime195;
doneBlk77=(function(prev){return function(k){const out=prev.apply(this,arguments);
  try{const seen=new Set(out.map(o=>o.t&&o.t.id));
    (C.routines||[]).forEach(r=>{const h=rtH62(r,false);if(!h||h.status!==0||seen.has(h.id)||h.due===k||!(h.rep&&h.rep.f))return;
      const e=rtEnt195(k,r,h);if(!e)return;
      const tm=(e.kind==='routine'&&e.ct105)||rtTime195(r,h,k);if(!tm)return;
      let dur=0;try{dur=rtMin83(r,k)}catch(x){}
      seen.add(h.id);out.push({t:Object.assign({},h,{time:tm,dur:dur||h.dur||30,rt195:1}),e:e.kind==='routine'?e:{t:e.t},once:false})})}catch(x){console.error(x)}
  return out}})(doneBlk77);
if(typeof entOf105==='function')entOf105=(function(prev){return function(k,tid){const e=prev.apply(this,arguments);if(e)return e;
  try{const h=TASKS[tid];if(h&&h.rid){const es=(DAYS[k]&&DAYS[k].entries)||[];return es.filter(x=>x.kind==='routine'&&x.rid===h.rid).pop()||null}}catch(x){console.error(x)}
  return null}})(entOf105);

/* ---------- ② 홈 '오늘' 정렬 ---------- */
try{if(Array.isArray(UIKEEP61)&&!UIKEEP61.includes('htSort'))UIKEEP61.push('htSort')}catch(e){}
const HS195=[['time','시간순','시간'],['late','지난 것 먼저','지난 것'],['prio','중요도순','중요도'],['manual','직접 순서','직접']];
const hsOf=()=>{const v=(C.ui||{}).htSort;return HS195.some(x=>x[0]===v)?v:'time'};
function tmOf195(t,td){try{if(t.rid){const r=(C.routines||[]).find(x=>x.id===t.rid);if(r)return rtTime195(r,t,td)}return tm106(t,td)||''}catch(e){return t.time||''}}
const old195=(td)=>(a,b)=>{const ta=a.time||'99',tb=b.time||'99';return (a.due<td?0:1)-(b.due<td?0:1)||ta.localeCompare(tb)||(b.prio||0)-(a.prio||0)};
htCmp=function(td){const m=hsOf();if(m==='late')return old195(td);
  const tm=t=>tmOf195(t,td)||'99:99',ld=t=>t.due<td?0:1,pr=(a,b)=>(b.prio||0)-(a.prio||0),od=(a,b)=>(a.order||0)-(b.order||0);
  if(m==='prio')return (a,b)=>pr(a,b)||tm(a).localeCompare(tm(b))||ld(a)-ld(b)||od(a,b);
  if(m==='manual')return (a,b)=>od(a,b)||tm(a).localeCompare(tm(b));
  return (a,b)=>tm(a).localeCompare(tm(b))||ld(a)-ld(b)||pr(a,b)||od(a,b)};
function chip195(){const tt=document.querySelector('.htoday .ptitle');if(!tt)return;const row=tt.querySelector('.row')||tt;
  let b=tt.querySelector('[data-hs195]');
  if(!b){b=document.createElement('button');b.type='button';b.className='chipbtn hs195';b.setAttribute('data-hs195','1');
    const at=row.querySelector('[data-open93]')||row.querySelector('a')||null;row.insertBefore(b,at)}
  const m=HS195.find(x=>x[0]===hsOf());b.textContent='⇅ '+m[2];b.title='오늘 정렬: '+m[1]+' (눌러서 바꾸기)';b.setAttribute('aria-label','오늘 정렬 바꾸기 · 지금 '+m[1])}
renderHomeV5=(function(prev){return function(){const r=prev.apply(this,arguments);try{chip195()}catch(e){console.error(e)}return r}})(renderHomeV5);
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-hs195]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  const rc=b.getBoundingClientRect(),cur=hsOf();
  menu61(rc.left,rc.bottom+4,'⇅ 오늘 정렬',HS195.map(([v,l])=>({l:(v===cur?'✓ ':'')+l+(v==='manual'?' <span class="tiny muted">(할 일 화면에서 끌어 정한 순서)</span>':v==='time'?' <span class="tiny muted">(시각 없는 일은 뒤)</span>':''),
    f:()=>{C.ui.htSort=v;save('config');try{renderHomeV5()}catch(x){render()}}})))},true);
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['⇅ 홈 오늘 정렬','홈 → 오늘 칸 제목 줄 ⇅ 칩','시간순(기본 — 시각 있는 일을 이른 시각부터, 시각 없는 일은 뒤) · 지난 것 먼저 · 중요도순 · 직접 순서(할 일 화면에서 끌어 정한 순서) 중에서 골라요.']])}})(F67);
})();
