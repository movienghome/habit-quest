/* v13.71 (w187): 기록할 때 전투 장면 (사용자 12/4 밤 "기록 손맛 더 확실하게 — 지금은 너무 빠름. 기록할 때마다 어느 화면이든 아바타와 보스나 쫄따구가 나와 실제 전투하는 효과·그래픽, 전리품·보상이 떨궈진다"
   → 영상 미리보기 보고 "좋아", 전리품은 '지금 받는 보상만'(XP·골드·구슬 — 점수 규칙 그대로))
   · 화면 가운데 작은 장면(약 2.5초): 아바타 돌진 → ⚔ 타격·데미지 숫자 → 할 일 기록(`e.tid`)이면 쫄따구 처치, 아니면 이번 주 보스 HP가 깎임
     → 💰(골드)·✦(XP)·구슬 모양이 튀어나와 바닥에 떨어졌다가 머리줄 `#hudGold`·`#hudXp`(구슬은 `#hudAv`)로 날아감
   · 나쁜 기록: 보스가 반격 — 보스가 돌진, 아바타가 맞고 `몸 −n` 숫자, 전리품 없음, 머리줄 HP 막대 흔들림(w185 `shk185`)
   · 장면이 떠 있는 동안 또 기록하면 새 장면 없이 **같은 장면에 한 번 더 치기** + `콤보 ×n`·전리품 더함(닫히는 시각을 0.9초 늦추되 처음부터 4.5초 넘지 않음)
   · 장면을 누르면 바로 넘김(남은 전리품은 바로 머리줄로). 장면 밖은 그대로 눌림(장면 칸만 막음)
   · 설정 '전투 연출'(테마·메뉴 설정) = `크게(장면)` / `작게(날아가기만 — v13.69)` / `끄기` → `C.ui.fx186`('big'|'small'|'') + 옛 `C.ui.fx`(끄기=false)도 맞춰 둠
     크게일 땐 옛 아래쪽 작은 전투 창(`battleFx`)은 안 띄움(겹치지 않게). `prefers-reduced-motion`이면 크게여도 작게처럼.
   · 표시만 — 기록·점수·보스 HP 계산은 안 바꿈(보스 막대는 weekState 값으로 그림). */
(function(){
try{if(Array.isArray(UIKEEP61)&&!UIKEEP61.includes('fx186'))UIKEEP61.push('fx186')}catch(e){}
const mode187=()=>{const u=C.ui||{};if(u.fx===false)return '';const m=u.fx186;if(m==='small'||m==='')return m;
  try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return 'small'}catch(e){}return 'big'};
window.mode187=mode187;
let S187=null,CMB187={n:0,t:0}; // S187 {el,t0,n,closeT,bad}
const A=(n,k,t)=>n&&n.animate?n.animate(k,Object.assign({fill:'both',easing:'ease-out'},t)):null;
function targetOf(g){return document.getElementById(g==='g'?'hudGold':g==='m'?'hudAv':'hudXp')}
function flyHome(s,g,i){
  const r=s.getBoundingClientRect(),t=targetOf(g),tr=t&&t.offsetParent?t.getBoundingClientRect():{left:innerWidth/2,top:0,width:0,height:0};
  const f=document.createElement('span');f.className='lf187';f.innerHTML=s.innerHTML;f.style.left=r.left+'px';f.style.top=r.top+'px';document.body.appendChild(f);s.remove();
  const an=f.animate([{transform:'none',opacity:1},{transform:`translate(${tr.left+tr.width*.8-r.left}px,${tr.top+tr.height/2-r.top}px) scale(.5)`,opacity:.85}],{duration:520,delay:i*35,easing:'cubic-bezier(.5,0,.8,.6)',fill:'both'});
  an.onfinish=()=>{f.remove();if(i===0)try{const b=t&&(t.closest('.mbar')||t);if(b){b.classList.remove('hit185');void b.offsetWidth;b.classList.add('hit185');setTimeout(()=>b.classList.remove('hit185'),900)}}catch(e){}};
  setTimeout(()=>{if(f.isConnected)f.remove()},1600+i*35)}
function lootHome(){if(!S187)return;[...S187.el.querySelectorAll('.lt187')].forEach((s,i)=>flyHome(s,s.dataset.g,i))}
function close187(fast){const s=S187;if(!s)return;S187=null;clearTimeout(s.closeT);clearTimeout(s.lootT);
  if(fast)lootHome0(s);
  const an=A(s.el,[{opacity:1},{opacity:0,transform:'translate(-50%,-50%) scale(.96)'}],{duration:fast?120:260});
  setTimeout(()=>s.el.remove(),fast?140:280)}
function lootHome0(s){[...s.el.querySelectorAll('.lt187')].forEach((x,i)=>flyHome(x,x.dataset.g,i))}
function schedule(s){clearTimeout(s.closeT);clearTimeout(s.lootT);
  const now=Date.now(),end=Math.min(s.t0+4500,Math.max(now+(s.n>1?1700:2250),s.end||0));s.end=end;
  if(!s.bad)s.lootT=setTimeout(()=>{if(S187===s)lootHome0(s)},Math.max(0,end-now-350));
  s.closeT=setTimeout(()=>{if(S187===s)close187(false)},end-now)}
/* v13.75: 이미 쓰러뜨린 보스를 또 불러내던 것 고침 — 적 = 이번 기록 직전에 살아 있던 쪽(이번 주 보스 › 불러낸 도전 보스 › 없으면 쫄따구).
   scene187은 기록이 이미 들어간 뒤에 불리므로 '직전' = 지금 순데미지 − 이번 XP + 이번 회복. 이 기록으로 쓰러지면 쓰러지는 장면. */
function foeOf187(dxp,dheal){const k=dateKey(),ws=weekState(k),bs=bossOf(k),net=ws.dmg-ws.heal,before=net-dxp+dheal;
  if(before<ws.hp)return {n:bs.name,c:bs.color,hp:ws.hp,b:Math.max(0,ws.hp-Math.max(0,before)),left:()=>{try{return weekState(dateKey()).left}catch(e){return 0}}};
  try{const S=typeof window.chalState91==='function'?window.chalState91():null,c=S&&S.cur;
    if(c&&before-c.base<c.hp){const n=c.n;return {n,c:c.c,hp:c.hp,b:c.hp-Math.max(0,Math.min(c.hp,before-c.base)),ch:1,left:()=>{try{const x=window.chalState91().list.find(z=>z.n===n);return x?x.left:0}catch(e){return 0}}}}}catch(e){console.error(e)}
  return null}
window.foeOf187=foeOf187;
function build(kill,bad,name,foe){
  const mood=moodKey(overallOf(today()));
  const el=document.createElement('div');el.id='sc187';el.setAttribute('role','status');el.setAttribute('aria-live','polite');
  const p=foe?Math.max(0,Math.min(1,foe.b/foe.hp)):1;
  el.innerHTML=`<div class="hd187"><span class="nm187">${bad?'💢':'⚔'} ${esc(name||'')}</span><span class="cb187" hidden></span></div>
   <div class="av187">${spriteSVG(C.avatar.kind,mood,C.avatar.outfit,{fx:false})}<span class="hurt187"></span></div>
   <div class="en187"><span class="enm187">${kill||!foe?'쫄따구':(foe.ch?'👾 ':'')+esc(foe.n)}</span><span class="hp187"><i style="width:${kill||!foe?100:p*100}%"></i></span>${kill||!foe?minionSVG(MINI_COL[Math.floor(Math.random()*MINI_COL.length)],false):bossSVG(foe.c,false)}</div>
   <div class="sl187">${bad?'💢':'⚔️'}</div><div class="dm187"></div>
   <div class="ln187"></div><div class="sk187">누르면 넘기기</div>`;
  document.body.appendChild(el);
  A(el,[{transform:'translate(-50%,-40%) scale(.85)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1}],{duration:220});
  return el}
function hit(s,o,delay){
  const el=s.el,$$=q=>el.querySelector(q);
  if(o.bad){
    A($$('.en187'),[{transform:'none'},{transform:'translateX(-150px) rotate(-8deg)',offset:.45},{transform:'translateX(-140px)',offset:.6},{transform:'none'}],{duration:700,delay,easing:'cubic-bezier(.4,0,.2,1)'});
    A($$('.av187 svg'),[{transform:'none',filter:'none'},{transform:'translateX(-8px) rotate(-6deg)',filter:'brightness(.6) sepia(1) saturate(4) hue-rotate(-30deg)',offset:.25},{transform:'translateX(6px)',filter:'none',offset:.5},{transform:'none'}],{duration:440,delay:delay+290});
    const h=$$('.hurt187');h.textContent=o.cond?`${o.area||'HP'} ${o.cond}`:'💢';A(h,[{opacity:0,transform:'translate(-50%,10px) scale(.6)'},{opacity:1,transform:'translate(-50%,-14px) scale(1.15)',offset:.3},{opacity:0,transform:'translate(-50%,-40px)'}],{duration:1100,delay:delay+310});
    const sl=$$('.sl187');sl.style.left='70px';sl.style.right='auto';
    A(sl,[{opacity:0,transform:'scale(.4)'},{opacity:1,transform:'scale(1.25)',offset:.4},{opacity:0,transform:'scale(1)'}],{duration:420,delay:delay+230});
    $$('.ln187').textContent=(s.foe?'보스가':'쫄따구가')+' 반격했어요! 내일 깨끗하면 흐름 끊기 보상';
    A($$('.ln187'),[{opacity:0},{opacity:1}],{duration:200,delay:delay+700});
    setTimeout(()=>{try{const b=document.getElementById('hudHp');const m=b&&(b.closest('.mbar')||b);if(m){m.classList.remove('shk185');void m.offsetWidth;m.classList.add('shk185');setTimeout(()=>m.classList.remove('shk185'),700)}}catch(e){}},delay+400);
    return}
  A($$('.av187'),[{transform:'none'},{transform:'translateX(150px) rotate(8deg)',offset:.45},{transform:'translateX(140px)',offset:.6},{transform:'none'}],{duration:700,delay,easing:'cubic-bezier(.4,0,.2,1)'});
  A($$('.sl187'),[{opacity:0,transform:'scale(.4) rotate(-40deg)'},{opacity:1,transform:'scale(1.25) rotate(10deg)',offset:.4},{opacity:0,transform:'scale(1) rotate(30deg)'}],{duration:420,delay:delay+220});
  A($$('.en187 svg'),[{transform:'none',filter:'none'},{transform:'translateX(8px) rotate(6deg)',filter:'brightness(2.2)',offset:.25},{transform:'translateX(-6px)',filter:'none',offset:.5},{transform:'none'}],{duration:420,delay:delay+290});
  const dm=$$('.dm187');dm.textContent='−'+Math.max(1,o.xp||0);
  A(dm,[{opacity:0,transform:'translateY(10px) scale(.6)'},{opacity:1,transform:'translateY(-14px) scale(1.2)',offset:.3},{opacity:0,transform:'translateY(-40px) scale(1)'}],{duration:900,delay:delay+310});
  const bar=$$('.hp187 i');
  const fl=!o.kill&&s.foe?Math.max(0,s.foe.left()):null,down=fl===0&&!s.down;if(down)s.down=1;
  setTimeout(()=>{if(!bar.isConnected)return;if(o.kill)bar.style.width='0%';else if(fl!=null)bar.style.width=Math.max(0,Math.min(1,fl/s.foe.hp))*100+'%'},delay+350);
  if(o.kill||down)A($$('.en187'),[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(10px) scale(.7) rotate(-12deg)'}],{duration:380,delay:delay+750,easing:'ease-in'});
  const ln=$$('.ln187');ln.textContent=o.kill?(s.n>1?`쫄따구 처치 · ${s.n}번째!`:'쫄따구 처치!')+(s.foe||s.task?'':' · 이번 주 보스는 이미 쓰러뜨렸어요'):down?`👾 ${s.foe.n} 처치!`:s.down?`${s.foe.n}은(는) 이미 쓰러졌어요 · +${s.xpSum} XP`:`${s.foe.ch?'도전 보스':'보스'}에게 ${s.xpSum} 데미지!`;
  A(ln,[{opacity:0},{opacity:1}],{duration:200,delay:delay+650});
  // 전리품 — 받은 보상 그대로(골드·XP·구슬)
  const L=[];const nG=o.gold>0?Math.min(6,Math.max(1,Math.ceil(o.gold/2))):0,nX=o.xp>0?Math.min(6,Math.max(2,Math.ceil(o.xp/5))):0;
  for(let i=0;i<nG;i++)L.push(['g','💰']);for(let i=0;i<nX;i++)L.push(['x','<b class="xp187">✦</b>']);(o.marbles||[]).forEach(m=>L.push(['m',m]));
  L.forEach(([g,h],i)=>{const sp=document.createElement('span');sp.className='lt187';sp.dataset.g=g;sp.innerHTML=h;sp.style.right=(60+Math.random()*80)+'px';el.appendChild(sp);
    const dx=-60+Math.random()*120;
    A(sp,[{opacity:0,transform:'translate(0,-60px) scale(.5)'},{opacity:1,transform:`translate(${dx*.5}px,-90px) scale(1.1)`,offset:.35},{opacity:1,transform:`translate(${dx}px,0) scale(1)`,offset:.7},{opacity:1,transform:`translate(${dx}px,-10px)`,offset:.82},{opacity:1,transform:`translate(${dx}px,0)`}],{duration:700,delay:delay+800+i*40,easing:'ease-in'})});
}
function scene187(ne){
  const bad=ne.find(x=>x.type==='bad');
  const xp=ne.reduce((a,x)=>a+Math.max(0,x.xp||0),0),gold=ne.reduce((a,x)=>a+Math.max(0,x.gold||0),0);
  const marbles=[];ne.forEach(x=>{if(x.jar){try{const j=C.jars.find(z=>z.id===x.jar);const t=j&&typeOf(j,x.mt);if(t)marbles.push(mGlyph(t))}catch(e){}}});
  const name=(bad||ne[0]||{}).name||'';
  let area='';if(bad){try{const ar=C.areas.find(z=>z.id===(bad.area||''));area=ar?ar.name:''}catch(e){}}
  const heal=ne.reduce((a,x)=>a+(x.kind==='act'&&x.type==='bad'?Math.abs(x.cond||0):0),0);
  let foe=null;try{foe=foeOf187(xp,heal)}catch(e){console.error(e)}
  const task=ne.some(x=>x.tid),kill=!bad&&(task||!foe);   // 살아 있는 보스가 없으면 쫄따구와 싸움
  const o={bad:!!bad,kill,xp,gold,marbles:marbles.slice(0,3),cond:bad?bad.cond:0,area};
  if(!bad&&xp<=0&&gold<=0&&!marbles.length)return false;
  if(S187&&!S187.bad&&!o.bad&&Date.now()<S187.end-300){
    const s=S187;s.n++;CMB187={n:CMB187.n+1,t:Date.now()};s.xpSum+=xp;const cb=s.el.querySelector('.cb187');cb.hidden=false;cb.textContent='콤보 ×'+CMB187.n;
    s.el.querySelector('.nm187').textContent='⚔ '+name;
    if(kill&&!s.kill){/* 보스 장면 중 할 일 — 그대로 보스에게 */}
    hit(s,Object.assign(o,{kill:s.kill}),0);schedule(s);return true}
  if(S187)close187(true);
  const el=build(kill,o.bad,name,foe);
  const s=S187={el,t0:Date.now(),n:1,bad:o.bad,kill,task,xpSum:xp,foe:kill?null:foe};
  const now=Date.now();CMB187=o.bad?{n:0,t:0}:(now-CMB187.t<120000?{n:CMB187.n+1,t:now}:{n:1,t:now});const cmb=CMB187.n;if(cmb>1&&!o.bad){const cb=el.querySelector('.cb187');cb.hidden=false;cb.textContent='콤보 ×'+cmb}
  hit(s,o,250);schedule(s);return true}
window.scene187=scene187;
addEventListener('click',e=>{const sc=e.target&&e.target.closest&&e.target.closest('#sc187');if(!sc)return;e.preventDefault();e.stopImmediatePropagation();close187(true)},true);
// 기록 손맛(w185) 갈래: 크게 → 장면, 작게 → 날아가기(v13.69), 끄기 → 없음
if(typeof window.juice185==='function'){const _j=window.juice185;window.juice185=function(ne){const m=mode187();if(!m)return;if(m==='big'){try{if(scene187(ne))return}catch(e){console.error(e)}}return _j.apply(this,arguments)}}
battleFx=(function(prev){return function(){if(mode187()==='big')return;return prev.apply(this,arguments)}})(battleFx);
// 설정 '전투 연출' 칸: 보이기/숨기기 → 크게/작게/끄기
function opts187(){document.querySelectorAll('select[data-uiset="fx"]').forEach(s=>{if(s.dataset.o187)return;s.dataset.o187='1';const m=mode187();const raw=C.ui.fx===false?'':(C.ui.fx186==null?'big':C.ui.fx186);
  s.innerHTML=`<option value="big" ${raw==='big'?'selected':''}>크게 (전투 장면)</option><option value="small" ${raw==='small'?'selected':''}>작게 (숫자만 날아가기)</option><option value="" ${raw===''?'selected':''}>끄기</option>`})}
addEventListener('change',e=>{const s=e.target;if(!s||!s.matches||!s.matches('select[data-uiset="fx"]'))return;e.stopImmediatePropagation();
  const v=s.value;C.ui.fx186=v;C.ui.fx=v!=='';save('config');toast(v==='big'?'기록하면 전투 장면이 떠요':v==='small'?'기록하면 숫자만 머리줄로 날아가요':'기록 연출을 껐어요')},true);
renderEdit=(function(prev){return function(){const r=prev.apply(this,arguments);try{opts187()}catch(e){console.error(e)}return r}})(renderEdit);
try{new MutationObserver(()=>{if(document.querySelector('select[data-uiset="fx"]:not([data-o187])'))opts187()}).observe(document.body,{childList:true,subtree:true})}catch(e){}
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['⚔ 기록할 때 전투 장면','아무 화면에서 기록 → 가운데 장면 · 끄기·작게: 테마·메뉴 설정 → 전투 연출','아바타가 돌진해 쫄따구(할 일)나 이번 주 보스를 치고, 받은 XP·골드·구슬이 전리품으로 떨어져 머리줄로 날아가요. 이어서 기록하면 같은 장면에서 콤보. 나쁜 기록은 보스가 반격. 장면을 누르면 넘겨요.']])}})(F67);
})();
