/* ================= v13.193 (w249): 뽀모도로 기록 형식 통일 + 기록 창에 🧮 점수 설명 (사용자 12/16) =================
   ① 첫 타임은 '할 일 끝냄' 길로 기록돼서 이름만 있고 🍅 메모·⏱ 시간·시작 시각이 없었음(2~4타임은 카드 길이라 있음) →
      뽀모도로가 끝날 때(`pLog88` 맨 바깥 감쌈) 짝 구슬 기록의 `note`·`dur`·`st`를 그 줄에 같이 찍음. 이미 쌓인 옛 줄은 한 번짜리 `C.mig249`(되돌릴 목록 `C.mig249bk`).
   ② 오늘 한 일 줄을 눌러 열리는 기록 창(고치기) 맨 아래에 `🧮 점수 설명` 상자: 몇 타임째인지 · 작품/마음 덤/XP/골드가 `기본 × 비율`로 어떻게 나왔는지 ·
      이 카드의 타임별 비율표(이 타임 칸 강조) · 구슬 XP 합산. 뽀모도로 줄이 아니어도 기록 종류별 기본 설명(`explain142`)과 점수를 보여 줌. 읽기만 함 — 점수·기록은 안 바꿈. */
(function(){
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const partnerOf=(date,e)=>{const d=DAYS[date];if(!d||!e||!e.pk240)return null;const L=(d.entries||[]).filter(x=>x!==e&&x.pk240===e.pk240);return L.find(x=>x.kind!==e.kind)||L[0]||null};
const parseNote=n=>{const m=/^🍅\s.*?\s(\d+)분$/.exec(String(n||''));return m?+m[1]:0};
/* ① 형식 맞추기 */
function needFix(e,p){return e&&p&&e.kind==='act'&&p.kind==='jar'&&/^🍅/.test(p.note||'')&&(!e.note||!e.dur||!e.st)}
function fixOne(date,e,p){const nn=clone(e);if(!nn.note)nn.note=p.note;if(!nn.dur)nn.dur=+p.dur||parseNote(p.note)||0;if(!nn.st&&p.st)nn.st=p.st;if(!nn.dur)delete nn.dur;replaceEntry(date,e,nn);return true}
pLog88=(function(prev){return function(row){
  const r=prev.apply(this,arguments);
  try{if(row&&row.f===1&&row.k){const k=gk76(),day=DAYS[k];if(day)(day.entries||[]).slice().forEach(e=>{if(e&&e.pk240&&e.kind==='act'){const p=partnerOf(k,e);if(needFix(e,p))fixOne(k,e,p)}})}}catch(x){console.error(x)}
  return r}})(pLog88);
function run249(){
  if(!C||C.mig249||typeof ready72!=='function'||!ready72()||typeof DAYS!=='object')return false;
  C.mig249=1;const bk=[];
  try{Object.keys(DAYS).forEach(k=>{const d=DAYS[k];if(!d||!Array.isArray(d.entries))return;d.entries.slice().forEach(e=>{
    if(!e||!e.pk240||e.kind!=='act')return;const p=partnerOf(k,e);if(needFix(e,p)){bk.push({d:k,id:e.id,note:e.note||null,dur:e.dur||null,st:e.st||null});fixOne(k,e,p)}})})}catch(x){console.error(x)}
  C.mig249bk=bk;save('config');
  if(bk.length)setTimeout(()=>{try{toast('🍅 첫 타임 기록 '+bk.length+'줄을 2~4타임과 같은 모양으로 맞췄어요 (🍅 메모·⏱ 시간)',7000)}catch(e){}},1800);
  return true}
render=(function(prev){return function(){const r=prev.apply(this,arguments);try{if(!C.mig249&&run249())setTimeout(()=>{try{render()}catch(_){}},0)}catch(e){console.error(e)}return r}})(render);
window.undoMig249=function(){const bk=C.mig249bk||[];bk.forEach(o=>{const d=DAYS[o.d],e=d&&(d.entries||[]).find(x=>x.id===o.id);if(!e)return;const nn=clone(e);
  if(o.note)nn.note=o.note;else delete nn.note;if(o.dur)nn.dur=o.dur;else delete nn.dur;if(o.st)nn.st=o.st;else delete nn.st;replaceEntry(o.d,e,nn)});C.mig249bk=[];save('config');return bk.length};

/* ② 점수 설명 */
const nmA=id=>((C.areas||[]).find(a=>a.id===id)||{}).name||'';
const sg=n=>(n>0?'+':n<0?'−':'')+Math.abs(n);
function tmHtml(date,e,a){
  const tm=e.tm240,p=partnerOf(date,e),t=a&&a.tm240&&typeof a.tm240==='object'?a.tm240:null;
  const f=tm.f||tm.n,n=tm.n,cnt=tm.cnt||1,at=(k,i)=>{const v=t&&t[k]&&t[k][Math.min(i,5)];return v==null||v===''||isNaN(+v)?100:+v};
  let sw=0;if(t)for(let i=f-1;i<n;i++)sw+=at('w',i)/100;else sw=cnt;
  const base=sw>0?Math.round((+e.cond||0)/sw*10)/10:(+e.cond||0);
  const xpP=Math.max(1,tm.x||100),gP=Math.max(1,tm.g||100);
  const xb=Math.round((+e.xp||0)/(xpP/100)),gb=Math.round((+e.gold||0)/(gP/100));
  const wP=t?Math.round(sw/cnt*100):100;
  const L=[];
  L.push(`<div><b>${cnt>1?f+'~'+n:n}타임째</b> — 오늘 이 카드로 한 ${cnt>1?'뽀모도로 타임들':'뽀모도로 타임'}이에요. 몇 번째냐에 따라 점수에 곱하는 비율(가중치)이 달라져요.</div>`);
  L.push(`<div>${esc2(nmA(e.area)||'주 영역')} <b>${sg(+e.cond||0)}</b> = 기본 ${base} × 작품 비율 ${wP}%</div>`);
  let sideSum=0;
  const sides=(Array.isArray(e.ar2s)?e.ar2s:[]).filter(z=>z&&z.a&&z.a!==e.area);
  sides.forEach(z=>{const c=Math.round((+e.cond||0)*Math.max(1,Math.min(100,+z.p||0))/100);sideSum+=c;
    const card=(window.ar2sOf183&&a?ar2sOf183(a):[]).find(q=>q.a===z.a),cp=card?card.p:null,mp=tm.m;
    const txt=(cp&&Math.round(base*cp/100*mp/100)===c)?`기본 ${base} × 카드 덤 ${cp}% × 타임 비율 ${mp}%`:`주 영역 점수의 ${Math.round(+z.p||0)}%(카드 덤 × 타임 비율을 이미 곱한 값)`;
    L.push(`<div>＋${esc2(nmA(z.a))} 덤 <b>${sg(c)}</b> = ${txt}</div>`)});
  const cardXp=+e.xp||0,jarXp=p&&p.kind==='jar'?(+p.xp||0):0;
  L.push(`<div>XP <b>+${cardXp+jarXp}</b> = 카드 ${cardXp}${xb?` (기본 ${xb} × XP 비율 ${xpP}%)`:''}${jarXp?` + 구슬 ${jarXp}`:''}</div>`);
  L.push(`<div>골드 <b>${sg(+e.gold||0)}</b>${gb?` = 기본 ${gb} × 골드 비율 ${gP}%`:''}</div>`);
  if(t){const cols=[1,2,3,4,5,6],row=(k,lab)=>`<tr><th>${lab}</th>${cols.map(c=>`<td class="${c>=f&&(c<=n||(c===6&&n>6))?'on':''}">${at(k,c-1)}%</td>`).join('')}</tr>`;
    L.push(`<table class="ex249t"><thead><tr><th></th>${cols.map(c=>`<th>${c===6?'6+':c}타임</th>`).join('')}</tr></thead><tbody>${row('w','작품')}${row('m','마음')}${row('x','XP')}${row('g','골드')}</tbody></table>
      <div class="tiny muted">위 표는 지금 카드에 정해 둔 비율이에요(진하게 = 이 타임). 편집 → 카드 → 🎁 보너스 → 🍅 타임별 점수에서 고쳐요. 표를 나중에 고쳤다면 이 기록은 적을 때의 비율이 그대로 남아 있어요.</div>`)}
  else L.push(`<div class="tiny muted">지금 이 카드엔 타임별 점수 표가 없어서 위 비율은 기록에 남은 값이에요.</div>`);
  return L.join('')}
function boxHtml(date,e){
  let body='';
  try{const a=e.aid?(C.actions||[]).find(x=>x.id===e.aid):null;
    if(e.tm240&&e.kind==='act')body=tmHtml(date,e,a);
    else if(typeof explain142==='function')body=explain142(date,e).split('\n').map(s=>`<div>${esc2(s)}</div>`).join('');
    const p=e.pk240&&partnerOf(date,e);if(p&&p.kind==='jar'&&!e.tm240&&typeof explain142==='function')body+=`<div class="tiny muted">짝 구슬 기록이 붙어 있어요(XP ${+p.xp||0}).</div>`}catch(x){console.error(x);return ''}
  return body?`<details class="ex249" open><summary><b>🧮 점수 설명</b></summary><div class="ex249b">${body}</div></details>`:''}
drawDoneSheet=(function(prev){return function(){const r=prev.apply(this,arguments);
  try{const S=sheetCtx;if(S&&S.edit&&S.e){const pv=document.getElementById('sxPrev');if(pv&&!document.querySelector('.ex249')){
    const date=S.edit.date,e=(DAYS[date]&&DAYS[date].entries||[]).find(x=>x.id===S.edit.id)||S.e,h=boxHtml(date,e);if(h)pv.insertAdjacentHTML('afterend',h)}}}catch(x){console.error(x)}
  return r}})(drawDoneSheet);
{const st=document.createElement('style');st.textContent='.ex249{margin:8px 0;padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:var(--panel2,rgba(127,127,127,.06));font-size:13px;line-height:1.55}.ex249 summary{cursor:pointer}.ex249b>div{margin-top:3px}.ex249t{border-collapse:collapse;margin:6px 0 2px;font-size:11.5px;width:100%;text-align:center}.ex249t th,.ex249t td{border:1px solid var(--line);padding:2px 3px}.ex249t td.on{font-weight:700;background:rgba(127,127,127,.18)}';document.head.appendChild(st)}
window.expl249=boxHtml;
})();
