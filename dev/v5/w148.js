/* ================= v13.28 (w148): 생활 = 🧺 관리 상태 막대 (HP 밖) — 사용자 11/27 밤 선택 =================
   영역 종류 C.ak101에 네 번째 종류 'k'(🧺 관리)를 더함. 관리 영역은 HP에 안 들어가고(inHP101은 'c'만 셈),
   홈 영역 막대 줄에 '관리 상태' 막대로 나옴 — 값 = 제때 하고 있는 관리 할 일 비율(그날 점수가 아님).
   · 관리 할 일 = careAll76()(끝내지 않은 관리) 중 묶음 머리(isFold132)는 뺌. 밀림 = 차례 날짜(due)가 어제 이전 — 오늘 차례는 아직 제때.
   · 값 = round(100 × 제때 / 전체). 관리 할 일이 없으면 '—'. 지금 상태라 홈 날짜 칩(어제 등)과 관계없이 늘 지금 값.
   · 막대 누르기 = 영역 설명 창(data-info="area:id") 맨 위에 제때/밀림 수 · 밀린 것 목록 · 🧽 관리 창 열기.
   · 한 번짜리 C.f5mig148: v13.27에서 'p'(진척)로 바꾼 생활만 'k'로. 되돌리기 = 영역 막대 → 이 영역은 → 다른 종류.
   · 진척 칩(prog101, w102 것을 다시 선언)은 'k' 영역을 빼고 그림. 경제('m')는 v13.28b부터 💰 골드·참음 칩 하나(econH). */
(function(){
AK101.k=['🧺','관리'];
function late148(t,k){return !!(t&&t.due&&t.due<k)}
window.care148=function(){const k=midKey68();let all=[];try{all=careAll76().filter(t=>!(typeof isFold132==='function'&&isFold132(t)))}catch(e){}
  const late=all.filter(t=>late148(t,k)).sort((a,b)=>String(a.due).localeCompare(String(b.due)));
  return {n:all.length,ok:all.length-late.length,late,v:all.length?Math.round(100*(all.length-late.length)/all.length):null,k}};
function mig(){if(!C||!ready72()||C.f5mig148||!C.f4mig147||!C.ak101)return;
  const a=(C.areas||[]).find(x=>x.id==='life'||x.name==='생활');
  const ch=!!(a&&C.ak101[a.id]==='p');if(ch)C.ak101=Object.assign({},C.ak101,{[a.id]:'k'});
  C.f5mig148=1;save('config');return ch}
render=(function(prev){return function(){let ch=false;try{ch=mig()}catch(e){console.error(e)}const r=prev.apply(this,arguments);
  try{if(!ch&&!C.f5mig148&&mig())setTimeout(()=>render(),0)}catch(e){console.error(e)}return r}})(render);   // w147 f4mig147가 이번 렌더에서 막 켜졌으면 뒤에서 한 번 더
function barH(a){const c=care148(),v=c.v;
  const tip=`${a.name} · 🧺 관리 상태 — HP에 안 들어가요. ${c.n?(c.late.length?`⏳ 밀린 관리 ${c.late.length}개`:'✓ 밀린 관리 없음')+` · 제때 ${c.ok}/${c.n}`:'관리 할 일 없음'} · 누르면 밀린 것`;
  return `<div class="area k148" data-info="area:${esc(a.id)}" title="${esc(tip)}"><b>${esc(a.name)}</b><div class="track"><div class="fill ${v!=null&&v<35?'low':''}" style="width:${v==null?0:v}%"></div></div><span class="num">${v==null?'—':'⏳'+c.late.length}</span></div>`}   // v13.66: 숫자 칸 = 밀린 관리 개수(사용자 12/4 — 비율보다 개수), 막대 길이는 그대로 제때 비율
renderHome=(function(prev){return function(day,av){const r=prev.apply(this,arguments);
  try{if(on101()){const el=$('areaBars');if(el&&!el.querySelector('.k148')){const ks=C.areas.filter(a=>akOf101(a.id)==='k');
    if(ks.length){const h=ks.map(barH).join(''),pg=el.querySelector('.pg101');if(pg)pg.insertAdjacentHTML('beforebegin',h);else el.insertAdjacentHTML('beforeend',h);el.classList.add('k3148')}}}}catch(e){console.error(e)}
  return r}})(renderHome);
/* 진척 칩: 관리('k') 영역은 막대로 갔으니 칩에서 뺌 — w102 prog101을 그대로 옮기고 거르기만 바꿈 */
prog101=function(){
  const ps=C.areas.filter(a=>{const k=akOf101(a.id);return k!=='c'&&k!=='k'});if(!ps.length)return '';
  const W=areaWeek66(weekStart(gk76())),T=areaTotal66(),la=lastAct101(),td=gk76(),sn=stall101();
  let em=0;
  return `<div class="pg101 pg102" role="group" aria-label="진척·경제 영역 (HP와 따로)">${ps.map(a=>{const k=akOf101(a.id);if(k==='m'){if(em++)return '';try{return econH(a)}catch(e){console.error(e)}}
    const L=aLevel67(T[a.id]||0),wx=(W[a.id]||{}).xp||0,lk=la[a.id],gap=lk?diffDays(td,lk):null,st=gap!=null&&gap>=sn;
    return `<button type="button" class="pc101${st?' st101':''}" data-aj67="${esc(a.id)}" title="${esc(a.name)} · ${AK101[k][1]} · 영역 Lv.${L.lv} · 이번 주 ✨${wx} — HP에 안 들어가요. 누르면 영역 여정${lk?` · 마지막 ${fmtD(lk)}`:''}">${AK101[k][0]} <span class="nm102">${esc(a.name)}</span> <b class="num">Lv${L.lv}</b> <small class="num">${wx?'주✨'+wx:'주 —'}</small>${st?` <small class="st">⏸${gap}일</small>`:''}</button>`}).join('')}</div>`};
/* v13.28b: 💰 경제 칩 = 이번 달 골드 ▲번 것 ▼쓴 것 + 참음 n번(금액 없이) — 실제 돈(원)은 안 보임(사용자: 가계부도 쓰는데 앱에서까지 돈을 보면 부담).
   골드는 기록(DAYS[날].entries)의 gold 합(골드 장부와 같은 셈). 참음 = 이번 달 충동 적기(imp110) 중 참음 확정(st110==='h')인 것 — 🍰·🛍 합.
   누르면 상점 → 📒 골드 장부를 펼침. 경제 종류('m') 영역이 여럿이어도 칩은 하나(골드는 하나라서). */
/* v13.29: ▼를 🛒 쓴 것(상점 구매 kind 'buy')과 ▼ 깎인 것(나쁜 행동 감점 등)으로 나눔(사용자: 감점은 쓴 게 아님) ·
   충동 = 참음(h) + 바꿈(w, 더 저렴한 것으로 — 사용자 11/27 '참음에 넣기') / 참지 못함(g) → 칩은 '참음 n/m'(m = 확정한 충동 수, 열린 건 안 셈) */
window.econ148=function(){const td=gk76(),m0=td.slice(0,7)+'-01';let inn=0,buy=0,cut=0,hf=0,hb=0,sw=0,g=0;
  Object.keys(DAYS).forEach(k=>{if(k<m0||k>td)return;const d=DAYS[k];
    ((d&&d.entries)||[]).forEach(e=>{const v=+(e&&e.gold)||0;if(v>0)inn+=v;else if(v<0){if(e.kind==='buy')buy-=v;else cut-=v}});
    try{list110(k).forEach(x=>{const s=st110(x);if(s==='h'||s==='w'){if(s==='w')sw++;if(x.k==='b')hb++;else hf++}else if(s==='g')g++})}catch(_){}});
  const h=hf+hb;return {inn,buy,cut,out:buy+cut,hf,hb,sw,h,g,n:h+g}};
function econH(a){const E=econ148(),n=v=>Math.round(v).toLocaleString();
  const tip=`${a.name} · 이번 달 골드 ▲ 번 것 ${n(E.inn)} · 🛒 쓴 것 ${n(E.buy)} · ▼ 깎인 것 ${n(E.cut)}${E.n?` · 충동 참음 ${E.h}번(🍰 ${E.hf} · 🛍 ${E.hb}${E.sw?` · 바꿈 ${E.sw}`:''}) · 참지 못함 ${E.g}번`:''} — HP에 안 들어가요. 실제 돈은 안 보여요. 누르면 골드 장부`;
  return `<button type="button" class="pc101 ec148" data-ec148="1" title="${esc(tip)}" aria-label="${esc(tip)}">💰 <span class="nm102">${esc(a.name)}</span> <b class="num">▲${n(E.inn)}</b>${E.buy?` <small class="num">🛒${n(E.buy)}</small>`:''}${E.cut?` <small class="num">▼${n(E.cut)}</small>`:''}${E.n?` <small class="hd148">참음 ${E.h}/${E.n}</small>`:''}</button>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ec148]');if(!b)return;e.preventDefault();e.stopPropagation();
  location.hash='#shop';setTimeout(()=>{try{const d=document.getElementById('gl145');if(d){d.open=true;d.scrollIntoView({block:'start',behavior:'smooth'})}}catch(_){}},250)},true);
/* 영역 설명 창: 관리 영역이면 맨 위에 관리 상태 */
infoFor=(function(prev){return function(k){const r=prev.apply(this,arguments);
  try{if(r&&k&&k.startsWith('area:')&&akOf101(k.slice(5))==='k'){const c=care148(),td=c.k;
    const li=c.late.slice(0,8).map(t=>`<li>${esc(t.title||'')} <span class="tiny muted">· ${diffDays(td,t.due)}일 밀림</span></li>`).join('');
    r.b=`<div class="cs148"><p><b>🧺 관리 상태 ${c.v==null?'—':c.late.length?'⏳ 밀린 관리 '+c.late.length+'개':'✓ 밀린 관리 없음'}</b> <span class="tiny muted">— 막대 길이는 제때 하고 있는 비율(HP에 안 들어가요)</span></p>
      <p class="num">${c.n?`✓ 제때 ${c.ok} · ⏳ 밀림 ${c.late.length} · 전체 ${c.n}`:'아직 관리 할 일이 없어요'}</p>
      ${li?`<ul class="small">${li}${c.late.length>8?`<li class="tiny muted">그 밖에 ${c.late.length-8}개</li>`:''}</ul>`:''}
      <p class="tiny muted">하나씩 하면 조금씩 오르고, 차례가 지나면 내려가요. 오늘 차례는 아직 제때로 셉니다. 묶음 머리(집 청소 등)는 빼고 하위 할 일로 셉니다.</p>
      <button type="button" class="chipbtn" data-c148="1">🧽 관리 창 열기</button></div>`+(r.b||'')}}catch(e){console.error(e)}
  return r}})(infoFor);
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['💰 경제 칩(골드·참음)','홈 전투 카드 영역 막대 밑 칩 줄 → 💰 경제 칩','이번 달 골드 ▲ 번 것 · 🛒 쓴 것(상점에서 산 것) · ▼ 깎인 것(나쁜 행동 감점 등)과 충동 참음 n/m(확정한 충동 m번 중 참은 n번, 더 저렴한 것으로 바꾼 것도 참음)을 보여 줘요. 0인 칸은 숨김. 실제 돈은 안 보여요. 누르면 상점 → 📒 골드 장부.',()=>{location.hash='#home'}],
  ['🧺 관리 상태 막대(생활)','홈 전투 카드 영역 막대 줄 → 🧺 생활 막대 누르기','관리 영역(생활)은 HP에 안 들어가요. 막대 오른쪽 숫자는 밀린 관리 개수(⏳n)이고 막대 길이는 제때 하고 있는 비율이에요. 누르면 밀린 관리 목록과 🧽 관리 창 열기.',()=>{location.hash='#home'}]])}})(F67);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-c148]');if(!b)return;e.preventDefault();
  try{closeInfo()}catch(_){}setTimeout(()=>careSheet76(),0)});
/* v13.55: 생활이 '🧺 관리 상태'에서 다시 컨디션·진척으로 되돌아가 있으면(다른 기기의 옛 설정이 서버를 덮어쓰는 등) 홈을 그리기 전에 'k'로 되돌림.
   한 번짜리 이주(f5mig148)는 플래그가 이미 켜져 있으면 다시 안 돌아서, 값만 옛것으로 바뀐 경우를 못 고쳤음(사용자 12/3: '자꾸 이전으로 돌아가').
   사용자가 영역 종류 칩(data-ak101)으로 직접 고른 값은 C.akU148에 기억 — 지금 값이 그 직접 고른 값이면 그대로 둠(되돌리기 길 유지). */
window.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ak101]');if(!b||!C)return;   // window 캡처 — w101의 document 캡처 처리보다 먼저
  try{const p=String(b.dataset.ak101).split(':');if(p[0]&&p[1])C.akU148=Object.assign({},C.akU148||{},{[p[0]]:p[1]})}catch(_){}},true);
function heal148(){if(!C||!ready72()||!C.f5mig148||!C.ak101)return false;
  const a=(C.areas||[]).find(x=>x.id==='life'||x.name==='생활');if(!a)return false;
  const cur=C.ak101[a.id];if(cur==='k')return false;
  const u=C.akU148&&C.akU148[a.id];if(u&&u!=='k'&&u===cur)return false;   // 사용자가 지금 값을 직접 골랐음
  C.ak101=Object.assign({},C.ak101,{[a.id]:'k'});
  C.heal148={at:gk76(),n:((C.heal148&&C.heal148.n)||0)+1,was:String(cur==null?'':cur)};
  save('config');return true}
render=(function(prev){return function(){let h=false;try{h=heal148()}catch(e){console.error(e)}const r=prev.apply(this,arguments);
  try{if(h)setTimeout(()=>toast('생활을 🧺 관리 상태 막대로 되돌렸어요 (설정이 옛 값으로 바뀌어 있었어요)'),600)}catch(e){console.error(e)}return r}})(render);
})();
