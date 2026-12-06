/* v13.78 (w196): 시간표 겹침 — 끝낸(✓) 블록과 다른 블록이 서로 가리던 것 (사용자 12/6 "선우 추천서 쓰기가 다른 할일을 덮어씀 · 식사블록도 다른 할일이 있으면 덮어쓰기 당함")
   원인: 안 끝낸 블록은 renderCal이 겹침을 계산해 나란히 세우는데(왼쪽 `x.li*w`), 끝낸 블록은 w105 `calAfter77`이 그 뒤에 **왼쪽 1px·폭 100%로 따로** 그려 넣음
        → 끝낸 일(길이 긴 추천서·식사 ✓)이 같은 시간의 다른 일(Vesper·새로 놓은 일)과 같은 자리에서 겹치고, 겹치는 상대가 끝나는 순간 안 끝낸 쪽도 계산에서 빠져 혼자 넓어짐.
   고침: `calAfter77` 맨 바깥 감쌈 `relane196` — 그 열의 `.blk` 전부(끝낸 것 포함)를 보이는 위치(top·height)로 다시 겹침 묶음·줄 배정해 나란히 세움. 겹치지 않으면 그대로 폭 100%(`C.ui.cal.actual`이 켜져 있으면 82%).
   폭이 바뀌면 `nw77`(좁은 블록 글자 줄임)도 다시 맞춤. 점수·기록·끌기·길이 조절은 안 건드림(보이는 자리만). */
function relane196(){const pane=$('calPane');if(!pane||!calShown())return;const cs=C.ui.cal||{},W=cs.actual!==false?82:100;
  pane.querySelectorAll('.tgcol[data-drop^="col:"]').forEach(col=>{
    const bs=[...col.querySelectorAll(':scope > .blk')].map(el=>{const top=parseFloat(el.style.top)||0,h=parseFloat(el.style.height)||0;return{el,s:top,e:top+h,d:el.classList.contains('done')?1:0}}).filter(x=>x.e>x.s);
    if(bs.length<2)return;
    bs.sort((a,b)=>a.s-b.s||(b.e-b.s)-(a.e-a.s)||a.d-b.d);
    let lanes=[],cl=[],clEnd=-1;const flush=()=>{const L=lanes.length||1;cl.forEach(x=>{x.L=L});cl=[];lanes=[]};
    bs.forEach(x=>{if(cl.length&&x.s>=clEnd)flush();let li=lanes.findIndex(end=>end<=x.s);if(li<0){li=lanes.length;lanes.push(x.e)}else lanes[li]=x.e;x.li=li;cl.push(x);clEnd=Math.max(clEnd,x.e)});flush();
    bs.forEach(x=>{const w=W/x.L;x.el.style.left=`calc(${x.li*w}% + 1px)`;x.el.style.width=`calc(${w}% - 3px)`;x.el.dataset.ln196=x.L>1?x.L:''})});
  const all=[...pane.querySelectorAll('.tgcol .blk')],ws=all.map(b=>b.offsetWidth);all.forEach((b,i)=>b.classList.toggle('nw77',ws[i]>0&&ws[i]<76))}
{const _f=calAfter77;calAfter77=function(){const r=_f.apply(this,arguments);try{relane196()}catch(e){console.error(e)}return r}}
