/* ---- v13.58 (w171.js): 🍽 식사 세부 단계 (사용자 12/3 "단계·점수는 알아서") ----
   기존 3칸(채소·나쁜 식사 횟수·단백질)은 그대로. 세부 기록용 카드 3개를 딱 한 번만 더해 줌(C.ml171 표시 · 지워도 다시 안 생김):
   🍚 적당한 일반식 0점(기록만) · 🍛 많이 먹은 일반식 −3 · 🛵 배달·술 −8 (모두 몸 영역·횟수형). HP 계산식은 안 바꿈 — 카드 점수만 이름대로 들어가요.
   홈 식사 칸에서는 세 줄을 접힌 "세부" 한 줄로 묶어 공간을 안 씀(펼침은 이 화면 동안만 기억). */
(function(){
const TIER=[{id:'ml171a',name:'적당한 일반식',kind:'counter',points:0,max:3,area:'body'},{id:'ml171b',name:'많이 먹은 일반식',kind:'counter',points:-3,max:9,area:'body'},{id:'ml171c',name:'배달·술',kind:'counter',points:-8,max:9,area:'body'}];
const ids=TIER.map(t=>t.id);let OPEN=false;
function seed(){if(!C||!Array.isArray(C.food)||C.ml171)return;
  TIER.forEach(t=>{if(!C.food.some(f=>f.id===t.id))C.food.push(Object.assign({},t,{area:C.areas.some(a=>a.id==='body')?'body':(C.areas[0]||{}).id}))});
  C.ml171=1;try{save('config')}catch(e){console.error(e)}}
window.mealHtml171=function(day,rows){seed();const a=rows(day,C.food.filter(f=>!ids.includes(f.id))),T=C.food.filter(f=>ids.includes(f.id));if(!T.length)return a;
  const b=rows(day,T),n=ids.map(id=>+((day.food||{})[id]||0)),tot=n.reduce((x,y)=>x+y,0);
  return a+`<details class="ml171"${OPEN?' open':''}><summary>🍽 식사 세부 <small class="muted">적당·많이·배달/술${tot?' · 오늘 '+n.map((v,i)=>v?['🍚','🍛','🛵'][i]+v:'').filter(Boolean).join(' '):''}</small></summary>${b}</details>`};
document.addEventListener('toggle',e=>{if(e.target&&e.target.classList&&e.target.classList.contains('ml171'))OPEN=e.target.open},true);
})();
