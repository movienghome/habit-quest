/* v13.251 (w282): 할 일·블록 우클릭 메뉴 정리 2차(사용자 12/26) — ① `📅 날짜 변경…`에 마우스를 올리면 옆에 내일·모레·주말·다음 주·+1주 작은 메뉴가 바로 뜸(PC; 폰은 누르면 같은 선택 메뉴가 열려 그대로)
   ② `⋯ 더 보기`를 없앰 — 안에 있던 `☑ 일퀘`·`🧽 관리`·`⏱ 루틴` 칩은 메뉴에서 뺌(상세·카드에 그대로 있음), `🚫 안 하기`만 첫 화면으로 ③ `✂ 쪼개기`를 첫 화면(복사 밑)에 — 누르면 😶 피하고 있어요의 쪼개기 입력 화면이 바로 열림.
   표시만 바꿈 — 항목의 f는 원래 것 재사용(w130 미루기·w199 쪼개기). w198 `tidy198`·w208 `tidy208`이 그린 뒤에 손봄. */
(function(){
let TK282=null,CAP=null,FT=null;
taskMenu61=(function(prev){return function(t){TK282=t;try{return prev.apply(this,arguments)}finally{TK282=null}}})(taskMenu61);
closeMenu61=(function(prev){return function(){if(CAP)return;return prev.apply(this,arguments)}})(closeMenu61);
const T=b=>b.textContent.replace(/\s+/g,' ').trim();
function rmFly(){const f=document.querySelector('#m61 .f282');if(f)f.remove();clearTimeout(FT)}
function openFly(btn,idx){
  const m=document.getElementById('m61');if(!m||!M61||!M61.items[idx]||m.querySelector('.f282'))return;
  const it=M61.items[idx];let got=null;
  CAP={};try{it.f()}catch(e){console.error(e)}finally{got=CAP.items;CAP=null}
  if(!Array.isArray(got))return;
  const q=got.filter(z=>z&&typeof z==='object'&&!('html' in z)&&z.l);if(!q.length)return;
  const f=document.createElement('div');f.className='f282';f.setAttribute('role','menu');
  q.forEach(z=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','menuitem');b.innerHTML=z.l;if(z.dis)b.disabled=true;
    b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();z.f()});f.appendChild(b)});
  const more=document.createElement('button');more.type='button';more.setAttribute('role','menuitem');more.className='more282';more.textContent='📆 날짜 고르기…';
  more.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();closeMenu61();try{it.f()}catch(x){console.error(x)}});f.appendChild(more);
  f.addEventListener('pointerenter',()=>clearTimeout(FT));f.addEventListener('pointerleave',()=>{FT=setTimeout(rmFly,220)});
  m.appendChild(f);
  const mr=m.getBoundingClientRect(),br=btn.getBoundingClientRect(),fr=f.getBoundingClientRect();
  let left=mr.right-4;if(left+fr.width>innerWidth-8)left=Math.max(8,mr.left-fr.width+4);
  f.style.left=left+'px';f.style.top=Math.max(8,Math.min(br.top-6,innerHeight-fr.height-8))+'px'}
function tidy282(m,t){
  const sub=m.querySelector('[data-sub198="more"]');
  const btns=()=>[...m.querySelectorAll(':scope > button[role="menuitem"]')];
  if(sub){
    const grp=[...m.querySelectorAll('[data-g198="more"],[data-g198="more2"]')];
    const row=m.querySelector(':scope > .ch208');if(row)row.remove();
    const chipRe=/^(☑ 일퀘|🧽 관리로|⏱ )/;
    const keep=grp.filter(b=>b.tagName==='BUTTON'&&!chipRe.test(T(b)));
    grp.filter(b=>!keep.includes(b)).forEach(b=>b.remove());
    keep.forEach(b=>{b.hidden=false;b.classList.remove('in198');delete b.dataset.g198;sub.before(b)});
    sub.remove()}
  // ✂ 쪼개기 — 복사 밑(없으면 막힐 때 위)
  if(t&&t.status===0&&typeof avoid65==='function'&&!m.querySelector('.sp282')){
    const idx=M61.items.push({l:'✂ 쪼개기',f:()=>{avoid65(t.id);if(ui.av65){ui.av65.view='split';avRedraw65()}}})-1;
    const b=document.createElement('button');b.type='button';b.setAttribute('role','menuitem');b.dataset.m61=idx;b.className='sp282';b.textContent='✂ 쪼개기';
    const stuck=m.querySelector('[data-sub198="stuck"]'),cp=btns().find(x=>/^📄 복사/.test(T(x)));
    if(stuck)stuck.before(b);else if(cp)cp.after(b);else{const d=m.querySelector(':scope > hr:last-of-type');if(d)d.before(b);else m.appendChild(b)}}
  // 날짜 변경 — 마우스를 올리면 옆 메뉴
  const dt=btns().find(b=>!b.dataset.g198&&/^📅/.test(T(b))&&/날짜 변경/.test(T(b)));
  if(dt){const idx=+dt.dataset.m61;
    dt.addEventListener('pointerenter',e=>{if(e.pointerType&&e.pointerType!=='mouse')return;clearTimeout(FT);openFly(dt,idx)});
    dt.addEventListener('pointerleave',()=>{FT=setTimeout(rmFly,220)});
    btns().forEach(b=>{if(b!==dt)b.addEventListener('pointerenter',()=>{FT=setTimeout(rmFly,120)})})}
  // 겹친 구분선 정리
  let prevHr=true;[...m.querySelectorAll(':scope > *')].forEach(n=>{if(n.tagName==='HR'){if(prevHr)n.remove();else prevHr=true}else if(!n.hidden)prevHr=false});
  const last=[...m.querySelectorAll(':scope > *')].filter(n=>!n.hidden).pop();if(last&&last.tagName==='HR')last.remove()}
menu61=(function(prev){return function(x,y,title,items){
  if(CAP){CAP.items=items;return}
  const r=prev.apply(this,arguments);
  try{const m=document.getElementById('m61');if(TK282&&m&&m.querySelector('[data-sub198]')){tidy282(m,TK282);
    const rc=m.getBoundingClientRect();m.style.top=Math.max(8,Math.min(parseFloat(m.style.top)||rc.top,innerHeight-rc.height-8))+'px'}}catch(e){console.error(e)}
  return r}})(menu61);
})();
