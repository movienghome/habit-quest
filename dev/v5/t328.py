# v13.201 시험 — 하그둘 일정 뽀모도로 종류 · 🎁 보너스 중복 정리 · 작업일지 1타임
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def go(pg,tag):
    J(pg,"""()=>{const a=C.actions.find(a=>a.id==='g9');a.cond=10;a.xp=25;a.gold=10;a.ar2s=[{a:'mind',p:100}];a.tm240=JSON.parse(JSON.stringify(TM240_DEF));a.bn240=JSON.parse(JSON.stringify(BN240_DEF));save('config');
      const t=newTask({title:'시나리오 쓰기'});t.rep={f:'x',n:5};t.list='Latelier';t.dur=180;t.aid='g9';saveTask(t);window.__tid=t.id;
      const h=newTask({title:'하나 그리고 둘'});h.list=fixId122();h.due=dateKey();h.time='17:00';h.dur=120;h.hg119=t.id;h.dupok65=1;saveTask(h);window.__hid=h.id}""")
    pg.wait_for_timeout(1000)
    n0=J(pg,"pget88('-').kinds.length")
    J(pg,"go137(TASKS[window.__hid])");pg.wait_for_timeout(300)
    r=J(pg,"({n:pget88('-').kinds.length,k:PM88&&PM88.kind})")
    ok(r['n']==n0 and '하나 그리고 둘' not in (r['k'] or ''),f'[{tag}] 하그둘 일정에서 시작해도 새 종류가 안 생김',r)
    J(pg,"PM88=null;pSave88()")
    # 보너스 중복 정리
    J(pg,"""()=>{const d=DAYS[dateKey()];const mk=()=>({kind:'badge',type:'good',name:'🎁 시나리오 25분 집필 보너스 · 하루 4타임',xp:30,gold:10,bk240:'g9|pm4|'+d.date});
      window.__g0=P.gold;commit(()=>{applyEntry(d,mk());applyEntry(d,mk())},[d.date]);window.__g1=P.gold}""")
    J(pg,"render()");pg.wait_for_timeout(500)
    r=J(pg,"({n:DAYS[dateKey()].entries.filter(e=>e.bk240).length,dg:P.gold-window.__g0,bk:(C.mig255bk||[]).length})")
    ok(r['n']==1 and r['dg']==10 and r['bk']==1,f'[{tag}] 같은 보너스 두 줄 → 한 줄, 골드 10 되돌림',r)
    # 정해진 id
    J(pg,"""()=>{const d=DAYS[dateKey()];window.__pm=[];}""")
    # 작업일지 1타임
    J(pg,"""()=>{const k=pget88('-').kinds.find(k=>/작업일지/.test(k.name));pStart88(k,'work');PM88.t0=Date.now()-10*60000;PM88.s0=PM88.t0;pStop88(true)}""")
    pg.wait_for_timeout(500)
    r=J(pg,"""(()=>{const L=pget88('-').log.filter(r=>/작업일지/.test(r.k));return {n:L.length,f:L[0]&&L[0].f,s:L[0]&&L[0].s,m:L[0]&&L[0].m,pm:PM88}})()""")
    ok(r['n']==1 and r['f']==1 and 595<=r['s']<=610 and r['pm'] is None,f'[{tag}] 작업일지 10분 그만두기 → 한 타임(f:1, 10분)',r)
    J(pg,"location.hash='home';render()");pg.wait_for_timeout(900)
    J(pg,"(document.querySelector('#areaBars .a242')||{click(){}}).click()");pg.wait_for_timeout(500)
    tx=J(pg,"(document.querySelector('#sheetC')||document.body).innerText")
    ok('1타임' in tx and '일지 10분' in tx and '작업일지 1' in tx,f'[{tag}] 작품 창: 일지 1타임·시간 10분 그대로',tx[tx.find('이번 주'):tx.find('이번 주')+120].replace('\n',' '))
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
