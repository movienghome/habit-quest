/* ================= v13.246 (w279): 카드 우클릭 메뉴 정리(사용자 12/25 '메뉴 B안') + 기록하기 영역 중복·↻ 단추 정리(사용자 12/25 'A') =================
   표시만 바꿈 — 점수·기록·설정 키·카드 동작은 그대로(메뉴 항목의 f는 원래 것 재사용). 모든 스킨·폰·PC 같은 모양.
   · 카드 메뉴(actMenu61): `📋 편집 목록에서 보기` 뺌(설명 창의 `목록에서 보기`가 남음) · 나쁜 카드의 꺼진 줄(↻·☑·⏱·⚔)은 숨김 ·
     좋은 카드는 ↻ 매일 반복·☑ 일퀘·⏱ 루틴 세 줄을 `↻ 반복·일퀘·루틴…` 한 줄(눌러서 작은 메뉴에서 고름)로 · 🍬 도파민 코스 칩 8개는 접힌 `<details>`(`.m279d`).
   · 설명 창(#pop) 아래 `지우기` 단추는 CSS로 숨김(메뉴에 🗑 지우기가 있음).
   · 기록하기: `⏰ 지금 맞는 카드`가 열려 있으면 그 카드는 영역 목록에서 뺌(접혀 있으면 그대로 — 카드가 사라지지 않게). 영역 머리 개수도 맞춤.
   · 카드 줄의 ↻ 단추(`.pinb.rh57b`)는 숨김 — 반복 켜고 끄기는 카드 메뉴의 `↻ 반복·일퀘·루틴…`로. */
(function(){
let AM279=null;
actMenu61=(function(prev){return function(a){AM279=a;try{return prev.apply(this,arguments)}finally{AM279=null}}})(actMenu61);
function tidy(it){const o=[];it.forEach((z,i)=>{if(z==='-'&&(!o.length||o[o.length-1]==='-'))return;o.push(z)});while(o.length&&o[o.length-1]==='-')o.pop();return o}
menu61=(function(prev){return function(x,y,tt,items){
  try{if(AM279&&Array.isArray(items)&&AM279.id){const a=AM279,good=a.type==='good';let it=items.slice();
    const lab=z=>z&&typeof z.l==='string'?z.l.replace(/<[^>]*>/g,'').trim():'';
    it=it.filter(z=>lab(z).indexOf('📋 편집 목록에서 보기')!==0);
    if(!good){it=it.filter(z=>!(z&&z.dis&&/^(↻|☑|⏱|⚔)/.test(lab(z))));it=it.filter(z=>!(z&&typeof z==='object'&&'html' in z&&!z.html))}
    else{
      const ri=it.map((z,i)=>/^(↻|☑|⏱)/.test(lab(z))&&!z.html?i:-1).filter(i=>i>=0);
      if(ri.length===3){const rec=ri.map(i=>it[i]);const ht=typeof habT==='function'?habT(a):null;
        const st=ht?'매일'+(ht.quest?' · 일퀘':''):'안 함';
        const one={l:`↻ 반복·일퀘·루틴… <small class="muted">(${st})</small>`,dis:rec.every(z=>z.dis),f:()=>{menu61(x,y,`↻ ${esc(a.name)}`,rec)}};
        it=it.filter((z,i)=>!ri.includes(i));it.splice(ri[0],0,one)}
      const di=it.findIndex(z=>z&&typeof z.html==='string'&&z.html.indexOf('🍬 도파민 코스')>=0);
      if(di>=0){const h=it[di].html,k=h.indexOf('</div>')+6,nm=a.dopa?((dopaC().find(c=>c[0]===a.dopa)||['',''])[1]):'없음';
        it[di]={html:`<details class="m279d"><summary>🍬 도파민 코스 · ${esc(nm)} ▸</summary>${h.slice(k)}</details>`,f:()=>{}}}}
    items=tidy(it)}}catch(e){console.error(e)}
  return prev.call(this,x,y,tt,items)}})(menu61);
document.addEventListener('toggle',e=>{const d=e.target;if(!d||!d.classList||!d.classList.contains('m279d'))return;const m=document.getElementById('m61');if(!m)return;
  const r=m.getBoundingClientRect();m.style.top=Math.max(8,Math.min(r.top,innerHeight-r.height-8))+'px'},true);
function dedupe279(){const G=document.getElementById('actGroups');if(!G)return;
  const strip=G.querySelector(':scope > .now96w .acts.now96');if(!strip)return;
  const ids=new Set([...strip.querySelectorAll('.act[data-info]')].map(e=>e.dataset.info));if(!ids.size)return;
  G.querySelectorAll('.acts:not(.now96) > .act[data-info]').forEach(r=>{if(ids.has(r.dataset.info)&&!r.closest('.now96w,.pin133'))r.remove()});
  G.querySelectorAll('.ghead').forEach(h=>{const n=h.nextElementSibling;if(!n||!n.classList.contains('acts')||n.classList.contains('now96')||h.closest('.now96w'))return;
    const c=h.querySelector('.c');if(c&&/^\d+$/.test(c.textContent.trim()))c.textContent=n.querySelectorAll(':scope > .act').length;
    if(!n.querySelector(':scope > .act')&&!n.querySelector('*'))n.style.display='none'})}
renderLog=(function(prev){return function(){const r=prev.apply(this,arguments);try{dedupe279()}catch(e){console.error(e)}return r}})(renderLog);
})();
