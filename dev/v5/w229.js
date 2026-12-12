/* ---- v13.136 (12/12 사용자 '집 청소를 거실·작은방·주방·어항 관리 구역으로 나누고, 이미 있는 할 일을 구역별로 다시 놓기 쉽게'):
   🗂 `방별로 나누기` 창 `zone229` — 🧽 관리 창 맨 위 `🧹 청소 구역` 칸 머리줄의 `🗂 방별로 나누기`로 열림.
   · 구역 칸: 🏠 집 청소(있는 머리, 이름 그대로) · 🛋 거실 청소 · 🛏 작은방 청소 · 🍳 주방 청소 · 🐠 어항 관리 + 이미 있는 다른 구역(욕실 청소 등).
     없는 구역은 첫 항목을 옮길 때 그 자리에서 만듦(`mk229` — w220 새 구역과 같은 머리: 30일 반복·집 청소 카드 이음).
   · 줄마다 구역 칩 한 번 누르면 정해짐(다시 누르면 그대로) · `✕`=구역에서 빼기. 이름에 단어가 든 항목(냉장고→주방 · 환수→어항 · 소파→거실 · 침대→작은방…)은 미리 골라 둠(`sug229`, 집 청소 안·구역 밖 항목만) — 확인하고 `n개 옮기기`.
   · 옮기기 = `t.parent`만 바꿈(주기·차례·카드 그대로). 되돌리기 알림. 구역 머리 이름은 안 바꿈. ---- */
(function(){
const st=document.createElement('style');
st.textContent='.z229 h3{display:flex;justify-content:space-between;align-items:center;margin:0 0 4px}.z229 .lab{font-size:12px;color:var(--muted);margin:4px 0 8px}'+
 '.z229 .zr{display:flex;align-items:center;gap:6px;padding:7px 2px;border-bottom:1px solid var(--line)}.z229 .zr .n{flex:1;min-width:0;font-size:14px;line-height:1.25}.z229 .zr .n small{display:block;color:var(--muted);font-size:11px}'+
 '.z229 .zc{display:flex;gap:3px;flex:none}.z229 .zc button{width:30px;height:30px;border:1px solid var(--line);border-radius:9px;background:var(--panel2,#fff);color:inherit;font-size:15px;padding:0;cursor:pointer}'+
 '.z229 .zc button[aria-pressed="true"]{background:#cfe6c4;border:2px solid var(--ink);font-weight:700}.z229 .zc button.cur{outline:2px solid var(--ink);outline-offset:-2px}'+
 '.z229 .leg{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:12px;margin:2px 0 6px}.z229 .go{width:100%;margin-top:10px}.z229 .chipbtn[aria-pressed="true"]{background:#cfe6c4;color:inherit;border:2px solid var(--ink)}.z229 .sg{font-size:10.5px;background:var(--panel2,#eef2e6);border-radius:8px;padding:0 5px;margin-left:4px}';
document.head.appendChild(st);
const STD=[['집 청소',/^집(\s?청소)?$/,'🏠'],['거실 청소',/거실/,'🛋'],['작은방 청소',/작은\s?방|침실/,'🛏'],['주방 청소',/주방|부엌/,'🍳'],['어항 관리',/어항|수족관/,'🐠']];
const SUG=[[4,/어항|환수|물갈이|여과|수초|물고기|수조/],[3,/주방|부엌|냉장고|싱크|가스레인지|가스 ?렌지|후드|전자레인지|정수기|행주|수세미|식기|음식물|조리|밥솥|냄비|인덕션|에어프라이|식탁|테이블/],[1,/거실|소파|TV|티비|러그|커튼|거울|선풍기|에어컨|방충망|창문|창틀|바닥/],[2,/작은\s?방|침대|베개|이불|침구|매트리스|책상|옷장|수납장|옷/]];
let S=null;
const heads=()=>Object.values(TASKS).filter(t=>t&&t.status===0&&typeof isFold132==='function'&&isFold132(t));
const hid=()=>{if(!C.z229||typeof C.z229!=='object')C.z229={};if(!C.z229.hide||typeof C.z229.hide!=='object')C.z229.hide={};return C.z229.hide};
const icOf=h=>window.zi229?window.zi229(h):'🧹';
function zones(){const H=heads(),used=new Set(),hd=hid(),Z=[];
  STD.forEach(([nm,re,ic],i)=>{const k='s'+i;let h=H.find(x=>!used.has(x.id)&&!x.parent&&x.zk229===k)||H.find(x=>!used.has(x.id)&&!x.parent&&!x.zk229&&re.test(x.title));
    if(h)used.add(h.id);if(h||!hd[k])Z.push({key:k,nm:h?h.title:nm,ic:h?icOf(h):ic,head:h||null,std:nm})});
  H.filter(h=>!used.has(h.id)&&!h.parent).forEach(h=>Z.push({key:'h'+h.id,nm:h.title,ic:icOf(h),head:h}));return Z}
const items=()=>careAll76().filter(t=>t&&t.status===0);
const curKey=(t,Z)=>{const p=t.parent&&TASKS[t.parent];if(!p)return '';const z=Z.find(z=>z.head&&z.head.id===p.id);return z?z.key:'?'};
function sug(t,Z){for(const [i,re] of SUG)if(re.test(String(t.title))&&(!Z||Z.some(z=>z.key==='s'+i)))return 's'+i;return ''}
function build(){const Z=zones(),I=items();S={nz:false,Z,rows:I.map(t=>{const cur=curKey(t,Z),zz=Z.find(z=>z.key===cur),fresh=!cur||(zz&&zz.key==='s0');let pick='';if(fresh){pick=sug(t,Z);if(pick===cur)pick=''}return {id:t.id,cur,pick,sg:!!pick}}),all:false}}
function visible(){const t=id=>TASKS[id];return S.rows.filter(r=>t(r.id)&&(S.all||!r.cur||r.cur==='s0'||r.pick)).sort((a,b)=>(a.cur?1:0)-(b.cur?1:0)||(b.sg-a.sg)||String(t(a.id).title).localeCompare(String(t(b.id).title),'ko'))}
function draw(){const Z=S.Z,V=visible(),n=S.rows.filter(r=>r.pick).length,sc=$('sheetC'),keep=sc?sc.scrollTop:0;
  sheetCtx={z229:1};
  openSheet(`<div class="z229"><h3><span>🗂 방별로 나누기</span><button type="button" class="chipbtn" data-z229x="1" aria-label="닫기">×</button></h3>
   <div class="lab">줄마다 들어갈 구역을 누르세요 (다시 누르면 취소 · ✕ = 구역에서 빼기). 이름으로 짐작한 건 미리 눌려 있어요 <span class="sg">제안</span>.</div>
   <div class="leg">${Z.map(z=>`<span>${z.ic} ${esc(z.nm)}${z.head?'':' <small class="muted">(새로)</small>'}</span>`).join('')}</div>
   <div class="row" style="gap:6px;margin-bottom:4px"><button type="button" class="chipbtn" data-z229nz="1" aria-pressed="${S.nz}">＋ 새 구역</button>${S.nz?`<input id="z229ni" class="nm" maxlength="4" value="🧹" aria-label="이모지" style="width:54px;text-align:center"><input id="z229nn" class="nm" maxlength="20" placeholder="구역 이름 (예: 현관)" style="flex:1;min-width:0"><button type="button" class="btn sm" data-z229nza="1">추가</button>`:''}</div>
   <div class="row" style="gap:6px;margin-bottom:4px"><button type="button" class="chipbtn" data-z229all="1" aria-pressed="${S.all}">${S.all?'다 보는 중':'방 구역에 있는 것도 보기'}</button></div>
   <div id="z229L">${V.length?V.map(r=>rowH(r,Z)).join(''):'<div class="empty tiny">나눌 항목이 없어요.</div>'}</div>
   <button type="button" class="btn go" id="z229go" data-z229go="1"${n?'':' disabled'}>${n?n+'개 옮기기':'구역을 골라 주세요'}</button></div>`);
  const s2=$('sheetC');if(s2)s2.scrollTop=keep}
function rowH(r,Z){const t=TASKS[r.id],cz=Z.find(z=>z.key===r.cur);
  return `<div class="zr" data-z229r="${esc(r.id)}"><div class="n">${esc(t.title)}${r.sg?'<span class="sg">제안</span>':''}<small>${cz?esc(cz.ic+' '+cz.nm)+' 안':'구역 밖'}</small></div><div class="zc">${Z.map(z=>`<button type="button" data-z229p="${esc(r.id)}|${z.key}" aria-pressed="${r.pick===z.key}" class="${r.cur===z.key?'cur':''}" aria-label="${esc(t.title)} → ${esc(z.nm)}" title="${esc(z.nm)}${r.cur===z.key?' (지금 여기)':''}">${z.ic}</button>`).join('')}${r.cur?`<button type="button" data-z229p="${esc(r.id)}|x" aria-pressed="${r.pick==='x'}" aria-label="${esc(t.title)} 구역에서 빼기" title="구역에서 빼기">✕</button>`:''}</div></div>`}
function mk229(z){if(z.head)return z.head;
  const h=newTask({title:z.nm,list:'inbox'});h.zi229=z.custom?z.ic:'';if(!h.zi229)delete h.zi229;h.rep={f:'d',i:30,after:1};h.due=addDays(midKey68(),30);careOn77(h,0);
  try{const a=(C.actions||[]).find(x=>x.name==='집 청소');if(a&&!h.aid)h.aid=a.id}catch(e){}
  if(z.key[0]==='s')h.zk229=z.key;if(z.custom&&z.ic)h.zi229=z.ic;saveTask(h);z.head=h;return h}
function apply(){const todo=S.rows.filter(r=>r.pick&&TASKS[r.id]);if(!todo.length)return;
  const snap=todo.map(r=>({id:r.id,p:TASKS[r.id].parent||''})),made=[];
  const Z=S.Z;let n=0;
  todo.forEach(r=>{const t=TASKS[r.id];if(r.pick==='x'){delete t.parent;t.parent='';saveTask(t);n++;return}
    const z=Z.find(z=>z.key===r.pick);if(!z)return;const had=!!z.head,h=mk229(z);if(!had)made.push(h.id);
    t.parent=h.id;saveTask(t);n++});
  closeSheet();S=null;render();try{window.deck128()}catch(e){}
  toastAct(`🗂 ${n}개를 구역으로 옮겼어요`,'되돌리기',()=>{snap.forEach(x=>{const t=TASKS[x.id];if(!t)return;t.parent=x.p;saveTask(t)});made.forEach(id=>{const h=TASKS[id];if(h&&!kidsOf(id).length){try{deleteTask(id)}catch(e){}}});render()})}
document.addEventListener('click',e=>{
  const o=e.target.closest&&e.target.closest('[data-z229]');
  if(o){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();build();draw();return}
  if(!S||!e.target.closest||!e.target.closest('.z229'))return;
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  if(d.z229x){closeSheet();S=null;try{window.deck128()}catch(_){}return}
  if(d.z229nz){S.nz=!S.nz;draw();return}
  if(d.z229nza){const nm=($('z229nn')||{}).value||'',ic=(($('z229ni')||{}).value||'').trim()||'🧹';if(!nm.trim()){toast('구역 이름을 적어 주세요');return}
    S.Z.push({key:'n'+Date.now(),nm:nm.trim().slice(0,20),ic:ic.slice(0,4),head:null,custom:true});S.nz=false;draw();return}
  if(d.z229all){S.all=!S.all;draw();return}
  if(d.z229p){const [id,k]=d.z229p.split('|'),r=S.rows.find(x=>x.id===id);if(!r)return;r.pick=r.pick===k?'':(k===r.cur?'':k);r.sg=false;
    const row=b.closest('.zr');if(row){row.outerHTML=rowH(r,S.Z)}const n=S.rows.filter(x=>x.pick).length,g=$('z229go');if(g){g.disabled=!n;g.textContent=n?n+'개 옮기기':'구역을 골라 주세요'}return}
  if(d.z229go){apply();return}
},true);
window.zone229=()=>{build();draw()};
/* ---- ✎ 구역 편집: 이름·이모지 바꾸기, 구역 지우기(안의 관리는 고른 구역/낱개로) ---- */
let E=null;
const EMO=['🏠','🛋','🛏','🍳','🐠','🚿','🚪','🧺','🪴','🪟','🧹','🧽','🗑','📦','🐶','🐱','🚗','🌿','💻','👕'];
function eDraw(){const h=TASKS[E.id];if(!h)return closeSheet();const ks=foldKids132(h),others=heads().filter(x=>x.id!==h.id&&!x.parent);
  const def=E.dest!=null?E.dest:(others.find(x=>/^집/.test(x.title))||{}).id||'';E.dest=def;
  openSheet(`<div class="z229 e229"><h3><span>✎ 구역 편집</span><button type="button" class="chipbtn" data-e229x="1" aria-label="닫기">×</button></h3>
   <div class="lab">이모지 <small>(눌러 고르거나 직접 적어요)</small></div>
   <div class="row" style="gap:6px;flex-wrap:wrap;align-items:center"><input id="e229i" class="nm" maxlength="4" value="${esc(E.ic)}" aria-label="이모지" style="width:54px;text-align:center">${EMO.map(x=>`<button type="button" class="chipbtn" data-e229e="${x}" aria-pressed="${E.ic===x}">${x}</button>`).join('')}</div>
   <div class="lab">이름</div><input id="e229n" class="nm" maxlength="20" value="${esc(E.nm)}" aria-label="구역 이름" style="width:100%">
   <button type="button" class="btn go" data-e229s="1">저장</button>
   <hr style="border:0;border-top:1px solid var(--line);margin:16px 0 10px">
   <div class="lab">🗑 구역 지우기 — 안의 관리 ${ks.length}개는 지워지지 않고 아래로 옮겨요</div>
   <select id="e229d" aria-label="안의 관리를 옮길 곳" style="width:100%;padding:8px;border-radius:10px"><option value="">구역 밖 낱개로 두기</option>${others.map(x=>`<option value="${esc(x.id)}"${def===x.id?' selected':''}>${esc(icOf(x)+' '+x.title)} 구역으로 옮기기</option>`).join('')}</select>
   <button type="button" class="btn ghost go" data-e229del="1">${E.conf?`정말 지울까요? 구역 '${esc(h.title)}'만 지워지고 관리 ${ks.length}개는 남아요 — 한 번 더 누르면 지워요`:'🗑 구역 지우기'}</button></div>`)}
function eOpen(id){const h=TASKS[id];if(!h)return;E={id,nm:h.title,ic:icOf(h),dest:null,conf:false};sheetCtx={e229:1};eDraw()}
function eSave(){const h=TASKS[E.id];if(!h)return;const nm=(($('e229n')||{}).value||'').trim().slice(0,20),ic=(($('e229i')||{}).value||'').trim().slice(0,4);
  if(!nm){toast('구역 이름을 적어 주세요');return}
  const z=zones().find(z=>z.head&&z.head.id===h.id);if(z&&z.key[0]==='s')h.zk229=z.key;   // 이름을 바꿔도 같은 구역으로 인식
  h.title=nm;if(ic)h.zi229=ic;else delete h.zi229;saveTask(h);E=null;closeSheet();render();try{window.deck128()}catch(e){}toast(`✎ 구역을 '${nm}'(으)로 저장했어요`)}
function eDel(){const h=TASKS[E.id];if(!h)return;const dsel=$('e229d'),dest=dsel?dsel.value:'',D=dest&&TASKS[dest]?TASKS[dest]:null,ks=foldKids132(h);
  const z=zones().find(z=>z.head&&z.head.id===h.id),snap=JSON.parse(JSON.stringify(h)),ksn=ks.map(k=>({id:k.id,p:k.parent||'',a:k.aid||''}));
  ks.forEach(k=>{if(!k.aid&&h.aid)k.aid=h.aid;if(D)k.parent=D.id;else{delete k.parent;k.parent=''}saveTask(k)});
  const hk=z&&z.key[0]==='s'?z.key:'';if(hk){hid()[hk]=1;try{save('config')}catch(e){}}
  deleteTask(h.id);E=null;closeSheet();render();try{window.deck128()}catch(e){}
  toastAct(`🗑 구역 '${snap.title}'을 지웠어요 · 관리 ${ks.length}개는 ${D?D.title+' 구역으로':'낱개로'} 옮겼어요`,'되돌리기',()=>{
    saveTask(snap);ksn.forEach(x=>{const k=TASKS[x.id];if(!k)return;k.parent=x.p;if(!x.a)delete k.aid;saveTask(k)});if(hk){delete hid()[hk];try{save('config')}catch(e){}}render();try{window.deck128()}catch(e){}})}
document.addEventListener('click',e=>{
  const o=e.target.closest&&e.target.closest('[data-z229e]');
  if(o){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();eOpen(o.dataset.z229e);return}
  if(!E||!e.target.closest||!e.target.closest('.e229'))return;const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  if(d.e229x){E=null;closeSheet();try{window.deck128()}catch(_){}return}
  if(d.e229e){const i=$('e229i');if(i)i.value=d.e229e;E.ic=d.e229e;document.querySelectorAll('[data-e229e]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.e229e===E.ic)));return}
  if(d.e229s){eSave();return}
  if(d.e229del){if(!E.conf){E.conf=true;E.nm=($('e229n')||{}).value||E.nm;E.ic=($('e229i')||{}).value||E.ic;E.dest=($('e229d')||{}).value;eDraw();return}eDel();return}
},true);
})();
