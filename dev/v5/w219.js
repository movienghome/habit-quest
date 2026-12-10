/* v13.123 (w219): 🍅 뽀모도로 창 새 모양 — 모던·미니멀 (사용자 12/10: 안 '서클 + 구석 미니 병'과 새 창 시안 합치기)
   창이 열릴 때(`pOpen88` 맨 바깥 감쌈) 이미 그려진 마크업을 DOM으로 정리 — 기능·아이디(`#p88time`·`#p88el`·`.p88start`·`data-p88`…)는 그대로, 보이는 모양만 바꿈.
   ① 시작 화면: 종류 칩 → 서클(집중 분 `25:00` + `집중 25 · 쉬기 5 · 긴 휴식 15`, 누르면 시간 칸이 펼쳐짐) → ▶ 시작 → 한 줄 접힘 `🔮 구슬 · ✓ 할 일 · 🃏 카드`(눌러서 고침)
   ② 도는 중: 서클 안에 남은 시간(`#p88time`)·지난 시간, 서클 줄은 `pTick88` 뒤에서 매번 그림(`ring219`), 단추는 아래 한 줄, 딴짓은 글자 단추, 플로팅·바깥 창·전체 화면은 작은 한 줄
   ③ 아래는 `오늘 | 이번 주 | 기록` 탭(`TAB219`) — 오늘=요약·집중 통계, 이번 주=7일 막대·종류별, 기록=날짜 고르기·고치기(w218 `paint218`)·중복 점검. 옛 `📊 통계 · 기록` 접힘은 숨김(그대로 있음 — w215·w218 단추 자리)
   새 저장 키 없음(탭은 이 세션만). */
(function(){
const CSS=`
#sheetC.p219 .sh h3{font-weight:700;letter-spacing:-.01em}
#sheetC.p219 .p88kinds{gap:6px;flex-wrap:wrap}
#sheetC.p219 .p88k .chipbtn{border-radius:999px;border:1px solid var(--line);background:transparent;padding:6px 14px;font-size:13px}
#sheetC.p219 .p88k .chipbtn[aria-pressed=true]{background:var(--ink);color:var(--panel);border-color:var(--ink)}
.p219r{position:relative;width:min(62vw,216px);aspect-ratio:1;margin:14px auto 4px}
.p219r svg{position:absolute;inset:0;width:100%;height:100%;fill:none}.p219r svg circle{fill:none;stroke-width:5;stroke-linecap:round}
.p219r .bg{stroke:var(--line)}.p219r .fg{stroke:#2f6b4a;transition:stroke-dashoffset .5s linear}.p219r[data-ph=brk] .fg{stroke:#3f58ad}
.p219r .in{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:0 12%;text-align:center}
.p219r .big{font-size:clamp(40px,12vw,52px);font-weight:200;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1}
.p219r .sub{font-size:11.5px;color:var(--muted);background:none;border:0;padding:2px 4px;cursor:pointer;font-family:inherit}
.p219r .lab{font-size:12px;color:var(--muted)}
#sheetC.p219 .p88run{padding:0;gap:0;text-align:center}#sheetC.p219 .p88run .p88lab,#sheetC.p219 .p88run .p88barw{display:none}
#sheetC.p219 .p88run .p88big{position:static}
#sheetC.p219 .p88act{justify-content:center;gap:10px;margin-top:10px}
#sheetC.p219 .p88act .btn{border-radius:999px;padding:11px 24px}
#sheetC.p219 .p207d{display:flex;flex-direction:column;align-items:center;gap:2px;margin-top:4px}
#sheetC.p219 .p207d .btn{border:0;background:none;color:var(--muted);font-size:12.5px;box-shadow:none}
#sheetC.p219 .p88start{border-radius:999px;display:block;margin:12px auto 0;padding:13px 44px;width:auto}
.p219s{margin:12px 0 0;border:1px solid var(--line);border-radius:14px;padding:0}.p219s>summary{list-style:none;cursor:pointer;padding:10px 14px;font-size:12.5px;color:var(--muted);display:flex;justify-content:space-between;gap:8px}
.p219s>summary::-webkit-details-marker{display:none}.p219s>summary::after{content:'⌄';opacity:.6}.p219s[open]>summary::after{content:'⌃'}.p219s .bd{padding:0 14px 12px;display:grid;gap:8px}
#sheetC.p219 .p207f{justify-content:center;gap:8px;margin:10px 0 0}#sheetC.p219 .p207f .btn{border-radius:999px;border-color:transparent;background:var(--chip,rgba(0,0,0,.05));font-size:12px}
.p219t{display:flex;background:rgba(0,0,0,.05);border-radius:12px;padding:3px;margin:16px 0 8px;font-size:12.5px}.p219t button{flex:1;border:0;background:none;padding:7px 0;border-radius:9px;font-family:inherit;color:var(--muted);cursor:pointer}.p219t button[aria-selected=true]{background:var(--panel);color:var(--ink);font-weight:700;box-shadow:0 1px 3px rgba(0,0,0,.08)}
.p219p[hidden]{display:none}
#sheetC.p219 details.p88d:not(.p219s){display:none}
#sheetC.p219 details.p88d.cfg219{display:block}
#sheetC.p219 .p88sum{display:flex;justify-content:space-between;font-size:13px;margin:4px 0 8px}
`;
let TAB='today',FOLD=false;window.TAB219=()=>TAB;
const C0=653.5;
function ring219(kind){ // kind: 'idle'|'run'
  return `<div class="p219r"><svg viewBox="0 0 220 220" aria-hidden="true"><circle class="bg" cx="110" cy="110" r="104"/><circle class="fg" cx="110" cy="110" r="104" transform="rotate(-90 110 110)" stroke-dasharray="${C0}" stroke-dashoffset="${kind==='idle'?C0:C0}"/></svg><div class="in"></div></div>`}
function upd219(){const r=document.querySelector('#sheetC .p219r');if(!r||!PM88)return;const fg=r.querySelector('.fg');if(!fg)return;
  fg.style.strokeDashoffset=String(C0*(1-Math.min(1,pEl88()/PM88.dur)));r.dataset.ph=PM88.phase==='work'?'work':'brk'}
function sel(el){return el?[...el.querySelectorAll('select')].map(s=>s.selectedOptions[0]&&s.selectedOptions[0].textContent.trim()||''):[]}
function deco219(){
  const sc=$('sheetC');if(!sc||!sheetCtx||!sheetCtx.pomo88)return;
  if(!document.getElementById('st219')){const st=document.createElement('style');st.id='st219';st.textContent=CSS;document.head.appendChild(st)}
  sc.classList.add('p219');if(sc.querySelector('.p219t'))return;
  const run=sc.querySelector('.p88run'),idle=sc.querySelector('.p88set');
  // ── 위: 서클
  if(run&&sc.querySelector('#p88time')){
    const tm=sc.querySelector('#p88time'),lab=sc.querySelector('.p88lab'),el=sc.querySelector('#p88el'),elp=el&&el.closest('p');
    run.insertAdjacentHTML('afterbegin',ring219('run'));const rg=run.querySelector('.p219r'),inn=rg.querySelector('.in');
    const l=document.createElement('div');l.className='lab';l.textContent=lab?lab.textContent.replace(/\s+/g,' ').trim():'';inn.appendChild(l);
    tm.classList.add('big');inn.appendChild(tm);if(elp){elp.style.margin='0';elp.classList.add('lab');inn.appendChild(elp)}
    upd219()}
  else if(idle){
    const kid=(sheetCtx&&sheetCtx.p88k)||pget88().kinds[0].id,g=pget88(kid),k207=idle.querySelector('.p207k');
    const start=idle.querySelector('.p88start');
    const rg=document.createElement('div');rg.innerHTML=ring219('idle');const ringEl=rg.firstChild;ringEl.querySelector('.fg').style.strokeDashoffset='0';ringEl.querySelector('.fg').style.stroke='var(--line)';
    ringEl.querySelector('.in').innerHTML=`<div class="big">${g.w}:00</div><button type="button" class="sub" data-p219="time">집중 ${g.w} · 쉬기 ${g.b} · 긴 휴식 ${g.lb} ✎</button>`;
    const kinds=idle.querySelector('.p88kinds');kinds.after(ringEl);
    // 접힘: 시간 + 구슬·할 일·카드
    const labs=[...idle.querySelectorAll('label.p88jar')],notes=[...idle.querySelectorAll(':scope>p.tiny')];
    const jv=labs.map(l=>sel(l)[0]||'').map(t=>t.replace(/^자동 · /,'').replace(/^구슬 없음.*/,'없음'));
    const det=document.createElement('details');det.className='p219s';det.dataset.p219='fold';
    det.innerHTML=`<summary><span>🔮 ${esc(jv[0]||'')} · ✓ ${/^자동/.test(sel(labs[1])[0]||'')?'자동':esc(jv[1]||'')} · 🃏 ${/^자동/.test(sel(labs[2])[0]||'')?'자동':esc(jv[2]||'')}</span></summary><div class="bd"></div>`;
    const bd=det.querySelector('.bd');if(k207)bd.appendChild(k207);labs.forEach(l=>bd.appendChild(l));notes.forEach(n=>bd.appendChild(n));
    det.open=FOLD;det.addEventListener('toggle',()=>{FOLD=det.open});
    start.before(det);
    // 시작 버튼을 서클 바로 아래로
    ringEl.after(start);
  }
  // ── 아래 탭
  const sum=sc.querySelector('.p88sum'),d1=sc.querySelector('details.p88d'),flo=sc.querySelector('.p207f');
  const tabs=document.createElement('div');tabs.className='p219t';tabs.setAttribute('role','tablist');
  tabs.innerHTML=[['today','오늘'],['week','이번 주'],['rec','기록']].map(([k,t])=>`<button type="button" role="tab" data-p219="tab:${k}" aria-selected="${k===TAB}">${t}</button>`).join('');
  const P=(k)=>{const d=document.createElement('div');d.className='p219p';d.dataset.tab=k;d.hidden=k!==TAB;return d};
  const pt=P('today'),pw=P('week'),pr=P('rec');
  if(flo)flo.after(tabs);else (sum||d1).before(tabs);
  tabs.after(pt,pw,pr);
  if(sum){const more=[];let n=sum.nextElementSibling;while(n&&!(n.matches&&n.matches('details.p88d'))){const nx=n.nextElementSibling;if(!n.classList.contains('p219t')&&!n.classList.contains('p219p')&&!n.classList.contains('p207f'))more.push(n);n=nx}
    pt.appendChild(sum);more.forEach(m=>pt.appendChild(m))}
  if(d1){const days=d1.querySelector('.p88days');if(days)pw.appendChild(days);
    const uls=[...d1.querySelectorAll(':scope>ul.p88ul, :scope>p.tiny')];
    const wk=uls.find(u=>u.tagName==='P'&&/종류별/.test(u.textContent));if(wk){pw.appendChild(wk);const u=wk.nextElementSibling;if(u&&u.tagName==='UL')pw.appendChild(u)}
    const b214=d1.querySelector('.b214');
    pr.innerHTML='<div class="p219rec"></div>';if(b214){const c=document.createElement('div');c.style.marginTop='8px';c.innerHTML='<button type="button" class="btn ghost sm" data-p214="open">🔍 중복 의심 기록 점검·정리</button>';pr.appendChild(c)}}
  // 시간 설정 접기 단추
  if(TAB==='rec')try{paint218()}catch(e){}
  // 설정 접힘(⚙)은 아래에 그대로(마지막 details)
  const dets=sc.querySelectorAll('details.p88d');if(dets.length>1)dets[dets.length-1].classList.add('cfg219');
}
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-p219]');if(!b||!b.closest('#sheetC'))return;
  const a=b.dataset.p219;
  if(a==='time'){e.preventDefault();e.stopPropagation();const f=document.querySelector('#sheetC .p219s');if(f){f.open=true;FOLD=true;f.scrollIntoView({block:'nearest',behavior:'smooth'})}}
  else if(a.startsWith('tab:')){e.preventDefault();e.stopPropagation();TAB=a.slice(4);
    document.querySelectorAll('#sheetC .p219t button').forEach(x=>x.setAttribute('aria-selected',x.dataset.p219==='tab:'+TAB?'true':'false'));
    document.querySelectorAll('#sheetC .p219p').forEach(x=>{x.hidden=x.dataset.tab!==TAB});
    if(TAB==='rec'){try{window.day218&&window.day218();paint218()}catch(x){console.error(x)}}}
},true);
pOpen88=(function(prev){return function(){const r=prev.apply(this,arguments);try{deco219()}catch(e){console.error(e)}return r}})(pOpen88);
setInterval(()=>{try{upd219()}catch(e){}},500);   // pTick88은 setInterval에 원본이 물려 있어 감쌀 수 없음 → 서클은 따로 갱신
})();
