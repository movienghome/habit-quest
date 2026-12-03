"""v13.58 — 충동 창 새 화면(w169): 달력·한눈에·카드, 메모 서식 상자(w170)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SEED="""(()=>{const td=gk76();const mk=(k,n,kind,s,t,a,sit)=>{const D=DAYS[k]=DAYS[k]||{};(D.imp110=D.imp110||[]).push({id:'z'+Math.random().toString(36).slice(2,7),k:kind,n,t,s,a,sit:sit||[]})};
 mk(td,'마라탕','f','p','20:10');mk(td,'치킨','f','h','19:00',18000);mk(addDays(td,-1),'냉면','f','g','23:10',9000,['스트레스']);
 mk(addDays(td,-2),'이어폰','b','h','14:00',50000);mk(addDays(td,-3),'떡볶이','f','g','23:40',12000,['스트레스','심심함']);mk(addDays(td,-3),'라면','f','h','22:00');
 save(td);save(addDays(td,-1));save(addDays(td,-2));save(addDays(td,-3));[td,addDays(td,-2),addDays(td,-3)].forEach(k=>(DAYS[k].imp110||[]).filter(x=>x.s==='h').forEach(x=>hold110(x.id)))})()"""
with sync_playwright() as pw:
    for w,hh in ((390,844),(1400,900)):
        b,pg=run(pw,w,hh);closepops(pg)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.evaluate(SEED);pg.evaluate("sheet110('f')");pg.wait_for_timeout(500)
        ok(pg.evaluate("!!document.querySelector('#sheetC .cal169')"),f'[{w}] 달력이 있음')
        ok(pg.evaluate("document.querySelectorAll('#sheetC .d169').length")==7,f'[{w}] 처음엔 주 한 줄(7칸)')
        ok(pg.evaluate("document.querySelector('#sheetC .d169.td .ms').innerText.includes('✓1')"),f'[{w}] 오늘 칸에 ✓ 글자')
        ok(pg.evaluate("[...document.querySelectorAll('#sheetC .d169')].some(d=>d.classList.contains('k-bad')&&d.innerText.includes('✕'))"),f'[{w}] 못 참은 날은 ✕ 글자+점선')
        pg.screenshot(path=f'/tmp/imp{w}.png')
        # 날 고르기
        pg.click('#sheetC .d169.k-bad');pg.wait_for_timeout(200)
        ok('냉면' in pg.evaluate("document.querySelector('#imp110L').innerText") or '떡볶이' in pg.evaluate("document.querySelector('#imp110L').innerText"),f'[{w}] 날을 누르면 그날 기록이 보임')
        # 월 보기
        pg.click('[data-i169="mode"]');pg.wait_for_timeout(200)
        ok(pg.evaluate("document.querySelectorAll('#sheetC .d169').length")>=28,f'[{w}] 월 보기')
        pg.screenshot(path=f'/tmp/imp{w}m.png')
        pg.click('[data-i169="mode"]');pg.wait_for_timeout(100)
        # 필터
        pg.click('[data-i169f="b"]');pg.wait_for_timeout(200)
        ok(pg.evaluate("document.querySelector('.st169s').innerText.includes('참음')"),f'[{w}] 🛍만 거르기')
        pg.click('[data-i169f="a"]')
        # 참는 중 → ✓ 안 먹었어요
        pg.click('#sheetC [data-i169="today"]');pg.wait_for_timeout(150)
        pg.click('#sheetC [data-imh110]',timeout=3000);pg.wait_for_timeout(300)
        ok(pg.evaluate("list110(gk76()).filter(x=>st110(x)==='h').length")==2,f'[{w}] ✓ 안 먹었어요 동작 유지')
        ok(not errs,f'[{w}] 오류 없음',errs);b.close()
print('FAILS',len(F),F)
