/* ================= v13.182 (w242): 📓 작업일지로 구슬·통계 맞추기 (사용자 12/15 '이 문서가 정확해 — 작업일지는 날짜 수=구슬 수, 🍅 개수=그날 한 타임') =================
   🍅 창 → 📊 통계·기록 → `📓 작업일지로 구슬·통계 맞추기`. 붙여 넣은 글(`26.12.08 4` 줄, 또는 작업일지 표 글 — 날짜로 시작하는 줄부터 다음 날짜 줄 전까지 🍅 개수)을 읽어
   날짜마다 ① 시나리오 집필 병 구슬(= 그날 타임 수) ② 시나리오 집필 뽀모도로 통계 줄(`C.pomo88.log`, 꽉 채움 f:1, 걸린 시간 = 그 종류 집중 분) ③ 작업일지 병 구슬 1개를 지금 기록과 견줘 보여 주고,
   [부족한 것 채우기]는 구슬 기록(`kind:'jar'`, XP·골드 0 — 지난 일이라 점수는 안 줌, 병 가득 보너스도 막음)·통계 줄을 더함, [넘치는 것 지우기]는 구슬만 단독 기록(`kind:'jar'`)·통계 줄만 지움(카드 기록에 붙은 구슬은 못 건드려 개수만 알려 줌).
   백업 `C.pomo88.fix242`(최근 5번, 더한 것·지운 것)로 ↩ 되돌리기. 문서 내용은 앱에 넣지 않음(붙여 넣을 때만 읽음). 새 필드 `e.fx242`(더한 구슬 기록)·통계 줄 `ed218`·`fx242`. */
(function(){
let DOC=null,SCAN=null,NOTE='',TXT='';
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function parse(txt){const res={};let cur=null;
  String(txt||'').split(/\r?\n/).forEach(l=>{if(/📆|Pommodoro|Pomodoro/.test(l))return;
    const m=l.match(/^\s*(\d{2}|\d{4})[.\-\/](\d{1,2})[.\-\/](\d{1,2})\b(.*)$/);
    if(m){const y=m[1].length===2?'20'+m[1]:m[1];cur=`${y}-${('0'+m[2]).slice(-2)}-${('0'+m[3]).slice(-2)}`;res[cur]=res[cur]||0;
      const r=m[4].replace(/^\s*\([^)]*\)/,'');const mm=r.match(/^\s*(\d+)\s*$/);if(mm){res[cur]=+mm[1];cur=null;return}}
    if(cur)res[cur]+=(l.match(/🍅/g)||[]).length});
  return res}
function kinds(){const g=pget88('-'),ks=g.kinds||[];const sc=ks.find(k=>/시나리오/.test(k.name)),jn=ks.find(k=>/작업일지/.test(k.name));
  const jm=k=>{try{return k?pJar88(k):null}catch(e){return null}};return {sc,jn,scm:jm(sc),jnm:jm(jn)}}
const cntM=(day,jar,mt)=>((day&&day.entries)||[]).reduce((s,e)=>s+((e&&e.jar===jar&&(e.mt||'')===mt&&!e.an66&&e.type!=='bad')?(+e.mn||1):0),0);
function scan(){const K=kinds(),c=pset88(),out=[];
  if(!K.sc||!K.scm||!K.scm.jar){return {err:'시나리오 집필 뽀모도로 종류나 구슬 병 연결을 못 찾았어요.',rows:[]}}
  Object.keys(DOC).sort().reverse().forEach(d=>{const day=DAYS[d],n=DOC[d];
    const mC=cntM(day,K.scm.jar,K.scm.mt),mOnly=((day&&day.entries)||[]).filter(e=>e.kind==='jar'&&e.jar===K.scm.jar&&(e.mt||'')===K.scm.mt&&!e.an66).reduce((s,e)=>s+(+e.mn||1),0);
    const L=(c.log||[]).filter(r=>r.d===d&&r.f===1&&r.k===K.sc.name);
    const jC=K.jnm&&K.jnm.jar?cntM(day,K.jnm.jar,K.jnm.mt):null;
    out.push({d,n,mC,mOnly,L,jC});
  });
  return {rows:out,K}}
function tbl(){const S=SCAN;if(S.err)return `<p class="tiny" style="color:var(--bad,#c0392b)">${esc2(S.err)}</p>`;
  let add=0,extra=0,addL=0,exL=0,addJ=0,exJ=0,stuck=0;
  const rows=S.rows.map(r=>{const dm=r.n-r.mC,dl=r.n-r.L.length,dj=(r.jC==null)?0:1-r.jC;
    if(dm>0)add+=dm;if(dm<0){extra+=-dm;stuck+=Math.max(0,-dm-r.mOnly)}
    if(dl>0)addL+=dl;if(dl<0)exL+=-dl;if(dj>0)addJ+=dj;if(dj<0)exJ+=-dj;
    const ok=dm===0&&dl===0&&dj===0,f=x=>x===0?'':(x>0?` <b>＋${x}</b>`:` <b>−${-x}</b>`);
    return `<tr${ok?' style="opacity:.55"':''}><td>${r.d.slice(5).replace('-','/')}</td><td style="text-align:center"><b>${r.n}</b></td><td style="text-align:center">${r.mC}${f(dm)}</td><td style="text-align:center">${r.L.length}${f(dl)}</td><td style="text-align:center">${r.jC==null?'-':r.jC}${f(dj)}</td></tr>`}).join('');
  S.tot={add,extra,addL,exL,addJ,exJ,stuck};
  return `<table class="t242" style="border-collapse:collapse;width:100%;font-size:12.5px"><thead><tr><th>날짜</th><th>문서 🍅</th><th>집필 구슬</th><th>뽀모 통계</th><th>일지 구슬</th></tr></thead><tbody>${rows}</tbody></table>
  <p class="tiny" style="margin:8px 0 0">채울 것: 집필 구슬 ${add} · 뽀모 통계 ${addL} · 작업일지 구슬 ${addJ}　/　넘치는 것: 집필 구슬 ${extra} · 뽀모 통계 ${exL} · 작업일지 구슬 ${exJ}${stuck?` (그중 ${stuck}개는 카드 기록에 붙어 있어 못 지워요)`:''}</p>`}
function ui(){return `<div class="sh"><h3>📓 작업일지로 구슬·통계 맞추기</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div>
  <div style="display:grid;gap:8px"><p class="tiny muted" style="margin:0">작업일지 표를 붙여 넣으면(또는 <code>26.12.08 4</code> 같은 줄) 날짜마다 🍅 개수 = 그날 시나리오 집필 구슬·통계 타임 수, 작업일지는 날짜마다 구슬 1개로 맞춰요. 지난 일이라 XP·골드는 안 줘요.</p>
  <textarea data-p242t="1" rows="5" placeholder="26.12.08 4&#10;26.12.07 5&#10;…" style="width:100%;font-size:13px">${esc2(TXT)}</textarea>
  <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap"><button type="button" class="btn sm" data-p242="scan">미리보기</button><span class="tiny muted">오늘 한 타임</span><input type="number" min="0" max="20" value="4" data-p242n="1" style="width:52px"><button type="button" class="btn ghost sm" data-p242="addtoday">＋ 오늘 줄 넣기</button><button type="button" class="btn ghost sm" data-p242="rescore">오늘 점수 다시 매기기</button></div>
  <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap"><span class="tiny muted">모자란·시각 없는 타임 시작</span><input type="time" value="21:00" data-p242st="1"><button type="button" class="btn ghost sm" data-p242="settime">시각 없는 타임에 시각 주기</button></div>
  ${NOTE?`<p class="tiny" style="margin:0;color:var(--good)">${esc2(NOTE)}</p>`:''}
  ${SCAN?tbl()+`<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px"><button type="button" class="btn sm" data-p242="fill">부족한 것 채우기</button>${(SCAN.tot&&(SCAN.tot.extra-SCAN.tot.stuck>0||SCAN.tot.exL>0||SCAN.tot.exJ>0))?'<button type="button" class="btn ghost sm" data-p242="trim">넘치는 것 지우기</button>':''}</div>`:''}
  ${(pset88().fix242||[]).length?`<div class="row" style="gap:6px;margin-top:8px"><button type="button" class="btn ghost sm" data-p242="undo">↩ 방금 한 것 되돌리기</button></div>`:''}
  <button type="button" class="btn ghost sm" data-p242="back" style="justify-self:start">← 뽀모도로 창으로</button></div>`}
function open242(){openSheet(ui())}
function addMarble(date,jar,mt,note,bk){const day=DAYS[date]||(DAYS[date]={date,entries:[]});const j=C.jars.find(x=>x.id===jar),tt=j&&(j.types.find(t=>t.id===mt)||j.types[0]);if(!j)return null;
  const e={kind:'jar',type:'good',jar:j.id,mt:tt.id,name:j.name+' · '+tt.name,note,xp:0,gold:0,t:'12:00',fx242:1};
  const keep=ui.off,jf=C.jarFull66;ui.off=Math.max(0,diffDays(dateKey(),date));C.jarFull66={xp:0,gold:0};
  try{commit(()=>{applyEntry(day,e)},[date])}finally{ui.off=keep;if(jf===undefined)delete C.jarFull66;else C.jarFull66=jf}
  bk.add.push({d:date,id:e.id});return e}
/* ---- 오늘(실제로 한 날): 점수 다시 매기기 + 모자란 타임은 정상 점수로 기록 ---- */
const isToday=d=>d===dateKey();
function cardInfo(){const K=kinds();if(!K.sc)return null;const a=cardOf207(K.sc.name);return a&&window.tm240Api&&window.tm240Api.tbl(a)?{a,K}:null}
function cardEnts(date,a){const day=DAYS[date];if(!day)return[];return (day.entries||[]).map((e,i)=>({e,i})).filter(x=>x.e&&x.e.aid===a.id&&x.e.kind==='act'&&x.e.type==='good').sort((p,q)=>tk68(p.e).localeCompare(tk68(q.e))||(q.i-p.i)).map(x=>x.e)}
const cntOf=e=>e.tm240?(+e.tm240.cnt||1):Math.max(1,+e.n||1);
function rescore(date,bk){const ci=cardInfo();if(!ci)return {n:0,dx:0,dm:0};const {a}=ci,A=window.tm240Api,t=A.tbl(a);let k0=0,n=0,dx=0,dg=0,dm=0;
  cardEnts(date,a).forEach(e=>{const cnt=cntOf(e),po=!!(e.pk240||/^🍅/.test(e.note||'')||e.pm205),neu=clone(e);delete neu.tm240;delete neu.ar2s;
    neu.cond=(+a.cond||0)*cnt;neu.xp=(+a.xp||0)*cnt;neu.gold=(+a.gold||0)*cnt;
    A.scaleE(neu,a,t,k0,cnt);if(po&&neu.jar){delete neu.jar;delete neu.mt;delete neu.mn;delete neu.mn67}
    k0+=cnt;
    if(Math.abs((neu.xp||0)-(e.xp||0))||Math.abs((neu.gold||0)-(e.gold||0))||(neu.cond||0)!==(e.cond||0)||JSON.stringify(neu.tm240)!==JSON.stringify(e.tm240)||!!neu.jar!==!!e.jar||(neu.mn||1)!==(e.mn||1)){
      bk.res.push({d:date,old:clone(e)});dx+=(neu.xp||0)-(e.xp||0);dg+=(neu.gold||0)-(e.gold||0);dm+=(neu.tm240.mc||0);n++;replaceEntry(date,e,neu)}});
  return {n,dx,dg,dm,k0}}
function haveToday(date){const ci=cardInfo();if(!ci)return 0;const c=pset88(),k=ci.K.sc.name;const ent=cardEnts(date,ci.a).reduce((s,e)=>s+cntOf(e),0),lg=(c.log||[]).filter(r=>r.d===date&&r.f===1&&r.k===k).length;return Math.max(ent,lg)}
const hmS=m=>('0'+Math.floor(m/60)).slice(-2)+':'+('0'+(m%60)).slice(-2);
function stHm(){const i=document.querySelector('#sheetC [data-p242st]');const v=i&&i.value;return /^\d{1,2}:\d{2}$/.test(v||'')?v:null}
function linkRow(row,date,K,a){const mine=(pset88().log||[]).find(r=>r.d===date&&r.f===1&&r.k===K.sc.name&&r.tid);if(mine)row.tid=mine.tid;else row.cid=a.id}
function settime(date,startHm,bk){const c=pset88(),K=kinds(),ci=cardInfo();if(!K.sc||!startHm)return 0;let t=toMin(startHm),n=0;
  (c.log||[]).filter(r=>r.d===date&&r.f===1&&r.k===K.sc.name&&!r.a).forEach(r=>{r.a=hmS(t);t+=Math.round((r.s||0)/60)+5;if(!r.tid&&!r.cid&&ci){linkRow(r,date,K,ci.a)}bk.setA.push(r.id);n++});return n}
/* v13.189: 모자란 타임은 '한 타임 한 줄'로 — 예전엔 한 기록에 n번(구슬 ×3)으로 묶어 넣었음 */
function addSlots(date,a,miss,startHm,bk,future){const K=kinds(),w0=Math.round((pget88(K.sc.id).w||25));const keep=ui.off;ui.off=Math.max(0,diffDays(dateKey(),date));
  try{for(let i=0;i<miss;i++){const e=actEntry(a,{n:1});e.note='📓 오늘 타임 맞춤';
    if(startHm){const st=toMin(startHm)+i*(w0+5);e.st=hmS(st);e.dur=w0;e.t=hmS(st+w0)}else e.t='12:00';
    commit(()=>{applyEntry(DAYS[date],e)},[date]);bk.add.push({d:date,id:e.id})}}finally{ui.off=keep}}
/* 한 기록에 n번으로 묶여 들어간 '📓 타임 맞춤' 기록을 한 타임 한 줄로 쪼갬(되돌리기 = bk.rem 복구) */
function splitMulti(date,bk){const ci=cardInfo();if(!ci)return 0;const {a}=ci;let n=0;
  cardEnts(date,a).filter(e=>/📓 오늘 타임 맞춤/.test(e.note||'')&&cntOf(e)>1).forEach(e=>{const cnt=cntOf(e),st=e.st&&/^\d{1,2}:\d{2}$/.test(e.st)?toMin(e.st):null,w0=Math.round((pget88(ci.K.sc.id).w||25));
    bk.rem.ents.push({d:date,e:clone(e)});removeEntry(date,e.id);
    const keep=ui.off;ui.off=Math.max(0,diffDays(dateKey(),date));
    try{for(let i=0;i<cnt;i++){const x=actEntry(a,{n:1});x.note='📓 오늘 타임 맞춤';if(st!=null){const t0=st+i*(w0+5);x.st=hmS(t0);x.dur=w0;x.t=hmS(t0+w0)}else x.t=e.t||'12:00';commit(()=>{applyEntry(DAYS[date],x)},[date]);bk.add.push({d:date,id:x.id})}}finally{ui.off=keep}n+=cnt});
  return n}
window.fixScore242=function(date){const bk={t:stampT(),add:[],res:[],setA:[],rem:{ents:[],rows:[]}};const ci=cardInfo();if(!ci)return {err:'카드를 못 찾음'};
  const sp=splitMulti(date,bk),r=rescore(date,bk);if(sp||r.n){const c=pset88();c.fix242=(c.fix242||[]).concat([bk]).slice(-5);save('config')}try{render()}catch(e){}return {split:sp,rescored:r.n}};
function fillToday(date,n,bk,startHm){const ci=cardInfo();if(!ci)return {add:0,rows:0};const {a,K}=ci,c=pset88();
  rescore(date,bk);const have=haveToday(date),miss=n-have;let add=0,rows=0;
  if(miss>0){addSlots(date,a,miss,startHm,bk);add=miss}
  const lg=(c.log||[]).filter(r=>r.d===date&&r.f===1&&r.k===K.sc.name).length,w=(pget88(K.sc.id).w||25)*60;
  let tt=startHm?toMin(startHm):null;const noA=(c.log||[]).filter(r=>r.d===date&&r.f===1&&r.k===K.sc.name&&!r.a).length;
  for(let i=0;i<n-lg;i++){const row={id:'f242'+date+'_t'+i+'_'+Date.now().toString(36),k:K.sc.name,s:w,f:1,m:0,d:date,fw:w,ed218:1,fx242:1};if(tt!=null){row.a=hmS(tt);tt+=w/60+5}linkRow(row,date,K,a);c.log.push(row);bk.add.push({row:row.id});rows++}
  if(startHm&&noA){settime(date,tt!=null?hmS(tt):startHm,bk)}
  try{if(a.bn240&&window.bn240Check){const before=new Set(((DAYS[date]&&DAYS[date].entries)||[]).map(e=>e.id));commit(()=>{window.bn240Check(DAYS[date],a)});
    ((DAYS[date]&&DAYS[date].entries)||[]).forEach(e=>{if(e.bk240&&!before.has(e.id))bk.add.push({d:date,id:e.id})})}}catch(x){console.error(x)}
  return {add,rows}}
function fill(quiet){let S=SCAN;const c=pset88(),K=S.K,bk={t:stampT(),add:[],res:[],setA:[],rem:{ents:[],rows:[]}};let n1=0,n2=0,n3=0,nt=0;
  S.rows.filter(r=>isToday(r.d)).forEach(r=>{const o=fillToday(r.d,r.n,bk,stHm());nt+=o.add});if(S.rows.some(r=>isToday(r.d)))S=scan();
  S.rows.forEach(r=>{for(let i=0;i<r.n-r.mC;i++){if(addMarble(r.d,K.scm.jar,K.scm.mt,'📓 작업일지 맞춤',bk))n1++}
    for(let i=0;i<r.n-r.L.length;i++){const row={id:'f242'+r.d+'_'+(r.L.length+i)+'_'+Date.now().toString(36),k:K.sc.name,s:(pget88(K.sc.id).w||25)*60,f:1,m:0,d:r.d,fw:(pget88(K.sc.id).w||25)*60,ed218:1,fx242:1};c.log.push(row);bk.add.push({row:row.id});n2++}
    if(K.jnm&&K.jnm.jar&&r.jC!=null&&r.jC<1){for(let i=0;i<1-r.jC;i++){if(addMarble(r.d,K.jnm.jar,K.jnm.mt,'📓 작업일지 맞춤',bk))n3++}}});
  c.fix242=(c.fix242||[]).concat([bk]).slice(-5);save('config');
  NOTE=`✅ ${nt?'오늘 모자란 '+nt+'타임은 점수 그대로 기록하고 · ':''}집필 구슬 ${n1} · 뽀모 통계 ${n2} · 작업일지 구슬 ${n3}개를 더했어요.`;try{render()}catch(e){}if(quiet)return {n1,n2,n3,nt};SCAN=scanNow();open242()}
function trim(){const S=SCAN,c=pset88(),K=S.K,bk={t:stampT(),add:[],rem:{ents:[],rows:[]}};let n1=0,n2=0,n3=0;
  const dropM=(r,jar,mt,over)=>{const es=((DAYS[r.d]&&DAYS[r.d].entries)||[]).filter(e=>e.kind==='jar'&&e.jar===jar&&(e.mt||'')===mt&&!e.an66&&(+e.mn||1)===1);let k=0;
    es.forEach(e=>{if(k<over){bk.rem.ents.push({d:r.d,e:clone(e)});k++}});return k};
  S.rows.forEach(r=>{const ov=r.mC-r.n;if(ov>0)n1+=dropM(r,K.scm.jar,K.scm.mt,ov);
    const ol=r.L.length-r.n;if(ol>0){r.L.slice(-ol).forEach(x=>{bk.rem.rows.push(clone(x))});n2+=ol}
    if(K.jnm&&K.jnm.jar&&r.jC!=null&&r.jC>1)n3+=dropM(r,K.jnm.jar,K.jnm.mt,r.jC-1)});
  c.fix242=(c.fix242||[]).concat([bk]).slice(-5);save('config');
  const ids=new Set(bk.rem.rows.map(x=>x.id));c.log=c.log.filter(r=>!ids.has(r.id));
  bk.rem.ents.forEach(o=>{try{removeEntry(o.d,o.e.id)}catch(x){console.error(x)}});save('config');
  NOTE=`✅ 집필 구슬 ${n1} · 뽀모 통계 ${n2} · 작업일지 구슬 ${n3}개를 지웠어요(되돌리기 가능).`;try{render()}catch(e){}SCAN=scanNow();open242()}
function undo(){const c=pset88(),f=c.fix242||[],bk=f[f.length-1];if(!bk)return;
  bk.add.forEach(a=>{try{if(a.id)removeEntry(a.d,a.id);else if(a.row)c.log=c.log.filter(r=>r.id!==a.row)}catch(x){console.error(x)}});
  (bk.setA||[]).forEach(id=>{const r=(c.log||[]).find(x=>x.id===id);if(r){delete r.a}});
  (bk.res||[]).slice().reverse().forEach(o=>{try{const cur=((DAYS[o.d]&&DAYS[o.d].entries)||[]).find(x=>x.id===o.old.id);if(cur)replaceEntry(o.d,cur,clone(o.old))}catch(x){console.error(x)}});
  const have=new Set((c.log||[]).map(r=>r.id));bk.rem.rows.forEach(r=>{if(!have.has(r.id))c.log.push(clone(r))});
  bk.rem.ents.forEach(o=>{try{const day=DAYS[o.d];if(day&&!(day.entries||[]).some(x=>x.id===o.e.id)){const keep=ui.off;ui.off=Math.max(0,diffDays(dateKey(),o.d));try{commit(()=>{applyEntry(day,clone(o.e))},[o.d])}finally{ui.off=keep}}}catch(x){console.error(x)}});
  c.fix242=f.slice(0,-1);save('config');NOTE=`↩ ${bk.t}에 한 것을 되돌렸어요.`;try{render()}catch(e){}SCAN=DOC?scanNow():null;open242()}
function stampT(){const d=new Date(),p=n=>('0'+n).slice(-2);return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes())}
function scanNow(){return scan()}
pOpen88=(function(prev){return function(){const r=prev.apply(this,arguments);try{
  const sc=$('sheetC');if(!sc||!sheetCtx||!sheetCtx.pomo88)return r;const d=sc.querySelector('details.p88d');
  if(!d||sc.querySelector('.b242'))return r;
  const rp=sc.querySelector('.p219p[data-tab="rec"]');if(rp){const c=document.createElement('div');c.className='b242';c.style.marginTop='8px';c.innerHTML='<button type="button" class="btn ghost sm" data-p242="open">📓 작업일지로 구슬·통계 맞추기</button>';rp.appendChild(c)}
  d.insertAdjacentHTML('beforeend','<div class="b242" style="margin-top:8px"><button type="button" class="btn ghost sm" data-p242="open">📓 작업일지로 구슬·통계 맞추기</button></div>')}catch(e){console.error(e)}return r}})(pOpen88);
addEventListener('input',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.p242t!=null)TXT=t.value},true);
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-p242]');if(!b)return;e.preventDefault();e.stopPropagation();const a=b.dataset.p242;
  if(a==='open'){NOTE='';open242()}
  else if(a==='scan'){const ta=document.querySelector('#sheetC [data-p242t]');if(ta)TXT=ta.value;DOC=parse(TXT);if(!Object.keys(DOC).length){NOTE='날짜 줄을 못 찾았어요 (예: 26.12.08 4)';SCAN=null}else{NOTE=`날짜 ${Object.keys(DOC).length}일 · 🍅 ${Object.values(DOC).reduce((s,x)=>s+x,0)}개를 읽었어요.`;SCAN=scan()}open242()}
  else if(a==='addtoday'){const ta=document.querySelector('#sheetC [data-p242t]'),ni=document.querySelector('#sheetC [data-p242n]');if(ta){TXT=ta.value.split(/\r?\n/).filter(l=>l.trim()&&!l.trim().startsWith(dateKey().slice(2).replace(/-/g,'.')+' ')).join('\n')+'\n'+dateKey().slice(2).replace(/-/g,'.')+' '+(+(ni&&ni.value)||0)+'\n';DOC=parse(TXT);SCAN=scan();NOTE='오늘 줄을 넣었어요. 아래 표에서 확인하고 `부족한 것 채우기`를 눌러요.';open242()}}
  else if(a==='rescore'){const bk={t:stampT(),add:[],res:[],setA:[],rem:{ents:[],rows:[]}};const r=rescore(dateKey(),bk);if(r.n){const c=pset88();c.fix242=(c.fix242||[]).concat([bk]).slice(-5);save('config')}
    NOTE=r.n?`✅ 오늘 시나리오 카드 기록 ${r.n}건의 점수를 타임별 표대로 다시 매겼어요 (XP ${r.dx>=0?'+':''}${r.dx} · 골드 ${r.dg>=0?'+':''}${r.dg} · 마음 합 +${r.dm}).`:'오늘 카드 기록은 이미 표대로예요.';try{render()}catch(e){}if(DOC)SCAN=scan();open242()}
  else if(a==='settime'){const bk={t:stampT(),add:[],res:[],setA:[],rem:{ents:[],rows:[]}};const st=stHm(),n=settime(dateKey(),st,bk);if(n){const c=pset88();c.fix242=(c.fix242||[]).concat([bk]).slice(-5);save('config')}NOTE=n?`✅ 오늘 시각 없는 ${n}타임에 ${st}부터 시각을 줬어요 (시간표 ✓ 블록이 그 시각에 따로 놓여요).`:'시각이 없는 오늘 타임이 없어요.';try{render()}catch(e){}if(DOC)SCAN=scan();open242()}
  else if(a==='fill'){if(SCAN&&!SCAN.err)fill()}
  else if(a==='trim'){if(SCAN&&!SCAN.err)trim()}
  else if(a==='undo')undo();
  else if(a==='back'){NOTE='';pOpen88(true)}},true);
window.parse242=parse;
/* v13.189: 한 날만 조용히 맞춤(w246 한 번짜리 이주용) — 모자란 것만 채움(있으면 아무것도 안 함), 백업은 fix242 */
window.fixDay242=function(date,n){DOC={[date]:n};SCAN=scan();if(SCAN.err)return {err:SCAN.err};return fill(true)};
})();
