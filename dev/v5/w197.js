/* v13.79 (w197): 새 스킨 '구름 인디고'(cloud) 캘린더 정리 — 사용자 12/6 "새 스킨 + 새 스킨에만 적용되는 캘린더 정리"(몽글 플래너 비교).
   스킨 id `cloud`일 때만 동작(다른 스킨은 손대지 않음). 월 달력: 제목에 연도(`2026년 12월`) · 일요일·공휴일 날짜 분홍 + 공휴일 이름 `.hol197` · 보기 세그먼트 `1일`→`일`·`일정`→`목록`
   (폰 머리 줄 배치는 v197.css). 공휴일 표 `HOL197`은 2026~2027만(kholidayz.com 기준, 12/6 확인 — 새 해가 오면 표를 더할 것).
   표시만 바꿈 — 기록·점수·날짜 계산은 안 건드림. MutationObserver로 캘린더가 다시 그려질 때마다 덧칠(idempotent). */
(function(){
const HOL197={'2026-01-01':'신정','2026-02-16':'설 연휴','2026-02-17':'설날','2026-02-18':'설 연휴','2026-03-01':'삼일절','2026-03-02':'대체공휴일','2026-05-01':'근로자의 날','2026-05-05':'어린이날','2026-05-24':'부처님오신날','2026-05-25':'대체공휴일','2026-06-03':'지방선거','2026-06-06':'현충일','2026-07-17':'제헌절','2026-08-15':'광복절','2026-08-17':'대체공휴일','2026-09-24':'추석 연휴','2026-09-25':'추석','2026-09-26':'추석 연휴','2026-10-03':'개천절','2026-10-05':'대체공휴일','2026-10-09':'한글날','2026-12-25':'성탄절','2027-01-01':'신정','2027-02-06':'설 연휴','2027-02-07':'설날','2027-02-08':'설 연휴','2027-02-09':'대체공휴일','2027-03-01':'삼일절','2027-05-01':'근로자의 날','2027-05-03':'대체공휴일','2027-05-05':'어린이날','2027-05-13':'부처님오신날','2027-06-06':'현충일','2027-07-17':'제헌절','2027-07-19':'대체공휴일','2027-08-15':'광복절','2027-08-16':'대체공휴일','2027-09-14':'추석 연휴','2027-09-15':'추석','2027-09-16':'추석 연휴','2027-10-03':'개천절','2027-10-04':'대체공휴일','2027-10-09':'한글날','2027-10-11':'대체공휴일','2027-12-25':'성탄절','2027-12-27':'대체공휴일'};
const on=()=>document.documentElement.dataset.skin==='cloud';
function deco(){
  if(!on())return;
  const t=document.getElementById('calTitle');
  if(t&&/^\d{1,2}월$/.test(t.textContent.trim())&&typeof monthKey==='function'&&typeof ui!=='undefined'&&ui.calAnchor){
    try{const y=monthKey(ui.calAnchor).split('-')[0];t.textContent=y+'년 '+t.textContent.trim()}catch(e){}}
  const rl=(m,txt)=>{const b=document.querySelector('#calModes [data-calmode="'+m+'"]');if(b&&b.textContent!==txt)b.textContent=txt};
  rl('1day','일');rl('agenda','목록');
  document.querySelectorAll('#calMain .mc[data-calday]').forEach(c=>{
    const k=c.dataset.calday,h=HOL197[k],sun=new Date(k+'T00:00:00').getDay()===0;
    c.classList.toggle('sun197',sun);c.classList.toggle('hday197',!!h);
    let s=c.querySelector('.hol197');
    if(h){if(!s){s=document.createElement('span');s.className='hol197';const m=c.querySelector('.mch');if(m)m.after(s);else c.prepend(s)}if(s.textContent!==h)s.textContent=h}
    else if(s)s.remove()})}
let pend=false;const mo=new MutationObserver(()=>{if(pend)return;pend=true;requestAnimationFrame(()=>{pend=false;mo.disconnect();try{deco()}catch(e){console.error(e)}finally{start()}})});
function start(){mo.observe(document.body,{childList:true,subtree:true});mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-skin']})}
start();try{deco()}catch(e){console.error(e)}
})();
