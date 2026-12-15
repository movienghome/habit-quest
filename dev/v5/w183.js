/* ================= v13.67 (w183): 보조 영역 여러 개 — '더하기'(사용자 12/4 B 선택, 경제 몫은 뺌) =================
   카드 a.ar2s=[{a:영역 id,p:몫%}] — 주 영역 점수는 100% 그대로, 보조 영역마다 컨디션의 p%를 '덤'으로 더 줌(예: 마음 카드 +10 → 마음 +10 · 몸 +7 · 생활 +3).
   · 기록할 때 applyEntry 감싸개가 e.ar2s를 찍음(카드를 나중에 바꿔도 지난 기록은 그대로). 나쁜 카드면 덤도 같은 부호(▼도 같이 번짐).
   · 계산은 spDay103(w103, 이름으로 불림)을 감싸 덤 조각(sp103:2, id 끝 '~2', xp·gold 0)을 더함 → areaValues·overallOf·bodyDelta102·hpParts101이 같이 따라옴.
     몸 덤은 몸 막대라서 '몸 최대'에 그대로 걸림. 🔋 밖 영역(생활 🧺·작품 📈) 덤은 HP에 안 들어감(inHP101).
   · 💰 경제 종류('m') 영역은 덤으로 못 고름(사용자 12/4 — 경제 몫은 뺌).
   · 옛 '나눠 주기'(a.ar2·a.r2, v10.4)는 그대로 둠 — 카드 편집 칩 줄에 '나눔 n%'로 보이고, ×로 빼고 다시 넣으면 더하기가 됨.
   · 편집: 카드 편집 칩 줄 `＋ 보조 영역` 고르기 → 칩 `＋마음 [30%▾] ×`(한 줄 안). 기록 창 미리보기·카드 글자(metaChips)에도 덤. */
(function(){
const PS=[10,20,30,50,70,100];
const an=id=>((C.areas||[]).find(x=>x.id===id)||{}).name||'';
const okA=(id,main)=>id&&id!==main&&(C.areas||[]).some(x=>x.id===id)&&(typeof akOf101!=='function'||akOf101(id)!=='m');
function list(a){return Array.isArray(a&&a.ar2s)?a.ar2s.filter(x=>x&&okA(x.a,a.area)).map(x=>({a:x.a,p:Math.max(1,Math.min(100,Math.round(+x.p||30)))})):[]}
window.ar2sOf183=list;
const pieces=e=>(Array.isArray(e&&e.ar2s)&&e.cond)?e.ar2s.filter(x=>x&&x.a&&x.a!==e.area&&C.areas.some(z=>z.id===x.a)).map(x=>({a:x.a,c:Math.round(e.cond*Math.max(1,Math.min(100,+x.p||0))/100)})).filter(x=>x.c):[];

/* ---- 기록에 찍기 ---- */
applyEntry=(function(prev){return function(day,e){try{if(e&&e.ar2s===undefined&&e.aid&&e.cond&&e.kind==='act'){const a=C.actions.find(x=>x.id===e.aid),L=list(a).filter(x=>x.a!==e.area);if(L.length)e.ar2s=L}}catch(x){console.error(x)}
  return prev.apply(this,arguments)}})(applyEntry);

/* ---- 계산: 덤 조각 더하기 ---- */
spDay103=(function(prev){return function(day){const r=prev.apply(this,arguments);
  try{if(!r||!Array.isArray(r.entries)||!r.entries.some(e=>e&&e.ar2s&&e.cond))return r;const es=[],O=new Map(((day&&day.entries)||[]).map(x=>[x&&x.id,x]));
    r.entries.forEach(e=>{const P=e&&!e.sp103?pieces(e):(e&&e.sp103===1?pieces(O.get(e.id)||e):[]);   // 옛 나눔 주 조각은 나누기 전 점수로 덤
      es.push(P.length?Object.assign({},e,{ar2s:undefined}):e);
      P.forEach(x=>es.push(Object.assign({},e,{id:String(e.id)+'~2',area:x.a,cond:x.c,ar2s:undefined,ar2:undefined,sp103:2,xp:0,gold:0})))});
    return Object.assign({},r,{entries:es})}catch(x){console.error(x);return r}}})(spDay103);

/* ---- 카드 글자 ---- */
metaChips=(function(prev){return function(a){const h=prev.apply(this,arguments);
  try{const L=list(a);if(L.length&&(+a.cond||(a.opts||[]).some(o=>o&&+o.cond)))return h+L.map(x=>`<span class="g96 ar103g" title="컨디션의 ${x.p}%를 ${esc(an(x.a))}에도 더 줘요">＋${esc(an(x.a))}</span>`).join('')}catch(e){}
  return h}})(metaChips);

/* ---- 기록 창 미리보기 ---- */
drawDoneSheet=(function(prev){return function(){const r=prev.apply(this,arguments);
  try{const S=sheetCtx,a=S&&S.a,p=$('sxPrev');if(a&&p&&(!S.e||S.e.kind==='act')&&!p.querySelector('.sp183')){const L=list(a),pv=sheetPreview()||{};
    const P=pieces({ar2s:L,cond:pv.cond,area:S.area||pv.area});
    if(P.length)p.insertAdjacentHTML('beforeend',`<span class="tiny muted sp183">＋ 덤 ${P.map(x=>`${esc(an(x.a))} ${x.c>0?'+':''}${x.c}`).join(' · ')}</span>`)}}catch(e){console.error(e)}
  return r}})(drawDoneSheet);

/* ---- 카드 편집: 칩 줄 ---- */
function uiH(a){const L=list(a),used=new Set(L.map(x=>x.a));
  const chips=L.map((x,i)=>`<span class="c95 ad183c" title="컨디션의 ${x.p}%를 ${esc(an(x.a))}에도 더 줘요">＋${esc(an(x.a))} <select data-ad183p="${i}" aria-label="${esc(an(x.a))} 덤 몫">${PS.map(v=>`<option value="${v}" ${v===x.p?'selected':''}>${v}%</option>`).join('')}</select><button type="button" data-ad183x="${i}" aria-label="${esc(an(x.a))} 덤 빼기">×</button></span>`).join('');
  const opts=(C.areas||[]).filter(z=>okA(z.id,a.area)&&!used.has(z.id)&&z.id!==a.ar2);
  const sel=opts.length?`<select class="c95 def95 ad183s" data-ad183="1" aria-label="보조 영역 더하기(주 영역 점수는 그대로, 덤으로 더 줌)"><option value="">＋ 보조 영역</option>${opts.map(z=>`<option value="${esc(z.id)}">＋ ${esc(z.name)}에도 덤</option>`).join('')}</select>`:'';
  return chips+sel}
function draw(){const sc=$('sheetC'),S=sheetCtx,a=S&&S.aedit&&C.actions.find(x=>x.id===S.aedit);if(!sc||!a)return;const row=sc.querySelector('.r95');if(!row)return;
  let box=row.querySelector('.ad183');if(!box){box=document.createElement('span');box.className='ad183';
    const o1=row.querySelector('select.r103')||row.querySelector('select.ar103')||row.querySelector('[data-ae="hk101"]')||row.querySelector('[data-ae="area"]');if(o1)o1.after(box);else row.appendChild(box)}
  /* 옛 나눠 주기 선택(w103)은 이미 정한 카드에만 — 새로 고르는 길은 덤 하나로 */
  const s1=row.querySelector('select.ar103'),s2=row.querySelector('select.r103');
  if(s1){const has=!!ar2Of103(a);s1.classList.toggle('hid78',!has);if(has){const o=s1.querySelector('option[value=""]');if(o)o.textContent='나눔 빼기';[...s1.options].forEach(x=>{if(x.value)x.textContent=`⇆ ${an(x.value)}에 나눔(옛)`})}}
  if(s2&&s1&&s1.classList.contains('hid78'))s2.classList.add('hid78');
  box.innerHTML=uiH(a)}
openActionEditor=(function(prev){return function(){const r=prev.apply(this,arguments);try{draw()}catch(e){console.error(e)}return r}})(openActionEditor);
function curA(){const S=sheetCtx;return S&&S.aedit&&C.actions.find(x=>x.id===S.aedit)}
addEventListener('change',e=>{const t=e.target;if(!t||!t.dataset)return;const a=curA();if(!a)return;
  if(t.dataset.ad183!=null){e.stopPropagation();const v=t.value;if(!v)return;a.ar2s=list(a).concat([{a:v,p:30}]);save('config');draw();toast(`＋ ${an(v)}에도 컨디션 30%를 덤으로 줘요 (주 영역은 그대로)`);return}
  if(t.dataset.ad183p!=null){e.stopPropagation();const L=list(a),i=+t.dataset.ad183p;if(!L[i])return;L[i].p=+t.value||30;a.ar2s=L;save('config');draw();return}
  if(t.matches&&t.matches('select.ar103'))setTimeout(draw,0)},true);
addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-ad183x]');if(!t)return;e.preventDefault();e.stopPropagation();const a=curA();if(!a)return;
  const L=list(a),i=+t.dataset.ad183x,x=L[i];if(!x)return;L.splice(i,1);if(L.length)a.ar2s=L;else delete a.ar2s;save('config');draw();
  try{toastAct(`${an(x.a)} 덤을 뺐어요`,'되돌리기',()=>{a.ar2s=list(a).concat([x]);save('config');draw()})}catch(_){toast(`${an(x.a)} 덤을 뺐어요`)}},true);


/* v13.180: '오늘 한 일' 줄에 보조 영역 점수도 작은 칩으로 — 점수(spDay103)엔 들어가는데 줄(logRow)은 주 영역 컨디션만 적어 덤이 안 보였음.
   덤(e.ar2s, 모든 카드) + 옛 나눔(e.ar2·sp103: 주 영역은 나눈 뒤 값으로 고쳐 적음) 둘 다. */
function side183(e){const P=pieces(e).map(x=>({a:x.a,c:x.c})),out={P,main:null};
  try{if(typeof sp103==='function'&&e&&e.ar2&&e.ar2!==e.area){const c2=sp103(e);if(c2&&C.areas.some(a=>a.id===e.ar2)){P.push({a:e.ar2,c:c2});out.main=e.cond-c2}}}catch(x){}
  return out}
logRow=(function(prev){return function(date,e){let h=prev.apply(this,arguments);
  try{const S=side183(e);if(S.P.length&&typeof h==='string'){const nm=id=>{const ar=C.areas.find(z=>z.id===id);return ar?ar.name:id};
    const t=S.P.map(x=>`<span class="d183" title="보조 영역 점수(덤)">${esc(nm(x.a))} ${x.c>0?'+':'−'}${Math.abs(x.c)}</span>`).join('');
    const k='<span class="num muted tiny">',i=h.lastIndexOf(k);if(i>=0){const j=h.indexOf('</span>',i+k.length),inner=h.slice(i+k.length,j);
      const main=e.cond?nm(e.area)+' '+(e.cond>0?'+':'−')+Math.abs(e.cond):'',m=main?inner.indexOf(main):-1;
      if(m>=0){let mt=main;if(S.main!=null)mt=nm(e.area)+' '+(S.main>0?'+':'−')+Math.abs(S.main);const a0=i+k.length+m;h=h.slice(0,a0)+mt+t+h.slice(a0+main.length)}
      else h=h.slice(0,i+k.length)+t+' '+h.slice(i+k.length)}}}catch(x){console.error(x)}return h}})(logRow);
{const st=document.createElement('style');st.textContent='.d183{display:inline-block;margin-left:3px;font-size:10px;line-height:1.35;padding:0 5px;border-radius:999px;border:1px solid var(--line);white-space:nowrap;vertical-align:1px}.d183::before{content:"＋";opacity:.6;margin-right:1px}';document.head.appendChild(st)}
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['＋ 보조 영역 여러 개(덤)','편집 → 행동/습관 → 카드 이름 → 칩 줄 `＋ 보조 영역`','한 카드가 여러 영역에 걸칠 때: 주 영역 점수는 그대로 두고, 고른 영역마다 컨디션의 몇 %를 덤으로 더 줘요(예: 마음 카드인데 몸 70% · 생활 30%). 몸 덤은 몸 최대에 걸려요. 경제 영역은 못 골라요. 옛 ⇆ 나눔(점수를 나눠 갖던 방식)은 이미 정한 카드에만 남아 있어요.',()=>{location.hash='#edit'},'보조 영역 여러 개 덤 더하기 몸 마음 생활']])}})(F67);
})();
