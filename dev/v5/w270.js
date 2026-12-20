/* v13.232 (w270): 주 N회 할 일의 시간표 종일 칸 '· 마감 n/N' 블록(마감일 표시)도 그 날짜로 🚫 안/못 함 — 사용자 12/20 "내일 것도 갑자기 떴어. 지울 수가 없네. 내일은 외근이라 할 시간이 없는데"
   (마감 t.due가 내일로 잡힌 주 N회: 블록 우클릭 `오늘 안/못 함`은 '오늘'만 다뤄서 내일 블록은 그대로였음).
   누른 블록의 날짜 k로: skip61에 k 넣고, 마감이 그 날이면 그 주 끝(일요일)으로 옮김(이미 일요일이면 다음 주 마감으로). 주 횟수·☠·점수 그대로, 되돌리기 알림. 오늘·지난 마감·오늘 자리는 예전 그대로. */
let DK270=null,CK270=null;
function dkOf270(e){DK270=null;
  try{const el=e.target.closest&&e.target.closest('.blk[data-ctask]:not(.done),.cchip[data-ctask]:not(.done)');if(!el||el.classList.contains('bar83'))return;
    const t=TASKS[el.dataset.ctask];if(!t||!wx91(t))return;const k=srcDate91(el);if(k)DK270={id:t.id,k}}catch(x){}}
addEventListener('pointerdown',dkOf270,true);addEventListener('contextmenu',dkOf270,true);
taskMenu61=(function(prev){return function(t,x,y){const s=DK270;DK270=null;CK270=(s&&t&&s.id===t.id)?s:null;
  try{return prev.apply(this,arguments)}finally{CK270=null}}})(taskMenu61);
function skipDay270(t,k){
  const td=midKey68();
  if(!t||k<=td||(t.sl91&&t.sl91[k]!==undefined)||!(t.due&&t.due>td)){return skipToday61(t)}
  const old={due:t.due,sk:(t.skip61||[]).slice()},ws=weekStart(k),we=addDays(ws,6);
  t.skip61=[...new Set([...old.sk.filter(d=>d>=addDays(td,-14)),k])];
  if(t.due===k)t.due=k<we?we:nextDue(t.rep,k);
  delete t.skull;saveTask(t);save('config');ui.calKeepScroll=true;render();
  const N=+t.rep.n||3,n=wkCnt91(t,ws);
  toastAct(`'${t.title}' ${fmtD(k)}(${wdOf(k)}) 안/못 함 (그 날 마감 블록이 사라져요${t.due!==old.due?' · 마감은 '+fmtD(t.due)+'로':''} · 이번 주 ${n}/${N} 그대로 · ☠ 없음)`,'되돌리기',()=>{t.due=old.due;if(old.sk.length)t.skip61=old.sk;else delete t.skip61;saveTask(t);save('config');render()},8000)}
window.skipDay270=skipDay270;
menu61=(function(prev){return function(x,y,title,items){
  try{const m=CK270;if(m&&Array.isArray(items)){const t=TASKS[m.id],k=m.k;
    if(t&&wx91(t)&&k>midKey68()&&!(t.sl91&&t.sl91[k]!==undefined)){
      const L=it=>it&&typeof it==='object'?String(it.l||''):'',lab=`${esc(fmtD(k))}(${esc(wdOf(k))})`;
      const sk={l:`🚫 ${lab} 안/못 함 <small class="muted">그 날 블록만 사라져요 · ☠ 없음</small>`,f:()=>skipDay270(t,k)};
      const i=items.findIndex(it=>/^(🚫 오늘 안\/못 함|⏭ 오늘은 건너뛰기)/.test(L(it)));
      items=i>=0?items.slice(0,i).concat([sk],items.slice(i+1)):[sk].concat(items)}}}catch(e){console.error(e)}
  return prev.call(this,x,y,title,items)}})(menu61);
