/* ================= w274 (v13.237): ✎ 편집 화면 새 단장 2단계 =================
   1단계(w235) 뒤 남은 칸 — 사용자 승인(12/14 A, 12/23 "1~4번까지"): 지금 스킨 색만 씀, 폰·PC 같이.
   ① 넘치던 표(`.etable`) → 줄 하나(이름 + 값 알약) + 누르면 편집 창(칸마다 이름·− ＋)
   ② 숫자·고르기 칸 더미(`.kv`) → `이름 … 값 알약`(알약 누르면 그 자리에서 − ＋) 설정 줄
   ③ 체크 상자(아래 메뉴·홈 화면) → 스위치
   ④ 지우기·초기화 → 빨간 글자+아이콘 '위험' 묶음(표 줄은 편집 창 맨 아래)
   ⑤ 일퀘 요일 표가 폰에서 잘리던 것 → 이름 한 줄 + 요일 일곱 칸
   표시만 바꿈 — 데이터·저장 경로는 그대로(편집 창 칸은 원래 칸과 같은 data-col·data-f를 달아 기존 change 처리가 저장함). */
(function(){
const q=(r,s)=>[...r.querySelectorAll(s)];
let busy=false,raf=0,SH=null; // SH = 열린 편집 창 {col,id}
function lab(f){return (f.getAttribute('aria-label')||f.dataset.f||'').trim()}
function val(f){if(f.tagName==='SELECT'){const o=f.options[f.selectedIndex];return o?o.textContent.trim():''}return String(f.value||'').trim()}
function short(s,n){s=String(s);return s.length>n?s.slice(0,n-1)+'…':s}
const FS='[data-col],[data-ls]';
function fieldsOf(r){return q(r,FS)}
function keyOf(f){return f.dataset.col?[f.dataset.col,f.dataset.id]:['ls',f.dataset.ls]}
function delOf(r){return r.querySelector('.x[data-del],.x[data-lsdel]')}
function isIcon(f){return f.tagName==='INPUT'&&f.type==='text'&&+f.getAttribute('maxlength')>0&&+f.getAttribute('maxlength')<=4}
function titleField(fs){return fs.find(f=>f.tagName==='INPUT'&&f.type==='text'&&!isIcon(f))||fs.find(f=>f.tagName==='SELECT')||fs[0]}
/* ---- ① 표 → 줄 ---- */
function sumHTML(r){
  const fs=fieldsOf(r);const tf=titleField(fs);const ic=fs.find(isIcon);
  const title=(ic&&val(ic)?val(ic)+' ':'')+(val(tf)||'(이름 없음)');
  const pills=fs.filter(f=>f!==tf&&f!==ic).map(f=>{
    let v=val(f);if(v===''||(f.tagName==='SELECT'&&f.value===''&&f.dataset.f!=='once'))return '';
    const l=lab(f).replace(/\(.*?\)/g,'').trim();
    if(f.tagName==='SELECT')return `<span class="pl274">${esc(l)} <b>${esc(short(v,16))}</b></span>`;
    if(f.type==='number')return `<span class="pl274">${esc(l)} <b>${esc(v)}</b></span>`;
    return `<span class="pl274">${esc(l)} <b>${esc(short(v,14))}</b></span>`}).join('');
  return `<span class="tt274">${esc(title)}</span>${pills?`<span class="pls274">${pills}</span>`:''}`}
function rows274(body){
  q(body,'.etable,.vtable[data-drop="reorder:lists"]').forEach(tb=>{
    const rs=q(tb,'.erow:not(.head),.vrow:not(.head)');if(!rs.length)return;
    if(fieldsOf(rs[0]).length<2){tb.classList.add('one274');return}
    tb.classList.add('t274');
    rs.forEach(r=>{
      let b=r.querySelector(':scope > .sum274');
      const h=sumHTML(r);
      if(!b){b=document.createElement('button');b.type='button';b.className='sum274';b.setAttribute('aria-label','눌러서 고치기');const f=r.querySelector(FS);const k=keyOf(f);b.dataset.s274=k[0]+'\u0001'+k[1];r.insertBefore(b,f)}
      if(b.innerHTML!==h)b.innerHTML=h;
      r.style.gridTemplateColumns='';
    });
  });
}
/* ---- 편집 창 ---- */
function rowOf(col,id){return q(document.getElementById('editBody')||document,'.erow,.vrow').find(r=>{const f=r.querySelector(FS);if(!f)return false;const k=keyOf(f);return k[0]===col&&k[1]===id})}
function stp(inp,w){const m=document.createElement('button');m.type='button';m.className='sb274';m.textContent='−';m.setAttribute('aria-label','줄이기');const p=document.createElement('button');p.type='button';p.className='sb274';p.textContent='＋';p.setAttribute('aria-label','늘리기');
  const go=d=>{const st=parseFloat(inp.step)||1;let v=(parseFloat(inp.value)||0)+d*st;const mn=inp.min!==''?+inp.min:-Infinity,mx=inp.max!==''?+inp.max:Infinity;v=Math.min(mx,Math.max(mn,v));v=+v.toFixed(4);inp.value=v;inp.dispatchEvent(new Event('change',{bubbles:true}))};
  m.onclick=()=>go(-1);p.onclick=()=>go(1);w.append(m,inp,p)}
function closeSh(){const o=document.getElementById('sh274');if(o)o.remove();SH=null;document.removeEventListener('keydown',esc274,true)}
function esc274(e){if(e.key==='Escape'){e.stopPropagation();closeSh()}}
function syncSh(){const o=document.getElementById('sh274');if(!o||!SH)return;
  const r=rowOf(SH.col,SH.id);if(!r){closeSh();return}
  q(o,FS).forEach(c=>{const orig=q(r,FS).find(f=>f.dataset.f===c.dataset.f);if(orig&&document.activeElement!==c&&c.value!==orig.value)c.value=orig.value});
  const tf=titleField(q(o,FS));const t=o.querySelector('.hd274 b');if(t&&tf)t.textContent=(val(tf)||'');
  const del=delOf(r);const db=o.querySelector('[data-dz274]');if(db)db.hidden=!del||del.disabled}
function openSh(col,id){
  const r=rowOf(col,id);if(!r)return;closeSh();SH={col,id};
  const fs=fieldsOf(r);const tf=titleField(fs);
  const o=document.createElement('div');o.id='sh274';o.className='ov274';
  o.innerHTML=`<div class="bx274" role="dialog" aria-modal="true"><div class="hd274"><b></b><button type="button" class="cl274" aria-label="닫기">✕</button></div><div class="bd274"></div><div class="ft274"></div></div>`;
  const bd=o.querySelector('.bd274');
  fs.forEach(f=>{
    const c=f.cloneNode(true);c.removeAttribute('id');c.value=f.value;c.className='fld274';
    if(f.tagName==='SELECT'){[...c.options].forEach((op,i)=>{op.selected=f.options[i]&&f.options[i].selected})}
    const L=document.createElement('label');L.className='f274'+(f===tf?' tf274':'');
    const s=document.createElement('span');s.textContent=lab(f);L.appendChild(s);
    if(f.tagName==='INPUT'&&f.type==='number'){const w=document.createElement('div');w.className='n274';stp(c,w);L.appendChild(w)
    }else L.appendChild(c);
    bd.appendChild(L)});
  const ft=o.querySelector('.ft274');
  const del=delOf(r);
  if(del&&!del.disabled){ft.innerHTML=`<div class="dz274"><div class="dt274">위험 · 되돌릴 수 없어요</div><button type="button" class="dg274" data-dz274="1">🗑 이 줄 지우기</button></div>`}
  document.body.appendChild(o);document.addEventListener('keydown',esc274,true);
  syncSh();
  const ti=q(o,'input[type=text]')[0];if(ti&&!matchMedia('(pointer:coarse)').matches)ti.focus();
}
document.addEventListener('click',e=>{
  const t=e.target;if(!t||!t.closest)return;
  const sb=t.closest('.sum274');
  if(sb){e.preventDefault();e.stopPropagation();const [c,i]=sb.dataset.s274.split('\u0001');openSh(c,i);return}
  const o=document.getElementById('sh274');if(!o)return;
  if(t.closest('.cl274')||t===o){closeSh();return}
  const dz=t.closest('[data-dz274]');
  if(dz&&SH){
    if(SH.col!=='ls'&&!dz.dataset.ask){dz.dataset.ask='1';dz.textContent='정말 지울까요? (한 번 더)';dz.classList.add('ask274');setTimeout(()=>{if(dz.isConnected){delete dz.dataset.ask;dz.textContent='🗑 이 줄 지우기';dz.classList.remove('ask274')}},4000);return}
    const r=rowOf(SH.col,SH.id);const x=r&&delOf(r);if(SH.col==='ls'){if(x)x.click();return}closeSh();if(x)x.click()}
},true);
document.addEventListener('change',e=>{const o=document.getElementById('sh274');if(o&&o.contains(e.target))setTimeout(syncSh,60)},false);
/* ---- ② 설정 줄(.kv) ---- */
function plain(l){const x=l.querySelectorAll('input,select,textarea');if(x.length!==1)return null;const f=x[0];if(f.tagName==='SELECT')return f;if(f.tagName==='INPUT'&&f.type==='number')return f;return null}
function kv274(body){
  q(body,'.kv').forEach(kv=>{
    const ls=q(kv,':scope > label');if(!ls.length||kv.closest('.jhead'))return;
    if(!ls.every(l=>plain(l)))return;
    kv.classList.add('kv274');
    ls.forEach(l=>{if(l.classList.contains('s274'))return;l.classList.add('s274');
      const f=plain(l);
      // 글자(칸 앞뒤 낱말 포함)를 span으로
      const tn=[...l.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim());
      const sp=document.createElement('span');sp.className='lt274';
      tn.forEach(n=>{sp.appendChild(n.cloneNode());n.remove()});l.insertBefore(sp,l.firstChild);
      if(f.tagName==='INPUT'){f.classList.add('pill274');if(!f.placeholder)f.placeholder='—';const m=document.createElement('button');m.type='button';m.className='sb274 m274';m.textContent='−';m.setAttribute('aria-label','줄이기');m.tabIndex=-1;const p=document.createElement('button');p.type='button';p.className='sb274 p274';p.textContent='＋';p.setAttribute('aria-label','늘리기');p.tabIndex=-1;
        const wrap=document.createElement('span');wrap.className='vw274';f.before(wrap);wrap.append(m,f,p);
        const go=d=>{const st=parseFloat(f.step)||1;let v=(parseFloat(f.value)||0)+d*st;const mn=f.min!==''?+f.min:-Infinity,mx=f.max!==''?+f.max:Infinity;v=Math.min(mx,Math.max(mn,v));v=+v.toFixed(4);f.value=v;f.dispatchEvent(new Event('change',{bubbles:true}))};
        [m,p].forEach(b=>b.addEventListener('pointerdown',ev=>ev.preventDefault()));
        m.onclick=()=>go(-1);p.onclick=()=>go(1)}
      else f.classList.add('pill274','sel274')});
  });
}
/* ---- ④ 위험 묶음 ---- */
function danger274(body){
  q(body,'[data-askdeljar],[data-deljar],#resetBtn,#resetYes').forEach(b=>{b.classList.add('dg274');const bx=b.closest('.row,#resetBox');if(bx)bx.classList.add('dzr274')});
  const rb=body.querySelector('#resetBox');
  if(rb&&!rb.closest('.dz274')){const h3=q(body,'h3').find(x=>/초기화/.test(x.textContent));const hp=h3&&h3.nextElementSibling&&h3.nextElementSibling.matches('p.help')?h3.nextElementSibling:null;
    const w=document.createElement('div');w.className='dz274 dzb274';w.innerHTML='<div class="dt274">위험 · 되돌릴 수 없어요</div>';rb.before(w);
    if(h3){h3.hidden=true}
    if(hp){hp.classList.add('hk274');w.appendChild(hp)}w.appendChild(rb)}
  const rbtn=body.querySelector('#resetBtn');if(rbtn&&!rbtn.dataset.i274){rbtn.dataset.i274='1';rbtn.textContent='⟲ 진행 기록 초기화…'}
}
function deco(){
  if(busy)return;const body=document.getElementById('editBody');if(!body||!body.parentElement)return;
  busy=true;
  try{rows274(body);kv274(body);danger274(body);body.dataset.e274='1'}finally{busy=false}
}
window.deco274=deco;
function watch(){const b=document.getElementById('editBody');if(!b||b.dataset.w274)return;b.dataset.w274='1';
  new MutationObserver(()=>{if(busy)return;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{try{deco()}catch(e){console.error('w274',e)}})}).observe(b,{childList:true,subtree:true});deco()}
try{watch()}catch(x){}
})();
