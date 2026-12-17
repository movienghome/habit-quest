# v13.197 시험 — HP 설명 '오른 것'에서 시나리오 한 줄 + 마음 몫 합계
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def go(pg,tag):
    pg.wait_for_timeout(2500)
    J(pg,"""()=>{const a=C.actions.find(a=>a.id==='g9');a.cond=10;a.xp=25;a.gold=10;a.ar2s=[{a:'mind',p:100}];C.mig251=1;save('config');
      const t=newTask({title:'시나리오 쓰기'});t.rep={f:'x',n:5};t.list='Latelier';t.dur=180;t.aid='g9';saveTask(t);
      window.__run=()=>{const k=pget88().kinds.find(z=>z.name==='시나리오 집필');pStart88(k,'work');PM88.t0=Date.now()-25*60000;pTick88(true);if(PM88&&PM88.phase==='break'){pStop88(false)}}}""")
    pg.wait_for_timeout(1500)
    for i in range(4):
        J(pg,"window.__run()");pg.wait_for_timeout(500)
    names=J(pg,"DAYS[dateKey()].entries.filter(e=>e.aid==='g9'&&e.tm240).map(e=>e.name)")
    print(names)
    r=J(pg,"(()=>{const d=data146(DAYS[dateKey()]);return d.ups.filter(x=>/시나리오/.test(x.n)).map(x=>[x.n,x.sc||0])})()")
    ok(len(r)==1,f'[{tag}] 오른 것에 시나리오는 한 줄',r)
    ok(r and r[0][1]==22,f'[{tag}] 마음 몫 합 10+5+4+3=22',r)
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
