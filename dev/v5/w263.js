/* ================= v13.216 (w263): 같은 뽀모도로 타임이 두 줄로 들어간 것 정리 + 다시 안 생기게 (사용자 12/19 '오늘 시나리오 기록은 무척 이상해') =================
   증상: 시나리오 25분 집필 3타임인데 '오늘 한 일'에 줄이 6개 — 같은 시각 줄이 둘(한 줄은 `n타임째` 표시·구슬 ● 있음, 한 줄은 표시 없음), 5타임째·작품 +10·마음 +2가 어색.
   원인: 같은 타이머를 두 기기가 같이 끝내면 각 기기가 카드 기록(+구슬)을 만들고, 기록 짝표(`pk240` = 'pk'+타임 번호)가 둘 다 같아서 합치면 카드 줄이 둘 — 타임 수(`dayCnt`)도 둘로 세어
         뒤 타임이 5타임째로 밀리고 점수(마음 10·5·4·3·2·1)가 줄어듦. w241 `partner`가 같은 짝표의 첫 줄을 골라 카드끼리 짝이 되어 표시도 풀렸음. (뽀모도로 통계 줄 `pLog88`은 id로 한 줄뿐이라 🍅 개수만 정상.)
   고침: ① 앱이 그릴 때마다(최근 14일) 같은 종류 카드의 뽀모도로 기록(🍅 메모) 중 짝표가 같거나 시간이 70% 이상 겹치는 것은 같은 타임으로 보고 한 줄만 남김(가장 이른 시작) —
          지운 줄의 XP·골드·구슬 되돌림, 구슬은 한 타임 하나만, 남긴 줄 ↔ 남은 구슬 짝표 다시 맞춤. 지운 줄은 `C.mig263bk`에 보관 + 알림 [되돌리기] · 콘솔 `undoMig263()`(되돌린 줄은 `nd263`라 다시 안 지움).
         ② 지운 날은 w242 `fixScore242`로 타임 번호·점수를 시간순으로 다시 매김.
         ③ 같은 타임 id로 `pLog88`이 다시 불리면 카드·구슬 만들기까지 통째로 건너뜀(맨 바깥 감쌈 — 기본 `pLog88`은 이미 id로 막지만 안쪽 감쌈들은 그냥 실행했음). */
(function(){
const toM=s=>{const m=/^(\d{1,2}):(\d{2})/.exec(String(s||''));return m?(+m[1])*60+(+m[2]):null};
const cl=o=>JSON.parse(JSON.stringify(o));
const isTm=e=>e&&e.kind==='act'&&e.type==='good'&&e.aid&&!e.nd263&&/^🍅/.test(e.note||'');
function win(e){const dur=+e.dur||0,st=toM(e.st),en=toM(e.t);if(!dur)return null;if(st!=null)return [st,st+dur];if(en!=null)return [en-dur,en];return null}
function ov(a,b){const A=win(a),B=win(b);if(!A||!B)return 0;const o=Math.min(A[1],B[1])-Math.max(A[0],B[0]);return o<=0?0:o/Math.min(A[1]-A[0],B[1]-B[0])}
const same=(a,b)=>a.aid===b.aid&&((a.pk240&&a.pk240===b.pk240)||ov(a,b)>=0.7);
const startKey=(e,i)=>{const w=win(e);return (w?w[0]:9999)*1000+i};
let busy=0;
function dedupeDay(date,bk){const day=DAYS[date];if(!day||!Array.isArray(day.entries))return null;
  const nowM=(()=>{const n=new Date();return n.getHours()*60+n.getMinutes()})(),fresh=e=>{if(date!==dateKey())return false;const m=toM(e.t);return m!=null&&Math.abs(nowM-m)<=2};   // 방금 끝난 타임(±2분)은 다른 기기 소식이 올 수 있으니 이번엔 건드리지 않음(다음 그림 때 봄)
  const ents=day.entries.map((e,i)=>({e,i})).filter(x=>isTm(x.e)&&!fresh(x.e)).sort((p,q)=>startKey(p.e,p.i)-startKey(q.e,q.i)).map(x=>x.e);
  const keep=[],drop=[];
  ents.forEach(e=>{const k=keep.find(z=>same(z.k,e));if(k)k.d.push(e);else keep.push({k:e,d:[]})});
  keep.forEach(g=>g.d.forEach(x=>drop.push(x)));
  const jp={};day.entries.forEach(j=>{if(j&&j.kind==='jar'&&j.pk240&&/🍅/.test(j.note||'')&&!j.nd263)(jp[j.pk240]=jp[j.pk240]||[]).push(j)});
  const extraJ=[];Object.keys(jp).forEach(k=>{jp[k].slice(1).forEach(j=>extraJ.push(j))});   // 한 타임 구슬은 하나 — 같은 짝표 구슬이 또 있으면 그 줄만 지움
  if(!drop.length&&!extraJ.length)return null;
  const jarsOf=x=>day.entries.filter(j=>j&&j.kind==='jar'&&/🍅/.test(j.note||'')&&x.pk240&&j.pk240===x.pk240);
  const gone=new Set(),rm=[];let xp=0,gold=0,nj=0;
  commit(()=>{
    keep.forEach(g=>{if(!g.d.length)return;
      let kj=jarsOf(g.k).find(j=>!gone.has(j.id));
      g.d.forEach(d=>{
        jarsOf(d).forEach(j=>{if(gone.has(j.id)||j===kj)return;
          if(kj){gone.add(j.id);rm.push(j);nj++}
          else{kj=j;if(g.k.pk240)j.pk240=g.k.pk240;else g.k.pk240=j.pk240}});
        gone.add(d.id);rm.push(d)});
      if(kj&&!g.k.pk240)g.k.pk240=kj.pk240});
    extraJ.forEach(j=>{if(!gone.has(j.id)){gone.add(j.id);rm.push(j);nj++}});
    rm.forEach(e=>{bk.push({d:date,e:cl(e)});xp+=+e.xp||0;gold+=+e.gold||0;unapplyEntry(day,e)})
  },[date]);
  return {n:drop.length,nj,xp,gold}}
function run(){try{
  if(busy||typeof ready72==='function'&&!ready72())return;busy=1;
  const td=dateKey(),bk=C.mig263bk=C.mig263bk||[],add=[];let n=0,nj=0,xp=0,gold=0;const days=[];
  for(let i=0;i<14;i++){const date=addDays(td,-i);const keepOff=ui.off;ui.off=Math.max(0,diffDays(dateKey(),date));
    try{const r=dedupeDay(date,add);if(r){n+=r.n;nj+=r.nj;xp+=r.xp;gold+=r.gold;days.push(date)}}finally{ui.off=keepOff}}
  if(!n)return;
  C.mig263bk=bk.concat(add).slice(-80);save('config');
  const seqBad=date=>{const day=DAYS[date],by={};((day&&day.entries)||[]).forEach((e,i)=>{if(e&&e.kind==='act'&&e.type==='good'&&e.aid&&e.tm240&&!e.nd263)(by[e.aid]=by[e.aid]||[]).push({e,i})});
    return Object.keys(by).some(a=>{let k=0;return by[a].sort((p,q)=>startKey(p.e,p.i)-startKey(q.e,q.i)).some(({e})=>{k+=(+e.tm240.cnt||1);return (+e.tm240.n||0)!==k})})};
  days.forEach(d=>{try{if(window.fixScore242&&seqBad(d))window.fixScore242(d)}catch(x){console.error(x)}});   // 타임 번호가 어긋난 날만 다시 매김(남은 줄이 이미 1·2·3이면 점수는 그대로)
  const undo=()=>{try{window.undoMig263()}catch(x){console.error(x)}};
  setTimeout(()=>{try{const m=`🍅 같은 타임이 두 번 들어간 기록 ${n}줄${nj?'·구슬 '+nj+'개':''}을 정리했어요 (−${xp} XP · −${gold} 💰) · 남은 타임 점수는 순서대로 다시 매겼어요`;
    if(typeof toastAct==='function')toastAct(m,'되돌리기',undo,12000);else toast(m)}catch(e){}},1200);
}catch(e){console.error(e)}finally{busy=0}}
window.undoMig263=function(){const bk=C.mig263bk||[];let n=0;const dates=new Set();
  bk.forEach(o=>{const day=DAYS[o.d];if(!day)return;const e=cl(o.e);e.id=e.id+'_r';e.nd263=1;
    const keep=ui.off;ui.off=Math.max(0,diffDays(dateKey(),o.d));
    try{commit(()=>applyEntry(day,e),[o.d])}finally{ui.off=keep}n++;dates.add(o.d)});
  C.mig263bk=[];save('config');try{render()}catch(x){}return n};
let rb=0;
render=(function(prev){return function(){const r=prev.apply(this,arguments);if(!rb){rb=1;try{run()}finally{rb=0}}return r}})(render);
/* ③ 같은 타임 id 다시 오면 아무것도 안 함 */
pLog88=(function(prev){return function(row){
  try{if(row&&row.id&&row.f===1){const c=pset88();if((c.log||[]).some(r=>r.id===row.id))return}}catch(e){console.error(e)}
  return prev.apply(this,arguments)}})(pLog88);
})();
