# v13.245 기록하기 카드 영역 A안 — 한 줄 행(폰 1열·PC 2열)·머리 정리(탭 한 줄 + ⚙ 보기)·/ 키 찾기. 폰·PC 모두, 13개 스킨 모두
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+(' · '+str(x) if x is not None else ''));(None if c else F.append(m))
J=lambda pg,x,a=None:pg.evaluate(x,a) if a is not None else pg.evaluate(x)
G="""()=>{const r=e=>e.getBoundingClientRect();const A=[...document.querySelectorAll('#actGroups .acts .act')].filter(e=>e.offsetParent);
 const xs=[...new Set(A.map(e=>Math.round(r(e).left)))];const hs=A.map(e=>Math.round(r(e).height));
 const bad=A.filter(e=>{const n=e.querySelector('.n');return n&&n.scrollHeight>n.clientHeight+3}).length;
 const tl=document.getElementById('actTools'),sg=tl.querySelector('.sg278'),tr=tl.querySelector('.tr278');
 const over=A.filter(e=>e.scrollWidth>e.clientWidth+1).length;
 return {n:A.length,cols:xs.length,hmax:Math.max(...hs),hmin:Math.min(...hs),clip:bad,over,sw:document.documentElement.scrollWidth,
  trh:tr?Math.round(r(tr).height):-1,seg:!!sg,mo:!!tl.querySelector('.mo278 .mp278 #lgroup'),btnIn:!!tl.querySelector('.mp278 [data-t96]')}}"""
for W,H,want in((390,844,1),(1400,900,2)):
  with sync_playwright() as pw:
    b,pg=run(pw,W,H);pg.wait_for_timeout(500);closepops(pg)
    J(pg,"()=>{C.ui.fx=false;location.hash='#log';render()}");pg.wait_for_timeout(900)
    r=J(pg,G)
    ok(r['n']>10 and r['cols']==want,f'[{W}] 카드 {want}열 한 줄 행',r)
    ok(r['hmax']<=110 and r['over']==0 and r['sw']<=W,f'[{W}] 행 높이 ≤110·가로 안 넘침',r)
    ok(r['clip']==0,f'[{W}] 이름 안 잘림')
    ok(r['seg'] and r['mo'] and r['btnIn'] and 20<=r['trh']<=46,f'[{W}] 머리 한 줄 + ⚙ 보기 안에 묶기·정렬·목록',r)
    # ⚙ 보기 열기 → 묶기 바꾸기 → 다시 그려도 구조 유지
    pg.click('.mo278 summary');pg.wait_for_timeout(200)
    ok(J(pg,"()=>document.querySelector('.mo278').open"),f'[{W}] ⚙ 보기 열림')
    pg.select_option('#lgroup','type');pg.wait_for_timeout(500)
    r=J(pg,G);ok(r['seg'] and r['mo'] and r['n']>10,f'[{W}] 묶기 바꿔도 머리·카드 유지',r)
    pg.click('.mo278 summary');pg.wait_for_timeout(200);pg.select_option('#lgroup','area');pg.wait_for_timeout(400)
    # 탭 누르기
    pg.click('.sg278 [data-lfilter="all"]');pg.wait_for_timeout(500)
    r=J(pg,G);ok(r['n']>30 and r['seg'],f'[{W}] 탭 모두',r['n'])
    pg.click('.sg278 [data-lfilter="good"]');pg.wait_for_timeout(400)
    # ☰ 목록/▦ 타일 토글
    pg.click('.mo278 summary');pg.wait_for_timeout(150);pg.click('.mp278 [data-t96]');pg.wait_for_timeout(500)
    ok(J(pg,"()=>C.tile96===0")and J(pg,G)['seg'],f'[{W}] ☰ 목록 전환 뒤에도 머리 유지')
    pg.click('.mo278 summary');pg.wait_for_timeout(150);pg.click('.mp278 [data-t96]');pg.wait_for_timeout(500)
    # 바깥 누르면 닫힘
    pg.click('.mo278 summary');pg.wait_for_timeout(150);pg.mouse.click(5,5);pg.wait_for_timeout(200)
    ok(not J(pg,"()=>!!document.querySelector('.mo278[open]')"),f'[{W}] 바깥 누르면 ⚙ 보기 닫힘')
    # 체크 누르면 기록
    n0=J(pg,"()=>C.days?Object.keys(C.days).length:0")
    J(pg,"()=>{document.querySelectorAll('#actGroups .chk[data-act]')[2].click()}");pg.wait_for_timeout(500)
    if pg.is_visible('[data-sheet=ok]'):pg.click('[data-sheet=ok]');pg.wait_for_timeout(300)
    closepops(pg)
    ok(J(pg,"()=>document.querySelectorAll('#actGroups .chk.on').length")>=1 or pg.is_visible('[data-sheet]'),f'[{W}] 체크 누르면 기록·창이 열림')
    # / 키
    pg.keyboard.press('Escape');pg.wait_for_timeout(200);J(pg,"()=>{document.activeElement&&document.activeElement.blur()}")
    if W>=1000:
      pg.keyboard.press('/');pg.wait_for_timeout(300)
      ok(J(pg,"()=>document.activeElement&&document.activeElement.id")=='aq141i','[PC] / 키 → 카드 찾기 입력칸에 커서')
      pg.keyboard.type('걷기');pg.wait_for_timeout(300)
      ok(J(pg,"()=>document.getElementById('aq141i').value")=='걷기','[PC] / 누른 글자는 입력칸에 안 들어감')
    e=[x for x in errs if not any(n in x for n in('favicon','Failed to load','net::ERR','gstatic','ServiceWorker'))]
    ok(not e,f'[{W}] 오류 없음',e[:2] or None);errs.clear();b.close()
# 13개 스킨 × 폰·PC
for W,H,want in((390,844,1),(360,780,1),(1400,900,2)):
  with sync_playwright() as pw:
    b,pg=run(pw,W,H);pg.wait_for_timeout(500);closepops(pg)
    J(pg,"()=>{C.ui.fx=false;location.hash='#log';render()}");pg.wait_for_timeout(700)
    for s in J(pg,"()=>SKINS.map(x=>x[0])"):
      J(pg,f"()=>{{C.ui.skin='{s}';C.ui.theme='light';save('config');if(typeof applySkin==='function')applySkin();render()}}");pg.wait_for_timeout(300)
      r=J(pg,G)
      ok(r['cols']==want and r['hmax']<=110 and r['over']==0 and r['sw']<=W and r['clip']==0 and r['seg'],f'[{W}] {s} 행·머리 정상',r)
    b.close()
print('FAILS',len(F),F)
