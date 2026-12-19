/* ================= v13.194 (w250): 🍔 나쁜 식사 · 🛏 잠 칩을 누르면 언제 무엇이었는지 기록·통계 창 (사용자 12/16, 🔮 구슬 통계 방식) =================
   홈 몸 목표 칩 줄(`goalChips190`)의 🍔·🛏 칩과, 펼친 판·돌아보기 판(`.gr191`)의 🍔·🛏 줄을 누르면 창이 뜸(다른 칩은 전과 같이 판 펼치기).
   🍔 창 = 이번 주·30일 개수 · 태그별·끼니별·요일별 · 최근 14일 막대 · 날짜별 기록(시각·끼니·메뉴·태그, 술 카드·옛 기록은 따로 표시).
   🛏 창 = 평균 잔 시간·취침·기상 시각 · 목표 달성 일수 · 최근 14일 막대 · 날짜별 기록(잠든→일어난·시간·🍺·🌙·몸 상한·수면 점수). 점수·저장은 안 건드림(읽기만). */
(function(){
const md=d=>d.slice(5).replace('-','/');
const wd=d=>'일월화수목금토'[new Date(d+'T12:00:00').getDay()];
const MEALN={b:'아침',l:'점심',s:'간식',d:'저녁',n:'야식'},MO=['b','l','s','d','n'];
const TG0=[['good','😊','좋음'],['norm','🙂','보통'],['bad','😖','나쁨'],['over','😣','과식'],['carb','🍚','고탄수'],['alc','🍺','술'],['veg','🥗','채소'],['pro','🍗','단백질']];
function tagInfo(id){const L=Array.isArray(C.mt190)&&C.mt190.length?C.mt190.find(x=>x&&x.id===id):null;if(L)return [L.e||'🏷',L.n||id];const t=TG0.find(x=>x[0]===id);return t?[t[1],t[2]]:['🏷',id]}
const badIds=()=>(window.BADT190&&window.BADT190.length?window.BADT190:['bad','over','carb','alc']);
const kpi=a=>`<div class="jk247">${a.map(([n,l])=>`<div><b class="num">${n}</b><span>${l}</span></div>`).join('')}</div>`;
const bars=(arr,today,fmt)=>{const mx=Math.max(1,...arr.map(x=>x[1]));return `<div class="jc247">${arr.map(([d,n])=>`<div class="jcol247${d===today?' on':''}"><span class="num tiny">${n?fmt(n):''}</span><i style="height:${Math.round(n/mx*44)+(n?3:1)}px"></i><span class="tiny muted">${+d.slice(8)}</span></div>`).join('')}</div>`};
const hm=m=>m==null?'—':`${Math.floor(m/60)}시간${m%60?' '+m%60+'분':''}`;
const clock=m=>{m=((Math.round(m)%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const tmin=s=>{const m=/^(\d{1,2}):(\d{2})$/.exec(s||'');return m?(+m[1])*60+(+m[2]):null};
const keys=()=>Object.keys(DAYS).filter(k=>/^\d{4}-\d\d-\d\d$/.test(k)&&DAYS[k]).sort();

/* ---------- 🍔 나쁜 식사 ---------- */
function badRows(k){const day=DAYS[k],bi=badIds(),rows=[];
  (Array.isArray(day.ml190)?day.ml190:[]).filter(x=>x&&x.m&&(x.g||[]).some(t=>bi.includes(t))).forEach(x=>rows.push({m:x.m,t:x.t||'',g:(x.g||[]).filter(t=>bi.includes(t)),mn:String(x.mn||'')}));
  rows.sort((a,b)=>MO.indexOf(a.m)-MO.indexOf(b.m)||String(a.t).localeCompare(String(b.t)));
  const n=window.badOf191?window.badOf191(day):rows.length;return {rows,n,extra:Math.max(0,n-rows.length)}}
function sheetBad(){const today=dateKey(),G=window.bgState190?window.bgState190(window.wkStart190?window.wkStart190(today):weekStart(today),today):null;
  const ks=keys(),days=[],byTag={},byMeal={},byWd=[0,0,0,0,0,0,0];let tot30=0,d30=0,eat30=0;const from30=addDays(today,-29);
  ks.forEach(k=>{const r=badRows(k);if(r.n>0)days.push([k,r]);if(k>=from30&&k<=today){tot30+=r.n;if(r.n)d30++;if(Array.isArray(DAYS[k].ml190)&&DAYS[k].ml190.length)eat30++}
    if(k>=addDays(today,-55)&&r.n){byWd[new Date(k+'T12:00:00').getDay()]+=r.n;r.rows.forEach(x=>{byMeal[x.m]=(byMeal[x.m]||0)+1;x.g.forEach(t=>{byTag[t]=(byTag[t]||0)+1})})}});
  let h=`<div class="sh"><h3>🍔 나쁜 식사 기록</h3><button type="button" class="linkbtn tiny" data-bg191e="1">✎ 목표 바꾸기</button><button class="x" data-sheet="close" aria-label="닫기">×</button></div><div class="js247">`;
  if(!days.length){openSheet(h+'<p class="help">아직 나쁜 식사로 적은 기록이 없어요. 끼니에서 😣 과식 · 🍚 고탄수 · 🍺 술 · 😖 나쁨을 고르면 여기 모여요.</p></div>');return}
  h+=kpi([[G?G.bad:'—','이번 주 (목표 '+(G?G.g.bad:'—')+'번까지)'],[tot30,'최근 30일'],[d30,'30일 중 나쁜 날'],[eat30?Math.round(d30/eat30*100)+'%':'—','끼니 기록한 날 중']]);
  h+=`<p class="tiny muted" style="margin:6px 0">처음 ${md(days[0][0])} · 마지막 ${md(days[days.length-1][0])} · 모두 ${days.reduce((s,x)=>s+x[1].n,0)}번 · ${days.length}일. 같은 날 술 카드와 술 끼니는 한 번으로 세요.</p>`;
  const r14=[];for(let i=13;i>=0;i--){const d=addDays(today,-i);r14.push([d,DAYS[d]?badRows(d).n:0])}
  h+=`<h4 class="jh247">최근 14일</h4>${bars(r14,today,n=>n)}`;
  const tg=Object.entries(byTag).sort((a,b)=>b[1]-a[1]);
  if(tg.length||Object.keys(byMeal).length)h+=`<h4 class="jh247">최근 8주 · 무엇이 · 언제</h4><div class="row" style="gap:5px;flex-wrap:wrap">${tg.map(([t,n])=>{const i=tagInfo(t);return `<span class="lgi">${i[0]} ${esc(i[1])} <b class="num">${n}</b></span>`}).join('')}${MO.filter(m=>byMeal[m]).map(m=>`<span class="lgi">${MEALN[m]} <b class="num">${byMeal[m]}</b></span>`).join('')}</div>
    <div class="row" style="gap:5px;flex-wrap:wrap;margin-top:5px">${[1,2,3,4,5,6,0].map(i=>`<span class="lgi">${'일월화수목금토'[i]} <b class="num">${byWd[i]}</b></span>`).join('')}</div>`;
  const SO=window.SORT250||'new',SL=[['new','최근순'],['old','오래된순'],['many','많은 순']];
  const dl=days.slice();dl.sort((x,y)=>SO==='old'?x[0].localeCompare(y[0]):SO==='many'?(y[1].n-x[1].n)||y[0].localeCompare(x[0]):y[0].localeCompare(x[0]));
  h+=`<h4 class="jh247">날짜별 기록 <span class="tiny muted">(${SO==='old'?'오래된 ':'최근 '}${Math.min(60,dl.length)}일)</span></h4><div class="row" style="gap:5px;margin:4px 0">${SL.map(([v,l])=>`<button class="chipbtn${SO===v?' on':''}" data-so250="${v}" aria-pressed="${SO===v}">${l}</button>`).join('')}</div>`+dl.slice(0,60).map(([k,r])=>`<div class="jdr247" style="grid-template-columns:70px 1fr"><span class="num">${md(k)} <span class="muted">${wd(k)}</span></span><span class="jdc247" style="flex-direction:column;gap:2px">${r.rows.map(x=>`<span>${x.t?`<span class="num">${esc(x.t)}</span> `:''}${MEALN[x.m]||''} ${x.g.map(t=>{const i=tagInfo(t);return i[0]+' '+esc(i[1])}).join(' · ')}${x.mn?` <span class="muted">· ${esc(x.mn)}</span>`:''}</span>`).join('')}${r.extra?`<span class="muted">${r.rows.length?'＋ ':''}${r.extra}번 — 술 카드나 옛 식사 기록(시각·메뉴 없음)</span>`:''}</span></div>`).join('');
  openSheet(h+'</div>')}

/* ---------- 🛏 잠 ---------- */
function slRows(){const o=[];keys().forEach(k=>{const s=DAYS[k].sl102;if(!s||!s.b||!s.w)return;const m=typeof slMin102==='function'?slMin102(s):null;if(m==null)return;o.push({k,b:s.b,w:s.w,m,dr:s.dr,ln:s.ln})});return o}
function sheetSleep(){const today=dateKey(),L=slRows(),g=(window.bgState190?window.bgState190(weekStart(today),today):null),H=g?g.g.slH:7;
  let h=`<div class="sh"><h3>🛏 잠 기록</h3><button type="button" class="linkbtn tiny" data-bg191e="1">✎ 목표 바꾸기</button><button class="x" data-sheet="close" aria-label="닫기">×</button></div><div class="js247">`;
  if(!L.length){openSheet(h+'<p class="help">아직 잠든·일어난 시각 기록이 없어요. 홈 🛏 칩이나 어젯밤 창에서 적으면 여기 모여요.</p></div>');return}
  const avg=(a,f)=>a.length?a.reduce((s,x)=>s+f(x),0)/a.length:null;
  const w7=L.filter(x=>x.k>addDays(today,-7)),w30=L.filter(x=>x.k>addDays(today,-30)),bed=a=>{const v=a.map(x=>{const t=tmin(x.b);return t==null?null:(t<720?t+1440:t)}).filter(x=>x!=null);return v.length?v.reduce((s,x)=>s+x,0)/v.length:null},wk=a=>{const v=a.map(x=>tmin(x.w)).filter(x=>x!=null);return v.length?v.reduce((s,x)=>s+x,0)/v.length:null};
  const ok=x=>x.m>=H*60-5,okN=w30.filter(ok).length;
  h+=kpi([[w7.length?hm(Math.round(avg(w7,x=>x.m))):'—','최근 7일 평균'],[w30.length?hm(Math.round(avg(w30,x=>x.m))):'—','최근 30일 평균'],[w30.length?okN+'/'+w30.length:'—',`30일 중 ${H}시간 이상`],[g?g.slN+'/'+g.g.slD:'—','이번 주 목표 날수']]);
  h+=`<p class="tiny muted" style="margin:6px 0">30일 평균 잠든 시각 <b class="num">${w30.length?clock(bed(w30)):'—'}</b> · 일어난 시각 <b class="num">${w30.length?clock(wk(w30)):'—'}</b> · 모두 ${L.length}일 기록 (처음 ${md(L[0].k)}). 「최근 7일」은 오늘까지 7일(오늘 포함)이에요.</p>`;
  const by={};L.forEach(x=>by[x.k]=x.m);const r14=[];for(let i=13;i>=0;i--){const d=addDays(today,-i);r14.push([d,by[d]||0])}
  h+=`<h4 class="jh247">최근 14일 잔 시간</h4>${bars(r14,today,m=>(m/60).toFixed(1))}`;
  h+=`<h4 class="jh247">날짜별 기록 <span class="tiny muted">(최근 ${Math.min(60,L.length)}일)</span></h4>`+L.slice().reverse().slice(0,60).map(x=>{const day=DAYS[x.k];let cap='';try{if(typeof cap102==='function'){const c=cap102(day);if(c&&c.cap<100)cap=` · 몸 최대 ${c.cap}`}}catch(e){}
    const sc=(day.entries||[]).filter(e=>e&&e.sl141).map(e=>`${esc(e.name||'')}${e.opt?' · '+esc(e.opt):''} ${e.cond?`몸 ${e.cond>0?'+':''}${e.cond}`:''}`).join(' / ');
    return `<div class="jdr247" style="grid-template-columns:70px 1fr"><span class="num">${md(x.k)} <span class="muted">${wd(x.k)}</span></span><span class="jdc247" style="flex-direction:column;gap:2px"><span><b class="num">${esc(x.b)} → ${esc(x.w)}</b> · ${hm(x.m)} ${ok(x)?'✓':'<span class="muted">✗ '+H+'시간 미만</span>'}${x.dr?' · 🍺 술':''}${x.ln?' · 🌙 늦은 야식':''}<span class="muted">${cap}</span></span>${sc?`<span class="tiny muted">${sc}</span>`:''}</span></div>`}).join('');
  openSheet(h+'</div>')}
document.addEventListener('click',e=>{const t=e.target&&e.target.closest&&e.target.closest('[data-so250]');if(!t)return;e.preventDefault();e.stopPropagation();
  window.SORT250=t.getAttribute('data-so250');const sc=t.closest('.js247'),y=sc?sc.scrollTop:0,par=sc&&sc.parentElement?sc.parentElement.scrollTop:0;
  try{sheetBad()}catch(x){console.error(x)}const n=document.querySelector('.js247');if(n){n.scrollTop=y;if(n.parentElement)n.parentElement.scrollTop=par}},true);
window.sheetBad250=sheetBad;window.sheetSleep250=sheetSleep;
window.gs250=function(e){const T=e.target;if(!T||!T.closest)return false;
  const c=T.closest('.c191[aria-label]'),r=T.closest('.gr191');let w=null;
  if(c){const a=c.getAttribute('aria-label');w=a==='나쁜 식사'?'bad':a==='잠'?'sl':null}
  else if(r){const ic=(r.querySelector('.ic')||{}).textContent||'';w=ic==='🍔'?'bad':ic==='🛏'?'sl':null}
  if(!w)return false;e.preventDefault();e.stopPropagation();try{w==='bad'?sheetBad():sheetSleep()}catch(x){console.error(x)}return true};
})();
