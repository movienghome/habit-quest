/* ================= v13.72 (w191): 몸 기록 강화 2단계 — 🎯 이번 주 몸 목표판 (사용자 12/4 밤 미리보기 previews/몸목표-1~6 "좋아")
   주(월~일)마다 다섯 줄: 🥗 채소 n번 · 🍔 나쁜 식사 n번까지 · 🛏 h시간 넘게 잔 날 · 🚶 움직인 날(● 걷기·산책 / ★ 운동) · ⚖ 잰 날 + 주 평균 목표.
   목표 숫자 = C.bg190 {veg:7,bad:3,slH:7,slD:4,mv:4,ex:2,wd:5,wdl:0.3} (✎ 창에서 고침). 주 평균 목표 = 지난주 평균 − wdl (그 주에 처음 정해지면 day.wg190에 고정 —
   월요일에 정한 숫자가 주중에 안 흔들리게. 월요일 날짜 문서에 {k:주, t:목표}).
   보상 = 기록(applyEntry kind 'bg190', e.bg190='주|줄') — syncWeek 맨 바깥 감쌈: 채우면 그날 기록 하나, 기록을 지워 못 채우게 되면 되돌림(unapplyEntry).
     채소·잠·움직임 +15G · 운동 ex일 덤 +10G · 잰 날 +10G · 나쁜 식사(그 주가 끝난 뒤 지켰으면) +15G · 주 평균 목표(주 끝) +20G · 다섯 줄 다 = 🎁 주간 상자 +60G·구슬 3.
   '주 끝'에 받는 줄은 다음 주 첫 기록 때 지난주 일요일 문서에 붙음.
   홈: 식사·몸무게 칸 맨 위 칩 한 줄(`goalChips190`, w190이 부름) → 누르면 그 자리에 판 펼침. 돌아보기 → 몸 기록 맨 위: 판 + 지난 4주. */
(function(){
const DEF={veg:7,bad:3,slH:7,slD:4,mv:4,ex:2,wd:5,wdl:0.3};
const G=()=>Object.assign({},DEF,(C.bg190&&typeof C.bg190==='object')?C.bg190:{});
const RW={veg:15,sleep:15,move:15,ex:10,wd:10,bad:15,wavg:20,box:60};
const MV=/걷기|걸음|산책|운동|러닝|달리기|조깅|요가|헬스|수영|자전거|근력|유산소|스트레칭|등산|필라테스|클라이밍|홈트/;
const EX=/운동|러닝|달리기|조깅|요가|헬스|수영|자전거|근력|유산소|필라테스|클라이밍|홈트|등산/;
function wkStart(k){const d=new Date(toUTC(k)).getUTCDay();return addDays(k,-((d+6)%7))}
window.wkStart190=wkStart;
const days7=s=>Array.from({length:7},(_,i)=>addDays(s,i));
function moveKind(day){let w=0,x=0;(day.entries||[]).forEach(e=>{if(e.type==='bad'||!(e.kind==='act'||e.kind==='task'||e.kind==='routine'))return;
  const a=e.aid?C.actions.find(y=>y.id===e.aid):null,n=((a&&a.name)||'')+' '+(e.name||'');if(!MV.test(n))return;if(EX.test(n))x=1;else w=1});return x?'x':w?'w':''}
// v13.130: 술 카드(b1·이름에 술/음주…)를 그날 기록했거나 🛏 창 '술 마심'이 넣은 것도 나쁜 식사 1번 — 같은 날 나쁨 태그 끼니가 이미 있으면 같은 술자리로 보고 더하지 않음(max)
const ALC191=/술|음주|과음|혼술|맥주|소주|와인|막걸리/;
function alcDay191(day){return (day.entries||[]).some(e=>e&&e.type==='bad'&&(e.aid==='b1'||ALC191.test(String(e.name||'')+' '+String(e.opt||''))))}
window.alcDay191=alcDay191;
function badOf(day){const n=badOf0(day);return alcDay191(day)?Math.max(n,1):n}
function badOf0(day){if(window.meals190&&Array.isArray(day.ml190)&&day.ml190.length){const m=map190(false),b=day.ml190b||{};let n=window.badMeals190(day);(window.BADT190||['bad','over','carb','alc']).forEach(t=>{if(m[t])n+=+(b[m[t].id]||0)});const bd=C.food.find(f=>f.id==='bad');if(bd)n+=+(b.bad||0);return n}
  return C.food.filter(f=>(+f.points||0)<0).reduce((s,f)=>s+(+((day.food||{})[f.id]||0)),0)}
function vegOf(day){const m=window.map190?map190(false):{},f=m.veg||C.food.find(x=>/채소/.test(x.name||''));return f?+((day.food||{})[f.id]||0):0}
function slOK(day,h){const s=day.sl102;if(!s||!s.b||!s.w||!window.slMin102)return null;const m=slMin102(s);return m==null?null:m>=h*60-5}
function wAvg(ks){const v=ks.map(k=>(DAYS[k]||{}).weight).filter(x=>x);return v.length?v.reduce((a,b)=>a+(+b),0)/v.length:null}
function wTarget(s){const g=G(),d=DAYS[s];if(d&&d.wg190&&d.wg190.k===s&&d.wg190.t)return +d.wg190.t;const p=wAvg(days7(addDays(s,-7)));return p?Math.round((p-g.wdl)*10)/10:null}
function state(s,upto){const g=G(),ks=days7(s),last=upto||dateKey(),done=last>ks[6];const D=ks.map(k=>k<=last?DAYS[k]:null);
  const veg=D.reduce((a,d)=>a+(d?vegOf(d):0),0),bad=D.reduce((a,d)=>a+(d?badOf(d):0),0);
  const sl=D.map(d=>d?slOK(d,g.slH):null),slN=sl.filter(x=>x===true).length;
  const mv=D.map(d=>d?moveKind(d):''),mvN=mv.filter(Boolean).length,exN=mv.filter(x=>x==='x').length;
  const wd=D.map(d=>!!(d&&d.weight)),wdN=wd.filter(Boolean).length,wa=wAvg(ks.filter(k=>k<=last)),wt=wTarget(s),pa=wAvg(days7(addDays(s,-7)));
  const r={s,ks,done,last,g,veg,bad,sl,slN,mv,mvN,exN,wd,wdN,wa,wt,pa,
    ok:{veg:veg>=g.veg,sleep:slN>=g.slD,move:mvN>=g.mv,ex:exN>=g.ex,wd:wdN>=g.wd,bad:done&&bad<=g.bad,wavg:done&&wa!=null&&wt!=null&&wa<=wt+0.001},
    over:{bad:bad>g.bad}};
  r.rows=['veg','bad','sleep','move','weight'];r.rowOK={veg:r.ok.veg,bad:r.ok.bad,sleep:r.ok.sleep,move:r.ok.move,weight:r.ok.wd&&r.ok.wavg};
  r.n=r.rows.filter(x=>r.rowOK[x]).length;r.ok.box=r.n===5;return r}
window.bgState190=state;window.badOf191=badOf;window.slOK191=slOK;   // v13.194: w250 기록 보기 창이 읽음
// ---------- 보상 ----------
const NM={veg:'🥗 채소',sleep:'🛏 잠',move:'🚶 움직인 날',ex:'★ 운동 덤',wd:'⚖ 잰 날',bad:'🍔 나쁜 식사 지킴',wavg:'⚖ 주 평균 목표',box:'🎁 주간 상자'};
function findE(key){for(const k of Object.keys(DAYS)){const d=DAYS[k];const e=(d.entries||[]).find(x=>x.kind==='bg190'&&x.bg190===key);if(e)return {k,e}}return null}
function reward(s,day,touched){if(C.bg190off)return;if(!C.bg190from||s<C.bg190from)return;/* 목표판이 생기기 전 주는 보상 없음 */const st=state(s);
  Object.keys(RW).forEach(row=>{const key=s+'|'+row,has=findE(key),met=st.ok[row];
    if(met&&!has){const tgt=(row==='bad'||row==='wavg'||(row==='box'&&st.done))?dayOf(st.ks[6]):day;
      const e={kind:'bg190',type:'good',bg190:key,name:'🎯 이번 주 몸 목표 · '+NM[row],xp:0,gold:RW[row]};
      if(row==='box'){e.xp=30;const j=(C.jars||[])[0];if(j){Object.assign(e,marbleFromLink(j.id));e.mn=3}}
      applyEntry(tgt,e);touched.add(tgt.date);
      if(row==='box')later(()=>popup('주간 상자','🎁',`이번 주 몸 목표 다섯 줄을 다 채웠어요<br>+${RW.box}G · XP +30 · 구슬 3개`,'몸 목표'));
      else if(tgt===day)try{toast(`🎯 ${NM[row]} 목표 채움 +${RW[row]}G`)}catch(x){}}
    else if(!met&&has&&!(row==='bad'||row==='wavg')){unapplyEntry(DAYS[has.k],has.e);touched.add(has.k)}})}
syncWeek=(function(prev){return function(day,touched){const r=prev.apply(this,arguments);try{const s=wkStart(day.date);if(!C.bg190from){C.bg190from=wkStart(dateKey());save('config')}
  if(!DAYS[s]||!(DAYS[s].wg190&&DAYS[s].wg190.k===s)){const t=wTarget(s);if(t){dayOf(s).wg190={k:s,t};touched.add(s)}}
  reward(s,day,touched);const p=addDays(s,-7);if(day.date>=s)reward(p,day,touched)}catch(e){console.error(e)}return r}})(syncWeek);

// ---------- 그리기 ----------
const f1=v=>(+v).toFixed(1);
const segN=(n,on,bad)=>`<div class="seg191">${Array.from({length:Math.max(1,n)},(_,i)=>`<i class="${i<on?(bad?'bad':'on'):''}"></i>`).join('')}${on>n?`<i class="over"></i>`:''}</div>`;
const segP=p=>`<div class="seg191"><i class="on" style="flex:${Math.max(0,Math.min(100,p))}"></i><i style="flex:${100-Math.max(0,Math.min(100,p))}"></i></div>`;
function dots(st,arr,kind){const W='월화수목금토일';return `<span class="dd191">${st.ks.map((k,i)=>{const v=arr[i];let c='f';if(k<=st.last){if(kind==='mv')c=v==='x'?'s':v==='w'?'y':'n';else if(kind==='bad')c=v>0?'x':'y';else c=v===true?'y':v===false?'n':'n'}return `<span class="${c}" title="${fmtD(k)}">${W[i]}</span>`}).join('')}</span>`}
function wNow(st){return st.wa!=null?f1(st.wa):'—'}
function rowsOf(st,full){const g=st.g,rw=(row,txt)=>full?`<span class="rw191${st.ok[row]?' ok':''}">${st.ok[row]?'✓ ':''}${txt||'+'+RW[row]+'G'}</span>`:'';
  const badDays=st.ks.map(k=>k<=st.last&&DAYS[k]?badOf(DAYS[k]):0);
  const R=[
   ['🥗','채소',`${st.veg}/${g.veg}번`,segN(g.veg,Math.min(st.veg,g.veg)),rw('veg'),''],
   ['🍔','나쁜 식사',`${st.bad}번 · ${g.bad}번까지`,segN(g.bad,st.bad,true),full?`<span class="rw191${st.ok.bad?' ok':''}">${st.ok.bad?'✓ +'+RW.bad+'G':st.over.bad?'넘었어요':'지키는 중'}</span>`:'',full?dots(st,badDays,'bad'):''],
   ['🛏',`${g.slH}시간+ 잠`,`${st.slN}/${g.slD}일`,segN(g.slD,Math.min(st.slN,g.slD)),rw('sleep'),full?dots(st,st.sl,'sl'):''],
   ['🚶','움직인 날 <small>● 걷기 ★ 운동</small>',`${st.mvN}/${g.mv}일${st.exN?` · ★${st.exN}`:''}`,segN(g.mv,Math.min(st.mvN,g.mv)),rw('move'),full?dots(st,st.mv,'mv'):''],
   ['⚖',`주 평균 ${wNow(st)}${st.wt!=null?` <small>· 목표 ${f1(st.wt)} 이하${st.wa!=null&&st.wa<=st.wt+0.001?' ✓ 안쪽':''}</small>`:''}`,`잰 날 ${st.wdN}/${g.wd}`,st.pa!=null&&st.wt!=null&&st.wa!=null?segP((st.pa-st.wa)/Math.max(0.05,st.pa-st.wt)*100):segN(g.wd,Math.min(st.wdN,g.wd)),full?`<span class="rw191${st.ok.wd?' ok':''}">${st.ok.wd?'✓ ':''}잰 날 +${RW.wd}G</span>`:'',full?dots(st,st.wd.map(x=>x?true:null),'w'):'']];
  return R.map(([ic,nm,v,sg,r,d])=>`<div class="gr191"><span class="ic">${ic}</span><div class="mid"><div class="nm"><span>${nm}</span><span class="v">${v}</span></div>${sg}${d?`<div class="dl">${d}</div>`:''}</div>${r}</div>`).join('')}
function boxLine(st){const left=st.done?0:diffDays(st.ks[6],st.last)+1;return `<div class="wk191"><span class="box">🎁</span><span class="small"><b>주간 상자 ${st.n}/5</b> · 다 채우면 +${RW.box}G · 구슬 3${left?` <span class="muted tiny">· ${left}일 남음</span>`:''}</span><span class="pips">${[0,1,2,3,4].map(i=>`<b class="${i<st.n?'on':''}"></b>`).join('')}</span></div>`}
function tip(st){const g=st.g,left=st.done?0:diffDays(st.ks[6],st.last);const need=[];
  if(!st.ok.move&&g.mv-st.mvN<=left+1&&g.mv>st.mvN)need.push(`움직인 날 ${g.mv-st.mvN}일`);
  if(!st.ok.sleep&&g.slD-st.slN<=left+1&&g.slD>st.slN)need.push(`${g.slH}시간+ 잠 ${g.slD-st.slN}일`);
  if(!st.ok.veg&&g.veg>st.veg)need.push(`채소 ${g.veg-st.veg}번`);
  if(st.over.bad)return '나쁜 식사가 이번 주 목표를 넘었어요. 남은 날은 끼니마다 🙂 보통 이상만 지켜도 충분해요.';
  if(!need.length)return st.n>=4?'거의 다 왔어요. 이대로 일요일까지 이어 가요.':'';
  return `${need.slice(0,2).join(' · ')}만 더 채우면 돼요${left>0?` (남은 ${left+1}일)`:''}.`}
window.goalChips190=function(day){if(C.bg190off)return '';const st=state(wkStart(day.date),day.date),g=st.g,o=!!window.BG191open;
  const c=(ok,warn,txt,lab)=>`<span class="c191${ok?' ok':''}${warn?' warn':''}" aria-label="${lab}">${txt}</span>`;
  const chips=`<button type="button" class="gl191" data-bg191="1" aria-expanded="${o}" title="이번 주 몸 목표 — 눌러서 펼치기">`+
    c(st.ok.veg,0,`🥗 ${st.veg}/${g.veg}`,'채소')+c(st.ok.bad,st.over.bad,`🍔 ${st.bad}/${g.bad}`,'나쁜 식사')+c(st.ok.sleep,0,`🛏 ${st.slN}/${g.slD}`,'잠')+
    c(st.ok.move,0,`🚶 ${st.mvN}/${g.mv}`,'움직인 날')+c(st.ok.wd&&st.ok.wavg,0,`⚖ ${st.wt!=null?`평균 ${wNow(st)} · 목표 ≤${f1(st.wt)}${st.wa!=null&&st.wa<=st.wt+0.001&&!(st.ok.wd&&st.ok.wavg)?' ✓':''}`:'잰 날 '+st.wdN+'/'+g.wd}`,'몸무게: 이번 주 평균 / 이번 주 목표(이하)')+c(st.ok.box,0,`🎁 ${st.n}/5`,'주간 상자')+`</button>`;
  return `<div class="gc190">${chips}${o?`<div class="bd191">${rowsOf(st,false)}${boxLine(st)}${tip(st)?`<div class="tip191">💡 ${tip(st)}</div>`:''}<div class="tiny" style="text-align:right"><button type="button" class="linkbtn tiny" data-bg191e="1">✎ 목표 바꾸기</button></div></div>`:''}</div>`};   // v13.218: 홈에서 바로 목표 바꾸기
window.wkInfo190=function(day){const s=wkStart(day.date),t=wTarget(s);if(t==null)return null;
  const ks=days7(s).filter(k=>k<=day.date),a=wAvg(ks),b=day.weight?wAvg(ks.filter(k=>k!==day.date)):null;
  return {s,e:addDays(s,6),t,a,b,inn:a!=null&&a-t<=0.001,pa:wAvg(days7(addDays(s,-7))),n:ks.filter(k=>(DAYS[k]||{}).weight).length}};
window.wkLine190=function(day){const w=window.wkInfo190(day);if(!w||w.a==null)return '';return `주 평균 ${f1(w.a)} · 목표 ${f1(w.t)} 이하${w.inn?' ✓':''}`};
function boardPanel(){const k=dateKey(),s=wkStart(k),st=state(s,k);const past=[3,2,1].map(i=>{const p=addDays(s,-7*i),x=state(p,addDays(p,6));return `<div><span>${fmtD(p)} 주</span><b>${x.n===5?'✓ ':''}${x.n}/5</b></div>`}).join('')+`<div><span>이번 주</span><b>${st.n}/5</b></div>`;
  const t=tip(st);
  return `<div class="panel" id="bg191"><div class="ptitle"><h2>🎯 이번 주 몸 목표</h2><span class="tiny muted">${fmtD(s)} 월 ~ ${fmtD(addDays(s,6))} 일 · <button type="button" class="linkbtn tiny" data-bg191e="1">✎ 목표 바꾸기</button></span></div>
    <div class="bd191 full">${rowsOf(st,true)}</div>${boxLine(st)}${t?`<div class="tip191">💡 ${t}</div>`:''}<div class="hist191">${past}</div></div>`}
function renderBoard(){const v=document.querySelector('[data-view="body"]');if(!v||curView()!=='body'||C.bg190off)return;const h=boardPanel();let el=$('bg191');
  if(!el){const anchor=($('wStats')||{}).closest?$('wStats').closest('.panel'):null;if(anchor)anchor.insertAdjacentHTML('beforebegin',h);else v.insertAdjacentHTML('afterbegin',h)}
  else if(el.dataset.h!==h){el.outerHTML=h}el=$('bg191');if(el)el.dataset.h=h}
window.renderBoard191=renderBoard;
renderBody67=(function(prev){return function(){const r=prev.apply(this,arguments);try{renderBoard()}catch(e){console.error(e)}return r}})(typeof renderBody67==='function'?renderBody67:function(){});
// ---------- ✎ 목표 바꾸기 ----------
function editSheet(){const s0=wkStart(dateKey()),t0=wTarget(s0),pa0=wAvg(days7(addDays(s0,-7))),a0=wAvg(days7(s0).filter(k=>k<=dateKey())),g=G(),n=(k,l,st,mn,mx,u)=>`<label class="e191">${l}<input type="number" data-bg191k="${k}" value="${g[k]}" step="${st}" min="${mn}" max="${mx}"> <span class="muted small">${u}</span></label>`;
  openSheet(`<div class="sh"><h3>🎯 이번 주 몸 목표</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div>
  <div class="wk191t"><b>⚖ 이번 주 몸무게 목표</b> <span class="muted small">${fmtD(s0)} 월 ~ ${fmtD(addDays(s0,6))} 일</span>
    <label class="e191">주 평균 <input type="number" data-bg191w="1" step="0.1" min="30" max="250" inputmode="decimal" value="${t0!=null?f1(t0):''}"> <span class="small">kg 이하</span></label>
    <div class="tiny muted">지난주 평균 ${pa0!=null?f1(pa0)+'kg':'—'} · 이번 주 지금 ${a0!=null?f1(a0)+'kg':'—'}${a0!=null&&t0!=null?(a0<=t0+0.001?' · <b>목표 안쪽 ✓</b>':` · 목표까지 ${f1(a0-t0)}kg`):''}</div></div>
  <div class="eg191">${n('veg','🥗 채소','1',0,40,'번 / 주')}${n('bad','🍔 나쁜 식사','1',0,21,'번까지 / 주')}${n('slH','🛏 잠','0.5',4,10,'시간 넘게')}${n('slD','　그런 날','1',0,7,'일 / 주')}${n('mv','🚶 움직인 날','1',0,7,'일 / 주')}${n('ex','　★ 운동 덤','1',0,7,'일 넘으면 +10G')}${n('wd','⚖ 잰 날','1',0,7,'일 / 주')}${n('wdl','⚖ 다음 주부터','0.1',0,2,'kg 지난주 평균보다 낮게')}</div>
  <p class="tiny muted">이번 주 몸무게 목표는 위 칸에서 바로 고쳐요. 다음 주부터는 월요일에 '지난주 평균 − 아래 숫자'로 자동으로 정해져요. 움직인 날 = 걷기·산책(●)이나 운동(★) 카드를 적은 날.</p>
  <div class="row" style="justify-content:space-between"><button type="button" class="linkbtn tiny" data-bg191off="1">${C.bg190off?'목표판 다시 켜기':'목표판 끄기'}</button><button type="button" class="btn" data-bg191s="1">저장</button></div>`)}
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;
  if(window.gs250&&window.gs250(e))return;   // v13.194: 🍔·🛏 칩·줄 → 기록 창(w250)
  const a=T.closest('[data-bg191]');if(a){e.preventDefault();e.stopPropagation();window.BG191open=!window.BG191open;render();return}
  if(T.closest('[data-bg191e]')){e.preventDefault();e.stopPropagation();editSheet();return}
  if(T.closest('[data-bg191off]')){e.preventDefault();C.bg190off=C.bg190off?0:1;save('config');closeSheet();render();try{renderBoard()}catch(x){}return}
  if(T.closest('[data-bg191s]')){e.preventDefault();const o=Object.assign({},G());document.querySelectorAll('[data-bg191k]').forEach(i=>{const v=parseFloat(i.value);if(isFinite(v)&&v>=0)o[i.dataset.bg191k]=v});C.bg190=o;save('config');{const wi=document.querySelector('[data-bg191w]'),v=wi&&parseFloat(wi.value),s0=wkStart(dateKey());if(v>=30&&v<=250&&Math.abs(v-(wTarget(s0)||0))>0.01){dayOf(s0).wg190={k:s0,t:Math.round(v*10)/10};save(s0)}}closeSheet();render();try{renderBoard()}catch(x){}toast('🎯 몸 목표를 바꿨어요');return}},true);
})();
