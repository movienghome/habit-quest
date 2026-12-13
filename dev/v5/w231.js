/* ================= v13.145 (w231): 💪 운동 기록 시스템 — 종류·시간·강도·종목·세트 + 타이머(총·세트·휴식) + 운동 달력·주간/월간 통계 (사용자 12/13) =================
   입력: 운동 카드(근력·유산소 옵션 `str143`·`car143`)나 이름이 '운동'인 할 일(주 N회)을 ○ 하면 '어떻게 했나요' 창 대신 운동 기록 창.
     종류(여러 개) → 시간 ± → 강도 → 종목 칩(자주 한 순) → 세트 칩(눌러서 무게·횟수 고침, ↩ 그대로) · 유산소는 거리·분.
     ▶ 타이머: 총 시간 · 세트 시작/끝(세트 시간) · 휴식(세트 끝~다음 세트 시작) · 목표 휴식 알림 · 창을 닫아도 계속(`hq-wk231run`, 떠 있는 알약 💪).
   저장: 기록 한 줄 `e.wk231 = {ty:['s','c','y','o'], dur:분, st:'HH:MM', rpe:1~3, ex:[{n, s:[{w,r,d,rs}], km, m}]}` — 점수·주 N회·HP는 카드 그대로(바뀌지 않음).
     `finishCtx` 감쌈(새 기록)·`replaceEntry` 감쌈(고치기)로 붙임. e.dur·e.st도 채워 시간표 ✓ 블록이 실제 한 시간으로 남음.
   보기: 돌아보기 → 몸 기록 안 `#wk231` 칸 — 월 달력(날마다 종류 이모지·분, 누르면 그날 상세) + 주간|월간 통계(운동한 날·시간·볼륨·세트·휴식·강도·종류 비율·막대·내 종목 PR·몸 기록 연동). 종목 누르면 진행 그래프.
   옛 기록(wk231 없이 이름·메모만 있는 운동)은 달력에 💪 한 칸으로만 보임. */
(function(){
const LS_RUN='hq-wk231run',LS_REST='hq-wk231rest';
const TY={s:['💪','근력'],c:['🏃','유산소'],y:['🧘','요가·스트레칭'],o:['🏅','기타']};
const RPE=[null,['😌','가볍게'],['🙂','보통'],['🥵','힘들게']];
const CARDIO=/러닝|달리기|조깅|걷기|자전거|사이클|수영|등산|줄넘기|로잉|트레드밀|유산소/;
const DEFEX=['스쿼트','벤치프레스','데드리프트','푸시업','풀업','러닝'];
const EXRE=/운동|러닝|달리기|조깅|요가|헬스|수영|자전거|근력|유산소|필라테스|클라이밍|홈트|등산/;
const f1=v=>(Math.round(+v*10)/10).toString();
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+pad(s%60)};
const hmTxt=m=>m>=60?`${Math.floor(m/60)}시간${m%60?' '+m%60+'분':''}`:`${Math.round(m)}분`;
const cl=o=>JSON.parse(JSON.stringify(o));
const isCard=n=>CARDIO.test(n||'');

/* ---------- 기록 모으기 ---------- */
function sess231(){const out=[];Object.keys(DAYS).sort().forEach(k=>{const d=DAYS[k];((d&&d.entries)||[]).forEach(e=>{if(e&&e.wk231)out.push({k,e,w:e.wk231})})});return out}
function legacy231(e){if(!e||e.wk231||e.type==='bad'||!(e.kind==='act'||e.kind==='task'||e.kind==='routine'))return false;const a=e.aid?(C.actions||[]).find(y=>y.id===e.aid):null;return EXRE.test(((a&&a.name)||'')+' '+(e.name||''))}
function dayS231(k){const d=DAYS[k],o=[];((d&&d.entries)||[]).forEach(e=>{if(e&&e.wk231)o.push({k,e,w:e.wk231});else if(legacy231(e))o.push({k,e,w:null})});return o}
function minOf(s){return s.w?(+s.w.dur||(+s.e.dur)||0):(+s.e.dur||0)}
function vol(w){let v=0;((w&&w.ex)||[]).forEach(x=>(x.s||[]).forEach(s=>{v+=(+s.w||0)*(+s.r||0)}));return v}
function sets(w){let n=0;((w&&w.ex)||[]).forEach(x=>n+=(x.s||[]).length);return n}
function rests(w){const r=[];((w&&w.ex)||[]).forEach(x=>(x.s||[]).forEach(s=>{if(s.rs)r.push(+s.rs)}));return r}
function e1rm(w,r){return r<=1?w:w*(1+r/30)}
function exHist(name){const o=[];sess231().forEach(s=>{(s.w.ex||[]).forEach(x=>{if(x.n===name)o.push({k:s.k,x,w:s.w,e:s.e})})});return o}
function lastEx(name){const h=exHist(name);return h.length?h[h.length-1].x:null}
function freqEx(){const m={};sess231().forEach(s=>(s.w.ex||[]).forEach(x=>{const o=m[x.n]||(m[x.n]={n:x.n,c:0,l:''});o.c++;if(s.k>o.l)o.l=s.k}));
  const L=Object.values(m).sort((a,b)=>b.c-a.c||(a.l<b.l?1:-1)).map(x=>x.n);DEFEX.forEach(n=>{if(!L.includes(n))L.push(n)});return L.slice(0,8)}

/* ---------- 타이머 상태 ---------- */
let RUN=null;try{RUN=JSON.parse(localStorage.getItem(LS_RUN)||'null')}catch(e){}
const restTarget=()=>{const v=+localStorage.getItem(LS_REST);return v>=15&&v<=600?v:90};
function persist(){try{if(RUN)localStorage.setItem(LS_RUN,JSON.stringify(RUN));else localStorage.removeItem(LS_RUN)}catch(e){}}
function lastSet(){if(!RUN)return null;const x=(RUN.wk.ex||[]).find(y=>y.n===RUN.cx);return x&&x.s&&x.s.length?x.s[x.s.length-1]:null}

/* ---------- 기록 창 ---------- */
const isExAct=a=>!!(a&&((a.opts||[]).some(o=>o.id==='str143'||o.id==='car143')||String(a.name||'').trim()==='운동'));
const isExTask=t=>!!(t&&String(t.title||'').trim()==='운동');
function isEx(S){if(!S)return false;if(S.e)return !!(S.e.wk231||isExAct(S.a));return isExAct(S.a)||isExTask(S.t)}
function initWk(S){
  if(S.wk)return S.wk;
  if(S.e&&S.e.wk231)S.wk=cl(S.e.wk231);
  else if(!S.e&&RUN){S.wk=RUN.wk}
  else{const L=sess231().pop(),w=L&&L.w;S.wk={ty:w&&w.ty&&w.ty.length?w.ty.slice():['s'],dur:(w&&+w.dur)||45,rpe:2,ex:[]}}
  if(!S.wk.ty||!S.wk.ty.length)S.wk.ty=['s'];if(!S.wk.ex)S.wk.ex=[];
  return S.wk}
function syncVid(S){if(!S.a||S.e&&S.e.kind!=='act')return;const o=S.a.opts||[],w=S.wk;
  if(w.ty.includes('s')&&o.some(x=>x.id==='str143'))S.vid='str143';else if(w.ty.includes('c')&&o.some(x=>x.id==='car143'))S.vid='car143'}
function sumWk(w){const st=sets(w),r=rests(w);return {st,vol:vol(w),rs:r.length?r.reduce((a,b)=>a+b,0):0,ra:r.length?r.reduce((a,b)=>a+b,0)/r.length:0}}
function setChip(x,xi,si,sel){const s=x.s[si];return `<span class="st231${sel?' on':''}" data-w231="sel" data-xi="${xi}" data-si="${si}">${f1(s.w||0)}×${s.r||0}${s.d?`<i>${mmss(s.d)}${s.rs?' · 휴'+mmss(s.rs):''}</i>`:''}</span>`}
function exBlock(S,x,xi){
  const w=S.wk,last=lastEx(x.n);
  if(isCard(x.n)||x.k==='c'){return `<div class="ex231"><div class="h"><b>${esc(x.n)}</b>${RUN&&RUN.cx===x.n?'<small>지금 종목</small>':''}<button type="button" class="x" data-w231="rmx" data-xi="${xi}" aria-label="종목 빼기">×</button></div>
    <div class="row231"><span class="mu">거리</span>${stp('km',xi,-1,f1(x.km||0)+'km',1)}<span class="mu">시간</span>${stp('m',xi,-5,(x.m||0)+'분',5)}</div></div>`}
  const sel=S.sel&&S.sel[0]===xi?S.sel[1]:-1,sx=sel>=0?x.s[sel]:null;
  return `<div class="ex231"><div class="h"><b>${esc(x.n)}</b>${RUN&&RUN.cx===x.n?'<small>지금 종목</small>':''}
    ${last&&last.s&&last.s.length&&!x.s.length?`<small class="mu">지난번 ${last.s.length}세트 · ${f1(last.s[0].w||0)}kg × ${last.s[0].r||0} <u data-w231="same" data-xi="${xi}">↩ 그대로</u></small>`:''}
    <button type="button" class="x" data-w231="rmx" data-xi="${xi}" aria-label="종목 빼기">×</button></div>
    <div class="sets231">${x.s.map((s,si)=>setChip(x,xi,si,si===sel)).join('')}<span class="st231 add" data-w231="addset" data-xi="${xi}">＋ 세트</span></div>
    ${sx?`<div class="row231"><span class="mu">무게</span>${stp('w',xi,-2.5,f1(sx.w||0)+'kg',2.5)}<span class="mu">횟수</span>${stp('r',xi,-1,(sx.r||0)+'회',1)}<button type="button" class="x" data-w231="rmset" data-xi="${xi}" aria-label="세트 지우기">🗑</button></div>`:''}</div>`}
function stp(k,xi,d,txt,step){return `<span class="stp231"><button type="button" data-w231="adj" data-k="${k}" data-xi="${xi}" data-d="${-Math.abs(step)}">−</button><span>${txt}</span><button type="button" data-w231="adj" data-k="${k}" data-xi="${xi}" data-d="${Math.abs(step)}">＋</button></span>`}
function timerBlock(S){
  if(!RUN)return `<div class="tm231"><button type="button" class="btn ghost sm" data-w231="start">▶ 타이머로 하기 <small class="mu">총 시간 · 세트 · 휴식</small></button></div>`;
  const cardio=isCard(RUN.cx),ph=RUN.ph,rt=restTarget();
  const big=cardio?'':ph==='idle'?`<button type="button" class="btn big231" data-w231="setgo">▶ 세트 시작</button>`:ph==='set'?`<button type="button" class="btn big231" data-w231="setend">✓ 세트 끝 · 휴식 시작</button>`:`<button type="button" class="btn big231" data-w231="setgo">▶ 다음 세트 시작</button>`;
  return `<div class="tm231 on"><div class="clk231"><span class="mu">총</span><b data-t231="tot">0:00</b>${cardio?'':`<span class="mu">${ph==='set'?'세트':ph==='rest'?'휴식':'대기'}</span><b data-t231="ph">0:00</b>`}</div>${big}
    <div class="row231" style="justify-content:space-between"><span class="mu">목표 휴식 ${stp('rt',0,-15,rt+'초',15)}</span><span><button type="button" class="btn ghost sm" data-w231="end">■ 운동 끝</button> <button type="button" class="btn ghost sm" data-w231="drop">타이머 취소</button></span></div></div>`}
function draw231(){
  const S=sheetCtx;if(!S)return;const w=initWk(S),e0=S.e,a=S.a,t=S.t;syncVid(S);
  const title=e0?'기록 고치기':'운동';const ar=sheetPreview()||{};
  const sc=$('sheetC'),top=sc?sc.scrollTop:0;
  const smm=sumWk(w);
  let h=`<div class="sh"><h3>💪 ${e0?'✎ ':''}${esc(title)}${t&&!e0&&t.rep&&t.rep.f==='x'?` <small class="mu">주 ${+t.rep.n||2}회</small>`:''}</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div><div class="wk231">`;
  if(!e0)h+=whenHTML(S);
  if(!e0)h+=timerBlock(S);
  h+=`<div class="lbl231">어떤 운동? <span>(여러 개 가능)</span></div><div class="chips231">${Object.keys(TY).map(k=>`<span class="c231${w.ty.includes(k)?' on':''}" data-w231="ty" data-k="${k}">${TY[k][0]} ${TY[k][1]}</span>`).join('')}</div>
   <div class="lbl231">얼마나 · 얼마나 힘들게</div><div class="row231"><span class="stp231"><button type="button" data-w231="dur" data-d="-5">−</button><span>${w.dur||0}분</span><button type="button" data-w231="dur" data-d="5">＋</button></span><div class="seg231">${[1,2,3].map(i=>`<i class="${w.rpe===i?'on':''}" data-w231="rpe" data-k="${i}">${RPE[i][0]} ${RPE[i][1]}</i>`).join('')}</div></div>
   <div class="lbl231">종목 <span>(자주 한 순 · 눌러서 추가)</span></div><div class="chips231">${freqEx().map(n=>`<span class="c231${w.ex.some(x=>x.n===n)?' on':''}" data-w231="exn" data-n="${esc(n)}">${esc(n)}</span>`).join('')}<span class="c231 add" data-w231="newex">＋ 새 종목</span></div>`;
  if(S.newex)h+=`<div class="row231"><input id="wk231n" maxlength="20" placeholder="종목 이름" style="flex:1"><button type="button" class="btn sm" data-w231="newok">추가</button></div>`;
  h+=w.ex.map((x,xi)=>exBlock(S,x,xi)).join('');
  if(smm.st)h+=`<div class="mu" style="margin-top:6px">세트 ${smm.st}개${smm.vol?` · 볼륨 ${Math.round(smm.vol).toLocaleString()}kg`:''}${smm.rs?` · 휴식 합 ${mmss(smm.rs)} · 평균 ${mmss(smm.ra)}`:''}</div>`;
  h+=`<label class="f" style="margin-top:8px">메모<input id="sxNote" maxlength="140" value="${esc(S.note||'')}" placeholder="한 줄 (선택) — 예: 무릎 약간 뻐근"></label>`;
  const pv=ar,pts=[];if(pv.xp)pts.push(`<span class="good">XP +${pv.xp}</span>`);if(pv.gold)pts.push(`<span class="good">${gtx(pv.gold)}</span>`);if(pv.cond)pts.push(`<span class="${pv.cond>0?'good':'bad'}">${pv.cond>0?'+':'−'}${Math.abs(pv.cond)}</span>`);
  h+=`<div class="prev" id="sxPrev">${pts.join('')||'<span class="muted">효과 없음</span>'}</div></div><div class="row" style="justify-content:flex-end">`;
  if(e0)h+=`<button class="btn ghost sm" data-sheet="rm">되돌리기(지우기)</button><span style="flex:1"></span><button class="btn" data-sheet="save">저장</button>`;
  else h+=`<button class="btn" data-sheet="ok">✓ 운동 기록</button>`;
  h+='</div>';openSheet(h);
  const sc2=$('sheetC');if(sc2)sc2.scrollTop=top;tick();
}
const redraw=()=>{try{sheetRead()}catch(e){}draw231()};
function ensureEx(w,n){let x=w.ex.find(y=>y.n===n);if(!x){x=isCard(n)?{n,s:[],km:0,m:0,k:'c'}:{n,s:[]};w.ex.push(x)}return x}
function cmd(b){
  const S=sheetCtx;if(!S)return;const w=initWk(S),c=b.dataset.w231,xi=+b.dataset.xi,x=w.ex[xi];
  if(c==='ty'){const k=b.dataset.k,i=w.ty.indexOf(k);if(i>=0){if(w.ty.length>1)w.ty.splice(i,1)}else w.ty.push(k)}
  else if(c==='dur')w.dur=Math.max(5,Math.min(480,(+w.dur||0)+(+b.dataset.d)));
  else if(c==='rpe')w.rpe=+b.dataset.k;
  else if(c==='exn'){const n=b.dataset.n,i=w.ex.findIndex(y=>y.n===n);if(i>=0){if(RUN&&RUN.cx===n)RUN.cx=(w.ex[i?0:1]||{}).n||'';w.ex.splice(i,1)}else{ensureEx(w,n);if(RUN)RUN.cx=n;if(isCard(n)&&!w.ty.includes('c'))w.ty.push('c');else if(!isCard(n)&&!w.ty.includes('s')&&!w.ty.includes('c'))w.ty.push('s')}}
  else if(c==='newex'){S.newex=!S.newex}
  else if(c==='newok'){const n=($('wk231n')||{}).value;if(n&&n.trim()){ensureEx(w,n.trim());if(RUN)RUN.cx=n.trim()}S.newex=false}
  else if(c==='rmx'){const n=x&&x.n;w.ex.splice(xi,1);if(RUN&&RUN.cx===n)RUN.cx=(w.ex[0]||{}).n||'';S.sel=null}
  else if(c==='sel'){S.sel=[xi,+b.dataset.si];if(RUN&&x)RUN.cx=x.n}
  else if(c==='addset'){const p=x.s[x.s.length-1]||(lastEx(x.n)||{s:[]}).s[0]||{w:20,r:10};x.s.push({w:p.w||0,r:p.r||0});S.sel=[xi,x.s.length-1];if(RUN)RUN.cx=x.n}
  else if(c==='same'){const l=lastEx(x.n);if(l)x.s=l.s.map(s=>({w:s.w,r:s.r}))}
  else if(c==='rmset'&&S.sel){const xx=w.ex[S.sel[0]];if(xx){xx.s.splice(S.sel[1],1)}S.sel=null}
  else if(c==='adj'){const k=b.dataset.k,d=+b.dataset.d;
    if(k==='rt'){localStorage.setItem(LS_REST,Math.max(15,Math.min(600,restTarget()+d)))}
    else if(k==='km')x.km=Math.max(0,Math.round(((+x.km||0)+d*.5)*10)/10);
    else if(k==='m')x.m=Math.max(0,(+x.m||0)+d);
    else if(S.sel){const s=w.ex[S.sel[0]].s[S.sel[1]];if(s){if(k==='w')s.w=Math.max(0,Math.round(((+s.w||0)+d)*10)/10);else s.r=Math.max(0,(+s.r||0)+d)}}}
  else if(c==='start'){RUN={t0:Date.now(),ph:'idle',pt:Date.now(),cx:(w.ex[0]||{}).n||'',wk:w,tid:S.t&&S.t.id||null,aid:S.a&&S.a.id||null}}
  else if(c==='setgo'){if(!RUN)return;if(!RUN.cx){const n=(w.ex[0]||{}).n||'운동';ensureEx(w,n);RUN.cx=n}
    if(RUN.ph==='rest'){const l=lastSet();if(l)l.rs=Math.round((Date.now()-RUN.pt)/1000)}RUN.ph='set';RUN.pt=Date.now();RUN.al=0}
  else if(c==='setend'){if(!RUN)return;const x2=ensureEx(w,RUN.cx||'운동'),p=x2.s[x2.s.length-1]||(lastEx(x2.n)||{s:[]}).s[0]||{w:20,r:10};
    x2.s.push({w:p.w||0,r:p.r||0,d:Math.round((Date.now()-RUN.pt)/1000)});S.sel=[w.ex.indexOf(x2),x2.s.length-1];RUN.ph='rest';RUN.pt=Date.now();RUN.al=0}
  else if(c==='end'){if(!RUN)return;if(RUN.ph==='rest'){const l=lastSet();if(l)l.rs=Math.round((Date.now()-RUN.pt)/1000)}
    w.dur=Math.max(1,Math.round((Date.now()-RUN.t0)/60000));const d=new Date(RUN.t0);w.st=pad(d.getHours())+':'+pad(d.getMinutes());RUN=null;toast('⏱ 운동 끝 · '+w.dur+'분')}
  else if(c==='drop'){RUN=null}
  persist();redraw()}
function tick(){
  const now=Date.now();
  if(RUN){const T=document.querySelector('[data-t231="tot"]'),P=document.querySelector('[data-t231="ph"]');
    if(T)T.textContent=mmss((now-RUN.t0)/1000);if(P)P.textContent=mmss((now-RUN.pt)/1000);
    if(RUN.ph==='rest'&&!RUN.al&&(now-RUN.pt)/1000>=restTarget()){RUN.al=1;persist();try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}try{toast('⏱ 휴식 '+restTarget()+'초 지났어요 · 다음 세트!')}catch(e){}}}
  pill()}
function pill(){let p=document.getElementById('wkpill231');
  const open=!!(window.sheetCtx&&isEx(sheetCtx)&&!$('sheet').hidden);
  if(!RUN||open){if(p)p.hidden=true;return}
  if(!p){p=document.createElement('button');p.id='wkpill231';p.type='button';p.addEventListener('click',()=>{const a=(C.actions||[]).find(x=>x.id===RUN.aid)||(C.actions||[]).find(isExAct),t=RUN.tid&&typeof TASKS!=='undefined'&&TASKS[RUN.tid];sheetCtx=null;openDoneSheet(t?{t,a}:{a})});document.body.appendChild(p)}
  p.hidden=false;const rest=RUN.ph==='rest',set=RUN.ph==='set';p.textContent=`💪 ${mmss((Date.now()-RUN.t0)/1000)}${set?' · 세트 '+mmss((Date.now()-RUN.pt)/1000):rest?' · 휴식 '+mmss((Date.now()-RUN.pt)/1000):''}`}
setInterval(()=>{try{tick()}catch(e){}},1000);

/* ---------- 연결: 완료 창 · 저장 ---------- */
drawDoneSheet=(function(prev){return function(){const S=sheetCtx;if(S&&isEx(S)){try{return draw231()}catch(e){console.error(e)}}return prev.apply(this,arguments)}})(drawDoneSheet);
completeTask=(function(prev){return function(t,ctx){ctx=ctx||{};if(!ctx.direct&&isExTask(t)&&!(t.aid&&(C.actions||[]).find(x=>x.id===t.aid&&(x.opts||[]).length))){if(typeof guard==='function'&&!guard())return;if(t.status!==0&&!t.rep){toast('이미 끝낸 할 일이에요');return}
    openDoneSheet({t,a:t.aid&&(C.actions||[]).find(x=>x.id===t.aid),...ctx});return}return prev.apply(this,arguments)}})(completeTask);
const clean=w=>{const o=cl(w);o.ex=(o.ex||[]).filter(x=>(x.s&&x.s.length)||x.km||x.m||true);delete o.tot;return o};
sheetOK=(function(prev){return function(){const S=sheetCtx;let w=null;if(S&&isEx(S)&&!S.e){w=initWk(S);syncVid(S)}
  window.__wk231P=w?{w:clean(w),run:RUN}:null;try{return prev.apply(this,arguments)}finally{window.__wk231P=null;if(w&&RUN&&RUN.wk===w){RUN=null;persist()}}}})(sheetOK);
finishCtx=(function(prev){return function(e,ctx,src){const r=prev.apply(this,arguments);const P=window.__wk231P;
  if(P&&e&&e.type!=='bad'){e.wk231=P.w;if(+P.w.dur>0){e.dur=+P.w.dur;if(P.w.st)e.st=P.w.st}}return r}})(finishCtx);
sheetSave=(function(prev){return function(){const S=sheetCtx;window.__wk231E=(S&&S.e&&isEx(S))?clean(initWk(S)):null;try{return prev.apply(this,arguments)}finally{window.__wk231E=null}}})(sheetSave);
replaceEntry=(function(prev){return function(date,old,neu){const W=window.__wk231E;if(W){neu.wk231=W;if(+W.dur>0)neu.dur=+W.dur}else if(old&&old.wk231&&neu&&neu.wk231==null)neu.wk231=old.wk231;return prev.apply(this,arguments)}})(replaceEntry);

/* ---------- 달력 · 통계 칸 ---------- */
ui.wk231m=ui.wk231m||'w';
function wkStart(k){return window.wkStart190?wkStart190(k):addDays(k,-((new Date(toUTC(k)).getUTCDay()+6)%7))}
function monthKeys(ym){const [Y,M]=ym.split('-').map(Number),n=new Date(Date.UTC(Y,M,0)).getUTCDate();return Array.from({length:n},(_,i)=>`${ym}-${pad(i+1)}`)}
function addMonth(ym,d){const [Y,M]=ym.split('-').map(Number),x=new Date(Date.UTC(Y,M-1+d,1));return x.getUTCFullYear()+'-'+pad(x.getUTCMonth()+1)}
function agg(ks){const A={days:0,n:0,min:0,vol:0,sets:0,rs:[],rpe:[],ty:{s:0,c:0,y:0,o:0},ex:{}};
  ks.forEach(k=>{const L=dayS231(k);if(!L.length)return;A.days++;L.forEach(s=>{A.n++;A.min+=minOf(s);if(!s.w){A.ty.o++;return}
    A.vol+=vol(s.w);A.sets+=sets(s.w);rests(s.w).forEach(r=>A.rs.push(r));if(s.w.rpe)A.rpe.push(s.w.rpe);(s.w.ty||[]).forEach(t=>A.ty[t]=(A.ty[t]||0)+1);
    (s.w.ex||[]).forEach(x=>{const o=A.ex[x.n]||(A.ex[x.n]={n:x.n,c:0,best:null});o.c++;(x.s||[]).forEach(z=>{const v=e1rm(+z.w||0,+z.r||0);if(!o.best||v>o.best.v)o.best={v,w:+z.w||0,r:+z.r||0,k}});if(x.km&&(!o.best||x.km>o.best.v))o.best={v:+x.km,km:+x.km,m:+x.m||0,k}})})});
  return A}
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
function dl(a,b,u,fmt){const d=a-b;if(!b&&!a)return '';fmt=fmt||(v=>String(Math.round(v)));return `<span class="${d>0?'g':d<0?'w':'mu'}">${d>0?'▲':d<0?'▼':'→'} ${d?(d>0?'+':'−')+fmt(Math.abs(d))+u:'그대로'}</span>`}
function tyIcons(L){const t=new Set();L.forEach(s=>{if(!s.w)t.add('x');else(s.w.ty||[]).forEach(k=>t.add(k))});return [...new Set([...t].map(k=>k==='x'?'💪':TY[k][0]))].slice(0,3).join('')}
function panel(){
  const today=dateKey();ui.wk231ym=ui.wk231ym||today.slice(0,7);const ym=ui.wk231ym,ks=monthKeys(ym),mode=ui.wk231m;
  const first=(new Date(toUTC(ks[0])).getUTCDay()+6)%7;
  let cells='';for(let i=0;i<first;i++)cells+='<i class="d231 e"></i>';
  ks.forEach(k=>{const L=dayS231(k),min=L.reduce((a,s)=>a+minOf(s),0);
    cells+=`<button type="button" class="d231${L.length?' has':''}${k===today?' td':''}${k>today?' fu':''}" data-w231="day" data-k="${k}"><i>${+k.slice(8)}</i>${L.length?`<span>${tyIcons(L)}</span><small>${min?min+'′':'✓'}</small>`:''}</button>`});
  const cur=ym===today.slice(0,7),anchor=cur?today:ks[ks.length-1];
  const pk=mode==='w'?Array.from({length:7},(_,i)=>addDays(wkStart(anchor),i)):ks;
  const pp=mode==='w'?pk.map(k=>addDays(k,-7)):monthKeys(addMonth(ym,-1));
  const A=agg(pk),B=agg(pp),lab=mode==='w'?(cur?'이번 주':'그 달 마지막 주'):(cur?'이번 달':ym.slice(5).replace(/^0/,'')+'월');
  const tot=A.ty.s+A.ty.c+A.ty.y+A.ty.o,col={s:'#5b63d6',c:'#7fc8a9',y:'#f0c27b',o:'#b9bdd6'};
  const bars=(mode==='w'?Array.from({length:8},(_,i)=>{const s=addDays(wkStart(anchor),-7*(7-i));return agg(Array.from({length:7},(_,j)=>addDays(s,j))).days}):Array.from({length:6},(_,i)=>agg(monthKeys(addMonth(ym,-(5-i)))).days));
  const bm=Math.max(1,...bars);
  const exs=Object.values(A.ex).sort((a,b)=>b.c-a.c).slice(0,5);
  const link=linkLines(pk,pp);
  return `<div class="panel" id="wk231"><div class="ptitle"><h2>💪 운동 기록</h2><span class="row" style="gap:4px"><button type="button" class="chipbtn" data-w231="mode" data-k="w" aria-pressed="${mode==='w'}">주간</button><button type="button" class="chipbtn" data-w231="mode" data-k="m" aria-pressed="${mode==='m'}">월간</button></span></div>
   <div class="mnav231"><button type="button" data-w231="mo" data-d="-1" aria-label="이전 달">‹</button><b>${ym.slice(0,4)}년 ${+ym.slice(5)}월</b><button type="button" data-w231="mo" data-d="1" aria-label="다음 달">›</button>${cur?'':'<button type="button" class="linkbtn" data-w231="mo" data-d="0">이번 달</button>'}<span class="mu" style="margin-left:auto">${agg(ks).days}일 · 눌러서 상세</span></div>
   <div class="wd231">${['월','화','수','목','금','토','일'].map(x=>`<i>${x}</i>`).join('')}</div><div class="cal231">${cells}</div>
   <div class="lbl231">${lab} <span>${pk[0].slice(5).replace('-','.')}~${pk[pk.length-1].slice(5).replace('-','.')}</span></div>
   <div class="row231" style="align-items:flex-end;gap:14px"><div><div class="big231">${A.days}<small>${mode==='w'?' / '+(weeklyGoal()||7)+'일':'일'}</small></div><div class="mu">운동한 날 ${dl(A.days,B.days,'일')}</div></div>
    <div class="bars231">${bars.map((v,i)=>`<i class="${i===bars.length-1?'cur':''}" style="height:${Math.max(8,v/bm*100)}%" title="${v}일"></i>`).join('')}</div></div>
   <div class="chips231 sm"><span class="c231">⏱ ${A.min?hmTxt(A.min):'—'} ${A.min||B.min?dl(A.min,B.min,'분'):''}</span>${A.vol?`<span class="c231">🏋 ${A.vol>=1000?f1(A.vol/1000)+'톤':Math.round(A.vol)+'kg'} ${B.vol?dl(A.vol,B.vol,'%',v=>Math.round(v/B.vol*100)):''}</span>`:''}${A.sets?`<span class="c231">세트 ${A.sets}</span>`:''}${A.rs.length?`<span class="c231">😮‍💨 휴식 평균 ${mmss(avg(A.rs))}</span>`:''}${A.rpe.length?`<span class="c231">${RPE[Math.round(avg(A.rpe))][0]} 강도 ${RPE[Math.round(avg(A.rpe))][1]}</span>`:''}</div>
   ${tot?`<div class="lbl231">종류 비율</div><div class="rb231">${['s','c','y','o'].filter(k=>A.ty[k]).map(k=>`<i style="flex:${A.ty[k]};background:${col[k]}"></i>`).join('')}</div><div class="mu" style="margin-top:3px">${['s','c','y','o'].filter(k=>A.ty[k]).map(k=>`${TY[k][0]} ${TY[k][1]} ${A.ty[k]}`).join(' · ')}</div>`:''}
   ${exs.length?`<div class="lbl231">내 종목 <span>(눌러서 자세히)</span></div>${exs.map(x=>`<div class="li231" data-w231="ex" data-n="${esc(x.n)}"><span>${esc(x.n)}</span>${prTag(x.n)}<div class="r"><b>${x.best?(x.best.km?x.best.km+'km':f1(x.best.w)+'kg × '+x.best.r):'—'}</b><small>${x.c}번 · 최고 ${x.best?x.best.k.slice(5).replace('-','.'):''}</small></div></div>`).join('')}`:`<div class="mu" style="margin-top:8px">${A.n?'종목·세트는 운동 기록 창에서 적으면 여기에 모여요':'운동하면 여기에 달력과 통계가 쌓여요'}</div>`}
   ${link?`<div class="lk231"><b>🔗 몸 기록과 이어서 보기</b>${link}</div>`:''}</div>`}
const weeklyGoal=()=>{const t=Object.values(typeof TASKS!=='undefined'?TASKS:{}).find(x=>x&&isExTask(x)&&x.rep&&x.rep.f==='x'&&x.status!==2);return t?+t.rep.n||0:0};
function prTag(n){const h=exHist(n);if(h.length<2)return '';const L=h[h.length-1],v=x=>Math.max(0,...(x.x.s||[]).map(z=>e1rm(+z.w||0,+z.r||0)),+x.x.km||0);const mx=Math.max(...h.slice(0,-1).map(v));return v(L)>mx&&v(L)>0&&L.k>=addDays(dateKey(),-14)?'<span class="pr231">🏅 PR</span>':''}
function linkLines(pk,pp){const out=[];
  const S=sess231();if(S.length){const wk=new Map();Object.keys(DAYS).forEach(k=>{const n=dayS231(k).length?1:0;if(n){const s=wkStart(k);wk.set(s,(wk.get(s)||0)+1)}});
    const hi=[],lo=[];const t=dateKey();for(let i=1;i<=10;i++){const s=addDays(wkStart(t),-7*i),e=addDays(s,6);if(typeof weightAvg7!=='function')break;const a=weightAvg7(e),b=weightAvg7(addDays(s,-1));if(a==null||b==null)continue;((wk.get(s)||0)>=2?hi:lo).push(a-b)}
    if(hi.length>=2&&lo.length>=2)out.push(`⚖ 운동 2번 이상 한 주 7일 평균 <b>${avg(hi)>0?'+':''}${f1(avg(hi))}kg</b> · 0~1번 한 주 <b>${avg(lo)>0?'+':''}${f1(avg(lo))}kg</b>`)}
  if(typeof slMin102==='function'){const a=[],b=[];for(let i=1;i<=60;i++){const k=addDays(dateKey(),-i),n=DAYS[addDays(k,1)],s=n&&n.sl102,m=s?slMin102(s):null;if(m==null)continue;(dayS231(k).length?a:b).push(m)}
    if(a.length>=3&&b.length>=3)out.push(`🛏 운동한 날 밤 평균 잠 <b>${hmTxt(Math.round(avg(a)))}</b> (안 한 날 ${hmTxt(Math.round(avg(b)))})`)}
  return out.length?'<div style="font-size:12.5px;line-height:1.7;margin-top:4px">'+out.join('<br>')+'</div>':''}
function renderWk(){const v=document.querySelector('[data-view="body"]');if(!v||curView()!=='body')return;const h=panel();let el=$('wk231');
  if(!el){const a=$('tr192')||$('bg191');if(a)a.insertAdjacentHTML('afterend',h);else{const b=$('wStats')&&$('wStats').closest('.panel');if(b)b.insertAdjacentHTML('beforebegin',h);else v.insertAdjacentHTML('afterbegin',h)}}
  else if(el.dataset.h!==h){el.outerHTML=h}
  el=$('wk231');if(el)el.dataset.h=h}
renderBody67=(function(prev){return function(){const r=prev.apply(this,arguments);try{renderWk()}catch(e){console.error(e)}return r}})(renderBody67);

/* ---------- 날짜 상세 · 종목 상세 ---------- */
function sessHtml(s){const e=s.e,w=s.w;
  if(!w)return `<div class="sd231"><div class="h"><b>💪 ${esc(e.name||'운동')}</b><small class="mu">${e.t||''}${e.dur?' · '+e.dur+'분':''}</small><button type="button" class="linkbtn" data-w231="edit" data-k="${s.k}" data-id="${e.id}">✎</button></div>${e.note?`<div class="mu">${esc(e.note)}</div>`:'<div class="mu">자세한 기록 없음 · 한 줄 기록이에요</div>'}</div>`;
  const sm=sumWk(w);
  return `<div class="sd231"><div class="h"><b>${(w.ty||[]).map(k=>TY[k][0]+' '+TY[k][1]).join(' · ')}</b><small class="mu">${w.st||e.t||''}${w.dur?' · '+hmTxt(+w.dur):''}${w.rpe?' · '+RPE[w.rpe][0]+RPE[w.rpe][1]:''}</small><button type="button" class="linkbtn" data-w231="edit" data-k="${s.k}" data-id="${e.id}">✎ 고치기</button></div>
   ${(w.ex||[]).map(x=>{const tm=(x.s||[]).reduce((a,z)=>a+(+z.d||0)+(+z.rs||0),0);return `<div class="li231" data-w231="ex" data-n="${esc(x.n)}"><span>${esc(x.n)}</span><div class="r">${x.km||x.m?`<b>${x.km?f1(x.km)+'km · ':''}${x.m||0}분</b>`:`<b>${(x.s||[]).map(z=>f1(z.w||0)+'×'+(z.r||0)).join(' · ')||'—'}</b>`}<small>${(x.s||[]).length?(x.s.length+'세트'+(tm?' · '+mmss(tm):'')):''}</small></div></div>`}).join('')}
   <div class="mu" style="margin-top:4px">${sm.st?`세트 ${sm.st}개`:''}${sm.vol?` · 볼륨 ${Math.round(sm.vol).toLocaleString()}kg`:''}${sm.rs?` · 휴식 평균 ${mmss(sm.ra)}`:''}</div>${e.note?`<div class="mu">📝 ${esc(e.note)}</div>`:''}</div>`}
function daySheet(k){const L=dayS231(k),d=new Date(toUTC(k));sheetCtx=null;
  openSheet(`<div class="sh"><h3>💪 ${+k.slice(5,7)}월 ${+k.slice(8)}일 (${'일월화수목금토'[d.getUTCDay()]})</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div><div class="wk231">${L.length?L.map(sessHtml).join(''):'<div class="mu" style="padding:8px 0">이날은 운동 기록이 없어요.</div>'}${L.length>1?`<div class="mu">하루 ${L.length}번 · 합계 ${hmTxt(L.reduce((a,s)=>a+minOf(s),0))}</div>`:''}</div>`)}
function exSheet(n){const H=exHist(n).slice(-12);sheetCtx=null;
  const pts=H.map(h=>({k:h.k,v:h.x.km?+h.x.km:Math.max(0,...(h.x.s||[]).map(z=>+z.w||0)),r:h.x}));const mx=Math.max(1,...pts.map(p=>p.v)),mn=Math.min(...pts.map(p=>p.v));
  const W=300,Hh=90,xs=i=>pts.length>1?10+i*(W-20)/(pts.length-1):W/2,ys=v=>mx===mn?45:Hh-12-(v-mn)/(mx-mn)*(Hh-30);
  const svg=pts.length?`<svg viewBox="0 0 ${W} ${Hh}" width="100%"><polyline fill="none" stroke="#5b63d6" stroke-width="2.5" points="${pts.map((p,i)=>xs(i)+','+ys(p.v)).join(' ')}"/>${pts.map((p,i)=>`<circle cx="${xs(i)}" cy="${ys(p.v)}" r="3.5" fill="#5b63d6"/>`).join('')}<text x="2" y="12" font-size="10" fill="#8a8fa8">${f1(mx)}${pts[0].r.km?'km':'kg'}</text></svg>`:'';
  openSheet(`<div class="sh"><h3>‹ ${esc(n)} ${prTag(n)}</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div><div class="wk231"><div class="mu">${pts[0]&&pts[0].r.km?'거리':'최고 중량'} 추세 (최근 ${pts.length}번)</div>${svg||'<div class="mu">아직 기록이 없어요</div>'}
   <div class="lbl231">최근 기록</div>${H.slice().reverse().slice(0,6).map(h=>`<div class="li231" data-w231="day" data-k="${h.k}"><span>${h.k.slice(5).replace('-','.')}</span><div class="r"><b>${h.x.km?f1(h.x.km)+'km · '+(h.x.m||0)+'분':(h.x.s||[]).map(z=>f1(z.w||0)+'×'+(z.r||0)).join(' · ')||'—'}</b><small>${(h.x.s||[]).length?h.x.s.length+'세트':''}</small></div></div>`).join('')}</div>`)}
addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-w231]');if(!b)return;ev.preventDefault();ev.stopPropagation();
  const c=b.dataset.w231;
  if(c==='mode'){ui.wk231m=b.dataset.k;renderWk();return}
  if(c==='mo'){const d=+b.dataset.d;ui.wk231ym=d?addMonth(ui.wk231ym||dateKey().slice(0,7),d):dateKey().slice(0,7);renderWk();return}
  if(c==='day'){daySheet(b.dataset.k);return}
  if(c==='ex'){exSheet(b.dataset.n);return}
  if(c==='edit'){closeSheet();setTimeout(()=>{sheetCtx=null;openDoneSheet({edit:{date:b.dataset.k,id:b.dataset.id}})},60);return}
  cmd(b)},true);

/* ---------- 모양 ---------- */
const st=document.createElement('style');st.id='css231';st.textContent=`
.wk231{display:grid;gap:2px}.lbl231{font-size:11.5px;color:var(--muted);margin:10px 0 5px}.lbl231 span{font-size:11px}
.chips231{display:flex;flex-wrap:wrap;gap:6px}.c231{font-size:13px;padding:6px 11px;border-radius:999px;border:1px solid var(--line);background:var(--panel,transparent);cursor:pointer;user-select:none}
.c231.on{border:1.5px solid var(--accent);color:var(--accent);font-weight:700}.c231.add{border-style:dashed;color:var(--muted)}.chips231.sm .c231{font-size:12px;padding:3px 9px;cursor:default}
.row231{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:6px}.row231 .mu,.mu{color:var(--muted);font-size:11.5px}
.stp231{display:inline-flex;align-items:center;border:1px solid var(--line);border-radius:12px;overflow:hidden}.stp231 button{width:30px;border:0;background:transparent;font-size:17px;color:var(--accent);padding:3px 0;cursor:pointer}.stp231 span{min-width:48px;text-align:center;font-weight:700;font-size:13.5px}
.seg231{display:flex;flex:1;border:1px solid var(--line);border-radius:12px;overflow:hidden;font-size:12.5px;min-width:200px}.seg231 i{font-style:normal;flex:1;text-align:center;padding:7px 0;cursor:pointer}.seg231 i.on{background:var(--panel2,#eee);color:var(--accent);font-weight:700}
.ex231{border:1px solid var(--line);border-radius:12px;padding:9px;margin-top:8px}.ex231 .h{display:flex;align-items:center;gap:8px;font-size:13.5px;flex-wrap:wrap}.ex231 .h small{font-size:11.5px}.ex231 .h u{color:var(--accent);cursor:pointer}.ex231 .x{margin-left:auto;border:0;background:transparent;color:var(--muted);font-size:16px;cursor:pointer}
.sets231{display:flex;gap:5px;flex-wrap:wrap;margin-top:7px}.st231{font-size:12.5px;border:1px solid var(--line);border-radius:9px;padding:4px 8px;cursor:pointer}.st231 i{font-style:normal;color:var(--muted);font-size:10.5px;margin-left:5px}.st231.on{border:1.5px solid var(--accent);font-weight:700}.st231.add{border-style:dashed;color:var(--muted)}
.tm231{margin:4px 0 2px;padding:8px;border:1px dashed var(--line);border-radius:12px}.tm231.on{border:1.5px solid var(--accent)}
.clk231{display:flex;align-items:baseline;gap:8px;justify-content:center}.clk231 b{font-size:28px;font-variant-numeric:tabular-nums}.clk231 b+span+b{font-size:22px;color:var(--accent)}
.big231{width:100%;margin-top:8px;padding:12px}
.mnav231{display:flex;align-items:center;gap:8px;margin:2px 0 6px}.mnav231 button:not(.linkbtn){border:1px solid var(--line);background:transparent;border-radius:10px;width:30px;height:28px;font-size:16px;cursor:pointer;color:var(--ink)}
.wd231,.cal231{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}.wd231 i{font-style:normal;text-align:center;font-size:11px;color:var(--muted)}
.d231{min-height:52px;border:1px solid var(--line);border-radius:10px;background:transparent;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:3px 0;font-size:11px;color:var(--ink);cursor:pointer;font-family:inherit}.d231.e{border:0}.d231 i{font-style:normal;color:var(--muted);font-size:10.5px}
.d231 span{font-size:13px;line-height:1.1}.d231 small{font-size:10px;color:var(--muted)}.d231.has{background:var(--panel2,#eef);border-color:var(--accent)}.d231.td{box-shadow:inset 0 0 0 1.5px var(--ink)}.d231.fu{opacity:.45}
.big231{font-size:26px;font-weight:800}.big231 small{font-size:14px;font-weight:600}.g{color:var(--good);font-weight:700}.w{color:var(--bad);font-weight:700}
.bars231{display:flex;align-items:flex-end;gap:5px;height:46px;flex:1}.bars231 i{flex:1;background:var(--line);border-radius:4px 4px 0 0}.bars231 i.cur{background:var(--accent)}
.rb231{display:flex;height:10px;border-radius:6px;overflow:hidden}.rb231 i{display:block}
.li231{display:flex;align-items:center;gap:8px;padding:8px 2px;border-top:1px solid var(--line);font-size:13.5px;cursor:pointer}.li231 .r{margin-left:auto;text-align:right}.li231 small{display:block;color:var(--muted);font-size:11.5px}
.pr231{font-size:10.5px;background:#fff3dc;color:#b86e10;border-radius:999px;padding:1px 6px;font-weight:700}
.lk231{margin-top:10px;padding:9px 11px;border-radius:12px;background:var(--panel2,#eef);font-size:12.5px}
.sd231{border:1px solid var(--line);border-radius:12px;padding:9px;margin-bottom:8px}.sd231 .h{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:13.5px}.sd231 .h .linkbtn{margin-left:auto}
#wkpill231{position:fixed;left:12px;bottom:84px;z-index:60;border:1.5px solid var(--accent);background:var(--panel,#fff);color:var(--ink);border-radius:999px;padding:7px 13px;font-size:13px;font-weight:700;box-shadow:0 4px 14px #0003;font-variant-numeric:tabular-nums;cursor:pointer}`;
document.head.appendChild(st);
window.__wk231={sess231,dayS231,agg,isEx,draw231,panel,renderWk,exHist};
})();
