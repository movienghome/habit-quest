/* v13.95 (w208): 시나리오 쓰기(주 N회) 블록 우클릭(폰 꾹) 메뉴 첫 화면에 `🤝 하그둘 꼬리표 달기/끄기` + 카드 ⋯ 메뉴의 꼬리표 단추 바로잡기
   (사용자 12/6 "시나리오칩은 하그둘 꼬리표 달기/끄기를 드롭다운 메뉴 첫 화면에 · 카드엔 '꼬리표 끄기'가 있는데 캘린더엔 '시나리오 쓰기'로 보여 — 꼬리표 단 날은 '하나 그리고 둘'로 바꾸기로 했는데")
   ① 원인: w99의 `🤝 하그둘 꼬리표 켜기/끄기`는 `t.hg99` 깃발만 껐다 켬(제목·목록 안 바뀜) — 11/23·11/25 결정(꼬리표 단 날 = 제목 '하나 그리고 둘' + Fixed 정해진 일정, `hgMake120`)은
      w120이 이 단추를 '만남 날 정하기'로 바꿔치려 했으나 menu61 감쌈 순서가 거꾸로(w120이 먼저 훑고 w99가 나중에 단추를 더함)라 옛 깃발 단추가 그대로 남았음. 또 `hgMake120`이 `t.hg99=1`을 달아 두므로 하루라도 하그둘로 바꾼 할 일은 늘 '끄기'로 보였음.
      → w99 단추를 `꼬리표 달기`(날 고르기 `hgPick120`)로 바꿈(깃발 켜고 끄기 없앰 — 깃발은 `hgMake120`이 알아서).
   ② 블록 메뉴: 주 N회 자리 블록 = `🤝 12/08(화) 하그둘 꼬리표 달기`(그 날만 `hgMake120` → 제목 '하나 그리고 둘'·Fixed·되돌리기 알림) · 하나 그리고 둘 일정 블록 = `🤝 하그둘 꼬리표 끄기`(`hgBack120` — 끝낸 건 못 되돌림). 첫 화면(안/못 함·미루기 묶음)에 놓임(`tidy198` cls). */
(function(){
let TK208=null;
taskMenu61=(function(prev){return function(t,x,y){TK208=t;try{return prev.apply(this,arguments)}finally{TK208=null}}})(taskMenu61);
const L=it=>it&&typeof it==='object'?String(it.l||''):'';
menu61=(function(prev){return function(x,y,title,items){
  try{const t=TK208;if(t&&t.status===0&&Array.isArray(items)&&!items.some(i=>/하그둘 꼬리표/.test(L(i)))){
    const m=typeof window.ms198==='function'?window.ms198():null;let it=null;
    if(m&&m.id===t.id&&wx91(t)&&t.sl91&&t.sl91[m.k]!==undefined){const k=m.k;
      it={h208:1,l:`🤝 ${esc(fmtD(k))}(${esc(wdOf(k))}) 하그둘 꼬리표 달기 <small class="muted">이 날 제목이 '하나 그리고 둘'(Fixed)로</small>`,f:()=>hgMake120(t.id,k)}}
    else if(t.hg119&&TASKS[t.hg119])it={h208:1,l:`🤝 하그둘 꼬리표 끄기 <small class="muted">${esc(TASKS[t.hg119].title)} 날로 되돌리기</small>`,f:()=>hgBack120(t.id)};
    if(it){const i=items.findIndex(z=>/자리 미루기/.test(L(z)));items=i>=0?items.slice(0,i+1).concat([it],items.slice(i+1)):[it].concat(items)}}}catch(e){console.error(e)}
  return prev.call(this,x,y,title,items)}})(menu61);
})();
