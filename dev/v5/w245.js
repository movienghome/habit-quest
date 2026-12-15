/* ================= v13.188 (w245): '오늘 한 일' 같은 일 한 줄로 합치기 (사용자 12/15 '가계부 기록 - 일퀘 따로 할 필요 없잖아, 일기쓰기도 마찬가지') =================
   표시만 합침 — 기록·점수·HP는 그대로(지우면 짝도 같이 빠지는 건 원래 연결 그대로).
   ① 일퀘 줄(`kind:'quest'`, 점수 0)은 그 일퀘를 채운 줄(같은 날 가장 이른 줄 — `watchTarget(q.action).done`이 그 줄 하나만으로 참인 것)에 `이름 · 일퀘`로 붙고 따로 안 보임.
      일퀘에 XP가 있으면 그 줄 XP에 더해 보임. 골드·마음 점수가 있거나 짝 줄이 없으면 옛 모양 그대로.
   ② 뽀모도로 카드 줄 + 구슬 줄: v13.181 전 기록은 `e.pk240` 짝표가 없어 두 줄이었음 → 같은 시각·같은 `🍅 …` 메모인 카드 줄·구슬 줄을 그릴 때만 임시 짝으로 보아 w241처럼 한 줄(`pairOld245`).
   (시나리오 뽀모도로 합치기는 w241 그대로 — 여기선 건드리지 않음.) */
(function(){
const VIS=new Set(['act','task','courage','weigh','routine']);
const dayLike=(d,x)=>({date:d.date,entries:[x],food:{},weight:null});
function sat(q,x,d){
  const a=q&&q.action;if(!a||!x||x.kind==='quest'||x.kind==='jar'||!VIS.has(x.kind))return false;
  if(a==='@weigh')return x.kind==='weigh';
  if(String(a).startsWith('@food:'))return false;
  try{const w=watchTarget(a);return !!(w&&w.done(dayLike(d,x)))}catch(e){return false}}
/* 일퀘 줄 → 짝 줄 */
function partnerOf(date,qe){
  const d=DAYS[date];if(!d||!qe||qe.kind!=='quest')return null;
  const q=(C.dailies||[]).find(z=>z.id===qe.qid);if(!q||!q.action)return null;
  const L=(d.entries||[]).map((x,i)=>({x,i})).filter(o=>sat(q,o.x,d)).sort((a,b)=>tk68(a.x).localeCompare(tk68(b.x))||(b.i-a.i));
  return L.length?L[0].x:null}
const hidable=qe=>!(+qe.gold||0)&&!(+qe.cond||0);
function questsFor(date,x){
  const d=DAYS[date];if(!d||!x||x.kind==='quest'||!VIS.has(x.kind))return [];
  return (d.entries||[]).filter(qe=>qe&&qe.kind==='quest'&&hidable(qe)&&partnerOf(date,qe)===x)}
/* 옛 뽀모도로 카드 줄·구슬 줄 짝 */
function pairOld245(date,e){
  const d=DAYS[date];if(!d||e.pk240||!e.note||!/🍅/.test(e.note))return null;
  const jar=e.kind==='jar';if(!jar&&!(e.kind==='act'&&e.type==='good'&&e.aid))return null;
  const L=(d.entries||[]).filter(x=>x&&x!==e&&!x.pk240&&x.t===e.t&&x.note===e.note&&(jar?(x.kind==='act'&&x.type==='good'&&x.aid):x.kind==='jar'));
  return L.length===1?L[0]:null}
const bump=(h,n)=>{const ms=[...h.matchAll(/XP \+(\d+)(?![0-9])/g)];if(!ms.length)return h;const m=ms[ms.length-1];return h.slice(0,m.index)+'XP +'+((+m[1])+n)+h.slice(m.index+m[0].length)};
logRow=(function(prev){return function(date,e){
  if(!e)return prev.apply(this,arguments);
  let tmp=null;
  try{if(!e.pk240&&(e.kind==='jar'||e.kind==='act')){const p=pairOld245(date,e);if(p&&!p.pk240){const k='pkold245'+(e.id||'')+(p.id||'');e.pk240=k;p.pk240=k;tmp=[e,p]}}}catch(x){console.error(x)}
  let h;try{h=prev.apply(this,arguments)}finally{if(tmp){delete tmp[0].pk240;delete tmp[1].pk240}}
  try{
    if(e.kind==='quest'){
      if(hidable(e)){const p=partnerOf(date,e);if(p&&(!(+e.xp||0)||(+p.xp||0)>0))return ''}
      return h}
    const qs=questsFor(date,e);
    if(qs.length&&h){
      const nm='>'+esc(e.name);const i=h.indexOf(nm);
      if(i>=0)h=h.slice(0,i+nm.length)+'<span class="tiny muted"> · 일퀘</span>'+h.slice(i+nm.length);
      const xs=qs.reduce((s,q)=>s+(+q.xp||0),0);if(xs)h=bump(h,xs)}
  }catch(x){console.error(x)}
  return h}})(logRow);
window.tag245={partnerOf,questsFor,pairOld245};
})();

/* ================= 📌 빠른 기록 카드: 우클릭·길게 누르기 → 카드 메뉴 + 체크 되돌리기 (사용자 12/15) =================
   w172가 우클릭·0.48초 꾹을 `actMenu61`(w103 카드 메뉴: ℹ 설명·통계 · ✎ 편집 · 일퀘·루틴…)로 열고, 여기서 그 메뉴에 `↶ 오늘 기록 취소`를 끼움(오늘 이 카드 기록이 있을 때만) —
   마지막 기록 하나를 `removeEntry`로 지움(연결된 관리·일퀘 ✓·점수·구슬은 지울 때 원래 길로 같이 되돌아감). 기록하기 탭 행동 줄 메뉴에서도 같은 항목이 보임(그 화면의 날짜). */
(function(){
let AM=null;
actMenu61=(function(prev){return function(a){AM=a;try{return prev.apply(this,arguments)}finally{AM=null}}})(actMenu61);
function dateNow(){try{return (typeof curView==='function'&&curView()==='home')?gk76():curDay().date}catch(e){return gk76()}}
function lastOf(a,date){const d=DAYS[date];if(!d)return null;const L=(d.entries||[]).map((e,i)=>({e,i})).filter(o=>o.e&&o.e.kind==='act'&&o.e.aid===a.id).sort((p,q)=>tk68(q.e).localeCompare(tk68(p.e))||(p.i-q.i));return L.length?L[0].e:null}
window.undoCard245=function(a,date){const e=lastOf(a,date);if(!e){toast('이 날 이 카드 기록이 없어요');return}removeEntry(date,e.id)};
menu61=(function(prev){return function(x,y,tt,items){try{if(AM&&Array.isArray(items)){const a=AM,date=dateNow(),n=((DAYS[date]||{}).entries||[]).filter(e=>e&&e.kind==='act'&&e.aid===a.id).length;
  if(n>0){items=items.slice();const i=items.findIndex(z=>z&&typeof z.l==='string'&&z.l.indexOf('기록하기')>=0&&z.l.indexOf('✓')===0);
    items.splice(i<0?1:i+1,0,{l:`↶ 오늘 기록 취소 <small class="muted">(${n>1?'마지막 1번 · 오늘 '+n+'번':'오늘 1번'})</small>`.replace('오늘',date===gk76()?'오늘':fmtD(date)),f:()=>undoCard245(a,date)})}}}catch(e){console.error(e)}
  return prev.call(this,x,y,tt,items)}})(menu61);
})();
