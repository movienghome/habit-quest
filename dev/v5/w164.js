/* v13.56 (w164): 경보판·돌아보기 설명 (사용자 12/3 "경보가 정확히 뭘 말하는지, 왜 그런지 모르겠어 → 눌러서 자세히", "다시 일어난 증거·하루 쉬고 돌아옴이 뭔지 모르겠어")
   읽기 전용(새 저장 키 없음, 점수·HP 안 건드림).
   ① 홈 경보판 `#alerts li` 누르면 '무슨 뜻 · 왜 떴나(실제 숫자·날짜) · 어떻게 없애나' 창 — 방치 ⚠ · 컨디션 변화 · 같은 나쁜 행동 반복 · 지난 할 일 · 삼진아웃 · 복귀(🌱) · 몸무게 등.
      ⛓ 나쁜 날 이어짐은 w98 `deco98a`가 이미 자기 창을 가지고 있어 건드리지 않음. '… n개 더 있어요'는 나머지를 목록으로.
   ② 돌아보기 '🌱 다시 일어난 증거': 제목 옆 ? = 용어 설명, 최근 복귀 줄을 누르면 '언제 넘어졌고(쉼·힘든 날·비운 날) 어떻게 일어섰나(어떤 기록)' 창.
   복귀 판정 기준은 w92 `downOf93`과 같은 읽기(쉬는 날 `C.rest93` · 컨디션 < `C.recovery.threshold`(기본 40) · 기록 빈 날) — 기준을 바꾸면 여기도. */
(function(){
const thr=()=>+((C.recovery||{}).threshold)||40;
const FR={rest:'😴 쉬는 날로 표시한 날',low:'🥀 컨디션이 낮았던 날',gap:'📭 기록이 비어 있던 날'};
const shortFR={rest:'😴 쉼',low:'🥀 힘든 날',gap:'📭 비운 날'};
function downOf(k){
  if(C.rest93&&C.rest93[k])return 'rest';
  const d=DAYS[k];
  if(d&&hasData(d)){const v=overallOf(d);return v<thr()?'low':null}
  let f=null;for(const x in DAYS){if(hasData(DAYS[x])&&(!f||x<f))f=x}
  return f&&f<k&&k<gk76()?'gap':null}
const dl=k=>`${esc(fmtD(k))}(${esc(wdOf(k))})`;
const sec=(h,b)=>`<div class="c76g">${h}</div>${b}`;
const par=(b)=>`<p class="small" style="margin:0">${b}</p>`;
const mut=(b)=>`<p class="small muted" style="margin:0">${b}</p>`;
function sheet(title,body){
  try{if(!$('pop').hidden)closeInfo()}catch(e){}
  openSheet(`<div class="sh"><h3>${title}</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div>${body}<div class="row" style="margin-top:8px"><button type="button" class="btn ghost sm" data-sheet="close">닫기</button></div>`);
  sheetCtx={x164:1}}
const taskLi=t=>`<li><button type="button" class="linkbtn" data-ctask="${esc(t.id)}" style="all:unset;cursor:pointer;text-decoration:underline">${esc(t.title)}</button> <span class="tiny muted">${t.due?esc(fmtD(t.due))+' 마감':'날짜 없음'}${(t.skull||0)?' · ☠ '+t.skull+'번 미룸':''}</span></li>`;

/* ---------- ① 경보판 ---------- */
function exNeglect(name){
  const t=dateKey(),n=neglectList(t).find(x=>x.t&&x.t.name===name);if(!n)return null;
  const per=+n.w.penalty||0,over=n.since-n.w.days,ar=(C.areas.find(a=>a.id===n.t.area)||{}).name||'해당';
  const last=addDays(t,-n.since);
  return {t:`⚠ '${esc(name)}' 방치 경보`,b:
    sec('무슨 뜻이에요?',par(`'${esc(name)}'을(를) <b>${n.w.days}일 넘게</b> 안 하면 울리게 정해 둔 경보예요. 마지막으로 한 날은 <b>${dl(last)}</b>, 오늘은 ${n.since}일째예요.`))
    +sec('왜 지금 떴나요?',par(`기준(${n.w.days}일)을 <b>${over}일</b> 넘겼어요. 넘긴 날마다 ${ar} 컨디션이 ${per}점씩 더 깎이고(최대 4배), 지금은 하루 <b>−${n.pen}</b>예요.`))
    +sec('어떻게 없애요?',par('그 행동을 <b>한 번만 기록해도</b> 바로 사라져요(같은 카드로 이은 할 일을 한 날도 한 날로 셈). 경보 기준·점수는 설정 → 행동/습관 카드 → 방치 경보에서 바꿔요.'))}}
function exCond(m){
  const nm=m[1],up=m[2]==='올랐어요',a=C.areas.find(x=>x.name===nm);if(!a)return null;
  const rc=lastNDates(7).map(k=>DAYS[k]).filter(hasData),pv=lastNDates(14).slice(0,7).map(k=>DAYS[k]).filter(hasData);
  const r=Math.round(avg(rc.map(d=>areaValues(d)[a.id]))),p=Math.round(avg(pv.map(d=>areaValues(d)[a.id])));
  return {t:`${up?'✦':'⚠'} ${esc(nm)} 컨디션 ${up?'상승':'하락'}`,b:
    sec('무슨 뜻이에요?',par(`${esc(nm)} 막대의 <b>최근 7일 평균(${r})</b>이 그 앞 7일 평균(<b>${p}</b>)보다 <b>${Math.abs(r-p)}점 ${up?'높아요':'낮아요'}</b>.`))
    +sec('어떻게 셌어요?',mut(`기록이 있는 날만 평균에 넣어요(최근 7일 ${rc.length}일 · 그 앞 7일 ${pv.length}일). 양쪽 다 3일 이상일 때, 8점 이상 차이 나면 알려요. 몸·마음 영역만 봐요.`))
    +(up?'':sec('어떻게 올려요?',par(`${esc(nm)}에 들어가는 좋은 행동을 하나 기록하면 오늘 값이 올라가요. 홈 → 지금 하면 좋은 것에서 바로 고를 수 있어요.`)))}}
function exRepeat(m){
  const nm=m[1],c=+m[2],ents=[];
  lastNDates(7).forEach(k=>((DAYS[k]&&DAYS[k].entries)||[]).forEach(e=>{if(e.kind==='act'&&e.type==='bad'&&e.name===nm)ents.push([k,e])}));
  const P=C.penalty||{};
  return {t:`⚠ '${esc(nm)}' 반복`,b:
    sec('무슨 뜻이에요?',par(`최근 7일 안에 나쁜 행동 '${esc(nm)}'이 <b>${ents.length||c}번</b> 기록돼 있어요. 같은 나쁜 행동이 3번 이상이면 알려 줘요. (다른 행동과 점수를 견줘서 '가장 많이 깎는 것'을 뽑는 건 아니에요.)`))
    +sec('기록된 날',`<ul class="small" style="margin:0 0 0 18px;padding:0">${ents.map(([k,e])=>`<li>${dl(k)}${e.t?' '+esc(e.t):''}${e.xp?` · ${e.xp>0?'+':''}${e.xp}XP`:''}</li>`).join('')||'<li>기록을 찾지 못했어요</li>'}</ul>`)
    +sec('왜 문제예요?',par(`같은 나쁜 행동을 7일 안에 또 하면 점수가 한 번마다 +${+P.same||0}배씩 더 깎여요(누적 배수, 최대 ×${+P.max||3}). 3번째부터 눈에 띄게 커져요.`))}}
function exLate(){
  const t=dateKey(),l=openTasks().filter(x=>x.due&&x.due<t).sort((a,b)=>a.due<b.due?-1:1);
  return {t:`⏰ 지난 할 일 ${l.length}개`,b:
    sec('무슨 뜻이에요?',par('마감 날짜가 어제 이전인데 아직 안 끝낸 할 일이에요(반복 할 일의 지난 차례·관리·루틴 단계는 안 세요).'))
    +sec(`오래된 순 ${Math.min(10,l.length)}개`,`<ul class="small" style="margin:0 0 0 18px;padding:0">${l.slice(0,10).map(taskLi).join('')}</ul>${l.length>10?mut(`…외 ${l.length-10}개`):''}`)
    +sec('어떻게 줄여요?',par('할 일 → ⏳ 밀린 칩에서 모두 보고, 캘린더에서 오늘로 끌어오거나 🎲 뽑기로 하나만 해치워요. 더 미루면 ☠가 붙어요. 점수 감점은 없어요.'))}}
function exSkull(m){
  const x=openTasks().find(z=>z.title===m[1]);
  return {t:`☠ '${esc(m[1])}' 삼진아웃`,b:
    sec('무슨 뜻이에요?',par(`이 할 일을 <b>${(x&&x.skull)||3}번 이상 뒤로 미뤘어요.</b> 세 번 미루면 미루는 버릇이 굳기 전에 선택을 하라고 알려요.`))
    +sec('어떻게 해요?',par('✂ 첫 조각만 쪼개 하거나, 버리거나, 오늘 10분만 해요. 할 일 상세 → 😶 막힐 때에서 고를 수 있어요.')+(x?`<p class="small" style="margin:6px 0 0"><button type="button" class="btn sm" data-ctask="${esc(x.id)}">할 일 열기</button></p>`:''))}}
function exBack(){
  const g=gk76(),bk=(C.back93||{})[g],rr=(C.rest93||{})[g],tot=Object.keys(C.back93||{}).length;
  if(!bk)return null;
  const n=+bk.n||1,e=bk.e&&((DAYS[g]&&DAYS[g].entries)||[]).find(x=>x.id===bk.e);
  return {t:'🌱 다시 씩씩해졌어요',b:
    sec('무슨 뜻이에요?',par(`${n>1?`${n}일 연속`:'어제'} <b>${shortFR[bk.from]||'내려간 날'}</b>이었다가 오늘 처음으로 좋은 기록${e?` <b>‘${esc(e.name||'기록')}’</b>`:''}을 남겼어요. 이걸 <b>복귀</b>로 세요. 통산 ${tot}번째예요.`))
    +sec('넘어졌다는 건?',mut('아래 중 하나인 날이에요: 😴 ☝ 오늘은 하나만(쉬는 날)로 표시한 날 · 🥀 그날 컨디션이 '+thr()+' 미만 · 📭 기록이 아예 없던 날(첫 기록 이후). 기록이 없는 건 나무라는 게 아니라 기록이 끊겼다는 표시예요.'))
    +sec('일어선다는 건?',mut('내려간 날 다음 날에 좋은 기록(행동·할 일·루틴·용기 등)을 처음 남기는 거예요. 크기는 상관없어요.'))
    +(rr?mut('오늘은 하나만 하는 날로 표시돼 있어요.'):'')
    +sec('복귀하면 뭐가 좋아요?',par('복귀 보너스가 켜져 있으면 오늘 좋은 행동·용기 XP가 ×'+((C.recovery||{}).mult||1.5)+'예요. 복귀 기록은 돌아보기 → 🌱 다시 일어난 증거에 쌓여요(줄지 않아요).'))}}
function exLeft(li){
  const all=(typeof buildAlerts==='function'?buildAlerts():[]).slice(4);
  return {t:`경보 ${all.length}개 더`,b:`<ul class="small" style="margin:0;padding:0;list-style:none;display:grid;gap:6px">${all.map(([k,ic,tx])=>`<li>${esc(ic)} ${esc(tx)}</li>`).join('')}</ul>`+mut('홈에는 급한 순서대로 4개만 보여요. 줄을 눌러 각각 자세히 볼 수 있어요.')}}
function exWeight(m){
  const t=dateKey(),a=weightAvg7(t),b=weightAvg7(addDays(t,-14));
  return {t:'⚖ 몸무게 평균 변화',b:sec('무슨 뜻이에요?',par(`최근 7일 평균 <b>${a?a.toFixed(1)+'kg':'기록 없음'}</b> · 2주 전 7일 평균 <b>${b?b.toFixed(1)+'kg':'기록 없음'}</b>. 하루 값이 아니라 평균끼리 비교해서 물·식사 때문에 흔들리는 걸 걸러요. +1kg 이상이면 ⚠, −0.5kg 이상이면 ✦.`))}}
function exFallback(ic,tx){
  const T={'🔮':['🔮 병이 곧 차요','최근 7일 속도로 계속 모으면 그 병이 가득 차는 시점을 어림한 거예요. 2번 이상 모은 병만, 7일 안에 찰 때 알려요.'],
    '✦':['✦ 단계 예상','최근 7일에 번 XP 속도로 다음 성장 단계에 닿는 날을 어림한 거예요(14일 안일 때만).'],
    '🔥':['🔥 일퀘 연속','오늘의 일퀘를 이어서 다 끝낸 날 수예요. 오늘 안 끝내면 끊겨요.'],
    '✨':['✨ 깨끗한 날','나쁜 행동 기록이 없는 날이 이어진 수예요. 7일이면 업적이에요.'],
    '⏳':['⏳ 곧 마감','지금 안 하면 곧 페널티·상자가 사라지는 것들이에요. 일퀘는 저녁 7시 뒤에 남은 수를 알려 줘요.']};
  const k=Object.keys(T).find(z=>ic.includes(z));const v=k&&T[k];
  return {t:v?v[0]:'경보 설명',b:(v?par(v[1]):'')+sec('경보 내용',par(esc(tx)))+mut('이 경보 종류는 아직 자세한 설명이 없어요. 어떤 점이 헷갈리는지 알려 주면 더 적을게요.')}}
function explain(li){
  const ic=(li.querySelector('.ic')||{}).textContent||'',sp=li.querySelector('.ic+span')||li,tx=(sp.textContent||'').replace(/ⓘ$/,'').trim();let m,r=null;
  if(li.classList.contains('rw93')){r=exBack()||null;if(!r)return null}
  else if(/개 더 있어요/.test(tx))r=exLeft(li);
  else if(m=tx.match(/^'(.+?)'을\(를\) \d+일째 안 했어요/))r=exNeglect(m[1]);
  else if(m=tx.match(/^(.+?) 컨디션이 지난주보다 \d+점 (내려갔어요|올랐어요)/))r=exCond(m);
  else if(m=tx.match(/^(?:이번 주|최근 7일) '(.+?)' (\d+)번/))r=exRepeat(m);
  else if(/^지난 할 일 \d+개/.test(tx))r=exLate();
  else if(m=tx.match(/^'(.+?)' 삼진아웃/))r=exSkull(m);
  else if(/^몸무게 7일 평균/.test(tx))r=exWeight();
  if(!r)r=exFallback(ic,tx);
  return r}
function open(li){try{const r=explain(li);if(r)sheet(r.t,r.b)}catch(e){console.error(e);toast('설명을 여는 중 문제가 생겼어요')}}
/* ---------- 경보 줄 꾸미기: ⓘ 표시 + 눌러서 열기 (이미 자기 창이 있는 ⛓·복귀 단추는 그대로) ---------- */
function deco(){
  const ul=$('alerts');if(!ul)return;
  ul.querySelectorAll('li').forEach(li=>{
    if(li.dataset.chain98||li.dataset.x164)return;
    const tx=li.textContent||'';if(/지금은 특별한 경보가 없어요/.test(tx))return;
    li.dataset.x164='1';li.classList.add('x164');li.setAttribute('role','button');li.tabIndex=0;
    li.title=li.title||'눌러서 자세히 — 무슨 뜻인지·왜 떴는지·어떻게 없애는지';
    const sp=li.querySelector('.ic+span');if(sp&&!sp.querySelector('.i164'))sp.insertAdjacentHTML('beforeend',' <span class="i164 tiny muted" aria-hidden="true">ⓘ</span>')})}
render=(function(prev){return function(){const r=prev.apply(this,arguments);try{deco()}catch(e){console.error(e)}return r}})(render);
document.addEventListener('click',e=>{
  const li=e.target.closest&&e.target.closest('#alerts li.x164');
  if(li&&!e.target.closest('button,a,input,select,label')){e.preventDefault();e.stopPropagation();open(li);return}
  const row=e.target.closest&&e.target.closest('[data-d164]');
  if(row){e.preventDefault();e.stopPropagation();openBack(row.dataset.d164);return}
  const h=e.target.closest&&e.target.closest('[data-h164]');
  if(h){e.preventDefault();e.stopPropagation();openHelp();return}
},true);
/* v13.61: 설명 창 안 '할 일 열기'·할 일 이름 단추가 먹통이던 것 — v5g의 data-ctask 처리는 `!b.matches('button')`라 <button data-ctask>를 건너뜀(칩·줄은 button이 아니라 열렸음).
   이 창(sheetCtx.x164) 안의 data-ctask 단추는 여기서 직접: 창을 닫고 그 할 일 상세를 엶. */
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('#sheet [data-ctask]');if(!b||!sheetCtx||!sheetCtx.x164)return;
  const id=b.dataset.ctask;e.preventDefault();e.stopPropagation();
  if(!TASKS[id]){try{toast('이 할 일을 찾을 수 없어요(이미 끝냈거나 지웠을 수 있어요)')}catch(_){}return}
  closeSheet();setTimeout(()=>openTaskSheet(id),0)},true);
document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const li=e.target&&e.target.closest&&e.target.closest('#alerts li.x164,[data-d164]');if(!li||e.target!==li)return;e.preventDefault();li.click()},true);

/* ---------- ② 돌아보기 '🌱 다시 일어난 증거' ---------- */
function openBack(k){
  const b=(C.back93||{})[k];if(!b)return;
  const n=+b.n||1,from=addDays(k,-n),to=addDays(k,-1),days=[];
  for(let i=0;i<n;i++){const d=addDays(from,i),t=downOf(d),v=(DAYS[d]&&hasData(DAYS[d]))?Math.round(overallOf(DAYS[d])):null;
    days.push(`<li>${dl(d)} — ${t?FR[t]:'지금 보면 기준 밖이에요(그 뒤 기록이 바뀌었을 수 있어요)'}${t==='low'&&v!=null?` <span class="tiny muted">(컨디션 ${v} < ${thr()})</span>`:''}</li>`)}
  const e=b.e&&((DAYS[k]&&DAYS[k].entries)||[]).find(x=>x.id===b.e);
  sheet(`🌱 ${dl(k)} 돌아옴`,
    sec(`넘어진 때 · ${n}일`,`<ul class="small" style="margin:0 0 0 18px;padding:0">${days.join('')}</ul>`+mut(`${n>1?`${dl(from)}부터 ${dl(to)}까지 이어서`:`${dl(to)} 하루`} 내려가 있었어요.`))
    +sec('일어선 때',par(`${dl(k)}에 ${e?`<b>‘${esc(e.name||'기록')}’</b>${e.t?' ('+esc(e.t)+')':''}`:'좋은 기록 하나'}를 남겨서 <b>${n>1?n+'일 만에':'하루 쉬고'}</b> 돌아왔어요.`))
    +mut('넘어졌다 = 쉬는 날 표시 · 컨디션 '+thr()+' 미만 · 기록 빈 날 중 하나. 일어선다 = 그다음 날 좋은 기록을 처음 남김. 못 한 날이 있어도 다시 오는 게 기록으로 쌓여요.'))}
function openHelp(){
  const B=C.back93||{},ks=Object.keys(B).sort();
  sheet('🌱 다시 일어난 증거란?',
    sec('돌아온 횟수',par('내려간 날(넘어진 날)이 있은 다음 날 <b>좋은 기록을 처음 남긴 날</b>의 수예요. 한 번 쌓이면 줄지 않아요.'))
    +sec('넘어졌다는 건?',par(`<b>😴 쉼</b> — ☝ 오늘은 하나만(쉬는 날)로 표시한 날<br><b>🥀 힘든 날</b> — 그날 컨디션(HP)이 ${thr()} 미만이던 날<br><b>📭 비운 날</b> — 기록이 하나도 없던 날(첫 기록 이후)`))
    +sec('일어섰다는 건?',par('그다음 날 좋은 기록(행동·할 일·루틴·용기)을 하나라도 처음 남기는 거예요. 크기는 상관없어요.'))
    +sec('평균 · 마지막',par('<b>평균</b>은 쉰 날이 평균 며칠이었는지, <b>마지막</b>은 가장 최근에 돌아온 날이에요. "하루 쉬고 돌아옴"은 하루만 내려갔다가 바로 다음 날 돌아왔다는 뜻이에요.'))
    +mut(`지금까지 ${ks.length}번. 줄을 누르면 그 복귀의 날짜·이유를 자세히 봐요.`))}
})();
