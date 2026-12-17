/* ================= v13.63 (w179): 할 일 추가 창(캘린더 날짜 팝업 calAddDay · 빈 시간 팝업 calAddSheet)에 목록·관리·중요도·영역 칩 + 드롭다운 (사용자 12/4 '입력보다 클릭이 빠를 때가 많아 · 공간 많이 쓰지 말고') =================
   · 입력줄 아래 미리보기 줄(`#c132p`)이 그대로 칩 줄이 됨(줄을 새로 안 늘림): [날짜·시각·태그 같은 읽기 미리보기] + 누르면 드롭다운이 열리는 칩 4개(📂 목록 · 🧽 관리 · ❗ 중요도 · 🧭 영역).
   · 기호(`^목록` `%관리` `!` `@영역`)는 그대로 입력해도 됨 — 칩이 입력줄의 기호를 읽어 값을 보여주고, 드롭다운에서 고르면 입력줄의 그 기호만 바꿔 넣음(하나의 진실 = 입력줄 글자).
   · 목록은 많이 쓴 순. 칩은 값이 있으면 `✓`처럼 글자로도 표시(색만으로 구분 안 함). */
(function(){
const TOK={list:/(^|\s)[\^~][^\s]+/g,prio:/(^|\s)(!(높음|중간|낮음|1|2|3)|!{1,3})(?=\s|$)/g,care:/(^|\s)%\d{0,3}(?=\s|$)/g,area:/(^|\s)@[^\s]+/g};
const nz=s=>String(s||'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const inp=()=>{const x=calCtx132();return x?$(x.id):null};
function setTok(kind,tok){const i=inp();if(!i)return;let v=i.value.replace(TOK[kind],' ').replace(/\s+/g,' ').trim();if(tok)v=(v?v+' ':'')+tok;i.value=v?v+' ':'';i.focus();i.dispatchEvent(new Event('input',{bubbles:true}))}
function chip(kind,txt,on){return `<button type="button" class="ch179${on?' on':''}" data-ch179="${kind}" aria-haspopup="menu">${txt} ▾</button>`}
function html179(){const x=calCtx132(),i=x&&$(x.id);if(!i)return '';const v=i.value.trim();let p=null;try{p=v?calP132(v,x):null}catch(e){}
  let pre='';try{if(p)pre=String(parseChips(p)).replace(/<span\b[^>]*>([^<]*)<\/span>/g,(m,tx)=>/^\s*(📂|🧭|🧽|!)/.test(tx)?'':m)}catch(e){}
  const L=p&&p.list?C.lists.find(l=>l.id===p.list):defL179(),A=p&&p.area?C.areas.find(a=>a.id===p.area):null,P=p&&p.prio;
  const care=p&&p.care77,cl=care?(typeof care==='number'?care+'일마다':'관리'):'';
  return pre+(p&&p.listName&&!p.list?chip('list','📂 ＋새 목록 '+esc(p.listName),true):chip('list','📂 '+(L?esc(L.name):'목록'),!!L))+chip('care','🧽 '+(care?'✓ '+cl:'관리'),!!care)+chip('prio','❗ '+(P?(P>=5?'!!! 높음':P>=3?'!! 중간':'! 낮음'):'중요도'),!!P)+chip('area','🧭 '+(A?esc(A.name):'영역'),!!A)}
function defL179(){try{if(curView()==='tasks'){const d=defList71();return C.lists.find(l=>l.id===d)||null}const f=fixId122();return C.lists.find(l=>l.id===f)||null}catch(e){return null}}
function refresh179(){const o=$('c132p');if(!o||!calCtx132())return;o.innerHTML=html179()}
addEventListener('input',e=>{const x=calCtx132();if(!x||!e.target||e.target.id!==x.id)return;refresh179()},true);
calAddDay=(function(prev){return function(){const r=prev.apply(this,arguments);try{refresh179()}catch(e){console.error(e)}return r}})(calAddDay);
calAddSheet=(function(prev){return function(){const r=prev.apply(this,arguments);try{refresh179()}catch(e){console.error(e)}return r}})(calAddSheet);
{const prev=calAdd132;calAdd132=function(){const r=prev.apply(this,arguments);setTimeout(()=>{try{refresh179()}catch(e){}},0);return r}}
/* ---- 드롭다운 ---- */
function close179(){const d=$('dd179');if(d)d.remove()}
function open179(kind,btn){close179();const x=calCtx132(),i=x&&$(x.id);if(!i)return;const v=i.value.trim();let p=null;try{p=v?calP132(v,x):null}catch(e){}
  let items=[];
  if(kind==='list'){const cnt={};Object.values(TASKS).forEach(t=>{const k=t.list||'inbox';cnt[k]=(cnt[k]||0)+1});
    const ls=[...C.lists].sort((a,b)=>(cnt[b.id]||0)-(cnt[a.id]||0));
    items=[{l:curView()==='tasks'?'기본 (퍼스널)':'기본 (Fixed)',tok:'',on:!(p&&p.list)},...ls.map(l=>({l:l.name+(l.folder?' · '+l.folder:''),tok:'^'+(nz(l.name)||l.name),on:p&&p.list===l.id}))]}
  if(kind==='care')items=[{l:'관리 아님',tok:'',on:!(p&&p.care77)},{l:'관리 (주기는 알아서)',tok:'%',on:!!(p&&p.care77===true)},...[7,14,30].map(n=>({l:n+'일마다',tok:'%'+n,on:p&&p.care77===n}))];
  if(kind==='prio')items=[{l:'중요도 없음',tok:'',on:!(p&&p.prio)},{l:'!!! 높음',tok:'!!!',on:p&&p.prio>=5},{l:'!! 중간',tok:'!!',on:p&&p.prio===3},{l:'! 낮음',tok:'!',on:p&&p.prio===1}];
  if(kind==='area')items=[{l:'영역 자동',tok:'',on:!(p&&p.area)},...C.areas.map(a=>({l:a.name,tok:'@'+a.name.replace(/\s+/g,''),on:p&&p.area===a.id}))];
  const d=document.createElement('div');d.id='dd179';d.setAttribute('role','menu');
  d.innerHTML=items.map((it,k)=>`<button type="button" role="menuitem" data-dd179="${k}"${it.on?' class="on"':''}>${it.on?'✓ ':''}${esc(it.l)}</button>`).join('');
  const r=btn.getBoundingClientRect();d.style.cssText=`position:fixed;z-index:400;left:${Math.round(Math.max(8,Math.min(r.left,innerWidth-208)))}px;top:${Math.round(r.bottom+4)}px;min-width:170px;max-width:200px;max-height:min(300px,50vh);overflow:auto;background:var(--panel);border:1px solid var(--line);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.2);padding:4px;display:flex;flex-direction:column`;
  document.body.appendChild(d);
  if(r.bottom+4+d.offsetHeight>innerHeight-8)d.style.top=Math.max(8,Math.round(r.top-4-d.offsetHeight))+'px';
  d._items=items;d._kind=kind}
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ch179]');
  if(b){e.preventDefault();e.stopImmediatePropagation();const d=$('dd179');if(d&&d._kind===b.dataset.ch179){close179();return}open179(b.dataset.ch179,b);return}
  const it=e.target.closest&&e.target.closest('[data-dd179]');
  if(it){e.preventDefault();e.stopImmediatePropagation();const d=$('dd179'),o=d&&d._items[+it.dataset.dd179];if(o){const k=d._kind;close179();setTok(k,o.tok)}return}
  if($('dd179'))close179()},true);
closeSheet=(function(prev){return function(){if($('dd179')){close179();return}return prev.apply(this,arguments)}})(closeSheet);   // 드롭다운이 열린 채 Esc면 드롭다운만 닫음
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('dd179')){e.preventDefault();e.stopImmediatePropagation();close179()}},true);
})();
