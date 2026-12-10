/* ---- v13.124 (12/10 사용자 '집 청소 항목을 더 세심히 여러 개 추가하고 싶은데 귀찮아서 못 함' → 안 C 선택):
   🧽 관리 구역(묶음 머리: 집 청소·욕실 청소…)에 항목을 **한 번에 여러 개** 더하는 창 `bulk219(머리 id)`.
   · 들어가는 길: ① 할 일 → 🧽 관리 목록의 구역 줄 `＋` ② 🧽 관리 창(w128)의 구역 줄 `＋` ③ 구역 머리 할 일 상세 → 📦 묶인 할 일 `＋ 여러 개 한 번에` ④ 할 일 → 🧽 관리 맨 위 `＋ 새 구역`(이름 짓고 같은 창으로).
   · 창: 기본 주기 칩(7·14·30일) · 구역 이름(욕실·방·주방·거실·현관/베란다)별 추천 칩(`REC219`, 누르면 아래 칸에 한 줄 들어가고 다시 누르면 빠짐 · 이미 있는 항목은 흐리게) · 한 줄에 하나(`이름 숫자`=며칠마다) 입력·붙여넣기 · 미리보기(주기를 눌러 바꾸기) · `n개 추가`.
   · 만드는 것: 구역의 하위 관리 — 반복 `{f:'d',i:n,after:1}`(끝내고 n일 뒤)·첫 차례는 오늘~6일 뒤로 나눠 놓음·목록·태그는 구역 머리 것 이어받음(카드는 `effCard174`가 머리에서 이어받음). 이미 같은 이름이 있으면 건너뜀.
   · 기억: 기본 주기 `C.bk219.d`(마지막에 고른 값). ---- */
(function(){
const st=document.createElement('style');
st.textContent='.b219 .lab{font-size:12px;color:var(--muted);margin:10px 0 3px}.b219 textarea{width:100%;min-height:104px;font:inherit;line-height:1.6;border:1px solid var(--line);border-radius:10px;padding:8px 10px;background:var(--panel2,#fff);color:inherit;box-sizing:border-box;resize:vertical}'+
 '.b219 .chs{display:flex;flex-wrap:wrap;gap:6px}.b219 .chipbtn.dis{opacity:.45;text-decoration:line-through;pointer-events:none}'+
 '.b219 .pv{display:flex;align-items:center;gap:8px;padding:6px 2px;border-bottom:1px solid var(--line);font-size:14px}.b219 .pv .n{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}.b219 .pv.dup{opacity:.5}'+
 '.b219 .pv button{border:1px solid var(--line);border-radius:8px;background:var(--panel2,#fff);color:inherit;padding:2px 9px;font-size:13px;cursor:pointer}'+
 '.b219 h3{display:flex;justify-content:space-between;align-items:center;margin:0 0 6px}.b219 .nm{width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid var(--line);border-radius:10px;font:inherit;background:var(--panel2,#fff);color:inherit}'+
 '.b219p{border:1px solid var(--line);border-radius:999px;background:var(--panel2,#fff);color:inherit;padding:2px 10px;font-size:12px;cursor:pointer;margin-left:6px}';
document.head.appendChild(st);

const REC219={
 bath:[['변기',7],['세면대',7],['샤워부스 물때',14],['배수구 머리카락',3],['거울',14],['수전 물때',14],['환풍기 필터',30],['발판 빨기',7],['수건 교체',3],['쓰레기통 비우기',3],['칫솔 컵',14],['줄눈 곰팡이',30],['욕실 바닥',7]],
 room:[['책상 정리',3],['바닥 청소기',7],['침대 시트 갈기',7],['이불 빨래',14],['먼지 털기',7],['쓰레기통 비우기',3],['옷 정리',7],['창틀 닦기',30],['창문 닦기',30],['선풍기·에어컨 필터',30],['침대 밑 청소',30],['콘센트 먼지',60],['커튼 빨기',60]],
 kitchen:[['싱크대',7],['가스레인지',7],['조리대 닦기',3],['배수구 거름망',3],['음식물 쓰레기통',3],['행주 삶기',7],['냉장고 정리',14],['전자레인지 닦기',14],['수세미 교체',14],['후드 필터',30]],
 living:[['바닥 청소기',3],['바닥 걸레질',7],['소파 먼지',14],['TV장 먼지',14],['러그 털기',14],['창문 닦기',30],['방충망',60],['커튼 빨기',60]],
 entry:[['현관 바닥',7],['신발장 정리',14],['베란다 바닥',14],['배수구',30],['창틀 닦기',30],['신발 닦기',14]],
 gen:[['바닥 청소기',7],['먼지 털기',7],['정리',7],['쓰레기통 비우기',7],['창문 닦기',30]]};
const zoneKey=n=>{n=String(n||'');return /욕실|화장실|샤워/.test(n)?'bath':/주방|부엌/.test(n)?'kitchen':/거실/.test(n)?'living':/현관|베란다|발코니/.test(n)?'entry':/방|침실/.test(n)?'room':'gen'};
const ZONES219=[['🚿 욕실 청소','욕실 청소'],['🛏 작은 방 청소','작은 방 청소'],['🍳 주방 청소','주방 청소'],['🛋 거실 청소','거실 청소'],['🚪 현관·베란다','현관·베란다 청소']];
const bk=()=>{if(!C.bk219||typeof C.bk219!=='object')C.bk219={};return C.bk219};
const norm=s=>String(s||'').replace(/\s+/g,'').toLowerCase();
const PER=[3,7,14,30,60,90];
let S=null;   // {pid, name, text, d, newZone}

function parse(text,d,P){
  const seen=new Set(P?kidsOf(P.id).filter(k=>k.status===0).map(k=>norm(k.title)):[]),out=[];
  String(text||'').split(/\r?\n/).forEach(raw=>{
    let s=raw.replace(/^\s*(?:[-•*·▪●]|\d+[.)])\s*/,'').trim();if(!s)return;
    let days=0,m=s.match(/^(.*?)\s+(\d{1,3})\s*(?:일\s?마다|일|d)?$/);
    if(m&&m[1].trim()){s=m[1].trim();days=Math.max(1,Math.min(365,+m[2]))}
    const dup=seen.has(norm(s));seen.add(norm(s));
    out.push({t:s.slice(0,60),d:days||d,own:!!days,dup});
  });
  return out}
function lineIdx(text,name){return String(text||'').split(/\r?\n/).findIndex(l=>{const m=l.trim().match(/^(.*?)(?:\s+\d{1,3}\s*(?:일\s?마다|일)?)?$/);return m&&norm(m[1])===norm(name)})}
function recHTML(){
  const P=S.pid&&TASKS[S.pid],ex=new Set(P?kidsOf(P.id).filter(k=>k.status===0).map(k=>norm(k.title)):[]);
  const lines=S.text;
  return REC219[zoneKey(S.name)].map(([n,d],i)=>{const dis=ex.has(norm(n)),on=lineIdx(lines,n)>=0;
    return `<button type="button" class="chipbtn${dis?' dis':''}" data-b219r="${i}" aria-pressed="${on}"${dis?' title="이미 있어요"':''}>${esc(n)}${d!==S.d?' <small>'+d+'일</small>':''}</button>`}).join('')}
function pvHTML(){
  const P=S.pid&&TASKS[S.pid],rows=parse(S.text,S.d,P),n=rows.filter(r=>!r.dup).length;
  return `<div class="lab">미리보기 — ${n}개${rows.length>n?` <small>(이미 있는 ${rows.length-n}개는 건너뜀)</small>`:''} <small>· 주기를 눌러 바꾸기</small></div>`+
   (rows.length?rows.map((r,i)=>`<div class="pv${r.dup?' dup':''}"><span class="n">${esc(r.t)}</span>${r.dup?'<small>이미 있어요</small>':`<button type="button" data-b219p="${i}">${r.d}일</button>`}</div>`).join(''):'<div class="tiny muted" style="padding:6px 2px">위 칩을 누르거나 아래 칸에 적어 주세요.</div>')+
   `<div class="tiny muted" style="margin:8px 0">첫 차례는 오늘~6일 뒤로 나눠 놓아서 한꺼번에 몰리지 않아요 · 날짜·시간·반복 칸은 안 열어도 돼요</div>
    <button type="button" class="btn" style="width:100%" data-b219go="1"${n&&(S.pid||S.name.trim())?'':' disabled'}>${n}개 추가</button>`}
function draw(){
  const P=S.pid&&TASKS[S.pid];if(S.pid&&!P)return closeSheet();
  sheetCtx={b219:1};
  openSheet(`<div class="b219"><h3><span>🧽 ${S.pid?esc(P.title)+'에 추가':'새 구역 만들기'}</span><button type="button" class="chipbtn" data-b219x="1" aria-label="닫기">×</button></h3>
   ${S.pid?'':`<div class="lab">구역 이름 <small>(고르면 추천이 바뀌어요)</small></div><div class="chs">${ZONES219.map(([l,n])=>`<button type="button" class="chipbtn" data-b219z="${esc(n)}" aria-pressed="${S.name===n}">${l}</button>`).join('')}</div><input class="nm" id="b219N" placeholder="구역 이름 (예: 욕실 청소)" value="${esc(S.name)}" maxlength="30" style="margin-top:6px">`}
   <div class="lab">기본 주기 <small>— 숫자를 안 적은 줄에 들어가요</small></div>
   <div class="chs" id="b219D">${[7,14,30].map(d=>`<button type="button" class="chipbtn" data-b219d="${d}" aria-pressed="${S.d===d}">${d}일마다</button>`).join('')}</div>
   <div class="lab">추천 <small>— 누르면 아래 칸에 들어가고, 다시 누르면 빠져요</small></div><div class="chs" id="b219R">${recHTML()}</div>
   <div class="lab">추가할 것 <small>— 한 줄에 하나 · 뒤에 숫자 = 며칠마다 (붙여넣기 OK)</small></div>
   <textarea id="b219T" placeholder="예)&#10;변기 7&#10;배수구 머리카락 3" enterkeyhint="enter">${esc(S.text)}</textarea>
   <div id="b219P">${pvHTML()}</div></div>`);
  const sc=$('sheetC');sc.scrollTop=0}
function refresh(){const r=$('b219R'),p=$('b219P'),dd=$('b219D');if(!r||!p)return draw();r.innerHTML=recHTML();p.innerHTML=pvHTML();
  if(dd)dd.querySelectorAll('[data-b219d]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.b219d===S.d)))}
window.bulk219=function(pid){
  const P=pid&&TASKS[pid];if(pid&&!P)return;
  S={pid:pid||'',name:P?P.title:'',text:'',d:+bk().d||7};draw()};

function create(){
  const P=S.pid&&TASKS[S.pid];let head=P;
  const rows=parse(S.text,S.d,P).filter(r=>!r.dup);if(!rows.length)return;
  if(!head){const nm=S.name.trim();if(!nm){toast('구역 이름을 적어 주세요');return}
    head=newTask({title:nm,list:'inbox'});head.rep={f:'d',i:30,after:1};head.due=addDays(midKey68(),30);careOn77(head,0);
    try{const a=(C.actions||[]).find(x=>x.name==='집 청소');if(a&&!head.aid)head.aid=a.id}catch(e){}
    saveTask(head)}
  const n=rows.length,base=midKey68();
  rows.forEach((r,i)=>{const k=newTask({title:r.t,list:head.list||'inbox',tags:[...(head.tags||[])]});
    k.parent=head.id;k.rep={f:'d',i:r.d,after:1};
    const off=Math.min(n<=7?i:Math.floor(i*7/n),r.d-1,6);k.due=addDays(base,off);
    careOn77(k,0);saveTask(k)});
  bk().d=S.d;try{save('config')}catch(e){}
  const nm=head.title;closeSheet();S=null;render();toast(`🧽 ${nm}에 ${n}개 더했어요`)}

document.addEventListener('click',e=>{
  const o=e.target.closest('[data-b219]');
  if(o){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();const id=o.dataset.b219;bulk219(id==='new'?'':id);return}
  if(!S||!e.target.closest('.b219'))return;
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.b219x){e.preventDefault();closeSheet();S=null;return}
  if(d.b219d){S.d=+d.b219d;refresh();return}
  if(d.b219z!=null){S.name=d.b219z;const N=$('b219N');if(N)N.value=S.name;refresh();document.querySelectorAll('[data-b219z]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.b219z===S.name)));return}
  if(d.b219r!=null){const [n,dy]=REC219[zoneKey(S.name)][+d.b219r],T=$('b219T'),ls=String(S.text||'').split(/\r?\n/),i=lineIdx(S.text,n);
    if(i>=0)ls.splice(i,1);else{const f=ls.findIndex(l=>!l.trim());const line=n+(dy!==S.d?' '+dy:'');if(f>=0)ls[f]=line;else ls.push(line)}
    S.text=ls.join('\n');if(T)T.value=S.text;refresh();return}
  if(d.b219p!=null){const rows=parse(S.text,S.d,S.pid&&TASKS[S.pid]),r=rows[+d.b219p];if(!r)return;
    const nx=PER[(PER.indexOf(r.d)+1)%PER.length]||7;
    // 몇 번째 입력 줄인지(빈 줄 빼고)
    let c=-1;S.text=String(S.text).split(/\r?\n/).map(l=>{const s=l.replace(/^\s*(?:[-•*·▪●]|\d+[.)])\s*/,'').trim();if(!s)return l;c++;if(c!==+d.b219p)return l;const m=s.match(/^(.*?)\s+(\d{1,3})\s*(?:일\s?마다|일|d)?$/);return (m&&m[1].trim()?m[1].trim():s)+' '+nx}).join('\n');
    const T=$('b219T');if(T)T.value=S.text;refresh();return}
  if(d.b219go){e.preventDefault();create();return}
},true);
document.addEventListener('input',e=>{
  if(!S)return;
  if(e.target&&e.target.id==='b219T'){S.text=e.target.value;const r=$('b219R'),p=$('b219P');if(r)r.innerHTML=recHTML();if(p)p.innerHTML=pvHTML()}
  else if(e.target&&e.target.id==='b219N'){S.name=e.target.value;const r=$('b219R');if(r)r.innerHTML=recHTML();const p=$('b219P');if(p)p.innerHTML=pvHTML()}});

const plus=(id,t)=>`<button type="button" class="chipbtn b219p" data-b219="${id}" aria-label="${esc(t)}에 여러 개 추가" title="${esc(t)}에 항목 여러 개 한 번에 추가">＋</button>`;
// ① 할 일 → 관리 목록의 구역 줄
taskRow=(function(prev){return function(t){let h=prev.apply(this,arguments);try{if(typeof isFold132==='function'&&isFold132(t))h=h.replace(/(<span class="kcount f132"[^>]*>[^<]*(?:<b>[^<]*<\/b>[^<]*)*<\/span>)/,'$1'+plus(t.id,t.title))}catch(e){console.error(e)}return h}})(taskRow);
// ③ 구역 머리 상세 → 📦 묶인 할 일
kidsBoxHTML=(function(prev){return function(t){let h=prev.apply(this,arguments);try{
  if(t&&!t.parent&&t.status===0&&typeof isCare76==='function'&&isCare76(t)&&/data-x56kadd/.test(h))h=h.replace(/(<form class="krow" data-x56kadd)/,`<div style="margin:6px 0"><button type="button" class="chipbtn" data-b219="${t.id}">＋ 여러 개 한 번에 (추천 칩·붙여넣기)</button></div>$1`)}catch(e){console.error(e)}return h}})(kidsBoxHTML);
// ④ 할 일 → 관리 맨 위 ＋ 새 구역
careTasks76=(function(prev){return function(){const r=prev.apply(this,arguments);try{
  const L=$('tList');if(L&&((C.ui.tasks||{}).sel==='care')){const bar=L.querySelector('.care76.bar');if(bar&&!bar.querySelector('[data-b219]'))bar.insertAdjacentHTML('beforeend','<button type="button" class="btn ghost sm" data-b219="new">＋ 새 구역</button>')}}catch(e){console.error(e)}return r}})(careTasks76);
})();
