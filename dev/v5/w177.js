/* ================= v13.63 (w177): 컨디션 영역 상세 창 정리 + 영역별 경보 문구 (사용자 12/4 '오늘 왜 점수가 이런지 깔끔하게 · 마음은 괜찮지만 몸은 안 좋아요') =================
   · `infoFor('area:id')`(컨디션 영역)의 최종 결과를 다시 짜서 맨 위에 '몸 86 · ⚠ 주의가 필요해요', 그 아래 한 줄 흐름(아침 → 행동 → 식사 → 방치 → 오늘),
     '올리는 것·내리는 것'은 영역 카드 이름 나열 대신 **오늘 실제 기록**을 점수와 함께(큰 순 3개 + `그 외 n개`로 접음), 요즘 지표·영역 레벨·편집 단추는 접힌 '더 보기'로.
   · 숫자는 새로 계산하지 않고 이전 창(base44 `case 'area'` 외 감쌈들)이 그린 `.brk` 값을 읽어 씀 → 점수 규칙이 바뀌어도 어긋나지 않음. 행동 합과 안 맞는 차이는 '기타'로 채움.
   · `infoFor('hp')` 맨 위에 영역별 경보 줄(몸 주의 · 마음 좋음) — 색만으로 구분하지 않게 아이콘·글자. 기준: 70 이상 좋아요 · 40 이상 보통 · 그 아래 주의 */
(function(){
const lvl177=v=>v>=70?['✓','좋아요']:v>=40?['–','보통이에요']:['⚠','주의가 필요해요'];
const sg177=n=>(n>=0?'+':'−')+Math.abs(n);
function grp177(items){const top=items.slice(0,3),rest=items.slice(3);
  const li=x=>`<li style="display:flex;justify-content:space-between;gap:8px;padding:2px 0"><span>${esc(x.n)}${x.c>1?' <span class="tiny muted">×'+x.c+'</span>':''}</span><b class="num">${sg177(x.v)}</b></li>`;
  return `<ul style="list-style:none;margin:2px 0 0;padding:0">${top.map(li).join('')}</ul>${rest.length?`<details style="margin-top:2px"><summary class="tiny muted" style="cursor:pointer">그 외 ${rest.length}개 ${sg177(rest.reduce((t,x)=>t+x.v,0))}</summary><ul style="list-style:none;margin:2px 0 0;padding:0">${rest.map(li).join('')}</ul></details>`:''}`}
function rebuild177(r,id){
  const day=today(),ar=C.areas.find(x=>x.id===id);if(!ar||typeof r.b!=='string')return r;
  const tp=document.createElement('template');tp.innerHTML=r.b;const q=s=>tp.content.querySelector(s);
  const brk=q('.brk');if(!brk)return r;
  const sp=[...brk.children].map(x=>x.textContent.replace(/\s+/g,' ').trim()),rows=[];
  for(let i=0;i+1<sp.length;i+=2)rows.push([sp[i],sp[i+1]]);
  const num=s=>{const m=String(s).replace('−','-').match(/-?\d+/);return m?+m[0]:0};
  const today177=rows.length?num(rows[rows.length-1][1]):(areaValues(day)||{})[id]||0;
  const L=lvl177(today177);
  const base=rows.find(x=>/시작점/.test(x[0])),acts=rows.find(x=>/행동/.test(x[0])),meal=rows.find(x=>/^식사/.test(x[0]));
  const neg=rows.filter(x=>/^방치/.test(x[0]));
  // 오늘 실제 기록(영역 몫)
  const D=typeof spDay103==='function'?spDay103(day):day,m=new Map();let sum=0;
  let brv=0;(D.entries||[]).forEach(e=>{if(!e||e.area!==id||!+e.cond)return;if(typeof isBrave==='function'&&isBrave(e))brv+=+e.cond;const ca=e.aid&&e.kind==='act'?(C.actions||[]).find(x=>x.id===e.aid):null,nm0=ca?ca.name:(e.name||'기록'),nm=(typeof isBrave==='function'&&isBrave(e)?'⚔ ':'')+nm0,k=nm+'|'+(e.cond>0?'+':'-'),o=m.get(k)||{n:nm,v:0,c:0};o.v+=+e.cond;o.c+=(e.tm240?(+e.tm240.cnt||1):(+e.n||1));m.set(k,o);sum+=+e.cond});
  const actsV=acts?num(acts[1]):sum,diff=actsV-sum,items=[...m.values()];
  if(diff)items.push({n:'기타',v:diff,c:1});
  if(meal&&num(meal[1]))items.push({n:'식사',v:num(meal[1]),c:1});
  neg.forEach(x=>items.push({n:x[0].replace(/^방치:\s*/,'방치 · '),v:num(x[1]),c:1}));
  const ups=items.filter(x=>x.v>0).sort((a,b)=>b.v-a.v),dns=items.filter(x=>x.v<0).sort((a,b)=>a.v-b.v);
  const chip=(l,v,sign)=>`<span style="white-space:nowrap">${l} <b class="num">${sign?sg177(v):v}</b></span>`;
  const flow=[base?chip('아침',num(base[1])):'',acts?chip('행동',actsV-brv,1)+(brv?' <span class="muted">→</span> '+chip('⚔ 용기',brv,1):''):'',meal&&num(meal[1])?chip('식사',num(meal[1]),1):'',neg.length?chip('방치',neg.reduce((t,x)=>t+num(x[1]),0),1):''].filter(Boolean).join(' <span class="muted">→</span> ');
  // v13.190(w177): 합계가 0 아래로 내려가면 0에서 멈춤 — 올린 것이 안 반영된 걸로 보이던 것을 숫자로 풀어 줌(계산은 그대로)
  const raw177=(base?num(base[1]):0)+actsV+(meal?num(meal[1]):0)+neg.reduce((t,x)=>t+num(x[1]),0),upT=ups.reduce((t,x)=>t+x.v,0),dnT=dns.reduce((t,x)=>t+x.v,0);
  const floor177=raw177<0&&today177===0&&base?`<div class="fl190 small" style="margin:6px 0 0;padding:6px 8px;border:1px dashed var(--line);border-radius:8px"><b>0 아래로 내려가 있어요</b> — 아침 ${num(base[1])}에서 내린 것 ${sg177(dnT)}과 올린 것 ${sg177(upT)}을 다 더하면 <b class="num">${sg177(raw177)}</b>인데, 몸은 0 밑으로 안 내려가서 0으로 보여요. 올린 것은 <b>빠짐없이 들어가 있고</b>, 내린 것 ${sg177(dnT)}을 먼저 메꾸는 데 쓰였어요. <b>${-raw177}</b> 더 올리면 0에서 오르기 시작해요.</div>`:'';
  const cp=q('.cp103'),tr=q('.tr67'),btn=q('.row');
  const more=(tr?tr.outerHTML:'')+(btn?btn.outerHTML:'');
  r.b=`<div class="ar177">
    <div style="display:flex;align-items:baseline;gap:8px;flex-wrap:wrap"><span style="font-size:26px;font-weight:700" class="num">${today177}</span><b>${L[0]} ${esc(ar.name)} ${L[1]}</b></div>
    <div class="small" style="margin:4px 0 6px;display:flex;gap:4px 6px;flex-wrap:wrap">${flow}<span class="muted">→</span> <b>오늘 <span class="num">${today177}</span></b></div>
    ${floor177}
    ${cp?cp.outerHTML:''}
    <div style="margin-top:6px"><button type="button" class="chipbtn" data-brv248="1">⚔ 용기 기록 보기 ›</button></div>
    ${ups.length?`<div class="small" style="margin-top:6px"><b>▲ 올린 것</b>${grp177(ups)}</div>`:''}
    ${dns.length?`<div class="small" style="margin-top:6px"><b>▼ 내린 것</b>${grp177(dns)}</div>`:''}
    ${!ups.length&&!dns.length?`<p class="small muted" style="margin:6px 0 0">오늘은 이 영역에 기록이 아직 없어요.</p>`:''}
    <p class="tiny muted" style="margin:6px 0 0">다른 영역과 서로 메꿔지지 않아요.</p>
    ${more?`<details style="margin-top:6px"><summary class="tiny muted" style="cursor:pointer">더 보기 — 요즘 지표 · 영역 레벨 · 편집</summary>${more}</details>`:''}
  </div>`;
  return r}
infoFor=(function(prev){return function(k){const r=prev.apply(this,arguments);
  try{if(r&&typeof k==='string'){
    if(k.startsWith('area:')){const id=k.slice(5);if(akOf101(id)==='c')return rebuild177(r,id)}
    if(k==='hp'&&typeof r.b==='string'){const day=today(),av=areaValues(day)||{},cs=C.areas.filter(a=>akOf101(a.id)==='c');
      if(cs.length>1)r.b=`<div class="al177 small" style="display:flex;gap:4px 12px;flex-wrap:wrap;margin:0 0 6px">${cs.map(a=>{const l=lvl177(av[a.id]||0);return `<span><b>${l[0]} ${esc(a.name)}</b> <span class="num">${av[a.id]||0}</span> · ${l[1]}</span>`}).join('')}</div>`+r.b}}}catch(e){console.error(e)}
  return r}})(infoFor);
})();
