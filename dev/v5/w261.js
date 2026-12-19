/* ================= v13.214 (w261): 100 넘긴 날의 초과분을 '완충'으로 모아 나쁜 날 피해를 줄임 (사용자 12/19 승인) =================
   · 몸·마음(🔋 컨디션 영역) 막대마다 따로. 막대는 그대로 0~100(100 위로 점수를 더 쌓지 않음) — 100을 넘은 만큼(초과분)만 완충 칸에 저장.
   · 완충 칸은 영역마다 최대 `CAP261`(20)점, 쌓은 날 다음 날부터 `LIFE261`(3)일 안에만 씀(오래된 것부터 먼저 씀).
   · 쓰임: 어떤 날 그 영역 막대가 그날 시작값보다 내려가면(하루 합이 마이너스) 내려간 만큼을 완충으로 메움(시작값 아래로는 안 메움 — 나쁜 날도 '오늘 시작보다 나빠지진 않는' 정도까지만).
   · 계산: 저장된 값 없이 날짜별 기록에서 매번 다시 셈(`sim261`, 최근 `HOR261`일만 거슬러 올라감 — 그보다 옛 완충은 이미 만료). 옛 날 고정: `C.f9from261`(처음 켜진 게임 날) 앞은 그대로, `C.f9off261=1`이면 끔.
   · 초과분 구하기: 그날 기록에 영역 −100짜리 가짜 줄을 더해 다시 셈(w102 `areaValues`는 덧셈 뒤에 0~100으로 자르므로) — 막대가 100일 때만 시험.
   · 같이: 몸의 어제 이월(`yEnd102`)엔 안 넣음(재귀 방지) · HP는 w175가 `areaValues`로 막대 평균을 내므로 자동으로 따라옴.
   · 보임: 홈 전투 카드 HP 숫자 줄 `🛡 완충 몸 n · 마음 n` 칩(누르면 HP 창) · HP 창 맨 위 `🛡 완충` 상자(영역별 쌓임·쓴 것·유효일). */
(function(){
const CAP261=20,LIFE261=3,HOR261=8;
const on261=()=>{try{return !!(C&&C.f9from261&&C.f9off261!==1&&on101())}catch(_){return false}};
const AV0=areaValues;
let CACHE=new Map();
function cs261(){return C.areas.filter(a=>akOf101(a.id)==='c')}
function sig261(d){if(!d)return '-';let s=0,n=0,id='';(d.entries||[]).forEach(e=>{if(!e)return;n++;s+=(+e.cond||0)*3+(e.area?String(e.area).length*7:0)+(e.ar2?11:0)+(+e.r2||0);id=e.id||id});
  let f=0;if(d.food)for(const x in d.food)f+=+d.food[x]||0;
  return [d.date||'',n,s,id,f,d.sl102?JSON.stringify(d.sl102):0,d.energy||0,d.weight||0].join(',')}
/* 그날 막대 값(완충 넣기 전) · 시작값 · 초과분 */
function base261(d,a){
  const av=AV0.call(null,d)||{},v=av[a.id];if(v==null)return null;
  let st=v;try{st=hpBase101(d,a.id);if(!isFinite(st))st=v}catch(_){}
  let exc=0;
  if(v>=100){const pd=Object.assign({},d,{entries:(d.entries||[]).concat([{id:'~p261',kind:'act',type:'good',cond:-100,area:a.id,t:'00:00'}])});
    const pv=(AV0.call(null,pd)||{})[a.id];if(pv!=null&&pv>0)exc=pv}
  return {v,st,exc}}
/* 날짜 k(마지막 날은 day 객체 그대로)까지 시뮬레이션 → 영역별 {used,gain,pool,left,lots} */
function sim261(day){
  const k=day.date,key=[];for(let i=HOR261;i>=0;i--){const kk=addDays(k,-i);key.push(i?sig261(DAYS[kk]):sig261(day))}
  const ck=k+'|'+key.join('|')+'|'+C.f9from261;
  if(CACHE.has(ck))return CACHE.get(ck);
  const out={};
  cs261().forEach(a=>{
    let lots=[],last=null;
    for(let i=HOR261;i>=0;i--){
      const t=addDays(k,-i),d=i?DAYS[t]:day;
      lots=lots.filter(l=>{const age=daysBetween261(l.d,t);return age>=1&&age<=LIFE261});   // 쌓은 다음 날부터 3일
      if(!d||t<C.f9from261||!hasData(d)){last={used:0,gain:0,pool:lots.reduce((s,l)=>s+l.n,0),left:lots.reduce((s,l)=>s+l.n,0),lots:lots.map(l=>Object.assign({},l))};continue}
      const b=base261(d,a);if(!b){continue}
      const pool=lots.reduce((s,l)=>s+l.n,0),dmg=Math.max(0,b.st-b.v);
      let use=Math.min(pool,dmg),u=use;
      for(const l of lots){if(u<=0)break;const x=Math.min(l.n,u);l.n-=x;u-=x}
      lots=lots.filter(l=>l.n>0);
      const rem=lots.reduce((s,l)=>s+l.n,0);
      let gain=0;if(b.exc>0){gain=Math.max(0,Math.min(b.exc,CAP261-rem));if(gain>0)lots.push({d:t,n:gain})}
      last={used:use,gain,pool,left:rem+gain,lots:lots.map(l=>Object.assign({},l)),exc:b.exc}}
    out[a.id]=last||{used:0,gain:0,pool:0,left:0,lots:[]}});
  if(CACHE.size>300)CACHE=new Map();
  CACHE.set(ck,out);return out}
function daysBetween261(a,b){return Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/86400000)}
function usable261(day){return on261()&&day&&day.date&&String(day.date)>=C.f9from261&&hasData(day)}
areaValues=function(day){
  const out=AV0.apply(this,arguments);
  try{if(!out||!usable261(day))return out;
    const S=sim261(day);let any=0;const r=Object.assign({},out);
    cs261().forEach(a=>{const u=S[a.id]&&S[a.id].used;if(u>0&&r[a.id]!=null){r[a.id]=clamp(Math.round(r[a.id]+u),0,100);any=1}});
    return any?r:out}catch(e){console.error(e)}
  return out};
window.bf261={on:on261,sim:sim261,areas:cs261,cap:CAP261,life:LIFE261};
/* ---- 처음 켜기 ---- */
function init261(){if(!C||!ready72()||!on101()||C.f9from261)return;
  C.f9from261=gk76();save('config');
  setTimeout(()=>{try{toastAct('🛡 이제 몸·마음이 100을 넘은 날의 초과분이 완충으로 모여요(영역마다 최대 '+CAP261+'점·'+LIFE261+'일 안에 써요). 나쁜 날 막대가 떨어지는 만큼 대신 막아 줘요.','끄기',()=>{C.f9off261=1;save('config');render()},10000)}catch(_){}},3000)}
render=(function(prev){return function(){CACHE=new Map();try{init261()}catch(e){console.error(e)}const r=prev.apply(this,arguments);try{deco261()}catch(e){console.error(e)}return r}})(render);
/* ---- 홈 HP 줄 칩 ---- */
function nowDay261(){try{return today()}catch(_){return null}}
function line261(day,short){
  if(!usable261(day))return '';
  const S=sim261(day),cs=cs261();let tot=0;
  const parts=cs.map(a=>{const x=S[a.id]||{};tot+=x.left||0;return {n:a.name,left:x.left||0,used:x.used||0,gain:x.gain||0,pool:x.pool||0,lots:x.lots||[]}});
  return {parts,tot}}
function deco261(){
  const row=document.querySelector('.ml90');if(!row)return;
  let cur=row.querySelector('.bf261');
  const day=nowDay261();const L=day&&on261()?line261(day):'';
  if(!L||!L.tot){if(cur)cur.remove();return}
  const txt=L.parts.filter(p=>p.left>0).map(p=>p.n+' '+p.left).join(' · ');
  const want='🛡 완충 '+txt;
  if(cur&&cur.dataset.k261===want)return;
  const el=cur||document.createElement('button');
  el.type='button';el.className='bf261';el.dataset.k261=want;el.dataset.info='hp';
  el.title='100을 넘은 초과분이 쌓인 완충이에요 — 나쁜 날 막대가 시작값보다 떨어지면 이만큼까지 대신 막아요(영역마다 최대 '+CAP261+'점, 쌓은 다음 날부터 '+LIFE261+'일 안). 눌러서 HP 창 보기';
  el.setAttribute('aria-label',el.title);el.textContent=want;
  if(!cur){const ref=row.querySelector('.dc181')||row.querySelector('[data-info="hp"]');if(ref)ref.after(el);else row.prepend(el)}}
/* ---- HP 창 맨 위 상자 ---- */
function box261(day){
  if(!usable261(day))return '';
  const S=sim261(day),rows=cs261().map(a=>{const x=S[a.id]||{used:0,gain:0,pool:0,left:0,lots:[]};
    const bits=[];
    if(x.used)bits.push(`오늘 나쁜 날 피해 <b class="num">${x.used}</b>점을 막았어요`);
    if(x.gain)bits.push(`오늘 100을 넘어 <b class="num">+${x.gain}</b> 쌓았어요(내일부터 ${LIFE261}일)`);
    if(!bits.length)bits.push(x.pool?`쓸 수 있는 완충 <b class="num">${x.pool}</b> — 오늘은 안 썼어요`:'쌓인 완충이 없어요');
    return `<div><b>${esc(a.name)}</b> 남은 완충 <b class="num">${x.left}</b>/${CAP261} <span class="muted">· ${bits.join(' · ')}</span></div>`}).join('');
  return `<div class="bx261"><p class="h146">🛡 완충</p>${rows}<div class="tiny muted">100을 넘은 날의 초과분이 영역마다 쌓여요(최대 ${CAP261}점, 쌓은 다음 날부터 ${LIFE261}일 안에만). 어떤 날 막대가 그날 시작값보다 떨어지면 그만큼을 먼저 막고, 막대 숫자는 이미 막은 값이에요.</div></div>`}
infoFor=(function(prev){return function(k){const r=prev.apply(this,arguments);
  try{if(r&&k==='hp'&&typeof r.b==='string'&&r.b.indexOf('bx261')<0&&on261()){const b=box261(curDay());if(b)r.b=b+r.b}}catch(e){console.error(e)}
  return r}})(infoFor);
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['🛡 완충','홈 전투 카드 HP 숫자 옆 `🛡 완충` 칩 누르기 → HP 창 맨 위','몸·마음이 100을 넘은 날의 초과분이 영역마다 최대 20점까지 모였다가(다음 날부터 3일), 나쁜 날 막대가 시작값보다 떨어지면 그만큼을 대신 막아요.',()=>{location.hash='home'}]])}})(F67);
})();
