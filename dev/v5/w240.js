/* ================= v13.177 (w240): 시나리오 점검 — 카드 🎁 보너스 규칙 + 뽀모도로 구슬 두 번 들어가던 버그 (사용자 12/15) =================
   ① 버그: 그날 첫 뽀모도로는 반복 할 일(시나리오 쓰기)도 끝내므로 그 카드 기록(`kind:'act'`·`e.tid`)에 카드 구슬(XP÷10개, 예 ×3)이 붙고
      종류 구슬(1개)도 따로 들어가 4개 — 둘째 타임부터는 카드 구슬을 빼서(w207) 1개. → 뽀모도로가 구슬을 넣은 타임(`row.m`)이면 할 일 카드 기록엔 구슬을 안 붙임(`NOJAR240`, `actEntry` 바깥 감쌈).
      구슬은 `P.marbles`에 쌓이는 상태라 기록에서 `jar`만 지우면 안 맞음 → 만들 때 막음.
   ② 카드 세부 옵션 `a.bn240={pm:[{n,xp,gold}×2], wk:[{d,xp,gold}×2]}`: 하루 n타임 이상(그 카드로 이어진 뽀모도로 종류의 꽉 채운 타임) · 한 주 d일 이상(그 카드 기록이 있는 날).
      조건을 처음 채운 순간 보너스 기록 `kind:'badge'`(🎁, `e.bk240`=`카드id|pm4|날짜` · `카드id|wk3|주 시작`)을 한 번만 — 지우려면 기록 ×. 빈 칸=끔. 지난 날 소급 기록도 그 날짜 주·날로 셈.
   편집: 행동/습관 카드 편집 칩 줄 아래 `🎁 보너스` 접힘 칸(`details.bn240`). */
(function(){
const DEF={pm:[{n:4,xp:30,gold:10},{n:6,xp:50,gold:20}],wk:[{d:3,xp:40,gold:10},{d:5,xp:100,gold:30}]};
window.BN240_DEF=DEF;
const ok1=r=>r&&+r.n>0&&((+r.xp||0)>0||(+r.gold||0)>0);
const rules=a=>{const b=a&&a.bn240;if(!b)return {pm:[],wk:[]};
  return {pm:(b.pm||[]).filter(r=>ok1(r)).map(r=>({n:+r.n,xp:+r.xp||0,gold:+r.gold||0})),wk:(b.wk||[]).filter(r=>ok1({n:r.d,xp:r.xp,gold:r.gold})).map(r=>({d:+r.d,xp:+r.xp||0,gold:+r.gold||0}))}};
function hasKey(keyDates,key){return keyDates.some(k=>{const d=DAYS[k];return d&&(d.entries||[]).some(e=>e&&e.bk240===key)})}
function pmCount(a,date){try{const L=(pget88('-').log||[]);return L.filter(x=>x.d===date&&x.f===1).filter(x=>{const c=cardOf207(x.k);return c&&c.id===a.id}).length}catch(e){return 0}}
function wkDays(a,date){const ws=weekStart(date);let n=0;const ks=[];for(let i=0;i<7;i++){const k=addDays(ws,i);ks.push(k);const d=DAYS[k];
  if(d&&(d.entries||[]).some(e=>e&&e.aid===a.id&&e.type==='good'&&!e.bk240&&e.kind!=='badge'))n++}return {n,ks,ws}}
let busy=0;
function give(day,a,key,label,r){if(hasKey([day.date],key))return;applyEntry(day,{id:'bn'+String(key).replace(/[^0-9A-Za-z]/g,'_'),kind:'badge',type:'good',name:'🎁 '+a.name+' 보너스 · '+label,xp:r.xp,gold:r.gold,bk240:key});
  const t=[r.xp?'+'+r.xp+' XP':'',r.gold?'+'+r.gold+' 💰':''].filter(Boolean).join(' ');
  try{setTimeout(()=>toast(`🎁 ${a.name} 보너스 · ${label} ${t}`),700)}catch(e){}}
function check(day,a,only){if(busy||!a||!a.bn240||!day||!day.date)return;busy=1;try{const R=rules(a),date=day.date;
  if(only!=='wk')R.pm.forEach(r=>{const key=a.id+'|pm'+r.n+'|'+date;if(pmCount(a,date)>=r.n&&!hasKey([date],key))give(day,a,key,`하루 ${r.n}타임`,r)});
  if(only!=='pm'&&R.wk.length){const w=wkDays(a,date);R.wk.forEach(r=>{const key=a.id+'|wk'+r.d+'|'+w.ws;if(w.n>=r.d&&!hasKey(w.ks,key))give(day,a,key,`주 ${r.d}일`,r)})}
  }catch(e){console.error(e)}finally{busy=0}}
window.bn240Check=(day,a)=>check(day,a);
/* 기록할 때마다(카드 기록 → 주 며칠, 이미 쌓인 뽀모도로 → 하루 타임) */
applyEntry=(function(prev){return function(day,e){const r=prev.apply(this,arguments);
  try{if(e&&e.aid&&e.type==='good'&&e.kind!=='badge'&&!e.bk240){const a=(C.actions||[]).find(x=>x.id===e.aid);if(a&&a.bn240)check(day,a)}}catch(x){console.error(x)}
  return r}})(applyEntry);
/* 뽀모도로 한 타임이 끝난 뒤(카드 기록은 w207·할 일 끝냄이 먼저 적힘) */
pLog88=(function(prev){return function(row){const r=prev.apply(this,arguments);
  try{if(row&&row.f===1&&row.k){const a=cardOf207(row.k),k=row.d||gk76();if(a&&a.bn240){const day=DAYS[k]||curDay();commit(()=>{check(day,a)})}}}catch(x){console.error(x)}
  return r}})(pLog88);
/* ① 구슬 두 번 방지 */
let NOJAR=0;
actEntry=(function(prev){return function(a,o){const e=prev.apply(this,arguments);try{if(NOJAR&&e&&e.jar&&e.type==='good'){delete e.jar;delete e.mt;delete e.mn}}catch(x){}return e}})(actEntry);
pLink106=(function(prev){return function(row){NOJAR=(row&&row.m)?1:0;try{return prev.apply(this,arguments)}finally{NOJAR=0}}})(pLink106);

/* ---- 카드 편집: 🎁 보너스 접힘 칸 ---- */
const num=v=>{const n=Math.round(+v);return n>0?n:''};
function sum(a){const R=rules(a),t=[];if(a.tm240)t.push('타임별 점수');R.pm.forEach(r=>t.push(r.n+'타임'));R.wk.forEach(r=>t.push('주 '+r.d+'일'));return t.length?t.join(' · '):'꺼짐'}
function html(a){const b=a.bn240||{},pm=b.pm||[],wk=b.wk||[],g=(arr,i,f)=>{const r=arr[i];return r&&r[f]?r[f]:''};
  const row=(kind,i,lab1,lab2,f)=>`<div class="r240">${lab1}<input type="number" inputmode="numeric" min="1" max="${kind==='pm'?20:7}" placeholder="${kind==='pm'?DEF.pm[i].n:DEF.wk[i].d}" data-bn240="${kind}.${i}.${f}" value="${g(kind==='pm'?pm:wk,i,f)}" aria-label="${lab2}"> ${lab2}<span class="s240">✨</span><input type="number" inputmode="numeric" min="0" max="1000" placeholder="${kind==='pm'?DEF.pm[i].xp:DEF.wk[i].xp}" data-bn240="${kind}.${i}.xp" value="${g(kind==='pm'?pm:wk,i,'xp')}" aria-label="보너스 XP"><span class="s240">💰</span><input type="number" inputmode="numeric" min="0" max="1000" placeholder="${kind==='pm'?DEF.pm[i].gold:DEF.wk[i].gold}" data-bn240="${kind}.${i}.gold" value="${g(kind==='pm'?pm:wk,i,'gold')}" aria-label="보너스 골드"></div>`;
  return `<summary>🎁 보너스 <span class="s240" id="bs240">${sum(a)}</span></summary><div class="g240"><p class="tiny muted">조건을 처음 채운 순간 한 번 더 줘요. 칸을 비우면 꺼요.</p>
   ${row('pm',0,'하루 ','타임 이상','n')}${row('pm',1,'하루 ','타임 이상','n')}${row('wk',0,'한 주 ','일 이상','d')}${row('wk',1,'한 주 ','일 이상','d')}
   <button type="button" class="linkbtn" data-bn240fill="1">추천값 채우기 (하루 4·6타임 · 주 3·5일)</button> <button type="button" class="linkbtn" data-bn240off="1">모두 끄기</button>${window.tm240Html?window.tm240Html(a):''}</div>`}
function curA(){const S=sheetCtx;return S&&S.aedit&&(C.actions||[]).find(x=>x.id===S.aedit)}
function draw(){const sc=$('sheetC'),a=curA();if(!sc||!a||a.type!=='good')return;const row=sc.querySelector('.r95');if(!row)return;
  let d=sc.querySelector('details.bn240');if(!d){d=document.createElement('details');d.className='bn240';row.after(d)}
  const open=d.open;d.innerHTML=html(a);d.open=open}
openActionEditor=(function(prev){return function(){const r=prev.apply(this,arguments);try{draw()}catch(e){console.error(e)}return r}})(openActionEditor);
function store(a,b){const R=x=>(x||[]).some(r=>ok1({n:r.n!=null?r.n:r.d,xp:r.xp,gold:r.gold}));if(!b||(!R(b.pm)&&!R(b.wk)))delete a.bn240;else a.bn240=b;save('config')}
addEventListener('change',e=>{const t=e.target;if(!t||!t.dataset||t.dataset.bn240==null)return;const a=curA();if(!a)return;e.stopPropagation();
  const [k,i,f]=t.dataset.bn240.split('.'),b=JSON.parse(JSON.stringify(a.bn240||{pm:[{},{}],wk:[{},{}]}));b[k]=b[k]||[{},{}];b[k][+i]=b[k][+i]||{};
  const v=num(t.value);b[k][+i][f]=v;t.value=v;store(a,b);const s=document.getElementById('bs240');if(s)s.textContent=sum(a)},true);
addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-bn240fill],[data-bn240off]');if(!t)return;e.preventDefault();e.stopPropagation();const a=curA();if(!a)return;
  if(t.dataset.bn240fill)store(a,JSON.parse(JSON.stringify(DEF)));else store(a,null);
  const d=document.querySelector('#sheetC details.bn240');const op=d&&d.open;draw();const d2=document.querySelector('#sheetC details.bn240');if(d2)d2.open=!!op},true);

/* 한 번짜리: 사용자 12/15 '시나리오 카드에 하루 4·6뽀모도로 · 주 며칠 보너스' — 시나리오 집필 카드에만 추천값(칸은 카드 편집에서 바꾸거나 끔) */
function seed(){if(!C||C.mig240||typeof ready72!=='function'||!ready72()||!Array.isArray(C.actions))return;
  C.mig240=1;const a=C.actions.find(x=>x&&x.type==='good'&&!x.hid&&(x.id==='g9'||String(x.name||'').replace(/\s/g,'')==='시나리오25분집필'));
  if(a&&!a.bn240){a.bn240=JSON.parse(JSON.stringify(DEF));setTimeout(()=>{try{toast('🎁 시나리오 25분 집필 카드에 보너스를 달았어요 (하루 4·6타임 · 주 3·5일) — 편집 → 카드에서 고치거나 끌 수 있어요')}catch(e){}},2200)}
  save('config')}
render=(function(prev){return function(){try{if(typeof tOK64!=='function'||tOK64())seed()}catch(e){console.error(e)}return prev.apply(this,arguments)}})(render);
})();
