/* v13.239 (w275, 12/24 사용자 '3일 전 시나리오 2뽀모를 카드로 기록 → 캘린더 그날 칸에도 ✓ · 어젯밤 잠 창으로 지난 수면도 한 번에 · 몸·마음 점수 반영'):
   ① 지난 날로 적은 시나리오(작품 타임 `a.tm240`) 카드 기록 → 그날 시간표에 ✓ 블록(`doneBlk77` 맨 바깥에서 합성 — 기록·점수는 안 만듦, 기록을 지우면 블록도 사라짐).
      같은 일 계획(`t.aid`=카드 › 이름이 카드·종류 이름과 같음 › 이름이 카드 앞 3글자로 시작하는 하나뿐인 계획)이 그날에 있으면 그 제목·시각으로 놓아 열린 계획 블록이 w210 규칙으로 빠짐. 뽀모도로가 만든 기록(`pk240`)·오늘 기록은 건드리지 않음.
   ② 😴 어젯밤 잠 창에 일어난 날 고르기(오늘·어제·…·6일 전) — 고른 날의 `d.sl102`로 저장하면 w141 `sleepSync141(k)`가 그날 수면 시간·취침 시각 카드를 같이 적고 몸 최대·몸 시작(`st102`)도 그날 기준으로 계산됨. */
(function(){
const nm=x=>String(x||'').replace(/[^\p{L}\p{N}]/gu,'');
function plan275(k,a){try{
  const names=new Set([nm(a.name)]);
  try{(pget88('-').kinds||[]).forEach(z=>{if(z&&(z.cid207===a.id||(typeof cardOf207==='function'&&cardOf207(z.name)===a)))names.add(nm(z.name))})}catch(e){}
  const L=tasksOn(k).filter(t=>t&&!t.cb76&&!t.ml80&&!t.hg119&&!t.rid&&!isStep62(t));
  const own=L.filter(t=>t.aid===a.id);if(own.length)return own[0];
  const ex=L.filter(t=>names.has(nm(t.title)));if(ex.length)return ex[0];
  const p3=nm(a.name).slice(0,3),pf=L.filter(t=>p3.length>=3&&nm(t.title).startsWith(p3));
  return pf.length===1?pf[0]:null}catch(e){console.error(e);return null}}
doneBlk77=(function(prev){return function(k){const out=prev.apply(this,arguments);
  try{const td=gk76();if(k>=td)return out;const es=((DAYS[k]||{}).entries||[]).filter(e=>e&&e.late&&e.aid&&e.tm240&&!e.pk240);if(!es.length)return out;
    const by={};es.forEach(e=>{(by[e.aid]=by[e.aid]||[]).push(e)});
    Object.keys(by).forEach(aid=>{const a=(C.actions||[]).find(x=>x&&x.id===aid);if(!a)return;
      const p=plan275(k,a);if(!p)return;
      if(out.some(o=>o&&o.t&&nm(o.t.title)===nm(p.title)))return;   // 그날 같은 이름 ✓가 이미 있음
      const cnt=by[aid].reduce((s,e)=>s+(+e.tm240.cnt||1),0),dur=Math.max(25,cnt*25),time=p.time||'10:00';
      out.push({t:{id:'pm210:rc275:'+aid+':'+k,title:p.title,time,dur,list:p.list,status:2,doneAt:k,syn210:1},e:{t:time,ct105:time,cdur205:dur},once:true})})}catch(e){console.error(e)}
  return out}})(doneBlk77);
/* ② 잠 창 날짜 */
const rowHtml=(cur)=>{const td=gk76(),b=[];for(let i=0;i<7;i++){const k=addDays(td,-i);
  const l=i===0?'오늘':i===1?'어제':i===2?'그저께':`${fmtD(k)}(${wdOf(k)})`;
  b.push(`<button type="button" class="chipbtn" data-sl275="${esc(k)}" aria-pressed="${k===cur}">${esc(l)}</button>`)}
  return `<div class="dt275" style="margin:4px 0 8px"><div class="tiny muted" style="margin-bottom:4px">일어난 날 — 지난 날도 같은 창으로 적어요</div><div class="row" style="gap:6px;flex-wrap:wrap">${b.join('')}</div></div>`};
slSheet102=(function(prev){return function(k){const r=prev.apply(this,arguments);
  try{const sc=$('sheetC');if(sc&&!sc.querySelector('.dt275')){const f=sc.querySelector('.sl102f');if(f)f.insertAdjacentHTML('beforebegin',rowHtml(SL102.k))}}catch(e){console.error(e)}
  return r}})(slSheet102);
addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-sl275]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();
  if(!(sheetCtx&&sheetCtx.sl102))return;const k=b.dataset.sl275;if(k)setTimeout(()=>{try{if(sheetCtx&&sheetCtx.sl102)slSheet102(k)}catch(x){console.error(x)}},0)},true);
})();
