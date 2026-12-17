# v13.202 시험 — 4타임째 양식·점수 · 작업일지 타임·구슬 · 루틴 몸무게 팝업 · 시간표 일퀘 한 줄 · 식사 정렬 · 목록 기본
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def go(pg,tag):
    J(pg,"""()=>{const a=C.actions.find(a=>a.id==='g9');a.cond=10;a.xp=25;a.gold=10;a.ar2s=[{a:'mind',p:100}];a.tm240=JSON.parse(JSON.stringify(TM240_DEF));save('config');
      const t=newTask({title:'시나리오 쓰기'});t.rep={f:'x',n:5};t.list='Latelier';t.dur=180;t.aid='g9';saveTask(t);window.__tid=t.id;
      window.__run=()=>{go137(TASKS[window.__tid]);PM88.t0=Date.now()-25*60000;pTick88(true);if(PM88&&PM88.phase==='break'){pStop88(false)}}}""")
    pg.wait_for_timeout(1000)
    for i in range(3):
        J(pg,"window.__run()");pg.wait_for_timeout(700)
    # 하그둘 일정을 끝낸 줄(옛 모양) 흉내
    J(pg,"""()=>{const h=newTask({title:'하나 그리고 둘'});h.list=fixId122();h.due=dateKey();h.time='17:00';h.dur=120;h.hg119=window.__tid;h.dupok65=1;saveTask(h);window.__hid=h.id;
      const d=DAYS[dateKey()];const e={kind:'act',type:'good',aid:'g9',tid:h.id,name:'하나 그리고 둘',cond:10,xp:15,gold:6,area:'make',ar2s:[{a:'mind',p:10}],t:'17:09'};commit(()=>{applyEntry(d,e)},[d.date]);
      // 작업일지 중간 기록(f:0) 흉내
      const c=pset88();c.log.push({id:'pjtest',k:'작업일지 쓰기',s:600,f:0,m:0,d:dateKey()});C.mig258=0;save('config')}""")
    J(pg,"render()");pg.wait_for_timeout(1200)
    r=J(pg,"""(()=>{const d=DAYS[dateKey()];const e=d.entries.filter(x=>x.kind==='act'&&x.tm240).sort((a,b)=>a.tm240.n-b.tm240.n);const L=pget88('-').log.find(r=>r.id==='pjtest');
      return {n:e.length,last:e[e.length-1]&&{n:e[e.length-1].tm240.n,name:e[e.length-1].name,note:e[e.length-1].note,dur:e[e.length-1].dur,mc:e[e.length-1].tm240.mc,pk:!!e[e.length-1].pk240},jf:L&&L.f,mig:C.mig256,
      jm:d.entries.filter(x=>x.kind==='jar').length}})()""")
    ok(r['n']==4 and r['last']['n']==4 and r['last']['name']=='시나리오 25분 집필' and r['last']['note'].startswith('🍅') and r['last']['dur']>0 and r['last']['mc']==3 and r['last']['pk'],f'[{tag}] 4타임째 줄이 3타임째와 같은 양식·마음 +3',r)
    ok(r['jf']==1,f'[{tag}] 작업일지 중간 기록이 한 타임(f:1)으로',r)
    h=J(pg,"""(()=>{const d=DAYS[dateKey()];const e=d.entries.find(x=>x.tm240&&x.tm240.n===4);return logRow(d.date,e).replace(/<[^>]*>/g,' ').replace(/\\s+/g,' ')})()""")
    ok('4타임째' in h and '🍅' in h and '⏱' in h,f'[{tag}] 4타임째 줄 표시',h)
    # 되돌림
    n=J(pg,"undoMig258()");J(pg,"render()")
    r=J(pg,"(()=>{const d=DAYS[dateKey()];return {hg:d.entries.some(x=>x.name==='하나 그리고 둘'),jf:pget88('-').log.find(r=>r.id==='pjtest').f}})()")
    ok(r['hg'] and r['jf']==0,f'[{tag}] undoMig258 되돌림',(n,r))

with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
