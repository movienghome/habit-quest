/* ---- v13.58 (w170.js): 메모 서식 단추 줄 → 글을 끌어 고르면 뜨는 떠다니는 상자 (사용자 12/3 "툴박스 공간 낭비 · Ctrl+B/I 허용 · 드래그하면 툴박스") ---- */
(function(){
const tb=()=>document.querySelector('#sheetC .tb167');
function selRect(){const ta=$('tsNote'),ae=document.activeElement;
  if(ae&&ae===ta&&ta.selectionStart!==ta.selectionEnd){const r=ta.getBoundingClientRect();return {top:r.top,bottom:Math.min(r.bottom,r.top+60),left:r.left+r.width/2}}
  const lv=document.getElementById('lv168'),s=getSelection();
  if(lv&&s&&s.rangeCount&&!s.isCollapsed&&lv.contains(s.anchorNode)&&lv.contains(s.focusNode)){const r=s.getRangeAt(0).getBoundingClientRect();if(r.width||r.height)return {top:r.top,bottom:r.bottom,left:r.left+r.width/2}}
  return null}
function upd(){const b=tb();if(!b)return;const r=selRect();
  if(!r){b.classList.remove('on170');return}
  b.classList.add('on170');const w=b.offsetWidth,h=b.offsetHeight;
  let top=r.top-h-8;if(top<6)top=r.bottom+8;
  top=Math.max(6,Math.min(top,innerHeight-h-6));
  const left=Math.max(6,Math.min(r.left-w/2,innerWidth-w-6));
  b.style.top=top+'px';b.style.left=left+'px'}
let q=0;const sch=()=>{cancelAnimationFrame(q);q=requestAnimationFrame(upd)};
['selectionchange'].forEach(n=>document.addEventListener(n,sch));
['keyup','mouseup','touchend','input'].forEach(n=>addEventListener(n,sch,true));
addEventListener('scroll',sch,true);addEventListener('resize',sch);
/* 원문 보기 바꾸기: Ctrl+/ (단추가 접혀 있어도 쓸 수 있게) */
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='/'){const b=document.querySelector('#sheetC [data-raw168]');if(b&&document.getElementById('lv168')){e.preventDefault();b.click()}}},true);
})();
