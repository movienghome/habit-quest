/* ===== v13.213 (12/19 사용자): 할 일 왼쪽 목록 우클릭 → 보이기/숨기기 · 목록이 비면 숨기기 =====
   · 스마트 목록(오늘·내일·관리…): 보이기 꺼짐은 기존 `C.ui.smart`의 [키,0/1] 그대로(설정 체크박스와 같은 값). 사용자 목록: `l.hide=1`.
   · '비면 숨기기'는 `C.ui.hideEmpty`(아이디 배열: 스마트는 키, 사용자 목록은 'l:아이디'). 지금 고른 목록은 안 숨김.
   · 숨긴 것이 있으면 맨 아래 '🙈 숨긴 목록 n개 보기'(그 기기 화면 한정 `SHOWHID260`)로 흐리게 펼쳐 우클릭 → 다시 보이기. */
var SHOWHID260=false;
function hideEmpty260(){const u=C.ui;if(!Array.isArray(u.hideEmpty))u.hideEmpty=[];return u.hideEmpty}
function isOff260(id){if(id.startsWith('l:')){const l=C.lists.find(z=>z.id===id.slice(2));return !!(l&&l.hide)}const it=smartOrder().find(x=>x[0]===id);return !!(it&&!it[1])}
function sideHid260(id,n,sel){if(id===sel)return false;if(isOff260(id))return true;return hideEmpty260().includes(id)&&!n}
function setOff260(id,off){if(id.startsWith('l:')){const l=C.lists.find(z=>z.id===id.slice(2));if(!l)return;if(off)l.hide=1;else delete l.hide}
  else{const o=smartOrder(),it=o.find(x=>x[0]===id);if(!it)return;it[1]=off?0:1;C.ui.smart=o}}
function visItems260(id,nm){const off=isOff260(id),he=hideEmpty260().includes(id);
  return [{l:off?'👁 다시 보이기':'🙈 목록에서 숨기기',f:()=>{setOff260(id,!off);save('config');render();toast(off?`'${nm}' 목록을 다시 보여요`:`'${nm}' 목록을 숨겼어요 — 아래 '숨긴 목록'에서 다시 볼 수 있어요`)}},
    {l:he?'☑ 비면 숨기기 켜짐 — 끄기':'∅ 비면(할 일 0개) 숨기기',f:()=>{const a=hideEmpty260();if(he)a.splice(a.indexOf(id),1);else a.push(id);save('config');render();toast(he?`'${nm}' 비어도 계속 보여요`:`'${nm}' 목록이 비면 숨겨요`)}}]}
function smartMenu260(k,x,y){const s=SMART.find(z=>z[0]===k);if(!s)return;menu61(x,y,s[1],visItems260(k,s[1]))}
addEventListener('contextmenu',e=>{if(typeof lastPT61!=='undefined'&&lastPT61==='touch')return;
  const b=e.target.closest&&e.target.closest('#tSide [data-tsel]');if(!b)return;const k=b.dataset.tsel;if(k.startsWith('l:')||k.startsWith('#'))return;
  e.preventDefault();e.stopPropagation();smartMenu260(k,e.clientX,e.clientY)},true);
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-hidtog260]');if(!b)return;e.preventDefault();e.stopPropagation();SHOWHID260=!SHOWHID260;renderTasks()},true);
(function(){const st=document.createElement('style');st.textContent='#tSide .hid260{opacity:.5}#tSide .hidtog260{font-size:12px;color:var(--muted,#777)}';document.head.appendChild(st)})();
