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
const TAGS=[['good','😊','좋음'],['norm','🙂','보통','일반식'],['bad','😖','나쁨'],['over','😣','과식'],['carb','🍚','고탄수'],['alc','🍺','술'],['veg','🥗','채소'],['pro','🍗','단백질']];
const T0=TAGS.map(t=>t.slice()),BUILT=T0.map(t=>t[0]),TAGS_ALL=[];
const BADT=['bad','over','carb','alc'];window.BADT190=BADT;
/* v13.113: 태그 편집 — C.mt190=[{id,e(이모지),n(이름),s(작은 설명),b(1=나쁜 끼니),p(커스텀 태그 점수),del}] (처음 고칠 때 기본 목록으로 시작, 없으면 기본 그대로).
   TAGS(보이는 것)·TAGS_ALL(지운 것 포함, 옛 기록 표시용)·BADT를 자리에서 다시 채움 — 다른 모듈이 BADT190 배열을 그대로 읽음. */
let ALL={};
function rebuild(){const L=Array.isArray(C.mt190)&&C.mt190.length?C.mt190:null,src=L||T0.map(t=>({id:t[0],e:t[1],n:t[2],s:t[3]||'',b:['bad','over','carb','alc'].includes(t[0])?1:0}));
  TAGS.length=0;TAGS_ALL.length=0;BADT.length=0;ALL={};
  src.forEach(x=>{if(!x||!x.id)return;ALL[x.id]=x;TAGS_ALL.push([x.id,x.e||'🏷',x.n||'',x.s||'']);if(x.b)BADT.push(x.id);if(!x.del)TAGS.push([x.id,x.e||'🏷',x.n||'',x.s||''])})}
rebuild();   // v13.113: 😖 나쁨(그냥 나쁜 끼니 — 과식·고탄수·술로 고르기 애매할 때)
const E190={k:null,id:null,m:null,g:[],t:'',mn:''};   // 열린 기록 칸(세션)
const bodyArea=()=>C.areas.some(a=>a.id==='body')?'body':((C.areas[0]||{}).id);
const DEF={good:{id:'ml190g',name:'좋은 식사',kind:'counter',points:3,max:3},carb:{id:'ml190c',name:'고탄수 식사',kind:'counter',points:-3,max:9},bad:{id:'ml190d',name:'나쁨 식사',kind:'counter',points:-3,max:9}};
function map190(create){const F=C.food||[],by=(re,pos)=>F.find(f=>re.test(f.name||'')&&(pos==null||((+f.points||0)>0)===pos));
  const m={good:F.find(f=>f.id==='ml190g')||by(/좋은\s*식사/,true),norm:F.find(f=>f.id==='ml171a')||by(/적당|일반식/,null),over:F.find(f=>f.id==='ml171b')||by(/많이|과식/,false),
    carb:F.find(f=>f.id==='ml190c')||by(/고탄수/,false),bad:F.find(f=>f.id==='ml190d'),alc:F.find(f=>f.id==='ml171c')||by(/술/,false),veg:F.find(f=>f.id==='veg')||by(/채소/,true),pro:F.find(f=>f.id==='protein')||by(/단백질/,true)};
  let add=0;rebuild();Object.keys(ALL).forEach(id=>{if(BUILT.includes(id))return;const x=ALL[id];let f=F.find(f=>f.id==='ml190_'+id);if(!f&&create&&!x.del){f={id:'ml190_'+id,name:(x.n||'새 태그')+' 식사',kind:'counter',points:+x.p||0,max:9,area:bodyArea()};C.food.push(f);add=1}if(f)m[id]=f});
  if(create){['good','carb','bad'].forEach(t=>{if(!m[t]){const f=Object.assign({},DEF[t],{area:bodyArea()});C.food.push(f);m[t]=f;add=1}});if(add)save('config')}
  return m}
window.map190=map190;
const pts=(m,t)=>m[t]?(+m[t].points||0):(DEF[t]?DEF[t].points:(ALL[t]?(+ALL[t].p||0):0));
const isBad=x=>(x.g||[]).some(t=>BADT.includes(t));
function meals(day){return (Array.isArray(day.ml190)?day.ml190:[]).filter(x=>x&&x.m).slice().sort((a,b)=>MEALS.findIndex(z=>z[0]===a.m)-MEALS.findIndex(z=>z[0]===b.m)||String(a.t||'').localeCompare(String(b.t||'')))}
window.meals190=meals;
function badMeals190(day){return meals(day).filter(isBad).length}
window.badMeals190=badMeals190;
// 끼니 → day.food 횟수 맞추기
function sync190(day,create){if(!Array.isArray(day.ml190))return false;const m=map190(create);day.food=day.food||{};
  if(!day.ml190b||typeof day.ml190b!=='object'){day.ml190b={};Object.values(m).forEach(f=>{if(f)day.ml190b[f.id]=+(day.food[f.id]||0)})}
  let ch=false;Object.keys(m).forEach(t=>{const f=m[t];if(!f)return;const n=(+day.ml190b[f.id]||0)+meals(day).filter(x=>(x.g||[]).includes(t)&&!(t==='alc'&&x.lk257)).length;   // v13.198: 술 카드에서 생긴 짝 끼니(lk257)의 술 태그는 점수·횟수에 안 셈(w252)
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
function chip(x,m){const g=x.g||[],ic=TAGS_ALL.filter(t=>g.includes(t[0])).map(t=>t[1]).join('');const nm=(MEALS.find(z=>z[0]===x.m)||[])[1]||'';
  const sc=g.reduce((s,t)=>s+(t==='alc'&&x.lk257?0:pts(m,t)),0);
  return `<button type="button" class="m190 rec${isBad(x)?' bad':''}${E190.id===x.id?' open':''}" data-m190e="${esc(x.id)}" aria-label="${esc(nm)} 기록 고치기 · ${esc(TAGS_ALL.filter(t=>g.includes(t[0])).map(t=>t[2]).join(' '))}">${esc(nm)} ${ic||'·'}${isBad(x)?' <small>▼</small>':''}</button>`}
function menu190(k,slot){try{if(typeof ml80cfg!=='function')return '';const c=ml80cfg();return String(((c.menu||{})[k]||{})[slot]||'')}catch(e){return ''}}   // 캘린더 식단표(w80·w188)에 적은 그 끼니 메뉴
// 끼니를 적으면 캘린더 식사 블록(w80 `ml80_날짜_끼니`)도: 메뉴를 먹은 것으로 고치고 ✓ 먹었어요. 끼니 기록을 지우면 이 길로 ✓한 블록만 되돌림
function calSync190(k,slot,mn,done,tm){if(!slot||slot==='n'||typeof setMenu80!=='function')return;
  if(mn!=null&&String(mn).trim()&&String(mn).trim()!==menu190(k,slot))setMenu80(k,slot,mn);
  const t=TASKS['ml80_'+k+'_'+slot];if(!t)return;
  if(done){if(typeof title80==='function'){const w=title80(slot,k);if(t.title!==w)t.title=w}if(/^\d\d:\d\d$/.test(tm||'')&&t.time!==tm)t.time=tm;   // 기록한 시각으로 그날 블록만 옮김(평소 시각 mt80은 그대로)
    if(t.status!==2){t.status=2;t.doneAt=typeof gk76==='function'?gk76():dateKey();t.d190=1}saveTask(t)}
  else if(t.d190&&t.status===2){t.status=0;delete t.doneAt;delete t.d190;saveTask(t)}}
window.calSync190=calSync190;
function editor(day,m){const x=E190.id?(Array.isArray(day.ml190)?day.ml190:[]).find(y=>y.id===E190.id):null,g=E190.g,nm=(MEALS.find(z=>z[0]===E190.m)||[])[1]||'';
  const tb=t=>{const on=g.includes(t[0]),p=pts(m,t[0]),bad=BADT.includes(t[0]);return `<button type="button" class="${on?'on ':''}${bad?'bad':''}" data-m190t="${t[0]}" aria-pressed="${on}">${t[1]} ${t[2]}${t[3]?`<small>(${t[3]})</small>`:''}<small>${p>0?'+'+p:p<0?'−'+Math.abs(p):'0'}</small></button>`};
  const sc=g.reduce((s,t)=>s+(t==='alc'&&x&&x.lk257?0:pts(m,t)),0),hint=(+C.mlHint190||0)<5;
  return `<div class="ed190" data-ed190="1"><div class="h"><b>${esc(nm)}</b><input type="time" data-m190tm="1" value="${esc(E190.t||'')}" aria-label="${esc(nm)} 먹은 시각"><span class="mu">여러 개 골라도 돼요</span></div>
    <label class="mn190"><span>📝 메뉴</span><input type="text" id="mn190i" data-mn190="1" value="${esc(E190.mn||'')}" maxlength="120" placeholder="먹은 것 (예: 잡곡밥 / 된장찌개)" autocomplete="off"></label>${window.picker190?picker190('mn190i',E190.mn):''}
    ${E190.te?tePanel(m):`<div class="t">${TAGS.map(tb).join('')}<button type="button" class="ted" data-te190="open" title="태그 추가·이름·점수·삭제">✎ 태그</button></div>`}
    ${!E190.te&&hint?'<p class="tiny muted" style="margin:0">🙂 보통 = 국밥·백반 같은 평범한 한 끼 · 🍚 고탄수 = 밥·면·빵이 거의 전부(라면·김밥만·떡볶이·밥 두 공기)</p>':''}
    <div class="f"><span class="s">이 끼니 몸 ${sc>0?'+'+sc:sc<0?'−'+Math.abs(sc):'0'}</span>${x?'<button type="button" class="del" data-m190x="1">🗑 지우기</button>':''}<button type="button" class="cc" data-m190c="1">닫기</button><button type="button" class="ok" data-m190ok="1">완료</button></div></div>`}
function tePanel(m){const row=x=>{const p=pts(m,x.id);return `<div class="r" data-ter="${esc(x.id)}"><input class="e" data-te190="e" value="${esc(x.e||'')}" maxlength="4" aria-label="이모지" autocomplete="off"><input class="n" data-te190="n" value="${esc(x.n||'')}" maxlength="10" aria-label="태그 이름" autocomplete="off"><button type="button" class="bd${x.b?' on':''}" data-te190="b" aria-pressed="${!!x.b}" title="나쁜 끼니로 셀지">${x.b?'▼ 나쁨':'좋음·보통'}</button><input class="p" type="number" step="1" min="-99" max="99" data-te190="p" value="${p}" aria-label="몸 점수"><button type="button" class="x" data-te190="x" aria-label="${esc(x.n||'')} 지우기">🗑</button></div>`};
  const L=Array.isArray(C.mt190)&&C.mt190.length?C.mt190:T0.map(t=>({id:t[0],e:t[1],n:t[2],s:t[3]||'',b:BADT.includes(t[0])?1:0}));
  return `<div class="te190"><div class="r tiny muted"><span style="flex:0 0 44px">모양</span><span style="flex:1">이름</span><span>나쁨?</span><span style="width:56px;text-align:center">몸 점수</span><span style="width:30px"></span></div>${L.filter(x=>!x.del).map(row).join('')}<div class="f"><button type="button" data-te190="add">＋ 새 태그</button><button type="button" data-te190="reset" title="처음 태그 모양으로">기본으로</button><button type="button" class="ok" data-te190="done">태그 편집 끝</button></div><p class="tiny muted" style="margin:0">지우거나 나쁨을 바꾸면 옛 기록 표시도 같이 바뀌어요. 점수는 이 끼니에 더해지는 몸 점수(편집 화면 식사 항목과 같은 값).</p></div>`}
function mealLine(day){const m=map190(false),L=meals(day),has=new Set(L.map(x=>x.m));
  const chips=MEALS.map(([id,nm])=>{const xs=L.filter(x=>x.m===id);if(xs.length)return xs.map(x=>chip(x,m)).join('');
    return `<button type="button" class="m190 add${E190.m===id&&!E190.id?' open':''}" data-m190a="${id}">＋ ${nm}</button>`}).join('');
  const open=E190.k===day.date&&E190.m?editor(day,m):'';
  return `<div class="ln190"><span class="k">🍽 식사</span><span class="ml190">${chips}</span></div>${open}`}
function lastW(k){const ks=Object.keys(DAYS).filter(x=>x<k&&DAYS[x]&&DAYS[x].weight).sort();const x=ks[ks.length-1];return x?{k:x,w:+DAYS[x].weight}:null}
window.lastW190=lastW;
function wFeedback(day){if(!day.weight)return '';const p=lastW(day.date),a=weightAvg7(day.date),a0=weightAvg7(addDays(day.date,-1)),f=v=>(+v).toFixed(1);
  const R=[],ar=(d,lowGood=true)=>Math.abs(d)<0.05?'<span class="eq">→ 그대로</span>':`<span class="${(d<0)===lowGood?'gd':'bd'}">${d<0?'▼':'▲'} ${f(Math.abs(d))}</span>`;
  if(p)R.push([p.k===addDays(day.date,-1)?'어제보다':fmtD(p.k)+'보다',ar(day.weight-p.w),`<span class="mu">${f(p.w)} → ${f(day.weight)}</span>`]);
  // v13.130: 무엇과 비교한 변화인지 — '어제 평균 X 대비'(어제 그 시점의 7일 평균과 오늘 7일 평균을 비교) + 눌러 보는 풀이(title)
  if(a)R.push([`<span title="7일 평균 = 오늘 포함 최근 7일 중 몸무게를 잰 날들의 평균이에요">7일 평균</span>`,`<b>${f(a)}</b>`,a0?`<span title="오늘 7일 평균(${f(a)})을 어제 7일 평균(${f(a0)})과 비교한 변화예요 — 어제 평균은 어제 포함 최근 7일(${fmtD(addDays(day.date,-6))}~${fmtD(addDays(day.date,-1))}) 기준이에요">${ar(a-a0)} <span class="mu">${Math.abs(a-a0)<0.05?'':(a<a0?'줄었어요':'늘었어요')} · 어제 평균 ${f(a0)} 대비</span></span>`:'']);
  const w=window.wkInfo190?window.wkInfo190(day):null;
  if(w&&w.a!=null)R.push([`이번 주 평균`,`<b>${f(w.a)}</b>`,`<span class="${w.inn?'ok':''}">목표 ${f(w.t)} 이하 ${w.inn?'✓':`· ${f(w.a-w.t)} 남음`}</span>`]);
  return R.length?`<div class="fb190">${R.map(r=>`<span class="l">${r[0]}</span><span class="v">${r[1]}</span><span class="c">${r[2]}</span>`).join('')}</div>`:''}
function weightLine(day){if(!(C.weight&&C.weight.on!==false))return '';const p=lastW(day.date),v=day.weight!=null&&day.weight!==''?day.weight:(p?p.w:'');
  return `<form class="weightform ln190 wt190" id="w141f"><span class="k">⚖ 몸무게</span><span class="r"><button type="button" class="pm" data-w190="-1" aria-label="0.1kg 빼기">−</button><input id="w141i" class="n" type="number" step="0.1" min="30" max="250" inputmode="decimal" value="${v===''?'':(+v).toFixed(1)}" aria-label="몸무게 kg"><span class="mu">kg</span><button type="button" class="pm" data-w190="1" aria-label="0.1kg 더하기">+</button><button class="go" type="submit">${day.weight?'고치기':'기록'}</button></span><span class="mu">${day.weight?'✓':p?`${p.k===addDays(day.date,-1)?'어제':fmtD(p.k)} ${(+p.w).toFixed(1)}`:`XP +${(C.weight||{}).xp||0}`}</span>${window.wkInfo190&&!C.bg190off?(()=>{const w=wkInfo190(day);return `<button type="button" class="gb190" data-bg191e="1" title="이번 주 몸 목표 바꾸기">🎯 ${w?'주 '+(+w.t).toFixed(1)+'↓':'목표'} ✎</button>`})():''}</form>${wFeedback(day)}`}
function sumRows(day){const L=meals(day),m=map190(false);const f=x=>`<div class="frow" hidden><b>${x[0]}</b><span class="v">${x[1]}</span></div>`;
  const r=[];if(L.length)r.push(['🍽',L.map(x=>(MEALS.find(z=>z[0]===x.m)||[])[1]).join('·')]);const veg=m.veg?+((day.food||{})[m.veg.id]||0):0;if(veg)r.push(['🥗',veg]);if(day.weight)r.push(['⚖',(+day.weight).toFixed(1)]);
  if(!r.length)r.push(['🍽','아직']);return r.map(f).join('')}
function html190(day,withW){const pre=window.goalChips190?window.goalChips190(day):'';
  return `<div class="c190" data-k190="${day.date}">${pre}${sleepLine(day)}${mealLine(day)}${withW?weightLine(day):''}${sumRows(day)}</div>`}
window.html190=html190;
function homeDay(){const mo=window.md159off?window.md159off():0;return mo?dayOf(dateKey(-mo)):today()}
function busy(box){const a=document.activeElement;return a&&box.contains(a)&&(a.tagName==='INPUT')}
function fillHome(){const box=$('meal141');if(!box||busy(box))return;const day=homeDay();if(sync190(day))save(day.date);box.innerHTML=html190(day,true);
  try{const row=box.closest('[data-hid="meal141"]')&&box.closest('[data-hid="meal141"]').querySelector('.ptitle .row');if(row&&!row.querySelector('[data-rv190]')){const ed=row.querySelector('[data-goedit]');(ed||row.lastElementChild).insertAdjacentHTML(ed?'afterend':'beforebegin','<a class="small rv190" href="#body" data-rv190="1" title="돌아보기 → 몸 기록">📈 돌아보기</a>')}}catch(e){}}
renderHome=(function(prev){return function(){const r=prev.apply(this,arguments);try{fillHome()}catch(e){console.error(e)}return r}})(renderHome);   // w141 fill141(IIFE 안)이 그린 #meal141을 덮어씀
function fillLog(){const box=$('foodList');if(!box||busy(box))return;const day=curDay();if(sync190(day))save(day.date);box.innerHTML=html190(day,false);box.removeAttribute('data-drop')}
renderLog=(function(prev){return function(){const r=prev.apply(this,arguments);try{fillLog()}catch(e){console.error(e)}return r}})(renderLog);
function redraw(){try{fillHome()}catch(e){}try{fillLog()}catch(e){}}

// ---------- 오늘 한 일: 끼니 줄 ----------
homeLog98=(function(prev){return function(){const r=prev.apply(this,arguments);try{
  const ul=$('homeLog');if(!ul||curView()!=='home')return r;const day=curDay(),L=meals(day);if(!L.length)return r;const m=map190(false);
  const lis=L.map(x=>{const g=x.g||[],sc=g.reduce((s,t)=>s+(t==='alc'&&x.lk257?0:pts(m,t)),0),nm=(MEALS.find(z=>z[0]===x.m)||[])[1];
    return {t:x.t||'',h:`<li class="ft98 ml190l"><span class="num muted">${esc(x.t||'')}</span><span class="mk ${isBad(x)?'bad':'good'}">${isBad(x)?'▼':'🍽'}</span><span>${esc(nm)} ${TAGS_ALL.filter(t=>g.includes(t[0])).map(t=>t[1]+' '+t[2]).join(' · ')||'기록'}</span><span class="num muted tiny">몸 ${sc>0?'+'+sc:sc<0?'−'+Math.abs(sc):'0'}</span><span class="tiny muted" style="text-align:center">식사</span></li>`}});
  if(!ul.querySelector('li')||ul.querySelector('.empty'))ul.innerHTML='';
  lis.forEach(x=>{const rows=[...ul.querySelectorAll(':scope>li:not(.more98)')];const at=rows.find(li=>{const t=((li.querySelector('.num')||{}).textContent||'').trim();return /^\d{1,2}:\d{2}$/.test(t)&&tk68({t})<tk68({t:x.t})});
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
  if(b.dataset.m190a){const id=b.dataset.m190a;if(E190.m===id&&!E190.id&&E190.k===k){E190.m=null}else{Object.assign(E190,{te:0,k,id:null,m:id,g:[],t:k===dateKey()?stamp():'',mn:menu190(k,id)})}redraw();return}
  if(b.dataset.m190e){const x=(day.ml190||[]).find(y=>y.id===b.dataset.m190e);if(!x)return;if(E190.id===x.id){E190.m=null;E190.id=null}else Object.assign(E190,{k,id:x.id,m:x.m,g:(x.g||[]).slice(),t:x.t||'',mn:x.mn!=null?x.mn:menu190(k,x.m)});redraw();return}
  if(b.dataset.m190t){const t=b.dataset.m190t,g=E190.g,i=g.indexOf(t);if(i>=0)g.splice(i,1);else{g.push(t);if(t==='good'){const j=g.indexOf('norm');if(j>=0)g.splice(j,1)}if(t==='norm'){const j=g.indexOf('good');if(j>=0)g.splice(j,1)}}
    const ed=b.closest('.ed190'),tm=ed&&ed.querySelector('[data-m190tm]');if(tm)E190.t=tm.value;const mi=ed&&ed.querySelector('[data-mn190]');if(mi)E190.mn=mi.value;redraw();return}
  if(b.dataset.m190c){E190.te=0;E190.m=null;E190.id=null;redraw();return}
  if(b.dataset.m190x){const id=E190.id,ms=E190.m,gone=(day.ml190||[]).find(y=>y.id===id);E190.m=null;E190.id=null;try{calSync190(k,ms,null,false)}catch(x){}withOff(k,()=>{const d=dayOf(k);d.ml190=(d.ml190||[]).filter(y=>y.id!==id);sync190(d,true)});toast('끼니 기록을 지웠어요');try{if(window.alcMeal257&&gone)alcMeal257(k,gone,null)}catch(x){console.error(x)}return}
  if(b.dataset.m190ok){const ed=b.closest('.ed190'),tm=ed&&ed.querySelector('[data-m190tm]');if(tm)E190.t=tm.value;const mi=ed&&ed.querySelector('[data-mn190]');if(mi)E190.mn=mi.value.trim();
    if(!E190.g.length){toast('먹은 것을 하나 이상 골라요');return}
    const S=Object.assign({},E190),m=map190(true);E190.te=0;const sc=S.g.reduce((s,t)=>s+pts(m,t),0);E190.m=null;E190.id=null;
    const prevX=S.id?JSON.parse(JSON.stringify((dayOf(k).ml190||[]).find(y=>y.id===S.id)||null)):null;
    withOff(k,()=>{const d=dayOf(k);if(!Array.isArray(d.ml190))d.ml190=[];sync190(d,true);
      if(S.id){const x=d.ml190.find(y=>y.id===S.id);if(x){x.g=S.g.slice();x.t=S.t||'';x.mn=S.mn||''}}else d.ml190.push({id:uid(),m:S.m,t:S.t||'',g:S.g.slice(),mn:S.mn||''});sync190(d,true)});
    try{calSync190(k,S.m,S.mn,true,S.t)}catch(x){console.error(x)}
    try{if(window.alcMeal257){const d2=dayOf(k),nowX=S.id?(d2.ml190||[]).find(y=>y.id===S.id):(d2.ml190||[])[(d2.ml190||[]).length-1];alcMeal257(k,prevX,nowX)}}catch(x){console.error(x)}   // v13.198: 술 태그 ↔ 술 카드(w252)
    C.mlHint190=(+C.mlHint190||0)+1;save('config');
    try{fxPop(sc>0?'+'+sc:sc<0?'−'+Math.abs(sc):'✓',sc<0?'var(--bad)':'var(--good)')}catch(x){}return}
},true);
function mt0(){if(!Array.isArray(C.mt190)||!C.mt190.length)C.mt190=T0.map(t=>({id:t[0],e:t[1],n:t[2],s:t[3]||'',b:['bad','over','carb','alc'].includes(t[0])?1:0}));return C.mt190}
function teSet(id,k,v){const L=mt0(),x=L.find(y=>y.id===id);if(!x)return;
  if(k==='e'){const e=Array.from(String(v).trim()).slice(0,2).join('');x.e=e||'🏷'}
  else if(k==='n'){const n=String(v).trim().slice(0,10);if(!n)return;x.n=n;const f=map190(false)[id];if(f&&!BUILT.includes(id))f.name=n+' 식사'}
  else if(k==='b'){x.b=x.b?0:1}
  else if(k==='p'){const p=Math.max(-99,Math.min(99,Math.round(+v)||0)),f=map190(true)[id];x.p=p;if(f)f.points=p}
  rebuild();save('config')}
addEventListener('click',e=>{const T=e.target,b=T&&T.closest&&T.closest('[data-te190]');if(!b||!b.closest('.ed190'))return;
  e.preventDefault();e.stopPropagation();const w=b.dataset.te190,row=b.closest('[data-ter]'),id=row&&row.dataset.ter;
  if(w==='open'){E190.te=1;redraw();return}
  if(w==='done'){E190.te=0;rebuild();redraw();return}
  if(w==='b'){teSet(id,'b');redraw();return}
  if(w==='x'){const L=mt0(),x=L.find(y=>y.id===id);if(!x)return;if(L.filter(y=>!y.del).length<=1){toast('태그는 하나는 남겨야 해요');return}
    x.del=1;rebuild();save('config');
    try{toastAct(`'${x.n}' 태그를 지웠어요 — 옛 기록은 그대로`,'되돌리기',()=>{x.del=0;rebuild();save('config');redraw()})}catch(er){}redraw();return}
  if(w==='add'){const L=mt0();L.push({id:'u'+Date.now().toString(36),e:'🏷',n:'새 태그',s:'',b:0,p:0});rebuild();map190(true);save('config');redraw();
    setTimeout(()=>{const r=[...document.querySelectorAll('.te190 [data-ter] input.n')].pop();if(r){r.focus();r.select()}},50);return}
  if(w==='reset'){delete C.mt190;rebuild();save('config');redraw();return}
},true);
addEventListener('change',e=>{const t=e.target,k=t&&t.matches&&t.matches('[data-te190]')&&t.closest('.ed190')?t.dataset.te190:null;if(!k||!'enp'.includes(k)||k.length!==1)return;
  const row=t.closest('[data-ter]');if(row){e.stopPropagation();teSet(row.dataset.ter,k,t.value)}},true);
addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.matches&&e.target.matches('.te190 input')){e.preventDefault();e.target.blur()}},true);
addEventListener('change',e=>{const t=e.target;if(t&&t.matches&&t.matches('[data-m190tm]'))E190.t=t.value},true);
addEventListener('input',e=>{const t=e.target;if(t&&t.matches&&t.matches('[data-mn190]'))E190.mn=t.value},true);
// 몸무게 숫자 칸에서 Enter = 기록 (form 제출 길은 w141 그대로)

/* ---- v13.74: 메뉴 고르기 — 식전·메인·사이드·식후 + 🔍 찾기 + ✎ 정리 (홈 끼니 칸 · 캘린더 끼니 창 · 빈 시간 식사 추가 창이 같이 씀) ----
   C.mc190 = [{id,n,items:[...]}] (사용자 편집). '최근' = 식단표·끼니에 적었지만 어느 칸에도 없는 메뉴(w188 favs188). */
const MC0=[{id:'pre',n:'식전',items:['냉동채소','두유','낫또순두부']},{id:'main',n:'메인',items:['잡곡밥','된장찌개','알리오 올리오']},{id:'side',n:'사이드',items:['삶은 계란','두부조림','콩나물무침']},{id:'post',n:'식후',items:['두유']}];
function mc(){if(!Array.isArray(C.mc190)||!C.mc190.length){C.mc190=JSON.parse(JSON.stringify(MC0))}return C.mc190}
const PK={cat:null,q:'',ed:0,key:''};
const SPL=/\s*[\/,·]\s*/,parts=v=>String(v||'').split(SPL).map(x=>x.trim()).filter(Boolean);
/* v13.170: 수량 — 메뉴 글자 뒤에 ' ×2'를 붙여 저장(기록용, 점수와 무관). 1은 표시 안 함. 메뉴 이름을 비교·세는 코드는 qb190(이름)을 쓸 것 */
const QRE=/\s*×\s*(\d{1,2})$/,GRE=/\s*×\s*(\d{1,4}(?:\.\d)?)\s*g$/i,qb190=x=>String(x||'').replace(GRE,'').replace(QRE,'').trim(),qn190=x=>{const m=QRE.exec(String(x||''));return m?Math.max(1,+m[1]):1},qj190=(b,q)=>q>1?b+' ×'+q:b;
/* v13.179: 중량 — 같은 자리에 ' ×50g'(개수 ×n과 둘 중 하나). qg190(x)=그램(없으면 0) · qjg190(이름,g) · 이름만 필요하면 qb190(수량·중량 둘 다 뺌) */
const qg190=x=>{const m=GRE.exec(String(x||''));return m?Math.max(0,+m[1]):0},qjg190=(b,g)=>g>0?b+' ×'+(Math.round(g*10)/10)+'g':b,gfmt190=g=>g>=1000?(Math.round(g/100)/10)+'kg':(Math.round(g*10)/10)+'g';
window.qb190=qb190;window.qn190=qn190;window.qg190=qg190;window.gfmt190=gfmt190;
let UC={t:0,m:{}};function usage190(){const n=Date.now();if(n-UC.t<4000)return UC.m;const m={};Object.values(DAYS).forEach(d=>(Array.isArray(d.ml190)?d.ml190:[]).forEach(x=>parts(x.mn).forEach(y=>{const b=qb190(y);m[b]=(m[b]||0)+1})));UC={t:n,m};return m}
function recent(){const all=new Set(mc().flatMap(c=>c.items));const hid=new Set(Array.isArray(C.mh190)?C.mh190:[]);let f=[];try{f=typeof favs188==='function'?favs188(30):[]}catch(e){}
  Object.values(DAYS).forEach(d=>(Array.isArray(d.ml190)?d.ml190:[]).forEach(x=>parts(x.mn).forEach(y=>{y=qb190(y);if(!f.includes(y))f.push(y)})));return f.filter(x=>!all.has(x)&&!hid.has(x)).slice(0,24)}
/* v13.228: 메뉴 이름 바꾸기·'최근' 메뉴 지우기 — 후보 목록(C.mc190)은 늘 바뀜, 지난 기록(날 ml190 mn·C.ms190 칸·식단표 C.meal80.menu)은 past일 때만. 지운 '최근'은 C.mh190에 이름을 적어 숨김(기록은 그대로) */
function hide190(x){if(!Array.isArray(C.mh190))C.mh190=[];if(!C.mh190.includes(x))C.mh190.push(x);if(C.mh190.length>200)C.mh190=C.mh190.slice(-200)}
function unhide190(x){if(Array.isArray(C.mh190)&&C.mh190.includes(x))C.mh190=C.mh190.filter(y=>y!==x)}
function renStr190(v,o,n){let ch=0;const L=String(v||'').split(SPL).map(x=>x.trim()).filter(Boolean).map(x=>{const b=qb190(x);if(b===o){ch=1;return n+x.slice(b.length)}return x});return {s:L.join(' / '),ch}}
function ren190(o,n,past,curKey,cat){n=String(n||'').trim().slice(0,30);if(!n||n===o||/[\/,·]/.test(n))return -1;
  const inList=mc().some(c=>c.items.includes(o));
  mc().forEach(c=>{c.items=c.items.map(y=>y===o?n:y).filter((y,i,a)=>a.indexOf(y)===i)});
  if(!inList){const c=mc().find(z=>z.id===cat);if(c&&!c.items.includes(n))c.items.push(n)}
  hide190(o);unhide190(n);let cnt=0;
  const slot=(k)=>{const m=(C.ms190||{})[k];if(!m)return;Object.keys(m).forEach(sid=>{if(!Array.isArray(m[sid]))return;m[sid]=m[sid].map(it=>{const b=qb190(it);return b===o?n+String(it).trim().slice(b.length):it})})};
  if(past){
    Object.keys(C.ms190||{}).forEach(slot);
    Object.keys(DAYS).forEach(k=>{const d=DAYS[k];if(!d||!Array.isArray(d.ml190))return;let ch=0;d.ml190.forEach(x=>{if(!x||!x.mn)return;const r=renStr190(x.mn,o,n);if(r.ch){x.mn=r.s;ch=1;cnt++}});if(ch)save(k)});
    const mm=C.meal80&&C.meal80.menu;if(mm)Object.keys(mm).forEach(k=>Object.keys(mm[k]||{}).forEach(s=>{const r=renStr190(mm[k][s],o,n);if(r.ch){mm[k][s]=r.s;cnt++}}));
  }else if(curKey)slot(curKey);
  return cnt}
/* v13.99: 끼니 메뉴를 구역(식전·메인·사이드·식후)별로 — 끼니마다 `C.ms190[날짜_끼니]={구역id:[메뉴…]}`(이 끼니만의 자리, 같은 메뉴를 두 구역에 둘 수 있음). 메뉴 글자 칸(m80mi·m188in·mn190i)은 숨기고 '식전 / 메뉴 / …' 한 줄 글로 계속 맞춰 둠 → 캘린더 📝·식단표·기록은 옛 그대로 */
function mkey(id){try{if(id==='mn190i')return (E190.k||'')+'_'+(E190.m||'');if(id==='m80mi'){const t=TASKS[(sheetCtx||{}).m80i];if(t)return (t.md80||t.due)+'_'+(t.ms80||'l')}
  if(id==='m188in'){const x=(sheetCtx||{}).m188;if(x)return x.k+'_'+x.s}}catch(e){}return 'tmp'}
function secsOf(key,val){const cat=mc(),have=parts(val),out=cat.map(c=>({id:c.id,n:c.n,items:[]})),etc={id:'etc',n:'기타',items:[]},mp=(C.ms190||{})[key],seen=new Set();
  if(mp&&typeof mp==='object')out.concat([etc]).forEach(s=>{(Array.isArray(mp[s.id])?mp[s.id]:[]).forEach(x=>{if(have.includes(x)&&!s.items.includes(x)){s.items.push(x);seen.add(x)}})});
  have.forEach(x=>{if(seen.has(x))return;const ci=cat.findIndex(c=>c.items.includes(qb190(x)));(ci>=0?out[ci]:etc).items.push(x)});
  return etc.items.length?out.concat([etc]):out}
function mpCommit190(id,secs){const key=mkey(id),mp={};secs.forEach(s=>{if(s.items.length)mp[s.id]=s.items.slice()});
  if(!C.ms190||typeof C.ms190!=='object')C.ms190={};if(Object.keys(mp).length)C.ms190[key]=mp;else delete C.ms190[key];
  const ks=Object.keys(C.ms190);if(ks.length>240)ks.sort().slice(0,ks.length-200).forEach(k=>delete C.ms190[k]);
  return [...new Set(secs.flatMap(s=>s.items))].join(' / ')}
function picker190(id,val){const key=mkey(id);if(PK.key!==key){PK.key=key;PK.cat=null;PK.q='';PK.ed=0;PK.qe=null;PK.tg=null;
    /* v13.256: 간식(_s) 칸은 아직 메뉴가 없으면 식전 메뉴가 기본으로 펼쳐짐(사용자 12/29 '간식은 보통 식전 메뉴를 먹음'). ✓로 닫으면 그 끼니 동안은 접힌 채 */
    if(/_s$/.test(key)&&!parts(val).length&&mc().some(c=>c.id==='pre'))PK.cat='pre'}
  const secs=secsOf(key,val),C0=mc(),open=PK.cat,q=PK.q.trim().toLowerCase(),esb=s=>esc(s);
  /* v13.120: 메인만 보이고 식전·사이드·식후(메뉴 안 적은 구역)는 한 줄 `＋ 식전 ＋ 사이드 ＋ 식후` 칩으로 접음 — 누르면 그 구역만 펼쳐 바로 입력(`data-pkc`), 적은 구역은 늘 펼침 */
  const fold=secs.some(z=>z.id==='main')?secs.filter(z=>z.id!=='main'&&z.id!=='etc'&&!z.items.length&&open!==z.id):[];
  const foldRow=fold.length?`<div class="fold190">${fold.map(z=>`<button type="button" class="add" data-pkc="${z.id}" data-pks="${z.id}">＋ ${esb(z.n)}</button>`).join('')}</div>`:'';
  const rows=secs.filter(z=>!fold.includes(z)).map(s=>{const o=open===s.id;
    const cs=s.items.map(x=>{const b=qb190(x),q=qn190(x),g=qg190(x),op=PK.qe===s.id+'|'+x;return `<span class="c${q>1||g?' q':''}${op?' qo':''}" data-pkr="${s.id}" data-pkv="${esb(x)}"><i class="h" aria-hidden="true">⠿</i><span class="nm" data-qo="1">${esb(b)}${q>1&&!op?` <b class="qx">×${q}</b>`:''}${g&&!op?` <b class="qx">×${esb(gfmt190(g))}</b>`:''}</span>${op?`<span class="st190${g?' g':''}"><button type="button" data-qu="1" class="un" aria-label="${g?'개수로 바꾸기':'중량(g)으로 바꾸기'}" title="${g?'개수로':'g(중량)으로'}">${g?'g':'개'}</button><button type="button" data-qm="1" aria-label="${esb(b)} 줄이기">−</button>${g?`<input type="number" class="gi190" data-gi="1" inputmode="decimal" min="1" max="9999" step="1" value="${g}" aria-label="${esb(b)} 중량(그램)"><span class="gu">g</span>`:`<em>${q}</em>`}<button type="button" data-qp="1" aria-label="${esb(b)} 늘리기">＋</button><button type="button" data-qd="1" aria-label="수량 정하기 끝">✓</button></span>`:''}<button type="button" data-pkd="1" aria-label="${esb(b)} 빼기">×</button></span>`}).join('');
    const tail=s.id==='etc'?'':o?`<span class="in190"><input type="search" data-pkq="1" value="${esb(PK.q)}" placeholder="🔍 이름 · 새로 등록" autocomplete="off" enterkeyhint="done"><button type="button" data-pkc="" aria-label="입력 닫기">✓</button></span>`:`<button type="button" class="add" data-pkc="${s.id}">＋ 추가</button>`;
    return `<div class="sec190${o?' open':''}" data-pks="${s.id}"><div class="sn">${esb(s.n)}</div><div class="cs">${cs}${tail}</div></div>`}).join('')+foldRow;
  const inMeal=(sid,x)=>{const s=secs.find(z=>z.id===sid);return !!(s&&s.items.some(y=>qb190(y)===x))};
  let pi='';
  if(open&&open!=='etc'){const oc=C0.find(c=>c.id===open)||{items:[],n:''};
    const chip=(x,sid,note)=>`<button type="button" class="${inMeal(sid,x)?'on':''}${PK.ed?' ed':''}" data-pki="${esb(x)}" data-sec="${sid}" aria-pressed="${inMeal(sid,x)}">${inMeal(sid,x)?'✓ ':''}${PK.ed?'🗑 ':''}${esb(x)}${note?` <small>${esb(note)}</small>`:''}</button>`;
    const U=usage190(),tagOf=x=>C0.filter(c=>c.id!==open&&c.items.includes(x)).map(c=>c.n).join('·');
    const sorted=oc.items.map((x,i)=>[x,i]).sort((a,b)=>(U[b[0]]||0)-(U[a[0]]||0)||a[1]-b[1]).map(z=>z[0]);
    let items=sorted.filter(x=>!q||x.toLowerCase().includes(q)).map(x=>PK.tg===x?'':chip(x,open,tagOf(x)));
    if(PK.tg&&(oc.items.includes(PK.tg)||recent().includes(PK.tg)))items.unshift(`<span class="tg190" data-tg190="${esb(PK.tg)}"><b>${esb(PK.tg)}</b><button type="button" data-rn190="1" aria-pressed="${PK.rn===PK.tg}">✏ 이름 바꾸기</button>${PK.rn===PK.tg?`<span class="rn190"><input type="text" data-rni190="1" maxlength="30" value="${esb(PK.tg)}" aria-label="새 이름" autocomplete="off"><button type="button" data-rno190="past" title="지난 끼니 기록·식단표의 같은 이름도 바꿔요">지난 기록도 같이</button><button type="button" data-rno190="new" title="후보 목록과 지금 열린 끼니만 바꿔요">앞으로만</button></span>`:''}${C0.map(c=>`<button type="button" data-tgc="${c.id}" aria-pressed="${c.items.includes(PK.tg)}">${c.items.includes(PK.tg)?'✓ ':''}${esb(c.n)}</button>`).join('')}<button type="button" class="del" data-tgd="1">🗑 모두에서 지우기</button><button type="button" data-tgx="1" aria-label="닫기">✓</button></span>`);
    if(q){const names=[];C0.forEach(c=>{if(c.id===open)return;c.items.forEach(x=>{if(x.toLowerCase().includes(q)&&!oc.items.includes(x)&&!names.find(z=>z[0]===x))names.push([x,c.n])})});
      recent().forEach(x=>{if(x.toLowerCase().includes(q)&&!names.find(z=>z[0]===x))names.push([x,'최근'])});
      names.forEach(([x,cn])=>items.push(`<button type="button" class="add" data-pkn="${esb(x)}">＋ ${esb(x)} <small>${esb(cn)}에 있음 · ${esb(oc.n)}에도 등록</small></button>`));
      const exact=C0.some(c=>c.items.some(x=>x.toLowerCase()===q))||recent().some(x=>x.toLowerCase()===q);
      if(!exact)items.push(`<button type="button" class="add" data-pka="1">＋ '${esb(PK.q.trim())}' 새로 등록 → ${esb(oc.n)}</button>`)}
    else recent().slice(0,8).forEach(x=>items.push(chip(x,open,'최근')));
    pi=`<div class="pil"><span class="tiny muted">${esb(oc.n)} 메뉴 · 자주 먹는 순 · 작은 글씨 = 같이 쓰는 코스</span><button type="button" data-pke="1" aria-pressed="${!!PK.ed}" title="이 구역 목록에서 메뉴 빼기">✎</button></div><div class="pi">${items.join('')||'<span class="tiny muted">비었어요 · 위 칸에 이름을 적어 등록해요</span>'}</div>`}
  else if(!secs.some(s=>s.items.length)){const f=[];C0.forEach(c=>c.items.forEach(x=>{if(!f.find(z=>z[0]===x))f.push([x,c.id])}));
    pi=`<div class="pil"><span class="tiny muted">자주 먹는 메뉴</span></div><div class="pi">${f.slice(0,8).map(([x,sid])=>`<button type="button" data-pki="${esb(x)}" data-sec="${sid}" aria-pressed="false">${esb(x)}</button>`).join('')}</div>`}
  return `<div class="pk190${PK.ed?' ed':''}" data-pk190="${id}">${rows}${pi?`<div class="pif">${pi}</div>`:''}</div>`}
window.picker190=picker190;
function pkTarget(el){const w=el.closest('[data-pk190]');return w?{w,i:document.getElementById(w.dataset.pk190)}:{}}
function pkRepaint(w,i){const h=picker190(w.dataset.pk190,i?i.value:'');const t=document.createElement('div');t.innerHTML=h;const n=t.firstElementChild;w.replaceWith(n);
  const q=n.querySelector('[data-pkq]');if(q&&PK.focus){PK.focus=0;try{q.focus()}catch(e){}}return n}
function pkSet(i,v){if(!i)return;i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));if(i.id==='m80mi')i.dispatchEvent(new Event('change',{bubbles:true}))}
function pkSave(w,i,secs){const flat=mpCommit190(w.dataset.pk190,secs);pkSet(i,flat);try{save('config')}catch(e){}return pkRepaint(w,i)}
function pkCat(c){return (mc().find(z=>z.id===c)||{}).n||c}
function closeQ190(){if(!PK.qe)return;PK.qe=null;document.querySelectorAll('.pk190').forEach(w=>{try{pkRepaint(w,document.getElementById(w.dataset.pk190))}catch(x){}})}
addEventListener('keydown',e=>{const T=e.target;if(T&&T.matches&&T.matches('[data-rni190]')&&e.key==='Enter'){e.preventDefault();e.stopPropagation()}},true);   // v13.228: 이름 바꾸기 칸 Enter가 끼니 창을 제출하지 않게
addEventListener('click',e=>{if(!PK.qe)return;const T=e.target;if(T&&T.closest&&T.closest('.pk190 .c.qo'))return;closeQ190()},true);   // 수량 칸은 칩 밖을 누르면 닫힘(다른 칩·단추를 누른 그 동작은 그대로 이어짐)
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest||!T.closest('.pk190'))return;if(window.__pkdrag190){e.preventDefault();e.stopPropagation();return}
  const qo=T.closest('[data-qo]');if(qo&&!T.closest('button')){const c=qo.closest('[data-pkr]'),{w,i}=pkTarget(qo);if(c&&w){e.preventDefault();e.stopPropagation();const k=c.dataset.pkr+'|'+c.dataset.pkv;PK.qe=PK.qe===k?null:k;pkRepaint(w,i);return}}
  const b=T.closest('button');if(!b)return;e.preventDefault();e.stopPropagation();
  const {w,i}=pkTarget(b);if(!w)return;const val=i?i.value:'';
  if(b.dataset.pkc!=null){PK.cat=b.dataset.pkc||null;PK.tg=null;PK.q='';PK.ed=0;PK.focus=1;pkRepaint(w,i);return}
  if(b.dataset.pke){PK.ed=PK.ed?0:1;PK.tg=null;pkRepaint(w,i);return}
  if(b.dataset.tgc){const c=mc().find(z=>z.id===b.dataset.tgc),x=PK.tg;if(c&&x){const j=c.items.indexOf(x);if(j>=0)c.items.splice(j,1);else c.items.push(x);save('config')}pkRepaint(w,i);return}
  if(b.dataset.rn190){PK.rn=PK.rn===PK.tg?null:PK.tg;pkRepaint(w,i);const ri=w.parentNode&&document.querySelector('.pk190 [data-rni190]');if(ri){try{ri.focus();ri.select()}catch(x){}}return}
  if(b.dataset.rno190){const x=PK.tg,ri=w.querySelector('[data-rni190]'),nv=ri?ri.value:'',past=b.dataset.rno190==='past';
    if(!x||!ri)return;const nn=String(nv).trim();if(!nn){toast('새 이름을 적어 주세요');return}if(nn===x){PK.rn=null;pkRepaint(w,i);return}if(/[\/,·]/.test(nn)){toast('이름에 / , · 는 쓸 수 없어요(메뉴를 나누는 글자예요)');return}
    const cnt=ren190(x,nn,past,mkey(w.dataset.pk190),PK.cat);if(cnt<0)return;
    if(i){const r=renStr190(i.value,x,nn);if(r.ch)pkSet(i,r.s)}
    PK.tg=nn;PK.rn=null;try{save('config')}catch(e){}pkRepaint(w,i);toast(`'${x}' → '${nn}'로 바꿨어요${past?` · 지난 기록 ${cnt}곳도 같이`:' · 지난 기록은 그대로'}`);return}
  if(b.dataset.tgd){const x=PK.tg;mc().forEach(c=>{c.items=c.items.filter(y=>y!==x)});hide190(x);PK.rn=null;PK.tg=null;save('config');pkRepaint(w,i);toast(`'${x}'를 모든 코스 목록에서 지웠어요(기록은 그대로)`);return}
  if(b.dataset.qd){PK.qe=null;pkRepaint(w,i);return}
  if(b.dataset.tgx){PK.tg=null;pkRepaint(w,i);return}
  if(b.dataset.qu){const sp=b.closest('[data-pkr]'),secs=secsOf(mkey(w.dataset.pk190),val),s=secs.find(z=>z.id===sp.dataset.pkr),old=sp.dataset.pkv;   // 개 ↔ g 바꾸기(g로 바꾸면 100g에서 시작)
    if(s){const j=s.items.indexOf(old);if(j>=0){const nv=qg190(old)?qb190(old):qjg190(qb190(old),100);s.items[j]=nv;PK.qe=s.id+'|'+nv}}pkSave(w,i,secs);return}
  if(b.dataset.qm||b.dataset.qp){const sp=b.closest('[data-pkr]'),secs=secsOf(mkey(w.dataset.pk190),val),s=secs.find(z=>z.id===sp.dataset.pkr),old=sp.dataset.pkv;
    if(s&&qg190(old)){const j=s.items.indexOf(old);if(j>=0){const g=Math.min(9999,Math.max(1,qg190(old)+(b.dataset.qp?10:-10))),nv=qjg190(qb190(old),g);s.items[j]=nv;PK.qe=s.id+'|'+nv}pkSave(w,i,secs);return}
    if(s){const j=s.items.indexOf(old);if(j>=0){const q=Math.min(99,Math.max(1,qn190(old)+(b.dataset.qp?1:-1))),nv=qj190(qb190(old),q);s.items[j]=nv;PK.qe=s.id+'|'+nv}}pkSave(w,i,secs);return}
  if(b.dataset.pkd){const sp=b.closest('[data-pkr]'),secs=secsOf(mkey(w.dataset.pk190),val),s=secs.find(z=>z.id===sp.dataset.pkr);if(s)s.items=s.items.filter(y=>y!==sp.dataset.pkv);pkSave(w,i,secs);return}
  if(b.dataset.pki!=null){const x=b.dataset.pki,sid=b.dataset.sec||PK.cat;
    if(PK.ed&&PK.cat){PK.tg=x;PK.rn=null;pkRepaint(w,i);return}
    PK.tg=null;PK.q='';PK.focus=1;const secs=secsOf(mkey(w.dataset.pk190),val),s=secs.find(z=>z.id===sid);   // v13.238: 칩을 골라도(엔터 포함) 찾기 칸을 비우고 포커스 유지 → 바로 다음 메뉴
    if(s){const j=s.items.findIndex(y=>qb190(y)===x);if(j>=0)s.items.splice(j,1);else s.items.push(x)}
    else{const c=mc().find(z=>z.id===sid);if(c)secs.push({id:sid,n:c.n,items:[x]})}
    pkSave(w,i,secs);return}
  if(b.dataset.pkn!=null||b.dataset.pka){const x=(b.dataset.pkn!=null?b.dataset.pkn:PK.q.trim()).slice(0,30);if(!x||!PK.cat)return;const c=mc().find(z=>z.id===PK.cat);if(c&&!c.items.includes(x))c.items.push(x);unhide190(x);
    const secs=secsOf(mkey(w.dataset.pk190),val);let s=secs.find(z=>z.id===PK.cat);if(!s){s={id:PK.cat,n:pkCat(PK.cat),items:[]};secs.push(s)}if(!s.items.includes(x))s.items.push(x);
    PK.q='';PK.focus=1;PK.tg=x;pkSave(w,i,secs);toast(`'${x}' → ${pkCat(PK.cat)} · 다른 코스에도 쓰려면 아래 꼬리표를 켜요`);return}
},true);
addEventListener('change',e=>{const T=e.target;if(!T||!T.matches||!T.matches('.pk190 [data-gi]'))return;e.stopPropagation();   // g 직접 입력 — 칸을 벗어나면(또는 Enter) 저장
  const sp=T.closest('[data-pkr]'),{w,i}=pkTarget(T);if(!sp||!w)return;const secs=secsOf(mkey(w.dataset.pk190),i?i.value:''),s=secs.find(z=>z.id===sp.dataset.pkr),old=sp.dataset.pkv;
  if(s){const j=s.items.indexOf(old);if(j>=0){const g=Math.min(9999,Math.max(1,Math.round((parseFloat(T.value)||0)*10)/10||qg190(old)||100)),nv=qjg190(qb190(old),g);s.items[j]=nv;PK.qe=s.id+'|'+nv}}pkSave(w,i,secs)},true);
addEventListener('keydown',e=>{const T=e.target;if(e.key==='Enter'&&T&&T.matches&&T.matches('.pk190 [data-gi]')){e.preventDefault();T.blur()}},true);
// 칩을 끌어 다른 구역에 놓기(마우스는 칩 아무 데나·터치는 ⠿ 손잡이) — 이 끼니만 바뀜
let DR=null;
function drOff(){document.querySelectorAll('.pk190 .sec190.drop,.pk190 .fold190 .drop').forEach(r=>r.classList.remove('drop'))}
function rowAt(x,y){const el=document.elementFromPoint(x,y);return el&&el.closest?el.closest('.pk190 .sec190,.pk190 .fold190 [data-pks]'):null}   // 접힌 구역 칩에도 놓을 수 있음
addEventListener('pointerdown',e=>{const c=e.target&&e.target.closest?e.target.closest('.pk190 .c[data-pkr]'):null;if(!c||e.target.closest('[data-pkd]')||(e.pointerType==='mouse'&&e.button>0))return;
  if(e.pointerType!=='mouse'&&!e.target.closest('.h'))return;DR={c,x:e.clientX,y:e.clientY,on:0,src:c.dataset.pkr,v:c.dataset.pkv,g:null}},true);
addEventListener('pointermove',e=>{if(!DR)return;
  if(!DR.on){if(Math.hypot(e.clientX-DR.x,e.clientY-DR.y)<6)return;DR.on=1;window.__pkdrag190=1;const g=DR.c.cloneNode(true);g.classList.add('ghost');g.style.cssText='position:fixed;z-index:9999;pointer-events:none;left:0;top:0;margin:0';document.body.appendChild(g);DR.g=g;DR.c.classList.add('dr')}
  DR.g.style.transform=`translate(${e.clientX-20}px,${e.clientY-16}px) rotate(-3deg)`;drOff();const r=rowAt(e.clientX,e.clientY);if(r&&r.dataset.pks!==DR.src)r.classList.add('drop');e.preventDefault()},true);
function drEnd(e,ok){if(!DR)return;const d=DR;DR=null;if(!d.on)return;drOff();if(d.g)d.g.remove();d.c.classList.remove('dr');setTimeout(()=>{window.__pkdrag190=0},60);
  const r=ok?rowAt(e.clientX,e.clientY):null;if(!r||r.dataset.pks===d.src)return;const {w,i}=pkTarget(d.c);if(!w)return;
  const secs=secsOf(mkey(w.dataset.pk190),i?i.value:''),from=secs.find(z=>z.id===d.src),to=secs.find(z=>z.id===r.dataset.pks);if(!from||!to)return;
  from.items=from.items.filter(y=>y!==d.v);if(!to.items.includes(d.v))to.items.push(d.v);pkSave(w,i,secs);toast(`'${d.v}' → ${to.n}`)}
addEventListener('pointerup',e=>drEnd(e,true),true);addEventListener('pointercancel',e=>drEnd(e,false),true);
// 찾기 칸 글자를 칠 때 칸(<input>) 자체를 다시 만들면 한글 조합(IME)이 끊김 → 칸은 그대로 두고 아래 칩 목록(.pif)만 바꿈
function pkRepaintKeep(w,i){const t=document.createElement('div');t.innerHTML=picker190(w.dataset.pk190,i?i.value:'');const n=t.firstElementChild,pf=w.querySelector('.pif'),npf=n&&n.querySelector('.pif');
  if(!n||!pf||!npf||!w.querySelector('[data-pkq]'))return pkRepaint(w,i);pf.replaceWith(npf);return w}
addEventListener('input',e=>{const T=e.target;if(!T||!T.matches||!T.matches('.pk190 [data-pkq]'))return;e.stopPropagation();PK.q=T.value;const {w,i}=pkTarget(T);if(!w)return;pkRepaintKeep(w,i)},true);
addEventListener('compositionend',e=>{const T=e.target;if(!T||!T.matches||!T.matches('.pk190 [data-pkq]'))return;PK.q=T.value;const {w,i}=pkTarget(T);if(w)pkRepaintKeep(w,i)},true);
addEventListener('keydown',e=>{const T=e.target;if(e.key!=='Enter'||e.isComposing||!T||!T.matches||!T.matches('.pk190 [data-pkq]'))return;e.preventDefault();e.stopPropagation();const w=T.closest('.pk190'),a=w&&(w.querySelector('.pif [data-pka]')||w.querySelector('.pif [data-pkn]')||w.querySelector('.pif [data-pki]'));if(a&&a.dataset.pki!=null&&a.classList.contains('on')){PK.q='';PK.focus=1;const {i}=pkTarget(T);pkRepaint(w,i);return}if(a)a.click()},true);   // v13.238: 이미 고른 메뉴를 엔터 치면 빼지 않고 칸만 비움
// 캘린더 끼니 창·빈 시간 식사 추가 창: w188 자주 먹는 메뉴 칩(.m188f)을 이 고르기로 바꿈
function swap190(){try{['m80mi','m188in'].forEach(id=>{const i=document.getElementById(id);if(!i)return;const old=document.querySelector('#sheetC .m188f');
  if(document.querySelector(`#sheetC .pk190[data-pk190="${id}"]`)){if(old)old.remove();return}
  PK.ed=0;PK.cat=null;PK.q='';const h=picker190(id,i.value);if(old)old.outerHTML=h;else{const l=i.closest('label')||i;l.insertAdjacentHTML('afterend',h)}})}catch(e){console.error(e)}}
openSheet=(function(prev){return function(){const r=prev.apply(this,arguments);swap190();setTimeout(swap190,0);return r}})(openSheet);
if(typeof mealItem80==='function')mealItem80=(function(prev){return function(){const r=prev.apply(this,arguments);swap190();return r}})(mealItem80);
// 먹었어요 ✓ 한 식사 블록도 시간표에서 끌어 옮김(그날 그 끼니 시각만 — 평소 시각 mt80은 그대로). 끝낸 칩 끌기(done105)는 기록(entry)이 있어야 해서 식사 블록은 여기서 직접 처리
dndEnd=(function(prev){return function(x,y){
  try{if(DND&&DND.kind==='done105'){const t=TASKS[DND.id],drop=DND.drop;
    if(t&&t.ml80&&drop&&drop.type==='time'&&typeof d105==='function'&&drop.date===d105(DND.el)){dndAbort();const tm=fmt80(drop.min);t.time=tm;saveTask(t);toast(`${t.title} · ${tm}로 옮겼어요 (평소 시각은 그대로)`);render();return}}}catch(e){console.error(e)}
  return prev.apply(this,arguments)}})(dndEnd);
})();
