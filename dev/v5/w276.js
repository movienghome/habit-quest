/* v13.241 (w276): 전반 검토 A 묶음 — 화면 오류 바로잡기(설계·점수 그대로)
   A1·A2·A3·A4·A7은 v276.css(+ w192 `wg276e` 한 단어), A6은 v5z·w133 글자 직접.
   A5 더보기 → 게임 방법: 글이 v8.4(11월 중순)에서 멈춰 지금 없는 기능을 안내하던 것 → renderGuide 뒤 DOM 글자만 고침.
     · 버전 소식 접이(🆕 v5.4~v8.4 '지금 버전/지난 버전', v5.3) 지움 — 소식은 CHANGELOG에 있음
     · 아침 에너지(v10.2에서 없앰)·기록 탭 맨 아래 ＋(v13.83에서 영역 제목 옆 ＋로)·HP 합 규칙(v13.62부터 몸·마음 평균)·틱틱 가져오기(v13.241 삭제) 문구
   renderGuide는 base44 하나(감싼 곳 없음) — 글을 또 고치려면 여기 FIX에 한 줄. */
(function(){
const VER=/^\s*(🆕\s*)?v\d+\.\d+\b/;
function fixGuide276(){
  const G=document.getElementById('guideBody');if(!G||G.dataset.g276===G.innerHTML.length+'')return;
  // ① 버전 소식 접이 지우기(요약 첫머리가 'v6.9 ·'처럼 버전, 또는 꼬리 글이 '지금 버전/지난 버전/v5.x')
  G.querySelectorAll('details.acc').forEach(d=>{const sm=d.querySelector('summary');if(!sm)return;const sub=(sm.querySelector('.sub')||{}).textContent||'';
    const head=sm.textContent.replace(sub,'');if(VER.test(head)||/^(지금 버전|지난 버전|v\d+\.\d+)$/.test(sub.trim()))d.remove()});
  // ② 한눈에 보기 HP 칸
  G.querySelectorAll('.flow .res').forEach(r=>{const t=r.querySelector('.t');if(!t||!/HP/.test(t.textContent))return;const s=r.querySelector('.tiny.muted');
    if(s)s.textContent=`몸·마음 막대 평균 · 매일 ${C.dayStart}시 새 하루`});
  // ③ 하루 이렇게 놀아요
  G.querySelectorAll('ol.steps li').forEach(li=>{const x=li.textContent;
    if(/아침 에너지/.test(x))li.innerHTML='<span><b>아침:</b> 홈 위 <b>😴 어젯밤 잠?</b> 칩으로 잠을 적어요. 잠·술이 오늘 몸 막대의 최대를 정해요.</span>';
    else if(/^틈틈이/.test(x.trim()))li.innerHTML='<span><b>틈틈이:</b> 기록하기 탭에서 한 카드의 <b>왼쪽 네모</b>를 눌러요. 영역 제목 옆 <b>＋</b>로 바로 추가하고, 이름을 누르면 설명·편집이에요. 용기 낸 일이 있으면 ⚔ 용기부터.</span>'});
  // ④ 자세한 규칙 — 컨디션(HP)
  const fl=document.querySelector('#g-flow .bd');
  if(fl&&!fl.dataset.g276){fl.dataset.g276=1;fl.innerHTML=`<ul>
    <li><b>HP = 🔋 컨디션 영역(몸·마음) 막대 값의 평균</b>이에요. 📈 진척(작품·성장)·💰 경제·🧺 생활 영역은 HP와 따로 봐요.</li>
    <li>막대마다 하루 시작값에서 출발해 그 영역 기록·식사·방치 경보를 더하고 0~100으로 잘라요. 매일 ${C.dayStart}시에 새 하루가 시작되고, 어제 몸 상태 일부가 이어져요.</li>
    <li>몸은 어젯밤 <b>잠·술</b>로 그날 <b>몸 최대</b>가 정해져요. 늦게 자거나 술을 마신 날은 몸 막대가 그 위로 못 올라가요.</li>
    <li>영역끼리는 서로 메꿔지지 않아요. 운동을 많이 해도 과음의 몸 페널티는 그대로예요.</li>
    <li>아바타 표정: 75↑ 활기, 55↑ 괜찮음, 35↑ 지침, 그 아래 바닥. 홈 HP 숫자를 누르면 오늘 계산을 자세히 볼 수 있어요.</li>
    <li>"지금 하면 좋은 것"은 방치 경보, 이번 주 용기, 남은 일퀘, 가장 낮은 영역을 보고 골라줘요.</li></ul>`}
  // ⑤ 낱말 고치기(틱틱·옛 화면 이름)
  const sub=(id,txt)=>{const e=document.querySelector('#'+id+' summary .sub');if(e)e.textContent=txt};
  sub('g-tasks','목록·반복·캘린더');sub('g-keys','키보드로 빠르게');
  const FIX=[[/할 일<\/b> 탭은 틱틱처럼 써요:/,'할 일</b> 탭:'],[/\s*틱틱 기록은 더보기 → 틱틱에서 가져오기\.?/,''],
    [/＋기록 탭 위에서 어제·그저께를 고르면/,'기록하기 탭 맨 위에서 어제·그저께·📅 날짜를 고르면'],[/기록 탭에 늘 있어요/,'기록하기 탭에 늘 있어요'],
    [/월·주·3일·일정 보기/,'하루·2일·3일·주·월·목록 보기']];
  G.querySelectorAll('details.acc .bd li').forEach(li=>{let h=li.innerHTML,h0=h;FIX.forEach(([a,b])=>{h=h.replace(a,b)});if(h!==h0){if(!h.replace(/<[^>]+>/g,'').trim())li.remove();else li.innerHTML=h}});
  G.dataset.g276=G.innerHTML.length+'';
}
window.fixGuide276=fixGuide276;
{const _g=renderGuide;renderGuide=function(){const r=_g.apply(this,arguments);try{fixGuide276()}catch(e){console.error(e)}return r}}
try{fixGuide276()}catch(e){}
})();
