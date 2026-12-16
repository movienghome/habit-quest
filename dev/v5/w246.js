/* ---- v13.189 (12/16 사용자 스크린샷): ① 홈 '오늘 한 일'에서 [어제]·[그저께]·📅 다른 날을 봐도 맨 위에 '↩ 어제 일 적음' 줄(오늘 적은 소급 기록)이 똑같이 떠 있던 오류 —
   w142가 홈 보기 날짜를 `ui.hl142`로 따로 들고 `ui.off`는 끝나면 0으로 되돌려서 w217 `paint217`이 '오늘 보는 중'으로 착각했음 → w217에서 홈 칸은 `ui.hl142>0`이면 안 그림(w217 직접).
   ② 칩 밑 `▸ HP 65 · 🌙 취침…` 줄(`details.wy146`)을 다른 칸과 구분: 은은한 바탕 상자 + 왼쪽 굵은 띠 + 아래 간격. 색만이 아니라 상자 테두리·글자 굵기로도 구분. ---- */
(function(){
const st=document.createElement('style');
st.textContent='details.wy146{margin:8px 0 10px;padding:3px 8px;background:var(--panel2);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:10px}'+
  'details.wy146>summary{font-weight:600;padding:4px 2px}'+
  'details.wy146[open]{padding-bottom:6px}'+
  'details.wy146[open]>summary{border-bottom:1px dashed var(--line);margin-bottom:4px}';
document.head.appendChild(st);
})();
