/* ================= v13.191 (w247): 🔮 구슬 통계 + 12/15 시나리오 구슬 4개 보충 (사용자 12/16) =================
   ① 유리병 → 위 줄 `📊 구슬 통계` → 고른 병의 구슬 종류별 개수·들어간 곳(행동 카드·뽀모도로·할 일·직접·아날로그·작업일지 맞춤)·최근 14일 막대·주별·날짜별 목록·최근 넣은 구슬(시각).
      읽기만 — 기록·점수는 안 건드림. 세는 기준은 병에 쌓이는 것과 같음(`e.jar` 있고 나쁜 기록 아님, 개수 `e.mn||1`).
   ② 한 번짜리 `C.mig247`: 12/15 작업일지(🍅 4)가 구슬에 덜 들어간 것을 w242 맞추기(`fixDay242`)로 모자란 만큼만 채움 — XP·골드 0, 이미 있으면 아무것도 안 함, 되돌리기 = 🍅 창 → 📓 → ↩. */
(function(){
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const src=e=>e.an66?'📥 아날로그 옮김':e.fx242?'📓 작업일지 맞춤':(e.pk240||e.pm205||/^🍅/.test(e.note||''))?'🍅 뽀모도로':e.kind==='jar'?'🔮 직접 넣음':e.kind==='act'?'🃏 행동 카드':(e.kind==='task'||e.kind==='routine')?'☑ 할 일·루틴':'기타';
function collect(jid){const out=[];Object.keys(DAYS).sort().forEach(d=>{((DAYS[d]&&DAYS[d].entries)||[]).forEach(e=>{if(e&&e.jar===jid&&e.type!=='bad')out.push({d,e,n:+e.mn||1,t:e.t||''})})});return out}
const md=d=>d.slice(5).replace('-','/');
const wd=d=>'일월화수목금토'[new Date(d+'T12:00:00').getDay()];
function stats(j){const L=collect(j.id),byT={},byS={},byD={};let tot=0;
  L.forEach(x=>{const t=typeOf(j,x.e.mt).id;byT[t]=(byT[t]||0)+x.n;const s=src(x.e);byS[s]=(byS[s]||0)+x.n;(byD[x.d]=byD[x.d]||{}) [t]=((byD[x.d]||{})[t]||0)+x.n;tot+=x.n});
  return {L,byT,byS,byD,tot}}
const dayN=o=>Object.values(o).reduce((s,v)=>s+v,0);
function sheet(jid){const j=C.jars.find(x=>x.id===(jid||ui.jarView))||C.jars[0];if(!j)return;sheetCtx={js247:j.id};
  const S=stats(j),days=Object.keys(S.byD).sort(),today=dateKey();
  const tab=C.jars.length>1?`<div class="row" style="gap:4px;flex-wrap:wrap;margin:0 0 8px">${C.jars.map(x=>`<button type="button" class="chipbtn" data-js247="${x.id}" aria-pressed="${x.id===j.id}">${esc2(x.name)}</button>`).join('')}</div>`:'';
  let h=`<div class="sh"><h3>📊 ${esc2(j.name)} 구슬 통계</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div>${tab}`;
  if(!S.tot){openSheet(h+'<p class="help">아직 이 병에 들어간 구슬 기록이 없어요.</p>');return}
  const first=days[0],last=days[days.length-1],span=Math.max(1,diffDays(last,first)+1);
  const wk=weekStart(today),inW=days.filter(d=>d>=wk).reduce((s,d)=>s+dayN(S.byD[d]),0);
  const r14=[];for(let i=13;i>=0;i--){const d=addDays(today,-i);r14.push([d,dayN(S.byD[d]||{})])}
  const mx=Math.max(1,...r14.map(x=>x[1]));
  h+=`<div class="js247"><div class="jk247"><div><b class="num">${S.tot}</b><span>모두 담긴 구슬</span></div><div><b class="num">${days.length}</b><span>구슬 넣은 날</span></div><div><b class="num">${inW}</b><span>이번 주</span></div><div><b class="num">${(S.tot/days.length).toFixed(1)}</b><span>넣은 날 평균</span></div></div>
  <p class="tiny muted" style="margin:6px 0">처음 ${md(first)}(${wd(first)}) · 마지막 ${md(last)}(${wd(last)}) · ${span}일 중 ${days.length}일 · 병은 ${jarLayout(j).full}번 가득 찼고 지금 ${Math.round(jarLayout(j).acc/jarLayout(j).cap*100)}%</p>
  <h4 class="jh247">구슬 종류별</h4>${j.types.map(t=>{const n=S.byT[t.id]||0;return `<div class="jr247"><span class="jn247">${mGlyph(t)} ${esc2(t.name)}</span><span class="jb247"><i style="width:${Math.round(n/S.tot*100)}%"></i></span><b class="num">${n}개</b><span class="tiny muted">${Math.round(n/S.tot*100)}%</span></div>`}).join('')}
  <h4 class="jh247">어디서 들어왔나</h4><div class="row" style="gap:5px;flex-wrap:wrap">${Object.entries(S.byS).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<span class="lgi">${esc2(k)} <b class="num">${n}</b></span>`).join('')}</div>
  <h4 class="jh247">최근 14일</h4><div class="jc247">${r14.map(([d,n])=>`<div class="jcol247${d===today?' on':''}"><span class="num tiny">${n||''}</span><i style="height:${Math.round(n/mx*44)+(n?3:1)}px"></i><span class="tiny muted">${+d.slice(8)}</span></div>`).join('')}</div>`;
  const wks={};days.forEach(d=>{const k=weekStart(d);wks[k]=(wks[k]||0)+dayN(S.byD[d])});const wl=Object.keys(wks).sort().slice(-8).reverse();
  h+=`<h4 class="jh247">주별 (최근 8주)</h4><div class="row" style="gap:5px;flex-wrap:wrap">${wl.map(k=>`<span class="lgi">${md(k)}~ <b class="num">${wks[k]}</b></span>`).join('')}</div>`;
  const dl=days.slice().reverse();
  h+=`<details class="jd247" style="margin-top:10px"><summary><b>날짜별로 보기</b> <span class="tiny muted">${days.length}일</span></summary>${dl.map(d=>`<div class="jdr247"><span class="num">${md(d)} <span class="muted">${wd(d)}</span></span><span class="jdc247">${j.types.filter(t=>S.byD[d][t.id]).map(t=>`<span class="lgi">${mGlyph(t)} ${esc2(t.name)} <b class="num">${S.byD[d][t.id]}</b></span>`).join('')}</span><b class="num">${dayN(S.byD[d])}</b></div>`).join('')}</details>`;
  const rec=S.L.slice().sort((a,b)=>(b.d+tk68({t:b.t||'00:00'})).localeCompare(a.d+tk68({t:a.t||'00:00'}))).slice(0,30);
  h+=`<details class="jd247"><summary><b>최근 넣은 구슬</b> <span class="tiny muted">${rec.length}개 · 시각 순</span></summary>${rec.map(x=>{const t=typeOf(j,x.e.mt);return `<div class="jdr247"><span class="num">${md(x.d)} ${esc2(x.t)}</span><span class="jdc247">${mGlyph(t)} ${esc2(t.name)}${x.n>1?' ×'+x.n:''} <span class="tiny muted">${esc2(src(x.e))}</span></span></div>`}).join('')}<p class="tiny muted" style="margin:4px 0 0">지난 날에 몰아 넣은 건 시각이 12:00(맞춤)이거나 비어 있을 수 있어요.</p></details></div>`;
  openSheet(h)}
window.jarStats247=sheet;
/* 병 위 줄에 단추 */
const _jb=typeof jarBar66==='function'?jarBar66:null;
if(_jb)jarBar66=function(){let h=_jb.apply(this,arguments);try{h=h.replace('<span style="flex:1"></span>','<span style="flex:1"></span><button type="button" class="chipbtn" data-js247="1">📊 구슬 통계</button>')}catch(e){}return h};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-js247]');if(!b)return;e.preventDefault();e.stopPropagation();const v=b.dataset.js247;sheet(v==='1'?null:v)},true);
/* ---- 한 번짜리: 12/15 시나리오 구슬 보충 ---- */
function seed(){if(!C||C.mig247||typeof ready72!=='function'||!ready72()||typeof window.fixDay242!=='function')return;
  if(seed.run)return;seed.run=1;let r,q={};
  try{try{q=window.fixScore242('2026-12-15')||{}}catch(x){console.error(x)}r=window.fixDay242('2026-12-15',4)}catch(x){console.error(x);return}finally{seed.run=0}
  if(!r||r.err)return;C.mig247=1;save('config');
  const n=(r.n1||0)+(r.n2||0)+(r.n3||0)+(q.split||0)+(q.rescored||0);if(n)setTimeout(()=>{try{toast(`📓 12/15 시나리오: 구슬 ${r.n1||0}개 보충${q.split?' · 묶인 '+q.split+'타임 한 줄씩 나눔':''}${q.rescored?' · 타임별 점수 다시 매김 '+q.rescored+'건':''} — 🍅 창 → 📓에서 ↩ 되돌릴 수 있어요`)}catch(e){}},2200)}
render=(function(prev){return function(){try{if(typeof tOK64!=='function'||tOK64())seed()}catch(e){console.error(e)}return prev.apply(this,arguments)}})(render);
})();
