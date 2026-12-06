/* ===== v13.92 w206: 할 일 상세 — 이은 카드의 세부 옵션 고르기 (t.av151 ‘이 할 일의 옵션’을 UI로) =====
   엔진은 w151이 이미 함(열기·직접 완료 모두 t.av151을 옵션으로 씀) — 여기는 고르는 칸·점수 미리보기·카드 바꾸면 비움만 */
(function(){
const cardOf=t=>{const a=t&&t.aid&&C.actions.find(x=>x.id===t.aid);return a&&a.type==='good'&&(a.opts||[]).length>1?a:null};
const sugg=(t,a)=>{const ti=String(t.title||'').replace(/\s+/g,'');let best=null;(a.opts||[]).forEach(o=>{const n=String(o.name||'').replace(/\s+/g,'');if(n.length>=2&&ti.includes(n)&&(!best||n.length>String(best.name).replace(/\s+/g,'').length))best=o});return best};
const xpOf=(a,o)=>{try{return actEntry(a,{vid:o.id,n:1,date:dateKey()}).xp}catch(e){return o.xp!=null&&o.xp!==''?+o.xp:+a.xp||0}};
function draw206(){
  const t=sheetCtx&&sheetCtx.task&&TASKS[sheetCtx.task];const sc=$('sheetC');if(!t||!sc)return;
  const old=sc.querySelector('#av206');if(old)old.remove();
  const a=cardOf(t);if(!a)return;
  const sel=$('tsAid');if(!sel)return;
  const anchor=$('aidPk68')||sel.closest('label');if(!anchor)return;
  const cur=(a.opts||[]).find(o=>o.id===t.av151),sg=sugg(t,a),def=(typeof pickVariant==='function'&&pickVariant(a))||a.opts[0];
  const btn=(id,lab,sub,on,tag)=>`<button type="button" class="optbtn ${on?'':''}" data-av206="${esc(id)}" aria-pressed="${on}"><span>${esc(lab)}${tag||''}</span>${sub?`<span class="sc2">${sub}</span>`:''}</button>`;
  const h=`<div id="av206" style="margin:8px 0"><div class="small muted" style="margin-bottom:4px">🔖 ‘${esc(a.name)}’ 카드의 어느 옵션으로 기록할까요? <span class="tiny">(끝낼 때 이 옵션 점수가 들어가요 · 끝낼 때 바꿀 수도 있어요)</span></div>
  <div class="seg" style="flex-wrap:wrap">${btn('','자동',`${esc(def.name)} +${xpOf(a,def)}`,!cur)}${a.opts.map(o=>btn(o.id,o.name,`+${xpOf(a,o)} XP`,!!cur&&cur.id===o.id,sg&&sg.id===o.id&&!(cur&&cur.id===o.id)?' <small title="제목에 이 옵션 이름이 있어요">💡</small>':'')).join('')}</div>
  ${sg&&!(cur&&cur.id===sg.id)?`<p class="tiny muted" style="margin:4px 0 0">💡 제목에 ‘${esc(sg.name)}’이 있어요 — 위에서 눌러 정해 두면 끝낼 때 바로 그 점수로 기록돼요.</p>`:''}</div>`;
  anchor.insertAdjacentHTML('afterend',h);
}
drawTaskSheet=(function(prev){return function(){const r=prev.apply(this,arguments);try{draw206()}catch(e){console.error(e)}return r}})(drawTaskSheet);
tsRead=(function(prev){return function(){const t=prev.apply(this,arguments);try{if(t&&t.av151){const a=t.aid&&C.actions.find(x=>x.id===t.aid);if(!a||!(a.opts||[]).some(o=>o.id===t.av151)){delete t.av151}}}catch(e){}return t}})(tsRead);
document.addEventListener('click',e=>{const b=e.target.closest('[data-av206]');if(!b)return;e.preventDefault();e.stopPropagation();
  const t=tsRead();if(!t)return;const v=b.dataset.av206;if(v)t.av151=v;else delete t.av151;tsCommit(true,false);
  const a=cardOf(t),o=a&&(a.opts||[]).find(x=>x.id===v);toast(o?`🔖 이 할 일은 ‘${o.name}’ 옵션으로 기록돼요`:'🔖 옵션은 자동으로 골라요')},true);
// 점수 미리보기(머리 XP 칩·목록 칩)도 고른 옵션 점수로
taskBase=(function(prev){return function(t){const b=prev.apply(this,arguments);try{if(!b||!t||!t.aid||!t.av151)return b;const a=C.actions.find(x=>x.id===t.aid);if(!a||a.type!=='good')return b;
  const o=(a.opts||[]).find(x=>x.id===t.av151);if(!o)return b;const d=pickVariant(a),dx=+((d&&d.xp!=null&&d.xp!=='')?d.xp:a.xp)||0,ox=+((o.xp!=null&&o.xp!=='')?o.xp:a.xp)||0;
  if(ox===dx)return b;return Object.assign({},b,{xp:dx>0?Math.round(b.xp*ox/dx):ox})}catch(e){return b}}})(taskBase);
})();
