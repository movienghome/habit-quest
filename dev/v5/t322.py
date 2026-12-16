"""v13.194 — 🍔 나쁜 식사·🛏 잠 칩 → 기록 창(w250)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900);closepops(pg);errs.clear()
        pg.evaluate("""()=>{C.bg190off=0;const t=dateKey();
          for(let i=0;i<4;i++){const k=addDays(t,-i),d=dayOf(k);d.ml190=[{id:'x'+i,m:i%2?'d':'l',t:'12:30',g:['over','alc'],mn:'치킨 ×2 / 맥주'},{id:'y'+i,m:'b',t:'08:00',g:['good'],mn:'두유'}];
            d.sl102={b:'01:10',w:'07:20',dr:i==1?1:0,ln:0};save(k)}
          location.hash='home';render()}""");pg.wait_for_timeout(600)
        n=pg.evaluate("()=>document.querySelectorAll('.c191[aria-label=\"나쁜 식사\"]').length")
        ok(n>=1,f'[{w}] 🍔 칩 있음',n)
        pg.evaluate("()=>document.querySelector('.c191[aria-label=\"나쁜 식사\"]').click()");pg.wait_for_timeout(400)
        t=pg.evaluate("()=>(document.querySelector('.js247')||{}).textContent||''")
        ok('나쁜 식사 기록' in pg.evaluate("()=>document.body.innerText") and '치킨' in t and '12:30' in t and '과식' in t,f'[{w}] 🍔 창: 시각·메뉴·태그',t[:200])
        ok(not pg.evaluate("()=>window.BG191open"),f'[{w}] 판은 안 펼쳐짐')
        pg.evaluate("()=>closeSheet()");pg.wait_for_timeout(200)
        pg.evaluate("()=>document.querySelector('.c191[aria-label=\"잠\"]').click()");pg.wait_for_timeout(400)
        t=pg.evaluate("()=>(document.querySelector('.js247')||{}).textContent||''")
        ok('잠 기록' in pg.evaluate("()=>document.body.innerText") and '01:10' in t and '6시간 10분' in t and '🍺' in t,f'[{w}] 🛏 창: 시각·시간·술',t[:240])
        pg.evaluate("()=>closeSheet()");pg.wait_for_timeout(200)
        pg.evaluate("()=>document.querySelector('.c191[aria-label=\"채소\"]').click()");pg.wait_for_timeout(300)
        ok(pg.evaluate("()=>!!window.BG191open"),f'[{w}] 다른 칩은 판 펼치기')
        pg.evaluate("()=>{[...document.querySelectorAll('.gr191')].find(r=>r.textContent.includes('🍔')).click()}");pg.wait_for_timeout(300)
        ok('나쁜 식사 기록' in pg.evaluate("()=>document.body.innerText"),f'[{w}] 펼친 판 🍔 줄 → 창')
        if w==390:pg.screenshot(path='/tmp/bad390.png')
        ok(not [e for e in errs if 'PAGEERR' in e],f'[{w}] 오류 없음',errs[:2]);b.close()
print('FAILS',len(F),F)
