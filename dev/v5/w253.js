/* ---- v13.199 (w253.js): 홈 🍽 식사 · 몸무게 칸 날짜를 메뉴 대신 칩으로 ----
   w159의 `📅 오늘 ▾` 한 칩(눌러야 메뉴가 뜸)을 오늘 한 일 칸(w142)처럼 [오늘][어제][그저께][📅 날짜] 칩 줄로 바꿈.
   저장·동작은 w159 그대로(`ui.md159k`, 저장 안 함·새로고침하면 오늘 / 고르면 홈 오늘 한 일 날짜 `ui.hl142`도 같이). 📌 빠른 기록은 늘 오늘. */
(function(){
const td=()=>dateKey();
function set253(k){ui.md159k=(k&&k<td())?k:null;ui.hl142=window.md159off();render()}
function bar253(){
  const row=document.querySelector('[data-hid="meal141"] .ptitle .row');if(!row)return;
  const old=row.querySelector('[data-md159]');if(old)old.remove();
  const n=window.md159off(),T=td(),far=n>2,date=addDays(T,-n),sig=n+'|'+T;
  let bar=row.querySelector('.md253');
  if(!bar){bar=document.createElement('span');bar.className='md253 daychips';row.insertBefore(bar,row.firstChild)}
  if(bar.dataset.sig===sig)return;bar.dataset.sig=sig;
  bar.innerHTML=[0,1,2].map(o=>`<button type="button" class="chipbtn" data-md253="${o}" aria-pressed="${n===o}" aria-label="식사 몸무게 ${['오늘','어제','그저께'][o]}">${['오늘','어제','그저께'][o]}</button>`).join('')
    +`<label class="chipbtn d69p" aria-pressed="${far}" title="식사·몸무게를 보고 적을 날 고르기">📅 ${far?esc(d69lbl(date)):'날짜'}<input type="date" id="md253d" max="${T}" value="${date}" aria-label="식사 몸무게 날짜 고르기"></label>`}
renderHome=(function(prev){return function(){const r=prev.apply(this,arguments);try{bar253()}catch(e){console.error(e)}return r}})(renderHome);
addEventListener('click',e=>{const t=e.target,b=t&&t.closest&&t.closest('[data-md253]');
  if(b){e.preventDefault();e.stopPropagation();const o=+b.dataset.md253||0;set253(o?addDays(td(),-o):null);return}
  if(t&&t.id==='md253d'){try{t.showPicker&&t.showPicker()}catch(_){}}},true);
addEventListener('change',e=>{const i=e.target;if(!i||i.id!=='md253d')return;e.stopPropagation();const v=i.value;
  if(/^\d{4}-\d\d-\d\d$/.test(v||'')&&v<=td())set253(v<td()?v:null)},true);
F67=(function(prev){return function(){return prev.apply(this,arguments).concat([
  ['📅 식사·몸무게 날짜 칩','홈 → 🍽 식사 · 몸무게 → 제목 줄 `오늘`·`어제`·`그저께`·`📅 날짜` 칩','고른 날의 식사 횟수·몸무게를 보고 적어요(홈 오늘 한 일 날짜도 같이 바뀜). 새로고침하면 오늘로 돌아와요. 📌 빠른 기록은 늘 오늘.']])}})(F67);
})();
