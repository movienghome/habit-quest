# v13.99 시험 — 오늘 한 주 N회 = 끝냄 취급(열린 목록에서 빠지고 끝냄으로) · 안 뜬 지난 뽀모도로 맞춤 안내
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def go(pg,tag):
    J(pg,"""(()=>{const t=newTask({title:'시나리오 쓰기'});t.rep={f:'x',n:5};t.list='Latelier';t.dur=180;t.due=dateKey();saveTask(t);window.__t=t.id;
      const d=DAYS[dateKey()];['19:27','19:57','20:25'].forEach(tm=>d.entries.unshift({id:'x'+tm,kind:'jar',type:'good',name:'병',note:'🍅 시나리오 집필 25분',xp:20,gold:0,t:tm}))})()""")
    ok(J(pg,"retroN207()")==3,f'[{tag}] 시간표에 안 뜬 지난 뽀모도로 3개 셈')
    J(pg,"location.hash='tasks';render()");pg.wait_for_timeout(600)
    row="[...document.querySelectorAll('#tList .trow')].find(x=>/시나리오 쓰기/.test(x.innerText))"
    ok(J(pg,f"getComputedStyle({row}).display")!='none',f'[{tag}] 아직 안 한 날은 열린 목록에 있음')
    J(pg,"(()=>{const u=newTask({title:'다른 일'});u.due=dateKey();saveTask(u);render()})()");pg.wait_for_timeout(300)
    n0=J(pg,"document.querySelector('#tList .tgroup .ghead .c').textContent")
    J(pg,"completeTask(TASKS[window.__t],{direct:1});render()");pg.wait_for_timeout(700)
    ok(J(pg,f"getComputedStyle({row}).display")=='none',f'[{tag}] 오늘 한 주 N회는 열린 목록에서 빠짐(끝냄 취급)')
    n1=J(pg,"document.querySelector('#tList .tgroup .ghead .c').textContent")
    ok(int(n1)==int(n0)-1,f'[{tag}] 그룹 개수도 줄어듦 {n0}→{n1}')
    ok(J(pg,"!!document.querySelector('#tList').innerText.match(/끝냄/)"),f'[{tag}] 끝냄 칸이 있음')
    un=J(pg,"(()=>{const d=DAYS[dateKey()];return d.entries.filter(e=>e.tid===window.__t).length})()")
    ok(un==1,f'[{tag}] 기록은 1줄(하루 1회)',un)
    # 되돌리기: 기록 지우면 다시 열린 목록으로
    J(pg,"(()=>{const k=dateKey();DAYS[k].entries.filter(e=>e.tid===window.__t).forEach(e=>removeEntry(k,e.id));render()})()");pg.wait_for_timeout(700)
    ok(J(pg,f"getComputedStyle({row}).display")!='none' and int(J(pg,"document.querySelector('#tList .tgroup .ghead .c').textContent"))==int(n0),f'[{tag}] 되돌리면 다시 열린 목록·개수 복귀')
    J(pg,"completeTask(TASKS[window.__t],{direct:1});render()");pg.wait_for_timeout(500)
    r=J(pg,"retro207()")
    ok(J(pg,"retroN207()")==0 and r['nt']>=1,f'[{tag}] 맞추기 후 안내 대상 0 · ✓ 블록 맞춤',r)
    pg.screenshot(path=f'/tmp/t239-{tag}.png')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
