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
    # 태그 편집
    ck(pg,'#meal141 [data-m190a=l]');pg.wait_for_timeout(250)
    ck(pg,'#meal141 [data-te190=open]');pg.wait_for_timeout(250)
    ok(pg.evaluate("()=>document.querySelectorAll('#meal141 .te190 [data-ter]').length")==8,tag+' 태그 편집 8줄')
    ck(pg,'#meal141 [data-te190=add]');pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>document.querySelectorAll('#meal141 .te190 [data-ter]').length")==9,tag+' 새 태그 줄')
    pg.fill('#meal141 .te190 [data-ter^=u] input.n','짠 음식');pg.fill('#meal141 .te190 [data-ter^=u] input.p','-4');pg.dispatch_event('#meal141 .te190 [data-ter^=u] input.p','change');pg.wait_for_timeout(200)
    pg.dispatch_event('#meal141 .te190 [data-ter^=u] input.n','change');pg.wait_for_timeout(200)
    ck(pg,'#meal141 .te190 [data-ter^=u] [data-te190=b]');pg.wait_for_timeout(200)
    d=pg.evaluate("()=>{const x=(C.mt190||[]).slice(-1)[0],f=C.food.find(f=>f.id==='ml190_'+x.id);return {n:x.n,b:x.b,p:x.p,fp:f&&f.points,fn:f&&f.name}}")
    ok(d['n']=='짠 음식' and d['b']==1 and d['p']==-4 and d['fp']==-4,tag+' 새 태그 이름·나쁨·점수 → 식사 항목',d)
    ck(pg,'#meal141 [data-te190=done]');pg.wait_for_timeout(250)
    ck(pg,'#meal141 .ed190 [data-m190t^=u]');ck(pg,'#meal141 [data-m190ok]');pg.wait_for_timeout(600)
    ok(pg.evaluate("()=>{const d=today();return badMeals190(d)>=1&&!!document.querySelector('#meal141 .m190.rec.bad')}"),tag+' 새 태그 고른 끼니 = 나쁜 끼니')
    ck(pg,'#meal141 .m190.rec');pg.wait_for_timeout(250);ck(pg,'#meal141 [data-te190=open]');pg.wait_for_timeout(250)
    ck(pg,'#meal141 .te190 [data-ter=alc] [data-te190=x]');pg.wait_for_timeout(250)
    ok(pg.evaluate("()=>!TAGS_X()")if False else pg.evaluate("()=>(C.mt190||[]).find(x=>x.id==='alc').del===1"),tag+' 술 태그 숨김')
    ok(not errs,tag+' 오류 없음',errs[:2]);b.close()
print('FAILS',len(F),F)
