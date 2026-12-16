# v13.195 시험 — 시나리오 마음 덤 100% 한 번짜리 고침(C.mig251) · 누적 페널티 문구
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def go(pg,tag):
    pg.wait_for_timeout(2500)
    # 실제 사용자 데이터처럼: 카드 덤 50%, 아직 고침 안 한 상태
    J(pg,"""()=>{const a=C.actions.find(a=>a.id==='g9');a.cond=10;a.xp=25;a.gold=10;a.ar2s=[{a:'mind',p:50}];C.mig251=1;save('config');
      window.__run=()=>{const k=pget88().kinds.find(z=>z.name==='시나리오 집필');pStart88(k,'work');PM88.t0=Date.now()-25*60000;pTick88(true);if(PM88&&PM88.phase==='break'){pStop88(false)}}}""")
    ok(J(pg,"!!C.actions.find(a=>a.id==='g9').tm240"),f'[{tag}] 시나리오 카드에 타임별 점수 표')
    for i in range(4):
        J(pg,"window.__run()");pg.wait_for_timeout(500)
    mc=lambda:J(pg,"""()=>DAYS[dateKey()].entries.filter(e=>e.aid==='g9'&&e.tm240).reverse().map(e=>e.tm240.mc)""")
    before=mc()
    ok(before==[5,3,2,2] or before==[5,2,2,2] or (before and before[0]==5),f'[{tag}] 고치기 전: 덤 50%라 첫 타임 마음 5(재현)',before)
    J(pg,"delete C.mig251;render()");pg.wait_for_timeout(2700)
    ok(J(pg,"C.mig251===1"),f'[{tag}] 한 번짜리 실행됨')
    ok(J(pg,"C.actions.find(a=>a.id==='g9').ar2s.find(z=>z.a==='mind').p")==100,f'[{tag}] 마음 덤 100%')
    after=mc()
    ok(after==[10,5,4,3],f'[{tag}] 오늘 기록 마음 10·5·4·3으로 다시 매김',after)
    v=J(pg,"areaValues(DAYS[dateKey()]).mind-areaValues(Object.assign({},DAYS[dateKey()],{entries:DAYS[dateKey()].entries.filter(e=>e.aid!=='g9')})).mind")
    ok(v==22,f'[{tag}] 마음 막대 +22',v)
    # 한 번만 돈다
    J(pg,"render()");pg.wait_for_timeout(800)
    ok(mc()==[10,5,4,3],f'[{tag}] 다시 렌더해도 그대로')
    # 되돌리기
    J(pg,"(()=>{document.querySelectorAll('.toast button,#toast button').forEach(b=>{if(/되돌리기/.test(b.textContent))b.click()})})()");pg.wait_for_timeout(800)
    r=J(pg,"C.actions.find(a=>a.id==='g9').ar2s.find(z=>z.a==='mind').p")
    ok(r==50,f'[{tag}] 되돌리기 → 덤 50%',r)
    ok(mc()[0]==5,f'[{tag}] 되돌리기 → 기록도 5',mc())
    # 누적 페널티 문구
    J(pg,"location.hash='home'");pg.wait_for_timeout(500)
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
