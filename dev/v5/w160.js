/* ================= v13.44 (12/2 오후, 사용자 요청): 세부 옵션 끌어서 순서 · 옵션 삭제 되돌리기 · 기준형 카드 표시 =================
   ① 옵션 표(카드 편집 → 세부 옵션) 줄 맨 앞 ⋮⋮ 손잡이를 끌어 순서 바꾸기 — 기존 끌기(`data-drag="row:id"`+`data-drop="reorder:opts160"`)에 얹고,
      놓으면 `a.opts` 순서만 바꿈(옵션 id·기록 연결 그대로). 바꾸면 편집 창을 다시 그림(＋ 옵션·× 삭제와 같은 길).
   ② × 삭제 → 알림 '되돌리기' + 옵션 표 아래 `↩ '이름' 되돌리기` 단추(폰은 알림이 창 뒤에 가려서). 원래 자리·값·id 그대로.
   ③ 기준형 카드(`mixed149`: 옵션마다 ▲·▼가 섞임)는 카드 겉모양이 나쁜/좋은 카드처럼 보이던 것을 글자 `⇄ 기준형`으로 — 기록하기 줄(이중 테두리 □ + 점수 칸 자리에 `⇄ 기준형`),
      편집 목록 마크(▲/▼ → ⇄), 편집 창 제목(▲/▼ → ⇄). 카드 목록 메타 칩은 w149 metaChips가 `⇄ 기준형 🔋+6 ~ −25`로. 색만으로 구분하지 않음(글자·테두리 모양). */
(function(){
const mixedA=a=>{try{return !!(a&&typeof window.mixed149==='function'&&window.mixed149(a))}catch(e){return false}};
const cardOf=id=>(C.actions||[]).find(x=>x&&x.id===id);
const curCard=()=>{const S=window.sheetCtx||(typeof sheetCtx!=='undefined'?sheetCtx:null);return S&&S.aedit?cardOf(S.aedit):null};

/* ---- ③ 기준형 표시 ---- */
function decoMix160(){
  document.querySelectorAll('.act[data-info^="act:"]').forEach(el=>{const a=cardOf(el.dataset.info.slice(4)),m=mixedA(a);
    el.classList.toggle('mix160',m);
    {const n=el.querySelector('.n'),f=n&&n.firstChild;   // 이름 앞 ▲/▼ (거르기 '모두'일 때 w5 템플릿이 찍음) → 섞인 카드는 ⇄
      if(f&&f.nodeType===3){if(m&&/^[▲▼] /.test(f.nodeValue))f.nodeValue='⇄ '+f.nodeValue.slice(2)}}
    if(m){const x=el.querySelector('.xp');if(x&&!x.classList.contains('mixt160')){x.classList.add('mixt160');x.textContent='⇄ 기준형';x.title='기준형 카드 — 옵션마다 좋음·나쁨이 달라요(눌러서 옵션 고르기)'}}});
  document.querySelectorAll('.dchip [data-aedit]').forEach(bt=>{const ch=bt.closest('.dchip'),a=cardOf(bt.dataset.aedit),m=mixedA(a);ch.classList.toggle('mix160c',m);
    if(m){const b=ch.querySelector('.bn > b');if(b&&b.textContent!=='⇄'){b.textContent='⇄';b.setAttribute('aria-label','기준형');b.title='기준형 카드'}}});
  document.querySelectorAll('.erow2[data-rowid] .mk').forEach(mk=>{const a=cardOf(mk.closest('.erow2').dataset.rowid);
    if(mixedA(a)){mk.className='mk mix160m';mk.textContent='⇄';mk.title='기준형 카드'}})}
window.hdr160=function(){const a=curCard(),sel=document.querySelector('#sheetC [data-ae="type"]');if(!a||!sel)return;
  const m=mixedA(a);let c=sel.parentElement.querySelector('.mixchip160');
  if(m&&!c){sel.insertAdjacentHTML('afterend','<span class="g96 mixc160 mixchip160" title="옵션마다 좋음(▲)·나쁨(▼)이 달라요 — 종류 칸은 옵션에 판정이 없을 때의 기본값">⇄ 기준형 카드</span>')}
  else if(!m&&c)c.remove();
  sel.title=m?'기본값(옵션마다 판정이 따로 있어요)':''};
render=(function(prev){return function(){const r=prev.apply(this,arguments);try{decoMix160()}catch(e){console.error(e)}return r}})(render);

/* ---- ① 옵션 표 끌기 손잡이 ---- */
function decoDD160(){const a=curCard();if(!a||!(a.opts||[]).length)return;const sc=document.getElementById('sheetC');if(!sc)return;
  const tb=sc.querySelector('.vtable.cr150t')||sc.querySelector('.vtable.tp149t');if(!tb||tb.classList.contains('dd160'))return;
  tb.classList.add('dd160');tb.dataset.drop='reorder:opts160';
  [...tb.querySelectorAll(':scope > .vrow')].forEach(rw=>{
    if(rw.classList.contains('head')){rw.insertAdjacentHTML('afterbegin','<span></span>');return}
    const nm=rw.querySelector('[data-aeo][data-f="name"]');if(!nm)return;const o=a.opts[+nm.dataset.aeo];if(!o)return;
    rw.dataset.rowid=o.id;
    rw.insertAdjacentHTML('afterbegin',`<span class="hand160" data-drag="row:${esc(o.id)}" data-dragmode="now" title="끌어서 순서 바꾸기" aria-label="${esc(o.name)} 끌어서 순서 바꾸기">⋮⋮</span>`)})}
dndEnd=(function(prev){return function(x,y){const d=DND&&DND.drop;
  if(d&&d.type==='reorder'&&d.col==='opts160'){const id=DND.id;dndAbort();const a=curCard();if(!a||!a.opts)return;
    const o=a.opts.find(z=>z.id===id);if(!o)return;const rest=a.opts.filter(z=>z!==o);let i=d.before?rest.findIndex(z=>z.id===d.before):rest.length;if(i<0)i=rest.length;
    if(rest.indexOf(o)===-1&&a.opts.indexOf(o)===i)return;
    rest.splice(i,0,o);a.opts=rest;save('config');openActionEditor(a.id);toast('옵션 순서를 바꿨어요');return}
  return prev.apply(this,arguments)}})(dndEnd);

/* ---- ② 삭제 되돌리기 ---- */
window.OU160=null;
function undo160(){const u=window.OU160;if(!u)return;window.OU160=null;const a=cardOf(u.aid);if(!a)return;a.opts=a.opts||[];
  if(a.opts.some(x=>x.id===u.o.id))return;a.opts.splice(Math.min(u.i,a.opts.length),0,u.o);save('config');
  const S=typeof sheetCtx!=='undefined'?sheetCtx:null;if(S&&S.aedit===a.id)openActionEditor(a.id);else render()}
addEventListener('click',e=>{const t=e.target&&e.target.closest;if(!t)return;
  const u=e.target.closest('[data-ou160]');if(u){e.preventDefault();e.stopPropagation();undo160();return}
  const b=e.target.closest('[data-aeodel]');if(!b)return;const a=curCard();if(!a||!a.opts)return;const i=+b.dataset.aeodel,o=a.opts[i];if(!o)return;
  e.preventDefault();e.stopPropagation();
  const snap=JSON.parse(JSON.stringify(o));a.opts.splice(i,1);if(!a.opts.length)delete a.opts;save('config');window.OU160={aid:a.id,o:snap,i};
  openActionEditor(a.id);toastAct(`옵션 '${snap.name}' 지웠어요`,'되돌리기',undo160,7000)},true);
function decoOU160(){const a=curCard(),u=window.OU160;if(!u||!a||u.aid!==a.id)return;const sc=document.getElementById('sheetC');if(!sc||sc.querySelector('[data-ou160]'))return;
  const add=sc.querySelector('[data-aeoadd]');if(add)add.insertAdjacentHTML('afterend',`<div class="ou160"><button type="button" class="chipbtn" data-ou160="1">↩ '${esc(u.o.name)}' 되돌리기</button></div>`)}

openActionEditor=(function(prev){return function(id){
  if(window.OU160&&window.OU160.aid&&id&&window.OU160.aid!==id)window.OU160=null;   // 다른 카드를 열면 되돌리기 접음
  const r=prev.apply(this,arguments);try{decoDD160();decoOU160();window.hdr160()}catch(e){console.error(e)}return r}})(openActionEditor);

/* ---- 지난 날 시나리오(주 N회 자리) 블록의 ○ = 그 날 했어요(didDay133) — 예전엔 오늘로 기록돼서 그 날 블록이 그대로였음 ---- */
addEventListener('click',e=>{try{const b=e.target.closest&&e.target.closest('.blk [data-tdone],.cchip [data-tdone]');if(!b)return;
  const t=TASKS[b.dataset.tdone];if(!t||t.status!==0||typeof wx91!=='function'||!wx91(t)||!t.sl91)return;
  const c=b.closest('[data-drop]'),dv=c&&c.dataset.drop,k=dv&&dv.slice(dv.indexOf(':')+1);
  if(!k||!/^\d{4}-\d\d-\d\d$/.test(k)||k>=midKey68()||t.sl91[k]===undefined)return;
  e.preventDefault();e.stopImmediatePropagation();didDay133(t.id,k)}catch(x){console.error(x)}},true);
})();
