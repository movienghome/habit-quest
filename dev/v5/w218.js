/* v13.120 (w218): 🍅 타이머 기기 넘나들기 중복 막기 강화 + 기록 보기·편집(날짜 고르기)
   사용자 12/10: 카페에서 폰 → 아이패드로 옮기며 일시정지·재개를 여러 번 했더니 같은 타임이 여러 번 기록됨.
   점검: v13.112는 '시작한 기기(`PM88.dev`)'만 숨은 채 끝낼 수 있게 했는데, 일시정지·재개는 `dev`를 안 바꿔서 아이패드에서 재개해도 주인은 계속 폰 → 그 사이 폰이 숨으면 아이패드가 끝낼 수 없고,
   서버 소식을 아직 못 받은 옛 사본(둘 중 어느 쪽이든)이 '이미 끝난/멈춘 타이머'를 다시 건드릴 수 있었음(옛 사본에서 재개·일시정지가 최신 상태를 덮음).
   고침 ① 시작·일시정지·재개·끝(`pSave88`)을 만지는 기기가 새 주인(`PM88.dev`) — 원격 상태를 받아들일 땐(`adopt136`) 주인 안 바뀜
        ② 주인이 아닌 기기는 서버 확인(`tOK64()`) 전엔 타이머를 끝내지 않음(오프라인·늦은 소식 → 기다림)
        ③ 일시정지·재개·그만두기·다음 단추를 누를 때 먼저 `adopt136()`으로 최신 원격 상태를 받고, 그 새 상태가 이미 끝났거나(hold)·없어졌으면 그 단추는 무시 */
(function(){
const SAVE=pSave88;
pSave88=function(){try{if(PM88)PM88.dev=DEV136}catch(e){}return SAVE.apply(this,arguments)};
{const _c=pComplete88;pComplete88=function(){
  try{if(PM88&&!PM88.hold&&PM88.dev&&PM88.dev!==DEV136&&typeof tOK64==='function'&&!tOK64())return}catch(e){}
  return _c.apply(this,arguments)}}
{const _a=pAct88;pAct88=function(a){
  try{if(typeof a==='string'&&/^(pause|resume|stop|rec|norec|brk|next|end)$/.test(a)){
    const before=PM88&&JSON.stringify([PM88.phase,PM88.hold,PM88.n,PM88.s0]);
    try{adopt136()}catch(e){}
    if(PM88&&PM88.hold&&(a==='pause'||a==='resume')){pAfter88();return}   // 이미 끝난 타이머는 일시정지·재개 안 함
    if(!PM88)return}}catch(e){console.error(e)}
  return _a.apply(this,arguments)}}
})();

/* ===== 기록 보기·편집 ===== */
(function(){
const tmin=s=>{const r=/^(\d{1,2}):(\d{2})$/.exec(s||'');return r?(+r[1])*60+(+r[2]):null};
const hm=m=>{m=((Math.round(m)%1440)+1440)%1440;return ('0'+Math.floor(m/60)).slice(-2)+':'+('0'+(m%60)).slice(-2)};
const e2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dow=d=>'일월화수목금토'[new Date(d+'T00:00:00Z').getUTCDay()];
let D=null,EDIT=null,ADD=false;
const rowsOf=d=>(pset88().log||[]).filter(r=>r&&r.d===d).sort((a,b)=>(tmin(a.a)==null?9e9:tmin(a.a))-(tmin(b.a)==null?9e9:tmin(b.a)));
function view(inl){const d=D,rs=rowsOf(d),c=pset88(),kinds=c.kinds.map(k=>k.name);
  const done=rs.filter(r=>r.f===1),min=Math.round(rs.reduce((n,r)=>n+(r.s||0),0)/60),sus=window.scan214?new Set(scan214().items.map(x=>x.r.id)):new Set();
  const week=[];for(let i=-3;i<=3;i++){const k=addDays(d,i);week.push({k,m:Math.round(rowsOf(k).reduce((n,r)=>n+(r.s||0),0)/60)})}
  const mx=Math.max(30,...week.map(x=>x.m));
  const form=(r)=>{const nw=!r;r=r||{k:kinds[0],a:hm(new Date().getHours()*60+new Date().getMinutes()-25),s:25*60,f:1};
    return `<div class="card" style="margin:8px 0;display:grid;gap:8px"><b>${nw?'＋ 빠뜨린 기록 추가':'기록 고치기'}</b>
    <div class="row" style="flex-wrap:wrap;gap:8px"><label class="small">종류 <select data-p218f="k">${kinds.map(k=>`<option ${k===r.k?'selected':''}>${e2(k)}</option>`).join('')}${kinds.includes(r.k)?'':`<option selected>${e2(r.k)}</option>`}</select></label>
    <label class="small">시작 <input type="time" data-p218f="a" value="${e2(r.a||'')}" style="width:auto"></label>
    <label class="small">분 <input type="number" min="1" max="240" data-p218f="m" value="${Math.round((r.s||0)/60)}" style="width:64px"></label>
    <label class="small row" style="gap:4px"><input type="checkbox" data-p218f="f" ${r.f===1?'checked':''} style="width:auto"> 꽉 채움</label></div>
    ${nw?'<p class="tiny muted" style="margin:0">기록만 남겨요 — 구슬·XP는 새로 안 들어가요.</p>':'<p class="tiny muted" style="margin:0">종류·시간을 바꿔도 이미 들어간 🔮구슬·🃏카드 기록은 그대로예요.</p>'}
    <div class="row" style="gap:6px;justify-content:space-between"><span>${nw?'':'<button type="button" class="btn ghost sm" data-p218="del">🗑 지우기</button> <label class="tiny muted"><input type="checkbox" data-p218f="ents" checked style="width:auto"> 구슬·카드도</label>'}</span><span class="row" style="gap:6px"><button type="button" class="btn ghost sm" data-p218="cancel">취소</button><button type="button" class="btn go sm" data-p218="${nw?'add':'save'}">저장</button></span></div></div>`};
  return `${inl?'':'<div class="sh"><h3>🍅 기록 보기·편집</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div>'}
  <div class="p218" style="display:grid;gap:6px">
  <div class="row" style="justify-content:space-between;align-items:center"><button type="button" class="btn ghost sm" data-p218="prev" aria-label="전날">‹</button>
    <label style="display:flex;gap:6px;align-items:center"><b>${d.slice(5).replace('-','/')} (${dow(d)})</b><input type="date" data-p218d value="${d}" style="width:auto"></label>
    <button type="button" class="btn ghost sm" data-p218="next" aria-label="다음날">›</button></div>
  <div class="bars" style="display:flex;gap:6px;align-items:flex-end;height:54px">${week.map(x=>`<button type="button" data-p218="go:${x.k}" aria-label="${x.k} ${x.m}분" style="flex:1;border:0;padding:0;background:none;height:100%;display:flex;align-items:flex-end"><i style="display:block;width:100%;height:${Math.max(4,Math.round(x.m/mx*100))}%;background:${x.k===d?'#2f6b4a':'#dfe4da'};border-radius:5px"></i></button>`).join('')}</div>
  <div class="row tiny muted" style="justify-content:space-between"><span>${week.map(x=>'일월화수목금토'[new Date(x.k+'T00:00:00Z').getUTCDay()]).join('  ')}</span><span>${done.length}타임 · ${min}분</span></div>
  ${rs.length?`<ul class="p88ul" style="list-style:none;padding:0;margin:0">${rs.map(r=>{const st=tmin(r.a),en=st==null?'':hm(st+r.s/60);return `<li data-p218="edit:${e2(r.id)}" style="cursor:pointer;display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px dashed var(--line)"><span>${r.a?`<b>${r.a}${en?'–'+en:''}</b> `:''}${e2(r.k)} ${Math.round(r.s/60)}분${r.f?' ✓':' (중간까지)'}${r.m?' 🔮':''}${sus.has(r.id)?' <span style="color:#a66a00">⚠ 중복 의심</span>':''}</span><span class="muted">✎</span></li>`}).join('')}</ul>`:'<p class="muted" style="margin:6px 0">이 날은 기록이 없어요.</p>'}
  ${EDIT?form(pset88().log.find(r=>r.id===EDIT)):ADD?form(null):'<button type="button" class="btn ghost sm" data-p218="new" style="justify-self:start">＋ 빠뜨린 기록 추가</button>'}
  ${inl?'':'<button type="button" class="btn ghost sm" data-p218="back" style="justify-self:start;margin-top:4px">← 뽀모도로 창으로</button>'}</div>`}
function open218(d){D=d||D||gk76();if(paint218())return;openSheet(view())}
function paint218(){const h=document.querySelector('#sheetC .p219rec');if(!h)return false;h.innerHTML=view(true);return true}
function read(){const g=n=>{const el=document.querySelector('#sheetC [data-p218f='+n+']');return el};
  const m=Math.max(1,Math.min(240,+g('m').value||0));return {k:g('k').value,a:g('a').value||'',s:m*60,f:g('f').checked?1:0,ents:g('ents')?g('ents').checked:false}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-p218]');if(!b)return;
  const a=b.dataset.p218;if(b.tagName==='INPUT')return;e.preventDefault();e.stopPropagation();
  const c=pset88();
  if(a==='open'){EDIT=null;ADD=false;open218(gk76())}
  else if(a==='prev'){EDIT=null;ADD=false;open218(addDays(D,-1))}
  else if(a==='next'){EDIT=null;ADD=false;open218(addDays(D,1))}
  else if(a.startsWith('go:')){EDIT=null;ADD=false;open218(a.slice(3))}
  else if(a.startsWith('edit:')){EDIT=a.slice(5);ADD=false;open218()}
  else if(a==='new'){ADD=true;EDIT=null;open218()}
  else if(a==='cancel'){EDIT=null;ADD=false;open218()}
  else if(a==='back'){EDIT=null;ADD=false;pOpen88(true)}
  else if(a==='save'){const r=c.log.find(x=>x.id===EDIT);if(!r)return;const v=read();
    r.k=v.k;if(v.a)r.a=v.a;r.s=v.s;r.f=v.f;r.fw=r.s;r.ed218=1;save('config');EDIT=null;toast('기록을 고쳤어요');open218()}
  else if(a==='add'){const v=read();c.log.push({id:'m'+Date.now().toString(36)+Math.random().toString(36).slice(2,4),k:v.k,s:v.s,f:v.f,m:0,d:D,a:v.a||undefined,fw:v.s,ed218:1});save('config');ADD=false;toast('기록을 더했어요');open218()}
  else if(a==='del'){const r=c.log.find(x=>x.id===EDIT);if(!r)return;const v=read();
    const ents=v.ents&&window.linked215?linked215(r):[];c.log=c.log.filter(x=>x.id!==r.id);save('config');ents.forEach(en=>{try{removeEntry(r.d,en.id)}catch(x){console.error(x)}});
    EDIT=null;toast('기록을 지웠어요'+(ents.length?` (구슬·카드 ${ents.length}개 포함)`:''));open218()}
},true);
document.addEventListener('change',e=>{const i=e.target;if(i&&i.dataset&&i.dataset.p218d!=null&&i.value){e.stopPropagation();EDIT=null;ADD=false;open218(i.value)}},true);
pOpen88=(function(prev){return function(){const r=prev.apply(this,arguments);try{
  const sc=$('sheetC');if(!sc||!sheetCtx||!sheetCtx.pomo88)return r;const bx=sc.querySelector('.b214');
  if(bx&&!bx.querySelector('[data-p218=open]'))bx.insertAdjacentHTML('afterbegin','<button type="button" class="btn ghost sm" data-p218="open" style="margin-right:6px">📝 기록 보기·편집 (날짜 고르기)</button>')
  }catch(e){console.error(e)}return r}})(pOpen88);
window.open218=open218;window.paint218=paint218;window.day218=()=>D||(D=gk76());
})();
