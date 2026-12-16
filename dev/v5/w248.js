/* ---- v13.192 (w248): 잠·술이 몸을 세 번 깎던 것 정리 (사용자 12/16 '이대로 해' — 취침 −50·수면 −25·몸 최대 −24 가 겹쳐 몸 0) ----
   한 번짜리 `C.mig248`(되돌릴 값 `C.mig248bk`): ① 🌙 취침 시각 카드(`sleepCard73()`)의 ▼ 옵션 점수를 ×0.2(−50 → −10, 최소 1) — 수면 시간 카드는 그대로
   ② 술 카드(▼·몸 영역·이름에 술/음주): 옵션 없는 카드만 점수가 20보다 작으면 20으로(옵션이 있으면 손대지 않고 알림에서 말함) — 어젯밤 술에 따른 몸 최대 −15는 그대로.
   ③ 오늘 이미 적힌 취침 시각 기록(`sl141==='bt151'`)은 지우고 `sleepSync141`로 새 점수로 다시 적음(지난 날 기록은 안 건드림). */
(function(){
const isBad=(a,o)=>typeof vt149==='function'?vt149(a,o)==='bad':(o&&o.tp==='bad');
function run248(){
  if(!C||C.mig248||typeof ready72!=='function'||!ready72()||!Array.isArray(C.actions)||typeof sleepCard73!=='function')return false;
  C.mig248=1;const bk={},said=[];
  const cl=sleepCard73();
  if(cl){
    (cl.opts||[]).forEach(o=>{if(o&&isBad(cl,o)&&+o.cond>0){bk[cl.id+':'+o.id]=o.cond;o.cond=Math.max(1,Math.round(o.cond*0.2))}});
    if(cl.type==='bad'&&!(cl.opts||[]).length&&+cl.cond>0){bk[cl.id]=cl.cond;cl.cond=Math.max(1,Math.round(cl.cond*0.2))}
    said.push(`취침 시각 ▼ ×0.2`)}
  let bodyId='';try{bodyId=typeof bodyA102==='function'?bodyA102():''}catch(e){}
  const dr=C.actions.find(a=>a&&a.type==='bad'&&/술|음주/.test(a.name||'')&&(!bodyId||a.area===bodyId)&&!a.mg);
  if(dr){if((dr.opts||[]).length)said.push(`'${dr.name}'은 옵션이 있어 그대로`);
    else if(+dr.cond>0&&+dr.cond<20){bk[dr.id]=dr.cond;dr.cond=20;said.push(`'${dr.name}' −20`)}}
  C.mig248bk=bk;save('config');
  try{const k=gk76(),d=DAYS[k];
    if(cl&&d&&(d.entries||[]).some(e=>e.aid===cl.id&&e.sl141==='bt151')){
      d.entries.filter(e=>e.aid===cl.id&&e.sl141==='bt151').forEach(e=>removeEntry(k,e.id));
      if(typeof sleepSync141==='function')sleepSync141(k)}}catch(e){console.error(e)}
  setTimeout(()=>{try{toast('🛏 잠·술 점수 정리: '+said.join(' · '),9000)}catch(e){}},1500);
  return true}
render=(function(prev){return function(){const r=prev.apply(this,arguments);try{if(!C.mig248&&run248())setTimeout(()=>{try{render()}catch(_){}},0)}catch(e){console.error(e)}return r}})(render);
window.run248=run248;
/* ---- ⚔ 용기 기록 한 번에 보기 (사용자 12/16 '용기기록을 보기도 찾기도 어려워. 클릭 한 번으로') ----
   홈 머리줄 ⚡ 용기 점수 칸(`data-info="brave"`)·칭호 칸을 누르면 뜨는 창 맨 위에 최근 기록 목록(날짜별·이름·XP·영역) — 줄을 누르면 그 기록 고치기(`data-entry="날짜|id"`).
   몸 영역 창의 `⚔ 용기 기록 보기 ›`도 같은 창을 엶. 읽기만 함(점수·저장 안 건드림). */
const brv248=e=>!!(e&&e.type==='good'&&(e.kind==='courage'||e.brave));
function brvList248(){
  const td=dateKey(),all=[];
  Object.keys(DAYS).sort().reverse().forEach(k=>{const d=DAYS[k];(d&&d.entries||[]).forEach(e=>{if(brv248(e))all.push({k,e})})});
  const sinceK=addDays(td,-29),m30=all.filter(x=>x.k>=sinceK).length;
  const rows=all.slice(0,40).map(({k,e})=>{const ar=(C.areas||[]).find(a=>a.id===e.area);
    return `<li class="lt248" data-entry="${esc(k)}|${esc(e.id||'')}" style="display:grid;grid-template-columns:auto 1fr auto;gap:2px 8px;padding:4px 0;border-top:1px solid var(--line);cursor:pointer"><span class="num muted tiny">${esc(typeof d69lbl==='function'?d69lbl(k):k)}</span><span>⚔ ${esc(e.name||'용기')}${ar?` <span class="tiny muted">· ${esc(ar.name)}</span>`:''}${e.bv82?' <span class="tiny muted">🕘</span>':''}</span><span class="num tiny">${+e.xp?'✨'+(+e.xp):''}</span></li>`}).join('');
  return `<div class="bl248" style="margin:4px 0 10px"><div class="small"><b>⚔ 용기 기록</b> <span class="muted">최근 30일 ${m30}번 · 지금까지 ${all.length}번</span></div>${rows?`<ul style="list-style:none;margin:4px 0 0;padding:0;max-height:260px;overflow:auto">${rows}</ul>${all.length>40?`<p class="tiny muted" style="margin:4px 0 0">…최근 40번만 보여요(전체는 돌아보기 → 이번 주)</p>`:''}`:'<p class="small muted" style="margin:4px 0 0">아직 용기 기록이 없어요. 할 일 상세의 ⚔ 칩이나 끝낸 뒤 알림의 ⚔로 붙일 수 있어요.</p>'}</div>`}
infoFor=(function(prev){return function(k){const r=prev.apply(this,arguments);
  try{if(r&&typeof r.b==='string'&&(k==='brave'||k==='title'))r.b=brvList248()+r.b}catch(e){console.error(e)}return r}})(infoFor);
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;const b=T.closest('[data-brv248]');if(!b)return;
  e.preventDefault();e.stopPropagation();try{openInfo('brave')}catch(x){console.error(x)}},true);

})();
