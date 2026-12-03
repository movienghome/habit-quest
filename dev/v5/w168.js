/* ---- v13.58 (w168.js): 할 일 상세 메모 라이브뷰 + 메모 칸 높이 고정 (사용자 12/3 "메모 라이브뷰가 가능하게 · 메모 박스 길이도 할 일마다 설정한 걸로 고정")
   · 옵시디언 '라이브 프리뷰'처럼: 글을 고치는 **그 줄만 원문**(`**굵게**` 기호가 보임)이고 나머지 줄은 서식이 바로 적용된 모습(굵게·기울임·하이라이트·취소선·목록·체크박스). 글(t.note)·`#tsNote`가 그대로 원본 — 편집 칸은 안 보이게 두고 값만 맞춰 줌(tsRead·tsCommit이 그대로 읽음).
   · 편집은 contenteditable(`#lv168`) 한 칸. 줄 나누기·지우기·붙이기·되돌리기(Ctrl+Z)는 직접 처리해 원문 줄 배열 `ED.L`과 항상 맞춤. 한글 조합 중엔 화면을 다시 그리지 않음(값만 맞춤).
   · 서식 단추 줄(.tb167)의 B I H S와 Ctrl+B/I/Shift+H는 `wrap167`을 다시 대입해 라이브 칸에서도 동작(여러 줄 고른 것도 줄마다 감쌈, 이미 감쌌으면 풀기). 맨 오른쪽 `원문` 단추 = 옛 글 칸(textarea)으로 바꾸기(기기에 기억 `hq-nraw168`).
   · 높이: 칸 오른쪽 아래 손잡이(⌟)를 끌면 높이가 바뀌고 `t.nh168`(px)로 그 할 일에 저장 → 다시 열어도 같음. 두 번 누르거나 Enter = 자동 높이로 되돌리기. 아무것도 안 정했으면 내용에 맞게(최대 약 8줄). */
(function(){
const LI=LI79;
const ED={A:-1,L:[''],comp:0,down:0,undo:[],redo:[],ts:0,raw:false,drag:null};
try{ED.raw=localStorage.getItem('hq-nraw168')==='1'}catch(e){}
const root=()=>document.getElementById('lv168');
const curT=()=>TASKS[(sheetCtx||{}).task];
const inl=r=>r.trim()?fmt167(esc(r)):'';
/* 보이는 글 ↔ 원문 위치 (서식 기호는 보이는 글에서 빠짐) */
const PASS=[[/\*\*([^*\n]+?)\*\*/g,0],[/==([^=\n]+?)==/g,0],[/~~([^~\n]+?)~~/g,0],[/(^|[^*\w])\*([^*\s][^*\n]*?)\*(?![*\w])/g,1]];
function visMap(raw,base){let v=raw,ix=[];for(let i=0;i<raw.length;i++)ix.push(i+base);
  PASS.forEach(([re,it])=>{re.lastIndex=0;const del=[];let m;while((m=re.exec(v))){const e=m.index+m[0].length;
      if(it){const lead=m[1].length;del.push(m.index+lead,e-1)}else{del.push(m.index,m.index+1,e-2,e-1)}if(m[0].length===0)re.lastIndex++}
    del.sort((a,b)=>b-a);del.forEach(k=>{v=v.slice(0,k)+v.slice(k+1);ix.splice(k,1)})});
  return {v,ix}}
function parts(raw){const m=LI.exec(raw);return m?{m,txt:m[4],base:raw.length-m[4].length}:{m:null,txt:raw,base:0}}
function flag(){const R=root();if(R)R.classList.toggle('empty',ED.L.join('')==='')}
function paintLine(i){const R=root(),d=R&&R.children[i];if(!d)return;const raw=ED.L[i],act=i===ED.A,P=parts(raw);d.dataset.i=i;
  if(act||!P.m){d.className='l168'+(act?' act':'');d.removeAttribute('style');d.innerHTML=`<span class="c168">${(act?esc(raw):inl(raw))||'<br>'}</span>`;return}
  const m=P.m,ind=Math.min(4,Math.floor(m[1].replace(/\t/g,'  ').length/2)),cb=m[3]!=null,dn=cb&&m[3]!==' ';
  d.className='l168 li'+(dn?' dn':'');d.style.marginLeft=(ind*14)+'px';
  d.innerHTML=(cb?`<span class="m168 k168" contenteditable="false" role="checkbox" aria-checked="${dn}" aria-label="${dn?'체크 풀기':'체크하기'}" data-t168="tog">${dn?'☑':'☐'}</span>`:'<span class="m168" contenteditable="false" aria-hidden="true">•</span>')
    +`<span class="c168">${inl(m[4])||'<br>'}</span><span class="a168" contenteditable="false"><button type="button" tabindex="-1" data-t168="up" aria-label="위로" title="위로">↑</button><button type="button" tabindex="-1" data-t168="dn" aria-label="아래로" title="아래로">↓</button>${cb?'<button type="button" tabindex="-1" data-t168="pro" aria-label="묶인 할 일로" title="묶인 할 일로 (점수 따로)">↗</button>':''}</span>`}
function paintAll(){const R=root();if(!R)return;R.innerHTML='';ED.L.forEach(()=>R.appendChild(document.createElement('div')));ED.L.forEach((_,i)=>paintLine(i));flag()}
/* 선택 위치 → {i 줄, r 원문 위치} (end=true면 글자 '뒤' 경계로) */
function pos(node,off,end){const R=root();if(!R||!node)return null;
  if(node===R){const n=R.children.length;return off>=n?{i:n-1,r:ED.L[n-1].length}:{i:off,r:0}}
  const el=node.nodeType===1?node:node.parentNode,d=el&&el.closest&&el.closest('.l168');if(!d||!R.contains(d))return null;
  const i=[...R.children].indexOf(d),raw=ED.L[i];if(raw==null)return null;
  const c=d.querySelector('.c168');let v=0;
  if(c&&(c===node||c.contains(node))){const g=document.createRange();g.setStart(c,0);g.setEnd(node,off);v=g.toString().length}
  else if(node===d){const ci=[...d.childNodes].indexOf(c);v=off<=ci?0:1e9}
  else if(el.closest('.a168'))v=1e9;
  if(i===ED.A)return {i,r:Math.min(v,raw.length)};
  const P=parts(raw),mp=visMap(P.txt,P.base);
  if(v>=1e9||v>=mp.ix.length)return {i,r:raw.length};
  if(end)return {i,r:v>0?mp.ix[v-1]+1:(P.m?P.base:0)};
  return {i,r:mp.ix[v]}}
function range(){const s=getSelection(),R=root();if(!R||!s.rangeCount||!(s.anchorNode===R||R.contains(s.anchorNode)))return null;
  const pa=pos(s.anchorNode,s.anchorOffset),pb=pos(s.focusNode,s.focusOffset);if(!pa||!pb)return null;
  const ea=pos(s.anchorNode,s.anchorOffset,1),eb=pos(s.focusNode,s.focusOffset,1);
  const aFirst=pa.i<pb.i||(pa.i===pb.i&&pa.r<=pb.r);const a=aFirst?pa:pb,b=aFirst?eb:ea;
  if(a.i===b.i&&b.r<a.r)return {a,b:a,col:true};
  return {a,b,col:s.isCollapsed||(a.i===b.i&&a.r===b.r)}}
function caret(i,r,r2){const R=root(),d=R&&R.children[i];if(!d)return;const c=d.querySelector('.c168');if(!c)return;
  if(document.activeElement!==R)R.focus({preventScroll:true});
  const g=document.createRange(),tn=c.firstChild&&c.firstChild.nodeType===3?c.firstChild:null;
  if(tn){g.setStart(tn,Math.min(r,tn.length));g.setEnd(tn,Math.min(r2==null?r:r2,tn.length))}else{g.setStart(c,0);g.collapse(true)}
  const s=getSelection();s.removeAllRanges();s.addRange(g);try{d.scrollIntoView({block:'nearest'})}catch(e){}}
function flushChg(){if(!ED.ct)return;clearTimeout(ED.ct);ED.ct=0;const ta=ED.ta;if(!ta)return;
  if(document.contains(ta)&&$('tsNote')===ta){ta.dispatchEvent(new Event('change',{bubbles:true}));return}
  const t=TASKS[ED.tid];if(t&&t.note!==ta.value){t.note=ta.value;saveTask(t)}}   // 창이 이미 닫혔으면 바로 저장
function push(){const ta=$('tsNote');if(!ta)return;const v=ED.L.join('\n');flag();if(ta.value===v)return;ta.value=v;ED.ta=ta;ED.tid=(sheetCtx||{}).task;
  ta.dispatchEvent(new Event('input',{bubbles:true}));clearTimeout(ED.ct);ED.ct=setTimeout(flushChg,500)}   // 옛 칸처럼 'change'로 저장(치는 중엔 잠깐 멈출 때)
function cur(){const s=range();return {v:ED.L.join('\n'),A:s?s.b.i:Math.max(0,ED.A),r:s?s.b.r:0}}
function snap(force){const n=Date.now();if(!force&&n-ED.ts<700){ED.ts=n;return}ED.ts=n;ED.undo.push(cur());if(ED.undo.length>100)ED.undo.shift();ED.redo.length=0}
function struct(L,A,r,r2){snap(true);ED.L=L;ED.A=A;paintAll();caret(A,r,r2);push()}
function undo(u){const from=u?ED.undo:ED.redo,to=u?ED.redo:ED.undo;if(!from.length)return;to.push(cur());const z=from.pop();
  ED.L=z.v.split('\n');ED.A=Math.min(z.A,ED.L.length-1);paintAll();caret(ED.A,Math.min(z.r,ED.L[ED.A].length));push()}
function activate(i,r){const o=ED.A;ED.A=i;if(o>=0&&o!==i)paintLine(o);paintLine(i);caret(i,r)}
function replace(a,b,text){const L=ED.L.slice(),head=L[a.i].slice(0,a.r),tail=L[b.i].slice(b.r),ps=String(text).replace(/\r/g,'').split('\n');
  const mid=ps.slice();mid[0]=head+mid[0];const ll=mid[mid.length-1].length;mid[mid.length-1]+=tail;
  L.splice(a.i,b.i-a.i+1,...mid);struct(L,a.i+ps.length-1,ll)}
function enter(s){const raw=ED.L[s.a.i],m=LI.exec(raw);
  if(s.col&&m&&s.a.r===raw.length){
    if(!m[4].trim()){const L=ED.L.slice();L[s.a.i]='';struct(L,s.a.i,0);return}   // 빈 항목에서 Enter = 목록 끝내기
    const ins=m[1]+m[2]+' '+(m[3]!=null?'[ ] ':''),L=ED.L.slice();L.splice(s.a.i+1,0,ins);struct(L,s.a.i+1,ins.length);return}
  replace(s.a,s.b,'\n')}
function fromDom(){const R=root(),A=ED.A;if(!R||A<0||!R.children[A])return;const c=R.children[A].querySelector('.c168');if(!c)return;
  const v=c.textContent.replace(/[\n​]/g,'');if(v!==ED.L[A]){snap(false);ED.L[A]=v;push()}}
/* ---- 서식 단추 ---- */
function wrap(mk,ph){const k=mk.length;let s=range();if(!s){const n=ED.L.length-1;activate(n,ED.L[n].length);s=range()}if(!s)return;
  const L=ED.L.slice();
  if(s.col){const raw=L[s.a.i];L[s.a.i]=raw.slice(0,s.a.r)+mk+ph+mk+raw.slice(s.a.r);struct(L,s.a.i,s.a.r+k,s.a.r+k+ph.length);return}
  let A=s.b.i,r1=0,r2=0;
  for(let i=s.a.i;i<=s.b.i;i++){const raw=L[i],P=parts(raw);let x=i===s.a.i?s.a.r:0,y=i===s.b.i?s.b.r:raw.length;x=Math.max(x,P.base);if(y<=x)continue;
    if(raw.slice(x-k,x)===mk&&raw.slice(y,y+k)===mk){L[i]=raw.slice(0,x-k)+raw.slice(x,y)+raw.slice(y+k);r1=x-k;r2=y-k}
    else if(y-x>=2*k&&raw.slice(x,x+k)===mk&&raw.slice(y-k,y)===mk){L[i]=raw.slice(0,x)+raw.slice(x+k,y-k)+raw.slice(y);r1=x;r2=y-2*k}
    else{L[i]=raw.slice(0,x)+mk+raw.slice(x,y)+mk+raw.slice(y);r1=x+k;r2=y+k}}
  if(s.a.i===s.b.i)struct(L,A,r1,r2);else struct(L,A,r2)}
const wrap0=wrap167;
wrap167=function(mk,ph){if(ED.raw||!root())return wrap0.apply(this,arguments);wrap(mk,ph)};
/* ☐ 체크박스로 (w167 chk167을 라이브 칸용으로 다시 대입) — 고른 줄 전부, 안 골랐으면 커서 줄. 끝이 다음 줄 맨 앞이면 그 줄은 뺌. */
function box(){let s=range();if(!s){const n=ED.L.length-1;activate(n,ED.L[n].length);s=range()}if(!s)return;
  const i0=s.a.i;let i1=s.b.i;if(!s.col&&i1>i0&&s.b.r===0)i1--;
  const L=ED.L.slice(),seg=chkLines167(L.slice(i0,i1+1));L.splice(i0,i1-i0+1,...seg);struct(L,i1,L[i1].length)}
const chk0=chk167;
chk167=function(){if(ED.raw||!root())return chk0.apply(this,arguments);box()};
/* ---- 짜기 ---- */
function sizeApply(t){const R=root(),ta=$('tsNote');const h=t&&t.nh168>=40?t.nh168:0;
  if(R){R.style.height=h?h+'px':'';R.style.maxHeight=h?'none':''}
  if(ta){ta.style.height=h?h+'px':'';ta.dataset.h0=''}}
function mode(sc){const w=sc.querySelector('.lw168'),ta=$('tsNote'),pv=sc.querySelector('.nv79');if(!w||!ta)return;
  hide78(w,ED.raw);hide78(ta,!ED.raw);if(!ED.raw&&pv)hide78(pv,true);
  const b=sc.querySelector('[data-raw168]');if(b)b.setAttribute('aria-pressed',ED.raw)}
function build(sc,t){const ta=$('tsNote');if(!ta)return;sc.querySelectorAll('.lw168').forEach(x=>x.remove());
  const w=document.createElement('div');w.className='lw168';
  w.innerHTML='<div id="lv168" class="lv168" contenteditable="true" role="textbox" aria-multiline="true" aria-label="메모 — 눌러서 쓰기" spellcheck="false" data-ph="메모"></div><div class="gp168" role="separator" aria-orientation="horizontal" aria-label="메모 칸 높이 조절 — 끌어서 바꾸고 두 번 누르면 자동" title="끌어서 높이 바꾸기 · 두 번 누르면 자동 높이" tabindex="0"></div>';
  ta.insertAdjacentElement('afterend',w);
  ED.L=String(ta.value).split('\n');ED.A=-1;ED.undo=[];ED.redo=[];ED.comp=0;ED.down=0;paintAll();sizeApply(t);
  const tb=sc.querySelector('.tb167');if(tb&&!tb.querySelector('[data-raw168]'))tb.insertAdjacentHTML('beforeend','<button type="button" class="raw168" data-raw168="1" aria-pressed="false" title="원문 글 칸으로 바꾸기 (기호가 다 보여요)" aria-label="원문으로 보기">원문</button>');
  mode(sc)}
drawTaskSheet=(function(prev){return function(){const r=prev.apply(this,arguments);try{const sc=$('sheetC'),t=curT();if(sc&&t&&$('tsNote'))build(sc,t)}catch(e){console.error(e)}return r}})(drawTaskSheet);
/* ---- 이벤트 ---- */
const tgt=e=>{const R=root();return R&&e.target&&(e.target===R||(e.target.nodeType===1&&R.contains(e.target)))};
document.addEventListener('beforeinput',e=>{if(!tgt(e))return;const t=e.inputType;
  if(t==='historyUndo'||t==='historyRedo'){e.preventDefault();undo(t==='historyUndo');return}
  if(ED.comp||t==='insertCompositionText')return;
  const s=range();if(!s){e.preventDefault();return}
  if(t==='insertParagraph'||t==='insertLineBreak'){e.preventDefault();enter(s);return}
  if(/^insertFrom/.test(t)||t==='insertReplacementText'){e.preventDefault();return}
  if(/^delete/.test(t)){
    if(!s.col){e.preventDefault();replace(s.a,s.b,'');return}
    if(s.a.i!==ED.A){e.preventDefault();activate(s.a.i,s.a.r);return}
    const raw=ED.L[s.a.i],back=/Backward$/.test(t);
    if(back?s.a.r>0:s.a.r<raw.length){snap(false);return}   // 한 줄 안에서 지우기는 브라우저가
    e.preventDefault();
    if(back&&s.a.i>0)replace({i:s.a.i-1,r:ED.L[s.a.i-1].length},{i:s.a.i,r:0},'');
    else if(!back&&s.a.i<ED.L.length-1)replace({i:s.a.i,r:raw.length},{i:s.a.i+1,r:0},'');
    return}
  if(t==='insertText'){const d=e.data;if(d==null)return;
    if(s.col&&s.a.i===ED.A&&!/\n/.test(d))return;   // 쓰는 줄 안에서 글자 넣기는 브라우저가
    e.preventDefault();replace(s.a,s.b,d)}},true);
document.addEventListener('input',e=>{if(tgt(e))fromDom()},true);
document.addEventListener('compositionstart',e=>{if(tgt(e))ED.comp=1},true);
document.addEventListener('compositionend',e=>{if(tgt(e)){ED.comp=0;fromDom()}},true);
document.addEventListener('paste',e=>{if(!tgt(e))return;e.preventDefault();const cd=e.clipboardData||window.clipboardData;if(!cd)return;
  const f=[...(cd.files||[])].find(x=>/^image\//.test(x.type)),t=curT();
  if(f&&t){if((t.imgs167||[]).length>=3){toast('이미지는 할 일마다 3장까지예요');return}
    shrink167(f).then(d=>{(t.imgs167=t.imgs167||[]).push(d);saveTask(t);bar167($('sheetC'),t);toast('🖼 이미지를 줄여서 붙였어요')}).catch(()=>toast('이미지를 못 붙였어요'));return}
  const tx=cd.getData('text/plain');if(!tx)return;const s=range();if(s)replace(s.a,s.b,tx)},true);
document.addEventListener('drop',e=>{if(tgt(e))e.preventDefault()},true);
document.addEventListener('dragstart',e=>{if(tgt(e))e.preventDefault()},true);
document.addEventListener('keydown',e=>{if(!tgt(e)||e.isComposing||e.keyCode===229)return;const mod=e.ctrlKey||e.metaKey;if(!mod||e.altKey)return;const k=e.key.toLowerCase();
  if(k==='b'&&!e.shiftKey){e.preventDefault();e.stopPropagation();wrap('**','글')}
  else if(k==='i'&&!e.shiftKey){e.preventDefault();e.stopPropagation();wrap('*','글')}
  else if(k==='h'&&e.shiftKey){e.preventDefault();e.stopPropagation();wrap('==','글')}
  else if(k==='z'){e.preventDefault();e.stopPropagation();undo(!e.shiftKey)}
  else if(k==='y'){e.preventDefault();e.stopPropagation();undo(false)}},true);
document.addEventListener('pointerdown',e=>{if(tgt(e))ED.down=1},true);
function up(){if(!ED.down)return;ED.down=0;setTimeout(selChange,0)}
addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);
function selChange(){const R=root();if(!R||ED.comp||ED.down)return;const s=getSelection();if(!s.rangeCount||!R.contains(s.anchorNode)&&s.anchorNode!==R||!s.isCollapsed)return;
  const p=pos(s.anchorNode,s.anchorOffset);if(p&&p.i!==ED.A)activate(p.i,p.r)}
document.addEventListener('selectionchange',selChange);
document.addEventListener('focusout',e=>{if(!tgt(e))return;flushChg();setTimeout(()=>{const R=root();if(!R||R.contains(document.activeElement))return;if(ED.A>=0){const o=ED.A;ED.A=-1;paintLine(o)}},0)},true);
document.addEventListener('mousedown',e=>{if(e.target.closest&&e.target.closest('#lv168 .m168,#lv168 .a168,.raw168'))e.preventDefault()},true);
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;
  if(T.closest('[data-raw168]')){e.preventDefault();e.stopPropagation();const sc=$('sheetC'),t=curT();if(!sc||!t)return;fromDom();flushChg();ED.raw=!ED.raw;try{localStorage.setItem('hq-nraw168',ED.raw?'1':'0')}catch(x){}
    if(ED.raw){mode(sc)}else{build(sc,t)}return}
  const b=T.closest('#lv168 [data-t168]');if(!b)return;e.preventDefault();e.stopPropagation();
  const d=b.closest('.l168'),i=+d.dataset.i,act=b.dataset.t168,L=ED.L.slice();if(!(i>=0&&i<L.length))return;
  if(act==='tog'){L[i]=L[i].replace(/\[( |x|X)\]/,(m,c)=>c===' '?'[x]':'[ ]');snap(true);ED.L=L;paintLine(i);push();return}
  if(act==='up'||act==='dn'){const j=i+(act==='up'?-1:1);if(j<0||j>=L.length||!LI.test(L[j]))return;[L[i],L[j]]=[L[j],L[i]];snap(true);ED.L=L;ED.A=-1;paintAll();push();return}
  if(act==='pro'){const m=LI.exec(L[i]),ti=m&&m[4].trim();if(!ti)return;L.splice(i,1);snap(true);ED.L=L.length?L:[''];ED.A=-1;paintAll();push();
    const tt=tsRead();if(!tt)return;const k=newTask({title:ti,list:tt.list,tags:[...(tt.tags||[])]});k.parent=tt.id;if(m[3]&&m[3]!==' '){k.status=2;k.doneAt=dateKey()}saveTask(k);o78(tt).kids=1;tsCommit(true,false);render();toast(`'${ti}'를 묶인 할 일로 바꿨어요`)}},true);
/* ---- 높이 손잡이 ---- */
function saveH(h){const t=curT();if(!t)return;if(h){t.nh168=Math.round(h)}else delete t.nh168;try{tsCommit(false)}catch(e){console.error(e)}}
document.addEventListener('pointerdown',e=>{const g=e.target.closest&&e.target.closest('.gp168'),R=root();if(!g||!R)return;e.preventDefault();ED.drag={y:e.clientY,h:R.offsetHeight,id:e.pointerId,g};try{g.setPointerCapture(e.pointerId)}catch(x){}},true);
document.addEventListener('pointermove',e=>{const d=ED.drag,R=root();if(!d||!R)return;const h=Math.max(48,Math.min(900,d.h+e.clientY-d.y));R.style.maxHeight='none';R.style.height=h+'px';ED.hh=h},true);
function dEnd(){const d=ED.drag;if(!d)return;ED.drag=null;if(ED.hh){saveH(ED.hh);ED.hh=0}}
addEventListener('pointerup',dEnd,true);addEventListener('pointercancel',dEnd,true);
document.addEventListener('dblclick',e=>{if(e.target.closest&&e.target.closest('.gp168')){e.preventDefault();sizeApply({});saveH(0)}},true);
document.addEventListener('keydown',e=>{const g=e.target.closest&&e.target.closest('.gp168'),R=root();if(!g||!R)return;
  if(e.key==='Enter'||e.key==='Home'){e.preventDefault();sizeApply({});saveH(0)}
  else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const h=Math.max(48,Math.min(900,R.offsetHeight+(e.key==='ArrowDown'?24:-24)));R.style.maxHeight='none';R.style.height=h+'px';saveH(h)}},true);
// 원문 칸(textarea)으로 바꿨을 때 끈 높이도 기억
addEventListener('pointerup',e=>{const ta=$('tsNote'),t=curT();if(!ED.raw||!ta||!t||ta.classList.contains('hid78')||ED.drag)return;
  if(!ta.dataset.h0)ta.dataset.h0=String(ED.h0||0);setTimeout(()=>{const h=ta.offsetHeight,b=t.nh168||ED.h0;if(b&&Math.abs(h-b)>3&&h>=40)saveH(h)},0)},false);
window.lv168=ED;
})();
