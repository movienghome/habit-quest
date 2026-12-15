/* ================= v13.183 (w243): 작품 영역 — 홈에 '오늘 투자' 막대 + 눌러서 이번 주·누적 창 (사용자 12/15 '작품은 쌓이는 느낌·얼마큼 투자했는지가 안 보여요' → 시안 A) =================
   작품은 진척 영역(HP 밖)이라 홈엔 `📈 작품 Lv1 주 —` 글자 칩뿐이었음 → 몸·마음처럼 막대 한 줄(`.area.a242`: 오늘 타임 ÷ 하루 목표) + 작은 글 `오늘 n분 · 주 n일째 · 누적 n시간 ›`. 누르면 시트(`sheet242`):
   이번 주 시간·타임 · 요일별 막대 · 🔥 연속 n일 · 📅 주 n일 목표 · 누적 · 🔮 시나리오 병 · 목표 고치기(− ＋) · 영역 여정(`data-aj67="make"` 옛 칩은 숨겨 두고 그 단추로 엶).
   '타임' 세기: 날마다 max(작품 카드 `tm240` 기록의 타임 합, 뽀모도로 통계 줄(f:1)에서 작품 종류 수) — 작품 종류 = 카드 영역이 작품이거나 이름에 시나리오·작업일지·집필. 시간 = 타임 × 집중 분(기본 25).
   설정 `C.mk242={goal(하루 타임, 기본 4), days(주 일수, 기본 5)}` — 점수·HP엔 영향 없음. 막대는 목표를 넘어도 100%(글자는 n/목표 그대로). */
(function(){
const G=()=>{const m=C.mk242||{};return {goal:Math.max(1,Math.min(20,Math.round(+m.goal)||4)),days:Math.max(1,Math.min(7,Math.round(+m.days)||5))}};
const isMake=k=>{try{const c=cardOf207(k);return !!(c&&c.area==='make')||/시나리오|작업일지|집필/.test(String(k||''))}catch(e){return false}};
const isJ=k=>/작업일지/.test(String(k||''));
function jmap(){const m={};try{(pget88('-').log||[]).forEach(r=>{if(r&&r.f===1&&r.d&&isMake(r.k)&&isJ(r.k))m[r.d]=(m[r.d]||0)+1})}catch(e){}return m}
function logMap(){const m={};try{(pget88('-').log||[]).forEach(r=>{if(r&&r.f===1&&r.d&&isMake(r.k))m[r.d]=(m[r.d]||0)+1})}catch(e){}return m}
const entCnt=d=>((d&&d.entries)||[]).reduce((s,e)=>s+((e&&e.tm240&&e.area==='make'&&e.type==='good')?(+e.tm240.cnt||1):0),0);
function stats(){const lm=logMap(),jm=jmap(),td=dateKey(),per=m=>Math.max(entCnt(DAYS[m]),lm[m]||0),jn=m=>Math.min(per(m),jm[m]||0),ws=weekStart(td),week=[0,1,2,3,4,5,6].map(i=>{const k=addDays(ws,i);return {k,n:per(k),j:jn(k)}});
  let total=0,totJ=0;const days=new Set([...Object.keys(DAYS),...Object.keys(lm)]);days.forEach(k=>{total+=per(k);totJ+=jn(k)});
  let streak=0,k=td;if(!per(k))k=addDays(k,-1);while(per(k)>0){streak++;k=addDays(k,-1)}
  const w=Math.max(10,(pget88('-').w||25));
  return {today:per(td),todayJ:jn(td),totJ,wkJ:week.reduce((s,x)=>s+x.j,0),week,wkTot:week.reduce((s,x)=>s+x.n,0),wkDays:week.filter(x=>x.n>0).length,total,streak,w,td}}
const hm=min=>{min=Math.round(min);return min>=60?Math.floor(min/60)+'시간'+(min%60?' '+(min%60)+'분':''):min+'분'};
function jarPct(){try{const K=(pget88('-').kinds||[]).find(k=>/시나리오|집필/.test(k.name));const m=K&&pJar88(K);const j=m&&C.jars.find(x=>x.id===m.jar);if(!j)return null;const L=jarLayout(j);return {n:j.name,p:Math.round(Math.min(1,L.acc/L.cap)*100),full:L.full}}catch(e){return null}}
function deco(){try{const box=document.getElementById('areaBars');if(!box||curView()!=='home')return;const chip=box.querySelector('.pc101[data-aj67="make"]');if(chip)chip.style.display='none';
  const S=stats(),g=G(),pct=Math.min(100,Math.round(S.today/g.goal*100));
  const sub=`오늘 ${S.todayJ?'집필 '+hm((S.today-S.todayJ)*S.w)+' · 일지 '+hm(S.todayJ*S.w):hm(S.today*S.w)} · 이번 주 ${S.wkDays}일째 · 누적 ${hm(S.total*S.w)} ›`;
  const html=`<div class="area a242" data-a242="open" role="button" tabindex="0" aria-label="작품 투자 자세히 · ${esc(sub)}" title="작품 · 오늘 한 타임 ÷ 하루 목표 (HP에 안 들어가요) · 누르면 이번 주·누적"><b>작품</b><div class="track"><div class="fill" style="width:${pct}%"></div></div><span class="num" title="오늘 한 타임 ${S.today} · 하루 목표 ${g.goal}">${Math.min(S.today,g.goal)}/${g.goal}${S.today>=g.goal?' ✓':''}${S.today>g.goal?' +'+(S.today-g.goal):''}</span></div><div class="s242" data-a242="open">${esc(sub)}</div>`;
  let row=box.querySelector('.a242');
  if(!row){const anchor=box.querySelector('.pg101');const t=document.createElement('div');t.innerHTML=html;const kids=[...t.children];if(anchor)kids.forEach(x=>box.insertBefore(x,anchor));else kids.forEach(x=>box.appendChild(x))}
  else{const t=document.createElement('div');t.innerHTML=html;row.replaceWith(t.children[0]);const s=box.querySelector('.s242');if(s)s.replaceWith(t.children[0])}}catch(e){console.error(e)}}
function sheet(){const S=stats(),g=G(),jp=jarPct(),mx=Math.max(g.goal,...S.week.map(x=>x.n),1),dn=['월','화','수','목','금','토','일'];
  const bars=S.week.map((x,i)=>{const h=Math.round(x.n/mx*56),hj=Math.round(x.j/mx*56),is=x.k===S.td;return `<div style="flex:1;text-align:center;font-size:11px;color:var(--muted,#6b7280)"><div style="height:60px;display:flex;align-items:flex-end"><span style="display:flex;flex-direction:column;width:100%;height:${Math.max(x.n?4:2,h)}px;border-radius:5px 5px 2px 2px;overflow:hidden;background:${x.n?(is?'var(--accent,#c98a3b)':'#cfd8f3'):'#e3e6ee'}">${x.j?`<i style="display:block;height:${Math.max(3,hj)}px;background:repeating-linear-gradient(45deg,rgba(255,255,255,.65) 0 3px,transparent 3px 6px)"></i>`:''}</span></div>${x.n?(x.j?(x.n-x.j)+'+'+x.j:x.n):'·'}<br>${is?'<b>오늘</b>':dn[i]}</div>`}).join('');
  const st=(lab,key,v)=>`<span class="tiny muted">${lab}</span> <button type="button" class="btn ghost sm" data-a242="${key}-" aria-label="${lab} 줄이기">−</button> <b>${v}</b> <button type="button" class="btn ghost sm" data-a242="${key}+" aria-label="${lab} 늘리기">＋</button>`;
  openSheet(`<div class="sh"><h3>🎬 작품 — 얼마나 투자했나</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div>
  <div style="display:grid;gap:10px"><div><div style="font-size:22px;font-weight:700">이번 주 ${hm(S.wkTot*S.w)} <span class="tiny muted">· ${S.wkTot}타임 (✍ 집필 ${S.wkTot-S.wkJ} + 📋 작업일지 ${S.wkJ})</span></div>
  <div style="display:flex;gap:6px;margin-top:6px">${bars}</div></div>
  <div class="row" style="gap:6px;flex-wrap:wrap"><span class="chip">🔥 연속 ${S.streak}일</span><span class="chip">📅 주 ${g.days}일 목표 ${S.wkDays}/${g.days}${S.wkDays>=g.days?' ✓':''}</span><span class="chip">누적 ${hm(S.total*S.w)} · ${S.total}타임</span><span class="chip">✍ 집필 ${hm((S.total-S.totJ)*S.w)} · 📋 일지 ${hm(S.totJ*S.w)}</span>${jp?`<span class="chip">🔮 ${esc(jp.n)} 병 ${jp.p}%${jp.full?' · 가득 '+jp.full+'번':''}</span>`:''}</div>
  <p class="tiny muted" style="margin:0">막대 숫자 ‘집필+일지’, 빗금 부분이 작업일지예요. 홈 막대 ‘4/4 ✓ +1’은 하루 목표 4타임을 채웠고 1타임 더 했다는 뜻이에요. 타임 = 뽀모도로 한 번(집필·작업일지) 또는 카드로 적은 횟수예요. 시간은 타임 × ${S.w}분으로 셈해요. 점수·HP에는 영향이 없어요.</p>
  <div class="row" style="gap:10px;flex-wrap:wrap;align-items:center">${st('하루 목표(타임)','goal',g.goal)} ${st('주 목표(일)','days',g.days)}</div>
  <button type="button" class="btn ghost sm" data-a242="journey" style="justify-self:start">영역 여정(레벨) ›</button></div>`)}
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a242]');if(!b)return;e.preventDefault();e.stopPropagation();const a=b.dataset.a242;
  if(a==='open')sheet();
  else if(a==='journey'){closeSheet();setTimeout(()=>{const c=document.querySelector('.pc101[data-aj67="make"]');if(c)c.click()},50)}
  else{const m=Object.assign({},C.mk242||{}),g=G();if(a==='goal-')m.goal=Math.max(1,g.goal-1);if(a==='goal+')m.goal=Math.min(20,g.goal+1);if(a==='days-')m.days=Math.max(1,g.days-1);if(a==='days+')m.days=Math.min(7,g.days+1);
    if(!m.goal)m.goal=g.goal;if(!m.days)m.days=g.days;C.mk242=m;save('config');sheet();deco()}},true);
addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.matches&&e.target.matches('.a242[data-a242]')){e.preventDefault();sheet()}},true);
render=(function(prev){return function(){const r=prev.apply(this,arguments);try{deco()}catch(e){console.error(e)}return r}})(render);
})();
