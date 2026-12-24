/* ================= v13.72 (w192): 몸 기록 강화 3단계 — 📈 먹기·잠·움직임·몸무게 추세 + 💡 요즘 흐름 조언 + 몸무게 목표 그 자리에서
   돌아보기 → ⚖ 몸 기록: 🎯 목표판(w191) 바로 밑 `#tr192` 칸. 7·30·90일 칩(ui.tr192) — 큰 숫자 · 그 앞 같은 기간 대비 ▲▼ · 주마다 막대 8주 + 흐름 점선 · '자세히'(하루하루).
   좋아지는지는 줄마다 방향이 다름(잠·움직임·좋은 식사=많을수록, 몸무게=내려갈수록). 조언은 규칙 몇 개 중 근거가 있는 것 1~2줄(tips192).
   몸무게 추세 칸 '목표' 칸 = 눌러서 그 자리에서 정함(C.weight.goal, 옛 편집 → 규칙과 같은 값) + 4주 속도로 도착 예상.
   옛 🍽 몸 종합 기록(v5x bodyAll67)은 이름을 '🗓 날짜별 몸 기록'으로, 식사 항목 카드 7장·요약 세 칸은 숨김(새 칸이 대신). */
(function(){
const f1=v=>(+v).toFixed(1);
const toMin=s=>{const r=/^(\d{1,2}):(\d{2})$/.exec(s||'');return r?(+r[1])*60+(+r[2]):null};
const fromMin=m=>{m=((Math.round(m)%1440)+1440)%1440;return pad(Math.floor(m/60))+':'+pad(m%60)};
const hmTxt=m=>`${Math.floor(m/60)}시간${Math.round(m%60)?' '+Math.round(m%60)+'분':''}`;
const MV=/걷기|걸음|산책|운동|러닝|달리기|조깅|요가|헬스|수영|자전거|근력|유산소|스트레칭|등산|필라테스|클라이밍|홈트/;
const EX=/운동|러닝|달리기|조깅|요가|헬스|수영|자전거|근력|유산소|필라테스|클라이밍|홈트|등산/;
function mvOf(d){let w=0,x=0;(d.entries||[]).forEach(e=>{if(e.type==='bad'||!(e.kind==='act'||e.kind==='task'||e.kind==='routine'))return;const a=e.aid?C.actions.find(y=>y.id===e.aid):null,n=((a&&a.name)||'')+' '+(e.name||'');if(!MV.test(n))return;if(EX.test(n))x=1;else w=1});return x?'x':w?'w':''}
function eatOf(d){const m=window.map190?map190(false):{},F=d.food||{},c=f=>f?+(F[f.id]||0):0;let G=0,B=0,meals=0;
  if(Array.isArray(d.ml190)&&d.ml190.length){const L=window.meals190(d);meals=L.length;B=L.filter(x=>(x.g||[]).some(t=>(window.BADT190||['bad','over','carb','alc']).includes(t))).length;G=meals-B}
  else{G=c(m.good)+c(m.norm);B=C.food.filter(f=>(+f.points||0)<0).reduce((s,f)=>s+c(f),0);meals=G+B}
  return {G,B,meals,veg:c(m.veg),pro:c(m.pro)>0?1:0,any:meals>0||c(m.veg)>0||c(m.pro)>0}}
function slOf(d){const s=d.sl102;if(!s||!s.b||!s.w)return null;const b=toMin(s.b),w=toMin(s.w);if(b==null||w==null)return null;const m=(w-b+1440)%1440;if(!m)return null;return {m,b:b<720?b+1440:b,w}}
const range=(end,n)=>Array.from({length:n},(_,i)=>addDays(end,-(n-1-i)));
const D=k=>DAYS[k]||null;
function stats(ks){let G=0,B=0,meals=0,veg=0,vegD=0,pro=0,eatD=0;const sl=[],mv={w:0,x:0,n:0};let rest=0,restMax=0,restAt='';
  ks.forEach(k=>{const d=D(k);if(d){const e=eatOf(d);if(e.any){eatD++;G+=e.G;B+=e.B;meals+=e.meals;veg+=e.veg;pro+=e.pro}const s=slOf(d);if(s)sl.push(s);const m=mvOf(d);if(m){mv.n++;mv[m]++;rest=0}else{rest++;if(rest>restMax){restMax=rest;restAt=k}}}else{rest++;if(rest>restMax){restMax=rest;restAt=k}}});
  const av=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
  const ws=ks.map(k=>(D(k)||{}).weight).filter(Boolean).map(Number);
  return {G,B,meals,veg,pro,eatD,ratio:G+B?G/(G+B):null,sl:av(sl.map(x=>x.m)),slB:av(sl.map(x=>x.b)),slW:av(sl.map(x=>x.w)),sl7:sl.filter(x=>x.m>=415).length,slLate:sl.filter(x=>x.b>=1440).length,slN:sl.length,
    mv,restMax,restAt,w:weightAvg7(ks[ks.length-1]),wN:ws.length}}
function weekly(fn){const s=window.wkStart190?wkStart190(dateKey()):dateKey();return Array.from({length:8},(_,i)=>{const a=addDays(s,-7*(7-i));return fn(range(addDays(a,6)<dateKey()?addDays(a,6):dateKey(),addDays(a,6)<dateKey()?7:diffDays(dateKey(),a)+1),a)})}
function slope(pts){const P=pts.filter(p=>p[1]!=null);if(P.length<3)return null;const n=P.length,mx=P.reduce((s,p)=>s+p[0],0)/n,my=P.reduce((s,p)=>s+p[1],0)/n;const den=P.reduce((s,p)=>s+(p[0]-mx)**2,0);return den?P.reduce((s,p)=>s+(p[0]-mx)*(p[1]-my),0)/den:null}
window.wSpeed192=function(){const k=dateKey(),pts=range(k,28).map((d,i)=>[i,(D(d)||{}).weight?+D(d).weight:null]);const s=slope(pts);return s==null?null:s*7};   // kg/주
function spark(vals,goal,lowGood,fmt){fmt=fmt||(v=>String(v));const V=vals.map(v=>v==null?null:+v),ok=V.filter(v=>v!=null);if(ok.length<1)return '<div class="tiny muted">기록이 더 쌓이면 그려져요</div>';
  const W=160,H=46,all=ok.concat(goal!=null?[goal]:[]);let mn=Math.min(...all),mx=Math.max(...all);if(mx-mn<1e-6){mn-=1;mx+=1}const r=mx-mn,bw=W/V.length,Y=v=>H-(5+(v-mn)/r*(H-12));
  let o='';V.forEach((v,i)=>{if(v==null)return;const y=Y(v),last=i===V.length-1;o+=`<rect x="${(i*bw+2).toFixed(1)}" y="${y.toFixed(1)}" width="${(bw-5).toFixed(1)}" height="${(H-y).toFixed(1)}" rx="2" class="${last?'now':''}"/>`});
  const s=slope(V.map((v,i)=>[i,v]));if(s!=null){const P=V.map((v,i)=>[i,v]).filter(p=>p[1]!=null),n=P.length,mxi=P.reduce((a,p)=>a+p[0],0)/n,my=P.reduce((a,p)=>a+p[1],0)/n,a=my-s*mxi;
    o+=`<line x1="${(bw/2).toFixed(1)}" y1="${Y(a).toFixed(1)}" x2="${((V.length-.5)*bw).toFixed(1)}" y2="${Y(a+s*(V.length-1)).toFixed(1)}" class="tr"/>`}
  if(goal!=null)o+=`<line x1="0" y1="${Y(goal).toFixed(1)}" x2="${W}" y2="${Y(goal).toFixed(1)}" class="gl"/>`;
  // v13.117: 막대 위에 값 · 목표 선 끝에 목표 값(막대 높이는 '최저~최고' 상대 높이라 바닥이 0이 아님 — 숫자로 정확한 자리를 보게)
  let lb='';V.forEach((v,i)=>{if(v==null)return;lb+=`<span class="vl216${i===V.length-1?' now':''}" style="left:${((i+.5)/V.length*100).toFixed(2)}%;top:${(12+Y(v)).toFixed(1)}px">${fmt(v)}</span>`});
  if(goal!=null)lb+=`<span class="gv216" style="top:${(12+Y(goal)).toFixed(1)}px">목표 ${fmt(goal)}</span>`;
  return `<div class="spw216"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" class="sp192" role="img" aria-label="주마다 막대 8주">${o}</svg>${lb}</div>`}
function dir(cur,prev,eps,lowGood){if(cur==null||prev==null)return ['→','비교할 앞 기록이 없어요',''];const d=cur-prev;if(Math.abs(d)<eps)return ['→','그대로',''];const good=lowGood?d<0:d>0;return [d>0?'▲':'▼',good?'좋아지는 중':'나빠지는 중',good?'good':'bad']}
function row(ic,nm,st,big,unit,dl,sub,bars,det){return `<div class="t192"><div class="h">${ic} ${nm}<span class="s ${st[2]}">${st[0]} ${st[1]}</span></div><div><div class="big">${big}<small>${unit}</small></div><div class="dl">${dl}</div><div class="sub">${sub}</div></div><div>${bars}<div class="wk"><span>8주 전</span><span>이번 주</span></div></div>${det?`<details><summary>자세히 · 하루하루</summary>${det}</details>`:''}</div>`}
function detail(ks){return '<div class="dt192">'+ks.slice().reverse().filter(k=>D(k)).slice(0,31).map(k=>{const d=D(k),e=eatOf(d),s=slOf(d),m=mvOf(d);
  const ml=Array.isArray(d.ml190)&&d.ml190.length?window.meals190(d).map(x=>({b:'아침',l:'점심',s:'간식',d:'저녁',n:'야식'})[x.m]+((x.g||[]).some(t=>(window.BADT190||['bad','over','carb','alc']).includes(t))?'▼':'')).join(' '):(e.any?`좋음 ${e.G} · 나쁨 ${e.B}`:'');
  return `<div class="r"><span class="num">${fmtD(k)} <span class="muted">${wdOf(k)}</span></span><span>${ml||'<span class="muted">-</span>'}${e.veg?' 🥗'+e.veg:''}</span><span class="num">${s?'🛏 '+hmTxt(s.m):''}</span><span>${m==='x'?'★':m==='w'?'●':''}</span><span class="num">${d.weight?(+d.weight).toFixed(1):''}</span></div>`}).join('')+'</div>'}
function tips(n){const k=dateKey(),out=[],ks=range(k,28);
  // ① 짧은 잠 → 다음 날 나쁜 식사
  let a=0,ab=0,o=0,ob=0;ks.forEach(x=>{const d=D(x),y=D(addDays(x,1));if(!d||!y||addDays(x,1)>k)return;const s=slOf(y);if(!s)return;const e=eatOf(y);if(!e.any)return;if(s.m<360){a++;ab+=e.B>0?1:0}else{o++;ob+=e.B>0?1:0}});
  if(a>=3&&o>=3){const p=ab/a,q=ob/o;if(p>=q*1.5&&ab>=2)out.push([3,`6시간 못 잔 날 나쁜 식사가 있던 날이 ${a}번 중 ${ab}번이었어요(잘 잔 날은 ${Math.round(q*100)}%). 잠을 먼저 챙기면 식사도 같이 좋아질 가능성이 커요.`])}
  // ② 움직인 날 vs 몸무게 다음 날 변화
  const cur=stats(range(k,n)),prev=stats(range(addDays(k,-n),n));
  if(cur.sl!=null&&prev.sl!=null&&prev.sl-cur.sl>=20)out.push([2,`잠이 앞 기간보다 하루 ${Math.round(prev.sl-cur.sl)}분 줄었어요${cur.slB!=null&&prev.slB!=null&&cur.slB-prev.slB>=15?` — 잠든 시각이 ${Math.round(cur.slB-prev.slB)}분 늦어진 탓이 커요`:''}. 이번 주는 잠 목표부터.`]);
  if(cur.ratio!=null&&prev.ratio!=null&&cur.ratio-prev.ratio>=0.08)out.push([1,`좋은 식사 비율이 ${Math.round(prev.ratio*100)}% → ${Math.round(cur.ratio*100)}%로 올랐어요. 지금 방식이 잘 맞고 있어요.`]);
  if(cur.ratio!=null&&prev.ratio!=null&&prev.ratio-cur.ratio>=0.08)out.push([2,`나쁜 식사가 늘었어요(좋은 식사 ${Math.round(prev.ratio*100)}% → ${Math.round(cur.ratio*100)}%). 어느 끼니에서 많은지 '자세히'에서 보면 고칠 곳이 보여요.`]);
  if(cur.restMax>=4)out.push([1,`${cur.restMax}일 동안 안 움직인 때가 있었어요(${fmtD(addDays(cur.restAt,-(cur.restMax-1)))}~${fmtD(cur.restAt)}). 짧은 산책 하나로도 흐름이 끊기지 않아요.`]);
  const sp=window.wSpeed192();if(sp!=null&&C.weight.goal&&cur.w!=null){const left=cur.w-C.weight.goal;if(left>0.2&&sp<-0.05)out.push([1,`몸무게는 4주 동안 주 ${f1(Math.abs(sp))}kg씩 내려가는 중이에요. 이 속도면 목표까지 약 ${Math.ceil(left/Math.abs(sp))}주예요.`]);
    else if(left>0.2&&sp>0.1)out.push([2,`최근 4주 몸무게 흐름이 주 ${f1(sp)}kg씩 올라가고 있어요. 하루 숫자보다 이번 주 평균을 목표 쪽으로 돌려 봐요.`])}
  return out.sort((x,y)=>y[0]-x[0]).slice(0,2).map(x=>x[1])}
window.tips192=tips;
function panel(){const n=ui.tr192||30,k=dateKey(),cur=stats(range(k,n)),prev=stats(range(addDays(k,-n),n)),pct=v=>v==null?'—':Math.round(v*100);
  const eatS=dir(cur.ratio,prev.ratio,0.03,false),slS=dir(cur.sl,prev.sl,10,false),mvS=dir(cur.mv.n/n,prev.mv.n/n,0.04,false),wPrev=weightAvg7(addDays(k,-n)),wS=dir(cur.w,wPrev,0.15,true);
  const wkE=weekly(ks=>{const s=stats(ks);return s.ratio==null?null:Math.round(s.ratio*100)}),wkS=weekly(ks=>{const s=stats(ks);return s.sl==null?null:Math.round(s.sl/6)/10}),wkM=weekly(ks=>stats(ks).mv.n),wkW=weekly(ks=>{const v=ks.map(x=>(D(x)||{}).weight).filter(Boolean).map(Number);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length*10)/10:null});
  const sp=window.wSpeed192(),goal=C.weight.goal?+C.weight.goal:null,left=goal!=null&&cur.w!=null?cur.w-goal:null;
  const eta=left!=null&&left>0.1&&sp!=null&&sp<-0.03?addDays(k,Math.ceil(left/Math.abs(sp)*7)):null;
  const tt=tips(n);
  const rows=[
    row('🍽','먹기',eatS,pct(cur.ratio),'% 좋은 식사',cur.ratio!=null&&prev.ratio!=null?`${eatS[0]} ${Math.abs(pct(cur.ratio)-pct(prev.ratio))}%p (앞 ${n}일 ${pct(prev.ratio)}%)`:`앞 ${n}일 기록 없음`,
      `채소 ${cur.eatD?f1(cur.veg/cur.eatD):'0'}번/일 · 단백질 ${cur.eatD?Math.round(cur.pro/cur.eatD*100):0}%의 날<br>나쁜 식사 ${cur.B}번${prev.eatD?`(앞 ${prev.B}번)`:''} · 적은 날 ${cur.eatD}/${n}일`,spark(wkE,null,false,v=>v+'%'),detail(range(k,n))),
    row('🛏','잠',slS,cur.sl!=null?f1(cur.sl/60):'—','시간 평균',cur.sl!=null&&prev.sl!=null?`${slS[0]} ${Math.abs(Math.round(cur.sl-prev.sl))}분 (앞 ${n}일 ${f1(prev.sl/60)}시간)`:`앞 ${n}일 기록 없음`,
      `잠든 시각 평균 <b>${cur.slB!=null?fromMin(cur.slB):'—'}</b> · 일어난 시각 <b>${cur.slW!=null?fromMin(cur.slW):'—'}</b>${cur.slB!=null&&prev.slB!=null&&Math.abs(cur.slB-prev.slB)>=10?` (잠든 시각 ${cur.slB>prev.slB?Math.round(cur.slB-prev.slB)+'분 늦어짐':Math.round(prev.slB-cur.slB)+'분 빨라짐'})`:''}<br>7시간 넘게 잔 날 ${cur.sl7}일 · 자정 넘긴 날 ${cur.slLate}일 · 적은 날 ${cur.slN}/${n}일`,spark(wkS,null,false,v=>f1(v)+'h'),''),
    row('🚶','움직임',mvS,cur.mv.n,`일 / ${n}일`,`${mvS[0]} ${cur.mv.n-prev.mv.n>=0?'+':''}${cur.mv.n-prev.mv.n}일 (앞 ${n}일 ${prev.mv.n}일)`,
      `● 걷기·산책 ${cur.mv.w}일 · ★ 운동 ${cur.mv.x}일<br>가장 길게 쉰 때: ${cur.restMax}일`,spark(wkM,null,false,v=>v+'일'),''),
    row('⚖','몸무게',wS,cur.w!=null?f1(cur.w):'—','kg 7일 평균',cur.w!=null&&wPrev!=null?`${wS[0]} ${f1(Math.abs(cur.w-wPrev))}kg (${n}일 전 ${f1(wPrev)})`:'비교할 앞 기록이 없어요',
      `${goal!=null?`목표 ${f1(goal)}kg${left!=null?(left>0?`까지 ${f1(left)}kg`:' 도착 ✓'):''}`:'<button type="button" class="linkbtn" data-wg192="1">🎯 목표 정하기</button>'}${sp!=null?` · 4주 속도 주 ${sp<0?'−':'+'}${f1(Math.abs(sp))}kg`:''}${eta?`<br>이대로면 <b>${eta.slice(0,4)!==k.slice(0,4)?eta.slice(0,4)+'년 ':''}${+eta.slice(5,7)}월 ${+eta.slice(8)<=10?'초':+eta.slice(8)<=20?'중순':'말'}</b> 도착`:''}`,spark(wkW,goal,true,v=>f1(v)),'')];
  return `<div class="panel" id="tr192"><div class="ptitle"><h2>📈 먹기 · 잠 · 움직임</h2><span class="row" style="gap:4px">${[7,30,90].map(x=>`<button type="button" class="chipbtn" data-tr192="${x}" aria-pressed="${n===x}">${x}일</button>`).join('')}</span></div>
    ${lg203([{k:'bar',c:'var(--accent)',t:'주마다 평균(8주)'},{k:'dash',c:'var(--muted)',t:'흐름 방향'},{k:'g',g:'▲▼',t:`앞 ${n}일과 비교`}])}<div class="tr192">${rows.join('')}</div>
    ${tt.length?`<div class="tip191"><b>💡 요즘 흐름</b> · ${tt.join(' ')}</div>`:''}</div>`}
function renderTr(){const v=document.querySelector('[data-view="body"]');if(!v||curView()!=='body')return;const h=panel();let el=$('tr192');
  if(!el){const b=$('bg191');if(b)b.insertAdjacentHTML('afterend',h);else{const a=$('wStats')&&$('wStats').closest('.panel');if(a)a.insertAdjacentHTML('beforebegin',h);else v.insertAdjacentHTML('afterbegin',h)}}
  else if(el.dataset.h!==h){const op=[...el.querySelectorAll('details')].map(d=>d.open);el.outerHTML=h;el=$('tr192');[...el.querySelectorAll('details')].forEach((d,i)=>{if(op[i])d.open=true})}
  el=$('tr192');if(el)el.dataset.h=h;
  const o=$('body67');if(o){const h2=o.querySelector('h2');if(h2&&!/날짜별/.test(h2.textContent))h2.textContent='🗓 날짜별 몸 기록';o.querySelectorAll('.bs67,.bfs67').forEach(e=>e.classList.add('hid192'))}}
renderBody67=(function(prev){return function(){const r=prev.apply(this,arguments);try{renderTr()}catch(e){console.error(e)}return r}})(renderBody67);
// 몸무게 추세 칸: 목표 = 그 자리에서
renderBody=(function(prev){return function(){const r=prev.apply(this,arguments);try{const st=$('wStats');if(st){const c=st.children[3];if(c){const v=c.lastElementChild||c;const g=C.weight.goal,sp=window.wSpeed192(),a=weightAvg7(dateKey());
  v.innerHTML=`<button type="button" class="linkbtn wg192${g?'':' wg276e'}" data-wg192="1">${g?f1(g)+' kg ✎':'🎯 정하기'}</button>${g&&a!=null?`<span class="tiny muted" style="display:block">${a-g>0.05?`남은 ${f1(a-g)}kg${sp!=null&&sp<-0.03?` · 약 ${Math.ceil((a-g)/Math.abs(sp))}주`:''}`:'도착 ✓'}</span>`:''}`}}}catch(e){console.error(e)}return r}})(renderBody);
function goalSheet(){const g=C.weight.goal||'',a=weightAvg7(dateKey());openSheet(`<div class="sh"><h3>🎯 목표 몸무게</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div>
  <label class="e191">목표 <input type="number" id="wg192i" step="0.1" min="30" max="250" inputmode="decimal" value="${g}"> <span class="muted small">kg${a!=null?` · 지금 7일 평균 ${f1(a)}kg`:''}</span></label>
  <p class="tiny muted">그래프에 목표선이 그어지고, 지금 속도로 언제쯤 닿을지 보여 줘요. 이번 주 목표는 '주 평균'(🎯 이번 주 몸 목표 ✎)으로 따로 정해요. 비우고 저장하면 목표를 지워요.</p>
  <div class="row" style="justify-content:flex-end"><button type="button" class="btn" data-wg192s="1">저장</button></div>`);setTimeout(()=>{try{$('wg192i').focus()}catch(e){}},50)}
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;
  const p=T.closest('[data-tr192]');if(p){e.preventDefault();e.stopPropagation();ui.tr192=+p.dataset.tr192;renderTr();return}
  if(T.closest('[data-wg192]')){e.preventDefault();e.stopPropagation();goalSheet();return}
  if(T.closest('[data-wg192s]')){e.preventDefault();const v=parseFloat($('wg192i').value);C.weight.goal=v>=30&&v<=250?Math.round(v*10)/10:null;save('config');closeSheet();try{renderBody();renderBody67()}catch(x){}render();toast(C.weight.goal?`🎯 목표 ${f1(C.weight.goal)}kg`:'목표를 지웠어요');return}},true);

/* ---------- 몸무게 추세 그래프 새로 그림: 기간 고르기 · 7일 평균 굵은 선+옅은 면 · 하루 점 · 목표선 · 마지막 값 ---------- */
ui.wr192=ui.wr192||30;
function wchart192(){
  const t=dateKey(),all=Object.values(DAYS).filter(d=>d.weight).map(d=>d.date).sort();if(!all.length)return '';
  const R=ui.wr192,n=R==='all'?Math.max(14,Math.round((new Date(t)-new Date(all[0]))/864e5)+1):R;
  const dates=lastNDates(Math.min(n,730)),N=dates.length;
  const pts=dates.map(d=>({date:d,w:DAYS[d]&&DAYS[d].weight?DAYS[d].weight:null,a:weightAvg7(d)}));
  const vs=pts.flatMap(p=>[p.w,p.a]).filter(v=>v!=null);if(!vs.length)return '<div class="empty">이 기간엔 몸무게 기록이 없어요.</div>';
  const g=C.weight.goal;let lo=Math.min(...vs),hi=Math.max(...vs),gOff=0;
  if(g!=null){if(g>=lo-(hi-lo)*0.6-1&&g<=hi+(hi-lo)*0.6+1){lo=Math.min(lo,g);hi=Math.max(hi,g)}else gOff=g<lo?-1:1}
  // v13.87~89: 세로 눈금 1kg(옛: 0.5kg+자동 확대) · 범위는 데이터에 딱 맞춤(7일 평균은 창 앞 기록까지 섞여 데이터 최고보다 높을 수 있음)(위아래 빈 칸 없음 — 감량하면 범위가 같이 내려감), 너무 납작해지지 않게 최소 3kg · 1kg 눈금일 땐 0.5kg 옅은 점선.
  let mn=Math.floor(lo-0.3),mx=Math.ceil(hi-0.001),k5=0;  // 위는 여백 없이 올림(여백 0.3을 더하면 평균 89.78 → 90.08 → 91로 한 칸 빔 — 12/6 사용자 PC), 아래는 막대가 보이게 0.3 여백
  while(mx-mn<3){if(k5++%2)mx++;else mn--}
  const step=mx-mn<=8?1:mx-mn<=16?2:5;if(step>1){mn=Math.floor(mn/step)*step;mx=Math.ceil(mx/step)*step}
  const bars=N<=100;
  const cw=($('wChart')||{}).clientWidth,w=Math.max(300,Math.min(1100,cw||360)),_=(()=>{try{const e=$('wChart');if(e)e.dataset.cw192=cw?w:0}catch(x){}})(),h=w<450?240:250,pl=36,pr=58,pt=16,pb=26,iw=w-pl-pr,ih=h-pt-pb,X=i=>pl+(i+.5)*iw/N,Y=v=>pt+(mx-v)/(mx-mn)*ih,sx=iw/N;
  let grid='';if(step===1)for(let v=mn+0.5;v<mx;v+=1)grid+=`<line x1="${pl}" x2="${w-pr}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="var(--line)" stroke-width="1" stroke-dasharray="2 4" opacity=".6"/>`;
  for(let v=mn;v<=mx+1e-9;v+=step){grid+=`<line x1="${pl}" x2="${w-pr}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="var(--line)" stroke-width="1"/><text x="${pl-5}" y="${(Y(v)+3.5).toFixed(1)}" text-anchor="end" font-size="10" fill="var(--muted)">${+v.toFixed(1)}</text>`}
  // 7일 평균: 끊긴 곳은 이어 그리지 않음
  let segs=[],cur=[];pts.forEach((p,i)=>{if(p.a!=null)cur.push([X(i),Y(p.a)]);else if(cur.length){segs.push(cur);cur=[]}});if(cur.length)segs.push(cur);
  const line=segs.map(sg=>sg.length>1?`<path d="M${sg.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')}" fill="none" stroke="var(--panel)" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M${sg.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')}" fill="none" stroke="var(--accent)" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>`:`<circle cx="${sg[0][0].toFixed(1)}" cy="${sg[0][1].toFixed(1)}" r="3" fill="var(--accent)"/>`).join('');
  const area='';
  // 하루 값: 100일 이하는 막대(바닥=세로 맨 아래), 더 길면 가는 막대가 안 보이니 작은 점
  const bw=Math.max(1.4,sx*(N>45?0.62:0.56));
  const dots=bars?pts.map((p,i)=>p.w==null?'':`<rect x="${(X(i)-bw/2).toFixed(1)}" y="${Y(p.w).toFixed(1)}" width="${bw.toFixed(1)}" height="${(pt+ih-Y(p.w)).toFixed(1)}" rx="${bw>4?2:0.6}" fill="var(--muted)" opacity=".34"/>${bw>=3?`<rect x="${(X(i)-bw/2).toFixed(1)}" y="${Y(p.w).toFixed(1)}" width="${bw.toFixed(1)}" height="2.2" rx="1" fill="var(--muted)" opacity=".8"/>`:""}`).join(''):pts.map((p,i)=>p.w==null?'':`<circle cx="${X(i).toFixed(1)}" cy="${Y(p.w).toFixed(1)}" r="${N>300?1.1:1.6}" fill="var(--muted)" opacity=".6"/>`).join('');
  // 목표선(최종) + 이번 주 평균 목표(짧은 선)
  let gl='';if(g!=null){if(gOff)gl=`<text x="${w-pr+4}" y="${gOff<0?h-pb-14:pt+8}" font-size="10" fill="var(--good)">🎯${f1(g)}</text><text x="${w-pr+4}" y="${gOff<0?h-pb-3:pt+19}" font-size="9" fill="var(--muted)">${gOff<0?'▼ 아래':'▲ 위'}</text>`;
    else gl=`<line x1="${pl}" x2="${w-pr+6}" y1="${Y(g).toFixed(1)}" y2="${Y(g).toFixed(1)}" stroke="var(--good)" stroke-width="1.6" stroke-dasharray="6 4"/><text x="${w-pr+8}" y="${(Y(g)+3.5).toFixed(1)}" font-size="10" fill="var(--good)">🎯${f1(g)}</text>`}
  let wk='';try{const wi=window.wkInfo190&&wkInfo190(DAYS[t]||dayOf(t));if(wi&&wi.t!=null&&wi.t>=mn&&wi.t<=mx){const i0=Math.max(0,dates.indexOf(wi.s)),y=Y(wi.t).toFixed(1);wk=`<line x1="${X(i0).toFixed(1)}" x2="${w-pr+6}" y1="${y}" y2="${y}" stroke="var(--good)" stroke-width="3" stroke-dasharray="2 3" opacity=".9"><title>이번 주 평균 목표 ${f1(wi.t)}</title></line><text x="${w-pr+8}" y="${(+y+3.5).toFixed(1)}" font-size="10" font-weight="700" fill="var(--good)">주 ${f1(wi.t)}</text>`}}catch(e){}
  // 날짜 눈금: 달이 바뀌는 날(긴 기간) 또는 일정 간격
  let xt='';const every=Math.max(1,Math.round(N/6));pts.forEach((p,i)=>{const d=p.date,m=d.slice(5,7),first=d.slice(8)==='01';
    const show=N>60?first:(i%every===0||i===N-1)&&(N-1-i>=every/2||i===N-1);
    if(show){xt+=`<text x="${X(i).toFixed(1)}" y="${h-8}" text-anchor="${i===0?'start':i===N-1?'end':'middle'}" font-size="10" fill="var(--muted)">${N>60?(+m)+'월':(+m)+'/'+(+d.slice(8))}</text>`;if(N>60&&i>0)xt+=`<line x1="${X(i).toFixed(1)}" x2="${X(i).toFixed(1)}" y1="${pt}" y2="${pt+ih}" stroke="var(--line)" stroke-dasharray="1 4"/>`}});
  // 마지막 값
  let li=-1;for(let i=N-1;i>=0;i--)if(pts[i].a!=null){li=i;break}
  const last=li>=0?`<circle cx="${X(li).toFixed(1)}" cy="${Y(pts[li].a).toFixed(1)}" r="4.5" fill="var(--accent)" stroke="var(--panel)" stroke-width="2"/><text x="${Math.min(X(li)+7,w-4).toFixed(1)}" y="${(Y(pts[li].a)-9).toFixed(1)}" text-anchor="${X(li)>w-pr-30?'end':'start'}" font-size="11" font-weight="700" fill="var(--ink)" stroke="var(--panel)" stroke-width="3" paint-order="stroke">${pts[li].a.toFixed(1)}</text>`:'';
  const hits=pts.map((p,i)=>`<rect class="ht162" x="${(X(i)-sx/2).toFixed(1)}" y="${pt}" width="${sx.toFixed(1)}" height="${ih}" fill="transparent" data-ty="w" data-k="${p.date}" data-x="${X(i).toFixed(1)}"/>`).join('');
  const svg=`<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="몸무게 추세 그래프" style="display:block;min-width:0;max-width:100%;height:auto">${grid}${area}${dots}${gl}${wk}${line}${last}${xt}<line class="gl162" y1="${pt}" y2="${pt+ih}" x1="0" x2="0" visibility="hidden" stroke="var(--muted)"/>${hits}</svg>`;
  const chips=[[30,'30일'],[90,'90일'],[180,'반년'],['all','전체']].map(([v,l])=>`<button type="button" class="chipbtn${R===v?' on':''}" data-wr192="${v}" aria-pressed="${R===v}">${l}</button>`).join('');
  const leg=lg203([{k:'line',c:'var(--accent)',t:'7일 평균(굵은 선)'},{k:bars?'bar':'dot',c:'var(--muted)',t:'그날 몸무게(회색 막대)'},g!=null?{k:'dash',c:'var(--good)',t:'목표'}:null,wk?{k:'dots',c:'var(--good)',t:'이번 주 평균 목표'}:null],(step===1?'막대·선을 눌러 보면 숫자 · 옅은 점선은 0.5kg':'눌러 보면 숫자'));
  return `<div class="row" style="gap:4px;margin:0 0 4px;justify-content:flex-end">${chips}</div>${svg}${leg}`}
function fit192(){try{const el=$('wChart');if(!el||!el.clientWidth||!Object.values(DAYS).some(d=>d.weight))return;
  const want=Math.max(300,Math.min(1100,el.clientWidth));if(Math.abs(want-(+el.dataset.cw192||0))<10)return;
  const sl=el.scrollLeft;el.innerHTML=wchart192();el.scrollLeft=sl}catch(e){console.error(e)}}
function watch192(){try{const el=$('wChart');if(!el||el._ro192)return;el._ro192=1;if(window.ResizeObserver)new ResizeObserver(()=>fit192()).observe(el)}catch(e){}}
renderBody=(function(prev){return function(){const r=prev.apply(this,arguments);try{const el=$('wChart');if(el&&Object.values(DAYS).some(d=>d.weight)){el.innerHTML=wchart192();el.dataset.u162='1';watch192();setTimeout(fit192,0);setTimeout(fit192,300)}}catch(e){console.error(e)}return r}})(renderBody);
addEventListener('hashchange',()=>setTimeout(fit192,120));addEventListener('resize',()=>setTimeout(fit192,120));
addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-wr192]');if(!b)return;e.preventDefault();e.stopPropagation();const v=b.dataset.wr192;ui.wr192=v==='all'?'all':+v;renderBody()},true);
})();
