/* v13.84 (w202): 돌아보기(📅 이번 주) 위쪽 통계 카드 6장 → 한 줄 요약 띠(눌러 펼침)
   (사용자 12/6 미니멀 작업 후보 2 — 거의 다 '0 · 지난주와 같음'인 카드 6장이 폰 화면 위를 차지함 → 시안 승인 '띠 + 펼침 기억')
   · 띠 `.sum202`: `✨0 💰0 ⚔0 ▲0 ▼0 🔋0` + 지난주와 달라진 칸 뒤에만 ↑/↓(색 말고 글자) · aria-label에 전체 설명 · 누르면 예전 카드 6장(`.cmp59.fold202`) 펼침/접힘.
   · 펼침 기억은 이 기기만(localStorage `hq-rv202`='1') — 설정(C.ui) 키를 안 늘림. 표시만: 점수·기록·reviewHTML59 마크업은 그대로(renderReview59 감쌈이 DOM만 고침).
   · 같은 화면의 다른 `.cmp59`(🌱 돌아온 횟수, w100)는 건드리지 않음 — #review59 안 첫 `.cmp59`(XP 카드)만. */
(function(){
const KEY='hq-rv202';
const isOn=()=>{try{return localStorage.getItem(KEY)==='1'}catch(e){return false}};
const setOn=v=>{try{localStorage.setItem(KEY,v?'1':'0')}catch(e){}};
function deco(){
  const b=document.getElementById('review59');if(!b)return;
  const g=b.querySelector('.cmp59');if(!g||g.dataset.d202)return;
  const kids=[...g.children];if(kids.length<6)return;
  g.dataset.d202='1';g.classList.add('fold202');
  const its=kids.map(d=>{
    const l=(d.querySelector('.tiny.muted')||d.querySelector('.tiny')||{textContent:''}).textContent.trim();
    const v=(d.querySelector('b')||{textContent:''}).textContent.trim();
    const all=d.querySelectorAll('.tiny'),s=all.length?all[all.length-1].textContent.replace(/\s+/g,' ').trim():'';
    const dir=/▲/.test(s)?'↑':/▼/.test(s)?'↓':'';
    return {l,v,s,dir,ic:l.split(' ')[0]};
  });
  const diff=its.filter(i=>i.dir).length;
  const lab=its.map(i=>`${i.l} ${i.v} (${i.s})`).join(', ');
  const on=isOn();
  const el=document.createElement('button');el.type='button';el.className='sum202';
  el.setAttribute('aria-expanded',on?'true':'false');
  el.setAttribute('aria-label',(diff?'지난주와 다른 것 '+diff+'개. ':'지난주와 같음. ')+lab+(on?' — 눌러서 접기':' — 눌러서 펼치기'));
  el.innerHTML=its.map(i=>`<span class="it">${i.ic} <b>${esc(i.v)}</b>${i.dir?`<em>${i.dir}</em>`:''}</span>`).join('')+`<span class="st">${on?'▴':'▾'}</span>`;
  g.parentNode.insertBefore(el,g);
  if(on)g.classList.add('on');
}
document.addEventListener('click',e=>{
  const s=e.target.closest&&e.target.closest('.sum202');if(!s)return;
  const g=s.nextElementSibling;if(!g||!g.classList.contains('cmp59'))return;
  e.preventDefault();
  const on=!g.classList.contains('on');g.classList.toggle('on',on);setOn(on);
  s.setAttribute('aria-expanded',on?'true':'false');
  s.setAttribute('aria-label',s.getAttribute('aria-label').replace(/ — 눌러서 (접기|펼치기)$/,on?' — 눌러서 접기':' — 눌러서 펼치기'));
  const st=s.querySelector('.st');if(st)st.textContent=on?'▴':'▾';
});
const _rr=renderReview59;
renderReview59=function(){const r=_rr.apply(this,arguments);try{deco()}catch(e){console.error(e)}return r};
window.deco202=deco;
})();

