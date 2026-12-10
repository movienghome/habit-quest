/* ---- v13.114 (12/10 사용자 '빨래는 왜 두 개의 칩이 생겼을까?'): 주 N회 칩은 같은 카드(`t.aid`)로 이은 할 일만 한 칩으로 묶는데(`grp99`),
   카드가 없거나 다른 카드를 쓰는 같은 이름 주 N회 할 일이 둘이면 칩이 둘로 갈라지고 횟수도 따로 셈(한쪽 기록이 다른 쪽엔 안 셈).
   주 N회 창(`card121`)에 '같은 이름 주 N회 할 일이 또 있어요' 한 줄 + `🔗 같은 카드로 잇기`(알림 되돌리기) + 열기 단추. 할 일은 지우거나 합치지 않음(카드만 맞춤). ---- */
(function(){
const norm=s=>String(s||'').replace(/\s*\(복사\)\s*$/,'').trim().toLowerCase();
const cardName=id=>{const a=(C.actions||[]).find(x=>x&&x.id===id);return a?(a.name||id):''};
function twins(g){const ids=new Set(g.ts.map(x=>x.id)),nm=norm(g.t.title);
  return openTasks().filter(x=>wx91(x)&&!ids.has(x.id)&&norm(x.title)===nm)}
const prev=card121;
card121=function(g,ws,td){let h=prev.apply(this,arguments);
  try{const L=twins(g);if(!L.length)return h;
    const rows=L.map(x=>{const cn=x.aid?cardName(x.aid)||'다른 카드':'카드 없음',same=(x.aid||'')===(g.t.aid||'');
      const meta=[listName(x.list||'inbox'),'카드 '+cn,'목표 '+(+x.rep.n||3)+'회',slotTxt91(x,ws).replace(/^ · /,'')].filter(Boolean).join(' · ');
      return `<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:4px"><span class="tiny">${esc(x.title)} · ${esc(meta)} · 이번 주 ${wkCnt91(x,ws)}회</span>
        <button type="button" class="btn sm ghost" data-wk105open="${esc(x.id)}">✎ 열기</button>
        ${(g.t.aid||x.aid)&&!same?`<button type="button" class="btn sm" data-wkdup214="${esc(x.id)}:${esc(g.t.id)}">🔗 같은 카드로 잇기</button>`:''}</div>`}).join('');
    const note=`<div class="dup214" style="margin-top:8px;padding:8px;border:1px dashed var(--line);border-radius:10px"><div class="tiny"><b>⚠ 같은 이름 주 N회 할 일이 ${L.length}개 더 있어요</b> — 카드가 달라서 칩이 따로 나뉘고 횟수도 따로 세요. 같은 걸 두 번 만든 거면 하나를 지우고, 카드만 다르면 잇기를 누르세요(할 일은 그대로, 알림에서 되돌리기).</div>${rows}</div>`;
    const i=h.lastIndexOf('</div>');return i<0?h+note:h.slice(0,i)+note+h.slice(i)}catch(e){console.error(e)}return h};
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-wkdup214]');if(!b)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  const [oid,tid]=b.dataset.wkdup214.split(':'),o=TASKS[oid],t=TASKS[tid];if(!o||!t)return;
  const aid=t.aid||o.aid,from=t.aid?o:t,old={id:from.id,aid:from.aid,av:from.av151};
  const src=t.aid?t:o;from.aid=aid;if(src.av151&&!from.av151)from.av151=src.av151;
  saveTask(from);render();wkSheet121(sheetCtx&&sheetCtx.wk105);
  toastAct('같은 카드로 이었어요 · 한 칩으로 합쳐 셈','되돌리기',()=>{const f=TASKS[old.id];if(!f)return;if(old.aid)f.aid=old.aid;else delete f.aid;if(old.av)f.av151=old.av;else delete f.av151;saveTask(f);render()})},true);
})();
