/* v13.86 (w204): 홈 카드 더 합치기 (사용자 12/6 — 비슷한 것 묶기·클릭 줄이기)
   ① 🎁 오늘의 일퀘 카드 → 🗓 오늘 카드 머리 밑 칩 한 줄: `🎁 일퀘 n/N`(누르면 예전 일퀘 창 `qSheet63`) · `⚔ 용기 ○○ n/N ▾`(누르면 그 밑으로 펼침 → 용기 기록·정하기)
      — 일퀘 칸(`quests`)은 **지우지 않고 숨기기만**(`.x204`): w63 일퀘 창·w126/w128 용기 줄 같은 옛 코드가 그 칸을 그대로 읽으므로 칩은 그걸 읽고(count·fill·`.brv126`) 눌림도 숨은 원래 단추로 넘김.
      오늘 카드가 접혀 있거나 둘 중 하나가 👁로 숨겨져 있으면 합치지 않음(일퀘 칸이 그대로 보임).
   ② 홈 맨 아래 접는 칸(🍽 식사·몸무게 · 🎲 뽑기·사냥 · 유리병) → 이웃한 것끼리 **한 카드처럼 이어 붙임**(테두리 하나·칸 사이 가는 선) — 칸·접기·`data-hid`·배치는 그대로, CSS 클래스만(`.gp204`·`.gf204`·`.gl204`).
   ③ 한 번짜리 이주 `C.mig204`: 🎲 뽑기·⏱ 사냥(gacha)·유리병(jars)을 홈에서 숨김(사용자 12/6 요청, 홈 배치 👁로 되살림 가능 — 지우거나 되돌리지 말 것).
   그리는 곳: `render`·`applyHome` 맨 바깥 `deco204()`(w184 `deco184` 뒤). */
(function(){
const FOLD204=['meal141','gacha','jars'];
const hb=id=>document.querySelector('#homeGrid .hblock[data-hid="'+id+'"]');
const on=el=>!!el&&!el.hidden;
let VOPEN=false;
function quest204(){
  const t=hb('today'),q=hb('quests'),tp=t&&t.querySelector('.panel');
  const merge=!!tp&&on(t)&&on(q)&&!t.classList.contains('collapsed')&&!(typeof ui!=='undefined'&&ui.homeEdit);
  q&&q.classList.toggle('x204',merge);
  let row=document.getElementById('qc204');
  if(!merge){if(row)row.remove();return}
  const cnt=((document.getElementById('questCount')||{}).textContent||'').replace(/\s/g,'');
  const m=cnt.match(/(\d+)\/(\d+)/),a=m?+m[1]:0,n=m?+m[2]:0;
  const fill=(document.getElementById('questFill')||{}).style;const pct=fill&&fill.width?parseFloat(fill.width)||0:(n?a/n*100:0);
  const done=n>0&&a>=n;
  const bv=q.querySelector('.brv126');
  const dt=bv?((bv.querySelector('.dt')||{}).textContent||'').trim():'',bn=bv?((bv.querySelector('.n')||{}).textContent||'').trim():'';
  const bdone=!!bv&&bv.classList.contains('done');
  const h=(n?`<button type="button" class="c204 q204${done?' ok':''}" data-q204="1" style="--p204:${pct}%" title="오늘의 일퀘 — 눌러서 자세히" aria-label="오늘의 일퀘 ${a}/${n} 자세히"><span class="bg204"></span><span class="tx204">🎁 일퀘 <b class="num">${a}/${n}</b>${done?' ✓':''}</span></button>`:'')
    +(bv?`<button type="button" class="c204 v204${bdone?' ok':''}" data-v204="1" aria-expanded="${VOPEN}" title="이번 주 용기 — 눌러서 펼치기"><span class="tx204">⚔ 용기 <span class="dt">${esc(dt)}</span> <b class="num">${esc(bn)}</b>${bdone?'':' <i>▾</i>'}</span></button>`:'');
  const body=`<div class="qc204r">${h}</div>`+(bv&&VOPEN?`<div class="qv204"><button type="button" class="btn sm" data-vgo204="rec">⚔ 용기 카드 골라 기록</button><button type="button" class="btn sm ghost" data-vgo204="set">하고 싶은 만큼 정하기</button><small class="muted">${/채우면/.test(bv.textContent)?'채우면 보상이 있어요':''}</small></div>`:'');
  if(!row){row=document.createElement('div');row.id='qc204';row.className='qc204';const pt=tp.querySelector('.ptitle');if(pt)pt.after(row);else tp.prepend(row)}
  if(row.innerHTML!==body)row.innerHTML=body;
}
function group204(){
  const g=document.getElementById('homeGrid');if(!g)return;
  g.querySelectorAll('.gp204').forEach(x=>x.classList.remove('gp204','gf204','gl204','gm204'));
  if(typeof ui!=='undefined'&&ui.homeEdit)return;
  const kids=[...g.querySelectorAll(':scope>.hblock,:scope>*>.hblock')];
  // 같은 줄(부모)의 이웃 중 보이는 접는 칸이 이어진 덩어리
  const run=[];const flush=()=>{if(run.length>=2)run.forEach((el,i)=>{el.classList.add('gp204');if(i===0)el.classList.add('gf204');else if(i===run.length-1)el.classList.add('gl204');else el.classList.add('gm204')});run.length=0};
  let prevParent=null;
  kids.forEach(el=>{
    const ok=!el.hidden&&FOLD204.includes(el.dataset.hid)&&!el.classList.contains('x184');
    if(!ok||el.parentNode!==prevParent){flush()}
    if(ok){run.push(el);prevParent=el.parentNode}else prevParent=null;
  });
  flush();
}
// 한 번짜리 이주(사용자 12/6): 🎲 뽑기·⏱ 사냥, 유리병 칸은 홈에서 숨김(👁 홈 배치에서 다시 켤 수 있음)
function mig204(){
  if(C.mig204||typeof ready==='undefined'||!ready||!C.ui)return;
  ['home','home1'].forEach(k=>{const a=C.ui[k];if(!Array.isArray(a))return;['gacha','jars'].forEach(id=>{const it=a.find(x=>x&&x[0]===id);if(it)it[1]=0;else a.push([id,0,'R'])})});
  C.mig204={at:Date.now()};
  try{save('config')}catch(e){console.error(e)}
  try{applyHome()}catch(e){console.error(e)}
}
function deco204(){
  if(!document.getElementById('homeGrid'))return;
  try{mig204()}catch(e){console.error(e)}
  [quest204,group204].forEach(f=>{try{f()}catch(e){console.error(e)}});
}
window.deco204=deco204;
render=(function(prev){return function(){const r=prev.apply(this,arguments);try{deco204()}catch(e){console.error(e)}return r}})(render);
applyHome=(function(prev){return function(){const r=prev.apply(this,arguments);try{deco204()}catch(e){console.error(e)}return r}})(applyHome);
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;
  const q=T.closest('[data-q204]');
  if(q){e.preventDefault();e.stopPropagation();const r=q.getBoundingClientRect();
    try{const row=document.querySelector('.hblock[data-hid="quests"] .q63row');if(row)row.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:r.left+r.width/2,clientY:r.bottom}));else if(typeof qSheet63==='function')qSheet63()}catch(x){console.error(x)}return}
  const v=T.closest('[data-v204]');
  if(v){e.preventDefault();e.stopPropagation();VOPEN=!VOPEN;quest204();return}
  const go=T.closest('[data-vgo204]');
  if(go){e.preventDefault();e.stopPropagation();
    const sel=go.dataset.vgo204==='set'?'.hblock[data-hid="quests"] .brv126 [data-w62="set"]':'.hblock[data-hid="quests"] .brv126 [data-sugbrave]';
    const b=document.querySelector(sel);if(b)b.click();return}
},true);
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['🏠 홈 카드 합치기','홈 → 오늘 카드 머리 밑 `🎁 일퀘 n/N` · `⚔ 용기 ○○ n/N` 칩','오늘의 일퀘 카드를 오늘 카드 칩 한 줄로(일퀘 칩=자세히 창, 용기 칩=펼쳐 기록·정하기). 맨 아래 접는 칸(식사·뽑기·유리병)은 한 카드처럼 이어 붙임.']])}})(F67);
})();
