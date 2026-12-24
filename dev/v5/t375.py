# v13.250 기록하기 카드 아이콘(색 다양) + 이름 14px — 폰·PC, 13개 스킨, 카드 편집 창 아이콘 고르기·저장
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+(' · '+str(x) if x is not None else ''));(None if c else F.append(m))
J=lambda pg,x,a=None:pg.evaluate(x,a) if a is not None else pg.evaluate(x)
G="""()=>{const A=[...document.querySelectorAll('#actGroups .acts .act[data-info^="act:"]')].filter(e=>e.offsetParent);
 const cols=new Set(A.map(e=>{const i=e.querySelector('.ico281');return i?i.style.getPropertyValue('--c'):'-'}));
 const fs=A.length?getComputedStyle(A[0].querySelector('.n')).fontSize:'';
 const clip=A.filter(e=>{const n=e.querySelector('.n');return n&&n.scrollHeight>n.clientHeight+3}).length;
 const over=A.filter(e=>e.scrollWidth>e.clientWidth+1).length;
 return {n:A.length,withIcon:A.filter(e=>e.querySelector('.ico281')).length,colors:cols.size,fs,clip,over,sw:document.documentElement.scrollWidth,hmax:Math.max(...A.map(e=>Math.round(e.getBoundingClientRect().height)))}}"""
for W,H in((390,844),(1400,900)):
  with sync_playwright() as pw:
    b,pg=run(pw,W,H);pg.wait_for_timeout(500);closepops(pg)
    J(pg,"()=>{C.ui.fx=false;location.hash='#log';render()}");pg.wait_for_timeout(900)
    r=J(pg,G)
    ok(r['n']>10 and r['withIcon']==r['n'],f'[{W}] 모든 카드에 아이콘 칸',r)
    ok(r['colors']>=6,f'[{W}] 아이콘 색이 여러 가지',r['colors'])
    ok(r['fs']=='14px' and r['clip']==0 and r['over']==0 and r['sw']<=W and r['hmax']<=130,f'[{W}] 이름 14px·안 잘림·가로 안 넘침',r)
    # 자동 추천: 걷기 카드는 신발(walk) 색
    ok(J(pg,"()=>{const r=[...document.querySelectorAll('#actGroups .act')].find(e=>/30분 이상 걷기/.test(e.textContent));return r&&r.querySelector('.ico281').style.getPropertyValue('--c')}")=='#2fa36b',f'[{W}] 걷기 → 자동 아이콘')
    # 편집 창
    J(pg,"()=>{window.__aid=C.actions.find(a=>a.name==='샤워').id;openActionEditor(window.__aid)}");pg.wait_for_timeout(500)
    ok(J(pg,"()=>!!document.querySelector('[data-ic281box]')")and J(pg,"()=>document.querySelectorAll('[data-ic281]').length")==25,f'[{W}] 카드 편집 창에 아이콘 고르기(자동+24종)')
    pg.click('.ic281pk > summary');pg.wait_for_timeout(200)
    pg.click('[data-ic281="music"]');pg.wait_for_timeout(300)
    ok(J(pg,"()=>C.actions.find(a=>a.id===window.__aid).ic")=='music',f'[{W}] 아이콘 고르면 a.ic 저장')
    ok(J(pg,"()=>document.querySelector('[data-ic281=\"music\"]').getAttribute('aria-pressed')")=='true',f'[{W}] 고른 칸 표시')
    pg.fill('[data-ic281em]','🌟');pg.dispatch_event('[data-ic281em]','change');pg.wait_for_timeout(300)
    ok(J(pg,"()=>C.actions.find(a=>a.id===window.__aid).ic")=='🌟',f'[{W}] 이모지 직접 입력 저장')
    pg.click('[data-ic281=""]');pg.wait_for_timeout(300)
    ok(J(pg,"()=>C.actions.find(a=>a.id===window.__aid).ic")==None,f'[{W}] 자동 누르면 a.ic 지움')
    pg.click('[data-ic281="drop"]');pg.wait_for_timeout(200)
    pg.click('[data-aedone]');pg.wait_for_timeout(500)
    ic=J(pg,"()=>{const r=[...document.querySelectorAll('#actGroups .act')].find(e=>/샤워/.test(e.textContent));return r&&r.querySelector('.ico281').style.getPropertyValue('--c')}")
    ok(ic=='#3c9be8',f'[{W}] 닫으면 기록하기 카드에 고른 아이콘 반영',ic)
    # 이름 바꿔도(창 다시 그림) 고르기 칸 유지
    J(pg,"()=>openActionEditor(window.__aid)");pg.wait_for_timeout(300)
    pg.fill('[data-ae="name"]','샤워 하기');pg.dispatch_event('[data-ae="name"]','change');pg.wait_for_timeout(500)
    ok(J(pg,"()=>document.querySelectorAll('[data-ic281box]').length")==1 and J(pg,"()=>document.querySelector('[data-ic281=\"drop\"]').getAttribute('aria-pressed')")=='true',f'[{W}] 이름 바꿔도 고르기 칸 하나·선택 유지')
    e=[x for x in errs if not any(n in x for n in('favicon','Failed to load','net::ERR','gstatic','ServiceWorker'))]
    ok(not e,f'[{W}] 오류 없음',e[:2] or None);errs.clear();b.close()
for W,H in((390,844),(360,780),(1400,900)):
  with sync_playwright() as pw:
    b,pg=run(pw,W,H);pg.wait_for_timeout(500);closepops(pg)
    J(pg,"()=>{C.ui.fx=false;location.hash='#log';render()}");pg.wait_for_timeout(700)
    for s in J(pg,"()=>SKINS.map(x=>x[0])"):
      for th in(('light','dark') if s in('forest','paper','cloud') else ('light',)):
        J(pg,f"()=>{{C.ui.skin='{s}';C.ui.theme='{th}';save('config');if(typeof applySkin==='function')applySkin();render()}}");pg.wait_for_timeout(300)
        r=J(pg,G)
        ok(r['withIcon']==r['n'] and r['over']==0 and r['sw']<=W and r['clip']==0,f'[{W}] {s}/{th} 아이콘 행 정상',r)
    b.close()
print('FAILS',len(F),F)
