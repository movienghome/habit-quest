/* ---- v13.130 (12/12 사용자 '날짜 입력 칸을 누르면 달력이 바로 떴으면'): 날짜 칸(input[type=date])을 처음 누를 때 바로 달력을 띄움.
   · 대상: 🧽 관리 놓기 시트(`data-pl126dv`)·관리 창 놓기 줄(`data-d128dv`)·날짜 고르기 메뉴(`#dm130`·`#pd159`)·`data-w70d`·`data-w93dpv`·끝낸 날 `#mv119d`. 이미 showPicker를 부르는 칸(`#off133`·`#hl142d`·📅 칩 안 칸)은 손대지 않음.
   · 날짜 칸 옆에 요일 `(토)` 한 글자 — 고를 때마다 바뀜(`.wd224`). 직접 쳐서 고치고 싶으면 달력을 Esc로 닫고 치면 됨. ---- */
(function(){
const SEL='input[data-pl126dv],input[data-d128dv],#dm130,#pd159,input[data-w70d],input[data-w93dpv],#mv119d';
const WD=['일','월','화','수','목','금','토'];
const wd=v=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(v||'');if(!m)return '';return '('+WD[new Date(+m[1],+m[2]-1,+m[3]).getDay()]+')'};
const st=document.createElement('style');st.textContent='.wd224{font-size:13px;color:var(--muted);margin:0 2px;white-space:nowrap}';document.head.appendChild(st);
function label(i){let n=i.nextElementSibling;if(!(n&&n.classList&&n.classList.contains('wd224'))){n=document.createElement('span');n.className='wd224';i.insertAdjacentElement('afterend',n)}n.textContent=wd(i.value)}
function scan(root){(root||document).querySelectorAll&&(root||document).querySelectorAll(SEL).forEach(i=>{const n=i.nextElementSibling;if(!(n&&n.classList&&n.classList.contains('wd224')))label(i)})}
document.addEventListener('click',e=>{const i=e.target;if(!i||i.tagName!=='INPUT'||i.type!=='date'||!i.matches(SEL))return;try{i.showPicker&&i.showPicker()}catch(_){}},true);
/* v13.140 (12/13 사용자 '📅를 눌러 열린 시트에서 한 번 더 클릭하지 않게'): 날짜 시트가 처음 뜨면 달력을 바로 띄움.
   · 📅·날짜 옮기기 단추를 누른 그 클릭 직후(사용자 제스처 5초 안)에 시트 안 날짜 칸이 새로 생겼으면 showPicker.
   · 눌러 보기 전에 이미 날짜 칸이 있던 화면(오늘·내일 칩을 눌러 시트가 다시 그려질 때)은 건드리지 않음 — 달력이 거듭 뜨지 않게.
   · 대상: 🧽 놓기 시트(`data-pl126dv`)·`data-w93dpv`(날짜 옮기기 줄)·`data-w70d`·`#mv119d`. 빠른 칩이 주인 `#dm130`·`#pd159` 메뉴·관리 묶음 막대는 그대로. */
const AUTO='input[data-pl126dv],input[data-w93dpv],input[data-w70d],#mv119d';
document.addEventListener('click',e=>{const t=e.target;if(!t||t.tagName==='INPUT'||t.tagName==='SELECT'||t.tagName==='TEXTAREA')return;
  if(document.querySelector(AUTO))return;
  setTimeout(()=>{const i=document.querySelector(AUTO);if(!i||!i.offsetParent||i.disabled)return;try{i.showPicker&&i.showPicker()}catch(_){}},60)},true);
['input','change'].forEach(ev=>document.addEventListener(ev,e=>{const i=e.target;if(i&&i.tagName==='INPUT'&&i.type==='date'&&i.matches(SEL))label(i)},true));
const mo=new MutationObserver(()=>{if(mo.t)return;mo.t=setTimeout(()=>{mo.t=0;scan(document)},30)});
mo.observe(document.body,{childList:true,subtree:true});
window.addEventListener('load',()=>scan(document));
})();
