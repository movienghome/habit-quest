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
['input','change'].forEach(ev=>document.addEventListener(ev,e=>{const i=e.target;if(i&&i.tagName==='INPUT'&&i.type==='date'&&i.matches(SEL))label(i)},true));
const mo=new MutationObserver(()=>{if(mo.t)return;mo.t=setTimeout(()=>{mo.t=0;scan(document)},30)});
mo.observe(document.body,{childList:true,subtree:true});
window.addEventListener('load',()=>scan(document));
})();
