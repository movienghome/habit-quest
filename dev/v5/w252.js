/* ---- v13.198 (w252): 🍺 술 카드 ↔ 끼니 🍺 술 태그 ↔ 충동 '먹었어요'(술) 동기화 (사용자 12/17 "술 카드 체크하면 식사 칸에 술 마셨다고 기록되게")
   한 번 마신 것을 세 곳이 같이 가짐 — 어디서 적어도 나머지에 짝이 생기고, 지우면 짝도 지워짐. 점수는 먼저 적은 쪽 한 번만:
   · 카드(▼ 술/음주) 기록 → 그날 끼니에 `🍺 술` 태그 끼니 1개(`x.lk257='c'`, 점수 0 — sync190이 이 끼니의 술 태그는 세지 않음).
   · 끼니 술 태그(점수 그대로 몸 −8) → 술 카드 기록 1개(점수 0, `e.au257='m'`, 메모 '🍽 끼니 술 태그에서 자동').
   · 충동 🍰 '먹었어요'인데 이름이 술·맥주·소주·와인… → 술 카드를 기록(점수 카드 그대로, 없으면 옛대로 야식 카드) → 위 규칙대로 끼니도.
   · 짝(자동으로 생긴 쪽)을 지우면 원본도 지움(카드 ↔ 끼니 ↔ 충동 되돌리기). 원본이 없어지면 짝도 지움.
   이벤트가 일어난 날만 맞춤(옛 기록은 안 건드림). 이미 둘 다 직접 적은 날은 그대로. */
(function(){
const ALC=/술|음주|과음|혼술|맥주|소주|와인|막걸리/;
let SUP=0,BUSY=0;
const isAlcName=n=>ALC.test(String(n||''))&&!/참/.test(String(n||''));
function alcCard(){const A=(C&&C.actions)||[];return A.find(a=>a&&a.type==='bad'&&!a.doneAt&&!a.mg&&(a.id==='b1'||/술|음주/.test(a.name||''))&&!/참/.test(a.name||''))||null}
window.alcCard257=alcCard;
const isAlcEntry=e=>!!e&&e.kind!=='quest'&&e.type==='bad'&&(e.aid==='b1'||isAlcName(String(e.name||'')+' '+String(e.opt||'')))&&!/참/.test(String(e.name||''));
const natCards=d=>(d.entries||[]).filter(e=>isAlcEntry(e)&&!e.au257);
const derCards=d=>(d.entries||[]).filter(e=>e&&e.au257);
const alcMeals=d=>(Array.isArray(d.ml190)?d.ml190:[]).filter(x=>x&&(x.g||[]).includes('alc'));
const natMeals=d=>alcMeals(d).filter(x=>!x.lk257);
const derMeals=d=>alcMeals(d).filter(x=>x.lk257);
const isAlcImp=x=>!!x&&x.k==='f'&&x.s==='g'&&isAlcName(x.n);
window.isAlcImp257=x=>!!x&&x.k==='f'&&isAlcName(x.n);
const imps=k=>{try{return (typeof list110==='function'?list110(k):[]).filter(isAlcImp)}catch(e){return []}};
const hm=t=>{const r=/^(\d{1,2}):(\d{2})/.exec(String(t||''));return r?[+r[1],r[0].length===5?r[0]:('0'+r[0]).slice(-5)]:null};
function slotOf(h){return h<5?'n':h<10?'b':h<14?'l':h<17?'s':h<23?'d':'n'}
function withOff(k,fn){const keep=ui.off;ui.off=Math.max(0,diffDays(dateKey(),k));try{return fn()}finally{ui.off=keep}}
function mkMeal(d,t){const p=hm(t),h=p?p[0]:(new Date()).getHours();
  const x={id:uid(),m:slotOf(h),t:p?p[1]:'',g:['alc'],mn:'',lk257:'c'};if(!Array.isArray(d.ml190))d.ml190=[];d.ml190.push(x);return x}
// 하루를 맞춤: 원본(직접 적은 것)이 있으면 빠진 쪽 짝을 만들고, 원본이 없으면 짝을 지움. 바뀌면 true
function rec(k,inCommit){if(BUSY||SUP||!k||typeof DAYS==='undefined'||!DAYS[k])return false;const d=DAYS[k];if(!Array.isArray(d.entries))return false;
  BUSY=1;let ch=false;
  try{const nc=natCards(d),dc=derCards(d),nm=natMeals(d),dm=derMeals(d),ni=imps(k),has=nc.length||nm.length||ni.length;
    if(!has){
      if(dm.length){d.ml190=d.ml190.filter(x=>!(x.lk257&&(x.g||[]).includes('alc')&&x.g.length===1));dm.forEach(x=>{if(d.ml190.includes(x))x.g=x.g.filter(t=>t!=='alc'),delete x.lk257});ch=true}
      if(dc.length){const f=()=>dc.forEach(e=>{const dd=DAYS[k],ee=(dd.entries||[]).find(z=>z.id===e.id);if(ee&&typeof unapplyEntry==='function')unapplyEntry(dd,ee)});
        if(inCommit)f();else withOff(k,()=>commit(f,[k]));ch=true}}
    else{
      if(nc.length&&dc.length){const f=()=>dc.forEach(e=>{const ee=(d.entries||[]).find(z=>z.id===e.id);if(ee)unapplyEntry(d,ee)});if(inCommit)f();else withOff(k,()=>commit(f,[k]));ch=true}
      if(nm.length&&dm.length){d.ml190=d.ml190.filter(x=>!dm.includes(x));ch=true}
      if(!nm.length&&!dm.length&&(nc.length||ni.length)){const e0=nc[0];mkMeal(d,(e0&&e0.t)||(ni[0]&&(ni[0].gt||ni[0].t))||'');ch=true}
      if(!nc.length&&!dc.length&&nm.length){const a=alcCard();
        if(a){const m=nm[0],e=actEntry(a,{date:k});e.xp=0;e.gold=0;e.cond=0;delete e.mult;e.au257='m';e.note='🍽 끼니 술 태그에서 자동';if(/^\d\d:\d\d$/.test(m.t||''))e.t=m.t;
          const f=()=>applyEntry(d,e);if(inCommit)f();else withOff(k,()=>commit(f,[k]));ch=true}}}
    if(ch){try{if(typeof sync190==='function')sync190(d,true)}catch(e){}try{save(k)}catch(e){}}
  }catch(e){console.error(e)}finally{BUSY=0}return ch}
window.rec257=rec;
// 짝을 지우면 원본도: 카드(직접)·충동(먹었어요)을 되돌리고 끼니 술 태그(직접)는 뺌
function dropSrc(k,skip){const d=DAYS[k];if(!d)return;SUP++;
  try{
    if(skip!=='imp')imps(k).forEach(x=>{try{if(typeof undo110==='function')undo110(x.id)}catch(e){console.error(e)}});
    if(skip!=='card')natCards(d).forEach(e=>{try{removeEntry(k,e.id)}catch(x){console.error(x)}});
    if(skip!=='meal'){natMeals(d).forEach(x=>{x.g=(x.g||[]).filter(t=>t!=='alc')});d.ml190=(d.ml190||[]).filter(x=>(x.g||[]).length);try{sync190(d,true)}catch(e){}}
    save(k)}
  finally{SUP--}rec(k)}
// ---- 카드: 기록·지우기
applyEntry=(function(prev){return function(day,e){const r=prev.apply(this,arguments);
  try{if(e&&isAlcEntry(e)&&!e.au257&&day&&day.date)rec(day.date,true)}catch(x){console.error(x)}return r}})(applyEntry);
removeEntry=(function(prev){return function(date,id){let e=null,der=false;
  try{const d=DAYS[date];e=d&&(d.entries||[]).find(z=>z.id===id);der=!!(e&&e.au257&&isAlcEntry(e))}catch(x){}
  if(der&&!SUP){SUP++;try{const d=DAYS[date];natMeals(d).forEach(x=>{x.g=x.g.filter(t=>t!=='alc')});d.ml190=(d.ml190||[]).filter(x=>(x.g||[]).length);try{sync190(d,true)}catch(x){}imps(date).forEach(x=>{try{undo110(x.id)}catch(y){}})}finally{SUP--}}
  const r=prev.apply(this,arguments);
  try{if(e&&isAlcEntry(e)&&!SUP){if(rec(date)){render()}}}catch(x){console.error(x)}return r}})(removeEntry);
// ---- 끼니: w190 핸들러가 부름
window.alcMeal257=function(k,prev,now){try{const had=!!prev&&(prev.g||[]).includes('alc'),has=!!now&&(now.g||[]).includes('alc');
  if(had&&!has){if(prev.lk257)dropSrc(k,'meal');else{const d=DAYS[k];if(d&&!natMeals(d).length){SUP++;try{derCards(d).forEach(e=>{try{removeEntry(k,e.id)}catch(x){}})}finally{SUP--}}rec(k)}render();return}
  if(has&&!had)rec(k)}catch(e){console.error(e)}};
// ---- 충동 '먹었어요'(술): 술 카드로 기록 · 되돌리면 짝도
const aft=(id,call)=>{let k=null,was=false;try{const f=typeof find110==='function'?find110(id):null;if(f){k=f.k;was=window.isAlcImp257(f.x)}}catch(e){}
  const r=call();try{if(was&&k&&!SUP){rec(k);render()}}catch(e){console.error(e)}return r};
gave110=(function(prev){return function(id){const t=this,a=arguments;return aft(id,()=>prev.apply(t,a))}})(gave110);
undo110=(function(prev){return function(id){const t=this,a=arguments;return aft(id,()=>prev.apply(t,a))}})(undo110);
del110=(function(prev){return function(id){const t=this,a=arguments;return aft(id,()=>prev.apply(t,a))}})(del110);
hold110=(function(prev){return function(id){const t=this,a=arguments;return aft(id,()=>prev.apply(t,a))}})(hold110);
})();
