/* v13.81 (w199): 😶 피하고 있어요 업데이트 — 한 화면 추천 · ✂ 여러 조각 쪼개기 · 🔧 다시 정하기 · 🕊 당당하게 미루기(주 N회는 안/못 함·자리 옮기기로 이어짐)
   (사용자 12/6 "피하고 있어요 기능 한번 더 업데이트 — 쪼개기·다시 정하기도 기능 업데이트가 필요" → 시안 previews/피하고있어요-개선안.png 승인)
   · 옛 3단계(알아차리기 → 꼭 해야 하나 → 작게 하기, `ui.av65.step`)를 `avHTML65` 다시 선언으로 한 화면으로: 이유 칩(`data-av65why`, v5v 핸들러 그대로) → 이유에 맞는 행동이 맨 위 '추천'
     (잘 못할까 봐·지루해·그냥=🌱 10분만 · 막막해·뭘 할지 모르겠어=✂ 쪼개기 · 지쳤어=🕊 미루기) → ✂ 쪼개기 · 🌱 10분만(`data-av65="taste"`) · 🔧 다시 정하기 · 🕊 당당하게 미루기 · 🏹 그냥 시작(`data-av65="go"`).
     숨 고르기(`#br65`)는 접힌 `<details>`, ⚔ 용기 체크(`#av65brave`)는 맨 아래. 세 번 이상 피한 할 일(`t.av65>=3`)은 쪼개기·다시 정하기를 권하는 한 줄.
   · 새 단추는 v5v 핸들러(알 수 없는 `data-av65` 값이면 창을 닫고 횟수를 셈)와 안 겹치게 `data-av199`만 씀. 보기 전환은 `ui.av65.view`(main|split|redo|later).
   · ✂ 쪼개기: 한 줄에 조각 하나(번호·`-` 제거, `(15분)` 있으면 길이) → 원래 할 일 밑 묶음(`k.parent=t.id`, split65와 같은 모양)으로 · 날짜 `오늘부터 하나씩`(오늘·내일·모레…) / `오늘 전부` / `날짜 고르기`.
   · 🔧 다시 정하기: 길이(`t.dur`) · 날짜(한 번짜리) · 이름 · 주 횟수(주 N회 `t.rep.n`, 계속) · 왜 해야 하는지 한 줄(`t.reframe`/`t.why65`, 옛 2단계 '해야 해요'). 고치면 알림 되돌리기.
   · 🕊 미루기: 주 N회(`wx91`)는 오늘 자리 `🚫 안/못 함`(`skipSlot198`)·`⏩ 자리 다른 날로`(`moveSlot198`), 반복은 오늘 건너뛰기(`skipToday61`), 한 번짜리는 내일·주말·다음 주(`data-av65to`)·날짜 고르기(`dayMenu130`). */
(function(){
const REC={fear:'taste',big:'split',bore:'taste',tired:'later',unclear:'split',dunno:'taste'};
const ACT=[['split','✂ 쪼개기','조각 여러 개로 나눠 오늘·내일에 놓아요'],['taste','🌱 10분만','지나면 멈춰도 돼요 · +'+(typeof TASTE65_XP!=='undefined'?TASTE65_XP:'')+' XP'],['redo','🔧 다시 정하기','길이·날짜·이름·횟수를 지금 나한테 맞게'],['later','🕊 당당하게 미루기','☠ 없이 · 주 N회는 오늘 자리 안/못 함·옮기기'],['go','🏹 그냥 시작','감정은 두고 몸부터. 시작하면 동기가 따라와요']];
const td=()=>midKey68();
const isWk=t=>!!(t&&typeof wx91==='function'&&wx91(t));
const meta=t=>[t.rep&&t.rep.f==='x'?`주 ${t.rep.n||'?'}회`:'',t.dur?(t.dur>=60&&t.dur%60===0?(t.dur/60)+'시간':t.dur+'분'):''].filter(Boolean).join(' · ');
function head(t){return `<div class="sh"><h3>😶 피하고 있어요</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div><p style="margin:6px 0 8px"><b>${esc(t.title)}</b> ${meta(t)?`<span class="tiny muted">${esc(meta(t))}</span>`:''}</p>`}
const back=`<button type="button" class="btn ghost" data-av199="main">← 뒤로</button>`;
const act=(k,l,s,rec)=>k==='taste'||k==='go'?`<button type="button" class="st65b${rec?' rec199':''}" data-av65="${k}"><b>${l}${rec?' <span class="tiny rc199">· 추천</span>':''}</b><span class="tiny muted">${s}</span></button>`
  :`<button type="button" class="st65b${rec?' rec199':''}" data-av199="${k}"><b>${l}${rec?' <span class="tiny rc199">· 추천</span>':''}</b><span class="tiny muted">${s}</span></button>`;
function mainH(A,t){const R=AVR65.find(x=>x[0]===A.why),rec=REC[A.why]||'';
  const order=ACT.slice().sort((a,b)=>(b[0]===rec)-(a[0]===rec));
  return head(t)+`<p class="small" style="margin:0 0 6px">'나 지금 피하고 있네.' 평가하지 말고 알아차려요. 왜 피하는 것 같아요? <span class="muted">(고르면 맞는 행동을 추천해요)</span></p>
    <div class="row" style="gap:6px;flex-wrap:wrap">${AVR65.map(([k,l])=>`<button class="chipbtn ${A.why===k?'on':''}" data-av65why="${k}" aria-pressed="${A.why===k}">${l}</button>`).join('')}</div>
    ${R?`<div class="av65kind">💛 ${esc(R[2])}</div>`:''}
    ${(t.av65||0)>=3?`<p class="tiny" style="margin:8px 0 0;color:var(--brave)">벌써 ${(t.av65||0)+1}번째예요. 크기가 안 맞을 수 있어요 — ✂ 쪼개기나 🔧 다시 정하기를 해 봐요.</p>`:''}
    <div class="st65" style="display:grid;gap:6px;margin-top:10px">${order.map(([k,l,s])=>act(k,l,s,k===rec)).join('')}</div>
    <details style="margin-top:8px"><summary class="tiny muted" style="cursor:pointer">🌬 숨 고르기 먼저 (3초 들이쉬고 7초 내쉬기)</summary><div class="br65" id="br65"><div class="ball"></div><span class="small" id="br65t">🌬 숨 고르기: 3초 들이쉬고 7초 내쉬기</span><button class="btn ghost sm" data-av65="breathe">시작</button></div></details>
    <label class="row small" style="gap:6px;margin-top:10px"><input type="checkbox" id="av65brave" ${A.brave||t.brave?'checked':''} ${t.brave?'disabled':''}> ⚔️ 피하던 일에 맞서는 거니까 <b>용기</b>로 표시 (끝내면 치명타)</label>`}
function splitH(A,t){const pm=A.pm||'seq';
  return head(t)+`<p class="small" style="margin:0 0 6px"><b>✂ 쪼개기</b> · 한 줄에 조각 하나, 10~30분 안에 끝날 크기로</p>
    <textarea id="s199" rows="4" maxlength="600" style="width:100%;box-sizing:border-box" placeholder="예) 자료 모으기 (10분)&#10;장면 목록 5줄 (15분)&#10;1장면 대충 쓰기 (25분)" autocomplete="off"></textarea>
    <div class="row" style="gap:6px;flex-wrap:wrap;margin:8px 0;align-items:center"><span class="tiny muted">이 조각들을</span>${[['seq','오늘부터 하나씩'],['all','오늘 전부'],['pick','날짜 고르기']].map(([k,l])=>`<button type="button" class="chipbtn${pm===k?' on':''}" data-av199pm="${k}" aria-pressed="${pm===k}">${l}</button>`).join('')}<input type="date" id="s199d" value="${addDays(td(),1)}" min="${td()}" ${pm==='pick'?'':'hidden'}></div>
    <p class="tiny muted" style="margin:0 0 8px">원래 할 일 <b>${esc(t.title)}</b>은 그대로 두고, 조각은 그 밑 묶음으로 들어가요. 번호나 <code>-</code>를 앞에 써도 돼요.</p>
    <div class="row" style="gap:6px"><button type="button" class="btn go" data-av199="mk">조각 만들기</button>${back}</div>`}
function redoH(A,t){const wk=isWk(t),one=!(t.rep&&t.rep.f);
  const len=[25,60,90].filter(m=>m<(t.dur||1e9)||!t.dur);
  const items=[];
  if(len.length)items.push(`<div class="st65b"><b>⏱ 길이 줄이기</b><span class="tiny muted">${t.dur?`지금 ${meta(t).split(' · ').pop()} → `:''}골라요</span><span class="row" style="gap:6px;flex-wrap:wrap;margin-top:4px">${len.map(m=>`<button type="button" class="chipbtn" data-av199len="${m}">${m>=60&&m%60===0?(m/60)+'시간':m+'분'}</button>`).join('')}</span></div>`);
  if(one)items.push(`<button type="button" class="st65b" data-av199="date"><b>📅 날짜 바꾸기</b><span class="tiny muted">내일·주말·다음 주·날짜 고르기 · ☠ 없이</span></button>`);
  items.push(`<div class="st65b"><b>✏ 이름 작게 다시 쓰기</b><span class="row" style="gap:6px;margin-top:4px"><input id="r199n" maxlength="80" value="${esc(t.title)}" style="flex:1;min-width:140px" autocomplete="off"><button type="button" class="btn go sm" data-av199="name">고치기</button></span></div>`);
  if(wk&&(t.rep.n||0)>1)items.push(`<div class="st65b"><b>🔁 주 횟수 줄이기</b><span class="tiny muted">지금 주 ${t.rep.n}회 → 계속 이 횟수로 바뀌어요</span><span class="row" style="gap:6px;flex-wrap:wrap;margin-top:4px">${[t.rep.n-1,t.rep.n-2].filter(n=>n>=1).map(n=>`<button type="button" class="chipbtn" data-av199n="${n}">주 ${n}회</button>`).join('')}</span></div>`);
  items.push(`<div class="st65b"><b>💬 왜 해야 하는지 한 줄</b><span class="row" style="gap:6px;margin-top:4px"><input id="r199w" maxlength="80" placeholder="예: 미루면 계속 스트레스 · 빨리 하고 쉬자" value="${esc(t.reframe||'')}" style="flex:1;min-width:140px" autocomplete="off"><button type="button" class="btn go sm" data-av199="why">저장</button></span></div>`);
  return head(t)+`<p class="small" style="margin:0 0 6px"><b>🔧 다시 정하기</b> · 지금 나한테 맞게 한 가지만 고쳐요</p><div class="st65" style="display:grid;gap:6px">${items.join('')}</div><p class="tiny muted" style="margin:8px 0">고치면 알림에서 되돌릴 수 있어요. 점수·☠ 영향 없음.</p>${back}`}
function laterH(A,t){const wk=isWk(t),k=td(),hasToday=wk&&t.sl91&&t.sl91[k]!==undefined,rep=!!(t.rep&&t.rep.f);let body='';
  if(wk){body=hasToday?`<button type="button" class="st65b" data-av199="skipslot"><b>🚫 오늘(${esc(fmtD(k))}) 안/못 함</b><span class="tiny muted">오늘 자리만 시간표에서 사라져요 · 주 횟수 그대로 · ☠ 없음</span></button>
      <button type="button" class="st65b" data-av199="moveslot"><b>⏩ 오늘 자리 다른 날로</b><span class="tiny muted">내일·주말·날짜 고르기 · 시각·길이 그대로</span></button>`
    :`<p class="small muted" style="margin:0">오늘은 이 할 일의 자리가 시간표에 없어요. 다른 날 자리는 시간표 블록을 우클릭(폰은 꾹)해서 🚫 안/못 함·⏩ 미루기를 해요.</p>`}
  else if(rep)body=`<button type="button" class="st65b" data-av199="skiprep"><b>⏭ 오늘은 건너뛰기</b><span class="tiny muted">다음 차례로 · ☠ 없음</span></button>`;
  else{const sat=(()=>{let d=td();while(new Date(d+'T00:00').getDay()!==6)d=addDays(d,1);return d===td()?addDays(d,7):d})();
    body=`<div class="st65sp">${[['내일',addDays(td(),1)],['주말',sat],['다음 주',addDays(weekStart(td()),7)]].map(([l,d])=>`<button type="button" class="chipbtn" data-av65to="${d}">${l} <small class="muted">${esc(fmtD(d))}</small></button>`).join('')}<button type="button" class="chipbtn" data-av199="date">📅 날짜 고르기</button></div><p class="tiny muted" style="margin:6px 0 0">누가 기다리는 일이면 먼저 알려요. ☠ 없이 옮겨요.</p>`}
  return head(t)+`<p class="small" style="margin:0 0 6px"><b>🕊 당당하게 미루기</b> · ${wk?`${esc(t.title)}는 주 ${t.rep.n||''}회 할 일이라 이렇게 해요`:'미뤄도 돼요. 대신 당당하게'}</p><div class="st65" style="display:grid;gap:6px">${body}</div><p style="margin:10px 0 0">${back}</p>`}
avHTML65=function(){const A=ui.av65||{},t=TASKS[A.id];if(!t)return '';const v=A.view||'main';
  return v==='split'?splitH(A,t):v==='redo'?redoH(A,t):v==='later'?laterH(A,t):mainH(A,t)};
// 이름·길이·날짜 고치기 + 되돌리기 (알림)
function edit(t,label,undo){saveTask(t);closeSheet();render();toastAct(label,'되돌리기',()=>{undo();saveTask(t);render()},7000)}
function moveTo(t,k){const o={due:t.due,time:t.time,sk:t.skull};t.due=k;delete t.time;edit(t,`${dueLabel(k)}로 옮겼어요 (☠ 없이)`,()=>{t.due=o.due;if(o.time)t.time=o.time;if(o.sk)t.skull=o.sk})}
function dayPick(t,cb,title){const sc=$('sheetC'),b=sc&&sc.querySelector('[data-av199="date"],[data-av199="moveslot"]');const r=(b||document.body).getBoundingClientRect();
  dayMenu130(r.left,Math.max(8,r.top),{title,base:t.due||td(),cur:t.due,onPick:cb})}
addEventListener('click',e=>{
  const pm=e.target.closest&&e.target.closest('[data-av199pm]');
  if(pm&&ui.av65){e.preventDefault();e.stopImmediatePropagation();ui.av65.pm=pm.dataset.av199pm;document.querySelectorAll('[data-av199pm]').forEach(x=>{const on=x===pm;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});const d=$('s199d');if(d)d.hidden=ui.av65.pm!=='pick';return}
  const ln=e.target.closest&&e.target.closest('[data-av199len]'),nn=e.target.closest&&e.target.closest('[data-av199n]'),b=e.target.closest&&e.target.closest('[data-av199]');
  if(!ui.av65||!(ln||nn||b))return;const A=ui.av65,t=TASKS[A.id];if(!t)return;e.preventDefault();e.stopImmediatePropagation();
  if(ln){const m=+ln.dataset.av199len,o=t.dur;t.dur=m;edit(t,`'${t.title}' 길이를 ${m}분으로 줄였어요`,()=>{if(o)t.dur=o;else delete t.dur});return}
  if(nn){const n=+nn.dataset.av199n,o=t.rep.n;t.rep.n=n;edit(t,`'${t.title}' 주 ${n}회로 바꿨어요 (계속)`,()=>{t.rep.n=o});return}
  const k=b.dataset.av199;
  if(['main','split','redo','later'].includes(k)){A.view=k;avRedraw65();return}
  if(k==='date'){dayPick(t,d=>moveTo(TASKS[t.id]||t,d),`📅 '${esc(t.title.slice(0,16))}' 언제로?`);return}
  if(k==='skipslot'){closeSheet();skipSlot198(t,td());return}
  if(k==='skiprep'){closeSheet();skipToday61(t);return}
  if(k==='moveslot'){dayPick(t,d=>{closeSheet();moveSlot198(TASKS[t.id]||t,td(),d)},`⏩ '${esc(t.title.slice(0,14))}' 오늘 자리 언제로?`);return}
  if(k==='name'){const v=(($('r199n')||{}).value||'').trim();if(!v){toast('이름을 적어주세요');return}if(v===t.title){toast('이름이 그대로예요');return}const o=t.title;t.title=v;edit(t,`이름을 '${v}'로 고쳤어요`,()=>{t.title=o});return}
  if(k==='why'){const v=(($('r199w')||{}).value||'').trim();if(!v){toast('한 줄을 적어주세요');return}const o={r:t.reframe,w:t.why65};if(!t.reframe)t.reframe=v;else t.why65=v;edit(t,'왜 해야 하는지 적었어요 💭',()=>{if(o.r)t.reframe=o.r;else delete t.reframe;if(o.w)t.why65=o.w;else delete t.why65});return}
  if(k==='mk'){const raw=(($('s199')||{}).value||'');
    const ps=raw.split(/\n+/).map(l=>l.replace(/^\s*(\d+[.)]|[-*•·])\s*/,'').trim()).filter(Boolean).slice(0,12).map(l=>{let dur=0;const m=/[（(]\s*(\d{1,3})\s*분\s*[）)]/.exec(l)||/(\d{1,3})\s*분/.exec(l);if(m){dur=Math.max(5,Math.min(240,+m[1]));if(/[（(]/.test(m[0]))l=l.replace(m[0],'').trim()}return {title:l.slice(0,60),dur}}).filter(p=>p.title);
    if(!ps.length){toast('조각을 한 줄에 하나씩 적어주세요');return}
    const mode=A.pm||'seq',pick=(($('s199d')||{}).value||'');if(mode==='pick'&&!/^\d{4}-\d\d-\d\d$/.test(pick)){toast('날짜를 골라요');return}
    avBrave65(t);t.av65=(t.av65||0)+1;if(t.skull){t.skull=0}saveTask(t);
    const ids=ps.map((p,i)=>{const d=mode==='all'?td():mode==='pick'?pick:addDays(td(),i);const c=newTask({title:p.title,list:t.list,due:d,dur:p.dur||15,effort:(p.dur||15)<=15?'quick':''});c.parent=t.id;saveTask(c);return c.id});
    closeSheet();render();toastAct(`✂ 조각 ${ids.length}개를 '${t.title}' 묶음에 넣었어요`,'되돌리기',()=>{ids.forEach(id=>{try{deleteTask(id)}catch(x){}});render()},8000);return}
},true);
})();
