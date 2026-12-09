/* v13.112 (w213 + w88·w207 직접): 🍅 여러 기기에서 같은 타이머를 쓸 때 뽀모도로가 여러 번 기록되던 것 + 끝 알림 팝업 보강
   원인(사용자 12/8 — 폰으로 돌리다 아이패드를 열면 4타임이 훨씬 많게 기록): 오래 닫혀 있던(또는 연결이 끊긴) 기기의 사본에는 '돌고 있는 타이머'가 예전 그대로 남아 있어,
   그 기기를 열면 서버 소식이 오기 전에 "이미 끝난 타이머"를 자기가 끝낸 줄 알고 ① 기록 한 줄 ② 구슬 ③ 할 일 완료 ④ 자동 쉬기 시작(→ 폰의 진짜 타이머를 새 상태로 덮어씀)을 또 했음.
   고침 ① 타임마다 정해진 번호(`pCid213` = 종류+시작 시각) — 기록 id로 써서 두 기기가 같이 끝내도 합칠 때 한 줄, 이미 있으면 안 적음(w88 `pLog88`)
        ② 이미 그 번호 기록이 있으면(다른 기기가 끝냄) 끝 처리를 건너뜀(구슬·할 일·자동 쉬기 없음), 15초 지나도 상태가 안 바뀌면 이 기기에서만 조용히 내려놓음
        ③ 보이는 기기에서 끝난 지 4초 넘게 지난 타이머는 6초 기다림(서버 소식·원격 상태 받기 시간) · 숨은 기기는 시작한 기기가 아니면 끝내지 않음
   알림: `notify213` — 서비스워커(`showNotification`)를 먼저(안드로이드 크롬·아이폰 홈 화면 앱) → 안 되면 `new Notification`. ⚙ 설정에 허용하기·테스트·기기별 안내. */
function pCid213(){return 'pc'+(PM88&&PM88.kid||'')+'_'+((PM88&&(PM88.s0||PM88.t0))||0).toString(36)}
let WAIT213={id:'',t:0},LATE213={id:'',t:0};
{const _c=pComplete88;pComplete88=function(){
  if(!PM88||PM88.hold)return _c.apply(this,arguments);
  try{
    if(PM88.phase==='work'){
      const id=pCid213();
      if(WAIT213.id!==id)WAIT213={id,t:0};
      const done=((C.pomo88&&C.pomo88.log)||[]).some(r=>r.id===id);
      if(done){ // 다른 기기가 이미 이 타임을 끝냄 — 소식(상태)이 곧 오니 기다림, 안 오면 이 기기만 조용히 내려놓음
        if(!WAIT213.t)WAIT213.t=Date.now();
        if(Date.now()-WAIT213.t>15000){PM88=null;WAIT213={id:'',t:0};try{pBtn88();pTitle88();pDraw88()}catch(e){}}
        return}
    }
    const late=pEl88()-PM88.dur;
    if(document.visibilityState!=='visible'&&PM88.dev&&PM88.dev!==DEV136)return; // 숨은 기기는 시작한 기기가 끝냄
    if(late>4000&&document.visibilityState==='visible'){ // 잠들었다 깬 기기: 서버 소식부터
      const id=PM88.phase+pCid213();if(LATE213.id!==id)LATE213={id,t:0};
      if(!LATE213.t)LATE213.t=Date.now();
      if(Date.now()-LATE213.t<6000)return}
  }catch(e){console.error(e)}
  return _c.apply(this,arguments)}}

/* 끝 알림 팝업 */
function notify213(title,body,tag){
  if(!('Notification' in window)||Notification.permission!=='granted')return false;
  const o={body,tag:tag||'hq-pomo88',renotify:true,requireInteraction:true,icon:'icons/icon-192.png',badge:'icons/icon-192.png',vibrate:[200,100,200]};
  const plain=()=>{try{new Notification(title,{body,tag:o.tag,requireInteraction:true})}catch(e){}};
  try{const sw=navigator.serviceWorker;
    if(sw&&sw.getRegistration){sw.getRegistration().then(r=>{if(r&&r.showNotification)return r.showNotification(title,o);plain()}).catch(plain);return true}}catch(e){}
  plain();return true}
function nState213(){
  if(!('Notification' in window)){
    const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    return {s:'none',t:ios?'이 화면에서는 알림 팝업을 쓸 수 없어요. 아이폰·아이패드는 Safari 아래 공유 단추 → <b>홈 화면에 추가</b>로 설치한 뒤, 설치된 씩씩 앱에서 허용하면 돼요(iOS 16.4 이상).':'이 브라우저는 알림 팝업을 지원하지 않아요.'}}
  const p=Notification.permission;
  return p==='granted'?{s:p,t:'🔔 알림 팝업 허용됨 — 집중·쉬기가 끝나거나 5분 남으면 화면 위로 알려 줘요.'}
   :p==='denied'?{s:p,t:'🔕 이 기기에서 알림이 차단돼 있어요. 브라우저(주소창 자물쇠)·기기 설정에서 씩씩 알림을 허용으로 바꿔 주세요.'}
   :{s:p,t:'아직 알림 허용을 안 했어요. 아래 단추를 눌러 허용하면 다른 앱·탭에 있을 때도 끝을 알려 줘요.'}}
pOpen88=(function(prev){return function(){const r=prev.apply(this,arguments);try{
  const sc=$('sheetC');if(!sc||!sheetCtx||!sheetCtx.pomo88)return r;const cfg=sc.querySelector('.p88cfg');
  if(!cfg||cfg.querySelector('.n213'))return r;
  const st=nState213();
  const btn=st.s==='default'?`<button type="button" class="btn sm" data-n213="ask">🔔 알림 허용하기</button>`:st.s==='granted'?`<button type="button" class="btn ghost sm" data-n213="test">알림 테스트</button>`:'';
  const html=`<div class="n213" style="display:grid;gap:6px"><p class="tiny muted" style="margin:0">${st.t}</p>${btn?`<div class="row" style="gap:6px">${btn}</div>`:''}
    <p class="tiny muted" style="margin:0">⚠ 폰·태블릿은 화면이 꺼지거나 다른 앱에 오래 있으면 브라우저가 앱을 멈춰서, 끝 알림이 앱을 다시 열 때 늦게 뜰 수 있어요(서버 없이 쓰는 앱의 한계). 알림이 꼭 필요하면 홈 화면에 설치해서 쓰세요.</p></div>`;
  const old=[...cfg.querySelectorAll('p')].find(p=>/알림 팝업은 어느 화면에서든/.test(p.textContent));
  if(old)old.outerHTML=html;else cfg.insertAdjacentHTML('beforeend',html)
  }catch(e){console.error(e)}return r}})(pOpen88);
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-n213]');if(!b)return;e.preventDefault();e.stopPropagation();
  if(b.dataset.n213==='ask'){try{Promise.resolve(Notification.requestPermission()).then(()=>{try{pOpen88(true)}catch(x){}})}catch(x){}}
  else if(b.dataset.n213==='test'){if(!notify213('🍅 알림 테스트','이렇게 끝을 알려 줘요','hq-pomo88t'))toast('알림을 보낼 수 없어요');else toast('알림을 보냈어요 — 화면 위에 안 보이면 기기 설정에서 씩씩 알림을 확인해 주세요')}
},true);
