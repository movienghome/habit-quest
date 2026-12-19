/* ---- v13.215 (w262.js): 홈 🍽 식사 · 몸무게 칸 맨 밑 `🗓 내일 식단` 접힘 줄 ----
   내일 끼니(켜진 것만)의 메뉴를 한눈에 보고, 줄을 누르면 그 끼니 메뉴 창(이미 시간표에 블록이 있으면 끼니 하나 창 `mealItem80`, 없으면 식사 추가 창 `sheet188`)이 열려 메뉴를 고름.
   저장은 캘린더 식단표와 같은 `C.meal80.menu[날짜][끼니]`(setMenu80) — 새 저장 없음. 펼침 기억은 기기별 localStorage `hq-tm262`(기본 접힘). 몸무게는 내일 것을 미리 적을 일이 없어 이 줄에 안 넣음. */
(function(){
const LS='hq-tm262',tom=()=>addDays(midKey68(),1);
const isOpen=()=>{try{return localStorage.getItem(LS)==='1'}catch(e){return false}};
const setOpen=v=>{try{localStorage.setItem(LS,v?'1':'0')}catch(e){}};
function slots(k){const c=ml80cfg();return SL80.map(([s,n])=>({s,n,on:slOn80(s,c,k),m:menuOf80(k,s)}))}
function html(k){const L=slots(k),on=L.filter(x=>x.on),off=L.filter(x=>!x.on),have=on.filter(x=>x.m).length,o=isOpen();
  const sum=!on.length?'':have===on.length?`${have}/${on.length} 정함`:have?`${have}/${on.length} 정함`:'아직 안 정함';
  const head=`<button type="button" class="tmh262" data-tm262="tog" aria-expanded="${o}" title="내일 끼니 메뉴 미리 정하기">🗓 내일 식단 <span class="tmn262">${esc(dayName68(k))}${sum?' · '+sum:''}</span><span class="tmc262" aria-hidden="true">${o?'▾':'▸'}</span></button>`;
  if(!o)return head;
  return head+`<div class="tmb262">${on.map(x=>`<button type="button" class="tmr262${x.m?' has':''}" data-tm262="edit" data-s="${x.s}" aria-label="내일 ${x.n} 메뉴 ${x.m?esc(x.m):'정하기'}"><span class="tmk262">${SI80[x.s]} ${x.n}</span><span class="tmm262">${x.m?esc(x.m):'＋ 메뉴 정하기'}</span></button>`).join('')}
    <div class="tmf262">${off.map(x=>`<button type="button" class="chipbtn" data-tm262="edit" data-s="${x.s}" title="${x.n}을 내일만 넣기">＋ ${SI80[x.s]} ${x.n}</button>`).join('')}<button type="button" class="chipbtn" data-tm262="table" title="이번 주 식단표 열기">🍱 식단표</button></div></div>`}
function deco(){const box=document.getElementById('meal141');if(!box||!box.parentElement)return;const k=tom(),sig=k+'|'+isOpen()+'|'+JSON.stringify((ml80cfg().menu||{})[k]||{})+'|'+JSON.stringify(((ml80cfg().dy||{})[k])||{});
  let el=box.parentElement.querySelector('.tm262');
  if(!el){el=document.createElement('div');el.className='tm262';box.insertAdjacentElement('afterend',el)}
  if(el.dataset.sig===sig)return;el.dataset.sig=sig;el.innerHTML=html(k)}
renderHome=(function(prev){return function(){const r=prev.apply(this,arguments);try{deco()}catch(e){console.error(e)}return r}})(renderHome);
function edit(k,s){const c=ml80cfg(),t=TASKS[id80(k,s)];
  if(t&&t.ml80&&t.status===0&&t.due===k){mealItem80(t);return}
  const m=hm80(c[s].t),dur=+c[s].m||30;sheet188(k,m==null?720:m,dur,s,null,false)}
addEventListener('click',e=>{const T=e.target,b=T&&T.closest&&T.closest('[data-tm262]');if(!b)return;
  e.preventDefault();e.stopPropagation();const w=b.dataset.tm262,k=tom();
  if(w==='tog'){setOpen(!isOpen());deco();return}
  if(w==='edit'){edit(k,b.dataset.s);return}
  if(w==='table'){mealSheet80(k)}},true);
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['🗓 내일 식단','홈 → 🍽 식사 · 몸무게 칸 맨 밑 `🗓 내일 식단` 줄 → 눌러 펼치기','내일 끼니(점심·저녁, 켜 둔 아침·간식)의 메뉴를 보고, 줄을 눌러 메뉴를 고르거나 `＋ 아침`·`＋ 간식`으로 내일만 넣어요. 캘린더 식단표·시간표 식사 블록과 같은 메뉴예요.']])}})(F67);
})();
