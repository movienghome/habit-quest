# v13.207 시험 — 주 N회 N을 채운 주에도 오늘·앞날 정한 자리가 시간표에 보임, 지난 날은 옛 규칙
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:
            J(pg,"""()=>{const t=newTask({title:'운동덤'});t.rep={f:'x',n:2};t.list='Lpersonal';t.dur=60;
              const td=midKey68(),ws=weekStart(td);window.__td=td;
              // 이번 주 2회 채움(기록 2일) — 오늘이 아닌 날 둘
              const days=[0,1,2,3,4,5,6].map(i=>addDays(ws,i)).filter(k=>k!==td).slice(0,2);
              t.sl91={};const f1=addDays(td,1),f2=addDays(td,2);t.sl91[f1]='19:00';t.sl91[f2]='';
              saveTask(t);window.__tid=t.id;window.__days=days}""")
            # 채움 흉내: wkCnt91을 2로
            J(pg,"()=>{window.__o=wkCnt91;wkCnt91=function(t,ws){return t.id===window.__tid?2:window.__o(t,ws)}}")
            r=J(pg,"""(()=>{const f1=addDays(window.__td,1),f2=addDays(window.__td,2);const id=window.__tid;
              return {a:tasksOn(f1).some(t=>t.id===id&&t.time==='19:00'),b:tasksOn(f2).some(t=>t.id===id),
                      m:spanDays71(TASKS[id]).includes(f1)}})()""")
            ok(r['a'] and r['b'],f'[{tag}] N 채워도 앞날 자리 보임',r)
            ok(r['m'],f'[{tag}] 월 칸 칩도',r)
            J(pg,"()=>{const t=TASKS[window.__tid];t.sl91[addDays(window.__td,-1)]='08:00';saveTask(t)}")
            r=J(pg,"tasksOn(addDays(window.__td,-1)).some(t=>t.id===window.__tid)")
            ok(r is False or r==False,f'[{tag}] 지난 날은 N 채우면 안 그림(옛 규칙)',r)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
print('FAILS',len(FAILS),FAILS)
