/* v13.103 (w209 + w88·w136·w207 직접): 🍅 뽀모도로 알림음 3종 구분 + 벨소리 6종 + 바깥 창(PiP) 새 디자인
   사용자 12/7: "5분 남음 알림과 25분 작업 끝 알림음이 더 명확히 구별되면 좋겠어 — 휴식도 5분이라 '5분만 더 하면 휴식이군' 했는데 휴식 끝인 경우가 많음.
   벨소리 옵션도 더. 귀 아프거나 신경질적인 소리는 싫어." · "바깥 창으로 띄우기 디자인이 너무 투박해."
   ① 소리는 '벨소리(음색) × 사건(멜로디)' 두 칸. 사건마다 멜로디 모양이 완전히 다름:
      ⏳ 5분 남음 = 낮은 한 음을 두 번 톡·톡(작게, 짧게)  ·  🍅 집중 끝 = 올라가는 4음 멜로디(두 번)  ·  ☕ 휴식 끝 = 내려가는 4음 멜로디(두 번)
      → 소리만 들어도 '곧 끝남/끝났음/쉬는 거 끝'이 갈림. 진동도 사건마다 다름.
   ② 벨소리(`C.pomo88.tone`, 기본 `chime`): chime 차임 · marimba 마림바 · bell 종 · glass 유리잔 · music 오르골 · drop 물방울 · soft 맑은 삑.
      전부 사인파 기반 + 로우패스(4kHz) + 컴프레서 + 느린 어택이라 날카롭지 않음. 소리 크기 `C.pomo88.vol` s/m/l(기본 m).
      뽀모도로 창 ⚙ 설정에 벨소리·크기·들어보기 3단추(`data-s209`·`data-s209p`).
   ③ 바깥 창(PiP)은 앱 안 기본 플로팅 알약과 같은 모양·크기(v13.108에서 되돌림 — `fl88*` CSS 재사용, 창 236×58). */
const SNDT209={chime:'차임',marimba:'마림바',bell:'종',glass:'유리잔',music:'오르골',drop:'물방울',soft:'맑은 삑'};
const SNDE209={warn:'⏳ 5분 남음',work:'🍅 집중 끝',brk:'☕ 휴식 끝'};
/* 음색: [배음 비율, 세기, 울림 길이(초)] 목록 + 어택(초) + 높낮이 배수 */
const SNDP209={
  chime:{p:[[1,1,1.5],[2,.35,.9],[3,.12,.5]],a:.012,m:1},
  marimba:{p:[[1,1,.55],[4,.22,.16]],a:.006,m:.75},
  bell:{p:[[1,1,1.9],[2,.45,1.3],[2.76,.22,.8],[5.4,.07,.4]],a:.01,m:.75},
  glass:{p:[[1,1,1.7],[1.003,.6,1.7],[3,.06,.7]],a:.045,m:1},
  music:{p:[[1,1,.9],[3,.3,.35],[5,.1,.2]],a:.004,m:2},
  drop:{p:[[1,1,.34]],a:.004,m:1,g:1},
  soft:{p:[[1,1,.34]],a:.02,m:.75}};
const SNDN209={ // [Hz, 시작초]
  warn:[[587,0],[587,.42]],
  work:[[523,0],[659,.2],[784,.4],[1047,.62]],
  brk:[[1047,0],[880,.3],[784,.6],[659,.95]]};
const SNDV209={s:.5,m:.8,l:1};
function sndCfg209(){const c=C.pomo88||{};return {tone:SNDP209[c.tone]?c.tone:'chime',vol:SNDV209[c.vol]?c.vol:'m'}}
function sndNote209(ac,out,th,f,t,v){const P=SNDP209[th],F=f*P.m;
  P.p.forEach(([r,a,d])=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';
    if(P.g){o.frequency.setValueAtTime(F*1.5,t);o.frequency.exponentialRampToValueAtTime(F,t+.09)}else o.frequency.value=F*r;
    const pk=Math.max(.0002,.16*a*v);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(pk,t+P.a);g.gain.exponentialRampToValueAtTime(.0001,t+P.a+d);
    o.connect(g);g.connect(out);o.start(t);o.stop(t+P.a+d+.05)})}
/* 사건 소리 내기. ev = 'warn' | 'work' | 'brk'. force=true면 '소리·진동 알람' 꺼짐이어도(들어보기) */
function snd209(ev,force,acx){
  try{const g=pget88();if(!force&&!g.snd)return 0;
    const ac=acx||AC88||(AC88=new (window.AudioContext||window.webkitAudioContext)());if(!acx&&ac.state==='suspended')ac.resume();
    const cf=sndCfg209(),vol=SNDV209[cf.vol],t0=ac.currentTime+.04;
    const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=4000;lp.Q.value=.5;
    const cp=ac.createDynamicsCompressor();cp.threshold.value=-18;cp.ratio.value=4;
    const mg=ac.createGain();mg.gain.value=ev==='warn'?.7:1;lp.connect(cp);cp.connect(mg);mg.connect(acx?acx.destination:ac.destination);
    const seq=SNDN209[ev]||SNDN209.work,reps=ev==='warn'?1:2,gap=ev==='warn'?0:2.7;
    for(let k=0;k<reps;k++)seq.forEach(([f,t])=>sndNote209(ac,lp,cf.tone,f,t0+k*gap+t,vol));
    return 1}catch(e){console.error(e);return 0}}
function vib209(ev){try{navigator.vibrate&&navigator.vibrate(ev==='warn'?[120,90,120]:ev==='work'?[420,160,420]:[110,80,110,80,110,80,260])}catch(e){}}

/* ② 설정 칸 */
pOpen88=(function(prev){return function(){const r=prev.apply(this,arguments);try{
  const sc=$('sheetC');if(!sc||!sheetCtx||!sheetCtx.pomo88)return r;const cfg=sc.querySelector('.p88cfg');
  if(cfg&&!cfg.querySelector('[data-s209]')){const cf=sndCfg209(),chk=cfg.querySelector('[data-p88cfg="snd"]'),host=chk&&chk.closest('label')||cfg.lastElementChild;
    const html=`<label>벨소리 <select data-s209="tone">${Object.keys(SNDT209).map(k=>`<option value="${k}" ${k===cf.tone?'selected':''}>${SNDT209[k]}</option>`).join('')}</select></label>
    <label>소리 크기 <select data-s209="vol">${[['s','작게'],['m','보통'],['l','크게']].map(([k,l])=>`<option value="${k}" ${k===cf.vol?'selected':''}>${l}</option>`).join('')}</select></label>
    <div class="row" style="gap:6px;flex-wrap:wrap"><span class="tiny muted">들어보기</span>${Object.keys(SNDE209).map(k=>`<button type="button" class="btn ghost sm" data-s209p="${k}">${SNDE209[k]}</button>`).join('')}</div>
    <p class="tiny muted" style="margin:0">⏳ 5분 남음 = 낮은 한 음 두 번 톡·톡 · 🍅 집중 끝 = 올라가는 멜로디 · ☕ 휴식 끝 = 내려가는 멜로디. 모두 부드러운 음색이라 귀가 아프지 않아요.</p>`;
    if(host)host.insertAdjacentHTML('afterend',html);else cfg.insertAdjacentHTML('beforeend',html)}
  }catch(e){console.error(e)}return r}})(pOpen88);
addEventListener('change',e=>{const s=e.target;if(!s||!s.dataset||!s.dataset.s209)return;e.stopPropagation();
  const c=pset88();c[s.dataset.s209]=s.value;save('config');pAudioUnlock88();snd209('work',true)},true);
addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-s209p]');if(!b)return;e.preventDefault();e.stopPropagation();
  pAudioUnlock88();snd209(b.dataset.s209p,true);vib209(b.dataset.s209p)},true);

/* ③ 바깥 창(PiP) = 기본 플로팅 알약과 같은 모양·크기 (사용자 12/7: "바깥 창은 기본 플로팅이랑 디자인이나 크기 똑같이") — 앱 안 플로팅 CSS(`fl88*`)를 그대로 쓰고 창을 알약 크기에 맞춤.
   ⋯ 메뉴·▾ 펼침은 창이 잠깐 커졌다 줄어듦. */
async function pip207(){
  if(PIP207&&!PIP207.closed){PIP207.close();PIP207=null;return}
  if(!('documentPictureInPicture' in window)){toast('이 브라우저는 바깥 창을 못 열어요 (PC 크롬·엣지에서 돼요) · 앱 안 플로팅을 써 보세요');return}
  if(!PM88){toast('뽀모도로를 시작한 뒤에 바깥 창을 열 수 있어요');return}
  try{const w=await documentPictureInPicture.requestWindow({width:236,height:58});PIP207=w;
    let css='';[...document.styleSheets].forEach(sh=>{try{[...sh.cssRules].forEach(r=>{const t=r.cssText||'';if(/fl88/.test(t))css+=t})}catch(e){}});
    const st=w.document.createElement('style');st.textContent=css+'html,body{margin:0;height:100%;background:#2a2a2a;color:#fff;font-family:system-ui,"Noto Sans KR",sans-serif;overflow:hidden}#r{position:static!important;box-shadow:none!important;border-radius:0!important;width:100%;cursor:default;display:block}#r .fl88p{padding:6px 8px 6px 8px}#r .fl88e{display:none}#r.xp .fl88e{display:block}#r .fl88l{display:none}#r.xp .fl88l{display:block}#r .fl88mn{position:absolute;left:6px;right:6px;top:58px;min-width:0}#r .fl88g{display:none}';
    w.document.head.appendChild(st);const r=w.document.createElement('div');r.id='r';r.className='fl88';r.dataset.pip='1';r.innerHTML=flHTML207();w.document.body.appendChild(r);
    r.addEventListener('click',ev=>{const b=ev.target.closest('[data-fl207]');if(!b)return;const m=r.querySelector('.fl88mn'),was=m&&!m.hidden;
      flAct207(b.dataset.fl207,r,null);const now=m&&!m.hidden;if(was!==now){try{PIP207.resizeTo(PIP207.outerWidth,PIP207.outerHeight+(now?150:-150))}catch(x){}}});
    w.addEventListener('pagehide',()=>{PIP207=null});const s=flState207();if(s)flPaint207(r,s,true);
  }catch(e){console.error(e);toast('바깥 창을 열지 못했어요')}}
