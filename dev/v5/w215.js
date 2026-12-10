/* v13.115 (w215): 🍅 쌓여 있는 뽀모도로 중복 기록 점검·정리 (사용자 12/10 — 지난 화요일(12/8) 중복 점검·기록 정리, 오류는 개선)
   배경: v13.112가 '이미 끝난 타이머를 옛 사본이 또 끝내던' 원인을 막았지만, 그 전에 쌓인 중복은 그대로였음.
   뽀모도로 줄(`C.pomo88.log`, f:1=꽉 채움)은 v13.91부터 시작 시각 `a`, v13.96부터 걸린 시간 `fw`(초)가 남음 → 아래로 중복을 가림:
   ① 같은 타이머 — 줄마다 '타이머를 처음 시작한 시각' = 끝 시각 − fw 를 구하면, 옛 사본이 같은 타이머를 또 끝낸 줄은 시작 시각이 똑같음(2분 안) → 가장 먼저 끝난 줄만 진짜, 나머지는 중복(기본 선택)
   ② 겹침 — 타이머는 한 번에 하나라 [시작, 시작+길이]가 70% 넘게 겹치는 줄은 하나만 진짜(로그 순서가 앞인 쪽을 남김, 기본 선택)
   ③ 오래 멈춘 뒤 끝남 — 걸린 시간이 길이보다 90분 넘게 긺: 중복인지 그냥 오래 쉬었는지 모르니 알려만 줌(기본 선택 아님)
   정리 = 그 줄 + 같이 생긴 🔮 구슬 기록·🃏 카드 기록(노트 `🍅 종류 n분`·시작 시각 ±1분)을 `removeEntry`로 지움(XP·골드·구슬 되돌림). 할 일 ✓ 기록은 안 건드림(여러 타임이 한 블록으로 이어져 있어서).
   백업: 지운 줄·기록을 `C.pomo88.fix214`(최근 5번)에 그대로 남기고, 창에서 `↩ 되돌리기`(줄·구슬·카드를 다시 넣음)·`📋 백업 복사`(JSON). 새 저장 키는 C.pomo88 안이라 normConfig에 안 잘림. */
(function(){
const tmin=s=>{const r=/^(\d{1,2}):(\d{2})$/.exec(s||'');return r?(+r[1])*60+(+r[2]):null};
const hmOf=m=>{m=((m%1440)+1440)%1440;return ('0'+Math.floor(m/60)).slice(-2)+':'+('0'+(m%60)).slice(-2)};
function absMin(d,a){const t=tmin(a);if(t==null||!/^\d{4}-\d{2}-\d{2}$/.test(d||''))return null;
  const [y,m,dd]=d.split('-').map(Number);return Date.UTC(y,m-1,dd)/60000+t+(t<(C.dayStart||0)*60?1440:0)}
const dowTxt=d=>{try{return '일월화수목금토'[new Date(d+'T00:00:00Z').getUTCDay()]}catch(e){return ''}};
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let SCAN=null,SEL=new Set(),NOTE='';

function scan214(){
  const c=pset88(),all=c.log||[],rows=all.filter(r=>r&&r.f===1&&r.k&&r.s>0).map((r,i)=>{
    const st=absMin(r.d,r.a),dur=r.s/60,end=st==null?null:st+dur,imp=(end!=null&&r.fw>0)?end-r.fw/60:null;
    return {r,pos:all.indexOf(r),st,dur,end,imp}});
  const sus=new Map(); // row → {why,keep,kind}
  // ① 같은 타이머(시작 시각이 같음)
  const A=rows.filter(x=>x.imp!=null).sort((a,b)=>a.imp-b.imp);
  for(let i=0;i<A.length;){let j=i+1;while(j<A.length&&A[j].imp-A[j-1].imp<=2)j++;
    const g=A.slice(i,j);if(g.length>1){const keep=g.slice().sort((a,b)=>a.end-b.end||a.pos-b.pos)[0];
      g.forEach(x=>{if(x!==keep)sus.set(x.r,{kind:'A',keep:keep,why:`같은 타이머(${hmOf(Math.round(keep.imp))} 시작)가 ${g.length}번 기록됨 · 진짜는 ${hmOf(Math.round(keep.st))} 시작 기록`,on:true})})}
    i=j}
  // ② 겹침
  const B=rows.filter(x=>x.st!=null).sort((a,b)=>a.st-b.st||a.pos-b.pos);
  for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length&&B[j].st<B[i].end;j++){
    const a=B[i],b=B[j],ov=Math.min(a.end,b.end)-Math.max(a.st,b.st);
    if(ov>=3&&ov>=0.7*Math.min(a.dur,b.dur)){const later=a.pos>b.pos?a:b,first=later===a?b:a;
      if(!sus.has(later.r)&&!sus.has(first.r))sus.set(later.r,{kind:'B',keep:first,why:`${hmOf(Math.round(first.st))}~${hmOf(Math.round(first.end))} 기록과 시간이 겹침(타이머는 한 번에 하나)`,on:true})}}
  // ③ 오래 멈췄다 끝남(알림만)
  rows.forEach(x=>{if(!sus.has(x.r)&&x.r.fw&&x.r.fw-x.r.s>90*60)
    sus.set(x.r,{kind:'C',why:`걸린 시간 ${Math.round(x.r.fw/60)}분(집중 ${Math.round(x.r.s/60)}분) — 오래 쉬었다 끝났는지, 옛 기기가 늦게 끝낸 건지 몰라서 직접 골라 주세요`,on:false})});
  // 연결된 구슬·카드 기록 찾기(여러 줄이 같은 기록을 못 가져가게 하나씩)
  const claimed=new Set(),out=[];
  rows.filter(x=>sus.has(x.r)).sort((a,b)=>(b.r.d>a.r.d)-(b.r.d<a.r.d)||(b.st||0)-(a.st||0)).forEach(x=>{const r=x.r,s=sus.get(r),day=DAYS[r.d],w=Math.round(r.s/60),note='🍅 '+r.k+' '+w+'분';
    const near=e=>!r.a||e.st==null||Math.abs((tmin(e.st)||0)-(tmin(r.a)||0))<=1||Math.abs(Math.abs((tmin(e.st)||0)-(tmin(r.a)||0))-1440)<=1;
    const pick=f=>((day&&day.entries)||[]).find(e=>e&&!claimed.has(e.id)&&e.note===note&&f(e)&&near(e));
    const ej=pick(e=>e.kind==='jar'),ec=r.cid?pick(e=>e.aid===r.cid&&e.kind!=='jar'):null;
    [ej,ec].forEach(e=>e&&claimed.add(e.id));
    out.push({r,why:s.why,kind:s.kind,on:s.on,date:r.d,a:r.a||'',w,ents:[ej,ec].filter(Boolean),xp:[ej,ec].reduce((n,e)=>n+((e&&e.xp)||0),0),gold:[ej,ec].reduce((n,e)=>n+((e&&e.gold)||0),0)})});
  const days={};rows.forEach(x=>{days[x.r.d]=(days[x.r.d]||0)+1});
  return {items:out,days,total:rows.length}}

function linked215(r){ // 한 줄에 딸린 🔮 구슬·🃏 카드 기록(노트·시작 시각 ±1분)
  const day=DAYS[r.d],w=Math.round(r.s/60),note='🍅 '+r.k+' '+w+'분';
  const near=e=>!r.a||e.st==null||Math.abs((tmin(e.st)||0)-(tmin(r.a)||0))<=1||Math.abs(Math.abs((tmin(e.st)||0)-(tmin(r.a)||0))-1440)<=1;
  const pick=f=>((day&&day.entries)||[]).find(e=>e&&e.note===note&&f(e)&&near(e));
  return [pick(e=>e.kind==='jar'),r.cid?pick(e=>e.aid===r.cid&&e.kind!=='jar'):null].filter(Boolean)}
window.linked215=linked215;
function foot214(){const S=SCAN,nSel=S.items.filter(x=>SEL.has(x.r.id)).length;
  const sum=S.items.filter(x=>SEL.has(x.r.id)).reduce((o,x)=>{o.m+=x.ents.filter(e=>e.kind==='jar').length;o.c+=x.ents.filter(e=>e.kind!=='jar').length;o.xp+=x.xp;o.g+=x.gold;return o},{m:0,c:0,xp:0,g:0});
  return `<div class="row" style="gap:6px;margin-top:6px"><button type="button" class="btn go" data-p214="run" ${nSel?'':'disabled'}>선택한 ${nSel}타임 정리하기</button><button type="button" class="btn ghost sm" data-p214="all">모두 선택</button><button type="button" class="btn ghost sm" data-p214="none">선택 해제</button></div>
    ${nSel?`<p class="tiny muted" style="margin:6px 0 0">지우는 것: 뽀모도로 ${nSel}줄 · 구슬 ${sum.m} · 카드 ${sum.c}${sum.xp?` · −${sum.xp} XP`:''}${sum.g?` · −${sum.g}G`:''} · 백업이 남아서 되돌릴 수 있어요</p>`:''}`}
function foot2214(){const f=document.querySelector('#sheetC .f214');if(f)f.innerHTML=foot214()}
function ui214(){
  const c=pset88(),S=SCAN,fix=(c.fix214||[]);
  const byD={};S.items.forEach(x=>{(byD[x.date]=byD[x.date]||[]).push(x)});
  const ds=Object.keys(byD).sort().reverse();
  const list=ds.map(d=>`<p class="tiny" style="margin:10px 0 2px"><b>${d.slice(5).replace('-','/')} (${dowTxt(d)})</b> · 완료 ${S.days[d]||0}타임 중 의심 ${byD[d].length}타임</p>
    <ul class="p88ul" style="list-style:none;padding:0;margin:0;display:grid;gap:6px">${byD[d].map(x=>`<li style="display:block"><label style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" data-p214c="${esc2(x.r.id)}" ${SEL.has(x.r.id)?'checked':''} style="width:auto;margin-top:3px">
      <span><b>${esc2(x.r.k)} ${x.w}분</b>${x.a?' · '+x.a+' 시작':''}${x.kind==='C'?' ⏳':x.kind==='B'?' ⛓':' 🔁'}<br><span class="tiny muted">${esc2(x.why)}${x.ents.length?` · 같이 지울 것: ${x.ents.some(e=>e.kind==='jar')?'🔮 구슬 ':''}${x.ents.some(e=>e.kind!=='jar')?'🃏 카드 ':''}${x.xp||x.gold?`(${x.xp?'−'+x.xp+' XP':''}${x.gold?' −'+x.gold+'G':''})`:''}`:''}</span></span></label></li>`).join('')}</ul>`).join('');
  const last=fix[fix.length-1];
  return `<div class="sh"><h3>🔍 뽀모도로 중복 점검</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div>
    <div class="p214" style="display:grid;gap:8px">
    <p class="tiny muted" style="margin:0">기록된 ${S.total}타임을 시작 시각·걸린 시간으로 견주어 같은 타이머가 여러 번 기록됐거나 시간이 겹치는 것을 찾았어요. 🔁 같은 타이머 · ⛓ 시간 겹침은 미리 골라 뒀고, ⏳ 오래 멈춘 뒤 끝난 기록은 직접 골라야 해요. 지우면 그 타임의 🔮 구슬·🃏 카드 기록(XP·골드)도 같이 빠져요. 할 일 ✓ 기록은 그대로 둬요.</p>
    ${NOTE?`<p class="tiny" style="margin:0;color:var(--good)">${esc2(NOTE)}</p>`:''}
    ${S.items.length?list+`<div class="f214">${foot214()}</div>`
      :'<p style="margin:6px 0">✅ 중복이 의심되는 기록이 없어요.</p>'}
    ${last?`<div class="row" style="gap:6px;margin-top:8px;align-items:center"><button type="button" class="btn ghost sm" data-p214="undo">↩ 방금 정리 되돌리기</button><button type="button" class="btn ghost sm" data-p214="copy">📋 백업 복사</button><span class="tiny muted">${esc2(last.t)} · ${last.rows.length}타임</span></div>`:''}
    <button type="button" class="btn ghost sm" data-p214="back" style="justify-self:start">← 뽀모도로 창으로</button></div>`}

function open214(keepSel){SCAN=scan214();
  if(!keepSel){SEL=new Set(SCAN.items.filter(x=>x.on).map(x=>x.r.id))}
  else{const ids=new Set(SCAN.items.map(x=>x.r.id));SEL=new Set([...SEL].filter(i=>ids.has(i)))}
  openSheet(ui214())}

function stamp214(){const d=new Date(),p=n=>('0'+n).slice(-2);return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes())}
function run214(){
  const c=pset88(),items=SCAN.items.filter(x=>SEL.has(x.r.id));if(!items.length)return;
  const batch={t:stamp214(),rows:items.map(x=>clone(x.r)),ents:[]};
  items.forEach(x=>x.ents.forEach(e=>batch.ents.push({d:x.date,e:clone(e)})));
  c.fix214=(c.fix214||[]).concat([batch]).slice(-5);       // 지우기 전에 백업부터
  save('config');
  const ids=new Set(items.map(x=>x.r.id));
  c.log=c.log.filter(r=>!ids.has(r.id));
  batch.ents.forEach(o=>{try{removeEntry(o.d,o.e.id)}catch(x){console.error(x)}});
  save('config');
  NOTE=`✅ ${items.length}타임을 정리했어요(구슬·카드 기록 ${batch.ents.length}개 포함).`;
  try{render()}catch(e){}
  toast('🍅 중복 '+items.length+'타임을 정리했어요 · 점검 창에서 되돌릴 수 있어요');
  open214()}
function addBack214(date,e){const day=DAYS[date];if(!day||(day.entries||[]).some(x=>x.id===e.id))return;
  const keep=ui.off,late=e.late;ui.off=Math.max(0,diffDays(dateKey(),date));
  try{commit(()=>{applyEntry(day,clone(e))},[date])}finally{ui.off=keep}
  const n=(day.entries||[]).find(x=>x.id===e.id);if(n){if(late)n.late=late;else delete n.late}}
function undo214(){
  const c=pset88(),fix=c.fix214||[],b=fix[fix.length-1];if(!b)return;
  const have=new Set((c.log||[]).map(r=>r.id));
  b.rows.forEach(r=>{if(!have.has(r.id))c.log.push(clone(r))});
  b.ents.forEach(o=>{try{addBack214(o.d,o.e)}catch(x){console.error(x)}});
  c.fix214=fix.slice(0,-1);save('config');
  NOTE=`↩ ${b.t}에 정리한 ${b.rows.length}타임을 되돌렸어요.`;
  try{render()}catch(e){}
  open214()}

pOpen88=(function(prev){return function(){const r=prev.apply(this,arguments);try{
  const sc=$('sheetC');if(!sc||!sheetCtx||!sheetCtx.pomo88)return r;const d=sc.querySelector('details.p88d');
  if(!d||sc.querySelector('.b214'))return r;
  d.insertAdjacentHTML('beforeend','<div class="b214" style="margin-top:8px"><button type="button" class="btn ghost sm" data-p214="open">🔍 중복 의심 기록 점검·정리</button></div>')
  }catch(e){console.error(e)}return r}})(pOpen88);
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-p214]');if(!b)return;e.preventDefault();e.stopPropagation();
  const a=b.dataset.p214;
  if(a==='open'){NOTE='';open214()}
  else if(a==='run')run214();
  else if(a==='undo')undo214();
  else if(a==='all'){SEL=new Set(SCAN.items.map(x=>x.r.id));document.querySelectorAll('#sheetC [data-p214c]').forEach(i=>i.checked=true);foot2214()}
  else if(a==='none'){SEL=new Set();document.querySelectorAll('#sheetC [data-p214c]').forEach(i=>i.checked=false);foot2214()}
  else if(a==='back'){NOTE='';pOpen88(true)}
  else if(a==='copy'){const c=pset88(),last=(c.fix214||[]).slice(-1)[0];if(!last)return;const txt=JSON.stringify(last);
    try{navigator.clipboard.writeText(txt).then(()=>toast('백업을 복사했어요'),()=>toast('복사하지 못했어요'))}catch(x){toast('복사하지 못했어요')}}
},true);
addEventListener('change',e=>{const i=e.target;if(!i||!i.dataset||i.dataset.p214c==null)return;e.stopPropagation();
  if(i.checked)SEL.add(i.dataset.p214c);else SEL.delete(i.dataset.p214c);foot2214()},true);
window.scan214=scan214;window.open214=open214;window.run214=run214;window.undo214=undo214;
})();
