# v13.218 시험 — 홈 몸 목표 칩 펼침판·🍔·🛏 창에서 ✎ 목표 바꾸기
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg):
    print(('PASS ' if c else 'FAIL ')+msg)
    if not c:FAILS.append(msg)
with sync_playwright() as pw:
    for tag,W,H in [('PC',1400,900),('폰',390,800)]:
        b,pg=run(pw,W,H)
        pg.evaluate("()=>{C.ui.collapsed=Object.assign(C.ui.collapsed||{},{meal141:false});window.BG191open=true;render()}");pg.wait_for_timeout(500)
        ok(pg.evaluate("()=>!!document.querySelector('.gc190 [data-bg191e]')"),tag+' 홈 펼침판에 ✎ 목표 바꾸기')
        pg.evaluate("()=>document.querySelector('.gc190 [data-bg191e]').click()");pg.wait_for_timeout(300)
        ok(pg.evaluate("()=>!!document.querySelector('[data-bg191k=\"slH\"]')"),tag+' 목표 창 열림')
        pg.evaluate("()=>{document.querySelector('[data-bg191k=\"slH\"]').value='6.5';document.querySelector('[data-bg191k=\"bad\"]').value='5';document.querySelector('[data-bg191s]').click()}");pg.wait_for_timeout(300)
        ok(pg.evaluate("()=>C.bg190.slH===6.5&&C.bg190.bad===5&&C.bg190.veg===7"),tag+' 저장·나머지 기본 유지')
        for fn,lab in [('sheetBad250','나쁜 식사'),('sheetSleep250','잠')]:
            pg.evaluate(f"()=>window.{fn}()");pg.wait_for_timeout(300)
            ok(pg.evaluate("()=>!!document.querySelector('.sh [data-bg191e]')"),tag+' '+lab+' 창에 ✎ 목표 바꾸기')
            pg.evaluate("()=>document.querySelector('.sh [data-bg191e]').click()");pg.wait_for_timeout(300)
            ok(pg.evaluate("()=>!!document.querySelector('[data-bg191k=\"slH\"]')"),tag+' '+lab+' 창에서 목표 창으로')
            pg.evaluate("()=>closeSheet()")
        b.close()
print('FAILS',len(FAILS),FAILS)
