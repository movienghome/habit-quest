/* ================= v13.206 (w258): 4타임째 줄 양식·점수 고침 + 오늘 작업일지 기록을 타임·구슬로 (사용자 12/17) =================
   ① 한 번짜리 `C.mig258`: 🤝 '하나 그리고 둘' 일정(`hg119`)이 끝나며 만들어진 카드 기록(이름이 일정 제목, 🍅·⏱·n타임째 없음, 마음 점수 10%로 잘못 매김)을
      3타임째 같은 양식(카드 이름 · 🍅 메모 · ⏱ · 시작 시각 · 구슬 짝 `pk240`)으로 고치고 `fixScore242`로 시간 순서대로 점수 다시 매김(4타임 마음 +3). 되돌림 `undoMig258()`.
   ② 같은 한 번짜리: 2026-12-17 작업일지 중간 기록(`f:0`, 1분 이상)을 한 타임(`f:1`)으로 바꾸고 작업일지 구슬을 (타임 수 − 이미 있는 구슬)만큼 채움.
   (같은 날 w210 `planned210`은 `hg119` 일정을 타이머가 끝냄 처리하지 않게 고침) */
(function(){
const GATE='2026-12-17';
const hmS=m=>('0'+Math.floor(m/60)).slice(-2)+':'+('0'+(m%60)).slice(-2);
const mOf=s=>{const r=/^(\d{1,2}):(\d{2})/.exec(s||'');return r?(+r[1])*60+(+r[2]):null};
function kinds(){const ks=(pget88('-').kinds||[]);return {sc:ks.find(k=>/시나리오/.test(k.name)),jn:ks.find(k=>/작업일지/.test(k.name))}}
const jm=k=>{try{return k?pJar88(k):null}catch(e){return null}};
const cntM=(day,jar,mt)=>((day&&day.entries)||[]).reduce((s,e)=>s+((e&&e.kind==='jar'&&e.jar===jar&&(e.mt||'')===mt&&!e.an66&&e.type!=='bad')?(+e.mn||1):0),0);
function addMarble(date,m,note,bk){const day=DAYS[date];const j=C.jars.find(x=>x.id===m.jar),tt=j&&(j.types.find(t=>t.id===m.mt)||j.types[0]);if(!j)return null;
  const e={kind:'jar',type:'good',jar:j.id,mt:tt.id,name:j.name+' · '+tt.name,note,xp:0,gold:0,t:'12:00',fx258:1};
  const keep=ui.off,jf=C.jarFull66;ui.off=Math.max(0,diffDays(dateKey(),date));C.jarFull66={xp:0,gold:0};
  try{commit(()=>{applyEntry(day,e)},[date])}finally{ui.off=keep;if(jf===undefined)delete C.jarFull66;else C.jarFull66=jf}
  bk.add.push({d:date,id:e.id});return e}
/* ① 하그둘 일정이 끝내며 만든 카드 기록 → 3타임째 같은 양식 */
function fixHg(date,bk){const K=kinds(),day=DAYS[date];if(!day||!K.sc)return 0;const a=cardOf207(K.sc.name);if(!a||!window.tm240Api||!window.tm240Api.tbl(a))return 0;
  const m=jm(K.sc);let n=0;
  (day.entries||[]).slice().forEach(e=>{if(!e||e.kind!=='act'||e.type!=='good'||e.pk240||!e.tid)return;const t=TASKS[e.tid];if(!t||!(t.hg119||/^하나 ?그리고 ?둘$/.test(t.title||'')))return;
    if(e.aid&&e.aid!==a.id)return;
    const rows=(pset88().log||[]).filter(r=>r.d===date&&r.f===1&&(r.tid===e.tid||/하나 ?그리고 ?둘/.test(r.k||'')));const row=rows[rows.length-1]||null;
    const mins=row?Math.max(1,Math.round((+row.s||0)/60)):(pget88(K.sc.id).w||25),tEnd=mOf(e.t);
    const nn=clone(e);nn.aid=a.id;nn.name=a.name;nn.note='🍅 '+K.sc.name+' '+mins+'분';nn.dur=mins;
    nn.st=(row&&row.a)||(tEnd!=null?hmS(Math.max(0,tEnd-mins)):nn.st);nn.pk240='pkf256'+date+'_'+e.id;
    bk.res.push({d:date,old:clone(e)});replaceEntry(date,e,nn);
    if(row){row.k=K.sc.name;row.cid=row.cid||a.id}
    // 구슬 짝: 아직 짝 없는 🍅 구슬이 있으면 그걸, 없으면 하나 채움
    let mk=(day.entries||[]).find(x=>x&&x.kind==='jar'&&x.jar===(m&&m.jar)&&!x.pk240&&/🍅/.test(x.note||''));
    if(mk){const jn=clone(mk);jn.pk240=nn.pk240;replaceEntry(date,mk,jn)}
    else if(m&&m.jar){const j=addMarble(date,m,nn.note,bk);if(j){const cur=(DAYS[date].entries||[]).find(x=>x.id===j.id);if(cur){const jn=clone(cur);jn.pk240=nn.pk240;replaceEntry(date,cur,jn)}}}
    n++});
  if(n){try{window.fixScore242(date)}catch(x){console.error(x)}}
  return n}
/* ② 오늘 작업일지 기록 → 타임 + 구슬 */
function fixJournal(date,bk){const K=kinds(),c=pset88(),day=DAYS[date];if(!day||!K.jn)return 0;let n=0;
  (c.log||[]).forEach(r=>{if(r.d===date&&r.f===0&&/작업일지/.test(r.k||'')&&(+r.s||0)>=60){bk.rows.push({id:r.id,f:r.f,m:r.m});r.f=1;r.m=1;n++}});
  const m=jm(K.jn);const total=(c.log||[]).filter(r=>r.d===date&&r.f===1&&/작업일지/.test(r.k||'')).length;
  if(m&&m.jar&&total){const have=cntM(day,m.jar,m.mt);for(let i=0;i<total-have;i++){addMarble(date,m,'📓 작업일지 맞춤',bk);n++}}
  return n}
function run(){try{
  if(C.mig258||typeof ready72==='function'&&!ready72()||!C.pomo88)return;
  const td=dateKey();if(td<GATE)return;if(!DAYS[GATE]&&td===GATE)return;
  const bk={t:Date.now(),res:[],add:[],rows:[]};let n1=0,n2=0;
  for(let i=0;i<7;i++){const d=addDays(td,-i);if(d<'2026-12-10')break;if(DAYS[d])n1+=fixHg(d,bk)}
  if(DAYS[GATE])n2=fixJournal(GATE,bk);
  C.mig258=1;C.mig258bk=bk;save('config');
  if(n1||n2)setTimeout(()=>{try{toast(`🍅 하나 그리고 둘 줄 ${n1}개를 시나리오 타임 양식·점수로 고치고, 작업일지 ${n2}건을 타임·구슬로 맞췄어요 (콘솔 undoMig258()로 되돌려요)`,9000)}catch(e){}},1500);
  if(n1||n2)try{render()}catch(e){}
}catch(e){console.error(e)}}
render=(function(prev){return function(){const r=prev.apply(this,arguments);try{if(!C.mig258)setTimeout(run,0)}catch(e){}return r}})(render);
window.undoMig258=function(){const bk=C.mig258bk;if(!bk)return 0;let n=0;
  (bk.res||[]).forEach(o=>{const cur=((DAYS[o.d]||{}).entries||[]).find(x=>x.id===o.old.id);if(cur){replaceEntry(o.d,cur,clone(o.old));n++}});   // 먼저 옛 기록 복원(짝 표시 pk240가 없어져야 구슬만 지워짐)
  (bk.add||[]).forEach(o=>{try{removeEntry(o.d,o.id);n++}catch(e){}});
  const c=pset88();(bk.rows||[]).forEach(o=>{const r=(c.log||[]).find(x=>x.id===o.id);if(r){r.f=o.f;r.m=o.m}});
  C.mig258bk=null;save('config');try{render()}catch(e){}return n};
})();
