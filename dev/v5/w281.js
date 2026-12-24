/* ================= v13.250 (w281): 기록하기 카드 아이콘 + 이름 14px (사용자 12/25 'B안 · 색깔만 다양하면 더 좋겠어') =================
   카드 데이터 `a.ic` = 아이콘 키(24종, 아래 IC281) 또는 이모지 글자. 안 고르면 이름 키워드로 자동 추천(저장 안 함, 못 찾으면 영역 아이콘).
   · 기록하기 카드 행(.act) 체크 옆에 둥근 아이콘 칸 `.ico281`(색은 아이콘마다 다름 — 색만으로 구분하지 않음, 모양이 뜻을 말함). 이름 글자 14px(v281.css).
   · 카드 편집 창(openActionEditor)에 `아이콘` 고르기 칸 — `자동`(=a.ic 지움)·24종·이모지 직접 입력. 표시만 바뀜(점수·기록 그대로). */
(function(){
const IC281={"walk": ["걷기", "#2fa36b", "<path d=\"M5 31c0-3 2-5 5-5h7l4-7 6 4c2 1.5 5 2.5 8 3l4 1c2 .5 3 2 3 4v3H5z\"/><path d=\"M5 37h38\"/><path d=\"M21 19l3 5M17 26l3 3\"/>"], "dumbbell": ["운동", "#ef7a3c", "<rect x=\"9\" y=\"14\" width=\"6\" height=\"20\" rx=\"2\"/><rect x=\"33\" y=\"14\" width=\"6\" height=\"20\" rx=\"2\"/><rect x=\"4\" y=\"19\" width=\"5\" height=\"10\" rx=\"2\"/><rect x=\"39\" y=\"19\" width=\"5\" height=\"10\" rx=\"2\"/><path d=\"M15 24h18\"/>"], "moon": ["잠", "#6a5fd8", "<path d=\"M34 31A15 15 0 1 1 19 8a12 12 0 0 0 15 23z\"/><path d=\"M35 9v6M32 12h6\"/>"], "yoga": ["요가", "#e2679b", "<circle cx=\"24\" cy=\"10\" r=\"4.5\"/><path d=\"M24 16v12\"/><path d=\"M10 22l14-4 14 4\"/><path d=\"M24 28l-9 12M24 28l9 12\"/>"], "shower": ["샤워", "#2a9bd6", "<path d=\"M9 20a15 15 0 0 1 30 0z\"/><path d=\"M16 27v4M24 27v7M32 27v4M20 36v3M28 36v3\"/>"], "scale": ["몸무게", "#9b6bd9", "<rect x=\"7\" y=\"8\" width=\"34\" height=\"32\" rx=\"9\"/><path d=\"M16 23a8 8 0 0 1 16 0z\"/><path d=\"M24 23l3-5\"/>"], "leaf": ["채소", "#4aa84a", "<path d=\"M9 39C9 21 21 9 40 9c0 19-11 30-27 30z\"/><path d=\"M9 39L30 18\"/>"], "book": ["책", "#3e7bd9", "<path d=\"M24 14c-4-3-10-4-17-3v24c7-1 13 0 17 3z\"/><path d=\"M24 14c4-3 10-4 17-3v24c-7-1-13 0-17 3z\"/>"], "pencil": ["글쓰기", "#e6a21f", "<path d=\"M9 39l2-9L31 10l8 8L19 38z\"/><path d=\"M27 14l8 8\"/>"], "lotus": ["명상", "#d868b8", "<path d=\"M24 38c-7-5-9-14 0-24 9 10 7 19 0 24z\"/><path d=\"M24 38c-9 0-16-6-18-15 9 0 16 5 18 15z\"/><path d=\"M24 38c9 0 16-6 18-15-9 0-16 5-18 15z\"/>"], "music": ["음악", "#e5576b", "<path d=\"M18 35V12l21-4v23\"/><circle cx=\"13\" cy=\"35\" r=\"5\"/><circle cx=\"34\" cy=\"31\" r=\"5\"/>"], "film": ["영화", "#5a6b8c", "<rect x=\"6\" y=\"19\" width=\"36\" height=\"21\" rx=\"3\"/><path d=\"M6 19l35-9 1 7-37 7z\"/><path d=\"M17 12l5 4M27 10l5 4\"/>"], "chat": ["대화", "#20a7a0", "<path d=\"M9 10h30a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H25l-8 7v-7H9a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3z\"/><path d=\"M14 18h20M14 24h12\"/>"], "fish": ["어항", "#29a3c9", "<path d=\"M5 24c6-11 20-13 29-2l9-7v18l-9-7C25 37 11 35 5 24z\"/><circle cx=\"16\" cy=\"22\" r=\"1.6\"/>"], "home": ["집", "#c98a4b", "<path d=\"M7 24L24 7l17 17v17H7z\"/><path d=\"M19 41V30h10v11\"/>"], "won": ["돈", "#d99a1c", "<circle cx=\"24\" cy=\"24\" r=\"17\"/><path d=\"M15 17l3.5 14 5.5-10 5.5 10L33 17M13 22.5h22M13 27.5h22\"/>"], "receipt": ["가계부", "#7a8a9c", "<path d=\"M11 6h26v36l-4.3-3-4.4 3-4.3-3-4.4 3-4.3-3-4.3 3z\"/><path d=\"M18 16h12M18 22h12M18 28h8\"/>"], "phone": ["폰", "#ef5b5b", "<rect x=\"13\" y=\"5\" width=\"22\" height=\"38\" rx=\"5\"/><path d=\"M21 37h6\"/><path d=\"M8 40L40 8\"/>"], "drop": ["물", "#3c9be8", "<path d=\"M24 6C16 18 11 24 11 31a13 13 0 0 0 26 0c0-7-5-13-13-25z\"/><path d=\"M18 31a6 6 0 0 0 5 6\"/>"], "pill": ["약", "#e0607e", "<rect x=\"5\" y=\"16\" width=\"38\" height=\"16\" rx=\"8\" transform=\"rotate(-35 24 24)\"/><path d=\"M19 11l10 14\" transform=\"rotate(0)\"/>"], "heart": ["건강", "#e5484d", "<path d=\"M24 41C7 29 5 18 11.5 12.5c5-4 10-1 12.5 3 2.5-4 7.500-7 12.500-3C43 18 41 29 24 41z\"/>"], "sun": ["아침", "#f0a020", "<circle cx=\"24\" cy=\"24\" r=\"8\"/><path d=\"M24 6v5M24 37v5M6 24h5M37 24h5M11 11l3.500 3.500M33.500 33.500L37 37M37 11l-3.500 3.500M14.500 33.500L11 37\"/>"], "cup": ["차·커피", "#a2714a", "<path d=\"M9 17h26v13a9 9 0 0 1-9 9h-8a9 9 0 0 1-9-9z\"/><path d=\"M35 21h3a4.500 4.500 0 0 1 0 9h-3\"/><path d=\"M17 6v5M25 6v5\"/>"], "star": ["별", "#e8b000", "<path d=\"M24 6l5.600 11.500 12.600 1.800-9.100 8.900 2.100 12.600L24 34.700 12.800 40.800l2.100-12.600L5.800 19.300l12.600-1.800z\"/>"]};
const SUG=[[/걷|산책|러닝|런닝|달리기|조깅/,'walk'],[/운동|헬스|근력|웨이트|푸시업|스쿼트|플랭크|벤치/,'dumbbell'],[/스트레칭|요가|필라테스/,'yoga'],[/잠|수면|취침|숙면|낮잠/,'moon'],[/샤워|씻|세수|양치|목욕|머리 감/,'shower'],[/몸무게|체중|체성분/,'scale'],[/채소|샐러드|야채|과일|식단|건강식/,'leaf'],[/일기|글쓰기|작업일지|메모|집필|기록|적기/,'pencil'],[/책|독서|읽기|공부|강의|수업/,'book'],[/명상|호흡|감사|마음챙김/,'lotus'],[/음악|노래|악기|피아노|기타/,'music'],[/영화|영상|시나리오|드라마|시트콤/,'film'],[/영어|회화|스피킹|대화|통화/,'chat'],[/어항|환수|물고기|펫/,'fish'],[/가계부|영수증/,'receipt'],[/절약|저축|무지출|충동|납부|이체|지출|결제|돈/,'won'],[/폰|핸드폰|스마트폰|sns|유튜브|쇼츠|릴스|게임|숏폼|인스타/i,'phone'],[/물 |물마|수분|물$/,'drop'],[/약|영양제|비타민/,'pill'],[/기상|아침|일어나/,'sun'],[/커피|차 |카페|음료/,'cup'],[/청소|정리|빨래|설거지|집|환기|쓰레기/,'home']];
const AREA=[[/몸/,'heart'],[/마음/,'lotus'],[/창작|작품/,'pencil'],[/성장|공부/,'star'],[/생활/,'home'],[/경제|돈/,'won']];
function suggest(a){const n=String(a.name||'');for(const [r,k] of SUG)if(r.test(n))return k;
  const ar=(C.areas||[]).find(x=>x.id===a.area),an=ar?ar.name:'';for(const [r,k] of AREA)if(r.test(an))return k;return 'star'}
const isKey=v=>Object.prototype.hasOwnProperty.call(IC281,v);
function svg(k){const d=IC281[k];return '<svg viewBox="0 0 48 48" aria-hidden="true">'+d[2]+'</svg>'}
function tile(v){if(isKey(v))return '<span class="ico281" aria-hidden="true" style="--c:'+IC281[v][1]+'">'+svg(v)+'</span>';
  return '<span class="ico281 em281" aria-hidden="true">'+esc(String(v))+'</span>'}
function deco(){
  document.querySelectorAll('#actGroups .act[data-info^="act:"],#braveActs .act[data-info^="act:"]').forEach(r=>{
    if(r.querySelector(':scope>.ico281'))return;
    const a=(C.actions||[]).find(x=>x.id===r.dataset.info.slice(4));if(!a)return;
    const chk=r.querySelector(':scope>.chk');if(!chk)return;
    chk.insertAdjacentHTML('afterend',tile(a.ic||suggest(a)));r.classList.add('hi281')})}
renderLog=(function(prev){return function(){const r=prev.apply(this,arguments);try{deco()}catch(e){console.error(e)}return r}})(renderLog);
/* ---- 카드 편집 창 아이콘 고르기 ---- */
function picker(a){
  const cur=a.ic||'',eff=cur||suggest(a);
  const b=(k,inner,t)=>'<button type="button" class="pk281" data-ic281="'+k+'" title="'+t+'" aria-label="'+t+'" aria-pressed="'+(cur===k)+'">'+inner+'</button>';
  return '<details class="ic281pk" data-ic281box="1"><summary><span class="cur281">'+tile(eff)+'</span><span>아이콘 <span class="tiny muted lab281">'+(cur?'직접 고름':'자동')+'</span></span></summary><div class="g281">'
    +b('','<span class="auto281">자동</span>','자동 추천')
    +Object.keys(IC281).map(k=>b(k,'<span class="ico281 sm281" style="--c:'+IC281[k][1]+'">'+svg(k)+'</span>',IC281[k][0])).join('')
    +'</div><input class="em281i" data-ic281em="1" maxlength="4" placeholder="또는 이모지 한 개 붙여넣기" value="'+(cur&&!isKey(cur)?esc(cur):'')+'" aria-label="이모지 직접 입력"></details>'}
function ensure(){
  const id=(typeof sheetCtx==='object'&&sheetCtx||{}).aedit;if(!id)return;
  const a=(C.actions||[]).find(x=>x.id===id);if(!a||document.querySelector('[data-ic281box]'))return;
  const n=document.querySelector('[data-ae="name"]'),sh=n&&n.closest('.sh'),at=(sh&&sh.parentElement&&sh.parentElement.querySelector(':scope > .r95,:scope > .ae94id'))||(n&&n.closest('.f2'));
  if(!at)return;at.insertAdjacentHTML(at.matches('.r95,.ae94id')?'afterend':'beforebegin',picker(a))}
let raf=0;new MutationObserver(()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;try{ensure()}catch(e){console.error(e)}})}).observe(document.body,{childList:true,subtree:true});
function setIc(v){const id=(typeof sheetCtx==='object'&&sheetCtx||{}).aedit;const a=(C.actions||[]).find(x=>x.id===id);if(!a)return;
  if(v)a.ic=v;else delete a.ic;save('config');
  document.querySelectorAll('[data-ic281]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.ic281||'')===(a.ic||''))));
  const i=document.querySelector('[data-ic281em]');if(i&&(isKey(v||'')||!v))i.value='';
  const cu=document.querySelector('.cur281');if(cu)cu.innerHTML=tile(a.ic||suggest(a));const lb=document.querySelector('.lab281');if(lb)lb.textContent=a.ic?'직접 고름':'자동'}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ic281]');if(!b)return;e.preventDefault();e.stopPropagation();setIc(b.dataset.ic281)},true);
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.matches||!t.matches('[data-ic281em]'))return;e.stopPropagation();
  const v=t.value.trim();setIc(v);if(v)document.querySelectorAll('[data-ic281]').forEach(b=>b.setAttribute('aria-pressed','false'))},true);
})();
