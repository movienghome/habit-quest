/* ================= v13.261 (w286): 할 일 상세 키보드 이동 (사용자 1/2 "쉬프트 엔터로 할일 상세 들어왔으면 자연스레 메모로, 그다음 tab 누르면 체크리스트 입력으로") ===============
   · 추가 칸에서 제목을 치고 Shift+Enter(또는 ⋯ 자세히)로 상세가 열리면 커서가 메모 칸(라이브 `#lv168`, 원문 모드면 `#tsNote`)에 놓임. 제목 없이 '새 할 일'로 열 땐 그대로 제목 선택.
   · 메모 칸에서 Tab(Shift·Ctrl 없이) = 체크리스트 입력칸(`tsSubNew`)으로. 체크리스트가 `＋ 체크리스트` 칩 뒤에 접혀 있으면 펼치면서(w78 `data-a78="ck"`). 한글 조합 중엔 안 건드림.
   · 추가 칸은 열기 전에 비워지므로(w71) '제목을 친 채 연 것'은 방금 만든 할 일(`sheetNew71`)·제목이 '새 할 일'이 아님·메모 비어 있음으로 알아봄. */
const memo285=()=>{const v=document.getElementById('lv168'),n=document.getElementById('tsNote');return v&&v.getClientRects().length?v:(n&&n.getClientRects().length?n:null)};
{const _ot=openTaskSheet;openTaskSheet=function(...a){const t=TASKS[a[0]],fl=!!(t&&typeof sheetNew71!=='undefined'&&sheetNew71===a[0]&&t.title!=='새 할 일'&&!t.note);const r=_ot.apply(this,a);
  if(fl){[80,250].forEach(ms=>setTimeout(()=>{try{const m=memo285(),ac=document.activeElement;if(!m||ac===m||(ac&&ac.id==='tsSubNew'))return;m.focus({preventScroll:true});
    if(m.isContentEditable){const g=getSelection(),rg=document.createRange();rg.selectNodeContents(m);rg.collapse(false);g.removeAllRanges();g.addRange(rg)}else{const L=m.value.length;m.setSelectionRange(L,L)}}catch(x){console.error(x)}},ms))}
  return r}}
addEventListener('keydown',e=>{const n=e.target;if(!n||!n.closest||e.key!=='Tab'||e.shiftKey||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.keyCode===229)return;
  if(n.id!=='tsNote'&&!n.closest('#lv168'))return;
  let s=$('tsSubNew');if(!s||!s.getClientRects().length){const c=document.querySelector('#sheetC [data-a78="ck"]');if(!c)return;e.preventDefault();e.stopPropagation();c.click();return}
  e.preventDefault();e.stopPropagation();s.focus()},true);
