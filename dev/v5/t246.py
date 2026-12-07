# v13.106 시험 — 이미 돌린 오늘 뽀모도로의 같은 이름 계획을 앱을 연 뒤 한 걸로 맞춤(reconcile210)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def go(pg,tag):
    J(pg,"""(()=>{const p=newTask({title:'시나리오 쓰기'});p.due=dateKey();p.time='09:00';p.dur=180;saveTask(p);window.__p=p.id;const r=newTask({title:'시나리오 쓰기'});r.rep={f:'x',n:5};r.list='Latelier';saveTask(r);
      const c=pset88();['14:30','15:00','15:30'].forEach(a=>c.log.push({id:'o'+a,d:dateKey(),k:'시나리오 집필',s:1500,f:1,a:a}));save('config')})()""")
    J(pg,"window.rec210()");pg.wait_for_timeout(500)
    ok(J(pg,"TASKS[window.__p].status")==2,f'[{tag}] 앱 연 뒤 같은 이름 오늘 계획을 한 걸로 끝냄')
    e=J(pg,"(()=>{const e=DAYS[dateKey()].entries.find(x=>x.tid===window.__p);return e&&{ct:e.ct105,d:e.cdur205}})()")
    ok(e and e['ct']=='14:30' and e['d']==85,f'[{tag}] ✓ 블록은 첫 타임 시각부터 이어 붙인 시간',e)
    ok(J(pg,"pget88('-').log.filter(x=>x.k==='시나리오 집필'&&x.tid===window.__p).length")==3,f'[{tag}] 세 타임 모두 그 할 일에 연결')
    n=J(pg,"DAYS[dateKey()].entries.filter(x=>x.tid===window.__p).length")
    J(pg,"window.rec210()")
    ok(J(pg,"DAYS[dateKey()].entries.filter(x=>x.tid===window.__p).length")==n,f'[{tag}] 다시 돌려도 또 끝내지 않음')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:400])
        b.close()
    ok(not [x for x in errs if 'PAGEERR' in x],'페이지 오류 없음')
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
