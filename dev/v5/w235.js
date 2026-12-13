/* ================= w235 (v13.163): ✎ 편집 화면 새 단장 1단계 =================
   사용자 승인(12/13, 시안 previews/편집몽글/1~3 'A 단계 나눠 적용') — 지금 스킨 색(var(--accent) 등)을 따름, 폰·PC 같이.
   ① 편집 첫 화면: 칩 15개 대신 5묶음 목록(줄마다 지금 값 요약) + 설정 찾기 + 최근 연 곳(기기별 localStorage hq-e235r)
   ② 칸 머리줄 ‹ 편집 · 제목 · ⓘ(설명 글 펼치기) · ＋ / 칸 칩은 한 줄 가로 밀기
   ③ 행동 카드: 정리 알림 한 줄 · 찾기+칩 한 줄+⋯(정렬·영역·여러 개·보이는 칸·목록/보드) · 폰은 영역 접기(기기별 hq-e235f) · 한 줄 카드
      · 누적 페널티·빠른 입력 프리셋은 ⚙ 규칙·주간 '나쁜 행동 점수'로 옮김(설정 키는 그대로)
   ④ 도파민 메뉴: 메뉴판 모양(코스 카드·☐·점선·⏱ 시간)
   표시만 바꿈 — 데이터·점수·기존 이벤트(data-etab·data-aedit·끌기)는 그대로 씀. */
(function(){
const NM235={screen:['🎨','테마·메뉴·홈'],actions:['▲','행동 카드'],lists:['📋','할 일 목록·보상'],routines:['⏱','루틴'],dopa:['🍬','도파민 메뉴'],courage:['⚔️','용기'],jars:['🫙','유리병·구슬'],dailies:['☑','일퀘'],watches:['⚠','방치 경보'],areas:['🔋','영역·HP'],road:['🗺','여정·레벨 보상'],shop:['🛍','상점'],food:['🍽','식사·몸무게'],avatar:['🧑','아바타'],rules:['⚙','규칙·주간']};
const GR235=[['기록하는 것',['actions','dopa','courage','dailies','routines','food']],['할 일',['lists','watches']],['보상',['jars','road','shop','avatar']],['점수 규칙',['areas','rules']],['화면',['screen']]];
const KW235={screen:'테마 스킨 색 밝기 어둡게 다크 아래 메뉴 홈 화면 시작 화면 레이아웃 칸 순서',actions:'습관 행동 카드 점수 XP 골드 컨디션 영역 좋은 나쁜',lists:'목록 태그 할 일 보상 완료 가챠 왼쪽 목록',routines:'루틴 단계 완주 보너스',dopa:'도파민 메뉴 코스 애피타이저 사이드 메인 디저트 스페셜 쉼표',courage:'용기 문구 크기',jars:'유리병 구슬 병 합치기 나누기',dailies:'일퀘 매일 상자 요일',watches:'방치 경보 며칠 페널티',areas:'컨디션 영역 HP 진척 경제 하루 시작 HP',road:'여정 레벨 보상 단계 아이템',shop:'상점 보상 가격',food:'식사 몸무게 항목 끼니',avatar:'아바타 캐릭터 옷 색 이름',rules:'규칙 주간 보스 HP 용기 목표 하루 시작 시각 시작점 레벨 XP 복귀 보너스 기록 날짜 초기화 누적 페널티 빠른 입력 프리셋 흐름 끊기 나쁜 행동 점수'};
try{EDIT_TABS.forEach(t=>{const n=NM235[t[0]];if(n)t[1]=n[0]+' '+n[1]})}catch(x){}
const LS=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(x){return d}};
const SS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(x){}};
let H235=null,busy235=false;
window.e235home=function(){return !!(H235&&H235.k===ui.edit)};
function nm(k){return (NM235[k]||['',(EDIT_TABS.find(x=>x[0]===k)||[k,k])[1]])}
function sum235(k){try{
  if(k==='actions')return C.actions.filter(a=>!a.doneAt).length+'개 · 영역 '+C.areas.length;
  if(k==='dopa'){const n=C.actions.filter(a=>a.dopa&&!a.doneAt).length;const cs=C.dopaCourses;return n+'개'+(Array.isArray(cs)?' · 코스 '+cs.length:'')}
  if(k==='courage')return (C.courage||[]).length+'개';
  if(k==='dailies')return (C.dailies||[]).length+'개';
  if(k==='routines')return (C.routines||[]).length+'개';
  if(k==='food')return '항목 '+(C.food||[]).length;
  if(k==='lists')return '목록 '+((C.lists||[]).length);
  if(k==='watches')return (C.watches||[]).length+'개';
  if(k==='jars')return '병 '+C.jars.length+' · 구슬 '+C.jars.reduce((s,j)=>s+j.types.length,0)+'종';
  if(k==='road')return (C.roadmap||[]).length+'단계';
  if(k==='shop')return (C.shop||[]).length+'개';
  if(k==='avatar')return ((typeof SPRITES!=='undefined'&&SPRITES[C.avatar.kind])||{}).name||'';
  if(k==='areas')return C.areas.length+'영역';
  if(k==='rules')return C.weekly&&C.weekly.bossHp!=null?'보스 HP '+C.weekly.bossHp:'';
  if(k==='screen'){const s=(typeof SKINS!=='undefined'?SKINS:[]).find(x=>x[0]===C.ui.skin);return s?s[1]:''}
}catch(x){}return ''}
function row235(k){const [i,n]=nm(k);return `<button type="button" class="r235" data-etab="${k}" data-e235go="${k}"><span class="ic235">${i}</span><span class="n235">${esc(n)}</span><span class="s235">${esc(sum235(k))}</span><span class="ch235">›</span></button>`}
function homeHTML235(){
  const have=new Set(EDIT_TABS.map(t=>t[0]));
  const used=new Set();
  const grp=GR235.map(([g,ks])=>{const L=ks.filter(k=>have.has(k));L.forEach(k=>used.add(k));return L.length?`<div class="g235"><div class="gt235">${g}</div><div class="cd235">${L.map(row235).join('')}</div></div>`:''}).join('');
  const rest=EDIT_TABS.filter(t=>!used.has(t[0])).map(t=>t[0]);
  const rec=LS('hq-e235r',[]).filter(k=>have.has(k)).slice(0,3);
  return `<div class="home235"><div class="hh235"><b>편집</b></div>
    <input id="q235" type="search" placeholder="⌕ 설정 찾기 — 예: 보스 HP, 스트레칭" autocomplete="off">
    <div id="qr235" hidden></div>
    <div id="hb235">${rec.length?`<div class="gt235">최근 연 곳</div><div class="rc235">${rec.map(k=>`<button type="button" class="chipbtn" data-e235go="${k}">${nm(k)[0]} ${esc(nm(k)[1])}</button>`).join('')}</div>`:''}
    <div class="gg235">${grp}${rest.length?`<div class="g235"><div class="gt235">그 밖</div><div class="cd235">${rest.map(row235).join('')}</div></div>`:''}</div></div></div>`}
function search235(q){
  q=q.trim().toLowerCase();if(!q)return '';const out=[];
  EDIT_TABS.forEach(([k])=>{const [i,n]=nm(k);if((n+' '+(KW235[k]||'')).toLowerCase().includes(q))out.push(`<button type="button" class="r235" data-e235go="${k}"><span class="ic235">${i}</span><span class="n235">${esc(n)}</span><span class="s235">칸</span><span class="ch235">›</span></button>`)});
  const item=(k,name,attr)=>`<button type="button" class="r235" ${attr}><span class="ic235">${nm(k)[0]}</span><span class="n235">${esc(name)}</span><span class="s235">${esc(nm(k)[1])}</span><span class="ch235">›</span></button>`;
  (C.actions||[]).filter(a=>!a.doneAt&&String(a.name).toLowerCase().includes(q)).slice(0,12).forEach(a=>out.push(item(a.dopa?'dopa':'actions',a.name,`data-e235card="${esc(a.id)}"`)));
  [['routines',C.routines],['courage',C.courage],['dailies',C.dailies],['shop',C.shop],['road',C.roadmap],['food',C.food],['lists',C.lists],['jars',C.jars],['areas',C.areas]].forEach(([k,L])=>(L||[]).filter(x=>String(x.name||'').toLowerCase().includes(q)).slice(0,6).forEach(x=>out.push(item(k,x.name,`data-e235go="${k}"`))));
  return out.length?`<div class="cd235">${out.join('')}</div>`:'<div class="tiny muted" style="padding:10px 6px">찾는 게 없어요.</div>'}
function paintHome235(){
  const nav=$('editNav'),body=$('editBody'),p=body&&body.parentElement;if(!body)return;
  p.classList.add('p235');p.classList.add('ph235');p.classList.remove('h235on');nav.classList.remove('nav235');
  const hd=p.querySelector('.hd235');if(hd)hd.remove();
  nav.innerHTML='';body.innerHTML=homeHTML235();
}
renderEdit=(function(prev){return function(){
  if(H235&&H235.k!==ui.edit)H235=null;
  if(H235){const ae=document.activeElement;if(ae&&ae.id==='q235')return;paintHome235();return}
  const r=prev.apply(this,arguments);
  try{deco235()}catch(e){console.error('w235',e)}
  return r}})(renderEdit);
if(typeof goEdit==='function')goEdit=(function(prev){return function(){H235=null;return prev.apply(this,arguments)}})(goEdit);
function goHome235(){H235={k:ui.edit};try{renderEdit()}catch(x){}try{window.scrollTo(0,0)}catch(x){}}
function viewIsEdit(){return (location.hash||'').replace('#','').split('/')[0]==='edit'}
let wasEdit=viewIsEdit(),nav235=false;if(wasEdit)H235={k:(typeof ui!=='undefined'&&ui.edit)||''};
// 첫 화면은 메뉴(아래 메뉴·왼쪽 메뉴·더보기 타일·☰)의 '편집'으로 들어올 때만 — 다른 화면의 '편집' 링크(data-goedit)·goEdit은 그 칸으로 바로
window.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href="#edit"]');if(!a||a.hasAttribute('data-goedit'))return;
  if(viewIsEdit()){e.preventDefault();goHome235();return}nav235=true},true);
window.addEventListener('hashchange',()=>{const now=viewIsEdit();
  if(now&&!wasEdit&&nav235){H235={k:ui.edit};try{renderEdit()}catch(x){}}
  nav235=false;wasEdit=now});
window.addEventListener('click',e=>{
  const g=e.target.closest('[data-e235go],[data-e235card],[data-e235home],[data-e235help],[data-e235add],[data-e235note],[data-e235fold],[data-e235more]');
  if(!g||!g.closest('[data-view="edit"]'))return;const d=g.dataset;
  if(d.e235home!=null){e.preventDefault();e.stopPropagation();goHome235();return}
  if(d.e235go){H235=null;const k=d.e235go;const r=LS('hq-e235r',[]).filter(x=>x!==k);r.unshift(k);SS('hq-e235r',r.slice(0,3));
    if(!g.hasAttribute('data-etab')){e.preventDefault();e.stopPropagation();ui.confirm=null;ui.edit=k;renderEdit()}
    setTimeout(()=>{try{window.scrollTo(0,0)}catch(x){}},0);return}
  if(d.e235card){e.preventDefault();e.stopPropagation();try{openActionEditor(d.e235card)}catch(x){}return}
  if(d.e235help!=null){e.preventDefault();const p=g.closest('.p235');if(p)p.classList.toggle('h235on');g.setAttribute('aria-pressed',p&&p.classList.contains('h235on'));return}
  if(d.e235add){e.preventDefault();e.stopPropagation();const m=g.parentElement.querySelector('.am235');if(m)m.hidden=!m.hidden;return}
  if(d.e235note!=null){e.preventDefault();const b=$('editBody');b.classList.toggle('cl235');g.classList.toggle('on',b.classList.contains('cl235'));return}
  if(d.e235fold){if(e.target.closest('input,select,textarea'))return;e.preventDefault();const id=d.e235fold,f=LS('hq-e235f',{});f[id]=f[id]?0:1;SS('hq-e235f',f);fold235();return}
},true);
window.addEventListener('click',e=>{const a=e.target.closest('.am235 [data-e235do]');if(!a)return;e.preventDefault();e.stopPropagation();a.closest('.am235').hidden=true;
  const t=document.querySelector(a.dataset.e235do);if(t)t.click()},true);
document.addEventListener('click',e=>{document.querySelectorAll('.am235:not([hidden])').forEach(m=>{if(!m.parentElement.contains(e.target))m.hidden=true})});
document.addEventListener('input',e=>{if(e.target.id!=='q235')return;const q=e.target.value,r=$('qr235'),hb=$('hb235');if(!r)return;r.innerHTML=search235(q);r.hidden=!q.trim();if(hb)hb.hidden=!!q.trim()});

/* ---- 칸 머리줄 ---- */
function head235(){
  const body=$('editBody'),p=body.parentElement,nav=$('editNav');
  p.classList.add('p235');p.classList.remove('ph235');
  const [i,n]=nm(ui.edit);const help=!!body.querySelector('.help,p.tiny.muted');
  const add=ui.edit==='actions'&&body.querySelector('[data-addrow="actions"]');
  let hd=p.querySelector('.hd235');
  const html=`<button type="button" class="bk235" data-e235home="1" aria-label="편집 첫 화면으로">‹</button><span class="t235"><span class="ti235">${i}</span>${esc(n)}</span><span class="sp235"></span>${help?`<button type="button" class="ib235" data-e235help="1" aria-pressed="${p.classList.contains('h235on')}" title="설명 보기" aria-label="설명 보기">ⓘ</button>`:''}${add?`<span class="ad235"><button type="button" class="ib235 pl235" data-e235add="1" title="추가" aria-label="추가">＋</button><span class="am235" hidden><button type="button" data-e235do='[data-addrow="actions"][data-type="good"]'>▲ 좋은 행동</button><button type="button" data-e235do='[data-addrow="actions"][data-type="bad"]'>▼ 나쁜 행동</button></span></span>`:''}`;
  if(!hd){hd=document.createElement('div');hd.className='hd235';p.insertBefore(hd,nav)}
  if(hd.dataset.k!==ui.edit+'|'+help+'|'+!!add){hd.innerHTML=html;hd.dataset.k=ui.edit+'|'+help+'|'+!!add}
  nav.classList.add('nav235');const on=nav.querySelector('[aria-pressed="true"]');
  if(on&&nav.dataset.k235!==ui.edit){nav.dataset.k235=ui.edit;try{nav.scrollLeft=Math.max(0,on.offsetLeft-nav.clientWidth/2+on.offsetWidth/2)}catch(x){}}
}
/* ---- 도구 줄: 찾기 + 칩 한 줄 + ⋯ ---- */
function tool235(){
  const body=$('editBody'),tb=body.querySelector(':scope > .toolbar');if(!tb||tb.classList.contains('tb235'))return;
  tb.classList.add('tb235');
  const q=tb.querySelector('input[type="search"]'),seg=tb.querySelector('.seg3');
  const more=document.createElement('details');more.className='mo235';more.innerHTML='<summary class="ib235" title="정렬·보기" aria-label="정렬·보기">⋯</summary><div class="mp235"></div>';
  const mp=more.querySelector('.mp235');
  [...tb.children].forEach(c=>{if(c===q||c===seg)return;if(c.matches('.flt61n'))c.classList.add('hn235');mp.appendChild(c)});
  const vr=[...body.children].find(c=>c.matches('.row')&&c.querySelector('[data-x57board]'));if(vr){mp.insertBefore(vr,mp.firstChild)}
  const top=document.createElement('div');top.className='tq235';if(q)top.appendChild(q);top.appendChild(more);
  tb.insertBefore(top,tb.firstChild);if(seg){seg.classList.add('sg235');tb.appendChild(seg)}
}
/* ---- 행동 카드 ---- */
function actions235(){
  const body=$('editBody');
  // 정리 알림 한 줄
  const sg=body.querySelector(':scope > .sg152'),cl=body.querySelector(':scope > .cleanup59');
  if((sg||cl)&&!body.querySelector(':scope > .nt235')){
    const n=cl?cl.querySelectorAll('input[type="checkbox"]').length:0,m=sg?((sg.querySelector('summary')||sg).textContent.match(/(\d+)\s*쌍/)||[])[1]:0;
    const parts=[n?`🧹 정리할 카드 ${n}`:cl?'🧹 되살아난 카드 정리':'',m?`합칠 만한 ${m}쌍`:sg?'합칠 만한 카드':''].filter(Boolean);
    const nt=document.createElement('button');nt.type='button';nt.className='nt235';nt.dataset.e235note='1';nt.innerHTML=`<span>${parts.join(' · ')}</span><span class="ch235">›</span>`;
    body.insertBefore(nt,sg||cl);[sg,cl].forEach(x=>x&&x.classList.add('cx235'));
  }
  // 누적 페널티·프리셋 → 규칙·주간
  const h=[...body.children].find(c=>c.tagName==='H3'&&/누적 페널티/.test(c.textContent));
  if(h){let x=h;while(x){const nx=x.nextElementSibling;x.remove();x=nx}
    body.insertAdjacentHTML('beforeend',`<button type="button" class="nt235 lk235" data-e235go="rules"><span>⚙ 점수 규칙 <small>누적 페널티 · 빠른 입력 프리셋</small></span><span class="ch235">›</span></button>`)}
  const ad=[...body.children].find(c=>c.matches('.row')&&c.querySelector('[data-addrow="actions"]'));if(ad)ad.classList.add('ad235row');
  fold235();
}
function narrow235(){const b=$('editBody');return b&&b.clientWidth<640}
function fold235(){
  const body=$('editBody');if(!body)return;
  const cols=[...body.querySelectorAll('.board57 > .dcol[data-area97]')];
  if(ui.edit!=='actions'||!cols.length)return;
  const nar=narrow235(),q=(($('aeQ')||{}).value||'').trim(),f=LS('hq-e235f',{});
  cols.forEach((c,i)=>{const id=c.dataset.area97,dh=c.querySelector(':scope > .dh');if(!dh)return;
    dh.dataset.e235fold=id;
    const open=!nar||!!q?true:(f[id]!=null?!!f[id]:i===0);
    c.classList.toggle('f235',!open);
    let pv=dh.querySelector('.pv235');if(!pv){pv=document.createElement('span');pv.className='pv235';dh.appendChild(pv)}
    const names=[...c.querySelectorAll('.nm57')].slice(0,3).map(b=>b.textContent.trim());
    const tx=nar?(open?'▾':(names.join(' · ')+(c.querySelectorAll('.nm57').length>3?' …':'')+' ▸')):'';if(pv.textContent!==tx)pv.textContent=tx;
  });
}
/* ---- 도파민 메뉴판 ---- */
const EN235={app:'Appetizers',side:'Sides',main:'Main Courses',rest:'Breaks',meal:'With Meals',dessert:'Desserts',special:'Specials'};
function dopa235(){
  const body=$('editBody'),bd=body.querySelector(':scope > .board57');if(!bd)return;
  bd.classList.add('menu235');
  if(!body.querySelector('.mh235')){const mh=document.createElement('div');mh.className='mh235';mh.innerHTML='<div class="mt235">MY DOPAMINE MENU</div><div class="ms235">기분과 에너지를 채우는 나만의 메뉴판</div>';body.insertBefore(mh,bd)}
  bd.querySelectorAll(':scope > .dcol').forEach(c=>{
    const k=(c.dataset.drop||'').replace(/^dopa:/,'');const dh=c.querySelector(':scope > .dh');
    if(dh&&k&&EN235[k]&&!dh.querySelector('.en235')){const ip=dh.querySelector('input[data-f="name"]');const s=document.createElement('span');s.className='en235';s.textContent=EN235[k];if(ip)ip.after(s);else dh.appendChild(s)}
    if(c.classList.contains('pool')){c.classList.add('pl235');const ph=c.querySelector(':scope > .dh,:scope > summary,:scope > :first-child');if(ph&&!ph.dataset.e235pool){ph.dataset.e235pool='1';ph.addEventListener('click',ev=>{if(ev.target.closest('.dchip,input,button'))return;c.classList.toggle('po235')})}}
    c.querySelectorAll('.dchip').forEach(ch=>{if(ch.querySelector('.du235'))return;
      const id=((ch.dataset.drag||'').split(':')[1])||ch.dataset.dselchip;const a=C.actions.find(x=>x.id===id);
      const bn=ch.querySelector('.bn');if(!bn)return;
      const ld=document.createElement('span');ld.className='ld235';const du=document.createElement('span');du.className='du235';du.textContent=a&&a.dur?a.dur+'분':'';
      bn.after(ld);ld.after(du)});
  });
}
/* ---- 규칙·주간: 나쁜 행동 점수 ---- */
function rules235(){
  const body=$('editBody');if(body.querySelector('.pen235'))return;
  const P=C.penalty||{},CH=C.chain||{};
  const h=`<div class="pen235"><h3 style="margin-top:18px">나쁜 행동 점수</h3><p class="help">나쁜 행동이 쌓이거나 이어지면 더 많이 깎여요(누적 페널티). 그래서 흐름을 끊는 게 이득이에요. 전에는 행동 카드 칸 맨 아래에 있던 설정이에요.</p>
    <div class="kv"><label>같은 행동 7일 안에 한 번마다 +<input id="r-pensame" data-rule="penalty.same" type="number" step="0.05" min="0" max="2" value="${P.same}"></label><label>나쁜 날이 이어진 하루마다 +<input id="r-penchain" data-rule="penalty.chain" type="number" step="0.05" min="0" max="2" value="${P.chain}"></label><label>최대 배수<input id="r-penmax" data-rule="penalty.max" type="number" step="0.5" min="1" max="6" value="${P.max}"></label><label>흐름 끊기 보상 XP (연쇄 하루당)<input id="r-chxp" data-rule="chain.xp" type="number" min="0" value="${CH.xp}"></label><label>흐름 끊기 보상 골드 (하루당)<input id="r-chg" data-rule="chain.gold" type="number" min="0" value="${CH.gold}"></label></div>${typeof presetsEditHTML==='function'?presetsEditHTML():''}${typeof scoreBakHTML==='function'?scoreBakHTML():''}</div>`;
  const reset=[...body.querySelectorAll('h3')].find(x=>/초기화/.test(x.textContent));
  if(reset)reset.insertAdjacentHTML('beforebegin',h);else body.insertAdjacentHTML('beforeend',h);
}
function deco235(){
  if(H235||busy235)return;const body=$('editBody');if(!body||!body.parentElement)return;
  busy235=true;
  try{head235();tool235();
    body.dataset.e235=ui.edit;
    body.querySelectorAll('p.help:not(.hk235),p.tiny.muted:not(.hk235)').forEach(x=>{if(x.querySelector('input,select,textarea,button,a'))x.classList.add('hk235')});
    if(ui.edit==='actions')actions235();
    if(ui.edit==='dopa')dopa235();
    if(ui.edit==='rules')rules235();
  }finally{busy235=false}
}
window.deco235=deco235;
// 다른 모듈이 칸 일부만 다시 그려도(찾기 칸 입력 등) 같은 모양 유지
let raf235=0;
function watch235(){const b=$('editBody');if(!b||b.dataset.w235)return;b.dataset.w235='1';
  new MutationObserver(()=>{if(busy235||H235)return;cancelAnimationFrame(raf235);raf235=requestAnimationFrame(()=>{if(viewIsEdit())try{deco235()}catch(e){console.error('w235',e)}})}).observe(b,{childList:true,subtree:true})}
try{watch235()}catch(x){}
window.addEventListener('resize',()=>{if(viewIsEdit()&&ui.edit==='actions')try{fold235()}catch(x){}});
})();
