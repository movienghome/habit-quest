/* ================= v13.72 (w190): 몸 기록 강화 1단계 — 끼니 칩 · 잠 줄 · 몸무게 줄 (사용자 12/4 밤 미리보기 previews/몸목표-6 "좋아")
   ① 🍽 식사: 평소엔 `＋ 아침 · ＋ 점심 · ＋ 간식 · ＋ 저녁 · ＋ 야식` 칩만. 누르면 그 자리에 기록 칸(여러 개 고르기:
      😊 좋음 · 🙂 보통(일반식) · 😣 과식 · 🍚 고탄수 · 🍺 술 + 🥗 채소 · 🍗 단백질) → 완료하면 접혀 `점심 😊🥗` 칩.
      기록 = day.ml190=[{id,m:'b|l|s|d|n',t:'HH:MM',g:[태그]}] (id 배열 → merge3가 id로 합침).
      점수·통계·일퀘는 예전처럼 day.food 횟수를 읽으므로, 끼니가 생긴 날은 짝 지은 식사 항목 횟수를
      `day.ml190b`(처음 끼니를 적을 때의 횟수 사본) + 끼니 태그 수로 다시 맞춤(sync190). 짝: map190().
      나쁜 식사 = 과식·고탄수·술 중 하나라도 고른 끼니(점수는 고른 것의 합 — 옛 '나쁜 식사 횟수 −12'는 끼니로 안 셈).
   ② 🛏 잠 줄: day.sl102(잠든·일어난)에서 `00:20 → 07:40 · 7시간 20분 · 7일 평균 잠든·일어난 시각`. 누르면 🛏 어젯밤 창.
   ③ ⚖ 몸무게 줄: 어제(가장 최근) 값이 미리 채워진 작은 숫자 + −/+ 0.1 + 기록(옛 w141f 제출 길 그대로) ·
      기록한 날은 아래 작은 글씨 한 줄: 어제보다 ▼0.2 · 7일 평균 88.0 ▼0.1 줄었어요 (· 주 목표 — 2단계).
   홈(#meal141)과 기록하기(#foodList)가 같은 마크업. 접힌 홈 칸 요약(w184 sum184)은 숨은 .frow 세 개로 넘김. */
(function(){
const MEALS=[['b','아침'],['l','점심'],['s','간식'],['d','저녁'],['n','야식']];
const TAGS=[['good','😊','좋음'],['norm','🙂','보통','일반식'],['over','😣','과식'],['carb','🍚','고탄수'],['alc','🍺','술'],['veg','🥗','채소'],['pro','🍗','단백질']];
const BADT=['over','carb','alc'];
const E190={k:null,id:null,m:null,g:[],t:''};   // 열린 기록 칸(세션)
const bodyArea=()=>C.areas.some(a=>a.id==='body')?'body':((C.areas[0]||{}).id);
const DEF={good:{id:'ml190g',name:'좋은 식사',kind:'counter',points:3,max:3},carb:{id:'ml190c',name:'고탄수 식사',kind:'counter',points:-3,max:9}};
function map190(create){const F=C.food||[],by=(re,pos)=>F.find(f=>re.test(f.name||'')&&(pos==null||((+f.points||0)>0)===pos));
  const m={good:F.find(f=>f.id==='ml190g')||by(/좋은\s*식사/,true),norm:F.find(f=>f.id==='ml171a')||by(/적당|일반식/,null),over:F.find(f=>f.id==='ml171b')||by(/많이|과식/,false),
    carb:F.find(f=>f.id==='ml190c')||by(/고탄수/,false),alc:F.find(f=>f.id==='ml171c')||by(/술/,false),veg:F.find(f=>f.id==='veg')||by(/채소/,true),pro:F.find(f=>f.id==='protein')||by(/단백질/,true)};
  let add=0;if(create){['good','carb'].forEach(t=>{if(!m[t]){const f=Object.assign({},DEF[t],{area:bodyArea()});C.food.push(f);m[t]=f;add=1}});if(add)save('config')}
  return m}
window.map190=map190;
const pts=(m,t)=>m[t]?(+m[t].points||0):(DEF[t]?DEF[t].points:0);
const isBad=x=>(x.g||[]).some(t=>BADT.includes(t));
function meals(day){return (Array.isArray(day.ml190)?day.ml190:[]).filter(x=>x&&x.m).slice().sort((a,b)=>MEALS.findIndex(z=>z[0]===a.m)-MEALS.findIndex(z=>z[0]===b.m)||String(a.t||'').localeCompare(String(b.t||'')))}
window.meals190=meals;
function badMeals190(day){return meals(day).filter(isBad).length}
window.badMeals190=badMeals190;
// 끼니 → day.food 횟수 맞추기
function sync190(day,create){if(!Array.isArray(day.ml190))return false;const m=map190(create);day.food=day.food||{};
  if(!day.ml190b||typeof day.ml190b!=='object'){day.ml190b={};Object.values(m).forEach(f=>{if(f)day.ml190b[f.id]=+(day.food[f.id]||0)})}
  let ch=false;Object.keys(m).forEach(t=>{const f=m[t];if(!f)return;const n=(+day.ml190b[f.id]||0)+meals(day).filter(x=>(x.g||[]).includes(t)).length;
    const v=f.kind==='check'?Math.min(1,n):n;if(+(day.food[f.id]||0)!==v){day.food[f.id]=v;ch=true}});return ch}
window.sync190=sync190;
normDay=(function(prev){return function(k,raw){const d=prev.apply(this,arguments);try{if(raw&&Array.isArray(raw.ml190))d.ml190=clone(raw.ml190);if(raw&&raw.ml190b&&typeof raw.ml190b==='object')d.ml190b=clone(raw.ml190b);if(raw&&raw.wg190&&typeof raw.wg190==='object')d.wg190=clone(raw.wg190)}catch(e){}return d}})(normDay);

// ---------- 그리기 ----------
const hm=m=>m==null?'—':`${Math.floor(m/60)}시간${m%60?' '+(m%60)+'분':''}`;
const toMin=s=>{const r=/^(\d{1,2}):(\d{2})$/.exec(s||'');return r?(+r[1])*60+(+r[2]):null};
const fromMin=m=>pad(Math.floor(((m%1440)+1440)%1440/60))+':'+pad(Math.round(((m%1440)+1440)%1440%60));
function sleepAvg(k,n){const B=[],W=[];for(let i=0;i<n;i++){const s=(DAYS[addDays(k,-i)]||{}).sl102;if(!s)continue;const b=toMin(s.b),w=toMin(s.w);if(b!=null)B.push(b<720?b+1440:b);if(w!=null)W.push(w)}
  const av=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;return {b:av(B),w:av(W),n:Math.max(B.length,W.length)}}
window.sleepAvg190=sleepAvg;
function sleepLine(day){const s=day.sl102,m=(s&&s.b&&s.w&&window.slMin102)?slMin102(s):null,a=sleepAvg(day.date,7);
  const avg=a.n>1?`<span class="mu">7일 평균 ${a.b!=null?fromMin(a.b):'—'} · ${a.w!=null?fromMin(a.w):'—'}</span>`:'';
  return `<div class="ln190 sl190" data-sl190="1" role="button" tabindex="0" title="눌러서 어젯밤 잠 적기·고치기"><span class="k">🛏 잠</span>${s&&s.b&&s.w?`<span class="num">${esc(s.b)} → ${esc(s.w)} · <b>${hm(m)}</b></span>`:'<span class="mu">어젯밤 잠든·일어난 시각 적기 ›</span>'}${avg}</div>`}
function chip(x,m){const g=x.g||[],ic=TAGS.filter(t=>g.includes(t[0])).map(t=>t[1]).join('');const nm=(MEALS.find(z=>z[0]===x.m)||[])[1]||'';
  const sc=g.reduce((s,t)=>s+pts(m,t),0);
  return `<button type="button" class="m190 rec${isBad(x)?' bad':''}${E190.id===x.id?' open':''}" data-m190e="${esc(x.id)}" aria-label="${esc(nm)} 기록 고치기 · ${esc(TAGS.filter(t=>g.includes(t[0])).map(t=>t[2]).join(' '))}">${esc(nm)} ${ic||'·'}${isBad(x)?' <small>▼</small>':''}</button>`}
function menu190(k,slot){try{if(typeof ml80cfg!=='function')return '';const c=ml80cfg();return String(((c.menu||{})[k]||{})[slot]||'')}catch(e){return ''}}   // 캘린더 식단표(w80·w188)에 적은 그 끼니 메뉴
function editor(day,m){const x=E190.id?(Array.isArray(day.ml190)?day.ml190:[]).find(y=>y.id===E190.id):null,g=E190.g,nm=(MEALS.find(z=>z[0]===E190.m)||[])[1]||'';
  const tb=t=>{const on=g.includes(t[0]),p=pts(m,t[0]),bad=BADT.includes(t[0]);return `<button type="button" class="${on?'on ':''}${bad?'bad':''}" data-m190t="${t[0]}" aria-pressed="${on}">${t[1]} ${t[2]}${t[3]?`<small>(${t[3]})</small>`:''}<small>${p>0?'+'+p:p<0?'−'+Math.abs(p):'0'}</small></button>`};
  const sc=g.reduce((s,t)=>s+pts(m,t),0),hint=(+C.mlHint190||0)<5;
  return `<div class="ed190" data-ed190="1"><div class="h"><b>${esc(nm)}</b><input type="time" data-m190tm="1" value="${esc(E190.t||'')}" aria-label="${esc(nm)} 먹은 시각">${menu190(day.date,E190.m)?`<span class="mu">📝 ${esc(menu190(day.date,E190.m))}</span>`:''}<span class="mu">여러 개 골라도 돼요</span></div>
    <div class="t">${TAGS.slice(0,5).map(tb).join('')}</div><div class="t">${TAGS.slice(5).map(tb).join('')}</div>
    ${hint?'<p class="tiny muted" style="margin:0">🙂 보통 = 국밥·백반 같은 평범한 한 끼 · 🍚 고탄수 = 밥·면·빵이 거의 전부(라면·김밥만·떡볶이·밥 두 공기)</p>':''}
    <div class="f"><span class="s">이 끼니 몸 ${sc>0?'+'+sc:sc<0?'−'+Math.abs(sc):'0'}</span>${x?'<button type="button" class="del" data-m190x="1">🗑 지우기</button>':''}<button type="button" class="cc" data-m190c="1">닫기</button><button type="button" class="ok" data-m190ok="1">완료</button></div></div>`}
function mealLine(day){const m=map190(false),L=meals(day),has=new Set(L.map(x=>x.m));
  const chips=MEALS.map(([id,nm])=>{const xs=L.filter(x=>x.m===id);if(xs.length)return xs.map(x=>chip(x,m)).join('');
    return `<button type="button" class="m190 add${E190.m===id&&!E190.id?' open':''}" data-m190a="${id}">＋ ${nm}</button>`}).join('');
  const open=E190.k===day.date&&E190.m?editor(day,m):'';
  return `<div class="ln190"><span class="k">🍽 식사</span><span class="ml190">${chips}</span></div>${open}`}
function lastW(k){const ks=Object.keys(DAYS).filter(x=>x<k&&DAYS[x]&&DAYS[x].weight).sort();const x=ks[ks.length-1];return x?{k:x,w:+DAYS[x].weight}:null}
window.lastW190=lastW;
function wFeedback(day){if(!day.weight)return '';const p=lastW(day.date),a=weightAvg7(day.date),a0=weightAvg7(addDays(day.date,-1)),f=v=>(+v).toFixed(1);
  const out=[];if(p){const d=day.weight-p.w;out.push(`${p.k===addDays(day.date,-1)?'어제':fmtD(p.k)}보다 <b>${Math.abs(d)<0.05?'그대로':(d<0?'▼':'▲')+f(Math.abs(d))}</b>`)}
  if(a){let t=`7일 평균 ${f(a)}`;if(a0){const d=a-a0;t+=Math.abs(d)<0.05?' <b>그대로예요</b>':` <b>${d<0?'▼':'▲'}${f(Math.abs(d))} ${d<0?'줄었어요':'늘었어요'}</b>`}out.push(t)}
  const g=window.wkLine190?window.wkLine190(day):'';if(g)out.push(g);
  return `<div class="fb190">${out.join(' · ')}</div>`}
function weightLine(day){if(!(C.weight&&C.weight.on!==false))return '';const p=lastW(day.date),v=day.weight!=null&&day.weight!==''?day.weight:(p?p.w:'');
  return `<form class="weightform ln190 wt190" id="w141f"><span class="k">⚖ 몸무게</span><span class="r"><button type="button" class="pm" data-w190="-1" aria-label="0.1kg 빼기">−</button><input id="w141i" class="n" type="number" step="0.1" min="30" max="250" inputmode="decimal" value="${v===''?'':(+v).toFixed(1)}" aria-label="몸무게 kg"><span class="mu">kg</span><button type="button" class="pm" data-w190="1" aria-label="0.1kg 더하기">+</button><button class="go" type="submit">${day.weight?'고치기':'기록'}</button></span><span class="mu" style="margin-left:auto">${day.weight?'✓ 기록됨':p?`${p.k===addDays(day.date,-1)?'어제':fmtD(p.k)} ${(+p.w).toFixed(1)}`:`XP +${(C.weight||{}).xp||0}`}</span></form>${wFeedback(day)}`}
function sumRows(day){const L=meals(day),m=map190(false);const f=x=>`<div class="frow" hidden><b>${x[0]}</b><span class="v">${x[1]}</span></div>`;
  const r=[];if(L.length)r.push(['🍽',L.map(x=>(MEALS.find(z=>z[0]===x.m)||[])[1]).join('·')]);const veg=m.veg?+((day.food||{})[m.veg.id]||0):0;if(veg)r.push(['🥗',veg]);if(day.weight)r.push(['⚖',(+day.weight).toFixed(1)]);
  if(!r.length)r.push(['🍽','아직']);return r.map(f).join('')}
function html190(day,withW){const pre=window.goalChips190?window.goalChips190(day):'';
  return `<div class="c190" data-k190="${day.date}">${pre}${sleepLine(day)}${mealLine(day)}${withW?weightLine(day):''}${sumRows(day)}</div>`}
window.html190=html190;
function homeDay(){const mo=window.md159off?window.md159off():0;return mo?dayOf(dateKey(-mo)):today()}
function busy(box){const a=document.activeElement;return a&&box.contains(a)&&(a.tagName==='INPUT')}
function fillHome(){const box=$('meal141');if(!box||busy(box))return;const day=homeDay();if(sync190(day))save(day.date);box.innerHTML=html190(day,true)}
renderHome=(function(prev){return function(){const r=prev.apply(this,arguments);try{fillHome()}catch(e){console.error(e)}return r}})(renderHome);   // w141 fill141(IIFE 안)이 그린 #meal141을 덮어씀
function fillLog(){const box=$('foodList');if(!box||busy(box))return;const day=curDay();if(sync190(day))save(day.date);box.innerHTML=html190(day,false);box.removeAttribute('data-drop')}
renderLog=(function(prev){return function(){const r=prev.apply(this,arguments);try{fillLog()}catch(e){console.error(e)}return r}})(renderLog);
function redraw(){try{fillHome()}catch(e){}try{fillLog()}catch(e){}}

// ---------- 오늘 한 일: 끼니 줄 ----------
homeLog98=(function(prev){return function(){const r=prev.apply(this,arguments);try{
  const ul=$('homeLog');if(!ul||curView()!=='home')return r;const day=curDay(),L=meals(day);if(!L.length)return r;const m=map190(false);
  const lis=L.map(x=>{const g=x.g||[],sc=g.reduce((s,t)=>s+pts(m,t),0),nm=(MEALS.find(z=>z[0]===x.m)||[])[1];
    return {t:x.t||'',h:`<li class="ft98 ml190l"><span class="num muted">${esc(x.t||'')}</span><span class="mk ${isBad(x)?'bad':'good'}">${isBad(x)?'▼':'🍽'}</span><span>${esc(nm)} ${TAGS.filter(t=>g.includes(t[0])).map(t=>t[1]+' '+t[2]).join(' · ')||'기록'}</span><span class="num muted tiny">몸 ${sc>0?'+'+sc:sc<0?'−'+Math.abs(sc):'0'}</span><span class="tiny muted" style="text-align:center">식사</span></li>`}});
  if(!ul.querySelector('li')||ul.querySelector('.empty'))ul.innerHTML='';
  lis.forEach(x=>{const rows=[...ul.querySelectorAll(':scope>li:not(.more98)')];const at=rows.find(li=>{const t=((li.querySelector('.num')||{}).textContent||'').trim();return /^\d{1,2}:\d{2}$/.test(t)&&t<x.t});
    if(at)at.insertAdjacentHTML('beforebegin',x.h);else{const mo=ul.querySelector(':scope>li.more98');if(mo)mo.insertAdjacentHTML('beforebegin',x.h);else ul.insertAdjacentHTML('beforeend',x.h)}})
  }catch(e){console.error(e)}return r}})(homeLog98);

// ---------- 누르기 ----------
function dayOfEl(el){const c=el.closest('[data-k190]');return c?dayOf(c.dataset.k190):curDay()}
function withOff(k,fn){const keep=ui.off;ui.off=Math.max(0,diffDays(dateKey(),k));try{commit(fn)}finally{ui.off=keep}}
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;
  const sl=T.closest('[data-sl190]');if(sl){const b=document.querySelector('[data-sl102]');if(b){e.preventDefault();b.click()}else toast('🛏 어젯밤 잠은 홈 전투 카드의 🛏 칩에서 적어요');return}
  const w=T.closest('[data-w190]');if(w){e.preventDefault();const i=w.closest('form').querySelector('#w141i');const v=parseFloat(i.value)||((lastW(dayOfEl(w).date)||{}).w)||70;i.value=(Math.round((v+(+w.dataset.w190)*0.1)*10)/10).toFixed(1);return}
  const b=T.closest('[data-m190a],[data-m190e],[data-m190t],[data-m190ok],[data-m190c],[data-m190x]');if(!b||!b.closest('.c190'))return;
  e.preventDefault();e.stopPropagation();if(!guard())return;const day=dayOfEl(b),k=day.date;
  if(b.dataset.m190a){const id=b.dataset.m190a;if(E190.m===id&&!E190.id&&E190.k===k){E190.m=null}else{Object.assign(E190,{k,id:null,m:id,g:[],t:k===dateKey()?stamp():''})}redraw();return}
  if(b.dataset.m190e){const x=(day.ml190||[]).find(y=>y.id===b.dataset.m190e);if(!x)return;if(E190.id===x.id){E190.m=null;E190.id=null}else Object.assign(E190,{k,id:x.id,m:x.m,g:(x.g||[]).slice(),t:x.t||''});redraw();return}
  if(b.dataset.m190t){const t=b.dataset.m190t,g=E190.g,i=g.indexOf(t);if(i>=0)g.splice(i,1);else{g.push(t);if(t==='good'){const j=g.indexOf('norm');if(j>=0)g.splice(j,1)}if(t==='norm'){const j=g.indexOf('good');if(j>=0)g.splice(j,1)}}
    const ed=b.closest('.ed190'),tm=ed&&ed.querySelector('[data-m190tm]');if(tm)E190.t=tm.value;redraw();return}
  if(b.dataset.m190c){E190.m=null;E190.id=null;redraw();return}
  if(b.dataset.m190x){const id=E190.id;E190.m=null;E190.id=null;withOff(k,()=>{const d=dayOf(k);d.ml190=(d.ml190||[]).filter(y=>y.id!==id);sync190(d,true)});toast('끼니 기록을 지웠어요');return}
  if(b.dataset.m190ok){const ed=b.closest('.ed190'),tm=ed&&ed.querySelector('[data-m190tm]');if(tm)E190.t=tm.value;
    if(!E190.g.length){toast('먹은 것을 하나 이상 골라요');return}
    const S=Object.assign({},E190),m=map190(true),sc=S.g.reduce((s,t)=>s+pts(m,t),0);E190.m=null;E190.id=null;
    withOff(k,()=>{const d=dayOf(k);if(!Array.isArray(d.ml190))d.ml190=[];sync190(d,true);
      if(S.id){const x=d.ml190.find(y=>y.id===S.id);if(x){x.g=S.g.slice();x.t=S.t||''}}else d.ml190.push({id:uid(),m:S.m,t:S.t||'',g:S.g.slice()});sync190(d,true)});
    C.mlHint190=(+C.mlHint190||0)+1;save('config');
    try{fxPop(sc>0?'+'+sc:sc<0?'−'+Math.abs(sc):'✓',sc<0?'var(--bad)':'var(--good)')}catch(x){}return}
},true);
addEventListener('change',e=>{const t=e.target;if(t&&t.matches&&t.matches('[data-m190tm]'))E190.t=t.value},true);
// 몸무게 숫자 칸에서 Enter = 기록 (form 제출 길은 w141 그대로)
})();
