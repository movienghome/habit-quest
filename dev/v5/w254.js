/* v13.200 (w254): 🍅 알람을 더 확실하게 — 알람 길이(기본 15초·반복) · 끝날 때까지 탭 제목 깜빡임 · 알림 다시 보내기 · 안 가린 진동 · 숨은 탭 쓰로틀링 피하기(Worker 타이머) · 백그라운드 유지(실험, 무음 반복)
   사용자 12/17: "알림음을 더 길게 · 아이패드에서 웨일로 타이머 켜 두고 옵시디언 전체화면으로 하면 알람이 잘 인식이 안 돼."
   ① `C.pomo88.alen`(초, 0=한 번만·15·30·60·120, 기본 15) — 집중·휴식 끝 멜로디(`snd209`)를 5.5초마다 되풀이 · ⏳ 5분 남음은 그대로 짧게.
   ② 울리는 동안(`ALM254`): 탭 제목 `🔔 끝났어요!`↔`⏰ 🍅 …` 1초 깜빡 · 숨은 화면이면 20초마다 알림 다시(`notify213`) · 진동 되풀이.
      멈춤: 화면 누르기·키·타이머를 그만둠·탭이 숨었다가 다시 보임·정한 시간이 다 됨.
   ③ 숨은 탭: 크롬 계열(웨일)은 백그라운드 탭 타이머를 1분에 한 번으로 늦춤 → `Worker`(안 늦춰짐)가 0.5초마다 `pTick88`을 부름.
   ④ `C.pomo88.keep`(기본 꺼짐, 실험): 타이머가 도는 동안 소리가 거의 없는 오디오를 반복 재생 → 일부 브라우저(안드로이드·아이패드)가 앱을 안 멈추게 함. 앱·브라우저가 막으면 안 됨. */
const ALEN254=[[0,'한 번만 (예전처럼)'],[15,'15초'],[30,'30초'],[60,'1분'],[120,'2분']];
function alen254(){const c=C.pomo88||{};return c.alen==null?15:c.alen}
let ALM254=null,BG254=null,WK254=null;
function alStop254(){if(!ALM254)return;clearInterval(ALM254.iv);ALM254=null;try{pTitle88()}catch(e){}}
function alStart254(ev,test){
  alStop254();const L=alen254();if(!L||ev==='warn')return;
  const t0=Date.now(),was=document.visibilityState;
  ALM254={test:!!test,ev,t0,end:t0+L*1000,last:t0,nlast:t0,was,iv:setInterval(alTick254,500)}}
function alTick254(){
  const A=ALM254;if(!A)return;const now=Date.now();
  if(now>=A.end||(!A.test&&!PM88)){alStop254();return}
  if(now-A.last>=5500){A.last=now;try{snd209(A.ev,true)}catch(e){}try{vib209(A.ev)}catch(e){}}
  if(document.hidden&&now-A.nlast>=20000){A.nlast=now;try{notify213(A.ev==='brk'?'☕ 쉬는 시간 끝':'🍅 끝났어요!',PM88?PM88.kind:'뽀모도로','hq-pomo88')}catch(e){}}
  try{pTitle88()}catch(e){}}
{const _r=pRing88;pRing88=function(t,b,ev){
  const ran=document.visibilityState==='visible'||(PM88&&PM88.dev===DEV136);
  const r=_r.apply(this,arguments);try{if(ran&&PM88)alStart254(ev||'work')}catch(e){console.error(e)}return r}}
{const _t=pTitle88;pTitle88=function(){_t.apply(this,arguments);
  if(ALM254&&Math.floor(Date.now()/1000)%2===0){const w=ALM254.ev==='brk'?'☕ 쉬는 시간 끝':'🍅 끝났어요!';document.title='🔔 '+w+' 🔔'}}}
['pointerdown','keydown','touchstart'].forEach(n=>addEventListener(n,e=>{if(ALM254&&Date.now()-ALM254.t0>700&&e.isTrusted)alStop254()},true));
addEventListener('visibilitychange',()=>{if(ALM254&&ALM254.was==='hidden'&&document.visibilityState==='visible')alStop254();if(ALM254)ALM254.was=document.visibilityState});
/* ③ Worker 타이머 — 숨은 탭에서 setInterval이 늦춰지는 것을 피함 */
try{const src='setInterval(function(){postMessage(1)},500)';
  WK254=new Worker(URL.createObjectURL(new Blob([src],{type:'application/javascript'})));
  WK254.onmessage=()=>{if(document.hidden){try{pTick88()}catch(e){}try{alTick254()}catch(e){}}keepSync254()}}catch(e){WK254=null}
/* ④ 백그라운드 유지(실험) — 사람 귀에 안 들리는 오디오를 반복 재생 */
function wav254(){const sr=8000,n=sr,b=new ArrayBuffer(44+n*2),v=new DataView(b);
  const s=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))};
  s(0,'RIFF');v.setUint32(4,36+n*2,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);s(36,'data');v.setUint32(40,n*2,true);
  for(let i=0;i<n;i++)v.setInt16(44+i*2,(i%2?1:-1),true); // 진폭 1/32768 — 안 들림
  return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}
function keepWant254(){return !!((C.pomo88||{}).keep&&PM88&&(PM88.run||PM88.hold||ALM254))}
function keepSync254(){
  try{const want=keepWant254();
    if(want&&!BG254){BG254=new Audio(wav254());BG254.loop=true;BG254.volume=.02;BG254.setAttribute('playsinline','');
      try{if('mediaSession' in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:'🍅 뽀모도로 진행 중',artist:'씩씩'})}catch(e){}}
    if(want&&BG254&&BG254.paused){const p=BG254.play();if(p&&p.catch)p.catch(()=>{})}
    if(!want&&BG254){BG254.pause();BG254.src='';BG254=null}}catch(e){}}
{const _u=pAudioUnlock88;pAudioUnlock88=function(){const r=_u.apply(this,arguments);try{keepSync254()}catch(e){}return r}}
/* 설정 칸 */
pOpen88=(function(prev){return function(){const r=prev.apply(this,arguments);try{
  const sc=$('sheetC');if(!sc||!sheetCtx||!sheetCtx.pomo88)return r;const cfg=sc.querySelector('.p88cfg');
  if(!cfg||cfg.querySelector('[data-a254]'))return r;
  const L=alen254(),c=C.pomo88||{};
  const html=`<div class="a254" style="display:grid;gap:6px">
    <label>알람 길이 <select data-a254="alen">${ALEN254.map(([v,l])=>`<option value="${v}" ${v===L?'selected':''}>${l}</option>`).join('')}</select></label>
    <div class="row" style="gap:6px;flex-wrap:wrap"><button type="button" class="btn ghost sm" data-a254t="work">🔔 알람 길이 들어보기</button></div>
    <p class="tiny muted" style="margin:0">집중·쉬기가 끝나면 고른 시간 동안 멜로디를 되풀이하고, 탭 제목이 깜빡여요. 화면을 누르면 멈춰요. ⏳ 5분 남음은 짧게만 울려요.</p>
    <label class="row" style="gap:6px"><input type="checkbox" data-a254="keep" ${c.keep?'checked':''} style="width:auto"> 백그라운드 유지(실험)</label>
    <p class="tiny muted" style="margin:0">타이머가 도는 동안 안 들리는 소리를 계속 틀어 브라우저가 앱을 안 멈추게 해 봐요. 다른 앱(옵시디언 등)을 크게 띄워도 알람이 울릴 수 있지만 브라우저·기기에 따라 안 될 수 있고 배터리를 더 써요. 폰 알림창에 '뽀모도로 진행 중'이 보일 수 있어요.</p></div>`;
  const host=cfg.querySelector('[data-s209p]')&&cfg.querySelector('[data-s209p]').closest('.row');
  if(host)host.nextElementSibling?host.nextElementSibling.insertAdjacentHTML('afterend',html):host.insertAdjacentHTML('afterend',html);else cfg.insertAdjacentHTML('beforeend',html)
  }catch(e){console.error(e)}return r}})(pOpen88);
addEventListener('change',e=>{const s=e.target;if(!s||!s.dataset||!s.dataset.a254)return;e.stopPropagation();
  const c=pset88();if(s.dataset.a254==='alen')c.alen=+s.value;else if(s.dataset.a254==='keep'){c.keep=!!s.checked;pAudioUnlock88();keepSync254()}
  save('config')},true);
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a254t]');if(!b)return;e.preventDefault();e.stopPropagation();
  pAudioUnlock88();snd209('work',true);vib209('work');alStart254('work',true);
  try{toast('알람이 '+(alen254()||'한 번만')+(alen254()?'초 동안 울려요 — 화면을 누르면 멈춰요':' 울려요'))}catch(x){}},true);
