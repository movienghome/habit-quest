# v13.219 시험 — 작업일지 카드를 직접 기록해도 1타임·일지 / 홈 작품 막대가 다른 화면에서 시작해도 홈에서 바로 보임(w243)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
BASE=URL.split('#')[0]
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        # ② 할 일 화면에서 시작 → 홈으로 가면 바로 막대
        globals()['URL']=BASE+'#tasks'
        b,pg=run(pw,W,H)
        try:
            J(pg,"location.hash='home'");pg.wait_for_timeout(120)
            ok(J(pg,"!!document.querySelector('#areaBars .a242')"),f'[{tag}] 할 일 화면에서 시작해 홈으로 가면 작품 막대가 바로 있음')
            J(pg,"location.hash='cal'");pg.wait_for_timeout(100);J(pg,"render()");J(pg,"location.hash='home'");pg.wait_for_timeout(100)
            ok(J(pg,"!!document.querySelector('#areaBars .a242')"),f'[{tag}] 다른 화면에서 다시 그린 뒤 홈으로 와도 있음')
            # ① 작업일지 카드 직접 기록
            r=J(pg,"""()=>{const a={id:'aj345',name:'작업일지 쓰기',type:'good',area:'make',cond:5,xp:10,gold:5};C.actions=C.actions||[];C.actions.push(a);
              doAction(a,{direct:true});render();return JSON.stringify(curDay().entries.filter(e=>e.aid==='aj345').map(e=>({n:e.name,area:e.area,xp:e.xp,tm:!!e.tm240})))}""")
            print(r)
            J(pg,"location.hash='home'");pg.wait_for_timeout(200)
            txt=J(pg,"document.querySelector('#areaBars .s242')?document.querySelector('#areaBars .s242').innerText:''")
            print(txt)
            J(pg,"document.querySelector('.a242').click()");pg.wait_for_timeout(300)
            sh=J(pg,"document.getElementById('sheetC')?document.getElementById('sheetC').innerText:document.body.innerText")
            ok('1타임' in sh or '1타임' in sh.replace(' ',''),f'[{tag}] 창에 오늘 1타임',sh[:120].replace('\n',' '))
            ok('작업일지 1' in sh,f'[{tag}] 일지로 셈',sh[:160].replace('\n',' '))
            ok('오늘 일지' in txt or '일지 ' in txt or '집필' in txt,f'[{tag}] 홈 아래 글',txt)
        except Exception as e:ok(False,'예외',repr(e)[:400])
        b.close()
print('ERRS',[x for x in errs if 'PAGEERR' in x][:3])
print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
