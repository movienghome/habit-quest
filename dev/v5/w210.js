/* v13.104~106 (w210): 🍅 뽀모도로 ↔ 시간표·카드·구슬 이음 고치기 (사용자 12/7)
   ① 같은 이름 계획 처리: 오늘 할 일에 `시나리오 쓰기`가 있는데(오늘 날짜 또는 주 N회 오늘 자리) 같은 이름 종류로 뽀모도로를 돌리면 그 계획을 한 걸로 끝냄
      → `pTask106`을 다시 선언: 직접 이은 할 일 › 오늘 이 종류로 이미 이은 할 일(`row.tid`, 한 번 끝낸 일은 status 2여도 계속 같은 일) › 이름이 같은 오늘 계획 › 옛 규칙(이름 앞 3글자 반복 할 일).
      계획 블록은 그 할 일이 끝나면서 사라지고, ✓ 블록은 뽀모도로 시작 시각(w205 `ct105`)으로 남음. 옛 버그: 반복 할 일만 이었고 같은 이름 계획(한 번짜리·날짜 지정)은 그대로 남아 두 블록이 겹침.
   ② 카드 매칭: `cardOf207`이 이름이 똑같거나 서로 포함일 때만 찾아 '시나리오 집필' 종류는 '시나리오 쓰기' 카드를 못 찾았음 → 이은 할 일의 카드(`t.aid`) › 할 일 이름과 같은 카드도 찾음(`pTask106`은 카드를 안 봄 — 서로 부르지 않게).
   ③ 구슬: `pJar88`이 종류 이름 앞 2글자를 병 이름에서만 찾아 '작업일지 쓰기'는 병 `시나리오`의 `작업일지` 구슬 칸을 못 찾았음 → 병 안 구슬 이름이 종류 이름에 들어 있으면 그 구슬(명시한 값이 먼저).
      카드도 같은 구슬을 달고 있으면 한 타임에 구슬이 두 개 들어가던 것은 w207에서 막음(구슬을 이미 넣었으면 카드 기록엔 구슬을 빼고, 할 일 끝냄 기록이 이미 그 카드를 기록했으면 카드를 또 안 적음).
   ④ 시간표: 같은 일 할 일이 없는 종류(작업일지)도 ✓ 블록 — 뽀모도로 줄(`row.cid`·`row.a`·`row.s`)을 이어 붙여(30분 안 간격) 합성 블록(`pm210:카드:시작`)을 `doneBlk77` 맨 바깥에서 더함(기록을 새로 만들지 않음 → 되돌리기·삭제해도 어긋나지 않음, 끌기 없음).
   ⑥ 앱을 연 뒤 오늘 이미 돌린 뽀모도로 줄에 같은 이름 오늘 계획이 남아 있으면 그 자리에서 한 걸로 끝냄(`reconcile210`, 오늘 한 번 — v13.104 전에 돌린 타임·앱을 닫았다 연 경우).
   ⑤ 집중 칩: `🍅 n · 집중 n%` — 뽀모도로 줄에서 직접 셈(할 일 `fm`·`fw` 합계는 안 씀), `inline-block`이라 ✓ 블록의 취소선이 안 걸림. */
(function(){
const nm=x=>String(x||'').replace(/[^\p{L}\p{N}]/gu,'');
const hmOf=m=>('0'+Math.floor(m/60)).slice(-2)+':'+('0'+(m%60)).slice(-2);
const cardsOf=()=>(C.actions||[]).filter(a=>a&&a.type==='good'&&!a.hid&&a.name);
/* ③ 구슬 */
pJar88=(function(prev){return function(k){
  try{if(k&&k.jar===undefined){const n=nm(k.name);let best=null;
    (C.jars||[]).forEach(j=>(j.types||[]).forEach(t=>{const tn=nm(t.name);if(!best&&tn.length>=3&&n.includes(tn))best={jar:j.id,mt:t.id}}));
    if(best)return best}}catch(e){console.error(e)}
  return prev.apply(this,arguments)}})(pJar88);
/* ① 같은 이름 오늘 계획 */
const cardOf0=cardOf207;
const own210=(t,td)=>t.last===td||!!((DAYS[td]||{}).entries||[]).some(e=>e.tid===t.id);   // 자기 기록만 봄(같은 카드를 쓰는 다른 할 일의 기록 때문에 계획이 '한 것'으로 오해되지 않게)
let PLAN210=1;   // 소급(지난 뽀모도로 맞추기) 중엔 '오늘 계획' 고르기를 끔 — 옛 규칙 그대로
function planned210(kindName,base){if(!PLAN210)return null;try{const td=gk76(),A=cardsOf(),names=new Set([nm(kindName)]);
  if(base)names.add(nm(base.title));
  const c0=cardOf0(kindName);if(c0)names.add(nm(c0.name));
  const L=Object.values(TASKS).filter(t=>t&&t.status===0&&!t.rid&&!t.hg119&&!t.cb76&&!t.ml80&&!isStep62(t)&&names.has(nm(t.title))&&!own210(t,td)
    &&((t.due===td)||(t.sl91&&t.sl91[td]!==undefined)));
  const tm=t=>(t.sl91&&t.sl91[td])||t.time||'99';
  L.sort((a,b)=>String(tm(a)).localeCompare(String(tm(b)))||String(a.title).length-String(b.title).length);
  return L[0]||null}catch(e){console.error(e);return null}}
const pT0=pTask106;
pTask106=function(kindName){
  const g=pget88(),k=g.kinds.find(z=>z.name===kindName);if(k&&k.tid106==='-')return null;
  const base=pT0(kindName);
  if(k&&k.tid106&&TASKS[k.tid106]&&TASKS[k.tid106].status===0)return base;
  try{if(!PLAN210)return base;const td=gk76(),row=g.log.slice().reverse().find(x=>x.d===td&&x.k===kindName&&x.f===1&&x.tid&&TASKS[x.tid]);
    if(row)return TASKS[row.tid]}catch(e){}
  return planned210(kindName,base)||base};
retro207=(function(prev){return function(){PLAN210=0;try{return prev.apply(this,arguments)}finally{PLAN210=1}}})(retro207);
/* ② 카드 */
cardOf207=function(kindName){const r=cardOf0.apply(this,arguments);if(r)return r;
  try{const g=pget88('-'),k=g.kinds.find(z=>z.name===kindName);if(k&&k.cid207==='-')return null;
    const A=cardsOf(),t=pTask106(kindName);if(!t)return null;
    if(t.aid){const a=A.find(x=>x.id===t.aid);if(a)return a}
    const n=nm(t.title);return n.length>=2&&A.find(a=>nm(a.name)===n)||null}catch(e){console.error(e);return null}};
/* 타임마다 할 일 연결을 기록에 남김(한 번 끝낸 뒤 타임은 pLink106이 안 적음) */
pLog88=(function(prev){return function(row){const r=prev.apply(this,arguments);
  try{if(row&&row.f===1&&row.k&&!row.tid){const t=pTask106(row.k);if(t&&(didToday106(t)||t.status===2)){row.tid=t.id;save('config')}}}catch(e){console.error(e)}
  return r}})(pLog88);
/* ④ 같은 일 할 일이 없는 종류의 ✓ 블록(작업일지) */
/* v13.185: 할 일에 이은 타임이라도 시작 시각이 그 할 일 ✓ 블록(`ct105`~`cdur205`, 쉬는 시간 30분 이음) 밖이면 따로 블록 — 오후 2타임·밤 2타임을 한 블록 `🍅 4`로 뭉개던 것(사용자 12/15) */
function outside210(k,x){try{if(!x||!x.tid||!x.a)return false;const d=DAYS[k],e=d&&(d.entries||[]).find(y=>y&&y.tid===x.tid&&y.pm205&&y.ct105);if(!e)return false;
  const s0=toMin(e.ct105),e0=s0+Math.max(1,+e.cdur205||1),s=toMin(x.a);return !(s>=s0-2&&s<=e0+2)}catch(e){return false}}
function list210(g){try{const tk=g.rows[0].tid&&TASKS[g.rows[0].tid];if(tk&&tk.list&&tk.list!=='inbox')return tk.list;
  const a=(C.actions||[]).find(x=>x.id===g.cid)||cardOf207(g.rows[0].k);if(a&&a.area==='make')return 'atelier';
  const nm=(a&&a.name)||g.rows[0].k,sm=Object.values(TASKS||{}).find(t=>t&&t.list&&t.list!=='inbox'&&t.title===nm);if(sm)return sm.list}catch(e){}return 'inbox'}
function groups210(k){const L=pget88('-').log.filter(x=>x.d===k&&x.f===1&&x.a);if(!L.length)return[];
  const withTask=new Set(L.filter(x=>x.tid).map(x=>x.k)),by={};
  L.filter(x=>x.cid&&!x.tid&&!withTask.has(x.k)).forEach(x=>{(by[x.cid]=by[x.cid]||[]).push(x)});
  L.filter(x=>outside210(k,x)).forEach(x=>{const key=x.cid||('t:'+x.tid);(by[key]=by[key]||[]).push(x)});
  const out=[];Object.keys(by).forEach(cid=>{const rs=by[cid].sort((a,b)=>toMin(a.a)-toMin(b.a));let cur=null;
    rs.forEach(x=>{const s=toMin(x.a),e=s+Math.max(1,Math.round((x.s||0)/60));
      if(cur&&s-cur.end>=-2&&s-cur.end<=30){cur.end=Math.max(cur.end,e);cur.rows.push(x)}
      else{cur={cid,start:s,end:e,rows:[x]};out.push(cur)}});});
  const A=C.actions||[];
  return out.map(g=>{const a=A.find(x=>x.id===g.cid),a0=hmOf(g.start);
    const tk=g.rows[0].tid&&TASKS[g.rows[0].tid];
    return {id:'pm210:'+g.cid+':'+a0,title:(tk&&tk.title)||(a&&a.name)||g.rows[0].k,time:a0,end:hmOf(g.end),dur:g.end-g.start,rows:g.rows}})}
doneBlk77=(function(prev){return function(k){const out=prev.apply(this,arguments);
  try{groups210(k).forEach(g=>{out.push({t:{id:g.id,title:g.title,time:g.time,dur:g.dur,list:list210(g),status:2,doneAt:k,syn210:1},e:{t:g.end,ct105:g.time,cdur205:g.dur},once:true})})}catch(e){console.error(e)}
  return out}})(doneBlk77);
/* ⑤ 집중 칩 */
function rowsOf210(k,id){const L=pget88('-').log.filter(x=>x.d===k&&x.f===1);
  if(id.startsWith('pm210:')){const g=groups210(k).find(z=>z.id===id);return g?g.rows:[]}
  return L.filter(x=>(x.tid===id&&!outside210(k,x))||(!x.tid&&(pTask106(x.k)||{}).id===id))}
{const _f=calAfter77;calAfter77=function(){const r=_f.apply(this,arguments);try{
  const pane=$('calPane');if(!pane)return r;
  pane.querySelectorAll('.tgcol[data-drop^="col:"]').forEach(col=>{const k=col.dataset.drop.slice(4);
    col.querySelectorAll('.blk.done[data-ctask]').forEach(b=>{const id=b.dataset.ctask;
      if(id.startsWith('pm210:')){b.removeAttribute('data-drag');b.removeAttribute('data-dragmode')}
      if(b.querySelector('.fr207'))return;
      const rows=rowsOf210(k,id);if(!rows.length)return;
      let f=0,w=0;rows.forEach(x=>{if(x.fw){f+=(x.s||0)-(x.ds||0);w+=x.fw}});
      const rate=w?Math.min(100,Math.round(f/w*100)):null,bt=b.querySelector('.bt');
      if(bt)bt.insertAdjacentHTML('beforeend',` <span class="fr207">🍅 ${rows.length}${rate!=null?' · 집중 '+rate+'%':''}</span>`);
      const lines=rows.map(x=>`${x.a||''} ${Math.round((x.s||0)/60)}분${x.fr!=null?' · 집중 '+x.fr+'%':''}${x.rs&&Object.keys(x.rs).length?' · '+Object.keys(x.rs).join(' '):''}`);
      b.title=(b.title||'')+(id.startsWith('pm210:')?'\n(뽀모도로 기록 · 눌러도 메뉴는 없어요)':'')+'\n'+lines.join('\n')})})}catch(e){console.error(e)}return r}}

/* ⑥ 이미 돌린 오늘 뽀모도로의 같은 이름 계획 맞추기(v13.104 전에 돌린 타임·앱을 닫았다 연 경우) — 앱이 기록을 다 불러온 뒤 오늘 한 번씩 */
let REC210=0;
function reconcile210(){
  try{if(typeof ready!=='undefined'&&!ready)return;if(REC210)return;REC210=1;
    const td=gk76(),all=pget88('-').log.filter(x=>x.d===td&&x.f===1&&!x.tid&&x.a);if(!all.length)return;
    const kinds=[...new Set(all.map(x=>x.k))];let n=0;
    kinds.forEach(kind=>{const p=planned210(kind,pT0(kind));if(!p)return;
      const rows=all.filter(x=>x.k===kind).sort((a,b)=>toMin(a.a)-toMin(b.a)),day=curDay(),before=new Set((day.entries||[]).map(x=>x.id));
      try{completeTask(p,{direct:1})}catch(e){console.error(e);return}
      const d2=DAYS[td]||day,e=(d2.entries||[]).find(x=>x.tid===p.id&&!before.has(x.id));if(!e)return;
      let end=toMin(rows[0].a)+Math.max(1,Math.round((rows[0].s||0)/60));
      for(let j=1;j<rows.length;j++){const st=toMin(rows[j].a);if(st-end<=30)end=Math.max(end,st+Math.max(1,Math.round((rows[j].s||0)/60)));else break}
      const nn=clone(e);nn.ct105=rows[0].a;nn.cdur205=end-toMin(rows[0].a);nn.pm205=1;nn.pe205=hmOf(end);replaceEntry(td,e,nn);
      rows.forEach(x=>{x.tid=p.id});n++;
      toast(`✓ 오늘 '${p.title}' 계획을 뽀모도로로 한 걸로 맞췄어요 · 🍅 ${kind}`)});
    if(n){save('config');render()}
  }catch(e){console.error(e)}}
window.rec210=function(){REC210=0;reconcile210()};   // 시험용
render=(function(prev){return function(){const r=prev.apply(this,arguments);try{if(!REC210&&(typeof ready==='undefined'||ready))setTimeout(reconcile210,600)}catch(e){}return r}})(render);

/* ⑦ 하그둘 만남은 시나리오 쓰기만(사용자 12/7) — 다른 주 N회 할 일의 우클릭·⋯ 메뉴에서 하그둘 항목을 뺌 */
try{menu61=(function(prev){return function(x,y,title,items){
  try{const t=TK208;if(t&&Array.isArray(items)&&nm(t.title)!=='시나리오쓰기'&&!t.hg119){const L=i=>String((i&&(i.l||i.html))||'');
    items=items.filter(i=>!(i&&/하그둘/.test(L(i))))}}catch(e){console.error(e)}
  return prev.call(this,x,y,title,items)}})(menu61)}catch(e){console.error(e)}
/* ⑧ 시간표: 같은 날 같은 이름의 끝낸(✓·카드로 채운) 블록이 있으면 그 이름의 열린 계획 블록은 안 그림(사용자 12/7 — 운동 계획 블록과 ✓ 운동이 겹쳐 두 개로 보임) */
{const _g=calAfter77;calAfter77=function(){const r=_g.apply(this,arguments);try{
  const pane=$('calPane');if(!pane)return r;
  pane.querySelectorAll('.tgcol[data-drop^="col:"]').forEach(col=>{
    const titleOf=b=>{const id=b.dataset.ctask,t=TASKS[id];return nm(t?t.title:(b.querySelector('.bt')||{textContent:''}).textContent.replace(/^[✓\s]+/,''))};
    const done=new Set();col.querySelectorAll('.blk.done[data-ctask], .blk.cd160[data-ctask]').forEach(b=>{const n=titleOf(b);if(n)done.add(n)});
    if(!done.size)return;
    col.querySelectorAll('.blk[data-ctask]:not(.done):not(.cd160)').forEach(b=>{const t=TASKS[b.dataset.ctask];if(!t||/마감/.test(b.textContent))return;if(done.has(nm(t.title)))b.remove()})})}catch(e){console.error(e)}return r}}
})();
