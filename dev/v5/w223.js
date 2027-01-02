/* ================= v13.129 (w223): 홈 '오늘' 칸에서 다른 날 할 일 보기 — 칩 오늘 | 내일 n | 모레 n | 📅 날짜 (사용자 12/10 B 선택) ================= */
(function(){
const sel=()=>{const d=ui.hDay223;return d&&d>dateKey()?d:null};
window.HDAY223=sel;
const dayTasks=d=>openTasks().filter(t=>!(typeof wx91==='function'&&wx91(t)&&(t.skip61||[]).includes(d))).filter(t=>t.due===d||(typeof span71==='function'&&span71(t)&&t.due<=d&&d<=t.end71)).sort(htCmp(dateKey()));
function bar223(){const q=$('hQuest');if(!q)return;let el=$('hDay223');
  if(!el){el=document.createElement('div');el.id='hDay223';el.className='hd223';q.before(el)}
  const td=dateKey(),d=sel(),t1=addDays(td,1),t2=addDays(td,2),n=k=>{const c=dayTasks(k).length;return c?` <b>${c}</b>`:''};
  const cp=(k,l,on)=>`<button type="button" class="chipbtn" data-hd223="${k}" aria-pressed="${!!on}">${l}</button>`;
  const other=d&&d!==t1&&d!==t2;
  el.innerHTML=cp('0','오늘',!d)+cp(t1,'내일'+n(t1),d===t1)+cp(t2,'모레'+n(t2),d===t2)
    +cp('pick',other?`📅 ${esc(fmtD(d))}${n(d)}`:'📅 날짜',other)}
function body223(){const d=sel(),q=$('hQuest'),inp=$('htAdd');
  if(inp){if(!inp.dataset.ph223)inp.dataset.ph223=inp.placeholder;inp.placeholder=d?`${fmtD(d)}에 할 일 추가 (3시 30분 #퀵…)`:inp.dataset.ph223}
  if(q)q.style.display=d?'none':'';
  const qc=$('qc204');if(qc)qc.style.display=d?'none':'';
  const h=document.querySelector('.htoday .ptitle h2');if(h){const td=dateKey();h.textContent=!d?'오늘':d===addDays(td,1)?'내일':d===addDays(td,2)?'모레':fmtD(d)}
  if(!d)return;
  const list=dayTasks(d);
  $('htCount').textContent=list.length?list.length+'개':'';
  $('htList').innerHTML=(list.map(t=>taskRow(t,{compact:true})).join('')||`<div class="empty">${esc(dueLabel(d))}에는 아직 할 일이 없어요.</div>`)
    +`<div class="tiny muted" style="margin-top:6px">📅 ${esc(dueLabel(d))} 할 일 · 오늘로 돌아가려면 위 <b>오늘</b> 칩</div>`}
renderHomeV5=(function(prev){return function(){const r=prev.apply(this,arguments);try{bar223();body223()}catch(e){console.error(e)}return r}})(renderHomeV5);
function go(d){ui.hDay223=d&&d>dateKey()?d:null;if(ui.msel)ui.msel.clear();ui.mselLast=null;renderHomeV5();try{drawMsel()}catch(e){}}
addEventListener('click',e=>{
  const g=e.target.closest&&e.target.closest('[data-hd223go]');
  if(g){e.preventDefault();e.stopImmediatePropagation();const v=($('hd223p')||{}).value;closeMenu61();if(v)go(v);return}
  const b=e.target.closest&&e.target.closest('[data-hd223]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  const k=b.dataset.hd223;
  if(k==='0'){go(null);return}
  if(k==='pick'){const r=b.getBoundingClientRect();menu61At(Math.max(8,Math.min(r.left,innerWidth-250)),r.bottom+4,`<div class="m61h">📅 날짜 고르기</div><div class="m61f"><input type="date" id="hd223p" min="${dateKey()}" value="${sel()||addDays(dateKey(),3)}"><button class="btn sm" data-hd223go="1">보기</button></div>`);return}
  go(k)},true);
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['📅 홈 오늘 칸에서 다른 날 보기','홈 → 오늘 칸 위 칩 줄 오늘 | 내일 | 모레 | 📅 날짜','칩을 누르면 그날 할 일만 보여요(칩 옆 숫자는 그날 개수). 그 상태에서 ○로 미리 끝내거나 ☑ 여러 개로 옮길 수 있고, 위에서 할 일을 추가하면 그 날짜로 들어가요. 오늘 칩을 누르면 원래 오늘 칸으로 돌아와요(앱을 다시 열어도 오늘).']])}})(F67);
})();
