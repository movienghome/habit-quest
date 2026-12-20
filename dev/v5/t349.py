# v13.222 시험 — 러닝 페이스 숫자만 입력(530→5′30″, 1000→10′00″), 잘못된 값은 안 받음
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
exec(open('/home/claude/habit-quest/dev/v5/h61.py').read())
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
with sync_playwright() as pw:
    b,pg=run(pw,W=420,H=900);closepops(pg)
    P=pg.evaluate("(()=>{const f=window.__wk231&&window.__wk231.parseLaps;return !!f})()")
    ok(P,'w231 로드됨')
    for v,e in [('530',330),('1000',600),("5'30",330),('5:30',330),('5′30″',330),('5 30',330),('500',300),('575',0),('abc',0),("4'42\"",282)]:
        r=pg.evaluate("v=>window.__wk231.parseP(v)",v);ok(r==e,'parseP '+v+' = '+str(e),r)
print('FAILS',len(FAILS),FAILS)
