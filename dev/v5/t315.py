# v13.186 시험 — 마음 팝업 타임 수·작품 막대 n/목표 표기·집필/일지 구분·📓 진입점(기록 탭)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
TIMER="""(n)=>{const k=pget88().kinds.find(z=>z.name===n);pStart88(k,'work');PM88.t0=Date.now()-25*60000;PM88.s0=Date.now()-25*60000;pTick88(true);if(PM88)pStop88(false)}"""
def timer(pg,name):
    J(pg,"("+TIMER+")('"+name+"')");pg.wait_for_timeout(200)
def cal(pg):
    J(pg,"(()=>{ui.calSel=dateKey();ui.calAnchor=dateKey();C.ui.cal=C.ui.cal||{};C.ui.cal.mode='1day';save('config');location.hash='calendar';render()})()");pg.wait_for_timeout(1500)
    if not J(pg,'calShown()'):
        pg.get_by_role('button',name='시간표').first.click();pg.wait_for_timeout(1200)
def go(pg,tag):
    J(pg,"(()=>{const a=C.actions.find(a=>a.id==='g9');a.ar2s=[{a:'mind',p:100}];save('config')})()")
    for i in range(4):timer(pg,'시나리오 집필')
    timer(pg,'작업일지 쓰기')
    J(pg,"(()=>{C.mk242={goal:4,days:5};save('config');})()");J(pg,"location.hash='home';render()");pg.wait_for_timeout(900)
    t=J(pg,"(document.querySelector('#areaBars .a242')||{innerText:''}).innerText.replace(/\\s+/g,' ')")
    ok('/' not in t and '+' not in t and '일' in t,f'[{tag}] 작품 막대 글: 하루 목표·n/4 없음',t)
    s=J(pg,"(document.querySelector('#areaBars .s242')||{innerText:''}).innerText")
    ok('집필' in s and '일지' in s,f'[{tag}] 작품 줄에 집필/일지 구분',s)
    J(pg,"document.querySelector('#areaBars .a242').click()");pg.wait_for_timeout(400)
    sh=J(pg,"document.querySelector('#sheetC').innerText.replace(/\\s+/g,' ')")
    ok('집필 4 + 📋 작업일지 1' in sh and '일지' in sh,f'[{tag}] 작품 창: 집필 4 + 작업일지 1',sh[:200])
    J(pg,"closeSheet&&closeSheet()");
    r=J(pg,"(()=>{const r=infoFor('area:make')||{};const m=C.areas.find(a=>a.id==='mind');return infoFor('area:mind').b})()")
    import re
    m=re.search(r'시나리오[^<]*?<span[^>]*>×(\d+)',r or '')
    ok(bool(m) and m.group(1)=='4',f'[{tag}] 마음 팝업 시나리오 ×4',m.group(0) if m else re.sub('<[^>]+>',' ',r or '')[:500])
    J(pg,"pOpen88()");pg.wait_for_timeout(500)
    J(pg,"(()=>{const b=[...document.querySelectorAll('#sheetC [data-p219^=\"tab:\"]')].find(x=>/기록/.test(x.innerText));if(b)b.click()})()");pg.wait_for_timeout(400)
    ok(J(pg,"!!document.querySelector('#sheetC .p219p[data-tab=rec] [data-p242=open]')&&document.querySelector('#sheetC .p219p[data-tab=rec] [data-p242=open]').offsetParent!==null"),f'[{tag}] 기록 탭에 📓 맞추기 단추가 바로 보임')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:400])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    ok(not [x for x in errs if 'PAGEERR' in x],'페이지 오류 없음')
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
