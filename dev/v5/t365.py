"""v13.238 — 끼니 메뉴 찾기 칸: 엔터로 메뉴를 더한 뒤 칸을 비우고 포커스 유지(연속 입력)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SEED="""()=>{C.dayStart=0;const k=dateKey(),c=ml80cfg();c.on=1;c.l.t='00:01';c.l.m=1439;C.mc190=null;return k}"""
MK="""(m)=>{const k=dateKey(),c=ml80cfg();c.on=1;setMenu80(k,'d',m);let t=TASKS['ml80_'+k+'_d'];
 if(!t){t=newTask({title:title80('d',k),due:k,time:'18:30',dur:50});t.id='ml80_'+k+'_d';t.ml80=1;t.ms80='d';t.md80=k;t.mt80='18:30';t.dupok65=1;saveTask(t)}else{t.title=title80('d',k);saveTask(t)}
 delete (C.ms190||{})[k+'_d'];render();mealItem80(TASKS['ml80_'+k+'_d']);return k}"""
MN="()=>menuOf80(dateKey(),'d')"
Q="#sheetC .pk190 [data-pkq]"
with sync_playwright() as pw:
  for W,H,tag in((390,844,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    pg.evaluate("()=>{location.hash='home'}");pg.wait_for_timeout(400);pg.evaluate(SEED)
    pg.evaluate(MK,'두유');pg.wait_for_timeout(500)
    for sec in ('main','side','pre','post'):
      pass
    # 메인 열기
    pg.click('#sheetC .pk190 [data-pkc="main"]');pg.wait_for_timeout(250)
    # 1) 새 메뉴 등록
    pg.fill(Q,'테스트볶음A');pg.keyboard.press('Enter');pg.wait_for_timeout(300)
    ok('테스트볶음A' in pg.evaluate(MN),tag+' 새 메뉴 엔터 등록',pg.evaluate(MN))
    ok(pg.evaluate("()=>document.querySelector('#sheetC .pk190 [data-pkq]').value")=='',tag+' 등록 뒤 칸 비움')
    ok(pg.evaluate("()=>document.activeElement&&document.activeElement.matches('[data-pkq]')"),tag+' 등록 뒤 포커스 유지')
    # 2) 이미 후보에 있는 메뉴(칩 길) — 이 버그
    pg.fill(Q,'테스트볶음B');pg.keyboard.press('Enter');pg.wait_for_timeout(300)
    pg.click('#sheetC .pk190 [data-pkc="main"]') if False else None
    pg.fill(Q,'테스트볶음A');pg.wait_for_timeout(200)
    pg.keyboard.press('Enter');pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>document.querySelector('#sheetC .pk190 [data-pkq]').value")=='',tag+' 이미 있는 메뉴 엔터 뒤에도 칸 비움')
    ok('테스트볶음A' in pg.evaluate(MN),tag+' 이미 고른 메뉴를 엔터로 빼지 않음',pg.evaluate(MN))
    ok(pg.evaluate("()=>document.activeElement&&document.activeElement.matches('[data-pkq]')"),tag+' 포커스 유지')
    # 3) 후보에만 있고 안 고른 메뉴(칩 길): A를 직접 빼고 다시 엔터
    pg.evaluate("()=>{}")
    pg.fill(Q,'잡곡밥');pg.wait_for_timeout(200);pg.keyboard.press('Enter');pg.wait_for_timeout(300)
    ok('잡곡밥' in pg.evaluate(MN),tag+' 후보 메뉴 엔터로 더함',pg.evaluate(MN))
    ok(pg.evaluate("()=>document.querySelector('#sheetC .pk190 [data-pkq]').value")=='',tag+' 후보 메뉴 엔터 뒤 칸 비움')
    # 4) 사이드 구역
    if pg.evaluate("()=>!!document.querySelector('#sheetC .pk190 [data-pkc=\"side\"]')"):
      pg.click('#sheetC .pk190 [data-pkc="side"]');pg.wait_for_timeout(250)
      pg.fill(Q,'테스트사이드');pg.keyboard.press('Enter');pg.wait_for_timeout(300)
      pg.fill(Q,'테스트사이드2');pg.keyboard.press('Enter');pg.wait_for_timeout(300)
      m=pg.evaluate(MN);ok('테스트사이드' in m and '테스트사이드2' in m,tag+' 사이드도 연속 입력',m)
    print(tag,'ERR',[x for x in errs if 'PAGEERR' in x][:3])
    b.close()
print('FAILS',len(F),F);sys.exit(1 if F else 0)
