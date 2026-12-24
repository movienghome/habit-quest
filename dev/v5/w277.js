/* ================= v13.243 (w277): 홈 공간 줄이기 — 전반 검토 B1·B2·B3·B6·C1 (사용자 12/24 '홈 공간부터') =================
   표시만 바꿈(점수·기록·설정 키 그대로). 모든 스킨 같은 배치(스킨 선택자 없음).
   · B1 전투 카드: 쫄따구 줄(.minions, 📖 도감 포함)은 기본 접힘 — 머리 `쫄따구 n마리 남음 ▸ 펼치기`(#btLbl)를 눌러 펼침(기기별 localStorage `hq-mo277`).
        보스 대사(.say62)는 한 줄로.
   · B2 '지금 어때? · 하면 좋은 것'(w184 탭 묶음 .tw184): 앱을 열면 탭 줄만 — 탭을 누르면 펼침, 펼친 탭을 다시 누르면 접힘(이 화면 동안만 기억).
   · B3 📌 빠른 기록: 고정한 카드가 없으면 설명 문단을 숨기고 제목 옆 ⓘ로(누르면 설명 보였다 숨김).
   · B6 오늘 한 일(홈 #homeLog·기록하기 #log): 자동 보너스 줄(업적·주간 보스·용기 목표 등 오른쪽 '자동') 2개 이상이면
        `🏅 자동 보너스 n개 · +💰 XP` 한 줄로 묶고 눌러 펼침(w174 묶음 줄과 같은 모양·같은 g174 클릭).
   · C1 경보판(#alerts): 방치 경보(li.warn) 2개 이상이면 `⚠ 방치 경보 n개 · 몸 −20 · …` 한 줄로 접고 눌러 펼침. 🌱 복귀 같은 안내 줄은 그대로. */
(function(){
const LS='hq-mo277';
const mo=()=>{try{return localStorage.getItem(LS)==='1'}catch(e){return false}};
let dOpen=false,pinInfo=false;const OPEN=new Set();
function b1(){const h=document.querySelector('.hblock[data-hid="battle"]');if(!h)return;h.classList.add('b277');
  const o=mo();h.classList.toggle('mo277',o);
  const l=document.getElementById('btLbl');if(!l)return;
  let a=l.querySelector('.a277');if(!a){l.insertAdjacentHTML('beforeend',' <span class="a277" aria-hidden="true"></span>');a=l.querySelector('.a277')}
  a.textContent=o?'▾ 접기':'▸ 펼치기';/* v13.244: 옆 카드 접기 ⌄와 헷갈리지 않게 다른 묶음 줄처럼 글자로 */l.setAttribute('role','button');l.tabIndex=0;l.setAttribute('aria-expanded',String(o));l.title=o?'쫄따구 줄 접기':'쫄따구 줄 펼치기'}
function b2(){document.querySelectorAll('.hblock.tw184').forEach(h=>h.classList.toggle('c277',!dOpen))}
function b3(){const h=document.querySelector('.hblock[data-hid="pin141"]');if(!h)return;const p=document.getElementById('pin141');
  const empty=!!p&&!p.querySelector('[data-act],button,.tile,.pin141t')&&!!p.querySelector('.tiny.muted');
  h.classList.toggle('e277',empty&&!pinInfo);
  const row=h.querySelector('.ptitle > .row');if(!row)return;let i=row.querySelector('.i277');
  if(empty&&!i){row.insertAdjacentHTML('afterbegin','<button type="button" class="i277 qbtn" aria-label="빠른 기록 설명">ⓘ</button>');i=row.querySelector('.i277')}
  if(!empty&&i)i.remove()}
const AUTO='연결된 기록을 지우면 같이 빠져요';
function sumFx(L){let g=0,x=0;L.forEach(li=>{const t=(li.querySelector(':scope > .num.muted.tiny')||{}).textContent||'';
  const m=t.match(/([+−-])💰\s*(\d+)/);if(m)g+=(m[1]==='+'?1:-1)*+m[2];const n=t.match(/XP\s*([+−-]?)\s*(\d+)/);if(n)x+=(n[1]==='−'||n[1]==='-'?-1:1)*+n[2]});
  return [g?(g>0?'+':'−')+'💰'+Math.abs(g):'',x?'XP '+(x>0?'+':'−')+Math.abs(x):''].filter(Boolean).join(' ')}
function b6(ul){if(!ul)return;if(ul.querySelector(':scope > li.g277'))return;
  const L=[...ul.children].filter(li=>li.tagName==='LI'&&!li.classList.contains('g174w')&&li.querySelector(':scope > span[title="'+AUTO+'"]'));
  if(L.length<2)return;
  const key=(ul.id||'u')+'|b277',open=OPEN.has(key),tm=(L[L.length-1].querySelector('.num')||{}).textContent||'';
  const w=document.createElement('li');w.className='g174w g277';w.dataset.g174w=key;
  w.innerHTML=`<button type="button" class="g174h" data-g174t="${esc(key)}" aria-expanded="${open}" title="눌러서 자동 보너스 보기"><span class="num muted">${esc(tm)}</span><span class="mk good">🏅</span><span><b>자동 보너스</b> · ${L.length}개 <span class="tiny muted g174s">${open?'▾ 접기':'▸ 펼치기'}</span></span><span class="num muted tiny">${esc(sumFx(L))}</span><span></span></button><ul class="g174l"${open?'':' hidden'}></ul>`;
  L[0].before(w);const inner=w.querySelector('.g174l');L.forEach(li=>{li.hidden=false;inner.appendChild(li)})}
function c1(){const ul=document.getElementById('alerts');if(!ul)return;
  const W=[...ul.children].filter(li=>li.classList&&li.classList.contains('warn')&&!li.classList.contains('s277'));
  let s=ul.querySelector(':scope > li.s277');
  if(W.length<2){if(s)s.remove();W.forEach(li=>li.classList.remove('h277'));return}
  const ar=[];W.forEach(li=>{const m=(li.textContent||'').match(/([가-힣A-Za-z]+)\s*([−-]\s*\d+)\s*중/);if(m)ar.push(m[1]+' '+m[2].replace(/\s/g,'').replace('-','−'))});
  const open=OPEN.has('c1'),txt=`<b>방치 경보 ${W.length}개</b>${ar.length?' · '+esc(ar.join(' · ')):''} <span class="tiny muted">${open?'▾ 접기':'▸ 펼치기'}</span>`;
  if(!s){s=document.createElement('li');s.className='warn s277';W[0].before(s)}
  const h=`<span class="ic">⚠</span><button type="button" class="s277b" data-s277="1" aria-expanded="${open}">${txt}</button>`;if(s.innerHTML!==h)s.innerHTML=h;
  if(W[0].previousElementSibling!==s&&s.nextElementSibling!==W[0])W[0].before(s);
  W.forEach(li=>li.classList.toggle('h277',!open))}
function deco277(){[b1,b2,b3,c1].forEach(f=>{try{f()}catch(e){console.error(e)}});['homeLog','log'].forEach(id=>{try{b6(document.getElementById(id))}catch(e){console.error(e)}})}
window.deco277=deco277;
render=(function(prev){return function(){const r=prev.apply(this,arguments);deco277();return r}})(render);
if(typeof applyHome==='function')applyHome=(function(prev){return function(){const r=prev.apply(this,arguments);deco277();return r}})(applyHome);
if(typeof homeLog98==='function')homeLog98=(function(prev){return function(){const r=prev.apply(this,arguments);try{b6(document.getElementById('homeLog'))}catch(e){console.error(e)}return r}})(homeLog98);
// 경보판·오늘 한 일은 render 밖에서도 다시 그려짐 → 바뀌면 다시 덧칠(같은 결과면 아무것도 안 바꿈)
let pend=false;const MO=new MutationObserver(()=>{if(pend)return;pend=true;requestAnimationFrame(()=>{pend=false;MO.disconnect();try{c1();b6(document.getElementById('homeLog'));b6(document.getElementById('log'))}finally{watch()}})});
function watch(){['alerts','homeLog','log'].forEach(id=>{const e=document.getElementById(id);if(e)MO.observe(e,{childList:true})})}
watch();
addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;
  if(T.closest('#btLbl')){e.preventDefault();e.stopPropagation();try{localStorage.setItem(LS,mo()?'0':'1')}catch(x){}b1();return}
  const tb=T.closest('[data-tab184]');   // 앞 감싸기가 눌린 단추를 새로 그려 문서에서 떨어져 있을 수 있어 조상 조건 없이
  if(tb){if(!dOpen)dOpen=true;else if(tb.getAttribute('aria-selected')==='true'){dOpen=false;e.preventDefault();e.stopImmediatePropagation()}b2();return}
  if(T.closest('.i277')){e.preventDefault();e.stopPropagation();pinInfo=!pinInfo;b3();return}
  const s=T.closest('[data-s277]');if(s){e.preventDefault();e.stopPropagation();if(OPEN.has('c1'))OPEN.delete('c1');else OPEN.add('c1');c1();return}
  const g=T.closest('[data-g174t$="|b277"]');if(g){const k=g.dataset.g174t;setTimeout(()=>{if(g.getAttribute('aria-expanded')==='true')OPEN.add(k);else OPEN.delete(k)},0)}
},true);
addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.id==='btLbl'){e.preventDefault();e.target.click()}});
deco277();
})();
