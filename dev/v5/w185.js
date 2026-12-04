/* v13.69 (w185): 기록 손맛 + 기록 고치기 창에 카드 편집 탭 (사용자 12/4 밤 '개선 후보 3번 기록 손맛' + "기록하고 나서 카드 전체를 고칠 때가 많아 — 이번 기록과 카드 편집이 합쳐지면 좋겠어", 방식은 추천안 '창 위 탭 두 개')
   ① 기록 손맛 — `commit` 맨 바깥 감쌈. 새로 생긴 기록(상자·보스·구매·일퀘 빼고, base commit의 battleFx와 같은 기준)을 보고:
      · 누른 자리에서 `+n XP` 글자가 머리줄 XP 막대로 날아가고, 닿으면 막대가 반짝(.hit185) · 골드는 💰 알약으로 · 컨디션은 HP 막대가 ▲/▼ 깜빡임
      · 나쁜 기록은 날아가지 않고 HP 막대만 흔들림(.shk185)
      · 2분 안에 좋은 기록을 이어서 하면 `콤보 ×n`(표시만 — 점수는 안 바뀜), 3번째부터·용기·루틴 완주·XP 30 이상은 별 튀기기(큰 효과)
      · 설정 `C.ui.fx===false`(기존 '효과 끄기')면 아무것도 안 함, `prefers-reduced-motion`이면 날아가기 없이 막대 반짝만
   ② 기록 고치기 탭 — 카드가 있는 기록(`e.aid`)의 고치기 창 맨 위에 `✎ 이번 기록 | 🃏 카드 전체` 탭.
      · 🃏 카드 전체 = 그 카드 편집 창(`openActionEditor`) 그대로. 이번 기록 칸에 적던 값(`sheetRead`)은 들고 있다가 돌아오면 그대로 다시 그림.
      · 카드 탭에서 '이번 기록'으로 돌아오거나 '완료'를 누르면 카드 바꾼 것을 저장(AE55.commit)하고 이번 기록 탭으로. × 닫기는 예전처럼(완료 안 누른 카드 변경은 되돌림 알림).
      · 카드 점수가 바뀌었으면 이번 기록 탭에 한 줄: '카드 점수가 바뀌었어요 · 저장하면 이번 기록도 새 점수로' (저장 안 하고 닫으면 이 기록은 옛 점수 그대로). */
(function(){
/* ---------- ① 기록 손맛 ---------- */
let PT185={x:innerWidth/2,y:innerHeight/2},CMB185={n:0,t:0};
addEventListener('pointerdown',e=>{PT185={x:e.clientX,y:e.clientY}},true);
const RM185=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
function layer185(){let L=document.getElementById('fx185');if(!L){L=document.createElement('div');L.id='fx185';L.setAttribute('aria-hidden','true');document.body.appendChild(L)}return L}
function hit185(id,cls){const el=document.getElementById(id);const box=el&&(el.closest('.mbar')||el);if(!box)return;box.classList.remove(cls);void box.offsetWidth;box.classList.add(cls);setTimeout(()=>box.classList.remove(cls),900)}
function fly185(html,cls,to,delay,onHit){
  const L=layer185(),t=document.getElementById(to);
  const d=document.createElement('div');d.className='fl185 '+cls;d.innerHTML=html;L.appendChild(d);
  const x0=Math.min(Math.max(PT185.x,40),innerWidth-40),y0=Math.min(Math.max(PT185.y,40),innerHeight-40);
  d.style.left=x0+'px';d.style.top=y0+'px';
  const r=t&&t.offsetParent?t.getBoundingClientRect():null;
  const tx=r?r.left+r.width*.85:innerWidth/2,ty=r?r.top+r.height/2:8;
  const dx=tx-x0,dy=ty-y0;
  const an=d.animate([{transform:'translate(-50%,-50%) scale(.6)',opacity:0},{transform:'translate(-50%,-140%) scale(1.15)',opacity:1,offset:.22},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.55)`,opacity:.9}],{duration:820,delay,easing:'cubic-bezier(.5,0,.6,1)',fill:'both'});
  an.onfinish=()=>{d.remove();try{onHit&&onHit()}catch(e){}};
  setTimeout(()=>{if(d.isConnected)d.remove()},delay+1500);
}
function burst185(big){
  const L=layer185(),n=big?14:8,x0=PT185.x,y0=PT185.y;
  for(let i=0;i<n;i++){const s=document.createElement('span');s.className='st185';s.textContent=i%3?'✦':'★';s.style.left=x0+'px';s.style.top=y0+'px';L.appendChild(s);
    const a=Math.PI*2*i/n+Math.random()*.5,R=(big?70:46)+Math.random()*30;
    s.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*R}px),calc(-50% + ${Math.sin(a)*R}px)) scale(1)`,opacity:0}],{duration:650+Math.random()*250,easing:'ease-out',fill:'both'}).onfinish=()=>s.remove()}
}
function juice185(ne){
  if(!ne.length||(C.ui&&C.ui.fx===false))return;
  const bad=ne.find(x=>x.type==='bad');
  const xp=ne.reduce((s,x)=>s+Math.max(0,x.xp||0),0),gd=ne.reduce((s,x)=>s+Math.max(0,x.gold||0),0),cd=ne.reduce((s,x)=>s+(x.cond||0),0);
  if(bad){CMB185={n:0,t:0};hit185('hudHp','shk185');return}
  if(xp<=0&&gd<=0&&cd<=0)return;
  const now=Date.now();CMB185=now-CMB185.t<120000?{n:CMB185.n+1,t:now}:{n:1,t:now};
  const big=ne.some(x=>x.brave||x.kind==='courage'||x.kind==='routine'||x.kind==='rdone'||/완주/.test(x.name||''))||xp>=30;
  if(RM185()){if(xp)hit185('hudXp','hit185');if(gd)hit185('hudGold','hit185');if(cd)hit185('hudHp','hit185');return}
  const cmb=CMB185.n>=2?`<i class="cb185">콤보 ×${CMB185.n}</i>`:'';
  if(big||CMB185.n>=3)burst185(big||CMB185.n>=5);
  if(xp)fly185(`+${xp} XP${cmb}`,'x185'+(big?' big185':''),'hudXp',0,()=>hit185('hudXp','hit185'));
  if(gd)fly185(`+${gd} 💰`,'g185','hudGold',140,()=>hit185('hudGold','hit185'));
  if(cd>0)setTimeout(()=>hit185('hudHp','hit185'),700);
}
window.juice185=juice185;
commit=(function(prev){return function(){
  let ids=null;try{ids=new Set(curDay().entries.map(x=>x.id))}catch(e){}
  const r=prev.apply(this,arguments);
  try{if(ids){const ne=curDay().entries.filter(x=>!ids.has(x.id)&&!['chest','boss','wbrave','badge','buy','quest'].includes(x.kind));if(ne.length)setTimeout(()=>window.juice185(ne),30)}}catch(e){console.error(e)}
  return r}})(commit);

/* ---------- ② 기록 고치기 ↔ 카드 편집 탭 ---------- */
let ST185=null; // 이번 기록 창 상태(sheetCtx) 보관
const sig185=a=>a?JSON.stringify([a.xp,a.gold,a.cond,a.opts&&a.opts.map(o=>[o.id,o.xp,o.gold,o.cond,o.tp])]):'';
function bar185(on){return `<div class="rt185" role="tablist"><button type="button" role="tab" data-rt185="rec" aria-selected="${on==='rec'}">✎ 이번 기록</button><button type="button" role="tab" data-rt185="card" aria-selected="${on==='card'}">🃏 카드 전체</button></div>`}
function put185(on){const c=document.getElementById('sheetC');if(!c)return;const o=c.querySelector('.rt185');if(o)o.remove();const h=c.querySelector('.sh');if(h)h.insertAdjacentHTML('afterend',bar185(on));else c.insertAdjacentHTML('afterbegin',bar185(on))}
drawDoneSheet=(function(prev){return function(){const r=prev.apply(this,arguments);
  try{const S=sheetCtx;if(S&&S.e&&S.a&&S.e.aid){put185('rec');
    if(S.sig185&&S.sig185!==sig185(S.a)){const p=document.getElementById('sxPrev');if(p&&!document.querySelector('.cg185'))p.insertAdjacentHTML('beforebegin','<p class="cg185">🃏 카드 점수가 바뀌었어요 · <b>저장</b>하면 이번 기록도 아래 새 점수로 바뀌어요 (저장 안 하고 닫으면 이 기록은 예전 점수 그대로)</p>')}}}catch(e){console.error(e)}
  return r}})(drawDoneSheet);
function toCard185(){const S=sheetCtx;if(!S||!S.e||!S.a)return;try{sheetRead()}catch(e){}
  if(!S.sig185)S.sig185=sig185(S.a);openActionEditor(S.a.id);
  if(sheetCtx&&sheetCtx.aedit){ST185=S;sheetCtx.rt185=1;put185('card')}}
function toRec185(){const st=ST185;if(!st)return;
  try{if(typeof AE55!=='undefined'&&AE55){AE55.commit=true;AE55=null}}catch(e){}
  const a=C.actions.find(x=>x.id===st.a.id);if(!a){ST185=null;closeSheet();return}
  st.a=a;ST185=null;sheetCtx=st;drawDoneSheet()}
// 카드 편집 창을 다시 그려도(옵션 추가 등 openActionEditor 재호출) 탭 줄 유지
openActionEditor=(function(prev){return function(id){const keep=sheetCtx&&sheetCtx.rt185&&ST185&&ST185.a&&ST185.a.id===id;
  const r=prev.apply(this,arguments);try{if(keep&&sheetCtx){sheetCtx.rt185=1;put185('card')}}catch(e){console.error(e)}return r}})(openActionEditor);
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;
  const b=T.closest('[data-rt185]');
  if(b){e.preventDefault();e.stopImmediatePropagation();
    if(b.dataset.rt185==='card'&&!(sheetCtx&&sheetCtx.aedit))toCard185();
    else if(b.dataset.rt185==='rec'&&sheetCtx&&sheetCtx.rt185)toRec185();return}
  // 카드 탭에서 '완료' = 카드 저장하고 이번 기록 탭으로
  const d=T.closest('[data-aedone]');if(d&&sheetCtx&&sheetCtx.rt185&&ST185){e.preventDefault();e.stopImmediatePropagation();toRec185();toast('카드를 저장했어요 · 이번 기록은 저장을 눌러야 바뀌어요');return}
},true);
// 창을 아예 닫으면 보관한 기록 상태도 버림
closeSheet=(function(prev){return function(){const r=prev.apply(this,arguments);try{if(!(sheetCtx&&sheetCtx.rt185))ST185=null}catch(e){}return r}})(closeSheet);
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['✨ 기록 손맛','아무 화면에서 기록 → 머리줄 XP·💰','기록하면 +XP·+💰가 머리줄 막대로 날아가요. 2분 안에 이어서 하면 콤보(표시만), 큰 기록은 별이 튀어요. 끄기: 테마·메뉴 설정 → 전투 연출'],
  ['🃏 기록 고치며 카드도 고치기','기록 뒤 알림 `구슬·편집`(또는 오늘 한 일 줄) → 창 맨 위 `🃏 카드 전체`','이번 기록만 고칠지, 카드 전체(앞으로 모든 기록)를 고칠지 탭으로 오가요. 카드 점수를 바꾸고 이번 기록에서 저장하면 이 기록도 새 점수로.']])}})(F67);
})();
