/* v13.217 (w264): 🍅 알람이 이어폰 음악을 뚫고 들리게 — 소리 크기 올림(+아주 크게)·다른 앱 음악 잠깐 끊기(audioSession)·무음/중단 상태에서도 다시 깨우기·화면 전체 깜빡임 알람
   사용자 12/19: "아이패드·폰에서 이어폰으로 클래식을 들으며 하면 알림음이 음악을 끊을 만큼 길지도 크지도 않아. 옵시디언에서 작업하면 팝업도 소리도 안 나."
   원인(코드로 고칠 수 있는 것): ① 소리 최대치가 작았음(m=.8, 사인파 한 음 .13 안팎 — 클래식 음악보다 훨씬 작음) ② iOS는 WebAudio를 '배경 소리'로 취급해 다른 앱 음악 위에 그냥 섞고(무음 모드면 아예 안 남),
   중단된 AudioContext 상태가 'suspended'가 아니라 'interrupted'라 resume이 안 불렸음 ③ 알람 중 눈에 띄는 화면 표시 없음(탭 제목뿐).
   안 되는 것(구조): 씩씩이 화면에 안 보이는(백그라운드) 동안 iPadOS가 웹앱을 멈추면 서버 없이는 못 울림(푸시 서버 금지). 옵시디언을 분할 보기·Slide Over로 같이 띄우면 됨.
   ① SNDV209 s/m/l 올림 + xl(아주 크게) · 출력 맨 끝에 리미터(깨짐 방지) · ② `navigator.audioSession.type` = 'transient-solo'(다른 음악을 잠깐 멈췄다 끝나면 이어가게; 안 되면 'playback') — 설정 `음악 끊기`(기본 켬, 끄면 'ambient'=섞기)
   ③ 알람 길이가 있을 때(`ALM254`) 화면 전체 깜빡임 `#alf264`(주황↔파랑 1초, 큰 '알람 끄기' 글자 단추, 움직임 줄이기 설정이면 안 깜빡임) · 탭하면 멈춤(w254 처리 그대로) */
SNDV209.s=.8;SNDV209.m=1.5;SNDV209.l=2.4;SNDV209.xl=3.4;
let AS264=null,ASOFF264=null,LASTSND264=0;
function cut264(){return (C.pomo88||{}).cut264!==0}
function asRest264(){try{const s=navigator.audioSession;if(!s)return;s.type=(C.pomo88||{}).keep&&BG254?'ambient':'auto'}catch(e){}}
function asOn264(){
  try{const s=navigator.audioSession;if(!s)return;clearTimeout(ASOFF264);ASOFF264=null;LASTSND264=Date.now();
    if(!cut264()){s.type='ambient';return}
    s.type='transient-solo';if(s.type!=='transient-solo')s.type='playback'}catch(e){}}
function asOff264(){
  try{if(!navigator.audioSession)return;clearTimeout(ASOFF264);
    const d=Math.max(800,LASTSND264+6500-Date.now());
    ASOFF264=setTimeout(()=>{ASOFF264=null;if(ALM254)return;asRest264()},d)}catch(e){}}
/* 소리 — w209 것을 덮음: 중단된('interrupted') 오디오도 다시 깨움·audioSession·끝에 리미터 */
function snd209(ev,force,acx){
  try{const g=pget88();if(!force&&!g.snd)return 0;
    if(!acx){try{if(AC88&&AC88.state==='closed')AC88=null}catch(e){}asOn264()}
    const ac=acx||AC88||(AC88=new (window.AudioContext||window.webkitAudioContext)());if(!acx&&ac.state!=='running'){try{const p=ac.resume();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
    const cf=sndCfg209(),vol=SNDV209[cf.vol],t0=ac.currentTime+.04;
    const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=4000;lp.Q.value=.5;
    const cp=ac.createDynamicsCompressor();cp.threshold.value=-18;cp.ratio.value=4;
    const mg=ac.createGain();mg.gain.value=ev==='warn'?.7:1;
    const lim=ac.createDynamicsCompressor();lim.threshold.value=-4;lim.knee.value=0;lim.ratio.value=20;lim.attack.value=.002;lim.release.value=.15;
    lp.connect(cp);cp.connect(mg);mg.connect(lim);lim.connect(acx?acx.destination:ac.destination);
    const seq=SNDN209[ev]||SNDN209.work,reps=ev==='warn'?1:2,gap=ev==='warn'?0:2.7;
    for(let k=0;k<reps;k++)seq.forEach(([f,t])=>sndNote209(ac,lp,cf.tone,f,t0+k*gap+t,vol));
    if(!acx)asOff264();
    return 1}catch(e){console.error(e);return 0}}
/* 화면 전체 깜빡임 */
function flash264(ev){
  try{if($('alf264'))return;const w=ev!=='brk',d=document.createElement('div');d.id='alf264';d.setAttribute('role','alert');
    d.innerHTML=`<div class="e">${w?'🍅':'☕'}</div><h2>${w?'집중 끝났어요!':'쉬는 시간 끝!'}</h2><p>${esc(PM88?PM88.kind:'뽀모도로')}</p><div class="b">알람 끄기</div>`;
    document.body.appendChild(d)}catch(e){console.error(e)}}
function unflash264(){const d=$('alf264');if(d)d.remove()}
{const _a=alStart254;alStart254=function(ev,test){const r=_a.apply(this,arguments);try{if(ALM254)flash264(ev)}catch(e){}return r}}
{const _s=alStop254;alStop254=function(){const r=_s.apply(this,arguments);try{unflash264();asOff264()}catch(e){}return r}}
/* 첫 터치에서 오디오를 미리 깨워 둠(타이머가 있을 때만 — 알림 허용 질문은 안 띄움) */
['pointerdown','touchend','keydown'].forEach(n=>addEventListener(n,()=>{
  try{if(!PM88)return;AC88=AC88||new (window.AudioContext||window.webkitAudioContext)();if(AC88.state!=='running'){const p=AC88.resume();if(p&&p.catch)p.catch(()=>{})}}catch(e){}},true));
addEventListener('visibilitychange',()=>{try{if(!document.hidden&&PM88&&AC88&&AC88.state!=='running'){const p=AC88.resume();if(p&&p.catch)p.catch(()=>{})}}catch(e){}});
{const _k=keepSync254;keepSync254=function(){const r=_k.apply(this,arguments);try{if(!ALM254&&!ASOFF264)asRest264()}catch(e){}return r}}
/* 설정 칸 */
pOpen88=(function(prev){return function(){const r=prev.apply(this,arguments);try{
  const sc=$('sheetC');if(!sc||!sheetCtx||!sheetCtx.pomo88)return r;const cfg=sc.querySelector('.p88cfg');if(!cfg)return r;
  const vs=cfg.querySelector('[data-s209="vol"]');
  if(vs&&!vs.querySelector('option[value="xl"]')){const cur=(C.pomo88||{}).vol;
    [...vs.options].forEach(o=>{o.textContent=({s:'작게',m:'보통',l:'크게'})[o.value]||o.textContent});
    const o=document.createElement('option');o.value='xl';o.textContent='아주 크게 (이어폰 음악 위로)';o.selected=cur==='xl';vs.appendChild(o)}
  if(cfg.querySelector('[data-a264]'))return r;
  const html=`<div class="a264" style="display:grid;gap:6px"><label class="row" style="gap:6px"><input type="checkbox" data-a264="cut" ${cut264()?'checked':''} style="width:auto"> 알람이 울릴 때 다른 앱 음악 잠깐 끊기</label>
    <p class="tiny muted" style="margin:0">아이폰·아이패드·맥 사파리에서 알람이 음악을 잠깐 멈추고, 알람이 끝나면 음악이 이어지도록 해 봐요(기기·앱에 따라 이어지지 않을 수 있어요). 끄면 음악 위에 섞어서 울려요. 이어폰으로 들을 땐 소리 크기를 <b>크게</b>나 <b>아주 크게</b>로 두세요.</p>
    <p class="tiny muted" style="margin:0">📱 아이패드에서 씩씩이 화면 밖(다른 앱이 전체화면)으로 가면 iPadOS가 앱을 멈춰서 알람이 못 울려요. 옵시디언을 쓸 땐 <b>분할 보기나 Slide Over</b>로 씩씩을 같이 띄워 두거나, 위 <b>백그라운드 유지(실험)</b>를 켜 보세요.</p></div>`;
  const a=cfg.querySelector('.a254');if(a)a.insertAdjacentHTML('afterend',html);else cfg.insertAdjacentHTML('beforeend',html)
  }catch(e){console.error(e)}return r}})(pOpen88);
addEventListener('change',e=>{const s=e.target;if(!s||!s.dataset||s.dataset.a264!=='cut')return;e.stopPropagation();
  const c=pset88();c.cut264=s.checked?1:0;save('config')},true);
