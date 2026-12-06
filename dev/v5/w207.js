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
/* ⑤ 플로팅 타이머 (v13.94 다듬음: 수납은 얇은 손잡이 탭 · 눌러서만 펼침 · 어디를 잡아도 끌림(끈 뒤엔 클릭 무시) · ▾ 펼침(오늘·이번 주·오늘 기록) · ⋯ 메뉴) */
const fmtM207=m=>m>=60?Math.floor(m/60)+'h '+('0'+(m%60)).slice(-2)+'m':m+'m';
function flHTML207(){return `<div class="fl88p"><button type="button" class="fl88r" data-fl207="pp" aria-label="일시정지·계속"><svg viewBox="0 0 36 36" aria-hidden="true"><circle class="bg" cx="18" cy="18" r="15"/><circle class="pg" cx="18" cy="18" r="15" stroke-dasharray="94.25" stroke-dashoffset="94.25"/></svg><span class="ic">⏸</span></button>
  <div class="fl88t"><small class="fl88k"></small><b class="fl88m"></b></div>
  <button type="button" class="fl88x" data-fl207="exp" aria-label="오늘 기록 펼치기" title="오늘·이번 주 집중 펼치기">▾</button><button type="button" class="fl88o" data-fl207="menu" aria-label="더 보기" title="더 보기">⋯</button></div>
  <div class="fl88e" hidden><div class="fl88s"><div><small>오늘 집중</small><b class="s-t"></b></div><div><small>이번 주 집중</small><b class="s-w"></b></div></div><ul class="fl88l"></ul></div>
  <div class="fl88g" aria-hidden="true"><i></i></div><div class="fl88mn" hidden></div>`}
function flState207(){if(!PM88)return null;const w=PM88.phase==='work',rem=PM88.dur-pEl88();
  return {k:PM88.hold?(w?'🍅 끝났어요':'☕ 쉬는 시간 끝'):(w?PM88.kind:(PM88.long?'🛋 긴 휴식':'☕ 쉬는 시간')),m:PM88.hold?'끝!':pFmt88(rem),pr:PM88.hold?1:Math.min(1,pEl88()/PM88.dur),run:!!PM88.run&&!PM88.hold,hold:!!PM88.hold}}
function flPaint207(root,s,full){root.querySelector('.fl88k').textContent=s.k;root.querySelector('.fl88m').textContent=s.m;
  root.querySelector('.pg').setAttribute('stroke-dashoffset',String(94.25*(1-s.pr)));root.querySelector('.ic').textContent=s.hold?'✓':s.run?'⏸':'▶';root.style.setProperty('--pr',(s.pr*100)+'%');
  const e=root.querySelector('.fl88e');if(full||(e&&!e.hidden)||root.dataset.pip){try{flStats207(root)}catch(x){console.error(x)}}}
function flStats207(root){const S=pStats88(),td=gk76(),rows=pget88('-').log.filter(r=>r.d===td).slice().reverse().slice(0,6);
  const a=root.querySelector('.s-t'),b=root.querySelector('.s-w');if(a)a.textContent=fmtM207(S.t.min);if(b)b.textContent=fmtM207(S.wmin);
  const ul=root.querySelector('.fl88l');if(ul)ul.innerHTML=rows.length?rows.map(r=>`<li><span>${r.a?esc(r.a)+' · ':''}${esc(r.k)}</span><b>${Math.round(r.s/60)}분${r.f?'':' (중간)'}</b></li>`).join(''):'<li class="mt">오늘 기록이 아직 없어요</li>'}
function flMenu207(root){const g=pget88('-'),pip=!!root.dataset.pip;
  return [['warn',g.warn?'⏳ 5분 전 알림 끄기':'⏳ 5분 전 알림 켜기'],['set','⏱ 시간 바꾸기 (뽀모도로 창)'],...(pip?[]:[['dock','⇥ 가장자리에 수납'],['pip','↗ 바깥 창으로 띄우기']]),['off',pip?'✕ 바깥 창 닫기':'✕ 플로팅 끄기']].map(([a,l])=>`<button type="button" data-fl207="${a}">${l}</button>`).join('')}
function flAct207(a,root,el){const st=flGet207();
  if(a==='pp'){if(!PM88)return;if(PM88.hold)pAct88(PM88.phase==='work'?'brk':'next');else pAct88(PM88.run?'pause':'resume');return}
  if(a==='exp'){if(root.dataset.pip){const on=root.classList.toggle('xp');flStats207(root);try{PIP207.resizeTo(PIP207.outerWidth,PIP207.outerHeight+(on?110:-110))}catch(x){}return}
    const e=root.querySelector('.fl88e');e.hidden=!e.hidden;if(!e.hidden)flStats207(root);flPlace207(el);return}
  if(a==='menu'){const m=root.querySelector('.fl88mn');if(m.hidden){m.innerHTML=flMenu207(root);m.hidden=false}else m.hidden=true;return}
  const m=root.querySelector('.fl88mn');if(m)m.hidden=true;
  if(a==='warn'){const c=pset88();c.warn=!c.warn;save('config');toast(c.warn?'⏳ 5분 전 알림을 켰어요':'5분 전 알림을 껐어요')}
  else if(a==='set'){if(root.dataset.pip){toast('메인 창에서 뽀모도로 창을 열어 주세요')}else pOpen88()}
  else if(a==='dock'&&el){st.e=(el.offsetLeft+el.offsetWidth/2<document.documentElement.clientWidth/2)?'l':'r';st.c=1;flSave207();flPlace207(el)}
  else if(a==='pip')pip207();
  else if(a==='off'){if(root.dataset.pip){try{PIP207.close()}catch(x){}}else{st.on=0;flSave207();pFl88()}}}
function flPlace207(el){const st=flGet207(),W=document.documentElement.clientWidth,H=innerHeight;
  el.classList.toggle('dl',st.e==='l');el.classList.toggle('dr',st.e==='r');el.classList.toggle('col',!!(st.e&&st.c));
  const w=el.offsetWidth||200,h=el.offsetHeight||44;
  let x=st.x==null?W-w-12:st.x,y=st.y==null?Math.min(H-h-90,110):st.y;
  if(st.e==='l')x=0;else if(st.e==='r')x=W-w;
  x=Math.max(0,Math.min(W-w,x));y=Math.max(0,Math.min(H-h-4,y));
  el.style.left=x+'px';el.style.top=y+'px'}
function flAuto207(){clearTimeout(FLT207);const st=flGet207();if(!st.e||st.c)return;FLT207=setTimeout(()=>{const el=$('pomoFl88');if(!el||FLD207)return;const e=el.querySelector('.fl88e'),m=el.querySelector('.fl88mn');if((e&&!e.hidden)||(m&&!m.hidden)){flAuto207();return}
  st.c=1;flSave207();flPlace207(el)},4000)}
let FLN207=0;
function pFl88(){const st=flGet207(),s=flState207();let el=$('pomoFl88');
  const on=!!(st.on&&s);document.body.classList.toggle('fl88on',on);
  if(!on){if(el)el.hidden=true}
  else{if(!el){el=document.createElement('div');el.id='pomoFl88';el.className='fl88';el.innerHTML=flHTML207();document.body.appendChild(el);flBind207(el)}
    const was=el.hidden;el.hidden=false;flPaint207(el,s,false);if(was||!el.style.left){flPlace207(el);flAuto207()}}
  try{if(PIP207&&!PIP207.closed){const r=PIP207.document.getElementById('r');if(r&&s)flPaint207(r,s,(++FLN207%6)===1);else if(!s)PIP207.close()}}catch(e){}}
function flBind207(el){
  let sup=0;
  el.addEventListener('click',e=>{if(Date.now()-sup<450){e.preventDefault();e.stopPropagation();return}
    const b=e.target.closest('[data-fl207]');if(!b)return;e.stopPropagation();flAct207(b.dataset.fl207,el,el);flAuto207()});
  el.addEventListener('pointerdown',e=>{if(e.target.closest('.fl88mn'))return;
    FLD207={sx:e.clientX,sy:e.clientY,ox:el.offsetLeft,oy:el.offsetTop,mv:0,col:el.classList.contains('col'),gx:e.clientX-el.offsetLeft,id:e.pointerId};clearTimeout(FLT207)});
  el.addEventListener('pointermove',e=>{const d=FLD207;if(!d)return;const dx=e.clientX-d.sx,dy=e.clientY-d.sy;if(!d.mv&&Math.abs(dx)+Math.abs(dy)<7)return;
    if(!d.mv){d.mv=1;try{el.setPointerCapture(d.id)}catch(x){}const st=flGet207();st.e=null;st.c=0;el.classList.remove('dl','dr','col');d.gx=Math.min(d.gx,Math.max(20,el.offsetWidth/2))}
    const st=flGet207(),W=document.documentElement.clientWidth,x=Math.max(0,Math.min(W-el.offsetWidth,e.clientX-d.gx)),y=Math.max(0,Math.min(innerHeight-el.offsetHeight-4,d.oy+dy));
    el.style.left=x+'px';el.style.top=y+'px';st.x=x;st.y=y});
  const end=e=>{const d=FLD207;if(!d)return;FLD207=null;const st=flGet207();
    if(d.mv){sup=Date.now();const W=document.documentElement.clientWidth,x=el.offsetLeft,r=W-(x+el.offsetWidth);
      st.e=x<=22?'l':r<=22?'r':null;st.c=st.e?1:0;flSave207();flPlace207(el);return}
    if(d.col){sup=Date.now();st.c=0;flSave207();flPlace207(el);flAuto207();return}
    flAuto207()};
  el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end)}
addEventListener('resize',()=>{const el=$('pomoFl88');if(el&&!el.hidden)flPlace207(el)});
/* ↗ 바깥 창(Document Picture-in-Picture — 크롬·엣지 PC. 항상 위에 뜸, 위치는 브라우저가 정함) */
async function pip207(){
  if(PIP207&&!PIP207.closed){PIP207.close();PIP207=null;return}
  if(!('documentPictureInPicture' in window)){toast('이 브라우저는 바깥 창을 못 열어요 (PC 크롬·엣지에서 돼요) · 앱 안 플로팅을 써 보세요');return}
  if(!PM88){toast('뽀모도로를 시작한 뒤에 바깥 창을 열 수 있어요');return}
  try{const w=await documentPictureInPicture.requestWindow({width:300,height:170});PIP207=w;
    let css='';[...document.styleSheets].forEach(sh=>{try{[...sh.cssRules].forEach(r=>{const t=r.cssText||'';if(/fl88/.test(t)||/^(:root|html|body|\*)/.test(r.selectorText||'')||/--/.test(r.cssText.slice(0,200))&&/:root|body\[|html\[/.test(r.selectorText||''))css+=t})}catch(e){}});
    const st=w.document.createElement('style');st.textContent=css+'html,body{margin:0;height:100%;background:#1f1f1f;color:#fff;font-family:system-ui,"Noto Sans KR",sans-serif;overflow:hidden}#r{position:static!important;box-shadow:none!important;border-radius:0!important;width:100%;height:100%;cursor:default;display:block;padding:10px 12px;box-sizing:border-box}#r .fl88e{display:block!important}#r .fl88l{display:none}#r.xp .fl88l{display:block}#r .fl88mn{position:absolute;right:8px;top:48px}#r .fl88g{display:none}';
    w.document.head.appendChild(st);const r=w.document.createElement('div');r.id='r';r.className='fl88';r.dataset.pip='1';r.innerHTML=flHTML207();w.document.body.appendChild(r);
    r.querySelector('.fl88e').hidden=false;
    r.addEventListener('click',ev=>{const b=ev.target.closest('[data-fl207]');if(!b)return;flAct207(b.dataset.fl207,r,null)});
    w.addEventListener('pagehide',()=>{PIP207=null});const s=flState207();if(s)flPaint207(r,s,true);
  }catch(e){console.error(e);toast('바깥 창을 열지 못했어요')}}
/* 🛠 v13.91 전에 한 뽀모도로를 시간표에 소급: 구슬 기록(🍅 종류 N분, 기록 시각 = 끝난 시각)에서 시작 시각을 거꾸로 셈 */
function retro207(){const hm=m=>('0'+Math.floor(m/60)).slice(-2)+':'+('0'+(m%60)).slice(-2);let nj=0,nt=0;const td=gk76(),lim=addDays(td,-30);
  for(let i=0;i<=30;i++){const k=addDays(td,-i);if(k<lim)continue;const d=DAYS[k];if(!d)continue;const by={};
    (d.entries||[]).slice().forEach(e=>{if(e.kind!=='jar'||e.st||!e.t)return;const m=/🍅\s*(.+?)\s+(\d+)분/.exec(e.note||'');if(!m)return;
      const dur=+m[2],end=toMin(e.t),st=end-dur;if(st<0)return;(by[m[1]]=by[m[1]]||[]).push({st,end});
      const n=clone(e);n.st=hm(st);n.dur=dur;replaceEntry(k,e,n);nj++});
    Object.keys(by).forEach(kind=>{const t=pTask106(kind);if(!t)return;const ents=(DAYS[k].entries||[]).filter(e=>e.tid===t.id&&!e.pm205);const e=ents[ents.length-1];if(!e)return;
      const L=by[kind].sort((a,b)=>a.st-b.st);let end=L[0].end;for(let j=1;j<L.length;j++){if(L[j].st-end<=30)end=Math.max(end,L[j].end);else break}
      const n=clone(e);n.ct105=hm(L[0].st);n.cdur205=end-L[0].st;n.pm205=1;n.pe205=hm(end);replaceEntry(k,e,n);nt++});
    // 뽀모도로 줄에 시작 시각
    const rows=pget88('-').log.filter(r=>r.d===k&&r.f&&!r.a);Object.keys(by).forEach(kind=>{const L=by[kind].sort((a,b)=>a.st-b.st),R=rows.filter(r=>r.k===kind);R.forEach((r,j)=>{if(L[j])r.a=hm(L[j].st)})})}
  try{save('config')}catch(e){}return {nj,nt}}
/* 시작 화면·설정 칸 */
const opt207=(arr,cur,fmt)=>{const L=arr.includes(cur)?arr:arr.concat([cur]).sort((x,y)=>x-y);return L.map(v=>`<option value="${v}" ${v===cur?'selected':''}>${fmt?fmt(v):v+'분'}</option>`).join('')};
pOpen88=(function(prev){return function(){const r=prev.apply(this,arguments);try{
  const sc=$('sheetC');if(!sc||!sheetCtx||!sheetCtx.pomo88)return r;const G=pget88('-'),c=C.pomo88||{};
  const jar=sc.querySelector('.p88jar:not(.p106)');
  if(jar&&!sc.querySelector('.p207k')){const kid=sheetCtx.p88k,k=pget88('-').kinds.find(z=>z.id===kid);
    if(k){const e=pget88(k.id);
    jar.insertAdjacentHTML('beforebegin',`<div class="p207k" role="group" aria-label="시간">
      <label><span>집중</span><select data-p207="w:${k.id}">${opt207([10,15,20,25,30,40,50,60,90],e.w)}</select></label>
      <label><span>쉬기</span><select data-p207="b:${k.id}">${opt207([0,3,5,10,15],e.b,v=>v?v+'분':'안 쉼')}</select></label>
      <label><span>긴 휴식</span><select data-p207="lb:${k.id}">${opt207([10,15,20,30,45],e.lb)}</select></label></div>`)}}
  const sum=sc.querySelector('.p88sum');
  if(sum&&G.goal>0&&!sc.querySelector('.p207g')){const td=gk76(),n=G.log.filter(x=>x.d===td&&x.f).length;
    sum.insertAdjacentHTML('beforebegin',`<div class="p207g" title="오늘 꽉 채운 타임 / 목표"><span class="dots">${'🍅'.repeat(Math.min(n,G.goal))}<span style="opacity:.25">${'🍅'.repeat(Math.max(0,G.goal-n))}</span></span> <b>${n}/${G.goal}</b> 타임${n>=G.goal?' · 🎉 달성':''}</div>`)}
  if(sum&&!sc.querySelector('.p207f')){const on=flGet207().on;
    sum.insertAdjacentHTML('beforebegin',`<div class="p207f row" style="gap:6px;flex-wrap:wrap"><button type="button" class="btn ghost sm" data-p207="float" aria-pressed="${!!on}">📌 플로팅 ${on?'끄기':'켜기'}</button>${('documentPictureInPicture' in window)?'<button type="button" class="btn ghost sm" data-p207="pip">↗ 바깥 창으로 띄우기</button>':''}</div>`)}
  const cfg=sc.querySelector('.p88cfg');
  if(cfg&&!cfg.querySelector('[data-p207cfg]')){cfg.insertAdjacentHTML('beforeend',`
    <label>긴 휴식 <select data-p207cfg="lb">${[10,15,20,30,45].map(v=>`<option ${v===G.lb?'selected':''} value="${v}">${v}분</option>`).join('')}</select></label>
    <label>긴 휴식 간격 <select data-p207cfg="ev">${[0,2,3,4,5,6].map(v=>`<option ${v===G.ev?'selected':''} value="${v}">${v?v+'타임마다':'안 씀'}</option>`).join('')}</select></label>
    <label>하루 타임 목표 <select data-p207cfg="goal">${[0,2,3,4,5,6,8,10].map(v=>`<option ${v===G.goal?'selected':''} value="${v}">${v?v+'타임':'없음'}</option>`).join('')}</select></label>
    <label class="row" style="gap:6px"><input type="checkbox" data-p207cfg="warn" ${G.warn?'checked':''} style="width:auto"> ⏳ 5분 남았을 때 알림 (집중 10분 넘는 타임)</label>
    <button type="button" class="btn ghost sm" data-p207="retro">🛠 지난 뽀모도로를 시간표에 맞추기</button><p class="tiny muted" style="margin:0">v13.91 전에 한 뽀모도로(최근 30일)를 구슬 기록 시각으로 거꾸로 셈해 시간표 ✓ 블록·실제 줄에 보이게 해요. 필드만 더하고 점수·기록은 안 바꿔요.</p>`)}
  }catch(e){console.error(e)}return r}})(pOpen88);
addEventListener('change',e=>{const s=e.target;if(!s||!s.dataset)return;
  if(s.dataset.p207){e.stopPropagation();const[f,id]=s.dataset.p207.split(':'),c=pset88(),k=c.kinds.find(z=>z.id===id);if(!k)return;
    if(s.value==='')delete k[f];else k[f]=+s.value;save('config');pOpen88(true);return}
  if(s.dataset.p207cfg){e.stopPropagation();const c=pset88(),n=s.dataset.p207cfg;if(n==='warn')c.warn=s.checked;else c[n]=+s.value;save('config');pOpen88(true)}},true);
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-p207]');if(!b||b.tagName==='SELECT')return;const a=b.dataset.p207;
  if(a==='float'){e.preventDefault();e.stopPropagation();const st=flGet207();st.on=st.on?0:1;if(st.on){st.c=0}flSave207();pFl88();pOpen88(true);toast(st.on?'📌 플로팅 켰어요 · 끌어서 옮기고 가장자리에 놓으면 수납돼요':'플로팅을 껐어요')}
  else if(a==='pip'){e.preventDefault();e.stopPropagation();pip207()}
  else if(a==='retro'){e.preventDefault();e.stopPropagation();const r=retro207();toast(r.nj||r.nt?`🛠 뽀모도로 ${r.nj}개를 시간표 실제 줄에, 할 일 ✓ 블록 ${r.nt}개를 시간표에 맞췄어요`:'맞출 지난 뽀모도로가 없어요 (이미 맞췄거나 구슬 기록이 없는 것)');pOpen88(true)}},true);
/* ④ 목표 달성 알림 */
pLog88=(function(prev){return function(row){const r=prev.apply(this,arguments);
  try{const g=pget88('-');if(row&&row.f===1&&g.goal>0){const td=gk76(),n=g.log.filter(x=>x.d===td&&x.f).length;if(n===g.goal)setTimeout(()=>toast('🎉 오늘 뽀모도로 목표 '+g.goal+'타임 달성!'),1200)}}catch(e){console.error(e)}
  return r}})(pLog88);

/* ===== v13.96: 🃏 같이 기록할 행동 카드 + 2단계(📵 딴짓 기록 · 집중률 · 시간표 칩 · 주간) ===== 
   카드: 종류 `k.cid207`('' 자동=같은 이름 카드 · '-' 연결 안 함 · 카드 id) — 꽉 채운 타임마다 그 카드를 한 번 기록(`actEntry`, 노트 `🍅 종류`·시작·길이, 되돌리기 알림).
   딴짓: 도는 동안 📵 딴짓했어요 → 이유 칩 → 딴짓 구간 시작(시간은 계속 감), `↩ 다시 집중`으로 끝(끝내지 않으면 타임이 끝날 때 닫힘). PM88.ds[{r,a,b}]·PM88.dsOn{r,a}·PM88.s0(시작 시각).
   집중률 = 집중 ÷ 걸린 시간, 집중 = 돈 시간 − 딴짓, 걸린 시간 = 시작부터 끝까지(일시정지 포함). 뽀모도로 줄에 `ds`·`pz`·`rs`·`fr`(초·이유·%) · 할 일 기록에 `fm`·`fw`(합계 초). */
function cardOf207(kindName){const g=pget88('-'),k=g.kinds.find(z=>z.name===kindName);if(k&&k.cid207==='-')return null;
  const A=(C.actions||[]).filter(a=>a&&a.type==='good'&&!a.hid&&a.name);
  if(k&&k.cid207){const a=A.find(x=>x.id===k.cid207);if(a)return a}
  const nm=x=>String(x||'').replace(/[^\p{L}\p{N}]/gu,''),n=nm(kindName);if(n.length<2)return null;
  return A.find(a=>nm(a.name)===n)||A.find(a=>nm(a.name).length>=3&&n.length>=3&&(nm(a.name).includes(n)||n.includes(nm(a.name))))||null}
function stat207(row){const P=PM88;if(!P||P.phase!=='work'||!P.s0||!row||row.k!==P.kind)return;const now=Date.now();
  if(P.dsOn){P.ds=(P.ds||[]).concat([{r:P.dsOn.r,a:P.dsOn.a,b:now}]);P.dsOn=0}
  const el=(row.s||0)*1000,wall=Math.max(el,now-P.s0),ds=Math.min(el,(P.ds||[]).reduce((a,d)=>a+Math.max(0,(d.b||now)-d.a),0)),rs={};
  (P.ds||[]).forEach(d=>{rs[d.r]=(rs[d.r]||0)+1});
  row.ds=Math.round(ds/1000);row.pz=Math.round((wall-el)/1000);row.rs=rs;row.fw=Math.round(wall/1000);row.fr=Math.min(100,Math.round((el-ds)/wall*100))}
pLog88=(function(prev){return function(row){
  try{stat207(row)}catch(e){console.error(e)}
  const r=prev.apply(this,arguments);
  try{if(row&&row.f===1&&row.k){
    const k=gk76(),day=DAYS[k],w=Math.round((row.s||0)/60),end=new Date(),st=new Date(end.getTime()-w*60000),sh=hm207(st);
    // 집중 합계를 할 일 기록에
    if(row.fw){const t=pTask106(row.k),ents=day&&t?(day.entries||[]).filter(e=>e.tid===t.id&&e.pm205):[],e=ents[ents.length-1];
      if(e){const n=clone(e);n.fm=(n.fm||0)+(row.s-(row.ds||0));n.fw=(n.fw||0)+row.fw;replaceEntry(k,e,n)}}
    // 🃏 카드
    const a=cardOf207(row.k);
    if(a){const e=actEntry(a,{});e.note='🍅 '+row.k+' '+w+'분';e.st=sh;e.dur=w;e.t=hm207(end);commit(()=>{applyEntry(curDay(),e)});row.cid=a.id;
      const d2=DAYS[k]||curDay(),ne=(d2.entries||[]).find(x=>x===e||(x.aid===a.id&&x.note===e.note&&x.t===e.t));
      toastAct(`🃏 '${a.name}' 카드도 기록했어요 · 🍅 ${row.k}${e.xp?' · +'+e.xp+' XP':''}`,'되돌리기',()=>{try{if(ne&&ne.id)removeEntry(k,ne.id)}catch(x){console.error(x)}},7000)}
    try{save('config')}catch(x){}
  }}catch(x){console.error(x)}
  return r}})(pLog88);
const hm207=d=>('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);
/* 딴짓 동작 */
pAct88=(function(prev){return function(a){
  if(typeof a==='string'&&a.startsWith('ds:')&&PM88&&PM88.phase==='work'&&!PM88.hold){const r=a.slice(3);
    if(r==='end'){if(PM88.dsOn){PM88.ds=(PM88.ds||[]).concat([{r:PM88.dsOn.r,a:PM88.dsOn.a,b:Date.now()}]);PM88.dsOn=0;pSave88()}if(sheetCtx)sheetCtx.p207o=0}
    else if(r==='open'){if(sheetCtx)sheetCtx.p207o=!sheetCtx.p207o}
    else{PM88.dsOn={r,a:Date.now()};if(sheetCtx)sheetCtx.p207o=0;pSave88()}
    pAfter88();return}
  return prev.apply(this,arguments)}})(pAct88);
const REAS207=['📱 폰·쇼츠','💬 메신저','💭 잡생각','🚪 사람·소음'];
const rateBar207=(f,p,d)=>{const t=Math.max(1,f+p+d);return `<div class="rb207"><i style="width:${f/t*100}%;background:var(--accent,#1d2a22)"></i><i style="width:${p/t*100}%;background:#f0b24a"></i><i style="width:${d/t*100}%;background:#d96a5a"></i></div>`};
const mm207=s=>{s=Math.round(s);return s>=60?Math.floor(s/60)+'분'+(s%60?' '+s%60+'초':''):s+'초'};
function rateCard207(row){if(!row||row.fr==null)return '';const f=(row.s||0)-(row.ds||0),rs=Object.keys(row.rs||{}).map(k=>k+' '+row.rs[k]).join(', ');
  return `<div class="rc207"><b>집중률 ${row.fr}%</b><small>돈 시간에서 딴짓을 뺀 시간 ÷ 시작부터 끝까지 걸린 시간</small>${rateBar207(f,row.pz||0,row.ds||0)}<small>집중 ${mm207(f)} · 일시정지 ${mm207(row.pz||0)} · 딴짓 ${mm207(row.ds||0)}${rs?' ('+esc(rs)+')':''}</small></div>`}
function lastRow207(){const L=pget88('-').log;for(let i=L.length-1;i>=0;i--)if(L[i].f===1&&L[i].d===gk76())return L[i];return null}
pPop88=(function(prev){return function(){const r=prev.apply(this,arguments);try{
  const p=$('pomoPop88');if(!p||p.hidden||!PM88||!PM88.hold||PM88.phase!=='work'||p.querySelector('.rc207'))return r;const h=rateCard207(lastRow207());
  if(h){const b=p.querySelector('.pp88b');if(b)b.insertAdjacentHTML('beforebegin',h)}}catch(e){console.error(e)}return r}})(pPop88);
pOpen88=(function(prev){return function(){const r=prev.apply(this,arguments);try{
  const sc=$('sheetC');if(!sc||!sheetCtx||!sheetCtx.pomo88)return r;const G=pget88('-');
  // 🃏 같이 기록할 카드 (시작 화면)
  const p106=sc.querySelector('.p106');
  if(!PM88&&p106&&!sc.querySelector('.p207c')){const k=G.kinds.find(z=>z.id===sheetCtx.p88k);
    if(k){const auto=cardOf207(k.name),sel=k.cid207==null?'':k.cid207,A=(C.actions||[]).filter(a=>a&&a.type==='good'&&!a.hid&&a.name).sort((a,b)=>String(a.name).localeCompare(String(b.name),'ko'));
      p106.insertAdjacentHTML('afterend',`<label class="small p88jar p207c">🃏 같이 기록할 카드 <select data-p207card="${k.id}"><option value="" ${sel===''?'selected':''}>자동 ${k.cid207==null||k.cid207===''?(auto?'· '+esc(auto.name):'(같은 이름 카드가 없어요)'):''}</option><option value="-" ${sel==='-'?'selected':''}>연결 안 함</option>${A.map(a=>`<option value="${a.id}" ${sel===a.id?'selected':''}>${esc(a.name)}</option>`).join('')}</select></label>`)}}
  // 📵 딴짓 (도는 중)
  const act=sc.querySelector('.p88run .p88act');
  if(PM88&&PM88.phase==='work'&&!PM88.hold&&!PSTOP88&&act&&!sc.querySelector('.p207d')){
    let h;if(PM88.dsOn)h=`<div class="p207d"><button type="button" class="btn go" data-p88="ds:end">↩ 다시 집중 <small>(${esc(PM88.dsOn.r)} <span id="p207dt">${pFmt88(Date.now()-PM88.dsOn.a)}</span>)</small></button></div>`;
    else h=`<div class="p207d"><button type="button" class="btn ghost" data-p88="ds:open" aria-expanded="${!!sheetCtx.p207o}">📵 딴짓했어요</button>${sheetCtx.p207o?`<div class="p207r"><span class="tiny muted">무슨 일이었나요? 누르면 딴짓 시간이 재져요 · 시간은 계속 가요</span><div>${REAS207.map(x=>`<button type="button" class="chipbtn" data-p88="ds:${x}">${x}</button>`).join('')}</div></div>`:''}<small class="tiny muted">이 타임 방해 ${(PM88.ds||[]).length}번</small></div>`;
    act.insertAdjacentHTML('afterend',h)}
  // 끝 화면 집중률
  if(PM88&&PM88.hold&&PM88.phase==='work'&&!sc.querySelector('.rc207')){const h=rateCard207(lastRow207());const a=sc.querySelector('.p88run .p88act');if(h&&a)a.insertAdjacentHTML('beforebegin',h)}
  // 주간·오늘 집중 요약
  const sum=sc.querySelector('.p88sum');
  if(sum&&!sc.querySelector('.p207w')){const W=week207();if(W)sum.insertAdjacentHTML('afterend',W)}
  }catch(e){console.error(e)}return r}})(pOpen88);
function week207(){const L=pget88('-').log,td=gk76(),ws=weekStart(td),we=addDays(ws,6);
  const agg=rows=>{let f=0,w=0,n=0;rows.forEach(r=>{f+=(r.s||0)-(r.ds||0);if(r.fw){w+=r.fw;n+=(r.s||0)-(r.ds||0)}});return {min:Math.round(f/60),rate:w?Math.round(n/w*100):null}};
  const T=agg(L.filter(r=>r.d===td)),Wk=agg(L.filter(r=>r.d>=ws&&r.d<=we)),rs={};
  L.filter(r=>r.d>=ws&&r.d<=we).forEach(r=>Object.keys(r.rs||{}).forEach(k=>{rs[k]=(rs[k]||0)+r.rs[k]}));
  const top=Object.keys(rs).sort((a,b)=>rs[b]-rs[a]).slice(0,3).map(k=>k+' '+rs[k]+'번').join(' · ');
  const hrs=new Array(24).fill(0);L.filter(r=>r.d>=addDays(td,-28)&&r.a).forEach(r=>{const h=+r.a.slice(0,2);hrs[h]+=Math.max(0,(r.s||0)-(r.ds||0))/60});
  let best=-1,bv=0;for(let h=0;h<23;h++){const v=hrs[h]+hrs[h+1];if(v>bv){bv=v;best=h}}
  const lab=h=>(h<6?'새벽':h<12?'오전':h<18?'오후':'저녁')+' '+(h%12||12)+'~'+((h+2)%12||12)+'시';
  if(!T.min&&!Wk.min)return '';
  return `<div class="p207w"><div class="row" style="gap:8px"><div class="c"><small>오늘 집중</small><b>${fmtM207(T.min)}</b>${T.rate!=null?`<small>집중률 ${T.rate}%</small>`:''}</div><div class="c"><small>이번 주 집중</small><b>${fmtM207(Wk.min)}</b>${Wk.rate!=null?`<small>집중률 ${Wk.rate}%</small>`:''}</div></div>
    ${top?`<small class="tiny muted">가장 많은 방해 · ${esc(top)}</small>`:''}${best>=0&&bv>=25?`<small class="tiny muted">집중이 잘 된 시간 · ${lab(best)}</small>`:''}</div>`}
addEventListener('change',e=>{const s=e.target;if(!s||!s.dataset||s.dataset.p207card==null)return;e.stopPropagation();
  const c=pset88(),k=c.kinds.find(z=>z.id===s.dataset.p207card);if(!k)return;if(s.value==='')delete k.cid207;else k.cid207=s.value;save('config');pOpen88(true)},true);
/* 시간표 ✓ 블록에 집중 칩·타임별 내역(눌렀을 때 뜨는 말풍선 title) */
{const _f=calAfter77;calAfter77=function(){const r=_f.apply(this,arguments);try{
  const pane=$('calPane');if(!pane)return r;
  pane.querySelectorAll('.tgcol[data-drop^="col:"]').forEach(col=>{const k=col.dataset.drop.slice(4);col.querySelectorAll('.blk.done[data-ctask]').forEach(b=>{if(b.querySelector('.fr207'))return;
    const e=entOf105(k,b.dataset.ctask);if(!e||!e.fw)return;const rate=Math.round((e.fm||0)/e.fw*100),t=TASKS[b.dataset.ctask];
    const rows=pget88('-').log.filter(x=>x.d===k&&x.f&&t&&pTask106(x.k)&&pTask106(x.k).id===t.id).map(x=>`${x.a||''} ${Math.round(x.s/60)}분${x.fr!=null?' · 집중 '+x.fr+'%':''}${x.rs&&Object.keys(x.rs).length?' · '+Object.keys(x.rs).join(' '):''}`);
    const bt=b.querySelector('.bt');if(bt)bt.insertAdjacentHTML('beforeend',` <span class="fr207">집중 ${rate}%</span>`);b.title=(b.title||'')+'\n'+rows.join('\n')})})}catch(e){console.error(e)}return r}}
/* 딴짓 시간 표시 갱신 */
{const _w=warn88;warn88=function(){_w.apply(this,arguments);const x=$('p207dt');if(x&&PM88&&PM88.dsOn)x.textContent=pFmt88(Date.now()-PM88.dsOn.a)}}

/* ===== v13.98: 오늘 한 주 N회 할 일의 ○을 ✓ 채움으로(사용자 12/6 "여전히 오늘 시나리오 쓰기에 체크가 안 되어 있어") + 시간표에 안 뜬 지난 뽀모도로 맞춤 안내 =====
   - 오늘 이미 한 반복 할 일(`t.last===오늘`)의 줄 ○(`.tchk`)을 ✓로 채워 보임(`.dn207`) — 할 일은 N회가 안 찼으니 목록에 남음(글자 `✓ 오늘 함`도 그대로).
     채운 ○을 누르면 오늘 그 할 일 기록을 지움(= 체크 해제, 시간표 ✓ 블록의 `data-un129`와 같은 뜻 · 알림에 되돌리기 없음 → 다시 ○를 누르면 다시 기록).
   - 시간표 ✓ 블록이 안 떴던 v13.91 전 뽀모도로(구슬 기록에 시작 시각 없음)가 있으면 앱을 연 뒤 하루 한 번 `맞출까요?` 알림(누를 때만 `retro207`). */
function dn207(){try{const g=gk76();document.querySelectorAll('#homeGrid .trow[data-task], #tList .trow[data-task]').forEach(el=>{const t=TASKS[el.dataset.task];
  const did=!!(t&&t.status===0&&t.rep&&t.rep.f&&(t.last===g||(t.pd73&&t.pd73.d===g)));el.classList.toggle('dn207',did);
  // v13.99: 오늘 한 주 N회는 '끝냄'으로 — 열린 목록에서 빼고(끝냄 목록·시간표 ✓에 남음, 되돌리기는 끝냄 목록·방금 것 되돌리기)
  el.classList.toggle('x207',did&&t.rep.f==='x');
  const b=el.querySelector('.tchk');if(b){if(did){b.setAttribute('aria-pressed','true');b.title='오늘 했어요 · 누르면 오늘 기록을 취소해요'}else if(b.getAttribute('aria-pressed')==='true'){b.removeAttribute('aria-pressed');b.removeAttribute('title')}}})}catch(e){console.error(e)}
  try{document.querySelectorAll('#tList .tgroup').forEach(g=>{const rows=g.querySelectorAll('.trow'),n=g.querySelectorAll('.trow:not(.x207)').length,c=g.querySelector('.ghead .c');
    if(c&&rows.length&&n!==rows.length)c.textContent=n;g.classList.toggle('x207g',rows.length>0&&n===0)})}catch(e){console.error(e)}}
render=(function(prev){return function(){const r=prev.apply(this,arguments);dn207();return r}})(render);
renderTasks=(function(prev){return function(){const r=prev.apply(this,arguments);dn207();return r}})(renderTasks);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.trow.dn207 .tchk[data-tdone]');if(!b)return;
  const t=TASKS[b.dataset.tdone];if(!t||!(t.rep&&t.rep.f))return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  const k=gk76(),d=DAYS[k],es=d?(d.entries||[]).filter(x=>x.tid===t.id||(t.aid&&x.aid===t.aid&&x.tid!=null)):[];
  if(!es.length){toast('오늘 기록이 없어요');return}
  try{es.forEach(x=>removeEntry(k,x.id))}catch(x){console.error(x)}toast(`'${t.title}' 오늘 기록을 취소했어요`);render()},true);
function retroN207(){const td=gk76();let n=0;for(let i=0;i<=30;i++){const d=DAYS[addDays(td,-i)];if(d)(d.entries||[]).forEach(e=>{if(e.kind==='jar'&&!e.st&&e.t&&/🍅\s*.+?\s+\d+분/.test(e.note||''))n++})}return n}
let RN207=0;
render=(function(prev){return function(){const r=prev.apply(this,arguments);
  try{if(!RN207&&typeof ready!=='undefined'&&ready){RN207=1;setTimeout(()=>{try{const n=retroN207(),td=gk76();if(!n||localStorage.getItem('hq_retro207')===td)return;localStorage.setItem('hq_retro207',td);
    toastAct(`🍅 시간표에 안 뜬 지난 뽀모도로가 ${n}개 있어요`,'시간표에 맞추기',()=>{const r=retro207();toast(`🛠 실제 줄 ${r.nj}개·✓ 블록 ${r.nt}개를 시간표에 맞췄어요`);render()},15000)}catch(e){console.error(e)}},2500)}}catch(e){console.error(e)}
  return r}})(render);
