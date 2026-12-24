# v13.247 관리 칩 우클릭 메뉴에 📊 언제 했나 · 통계 — 폰·PC
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+(' · '+str(x) if x is not None else ''));(None if c else F.append(m))
J=lambda pg,x:pg.evaluate(x)
for W,H in((390,844),(1400,900)):
  with sync_playwright() as pw:
    b,pg=run(pw,W,H);pg.wait_for_timeout(300);closepops(pg)
    J(pg,"()=>{C.ui.fx=false;location.hash='#home';render()}");pg.wait_for_timeout(500)
    J(pg,"()=>{const t=addTaskFrom({title:'변기 청소'});t.care76=1;t.rep={f:'d',i:7};t.due=dateKey();saveTask(t);window.__cid=t.id;render()}");pg.wait_for_timeout(700)
    # 칩 우클릭 길(taskMenu61)과 ⋯ 길(careMenu76) 둘 다
    for nm,js in(('칩 우클릭',"()=>taskMenu61(TASKS[window.__cid],200,200)"),('⋯ 메뉴',"()=>careMenu76(TASKS[window.__cid],200,200)")):
      J(pg,js);pg.wait_for_timeout(250)
      it=J(pg,"()=>[...document.querySelectorAll('#m61 button')].map(e=>e.innerText.replace(/\\s+/g,' ').trim())")
      i=[k for k,x in enumerate(it) if x.startswith('📊')]
      ok(len(i)==1 and any(x.startswith('↻ 주기') for x in it[:i[0]] if i),f'[{W}] {nm}: 통계 항목 있음(주기 바꾸기 다음)',it)
      ok(it[0].startswith('✎ 열기') and it[-1].startswith('🧽 관리에서 빼기'),f'[{W}] {nm}: 열기 맨 위·빼기 맨 아래 유지')
      if i:
        J(pg,"()=>[...document.querySelectorAll('#m61 button')].find(e=>e.innerText.startsWith('📊')).click()");pg.wait_for_timeout(500)
        ok(J(pg,"()=>!!document.querySelector('#m61:not([hidden]) , .rc132, [class*=rc132]')||document.getElementById('m61')&&!document.getElementById('m61').hidden"),f'[{W}] {nm}: 누르면 기록 달력(통계)이 열림')
        J(pg,"()=>{const m=document.getElementById('m61');m&&(m.hidden=true,m.innerHTML='')}")
    e=[x for x in errs if not any(n in x for n in('favicon','Failed to load','net::ERR','gstatic','ServiceWorker'))]
    ok(not e,f'[{W}] 오류 없음',e[:2] or None);errs.clear();b.close()
print('FAILS',len(F),F)
