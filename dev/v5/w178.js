/* ================= v13.63 (w178): 월 달력 — 날짜 한 번 = 칸 옆 작은 카드 · 두 번(폰은 길게 누르기) = 그 날짜 할 일 추가 창 (사용자 12/4) =================
   · 옛: 날짜를 누르면 그 줄 아래에 가로 전체 패널이 끼어들어(`dp63`→`.dp64` 격자 줄) 달력이 밀리고 일 하나여도 가로로 길어졌음.
     새: `dp63` 감쌈이 `.dp64`를 `.dp178`(절대 위치 · 폭 300px)로 바꿔 칸 옆에 띄움 → `cal62fit`이 `.dp64`를 못 찾아 줄 높이가 안 늘어남. 폰(760px 미만)은 아래 고정 시트.
   · 두 번 누르기: v5t.js 클릭 처리가 `calAddDay(k)`를 엶. 폰 길게 누르기(0.5초, 칩·단추 아닌 빈 곳만): 아래 pointer 처리가 `calAddDay`, 뒤따르는 click은 `window.LPF178`로 v5t가 무시.
   · 카드 밖을 누르면 닫힘(바깥 클릭 처리). */
(function(){
function pos178(){const g=document.querySelector('#calMain .mgrid'),b=g&&g.querySelector('.dp178'),c=g&&g.querySelector('.mc.open63');if(!b||!c)return;
  if(innerWidth<760){const nav=document.querySelector('.bnav'),nh=nav&&getComputedStyle(nav).display!=='none'?nav.getBoundingClientRect().height:0;b.style.left=b.style.top='';b.style.bottom=(nh+8)+'px';return}
  const gr=g.getBoundingClientRect(),cr=c.getBoundingClientRect(),bw=Math.min(300,Math.round(gr.width-12));b.style.width=bw+'px';b.style.bottom='';
  const bh=b.offsetHeight;let left=cr.left-gr.left+cr.width/2-bw/2;left=Math.max(6,Math.min(gr.width-bw-6,left));
  let top=cr.bottom-gr.top+4;if(top+bh>gr.height-4)top=cr.top-gr.top-bh-4;if(top<4)top=Math.max(4,gr.height-bh-4);
  b.style.left=Math.round(left)+'px';b.style.top=Math.round(top)+'px'}
window.pos178=pos178;
function conv178(){const g=document.querySelector('#calMain .mgrid'),b=g&&g.querySelector('.dp63.dp64');if(!b)return;
  b.classList.remove('dp64');b.classList.add('dp178');b.style.gridColumn='auto';b.removeAttribute('data-w');
  const c=b.querySelector('.dp64c');if(c&&!c.querySelector('.dp178f')){const f=document.createElement('div');f.className='dp178f';[...c.querySelectorAll('.dp64h [data-add83],.dp64h [data-x58day]')].forEach(x=>f.appendChild(x));if(f.children.length)c.appendChild(f)}   // 추가·하루 보기는 아래 줄로(제목 줄이 안 꺾이게)
  requestAnimationFrame(()=>requestAnimationFrame(pos178))}
dp63=(function(prev){return function(){const x=prev.apply(this,arguments);try{conv178()}catch(e){console.error(e)}return x}})(dp63);
addEventListener('resize',()=>{try{pos178()}catch(_){}});
addEventListener('click',e=>{try{if(!ui.cal63||curView()!=='cal')return;const t=e.target;
  if(t.closest&&t.closest('.dp178,#calMain .mc,#sheet,.sheet,.menu61,#snack,#pk61,#m61,[data-sheet]'))return;ui.cal63=false;renderCal()}catch(_){}},true);
// 폰: 날짜 칸 빈 곳 길게 누르기 = 그 날짜 할 일 추가
let LP=null;
addEventListener('pointerdown',e=>{try{if(e.pointerType!=='touch'||curView()!=='cal')return;const c=e.target.closest&&e.target.closest('#calMain .mc[data-calday]');if(!c)return;
  if(e.target.closest('[data-ctask],.cchip,button,a,input,.more,.dp178'))return;
  const k=c.dataset.calday,x=e.clientX,y=e.clientY;if(LP)clearTimeout(LP.t);
  LP={x,y,t:setTimeout(()=>{LP=null;window.LPF178=Date.now();ui.cal63=false;ui.calSel=k;ui.calKeepScroll=true;renderCal();lastPt={x,y};calAddDay(k)},500)}}catch(_){}},true);
addEventListener('pointermove',e=>{if(LP&&Math.hypot(e.clientX-LP.x,e.clientY-LP.y)>6){clearTimeout(LP.t);LP=null}},true);
['pointerup','pointercancel'].forEach(ev=>addEventListener(ev,()=>{if(LP){clearTimeout(LP.t);LP=null}},true));
addEventListener('contextmenu',e=>{if(LP||(window.LPF178&&Date.now()-window.LPF178<1200))e.preventDefault()},true);
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['🗓 날짜 칸 두 번 누르기','캘린더 → 월 보기 → 날짜 칸을 두 번(폰은 빈 곳 길게) 누르기','그 날짜로 할 일 추가 창이 열려요. 한 번 누르면 칸 옆에 그날 목록 카드가 떠요(하루 보기 단추도 거기에).',()=>{location.hash='cal'}]])}})(F67);
})();
