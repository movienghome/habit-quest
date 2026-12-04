"""v13.58 — 식사 세부 단계(w171)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900);closepops(pg)
        pg.evaluate("()=>{C.ui.collapsed.meal141=false;applyHome()}")  # v13.68(w184)부터 식사 칸 기본 접힘
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.evaluate("go&&go('home')") if pg.evaluate("typeof go==='function'") else None
        pg.evaluate("(()=>{for(const k of ['home','home1']){const H=C.ui[k];if(Array.isArray(H)&&!H.some(x=>x[0]==='meal141'))H.unshift(['meal141',1])}save('config');render()})()");pg.evaluate("location.hash='home'");pg.wait_for_timeout(700)
        ok(pg.evaluate("C.food.filter(f=>/^ml171/.test(f.id)).length")==3,f'[{w}] 세부 카드 3개가 한 번 생김')
        ok(pg.evaluate("!!document.querySelector('#meal141 details.ml171')"),f'[{w}] 홈에 접힌 세부 한 줄')
        ok(pg.evaluate("document.querySelector('#meal141 details.ml171').open===false"),f'[{w}] 처음엔 접힘')
        ok(pg.evaluate("document.querySelectorAll('#meal141 .food>.frow').length")==3,f'[{w}] 기존 3칸은 그대로 밖에 보임')
        pg.click('#meal141 details.ml171>summary');pg.wait_for_timeout(200)
        pg.click('#meal141 [data-food="ml171c"][data-d="1"]');pg.wait_for_timeout(300)
        ok(pg.evaluate("(today().food||{}).ml171c")==1,f'[{w}] 🛵 배달·술 +1 기록')
        ok(pg.evaluate("document.querySelector('#meal141 details.ml171').open===true"),f'[{w}] 누른 뒤에도 펼침 유지')
        ok('🛵1' in pg.evaluate("document.querySelector('#meal141 details.ml171>summary').innerText"),f'[{w}] 요약에 오늘 개수')
        pg.evaluate("C.food=C.food.filter(f=>f.id!=='ml171a');save('config');render()");pg.wait_for_timeout(600)
        ok(pg.evaluate("C.food.filter(f=>/^ml171/.test(f.id)).length")==2,f'[{w}] 지운 카드는 다시 안 생김',pg.evaluate("C.food.filter(f=>/^ml171/.test(f.id)).length"))
        ok(not errs,f'[{w}] 오류 없음',errs);b.close()
print('FAILS',len(F),F)
