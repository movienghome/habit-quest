/* v13.209 기기 간 동기화 뒤틀림 점검 (w259) — 오래 닫아 둔 아이패드·폰을 열고 닫을 때 생기던 세 가지
   ① 앱을 가리는 순간(다른 앱으로 전환·잠금)에 저장을 바로 올림. 전엔 올리기 전 0.45초 기다림 + 보관본(hq-pend)은 `pagehide`에서만 적었는데,
      iOS는 앱 전환 때 `pagehide`를 안 부르고 페이지를 얼려 두었다 버려서(메모리) 방금 한 기록이 기기에서 사라질 수 있었음.
      → `visibilitychange(hidden)`·`pagehide`에서 ⑴ 보관본 적기(진행 제외: 진행 XP는 더하기 합치기라 이미 올라간 뒤 다시 입히면 두 번 더해짐) ⑵ 기다리는 저장 바로 올림.
   ② 옛 버전이 도는 기기가 새 버전이 만든 칸을 지우던 것. normDay·normProgress는 아는 칸만 남겨서, 새 칸(예: 몸 메모·작품 타임 표)이 있는 문서를
      옛 버전이 한 번 저장하면 '내가 지운 칸'으로 서버에 올라가 다른 기기에서도 사라졌음 → 모르는 칸은 그대로 지니고 있다가 다시 올림.
   ③ 새 버전이 깔렸는데 화면엔 옛 버전이 그대로 떠 있고 '🆕 새 버전' 단추만 있어서(눌러야 새로고침) 그 사이 옛 버전으로 계속 쓰던 것
      → 손 안 댄 채(저장 대기 없음·창·입력 없음·5초 이상 가만) 업데이트가 감지되면 바로 새로고침. 쓰는 중이면 단추만(예전대로). */
const SKIP259={day:['veg','bad','protein'],progress:['_w69']};
function keep259(kind,raw,d){
  try{if(!raw||typeof raw!=='object'||Array.isArray(raw)||!d||typeof d!=='object')return d;
    Object.keys(raw).forEach(k=>{if(d[k]!==undefined||raw[k]==null||SKIP259[kind].includes(k))return;d[k]=clone(raw[k])})}catch(e){console.error(e)}
  return d}
normDay=(function(prev){return function(k,raw){return keep259('day',raw,prev.apply(this,arguments))}})(normDay);
normProgress=(function(prev){return function(raw){return keep259('progress',raw,prev.apply(this,arguments))}})(normProgress);

function hideSave259(){
  try{if(mode!=='db')return;
    dirty.forEach(n=>{
      if(n!=='progress'){const b=bodyOf(n);if(b)pendPut141(n,BASE69[n],clone(b))}
      if(writing[n])return;clearTimeout(timers[n]);flush(n)})}catch(e){console.error(e)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)hideSave259()});
addEventListener('pagehide',hideSave259);
window.hideSave259=hideSave259;

/* ③ 새 버전 감지 → 가만히 있으면 바로 새로고침 */
let UI259=Date.now();['pointerdown','keydown','touchstart','wheel'].forEach(k=>addEventListener(k,()=>{UI259=Date.now()},{capture:true,passive:true}));
function idle259(){
  try{if(document.hidden)return false;
    if(Date.now()-UI259<5000)return false;
    if((window.__hqBusy&&window.__hqBusy())||ERRN259())return false;
    const sh=$('sheet');if((sh&&!sh.hidden)||document.body.classList.contains('docked'))return false;
    const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)||a&&a.isContentEditable)return false;
    return true}catch(e){return false}}
function ERRN259(){try{return Object.keys(ERR69).length>0}catch(e){return false}}
{const _n=window.__swNew69;
 if(typeof _n==='function')window.__swNew69=function(){
  const a=arguments,self=this;_n.apply(self,a);
  if(document.hidden||!window.caches)return;   // 가려져 있으면 원래대로 바로 새로고침함
  const me=window.__ver156,pre=location.pathname.includes('/beta/')?'hqb-':'hq-';
  const go=()=>{let n=0;const iv=setInterval(()=>{if(++n>45){clearInterval(iv);return}   // 약 90초만 기다림
      if(document.hidden){clearInterval(iv);return}
      if(idle259()){clearInterval(iv);try{hideSave259()}catch(e){}setTimeout(()=>{if(idle259())location.reload()},600)}},2000)};
  if(!me){go();return}
  caches.keys().then(ks=>{if(!ks.includes(pre+me))go()}).catch(()=>{})}}
