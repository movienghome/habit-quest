/* ================= v13.234 (w271): 같은 날 러닝 기록이 둘일 때 '페이스 없음' 표시 · ＋ 페이스 적기 · 페이스 있는 쪽만 남기기 (사용자 12/20 시안 B) =================
   홈 '오늘 한 일'(logRow) 줄 밑 한 줄: 그날 러닝 기록(`e.wk231` 안 러닝·달리기·조깅 종목)이 2개 이상이고 이 기록에 페이스(구간 페이스·시간÷거리·`wt.pc`)가 없으면
   `페이스 없음 · ＋ 페이스 적기(고치기 창) · 페이스 있는 쪽만 남기기(이 기록을 지움 — w266 보관함에 남아 되돌리기 가능)`. 기록·점수·합계는 건드리지 않음(지우기는 `removeEntry` 한 길). */
(function(){
const RUNRE=/러닝|달리기|조깅/;
const runEx=e=>((e&&e.wk231&&e.wk231.ex)||[]).filter(x=>RUNRE.test(x.n||''));
const isRunRec=e=>e&&e.kind==='act'&&runEx(e).length>0;
const hasPace=e=>runEx(e).some(x=>(x.seg||[]).some(g=>+g.pc>0||(+g.km>0&&+g.d>0))||(x.wt&&+x.wt.pc>0));
logRow=(function(prev){return function(date,e){let h=prev.apply(this,arguments);
  try{if(h&&isRunRec(e)&&!hasPace(e)){const d=DAYS[date],L=((d&&d.entries)||[]).filter(isRunRec);
    if(L.length>=2){const other=L.some(x=>x!==e&&hasPace(x));
      const bar=`<div class="dup271"><span class="tag271">페이스 없음</span><button type="button" class="chipbtn" data-dp271="edit|${esc(date)}|${esc(e.id)}">＋ 페이스 적기</button>${other?`<button type="button" class="chipbtn" data-dp271="del|${esc(date)}|${esc(e.id)}">페이스 있는 쪽만 남기기</button>`:''}</div>`;
      const i=h.lastIndexOf('</li>');if(i>=0)h=h.slice(0,i)+bar+h.slice(i)}}}catch(x){console.error(x)}
  return h}})(logRow);
addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-dp271]');if(!b)return;ev.preventDefault();ev.stopPropagation();
  const [k,date,id]=b.dataset.dp271.split('|');
  if(k==='edit'){sheetCtx=null;openDoneSheet({edit:{date,id}});return}
  if(k==='del'){const d=DAYS[date],e=d&&(d.entries||[]).find(x=>x.id===id);if(!e)return;
    if(confirm(`페이스 없는 이 러닝 기록을 지울까요?\n(지운 기록은 더보기 → 계정·백업 → 🗑 지운 기록에서 되돌릴 수 있어요)`))removeEntry(date,id)}},true);
})();
