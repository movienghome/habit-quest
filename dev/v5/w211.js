/* v13.105 (w211): 열 때 빈 화면을 한 번 더 그리던 것 없앰
   원인: 맨 끝에서 `route();boot();`를 부르는데, route가 먼저 render()를 한 번(할 일·캘린더 탭이면 closeSheet 안에서 또 한 번) 돌렸고,
   boot가 곧바로 기기 사본(snapLoad)을 넣고 다시 render()해서 앞의 그림은 빈 데이터로 그린 헛일이었음(큰 기록이면 한 번에 0.1~0.5초).
   고침: 처음 route 한 번만 render를 건너뜀(boot의 render가 바로 이어서 그림). 화면 전환(hashchange 등)은 그대로. */
{const r0=route;let first=1;route=function(){if(!first)return r0.apply(this,arguments);first=0;const rn=render;render=function(){};try{return r0.apply(this,arguments)}finally{render=rn}}}
