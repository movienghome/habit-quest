/* ================= v13.69 (w185): 식사 블록 간소화 · 빈 시간에서 식사 추가 · 아침·간식 그날만 켜기 · 자주 먹는 메뉴 (사용자 12/4) =================
   ① 시간표 식사 블록 글자 = 이모지만(🥐 🍱 🍪 🍱 — 시간대로 아침·점심·간식·저녁이 보이니까) + 메뉴를 적었으면 📝 하나. 마우스를 올리면 '점심 · 메뉴', 누르면 원래 끼니 창(메뉴 보기·고치기).
      → 저장된 제목(t.title)은 그대로 두고 그려진 `.blk .bt` 글자만 바꿈(다른 화면 글자는 안 바뀜).
   ② 캘린더 빈 시간 팝업(calAddSheet) 칩 줄 끝에 `🍽 식사 ▾` → 끼니 고르기 → 메뉴 창(자주 먹는 메뉴 칩) → 추가. 그날 그 끼니가 있으면 이 시간으로 옮김.
   ③ 아침·간식 그날만 켜기 = `C.meal80.dy[날짜][b|s]=1`(w80 `slOn80(s,c,날짜)` — 그날 메뉴를 적어도 켜짐). 식단표 날짜 밑 `＋🥐 ＋🍪`.
   ④ 자주 먹는 메뉴 = 식단표에 적은 모든 메뉴를 `/ , ·`로 나눠 센 순(같으면 최근). 끼니 창·식사 추가 창에 칩, 식단표 칸엔 목록(datalist). */
(function(){
const SPL=/\s*[\/,·]\s*/;
function favs(n){const c=ml80cfg(),cnt={},last={};
  Object.keys(c.menu).sort().forEach(k=>{const m=c.menu[k]||{};Object.keys(m).forEach(s=>String(m[s]||'').split(SPL).map(x=>x.trim()).filter(Boolean).forEach(x=>{cnt[x]=(cnt[x]||0)+1;last[x]=k}))});
  return Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]||(last[b]>last[a]?1:last[b]<last[a]?-1:0)).slice(0,n||12)}
window.favs185=favs;
window.dl185=function(){return `<datalist id="m185dl">${favs(40).map(x=>`<option value="${esc(x)}">`).join('')}</datalist>`};
const parts=v=>String(v||'').split(SPL).map(x=>x.trim()).filter(Boolean);
function chips(cur){const have=parts(cur),f=favs(10);if(!f.length)return '';
  return `<div class="m185f" aria-label="자주 먹는 메뉴">${f.map(x=>{const on=have.includes(x);return `<button type="button" class="${on?'on':''}" data-m185f="${esc(x)}" aria-pressed="${on}">${on?'✓ ':''}${esc(x)}</button>`}).join('')}</div>`}
function toggle(v,x){const a=parts(v),i=a.indexOf(x);if(i>=0)a.splice(i,1);else a.push(x);return a.join(' / ')}
function paint(box,v){if(!box)return;const have=parts(v);box.querySelectorAll('[data-m185f]').forEach(b=>{const on=have.includes(b.dataset.m185f);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.textContent=(on?'✓ ':'')+b.dataset.m185f})}

/* ---- ① 블록 글자: 이모지만 + 📝 ---- */
const RX=/^(✓\s*)?(🥐|🍱|🍪)\s(아침|점심|간식|저녁)(?:\s·\s(.*))?$/u;
function deco(){document.querySelectorAll('.blk .bt:not([data-m185])').forEach(bt=>{const m=RX.exec((bt.textContent||'').trim());if(!m)return;
  const blk=bt.closest('.blk'),id=blk&&blk.dataset.ctask,t=id&&TASKS[id];
  if(id&&!(t&&t.ml80))return;   // 식사 블록이 아닌 할 일 이름이 우연히 같으면 그대로
  bt.dataset.m185=1;bt.textContent=(m[1]||'')+m[2];
  if(m[4]){bt.insertAdjacentHTML('beforeend','<span class="m185n" aria-label="메뉴 있음"> 📝</span>')}
  if(blk)blk.title=m[3]+(m[4]?' · '+m[4]:' (메뉴 없음)')+' — 눌러서 보기'})}
window.deco185=deco;
{const p=renderCal;renderCal=function(){const r=p.apply(this,arguments);try{deco()}catch(e){console.error(e)}return r}}
{const p=render;render=function(){const r=p.apply(this,arguments);try{deco()}catch(e){console.error(e)}return r}}

/* ---- ④ 끼니 창(블록 누르기)에 자주 먹는 메뉴 칩 ---- */
{const p=mealItem80;mealItem80=function(t){const r=p.apply(this,arguments);try{const i=$('m80mi'),l=i&&i.closest('label');if(l&&!document.querySelector('#sheetC .m185f'))l.insertAdjacentHTML('afterend',chips(i.value))}catch(e){console.error(e)}return r}}

/* ---- ② 빈 시간 팝업: 🍽 식사 칩 ---- */
function ctx(){const c=sheetCtx||{};return c.cal57||null}
function canMeal(x){return !!(x&&C.meal80&&+C.meal80.on&&x.k>=midKey68())}
function addChip(){const x=ctx(),o=$('c132p');if(!o||!canMeal(x)||o.querySelector('[data-ch185]'))return;
  o.insertAdjacentHTML('beforeend','<button type="button" class="ch179" data-ch185="1" aria-haspopup="menu">🍽 식사 ▾</button>')}
calAddSheet=(function(prev){return function(){const r=prev.apply(this,arguments);try{addChip()}catch(e){console.error(e)}return r}})(calAddSheet);
addEventListener('input',e=>{const x=ctx();if(!x||!e.target||e.target.id!=='cal57Add')return;setTimeout(addChip,0)},true);
{const p=calAdd132;calAdd132=function(){const r=p.apply(this,arguments);setTimeout(()=>{try{addChip()}catch(e){}},5);return r}}
function close185(){const d=$('dd185');if(d)d.remove()}
function open185(btn){close185();const x=ctx();if(!x)return;const c=ml80cfg();
  const items=SL80.map(([s,n])=>{const t=TASKS[id80(x.k,s)],has=t&&t.status===0&&t.due===x.k,on=slOn80(s,c,x.k);
    return {s,l:`${SI80[s]} ${n}`,m:has?`${t.time||''}에 있음 → 여기로`:t&&t.status===2?'먹음':on?'':'이날만 켜요'}});
  const d=document.createElement('div');d.id='dd185';d.setAttribute('role','menu');
  d.innerHTML=items.map(it=>`<button type="button" role="menuitem" data-dd185="${it.s}">${esc(it.l)}${it.m?` <small class="muted">${esc(it.m)}</small>`:''}</button>`).join('');
  const r=btn.getBoundingClientRect();d.style.cssText=`position:fixed;z-index:400;left:${Math.round(Math.max(8,Math.min(r.left,innerWidth-228)))}px;top:${Math.round(r.bottom+4)}px;min-width:180px;max-width:220px;background:var(--panel);border:1px solid var(--line);border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.2);padding:4px;display:flex;flex-direction:column`;
  document.body.appendChild(d);if(r.bottom+4+d.offsetHeight>innerHeight-8)d.style.top=Math.max(8,Math.round(r.top-4-d.offsetHeight))+'px'}

/* 식사 추가 창 */
function sheet185(k,m,dur,s,v){const c=ml80cfg(),t=TASKS[id80(k,s)];
  if(v==null)v=menuOf80(k,s);
  sheetCtx={m185:{k,m,dur,s}};
  openSheet(`<div class="sh"><h3>${SI80[s]} ${SN80[s]} · ${esc(fmtD(k))} · ${hm(m)}–${hm(m+dur)}</h3><button class="x" data-sheet="close" aria-label="닫기">×</button></div>
    <form class="tadd" data-m185add="1"><div class="in"><input id="m185in" maxlength="60" value="${esc(v)}" placeholder="메뉴 (비워도 돼요) · 아래에서 골라도 돼요" enterkeyhint="done" autocomplete="off"><button class="btn sm" type="submit">${t&&t.status===0&&t.due===k?'옮기기':'추가'}</button></div></form>
    ${chips(v)}
    <div class="row small" style="gap:6px">걸리는 시간 ${[15,30,40,60].map(n=>`<button type="button" class="chipbtn" data-m185d="${n}" aria-pressed="${dur===n}">${durTxt(n)}</button>`).join('')}<button type="button" class="chipbtn" data-m185back="1" style="margin-left:auto">‹ 할 일로</button></div>`);
  setTimeout(()=>{const i=$('m185in');if(i&&matchMedia('(pointer:fine)').matches)i.focus()},60)}
window.sheet185=sheet185;
function doAdd(){const x=(sheetCtx||{}).m185;if(!x)return;const c=ml80cfg(),id=id80(x.k,x.s),i=$('m185in'),v=i?i.value:'';
  if(x.s==='b'||x.s==='s'){c.dy[x.k]=c.dy[x.k]||{};c.dy[x.k][x.s]=1}
  c.no=c.no.filter(z=>z!==id);
  setMenu80(x.k,x.s,v);   // save('config') 포함
  let t=TASKS[id],mv=!!(t&&t.status===0);AUTO80=1;
  try{if(t){t.time=hm(x.m);t.dur=x.dur;t.due=x.k;if(t.status!==0){t.status=0;delete t.doneAt}t.title=title80(x.s,x.k);saveTask(t)}
    else{t=newTask({title:title80(x.s,x.k),due:x.k,time:hm(x.m),dur:x.dur});t.id=id;t.ml80=1;t.ms80=x.s;t.md80=x.k;t.mt80=c[x.s].t;t.dupok65=1;saveTask(t)}}
  finally{AUTO80=0}
  closeSheet();try{mealEnsure80()}catch(e){}render();
  toast(`${SI80[x.s]} ${SN80[x.s]} · ${dueLabel(x.k)} ${hm(x.m)} ${mv?'으로 옮겼어요':'추가'}`)}
window.doAdd185=doAdd;

addEventListener('click',e=>{const T=e.target;if(!T||!T.closest)return;let b;
  if((b=T.closest('[data-ch185]'))){e.preventDefault();e.stopImmediatePropagation();if($('dd185')){close185();return}open185(b);return}
  if((b=T.closest('[data-dd185]'))){e.preventDefault();e.stopImmediatePropagation();const x=ctx(),s=b.dataset.dd185;close185();if(!x)return;
    const c=ml80cfg(),slot=+((C.ui.cal||{}).slot)||30,dur=x.dur!==slot?x.dur:(+c[s].m||30);sheet185(x.k,x.m,dur,s);return}
  if($('dd185')&&!T.closest('#dd185'))close185();
  if((b=T.closest('[data-m185f]'))){e.preventDefault();e.stopPropagation();const f=b.dataset.m185f;
    const ai=$('m185in');if(ai&&(sheetCtx||{}).m185){ai.value=toggle(ai.value,f);paint(b.closest('.m185f'),ai.value);return}
    const mi=$('m80mi');if(mi){mi.value=toggle(mi.value,f);paint(b.closest('.m185f'),mi.value);mi.dispatchEvent(new Event('change',{bubbles:true}));return}
    return}
  if((b=T.closest('[data-m185d]'))){e.preventDefault();e.stopPropagation();const x=(sheetCtx||{}).m185;if(!x)return;const i=$('m185in');sheet185(x.k,x.m,+b.dataset.m185d,x.s,i?i.value:'');return}
  if((b=T.closest('[data-m185back]'))){e.preventDefault();e.stopPropagation();const x=(sheetCtx||{}).m185;if(!x)return;calAddSheet(x.k,x.m,x.dur);return}
  if((b=T.closest('[data-m185on]'))){e.preventDefault();e.stopPropagation();const [k,s]=b.dataset.m185on.split('|'),c=ml80cfg();
    c.dy[k]=c.dy[k]||{};c.dy[k][s]=1;c.no=c.no.filter(z=>z!==id80(k,s));save('config');mealEnsure80();render();mealSheet80((sheetCtx||{}).m80);
    setTimeout(()=>{const i=document.querySelector(`#sheetC [data-m80="${k}|${s}"]`);if(i)i.focus()},80);
    toast(`${SI80[s]} ${dayName68(k)}만 ${SN80[s]}을 넣었어요`);return}
},true);
addEventListener('submit',e=>{const f=e.target;if(!f||!f.dataset||!f.dataset.m185add)return;e.preventDefault();e.stopPropagation();doAdd()},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('dd185')){e.preventDefault();e.stopImmediatePropagation();close185()}},true);
closeSheet=(function(prev){return function(){close185();return prev.apply(this,arguments)}})(closeSheet);

/* 그날만 켠 표시는 사흘 지나면 치움(설정 문서가 자라지 않게) */
{const p=mealEnsure80;mealEnsure80=function(){const r=p.apply(this,arguments);try{const c=C.meal80;if(c&&c.dy){const old=addDays(midKey68(),-3);let ch=0;Object.keys(c.dy).forEach(k=>{if(k<old){delete c.dy[k];ch=1}});if(ch)save('config')}}catch(e){}return r}}
})();
