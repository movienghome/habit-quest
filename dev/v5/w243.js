/* ================= v13.183 (w243): 작품 영역 — 홈에 '오늘 투자' 막대 + 눌러서 이번 주·누적 창 (사용자 12/15 '작품은 쌓이는 느낌·얼마큼 투자했는지가 안 보여요' → 시안 A) =================
   작품은 진척 영역(HP 밖)이라 홈엔 `📈 작품 Lv1 주 —` 글자 칩뿐이었음 → 몸·마음처럼 막대 한 줄(`.area.a242`: 오늘 타임 ÷ 하루 목표) + 작은 글 `오늘 n분 · 주 n일째 · 누적 n시간 ›`. 누르면 시트(`sheet242`):
   이번 주 시간·타임 · 요일별 막대 · 🔥 연속 n일 · 📅 주 n일 목표 · 누적 · 🔮 시나리오 병 · 목표 고치기(− ＋) · 영역 여정(`data-aj67="make"` 옛 칩은 숨겨 두고 그 단추로 엶).
   '타임' 세기: 날마다 max(작품 카드 `tm240` 기록의 타임 합, 뽀모도로 통계 줄(f:1)에서 작품 종류 수) — 작품 종류 = 카드 영역이 작품이거나 이름에 시나리오·작업일지·집필. 시간 = 타임 × 집중 분(기본 25).
   설정 `C.mk242={min(주 최소 기록 일수, 기본 3), max(주 최대, 기본 5)}` — 하루 목표는 없음(사용자 12/15: 목표는 주 3~5일 기록뿐). 점수·HP엔 영향 없음. 막대 = 이번 주 기록한 날 ÷ 최대, 눈금 = 최소. */
(function(){
const G=()=>{const m=C.mk242||{};let mn=Math.max(1,Math.min(7,Math.round(+m.min)||3)),mx=Math.max(1,Math.min(7,Math.round(+m.max)||5));if(mx<mn)mx=mn;return {min:mn,max:mx}};
const isMake=k=>{try{const c=cardOf207(k);return !!(c&&c.area==='make')||/시나리오|작업일지|집필/.test(String(k||''))}catch(e){return false}};
const isJ=k=>/작업일지/.test(String(k||''));
/* v13.219: 뽀모도로를 안 거치고 카드를 직접 기록한 것(작업일지 쓰기 등)도 1타임 — 카드에 타임별 표(tm240)가 없거나 뽀모도로가 만든 줄(pk240·pm205·🍅 메모)이 아닌 작품 카드 기록 */
const isPm=e=>!!(e.pk240||e.pm205||/^🍅/.test(e.note||''));
function dir(d){let n=0,j=0,min=0;try{((d&&d.entries)||[]).forEach(e=>{if(!e||e.type!=='good'||!e.aid||e.kind==='badge'||e.bk240||e.tm240||isPm(e))return;
  const jj=/작업일지/.test(String(e.name||''));if(!(e.area==='make'||jj))return;const c=Math.max(1,Math.round(+e.n||1));n+=c;if(jj){j+=c;min+=(+e.dur||0)}})}catch(x){}return {n,j,min}}
function jmap(){const m={};try{(pget88('-').log||[]).forEach(r=>{if(r&&r.f===1&&r.d&&isMake(r.k)&&isJ(r.k))m[r.d]=(m[r.d]||0)+1});Object.keys(DAYS).forEach(k=>{const x=dir(DAYS[k]);if(x.j)m[k]=(m[k]||0)+x.j})}catch(e){}return m}
function jminMap(){const m={};try{(pget88('-').log||[]).forEach(r=>{if(r&&r.f===1&&r.d&&isMake(r.k)&&isJ(r.k))m[r.d]=(m[r.d]||0)+((+r.s||0)/60)});Object.keys(DAYS).forEach(k=>{const x=dir(DAYS[k]);if(x.min)m[k]=(m[k]||0)+x.min})}catch(e){}return m}
function logMap(){const m={};try{(pget88('-').log||[]).forEach(r=>{if(r&&r.f===1&&r.d&&isMake(r.k))m[r.d]=(m[r.d]||0)+1})}catch(e){}return m}
const entCnt=d=>((d&&d.entries)||[]).reduce((s,e)=>s+((e&&e.tm240&&e.area==='make'&&e.type==='good')?(+e.tm240.cnt||1):0),0);
function stats(){const lm=logMap(),jm=jmap(),td=dateKey(),per=m=>Math.max(entCnt(DAYS[m]),lm[m]||0)+dir(DAYS[m]).n,jn=m=>Math.min(per(m),jm[m]||0),ws=weekStart(td),week=[0,1,2,3,4,5,6].map(i=>{const k=addDays(ws,i);return {k,n:per(k),j:jn(k)}});
  let total=0,totJ=0;const days=new Set([...Object.keys(DAYS),...Object.keys(lm)]);days.forEach(k=>{total+=per(k);totJ+=jn(k)});
  let streak=0,k=td;if(!per(k))k=addDays(k,-1);while(per(k)>0){streak++;k=addDays(k,-1)}
  const w=Math.max(10,(pget88('-').w||25));
  // v13.201: 작업일지는 25분을 못 채워도 1타임이고, 시간은 타이머에 기록한 그대로(집필은 타임×기본 분)
  const jmm=jminMap(),jmin=k=>{const c=jm[k]||0,n=jn(k);return c?(jmm[k]||0)*Math.min(1,n/c):0},minOf=k=>(per(k)-jn(k))*w+jmin(k);
  let totMin=0,totJMin=0;days.forEach(k=>{totMin+=minOf(k);totJMin+=jmin(k)});
  const wkMin=week.reduce((s,x)=>s+minOf(x.k),0),wkJMin=week.reduce((s,x)=>s+jmin(x.k),0);
  return {tMin:minOf(td),tJMin:jmin(td),wkMin,wkJMin,totMin,totJMin,today:per(td),todayJ:jn(td),totJ,wkJ:week.reduce((s,x)=>s+x.j,0),week,wkTot:week.reduce((s,x)=>s+x.n,0),wkDays:week.filter(x=>x.n>0).length,total,streak,w,td}}
const hm=min=>{min=Math.round(min);return min>=60?Math.floor(min/60)+'시간'+(min%60?' '+(min%60)+'분':''):min+'분'};
function jarPct(){try{const K=(pget88('-').kinds||[]).find(k=>/시나리오|집필/.test(k.name));const m=K&&pJar88(K);const j=m&&C.jars.find(x=>x.id===m.jar);if(!j)return null;const L=jarLayout(j);return {n:j.name,p:Math.round(Math.min(1,L.acc/L.cap)*100),full:L.full}}catch(e){return null}}
function deco(){try{const box=document.getElementById('areaBars');if(!box)return;const chip=box.querySelector('.pc101[data-aj67="make"]');if(chip)chip.style.display='none';
  const S=stats(),g=G(),pct=Math.min(100,Math.round(S.wkDays/g.max*100)),tick=Math.round(g.min/g.max*100);
  const sub=`오늘 ${(S.tMin<1&&S.today)?(S.today-S.todayJ?'집필 '+(S.today-S.todayJ)+'타임':'')+(S.todayJ?(S.today-S.todayJ?' · ':'')+'일지 '+S.todayJ+'타임':''):S.todayJ?'집필 '+hm(S.tMin-S.tJMin)+' · 일지 '+hm(S.tJMin):hm(S.tMin)} · 이번 주 ${S.wkDays}일째(목표 ${g.min}~${g.max}일) · 누적 ${hm(S.totMin)} ›`;
  const html=`<div class="area a242" data-a242="open" role="button" tabindex="0" aria-label="작품 투자 자세히 · ${esc(sub)}" title="작품 · 이번 주 기록한 날 (목표 ${g.min}~${g.max}일, HP에 안 들어가요) · 누르면 이번 주·누적"><b>작품</b><div class="track" style="position:relative"><div class="fill" style="width:${pct}%"></div><i aria-hidden="true" style="position:absolute;top:-1px;bottom:-1px;left:${tick}%;width:2px;background:rgba(0,0,0,.35)"></i></div><span class="num">${S.wkDays}일${S.wkDays>=g.min?' ✓':''}</span></div><div class="s242" data-a242="open">${esc(sub)}</div>`;
  let row=box.querySelector('.a242');
  if(!row){const anchor=box.querySelector('.pg101');const t=document.createElement('div');t.innerHTML=html;const kids=[...t.children];if(anchor)kids.forEach(x=>box.insertBefore(x,anchor));else kids.forEach(x=>box.appendChild(x))}
  else{const t=document.createElement('div');t.innerHTML=html;row.replaceWith(t.children[0]);const s=box.querySelector('.s242');if(s)s.replaceWith(t.children[0])}}catch(e){console.error(e)}}
function sheet(){const S=stats(),g=G(),jp=jarPct(),mx=Math.max(...S.week.map(x=>x.n),1),dn=['월','화','수','목','금','토','일'];
  const bars=S.week.map((x,i)=>{const h=Math.round(x.n/mx*56),hj=Math.round(x.j/mx*56),is=x.k===S.td;return `<div style="flex:1;text-align:center;font-size:11px;color:var(--muted,#6b7280)"><div style="height:60px;display:flex;align-items:flex-end"><span style="display:flex;flex-direction:column;width:100%;height:${Math.max(x.n?4:2,h)}px;border-radius:5px 5px 2px 2px;overflow:hidden;background:${x.n?(is?'var(--accent,#c98a3b)':'#cfd8f3'):'#e3e6ee'}">${x.j?`<i style="display:block;height:${Math.max(3,hj)}px;background:repeating-linear-gradient(45deg,rgba(255,255,255,.65) 0 3px,transparent 3px 6px)"></i>`:''}</span></div>${x.n?(x.j?(x.n-x.j)+'+'+x.j:x.n):'·'}<br>${is?'<b>오늘</b>':dn[i]}</div>`}).join('');
  const st=(lab,key,v)=>`<span class="tiny muted">${lab}</span> <button type="button" class="btn ghost sm" data-a242="${key}-" aria-label="${lab} 줄이기">−</button> <b>${v}</b> <button type="button" class="btn ghost sm" data-a242="${key}+" aria-label="${lab} 늘리기">＋</button>`;
  openSheet(`<div class="sh"><h3>🎬 작품 — 얼마나 투자했나</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div>
  <div style="display:grid;gap:10px"><div><div style="font-size:22px;font-weight:700">이번 주 ${hm(S.wkMin)} <span class="tiny muted">· ${S.wkTot}타임 (✍ 집필 ${S.wkTot-S.wkJ} + 📋 작업일지 ${S.wkJ})</span></div>
  <div style="display:flex;gap:6px;margin-top:6px">${bars}</div></div>
  <div class="row" style="gap:6px;flex-wrap:wrap"><span class="chip">🔥 연속 ${S.streak}일</span><span class="chip">📅 이번 주 ${S.wkDays}일 · 목표 ${g.min}~${g.max}일${S.wkDays>=g.min?' ✓':''}</span><span class="chip">누적 ${hm(S.totMin)} · ${S.total}타임</span><span class="chip">✍ 집필 ${hm(S.totMin-S.totJMin)} · 📋 일지 ${hm(S.totJMin)}</span>${jp?`<span class="chip">🔮 ${esc(jp.n)} 병 ${jp.p}%${jp.full?' · 가득 '+jp.full+'번':''}</span>`:''}</div>
  <p class="tiny muted" style="margin:0">막대 숫자 ‘집필+일지’, 빗금 부분이 작업일지예요. 홈 막대는 이번 주 기록한 날 수예요(눈금 = 최소 목표, 끝 = 최대). 하루 목표는 없어요. 타임 = 뽀모도로 한 번(집필·작업일지) 또는 카드로 직접 적은 횟수예요(작업일지 쓰기 카드를 그냥 기록해도 1타임). 시간은 집필은 타임 × ${S.w}분, 작업일지는 타이머에 기록한 시간 그대로예요(작업일지는 25분을 못 채워도 1타임). 점수·HP에는 영향이 없어요.</p>
  <div class="row" style="gap:10px;flex-wrap:wrap;align-items:center">${st('주 최소(일)','min',g.min)} ${st('주 최대(일)','max',g.max)}</div>
  <button type="button" class="btn ghost sm" data-a242="journey" style="justify-self:start">영역 여정(레벨) ›</button></div>`)}
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a242]');if(!b)return;e.preventDefault();e.stopPropagation();const a=b.dataset.a242;
  if(a==='open')sheet();
  else if(a==='journey'){closeSheet();setTimeout(()=>{const c=document.querySelector('.pc101[data-aj67="make"]');if(c)c.click()},50)}
  else{const m=Object.assign({},C.mk242||{}),g=G();let mn=g.min,mx=g.max;if(a==='min-')mn=Math.max(1,mn-1);if(a==='min+')mn=Math.min(7,mn+1);if(a==='max-')mx=Math.max(1,mx-1);if(a==='max+')mx=Math.min(7,mx+1);if(mx<mn){if(a[0]==='m'&&a.startsWith('min'))mx=mn;else mn=mx}
    m.min=mn;m.max=mx;delete m.goal;delete m.days;C.mk242=m;save('config');sheet();deco()}},true);
addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.matches&&e.target.matches('.a242[data-a242]')){e.preventDefault();sheet()}},true);
render=(function(prev){return function(){const r=prev.apply(this,arguments);try{deco()}catch(e){console.error(e)}return r}})(render);
/* v13.219: 다른 화면(할 일 등)에서 시작·동기화가 끝나면 막대를 안 그렸고(curView 검사), 홈으로 돌아와도 다시 그리지 않아 새로고침해야 떴음 → 화면 검사 없이 그리고, 홈 칸을 다시 그릴 때·화면이 바뀔 때·늦게 온 뽀모도로 기록이 들어올 때도 다시 */
renderHome=(function(prev){return function(){const r=prev.apply(this,arguments);try{deco()}catch(e){console.error(e)}return r}})(renderHome);
addEventListener('hashchange',()=>{try{deco()}catch(e){console.error(e)}});
let sg='';setInterval(()=>{try{const g=JSON.stringify([(pget88('-').log||[]).length,Object.keys(DAYS).length]);const box=document.getElementById('areaBars');if(box&&(g!==sg||!box.querySelector('.a242'))){sg=g;deco()}}catch(e){}},1500);
})();
