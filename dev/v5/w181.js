/* ================= v13.65 (12/4 밤 사용자 답) =================
   ① 홈 전투 카드 HP 숫자 옆 한 글자 칩(`.dc181`): ▼ 나쁜 날(`badDay`) · △ 흠 있는 날(`skip176`, ▼는 있지만 사소) · ▲ 좋은 날(오늘 기록이 있고 ▼ 없음).
     기록이 아직 없으면 칩 없음. 색이 아니라 모양(▲△▼ + 나쁜 날은 점선 테두리)으로 구분. 누르면 `data-info="hp"` — 지금의 HP 창이 열림(새 줄 없음).
   ③ 설명 글 ⓘ 접기: 편집·게임 방법 화면을 뺀 화면의 `.panel` 안 `p.help`(+`#jarHint`)를 숨기고 제목(h2) 끝 ⓘ(`.ib181`)로 연다.
     한 패널의 설명 문장은 한 덩어리로 같이 열림(열림 상태는 세션 `IB181` — 저장 안 함). 설명이 비어 있으면 ⓘ도 없음.
     시트·팝업·`details` 안의 설명은 이미 접혀 있으니 건드리지 않음. 새 설명 글은 `p.help`로 쓰면 자동으로 접힘. */
(function(){
const IB=window.IB181=window.IB181||{};
const SKIPV='[data-view="edit"],[data-view="guide"]';

/* ---- ① 좋은 날 / 나쁜 날 칩 ---- */
function dayKind181(k){try{const d=DAYS[k];if(!d||!(d.entries||[]).length)return null;
  if(badDay(k))return 'bad';if(typeof skip176==='function'&&skip176(k))return 'flaw';
  if((d.entries||[]).some(e=>e&&e.kind==='act'&&e.type==='bad'))return 'bad';   // 옛 규칙 날·기준 전
  return 'good'}catch(e){return null}}
const KIND={good:['▲','좋은 날'],flaw:['△','흠 있는 날'],bad:['▼','나쁜 날']};
function decoDay(){try{const row=document.querySelector('.ml90');if(!row)return;
  const k=(typeof gk76==='function')?gk76():today(),kd=dayKind181(k),cur=row.querySelector('.dc181');
  if(!kd){if(cur)cur.remove();return}
  const g=KIND[kd],want=kd+'|'+g[0];
  if(cur&&cur.dataset.k181===want)return;
  const el=cur||document.createElement('span');
  el.className='dc181 '+kd;el.dataset.k181=want;el.dataset.info='hp';el.setAttribute('role','button');el.tabIndex=0;
  el.title='오늘은 '+g[1]+' — 눌러서 HP 창 보기';el.setAttribute('aria-label','오늘은 '+g[1]+'. 눌러서 HP 창 열기');el.textContent=g[0];
  if(!cur){const hp=row.querySelector('[data-info="hp"]');if(hp)hp.after(el);else row.prepend(el)}}catch(e){console.error(e)}}
addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.matches&&e.target.matches('.dc181')){e.preventDefault();e.target.click()}},true);

/* ---- ③ 설명 글 ⓘ 접기 ---- */
function titleOf(panel){return panel.querySelector(':scope > .ptitle h2')||panel.querySelector(':scope > h2')||panel.querySelector(':scope > .ptitle')}
function keyOf(panel){const v=panel.closest('section.view'),t=titleOf(panel);
  return ((v&&v.dataset.view)||'?')+'|'+((t&&t.textContent)||'').replace(/ⓘ|\s+/g,' ').trim()}
function helpsOf(panel){return [...panel.querySelectorAll('p.help,#jarHint')].filter(p=>p.closest('.panel')===panel&&!p.closest('details,.sheet,#pop,.pop'))}
function decoHelp(){try{
  document.querySelectorAll('section.view:not([hidden]) .panel').forEach(panel=>{
    if(panel.closest(SKIPV)||panel.closest('.sheet,#pop,.pop'))return;
    const hs=helpsOf(panel);hs.forEach(p=>p.classList.add('ib181h'));
    const has=hs.some(p=>(p.textContent||'').trim());
    let b=panel.querySelector(':scope .ib181');
    if(b&&b.closest('.panel')!==panel)b=null;
    if(!hs.length||!has){if(b)b.hidden=true;panel.classList.remove('ib181on');return}
    const t=titleOf(panel);if(!t)return;
    const key=keyOf(panel);
    if(!b){b=document.createElement('button');b.type='button';b.className='ib181';b.textContent='ⓘ';
      b.title='설명 보기';b.setAttribute('aria-label','설명 보기');b.setAttribute('aria-expanded','false');
      (t.tagName==='H2'||t.tagName==='H3'?t:t).appendChild(b)}
    b.hidden=false;b.dataset.k=key;
    const on=!!IB[key];panel.classList.toggle('ib181on',on);b.setAttribute('aria-expanded',on?'true':'false')})}catch(e){console.error(e)}}
addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('.ib181');if(!b)return;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  const panel=b.closest('.panel');if(!panel)return;const key=b.dataset.k||keyOf(panel);
  IB[key]=!IB[key];panel.classList.toggle('ib181on',!!IB[key]);b.setAttribute('aria-expanded',IB[key]?'true':'false')},true);

/* ---- 다시 그려질 때마다 ---- */
function all(){decoDay();decoHelp()}
let q=0;const kick=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;all()})};
try{new MutationObserver(kick).observe(document.body,{childList:true,subtree:true,characterData:true})}catch(e){}
addEventListener('hashchange',kick);
setTimeout(all,300);
})();
