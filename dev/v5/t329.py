"""v13.202 — 🍔 나쁜 식사 창 날짜별 정렬"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900);closepops(pg);errs.clear()
        pg.evaluate("""()=>{C.bg190off=0;const t=dateKey();window.SORT250=null;
          for(let i=0;i<4;i++){const k=addDays(t,-i),d=dayOf(k);d.ml190=[{id:'x'+i,m:'d',t:'19:30',g:['over'],mn:'m'+i}].concat(i==2?[{id:'z',m:'l',t:'12:00',g:['carb'],mn:'q'}]:[]);save(k)}
          location.hash='home';render()}""");pg.wait_for_timeout(500)
        pg.evaluate("()=>document.querySelector('.c191[aria-label=\"나쁜 식사\"]').click()");pg.wait_for_timeout(300)
        ords=lambda:pg.evaluate("()=>[...document.querySelectorAll('.js247 .jdr247>.num')].map(x=>x.textContent.trim().slice(0,5))")
        o=ords();ok(len(o)>=4 and o==sorted(o,reverse=True),f'[{w}] 기본 최근순',o)
        pg.evaluate("()=>document.querySelector('[data-so250=old]').click()");pg.wait_for_timeout(300)
        o=ords();ok(o==sorted(o),f'[{w}] 오래된순',o)
        pg.evaluate("()=>document.querySelector('[data-so250=many]').click()");pg.wait_for_timeout(300)
        o=ords();ok(o[0]==pg.evaluate("()=>(()=>{const k=addDays(dateKey(),-2);return k.slice(5).replace('-','/')})()"),f'[{w}] 많은 순: 2개짜리 날이 맨 위',o)
        ok(pg.evaluate("()=>document.querySelector('[data-so250=many]').classList.contains('on')"),f'[{w}] 고른 칩 표시')
        if w==390:pg.screenshot(path='/tmp/sort390.png')
        ok(not [e for e in errs if 'PAGEERR' in e],f'[{w}] 오류 없음',errs[:2]);b.close()
print('FAILS',len(F),F)
