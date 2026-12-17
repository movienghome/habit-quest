# v13.200 시험 — 뽀모도로 알람 길이·반복·제목 깜빡임·Worker·백그라운드 유지
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def go(pg,tag):
    pg.wait_for_timeout(2500)
    ok(J(pg,"typeof alStart254==='function'"),f'[{tag}] 함수 있음')
    ok(J(pg,"WK254!==null"),f'[{tag}] Worker 타이머')
    ok(J(pg,"alen254()")==15,f'[{tag}] 기본 15초')
    J(pg,"window.__n=0;window.__v=0;const _s=snd209;snd209=function(e,f){window.__n++;return _s.apply(this,arguments)};vib209=function(){window.__v++}")
    J(pg,"pOpen88()");pg.wait_for_timeout(600)
    ok(J(pg,"!!document.querySelector('[data-a254=\"alen\"]')"),f'[{tag}] 설정에 알람 길이 칸')
    J(pg,"(()=>{const s=document.querySelector('[data-a254=\"alen\"]');s.value='30';s.dispatchEvent(new Event('change',{bubbles:true}))})()")
    ok(J(pg,"C.pomo88.alen")==30,f'[{tag}] 30초로 저장')
    J(pg,"(()=>{const s=document.querySelector('[data-a254=\"alen\"]');s.value='15';s.dispatchEvent(new Event('change',{bubbles:true}))})()")
    J(pg,"closeSheet&&closeSheet()")
    # 타이머 시작 후 끝나게
    J(pg,"(()=>{const g=pget88();pStart88(g.kinds[0],'work');PM88.t0=Date.now()-PM88.dur-100;pTick88(true)})()");pg.wait_for_timeout(300)
    ok(J(pg,"!!ALM254") ,'[%s] 끝나면 알람 반복 시작'%tag)
    n0=J(pg,"window.__n");pg.wait_for_timeout(6200)
    ok(J(pg,"window.__n")>n0,f'[{tag}] 5.5초 뒤 한 번 더 울림',J(pg,"window.__n"))
    t=set();
    for _ in range(4):
        t.add(J(pg,"document.title"));pg.wait_for_timeout(600)
    ok(any('🔔' in x for x in t),f'[{tag}] 탭 제목 깜빡임',t)
    pg.mouse.click(5,5);pg.wait_for_timeout(700)
    ok(J(pg,"ALM254")is None,f'[{tag}] 화면 누르면 멈춤')
    # 한 번만
    J(pg,"PM88=null;pSave88();C.pomo88.alen=0")
    J(pg,"(()=>{const g=pget88();pStart88(g.kinds[0],'work');PM88.t0=Date.now()-PM88.dur-100;pTick88(true)})()");pg.wait_for_timeout(300)
    ok(J(pg,"ALM254")is None,f'[{tag}] 0이면 반복 없음')
    # 백그라운드 유지
    J(pg,"PM88=null;pSave88();C.pomo88.alen=15;C.pomo88.keep=true;pStart88(pget88().kinds[0],'work');keepSync254()");pg.wait_for_timeout(500)
    ok(J(pg,"!!BG254"),f'[{tag}] 유지 오디오 켜짐')
    J(pg,"C.pomo88.keep=false;keepSync254()")
    ok(J(pg,"BG254")is None,f'[{tag}] 끄면 꺼짐')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
print('ERRS',[e for e in errs if 'favicon' not in e][:5])
print('FAILS',len(FAILS),FAILS)
