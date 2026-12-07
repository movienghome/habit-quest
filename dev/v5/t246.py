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

def go2(pg,tag):
    # (a) 같은 카드를 쓰는 다른 할 일(R)의 기록 때문에 계획(P)이 '한 것'으로 오해되지 않음
    J(pg,"""(()=>{C.actions.push({id:'ck246',name:'시나리오 쓰기',type:'good',area:'make',cond:3,gold:2,xp:6});
      const r=newTask({title:'시나리오 쓰기'});r.rep={f:'x',n:5};r.aid='ck246';r.list='Latelier';saveTask(r);
      const p=newTask({title:'시나리오 쓰기'});p.due=dateKey();p.time='09:00';p.dur=180;p.aid='ck246';saveTask(p);window.__p=p.id;
      completeTask(r,{direct:1});
      const c=pset88();['14:30','15:00'].forEach(a=>c.log.push({id:'q'+a,d:dateKey(),k:'시나리오 집필',s:1500,f:1,a:a}));save('config')})()""")
    J(pg,"window.rec210()");pg.wait_for_timeout(500)
    ok(J(pg,"TASKS[window.__p].status")==2,f'[{tag}] 같은 카드를 쓰는 다른 할 일 기록이 있어도 9시 계획을 끝냄')
    # (b) 운동: 같은 이름 ✓ 블록이 있으면 열린 계획 블록은 안 그림
    J(pg,"""(()=>{const x=newTask({title:'운동'});x.rep={f:'x',n:2};x.sl91={[dateKey()]:'18:30'};x.dur=60;x.due=dateKey();x.list='Latelier';saveTask(x);window.__x=x.id;
      const y=newTask({title:'운동'});y.rep={f:'x',n:2};y.time='18:30';y.dur=60;y.list='Latelier';saveTask(y);completeTask(y,{direct:1})})()""")
    J(pg,"(()=>{ui.calSel=dateKey();ui.calAnchor=dateKey();C.ui.cal=C.ui.cal||{};C.ui.cal.mode='1day';save('config');location.hash='calendar';render()})()");pg.wait_for_timeout(1500)
    if not J(pg,'calShown()'):
        pg.get_by_role('button',name='시간표').first.click();pg.wait_for_timeout(1200)
    n=J(pg,"[...document.querySelectorAll('#calPane .tgcol .blk')].filter(b=>/운동/.test(b.innerText)).map(b=>b.classList.contains('done')?'done':'plan')")
    ok(n.count('plan')==0 and n.count('done')>=1,f'[{tag}] 운동: ✓ 블록이 있으면 같은 이름 열린 계획 블록은 없음',n)
    # (c) 하그둘 만남은 시나리오 쓰기만
    J(pg,"""(()=>{const k=dateKey();const t=TASKS[window.__x];t.sl91=t.sl91||{};t.sl91[k]=t.sl91[k]||'18:30';const h=newTask({title:'시나리오 쓰기'});h.rep={f:'x',n:5};h.sl91={[k]:'09:00'};saveTask(h);window.__h=h.id;daySheet120(window.__x,k)})()""")
    pg.wait_for_timeout(300)
    ok(not J(pg,"!!document.querySelector('#sheetC [data-d120=\"hg\"]')"),f'[{tag}] 운동 날 시트에 하그둘 만남 단추 없음')
    J(pg,"closeSheet();daySheet120(window.__h,dateKey())");pg.wait_for_timeout(300)
    ok(J(pg,"!!document.querySelector('#sheetC [data-d120=\"hg\"]')"),f'[{tag}] 시나리오 쓰기 날 시트엔 하그둘 만남 단추 있음')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:400])
        b.close();b,pg=run(pw,W,H)
        try:go2(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:400])
        b.close()
    ok(not [x for x in errs if 'PAGEERR' in x],'페이지 오류 없음')
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
