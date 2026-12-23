/* ================= v13.236 (w273): 루틴 입구 통일 R4 (사용자 12/23 시안 승인 '둘 다') =================
   ① 건너뛰기: 루틴 카드엔 머리줄 `⏭ 오늘 건너뛰기`(w108) 하나만(w105의 📅 언제 줄 단추 삭제) · 실행 화면 '그만' 창 단추 이름도 같은 `⏭ 오늘 건너뛰기`(w108 직접). 동작은 모두 skipToday61 그대로.
   ② 프리셋 고르기: 목록 줄 `⏱ 🌿 일반 · 3단계 ▾`(data-pc117)가 큰 시트(`pickSheet117`) 대신, 카드·체크 창·실행 화면과 같은 칩 줄(`barRow119` · `data-pk117`)을 줄 아래 작은 팝오버(`.pop273`)로. 고르면 닫힘.
      `pickSheet117`를 다시 선언(마지막 선언이 이김) — 다른 곳에서 부르는 길도 같이 바뀜. 시험 t363. */
var POP273=null,T273=0;
function close273(){if(POP273){POP273.remove();POP273=null}}
pickSheet117=function(rid,d){
  const r=(C.routines||[]).find(x=>x.id===rid);if(!r)return;close273();
  const btn=document.querySelector(`[data-pc117="${rid}|${d}"]`);
  const p=document.createElement('div');p.className='pop273';p.setAttribute('role','group');p.setAttribute('aria-label','루틴 상황');
  p.innerHTML=barRow119(r,d,lbl117(d))+`<button type="button" class="chipbtn ed273" data-ed117="${esc(r.id)}" aria-label="프리셋 편집·추가">✎ 편집</button>`;
  document.body.appendChild(p);POP273=p;T273=Date.now();
  const vw=innerWidth,vh=innerHeight,w=Math.min(p.offsetWidth||320,vw-16),h=p.offsetHeight;
  let x=8,y=vh/2;
  if(btn){const b=btn.getBoundingClientRect();x=Math.max(8,Math.min(b.left,vw-w-8));y=b.bottom+6;if(y+h>vh-70)y=Math.max(8,b.top-h-6)}
  p.style.left=x+'px';p.style.top=y+'px';p.style.maxWidth=(vw-16)+'px'};
addEventListener('click',e=>{if(!POP273)return;if(e.target.closest('[data-pk117],[data-ed117]')){setTimeout(close273,0);return}
  if(!e.target.closest('.pop273')&&!e.target.closest('[data-pc117]'))close273()},true);
addEventListener('keydown',e=>{if(e.key==='Escape')close273()});
addEventListener('scroll',e=>{if(Date.now()-T273>500)close273()},true);
