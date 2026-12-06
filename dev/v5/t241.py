"""v13.101 — 시간표 N일씩 보기(1~7일)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
  for W,H,tag in((1300,900,'PC'),(390,844,'폰')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    pg.evaluate("()=>{location.hash='cal'}");pg.wait_for_timeout(500)
    for n in (1,2,3,4,5,6,7):
      pg.evaluate("(n)=>{C.ui.cal.mode=n+'day';ui.calAnchor=dateKey();renderCal()}",n);pg.wait_for_timeout(150)
      cols=pg.evaluate("()=>document.querySelectorAll('#calMain .tghead .dh').length")
      ok(cols==n,f'{tag} {n}일 보기 칸 수',cols)
    pg.evaluate("()=>{C.ui.cal.mode='2day';ui.calAnchor=dateKey();renderCal()}");pg.wait_for_timeout(150)
    a0=pg.evaluate("ui.calAnchor");pg.locator('#calPane [data-calnav="1"]').first.click();pg.wait_for_timeout(200)
    ok(pg.evaluate("ui.calAnchor")==pg.evaluate("(a)=>addDays(a,1)",a0),tag+' 2일 보기 › 하루씩')
    pg.evaluate("()=>{C.ui.cal.mode='week';renderCal()}");pg.wait_for_timeout(100)
    btn=pg.locator('#calModes [data-calmode="2day"]')
    if btn.count() and btn.first.is_visible():
      btn.first.click();pg.wait_for_timeout(200);ok(pg.evaluate("C.ui.cal.mode")=='2day',tag+' 2일 단추')
    pg.evaluate("()=>{C.ui.cal.mode='5day';renderCal()}");pg.wait_for_timeout(150)
    ok(pg.evaluate("()=>!![...document.querySelectorAll('#calModes button')].find(b=>b.dataset.calmode==='5day'&&b.getAttribute('aria-pressed')==='true')"),tag+' 5일이 눌린 단추로 보임')
    nm=pg.locator('#calModes [data-calnmore]')
    if nm.is_visible():
      nm.click();pg.wait_for_timeout(200);ok(pg.evaluate("()=>[...document.querySelectorAll('.menu61 *,[class*=menu] *')].some(e=>e.textContent.trim().endsWith('7일'))"),tag+' ⋯ 메뉴에 4~7일')
      pg.keyboard.press('Escape')
    ok(not errs,tag+' 콘솔 오류 없음',list(errs)[:3] if errs else None)
    b.close()
print('FAILS',len(F),F)
