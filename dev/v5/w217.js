/* ---- v13.118 (12/10 사용자 '나중에 적었을 때 해당 날짜가 언제인지 보여줘 · 해당 날짜와 적은 날짜에 따로 기록' → 안 B 선택):
   지난 날에 적은 기록(`e.late`)에 **적은 날짜·시각**(`e.wd`·`e.wt`)을 같이 남기고, 한 시각을 안 골랐으면(어제·그저께 칩) `e.ut=1`(시각 모름 — `e.t`엔 적은 시계 시각이 들어가 있음).
   ① 그날 목록 줄: '(나중에 적음)' → `🕓 오늘 11:34에 적음` 칩, 시각 모름이면 시각 칸을 '—'로(줄 순서·점수는 그대로).
   ② 적은 날의 목록(홈 오늘 한 일 · 기록하기 오늘 한 일) 맨 위에 `↩ 어제 일 적음 · 이름` 줄(표시만 — 점수·기록 수·HP엔 안 들어감, 누르면 그 기록 고치기).
   옛 기록(`wd` 없음)은 그대로 '(나중에 적음)'. 지난 날로 옮기기(`moveEntry69`)도 같이 적음. ---- */
(function(){
const st=document.createElement('style');
st.textContent='.wd217{display:inline-block;border:1px solid var(--line);border-radius:8px;padding:0 6px;font-size:11px;color:var(--muted);background:var(--panel2);white-space:nowrap}'+
  '.lt217{cursor:pointer;background:var(--panel2);border-radius:8px}.lt217 .mk{opacity:.8}';
document.head.appendChild(st);
const MG=()=>typeof MERGING!=='undefined'&&MERGING;
applyEntry=(function(prev){return function(day,e){
  let stamp217=false,noT=false;
  try{if(e&&day&&day.date&&ui.off&&day.date!==dateKey()&&!e.id&&!e.wd&&!MG()){stamp217=true;noT=!e.t}}catch(x){}
  const r=prev.apply(this,arguments);
  try{if(stamp217&&e.late){e.wd=dateKey();e.wt=e.t||'';if(noT)e.ut=1}}catch(x){}
  return r}})(applyEntry);
replaceEntry=(function(prev){return function(date,old,neu){
  try{if(old&&neu&&old.wd){neu.wd=old.wd;neu.wt=old.wt;neu.late=true;if(old.ut&&neu.t===old.t)neu.ut=1;else delete neu.ut}}catch(x){}
  return prev.apply(this,arguments)}})(replaceEntry);
const _mv=moveEntry69;
moveEntry69=function(from,id,to){
  const e=(DAYS[from]&&DAYS[from].entries||[]).find(x=>x&&x.id===id),td=dateKey(),fromToday=from===td;
  const r=_mv.apply(this,arguments);
  try{if(e&&e.late&&!e.wd&&to&&to<td){e.wd=td;e.wt=e.t||'';if(fromToday)e.ut=1;save(to)}}catch(x){console.error(x)}
  return r};
logRow=(function(prev){return function(date,e){let h=prev.apply(this,arguments);
  try{if(e&&e.wd&&e.late&&typeof h==='string'){
    const when=`${d69lbl(e.wd)}${e.wt?' '+e.wt:''}에 적음`;
    h=h.replace(/ <span class="tiny muted">\(나중에 적음\)<\/span>/,` <span class="wd217" title="${esc(date)} 일을 ${esc(when)}">🕓 ${esc(when)}</span>`);
    if(e.ut)h=h.replace(/<span class="num muted">\d\d:\d\d(?:<span class="dawn68"[^>]*>[^<]*<\/span>)?<\/span>/,`<span class="num muted" title="한 시각을 몰라요">—</span>`)}}catch(x){console.error(x)}
  return h}})(logRow);
if(typeof explain142==='function')explain142=(function(prev){return function(date,e){let s=prev.apply(this,arguments);
  try{if(e&&e.wd&&e.late)s=s.replace('그 날이 지난 뒤에 적은 기록이에요',`${d69lbl(e.wd)} ${e.wt||''}에 적은 기록이에요${e.ut?' (한 시각은 몰라요)':''}`)}catch(x){}return s}})(explain142);
function rows217(){
  const td=dateKey(),out=[];
  Object.keys(DAYS).forEach(k=>{if(k>=td||k<addDays(td,-120))return;const d=DAYS[k];
    (d&&d.entries||[]).forEach(e=>{if(e&&e.late&&e.wd===td&&e.id)out.push({k,e})})});
  out.sort((a,b)=>String(b.e.wt||'').localeCompare(String(a.e.wt||'')));return out}
function paint217(id){
  try{const ul=$(id);if(!ul)return;ul.querySelectorAll('.lt217').forEach(x=>x.remove());
    if(ui.off||curDay().date!==dateKey())return;if(id==='homeLog'&&(+ui.hl142||0)>0)return;const L=rows217();if(!L.length)return;
    const sh=L.slice(0,3).map(({k,e})=>`<li class="lt217" data-entry="${esc(k)}|${esc(e.id)}" title="눌러서 고치기 — 점수는 ${esc(d69lbl(k))} 기록에 들어가 있어요"><span class="num muted">${esc(e.wt||'')}</span><span class="mk">↩</span><span>${esc(d69lbl(k))} 일 적음 · ${esc(e.name)}</span><span class="num muted tiny">점수는 ${esc(d69lbl(k))}로</span><span></span></li>`).join('');
    const more=L.length>3?`<li class="lt217 tiny muted" style="cursor:default"><span></span><span></span><span>↩ 지난 날에 적은 기록 ${L.length-3}개 더</span><span></span><span></span></li>`:'';
    ul.insertAdjacentHTML('afterbegin',sh+more)}catch(x){console.error(x)}}
homeLog98=(function(prev){return function(){const r=prev.apply(this,arguments);paint217('homeLog');return r}})(homeLog98);
renderLog=(function(prev){return function(){const r=prev.apply(this,arguments);paint217('log');return r}})(renderLog);
})();
