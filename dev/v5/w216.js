/* v13.117 (w216 + w192 직접): ⚖ 몸 화면 그래프가 열 때 '일부만 그렸다가 전체로 바뀌던' 버벅임 막기.
   원인(사용자 12/10): 열 때 `days` 듣는 칸이 먼저 기기 사본(fromCache)에서 일부(최근 며칠)만 보내고 서버 확인이 뒤따라 옛 날을 채움
   → 그 사이 몸무게 추세(`wChart`)·네 칸 숫자(`wStats`)·📈 먹기·잠·움직임(`tr192`)이 부분 데이터로 먼저 그려졌음(11/11~11/26 빈 그래프, '처음 대비 -0.5kg' → '-2.3kg').
   → 서버 확인 전(최대 8.5초)엔 세 칸을 숨기고(자리는 그대로) '기록 불러오는 중…'만 보이게, 확인이 오면(또는 오프라인이라 8.5초가 지나면) 한 번에 그림. */
(function(){
const T0=Date.now(),IDS=['wChart','wStats','tr192'];let iv=0;
const partial=()=>{try{if(mode!=='db')return false}catch(e){return false}
  const H=window.HQSYNC;if(H&&H.days&&H.days.c===false)return false;
  return Date.now()-T0<8500};
window.daysPartial216=partial;
function mark(){const p=partial();IDS.forEach(id=>{const el=$(id);if(el)el.classList.toggle('pend216',p)});
  if(p&&!iv)iv=setInterval(()=>{if(partial())return;clearInterval(iv);iv=0;try{renderBody()}catch(e){}try{renderBody67()}catch(e){}},250)}
renderBody=(function(prev){return function(){const r=prev.apply(this,arguments);try{mark()}catch(e){console.error(e)}return r}})(renderBody);
renderBody67=(function(prev){return function(){const r=prev.apply(this,arguments);try{mark()}catch(e){console.error(e)}return r}})(renderBody67);
})();
