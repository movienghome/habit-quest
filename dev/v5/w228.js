/* v13.135 (w228): 반복 주기가 있는 할 일·관리에는 주기 안에서 ⚠ 방치 경보를 안 띄움
   (사용자 12/12 "전자레인지 청소(10일마다) ⚠ 9일째, 키보드 청소(매월) ⚠ 27일째가 왜 떴는지 모르겠어")
   원인: ⚠ 경보 날수(`C.watches`)는 카드(집 청소) 하나에 하나뿐인데, 그 카드를 쓰는 모든 청소 할 일이 같은 날수를 씀 →
   카드 기준 7~9일이면 주기가 10일·한 달인 할 일도 '곧 차례인데' 먼저 ⚠가 떴음(아직 차례도 안 됐는데 경보).
   고침: 반복이 있는 할 일은 경보 날수를 max(카드 경보 날수, 반복 주기 일수)로 올리고, 그 날수를 넘겨(=차례가 지나)야만 ⚠.
   주기 일수: 일 i / 주 7i / 월 30i / 년 365i. 반복 없는 할 일은 그대로. */
function cyc228(t){const r=t&&t.rep;if(!r||!r.f)return 0;const i=Math.max(1,+r.i||1);return r.f==='d'?i:r.f==='w'?7*i:r.f==='m'?30*i:r.f==='y'?365*i:0}
alOf131=(function(prev){return function(t,m){const x=prev.apply(this,arguments);
  try{if(!x||!t)return x;const c=cyc228(t);if(!c)return x;const d2=Math.max(+x.d||0,c);
    if(x.s<=d2)return null;return Object.assign({},x,{d:d2,over:true,cyc228:c})}catch(e){console.error(e);return x}}})(alOf131);
alTip131=(function(prev){return function(x){const r=prev.apply(this,arguments);
  return x&&x.cyc228?r+` · 반복 주기(약 ${x.cyc228}일)가 지나도 안 해서 떴어요`:r}})(alTip131);
