"""v13.113 — 식사 😖 나쁨 태그(w190): 고르면 나쁜 끼니·day.food '나쁨 식사' 횟수·고치기"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ck(pg,sel):
  closepops(pg);pg.click(sel)
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
  for W,H,tag in((390,844,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    pg.evaluate("()=>{location.hash='home'}");pg.wait_for_timeout(500)
    pg.evaluate("()=>{C.ui.collapsed=Object.assign(C.ui.collapsed||{},{meal141:false});render()}");pg.wait_for_timeout(600)
    ck(pg,'#meal141 [data-m190a=d]');pg.wait_for_timeout(250)
    ok(pg.evaluate("()=>!!document.querySelector('#meal141 [data-m190t=bad]')"),tag+' 기록 칸에 😖 나쁨 칩')
    ck(pg,'#meal141 [data-m190t=bad]');ck(pg,'#meal141 [data-m190ok]');pg.wait_for_timeout(600)
    d=pg.evaluate("()=>{const d=today(),m=map190();return {bad:badMeals190(d),n:m.bad&&d.food[m.bad.id],cls:document.querySelector('#meal141 .m190.rec.bad')?1:0,own:C.food.some(f=>f.id==='ml190d')}}")
    ok(d['bad']==1 and d['n']==1 and d['cls'] and d['own'],tag+' 나쁨 끼니 = 나쁜 식사 1 · 나쁨 식사 항목 생김',d)
    ck(pg,'#meal141 .m190.rec.bad');pg.wait_for_timeout(200);ck(pg,'#meal141 [data-m190t=bad]');ck(pg,'#meal141 [data-m190t=good]');ck(pg,'#meal141 [data-m190ok]');pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>{const d=today(),m=map190();return badMeals190(d)===0&&d.food[m.bad.id]===0}"),tag+' 나쁨 빼고 좋음으로 고치기')
    ok(not errs,tag+' 오류 없음',errs[:2]);b.close()
print('FAILS',len(F),F)
