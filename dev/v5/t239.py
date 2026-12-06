# v13.98 시험 — 오늘 한 주 N회 ○ = ✓ 채움(누르면 취소) · 안 뜬 지난 뽀모도로 맞춤 안내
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
    ok(J(pg,f"!({row}).classList.contains('dn207')"),f'[{tag}] 아직 안 한 날은 빈 ○')
    J(pg,"completeTask(TASKS[window.__t],{direct:1});render()");pg.wait_for_timeout(600)
    ok(J(pg,f"({row}).classList.contains('dn207')") and J(pg,f"({row}).querySelector('.tchk').getAttribute('aria-pressed')")=='true',f'[{tag}] 오늘 하면 ○이 ✓ 채움')
    ch=J(pg,f"getComputedStyle(({row}).querySelector('.tchk'),'::after').content")
    ok('✓' in ch,f'[{tag}] ✓ 글자가 그려짐',ch)
    J(pg,f"({row}).querySelector('.tchk').click()");pg.wait_for_timeout(600)
    ok(J(pg,"DAYS[dateKey()].entries.filter(e=>e.tid===window.__t).length")==0 and J(pg,f"!({row}).classList.contains('dn207')"),f'[{tag}] ✓을 누르면 오늘 기록 취소 · 다시 빈 ○')
    J(pg,f"({row}).querySelector('.tchk').click()");pg.wait_for_timeout(600)
    ok(J(pg,f"({row}).classList.contains('dn207')"),f'[{tag}] 다시 누르면 다시 ✓')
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
