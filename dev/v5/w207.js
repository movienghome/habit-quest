/* v13.93 (w207 + w88 직접): 🍅 뽀모도로 1단계 강화 (사용자 12/6 — 종류별 시간·5분 전 알림·플로팅·가장자리 수납·하루 타임 목표·긴 휴식)
   ① 종류마다 집중·쉬기·긴 휴식 분을 따로 정함(`k.w`·`k.b`·`k.lb`, 비면 기본) — `pget88(kid)`가 종류 값을 덮어 돌려줌(kid 없으면 지금 도는/고른 종류, '-'면 기본값만 = 설정 저장용 `pset88`).
      기본은 그대로(집중 25·쉬기 5). 시작 화면 구슬 줄 밑 `⏱ 이 종류 시간` 한 줄(집중·쉬기·긴 휴식 select, 맨 앞 '기본').
   ② 긴 휴식: `C.pomo88.lb`(기본 15분)·`ev`(기본 4 — 이어서 n타임마다). `pBrk88()`이 쉬는 시간 분·긴지 알려 줌(`PM88.n % ev`) — 쉬는 단추·팝업·자동 쉬기 알림 글자가 이걸 따름.
   ③ 5분 전 알림 `C.pomo88.warn`(기본 꺼짐): 집중이 10분 넘는 타임에서 5분 남으면 짧은 소리·진동·알림 한 번(`warn88`, `PM88.w5`로 중복 막음).
   ④ 하루 타임 목표 `C.pomo88.goal`(기본 없음): 시작 화면 요약 위에 🍅 점 `3/5`, 채우는 순간 `🎉 오늘 목표` 알림(보상·점수는 안 바꿈).
   ⑤ 플로팅 타이머(기기별 `hq_pfl88`, 기본 꺼짐): 다크 알약(링+⏸·종류·남은 시간)을 끌어 어디든 두고, 가장자리(왼·오른쪽)에 놓으면 붙어서 잠깐 뒤 링만 남게 수납(누르면 펼침).
      🪟 바깥 창(크롬·엣지 PC `documentPictureInPicture`)이 되면 앱 밖에서도 떠 있는 작은 창 — 창 위치는 브라우저·OS가 정함(모니터 가장자리 수납은 못 함).
   그리는 곳: `pTick88`(w88)이 `warn88()`·`pFl88()`을 부름. 새 저장 키 `hq_pfl88`(이 기기만)·`C.pomo88.lb/ev/warn/goal`·종류 `w/b/lb`. */
const FLK207='hq_pfl88';
let FL207=null,FLT207=0,PIP207=null,FLD207=null;
function flGet207(){if(FL207)return FL207;try{FL207=JSON.parse(localStorage.getItem(FLK207)||'null')}catch(e){}return FL207=Object.assign({on:0,x:null,y:null,e:null,c:0},FL207||{})}
function flSave207(){try{localStorage.setItem(FLK207,JSON.stringify(flGet207()))}catch(e){}}
/* ③ 5분 전 알림 */
function warn88(){if(!PM88||!PM88.run||PM88.hold||PM88.phase!=='work'||PM88.w5||!pget88().warn||PM88.dur<10*60000)return;
  const rem=PM88.dur-pEl88();if(rem>5*60000||rem<=0)return;
  PM88.w5=1;pSave88();
  try{toast('⏳ '+PM88.kind+' 5분 남았어요')}catch(e){}
  try{if(pget88().snd){const ac=AC88||(AC88=new (window.AudioContext||window.webkitAudioContext)());if(ac.state==='suspended')ac.resume();const t0=ac.currentTime;
    [660,880].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0.0001,t0+i*0.3);g.gain.exponentialRampToValueAtTime(0.3,t0+i*0.3+0.03);g.gain.exponentialRampToValueAtTime(0.0001,t0+i*0.3+0.25);o.connect(g);g.connect(ac.destination);o.start(t0+i*0.3);o.stop(t0+i*0.3+0.27)})}}catch(e){}
  try{navigator.vibrate&&navigator.vibrate([150,100,150])}catch(e){}
  try{if('Notification' in window&&Notification.permission==='granted')new Notification('⏳ 5분 남았어요',{body:PM88.kind,tag:'hq-pomo88w'})}catch(e){}}
/* ⑤ 플로팅 타이머 */
function flHTML207(){return `<button type="button" class="fl88r" data-fl207="pp" aria-label="일시정지·계속"><svg viewBox="0 0 36 36" aria-hidden="true"><circle class="bg" cx="18" cy="18" r="15"/><circle class="pg" cx="18" cy="18" r="15" stroke-dasharray="94.25" stroke-dashoffset="94.25"/></svg><span class="ic">⏸</span></button>
  <div class="fl88t" data-fl207="open"><small class="fl88k"></small><b class="fl88m"></b></div><button type="button" class="fl88d" data-fl207="dock" aria-label="가장자리에 수납" title="가장자리에 수납">⇥</button>`}
function flState207(){if(!PM88)return null;const w=PM88.phase==='work',rem=PM88.dur-pEl88();
  return {k:PM88.hold?(w?'🍅 끝났어요':'☕ 쉬는 시간 끝'):(w?PM88.kind:(PM88.long?'🛋 긴 휴식':'☕ 쉬는 시간')),m:PM88.hold?'끝!':pFmt88(rem),pr:PM88.hold?1:Math.min(1,pEl88()/PM88.dur),run:!!PM88.run&&!PM88.hold,hold:!!PM88.hold}}
function flPaint207(root,s){root.querySelector('.fl88k').textContent=s.k;root.querySelector('.fl88m').textContent=s.m;
  root.querySelector('.pg').setAttribute('stroke-dashoffset',String(94.25*(1-s.pr)));root.querySelector('.ic').textContent=s.hold?'✓':s.run?'⏸':'▶'}
function flPlace207(el){const st=flGet207(),W=innerWidth,H=innerHeight,w=el.offsetWidth||200,h=el.offsetHeight||44;
  let x=st.x==null?W-w-12:st.x,y=st.y==null?Math.min(H-h-90,110):st.y;
  if(st.e==='l')x=0;else if(st.e==='r')x=W-w;
  x=Math.max(0,Math.min(W-w,x));y=Math.max(0,Math.min(H-h-4,y));
  el.style.left=x+'px';el.style.top=y+'px';el.classList.toggle('dl',st.e==='l');el.classList.toggle('dr',st.e==='r');el.classList.toggle('col',!!(st.e&&st.c))}
function flAuto207(){clearTimeout(FLT207);const st=flGet207();if(!st.e)return;FLT207=setTimeout(()=>{const el=$('pomoFl88');if(!el||FLD207)return;if(el.matches(':hover')){flAuto207();return}st.c=1;flSave207();flPlace207(el)},3000)}
function pFl88(){const st=flGet207(),s=flState207();let el=$('pomoFl88');
  const on=!!(st.on&&s);document.body.classList.toggle('fl88on',on);
  if(!on){if(el)el.hidden=true}
  else{if(!el){el=document.createElement('div');el.id='pomoFl88';el.className='fl88';el.innerHTML=flHTML207();document.body.appendChild(el);flBind207(el)}
    const was=el.hidden;el.hidden=false;flPaint207(el,s);if(was||!el.style.left){flPlace207(el);flAuto207()}}
  try{if(PIP207&&!PIP207.closed){const r=PIP207.document.getElementById('r');if(r&&s)flPaint207(r,s);else if(!s)PIP207.close()}}catch(e){}}
function flBind207(el){
  el.addEventListener('click',e=>{const b=e.target.closest('[data-fl207]');const st=flGet207();
    if(st.e&&st.c){st.c=0;flSave207();flPlace207(el);flAuto207();e.stopPropagation();return}
    if(!b)return;e.stopPropagation();const a=b.dataset.fl207;
    if(a==='pp'){if(!PM88)return;if(PM88.hold)pAct88(PM88.phase==='work'?'brk':'next');else pAct88(PM88.run?'pause':'resume')}
    else if(a==='open'){pOpen88()}
    else if(a==='dock'){st.e=(el.offsetLeft+el.offsetWidth/2<innerWidth/2)?'l':'r';st.c=1;flSave207();flPlace207(el)}});
  el.addEventListener('pointerenter',()=>{const st=flGet207();if(st.e&&st.c){st.c=0;flPlace207(el)}clearTimeout(FLT207)});
  el.addEventListener('pointerleave',()=>flAuto207());
  el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;const st=flGet207();if(st.e&&st.c)return;
    FLD207={sx:e.clientX,sy:e.clientY,ox:el.offsetLeft,oy:el.offsetTop,mv:0};try{el.setPointerCapture(e.pointerId)}catch(x){}});
  el.addEventListener('pointermove',e=>{if(!FLD207)return;const dx=e.clientX-FLD207.sx,dy=e.clientY-FLD207.sy;if(!FLD207.mv&&Math.abs(dx)+Math.abs(dy)<5)return;FLD207.mv=1;
    const st=flGet207();st.e=null;st.c=0;el.classList.remove('dl','dr','col');
    const x=Math.max(0,Math.min(innerWidth-el.offsetWidth,FLD207.ox+dx)),y=Math.max(0,Math.min(innerHeight-el.offsetHeight-4,FLD207.oy+dy));el.style.left=x+'px';el.style.top=y+'px';st.x=x;st.y=y});
  const end=e=>{if(!FLD207)return;const mv=FLD207.mv;FLD207=null;if(!mv)return;const st=flGet207(),x=el.offsetLeft,r=innerWidth-(x+el.offsetWidth);
    if(x<=22){st.e='l'}else if(r<=22){st.e='r'}else st.e=null;st.c=0;flSave207();flPlace207(el);flAuto207();e.preventDefault&&e.preventDefault()};
  el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)}
addEventListener('resize',()=>{const el=$('pomoFl88');if(el&&!el.hidden)flPlace207(el)});
/* 🪟 바깥 창 */
async function pip207(){
  if(PIP207&&!PIP207.closed){PIP207.close();PIP207=null;return}
  if(!('documentPictureInPicture' in window)){toast('이 브라우저는 바깥 창을 못 열어요 (PC 크롬·엣지에서 돼요) · 앱 안 플로팅을 써 보세요');return}
  if(!PM88){toast('뽀모도로를 시작한 뒤에 바깥 창을 열 수 있어요');return}
  try{const w=await documentPictureInPicture.requestWindow({width:270,height:90});PIP207=w;
    const st=w.document.createElement('style');st.textContent='html,body{margin:0;height:100%;background:#2a2a2a;color:#fff;font-family:system-ui,sans-serif}#r{display:flex;align-items:center;gap:12px;height:100%;padding:0 14px;box-sizing:border-box}.fl88r{position:relative;width:46px;height:46px;border:0;background:none;color:#fff;padding:0;cursor:pointer}.fl88r svg{width:100%;height:100%;transform:rotate(-90deg)}.bg{fill:none;stroke:#555;stroke-width:3}.pg{fill:none;stroke:#7aa2ff;stroke-width:3;stroke-linecap:round}.ic{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:16px}.fl88t small{display:block;color:#bbb;font-size:13px}.fl88m{font-size:28px;font-variant-numeric:tabular-nums}.fl88d{display:none}';
    w.document.head.appendChild(st);const r=w.document.createElement('div');r.id='r';r.innerHTML=flHTML207();w.document.body.appendChild(r);
    r.addEventListener('click',e=>{const b=e.target.closest('[data-fl207]');if(!b||b.dataset.fl207!=='pp'||!PM88)return;if(PM88.hold)pAct88(PM88.phase==='work'?'brk':'next');else pAct88(PM88.run?'pause':'resume')});
    w.addEventListener('pagehide',()=>{PIP207=null});const s=flState207();if(s)flPaint207(r,s);
  }catch(e){console.error(e);toast('바깥 창을 열지 못했어요')}}
/* 시작 화면·설정 칸 */
const selO207=(arr,cur,base)=>`<option value="" ${!cur?'selected':''}>기본${base!=null?' ('+base+'분)':''}</option>`+arr.map(v=>`<option value="${v}" ${v===cur?'selected':''}>${v}분</option>`).join('');
pOpen88=(function(prev){return function(){const r=prev.apply(this,arguments);try{
  const sc=$('sheetC');if(!sc||!sheetCtx||!sheetCtx.pomo88)return r;const G=pget88('-'),c=C.pomo88||{};
  const jar=sc.querySelector('.p88jar:not(.p106)');
  if(jar&&!sc.querySelector('.p207k')){const kid=sheetCtx.p88k,k=pget88('-').kinds.find(z=>z.id===kid);
    if(k)jar.insertAdjacentHTML('beforebegin',`<div class="p207k" role="group" aria-label="이 종류 시간"><span class="tiny muted">⏱ 이 종류 시간</span>
      <label>집중<select data-p207="w:${k.id}">${selO207([10,15,20,25,30,40,50,60,90],k.w||0,G.w)}</select></label>
      <label>쉬기<select data-p207="b:${k.id}"><option value="" ${k.b==null||k.b===''?'selected':''}>기본 (${G.b}분)</option>${[0,3,5,10,15].map(v=>`<option value="${v}" ${k.b===v?'selected':''}>${v?v+'분':'안 쉼'}</option>`).join('')}</select></label>
      <label>긴 휴식<select data-p207="lb:${k.id}">${selO207([10,15,20,30,45],k.lb||0,G.lb)}</select></label></div>`)}
  const sum=sc.querySelector('.p88sum');
  if(sum&&G.goal>0&&!sc.querySelector('.p207g')){const td=gk76(),n=G.log.filter(x=>x.d===td&&x.f).length;
    sum.insertAdjacentHTML('beforebegin',`<div class="p207g" title="오늘 꽉 채운 타임 / 목표"><span class="dots">${'🍅'.repeat(Math.min(n,G.goal))}<span style="opacity:.25">${'🍅'.repeat(Math.max(0,G.goal-n))}</span></span> <b>${n}/${G.goal}</b> 타임${n>=G.goal?' · 🎉 달성':''}</div>`)}
  if(sum&&!sc.querySelector('.p207f')){const on=flGet207().on;
    sum.insertAdjacentHTML('beforebegin',`<div class="p207f row" style="gap:6px;flex-wrap:wrap"><button type="button" class="btn ghost sm" data-p207="float" aria-pressed="${!!on}">🪟 플로팅 ${on?'끄기':'켜기'}</button>${('documentPictureInPicture' in window)?'<button type="button" class="btn ghost sm" data-p207="pip">↗ 바깥 창으로 띄우기</button>':''}</div>`)}
  const cfg=sc.querySelector('.p88cfg');
  if(cfg&&!cfg.querySelector('[data-p207cfg]')){cfg.insertAdjacentHTML('beforeend',`
    <label>긴 휴식 <select data-p207cfg="lb">${[10,15,20,30,45].map(v=>`<option ${v===G.lb?'selected':''} value="${v}">${v}분</option>`).join('')}</select></label>
    <label>긴 휴식 간격 <select data-p207cfg="ev">${[0,2,3,4,5,6].map(v=>`<option ${v===G.ev?'selected':''} value="${v}">${v?v+'타임마다':'안 씀'}</option>`).join('')}</select></label>
    <label>하루 타임 목표 <select data-p207cfg="goal">${[0,2,3,4,5,6,8,10].map(v=>`<option ${v===G.goal?'selected':''} value="${v}">${v?v+'타임':'없음'}</option>`).join('')}</select></label>
    <label class="row" style="gap:6px"><input type="checkbox" data-p207cfg="warn" ${G.warn?'checked':''} style="width:auto"> ⏳ 5분 남았을 때 알림 (집중 10분 넘는 타임)</label>`)}
  }catch(e){console.error(e)}return r}})(pOpen88);
addEventListener('change',e=>{const s=e.target;if(!s||!s.dataset)return;
  if(s.dataset.p207){e.stopPropagation();const[f,id]=s.dataset.p207.split(':'),c=pset88(),k=c.kinds.find(z=>z.id===id);if(!k)return;
    if(s.value==='')delete k[f];else k[f]=+s.value;save('config');pOpen88(true);return}
  if(s.dataset.p207cfg){e.stopPropagation();const c=pset88(),n=s.dataset.p207cfg;if(n==='warn')c.warn=s.checked;else c[n]=+s.value;save('config');pOpen88(true)}},true);
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-p207]');if(!b||b.tagName==='SELECT')return;const a=b.dataset.p207;
  if(a==='float'){e.preventDefault();e.stopPropagation();const st=flGet207();st.on=st.on?0:1;if(st.on){st.c=0}flSave207();pFl88();pOpen88(true);toast(st.on?'🪟 플로팅 켰어요 · 끌어서 옮기고 가장자리에 놓으면 수납돼요':'플로팅을 껐어요')}
  else if(a==='pip'){e.preventDefault();e.stopPropagation();pip207()}},true);
/* ④ 목표 달성 알림 */
pLog88=(function(prev){return function(row){const r=prev.apply(this,arguments);
  try{const g=pget88('-');if(row&&row.f===1&&g.goal>0){const td=gk76(),n=g.log.filter(x=>x.d===td&&x.f).length;if(n===g.goal)setTimeout(()=>toast('🎉 오늘 뽀모도로 목표 '+g.goal+'타임 달성!'),1200)}}catch(e){console.error(e)}
  return r}})(pLog88);
