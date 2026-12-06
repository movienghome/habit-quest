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
