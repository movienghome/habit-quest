/* ================= v13.181 (w241): 뽀모도로 타임별 점수(줄어드는 점수) · 한 타임 한 줄 · 구슬 한 타임 하나 (사용자 12/15) =================
   ① 카드 `a.tm240={m:[],w:[],x:[],g:[]}` — n번째 타임(그날 그 카드로 이어진 뽀모도로 종류의 꽉 채운 타임, 6번째부턴 마지막 칸)의 비율(%):
      m=마음 덤(카드 덤 몫에 곱함: 10·5·4·3·2·1점이면 100·50·40·30·20·10) · w=작품 등 주 영역 점수 · x=XP · g=골드. 기본 m 100·50·40·30·20·10, w 100 고정, x·g 120·100·90·80·70·60.
      근거: 마음은 몇 타임에 금방 차므로 첫 타임을 크게(오늘 시도·관성), 작품은 투자한 시간 그대로, XP·골드는 첫 타임을 조금 크게 하고 천천히 줄임(6타임은 지치니 더 몰아가지 않음).
      적용은 뽀모도로 타임이 만든 카드 기록 + 카드 직접 기록(`n번`은 n타임, 그날 이미 센 타임 다음부터 — `dayCnt`)(`applyEntry` 바깥 감쌈, `TIMER241`) — 기록엔 `e.tm240={n,m,mc,x,g}`(몇 타임째·마음 몫·마음 점수·XP%·골드%). 카드 덤(`ar2s`)은 기록할 때 이미 줄인 값을 `e.ar2s`로 찍어 w183이 그대로 씀.
      타임표가 있는 카드의 구슬은 타임마다 하나(`mn`=타임 수).
   ② 한 타임 = 두 줄(카드 기록 + 구슬 기록)이던 것을 `e.pk240`(타임 번호)로 짝지어 보여줄 때만 한 줄로(`logRow` 바깥 감쌈): 구슬 줄은 숨기고 카드 줄에 XP 합계·구슬 기호·`n타임째 · 마음 +n`. 점수 계산·기록은 그대로. 지울 때(`removeEntry`)는 짝도 같이.
   편집: 카드 편집 → `🎁 보너스` 칸 안 `🍅 타임별 점수`(`data-tm240`). */
(function(){
const TDEF={m:[100,50,40,30,20,10],w:[100,100,100,100,100,100],x:[120,100,90,80,70,60],g:[120,100,90,80,70,60]};
window.TM240_DEF=TDEF;
const cl=o=>JSON.parse(JSON.stringify(o));
const tbl=a=>{const t=a&&a.tm240;return t&&typeof t==='object'?t:null};
const at=(t,k,i)=>{const arr=(t&&t[k])||[];const v=arr[Math.min(i,5)];return v===''||v==null||isNaN(+v)?100:Math.max(0,+v)};
let T=null;   // 지금 끝나는 뽀모도로 타임 {a}
/* ① 타임별 점수 — 뽀모도로가 만든 카드 기록 + 카드 직접 기록(`n번`도 n타임으로 침, 사용자 12/15 '타이머 없이 집필해도 뽀모도로 기준으로 횟수 입력') */
const dayCnt=(day,a)=>((day&&day.entries)||[]).reduce((s,x)=>s+((x&&x.aid===a.id&&x.tm240)?(+x.tm240.cnt||1):0),0);
function scaleE(e,a,t,k0,cnt){const c0=(+e.cond||0)/cnt,x0=(+e.xp||0)/cnt,g0=(+e.gold||0)/cnt,L=(window.ar2sOf183?ar2sOf183(a):[]).filter(z=>z.a!==e.area);
  let sc=0,sw=0,sx=0,sg=0,mc=0;
  for(let i=0;i<cnt;i++){const w=at(t,'w',k0+i),x=at(t,'x',k0+i),g=at(t,'g',k0+i),m=at(t,'m',k0+i);sw+=w/100;sx+=x/100;sg+=g/100;L.forEach(z=>{mc+=c0*z.p/100*m/100})}
  e.cond=Math.round(c0*sw);e.xp=Math.round(x0*sx);e.gold=Math.round(g0*sg);
  const L2=[];L.forEach(z=>{let c=0;for(let i=0;i<cnt;i++)c+=c0*z.p/100*at(t,'m',k0+i)/100;if(e.cond>0&&c>0)L2.push({a:z.a,p:Math.min(100,c/e.cond*100)})});
  e.ar2s=L2;e.tm240={n:k0+cnt,f:k0+1,cnt,m:Math.round(cnt?(at(t,'m',k0)):100),mc:Math.round(mc),x:Math.round(sx/cnt*100),g:Math.round(sg/cnt*100)};
  if(e.jar){e.mn=cnt;e.mn67=1}}
applyEntry=(function(prev){return function(day,e){
  try{if(e&&e.kind==='act'&&e.type==='good'&&e.aid&&!e.tm240&&!e.pk240){const a=(T&&T.a.id===e.aid)?T.a:(C.actions||[]).find(z=>z.id===e.aid),t=tbl(a);
    if(t)scaleE(e,a,t,dayCnt(day,a),T?1:Math.max(1,Math.min(20,+e.n||1)))}}catch(x){console.error(x)}
  return prev.apply(this,arguments)}})(applyEntry);
/* 타임 번호 매기기 + 카드·구슬 기록 짝짓기 */
pLog88=(function(prev){return function(row){
  let a=null,k=null;
  try{if(row&&row.f===1&&row.k){a=cardOf207(row.k);k=row.d||gk76();if(a&&tbl(a))T={a};else a=null}}catch(x){console.error(x)}
  let r;try{r=prev.apply(this,arguments)}finally{T=null}
  try{if(row&&row.f===1&&row.k&&row.id){const day=DAYS[k||gk76()],pk='pk'+row.id;if(day){
    const mk=(day.entries||[]).find(e=>e.kind==='jar'&&/🍅/.test(e.note||'')&&!e.pk240&&e.note.indexOf(row.k)>=0);
    const cd=mk&&(day.entries||[]).find(e=>e!==mk&&e.kind==='act'&&e.type==='good'&&!e.pk240&&e.aid&&((e.note||'').indexOf('🍅 '+row.k)===0||e.pm205));
    if(mk&&cd){const stamp=(e,extra)=>{const nn=clone(e);nn.pk240=pk;Object.assign(nn,extra||{});replaceEntry(day.date,e,nn)};stamp(mk);stamp(cd)}}}}catch(x){console.error(x)}
  return r}})(pLog88);
/* ② 한 줄로 보이기 */
const partner=(date,e)=>{const d=DAYS[date];if(!d||!e||!e.pk240)return null;const L=(d.entries||[]).filter(x=>x!==e&&x.pk240===e.pk240);return L.find(x=>x.kind!==e.kind)||L[0]||null};   // v13.216: 짝은 반대 종류(카드↔구슬) 먼저 — 두 기기가 같은 타임을 적어 카드 줄이 둘일 때 카드끼리 짝이 돼 줄이 풀리던 것
logRow=(function(prev){return function(date,e){
  if(!e||!e.pk240)return prev.apply(this,arguments);
  let p=null;try{p=partner(date,e)}catch(x){}
  if(!p)return prev.apply(this,arguments);
  if(e.kind==='jar'&&p.kind!=='jar')return '';
  let h=prev.apply(this,arguments);
  try{if(e.kind!=='jar'&&p.kind==='jar'){
    const tot=(+e.xp||0)+(+p.xp||0),re=new RegExp('XP \\+'+(+e.xp||0)+'(?![0-9])','g'),ms=[...h.matchAll(re)];   // 제목(title) 말풍선에도 같은 글자가 있어서 마지막(보이는 칸)만
    if(ms.length){const m=ms[ms.length-1];h=h.slice(0,m.index)+'XP +'+tot+h.slice(m.index+m[0].length);}
    const j=C.jars.find(x=>x.id===p.jar),g=j?' '+mGlyph(typeOf(j,p.mt)):'',gt=g.replace(/<[^>]*>/g,'');
    const tm=e.tm240,info=tm?`${tm.cnt>1?tm.f+'~'+tm.n:tm.n}타임째${tm.mc&&!/class="d183"/.test(h)?' · 마음 +'+tm.mc:''}${tm.m!==100?' ('+tm.m+'%)':''}${tm.x!==100?' · XP '+tm.x+'%':''}`:'';
    const add=g+(info?`<span class="tiny muted"> · ${esc(info)}</span>`:'');
    if(/<span class="note">/.test(h))h=h.replace(/(<span class="note">[^<]*)(<\/span>)/,`$1${gt?esc(gt):''}${info?esc(' · '+info):''}$2`);
    else h=h.replace(esc(e.name),esc(e.name)+add)}}catch(x){console.error(x)}
  return h}})(logRow);
/* 지울 때 짝도 같이 */
let REM=0;
removeEntry=(function(prev){return function(date,id){let pid=null;
  try{if(!REM){const d=DAYS[date],e=d&&(d.entries||[]).find(x=>x&&x.id===id);if(e&&e.pk240){const p=partner(date,e);if(p)pid=p.id}}}catch(x){}
  const r=prev.apply(this,arguments);
  if(pid){REM=1;try{removeEntry(date,pid)}catch(x){console.error(x)}finally{REM=0}}
  return r}})(removeEntry);

/* ---- 카드 편집 칸 ---- */
const COLS=['1','2','3','4','5','6+'];
window.tm240Html=function(a){const t=tbl(a),on=!!t;
  const row=(k,lab,tip)=>`<tr><th title="${tip}">${lab}</th>${COLS.map((c,i)=>`<td><input type="number" inputmode="numeric" min="0" max="500" data-tm240="${k}.${i}" value="${t?at(t,k,i):TDEF[k][i]}" ${on?'':'disabled'} aria-label="${lab} ${c}타임 %"></td>`).join('')}</tr>`;
  return `<div class="tm240"><div class="tiny muted"><b>🍅 타임별 점수</b> — 그날 몇 번째 뽀모도로냐에 따라 점수의 %를 달리해요 (뽀모도로로 기록한 카드만) ${on?'<button type="button" class="linkbtn" data-tm240off="1">끄기</button>':'<button type="button" class="linkbtn" data-tm240on="1">추천값으로 켜기</button>'}</div>
   <table class="t240"><thead><tr><th></th>${COLS.map(c=>`<th>${c}타임</th>`).join('')}</tr></thead><tbody>${row('m','마음','카드 덤 몫에 곱해요 (마음 +10 카드면 100%=+10, 50%=+5)')}${row('w','작품','주 영역(작품) 점수')}${row('x','XP','카드 XP')}${row('g','골드','카드 골드')}</tbody></table></div>`};
function curA(){const S=sheetCtx;return S&&S.aedit&&(C.actions||[]).find(x=>x.id===S.aedit)}
function redraw(){const d=document.querySelector('#sheetC details.bn240');if(!d)return;const op=d.open,a=curA();if(!a)return;const box=d.querySelector('.tm240');if(box){const tmp=document.createElement('div');tmp.innerHTML=window.tm240Html(a);box.replaceWith(tmp.firstElementChild)}d.open=op}
addEventListener('change',e=>{const t=e.target;if(!t||!t.dataset||t.dataset.tm240==null)return;const a=curA();if(!a||!a.tm240)return;e.stopPropagation();
  const [k,i]=t.dataset.tm240.split('.');a.tm240[k]=a.tm240[k]||cl(TDEF[k]);const v=Math.max(0,Math.min(500,Math.round(+t.value)));a.tm240[k][+i]=isNaN(v)?100:v;t.value=isNaN(v)?100:v;save('config')},true);
addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-tm240on],[data-tm240off]');if(!t)return;e.preventDefault();e.stopPropagation();const a=curA();if(!a)return;
  if(t.dataset.tm240on)a.tm240=cl(TDEF);else delete a.tm240;save('config');redraw()},true);
window.tm240Api={tbl,scaleE,dayCnt};
/* 한 번짜리: 시나리오 25분 집필 카드에 추천값(사용자 12/15 '첫 타임 10 · 둘째 5 · 4·3·2·1') */
function seed(){if(!C||C.mig241||typeof ready72!=='function'||!ready72()||!Array.isArray(C.actions))return;
  C.mig241=1;const a=C.actions.find(x=>x&&x.type==='good'&&!x.hid&&(x.id==='g9'||String(x.name||'').replace(/\s/g,'')==='시나리오25분집필'));
  if(a&&!a.tm240){a.tm240=cl(TDEF);setTimeout(()=>{try{toast('🍅 시나리오 25분 집필: 타임이 쌓일수록 마음 점수가 줄어요 (10·5·4·3·2·1) — 편집 → 카드 → 🎁 보너스 칸에서 고쳐요')}catch(e){}},2600)}
  save('config')}
render=(function(prev){return function(){try{if(typeof tOK64!=='function'||tOK64())seed()}catch(e){console.error(e)}return prev.apply(this,arguments)}})(render);
})();
