/* v13.82 (w200): 더보기 타일 합치기 + 틱틱 가져오기 칸 없앰
   (사용자 12/6 "화면 전체에 미니멀 — 비슷한 메뉴는 묶고·클릭·화면 이동 줄이기", 시안 A 승인 · "틱틱에서 가져오기는 이제 안 써, 없애도 돼")
   ① 더보기 타일 9개 → 5개: 돌아보기 화면 맨 위 칩(이번 주·유리병·통계·여정·몸 기록)에 이미 같은 곳이 있어서
      유리병·통계·여정·몸 기록 타일을 더보기 격자에서 뺌 — '돌아보기' 타일 설명에 이름을 적음. 표시만(화면·주소 `#jars` 등은 그대로).
      돌아보기 타일이 격자에 없을 땐(하단 막대에 올려 둔 경우) 아무것도 안 뺌.
   ② 더보기 '✅ 틱틱에서 가져오기' 칸 숨김(CSS). 가져오기 코드·`t.hist` 틱틱 완료 횟수 표시는 그대로 둠(지우지 않음). */
(function(){
const MERGED200=['jars','stats','journey','body'];
try{const n=NAV_ITEMS.find(x=>x[0]==='review');if(n)n[2]='이번 주·유리병·통계·여정·몸 기록'}catch(e){}
function deco200(){
  const g=document.getElementById('moreGrid');if(!g)return;
  if(!g.querySelector('.moretile[href="#review"]'))return;
  MERGED200.forEach(id=>{const a=g.querySelector('.moretile[href="#'+id+'"]');if(a)a.remove()});
}
{const _rn=renderNav;renderNav=function(){const r=_rn.apply(this,arguments);try{deco200()}catch(e){}return r}}
try{deco200()}catch(e){}
})();
