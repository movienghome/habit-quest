# v13.226 시험 — 주 N회 할 일 '🚫 오늘 안/못 함'(마감이 앞날이어도 목록에서 오늘 숨김, 주 횟수·☠ 그대로, 되돌리기, 내일 다시)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
BASE=URL.split('#')[0]
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        globals()['URL']=BASE+'#tasks'
        b,pg=run(pw,W,H)
        try:
            J(pg,"""()=>{const t=newTask({title:'편집강의시험'});t.rep={f:'x',n:3};t.list='Lpersonal';t.dur=120;t.due=addDays(dateKey(),2);saveTask(t);window.__id=t.id;
              const u=newTask({title:'지난주강의시험'});u.rep={f:'x',n:3};u.list='Lpersonal';u.due=addDays(dateKey(),-3);saveTask(u);window.__id2=u.id;render()}""")
            r=J(pg,"(()=>{const t=TASKS[window.__id];return [taskMatches(t,'week'),taskMatches(t,'all')]})()")
            ok(r[0] and r[1],f'[{tag}] 처음엔 다음 7일에 뜸',r)
            J(pg,"skipToday61(TASKS[window.__id])")
            r=J(pg,"(()=>{const t=TASKS[window.__id];return {w:taskMatches(t,'week'),tm:taskMatches(t,'tomorrow'),l:taskMatches(t,'l:Lpersonal'),a:taskMatches(t,'all'),sk:t.skip61,sk0:t.skull||0,due:t.due,n:wkCnt91(t,weekStart(dateKey()))}})()")
            ok(r['w']==False and r['l']==False,f'[{tag}] 오늘 안/못 함 → 목록에서 오늘 숨김',r)
            ok(r['a']==True,f'[{tag}] 전체 목록엔 그대로',r)
            ok(r['sk0']==0 and r['n']==0,f'[{tag}] ☠ 없음·주 횟수 그대로',r)
            ok(J(pg,"/오늘은 안\\/못 함으로 뒀어요/.test(document.getElementById('toast').innerText)"),f'[{tag}] 알림 문구')
            # 되돌리기
            J(pg,"document.querySelector('#toast button')&&document.querySelector('#toast button').click()");pg.wait_for_timeout(200)
            ok(J(pg,"taskMatches(TASKS[window.__id],'week')"),f'[{tag}] 되돌리기 → 다시 뜸')
            # 내일이 되면 다시 뜸(skip61에 어제 날짜만 있음)
            J(pg,"()=>{const t=TASKS[window.__id];t.skip61=[addDays(dateKey(),-1)]}")
            ok(J(pg,"taskMatches(TASKS[window.__id],'week')"),f'[{tag}] 어제 안/못 함은 오늘 숨기지 않음')
            # 마감이 지난 것 = 예전처럼 마감을 다음 주로
            J(pg,"skipToday61(TASKS[window.__id2])")
            r=J(pg,"(()=>{const u=TASKS[window.__id2];return {due:u.due,td:dateKey(),m:taskMatches(u,'today')}})()")
            ok(r['due']>r['td'] and r['m']==False,f'[{tag}] 마감 지난 주 N회는 예전대로 다음 주로',r)
            # 우클릭 메뉴 라벨
            J(pg,"location.hash='tasks'");pg.wait_for_timeout(200)
            J(pg,"()=>{const t=TASKS[window.__id];t.skip61=[];delete t.skip61;saveTask(t);render()}");pg.wait_for_timeout(250)
            J(pg,"taskMenu61(TASKS[window.__id],100,100)")
            ok(J(pg,"[...document.querySelectorAll('.menu61 *,#menu61 *,.ctx61 *')].some(e=>e.children.length===0&&/🚫 오늘 안\\/못 함/.test(e.textContent))") or J(pg,"/🚫 오늘 안\\/못 함/.test(document.body.innerText)"),f'[{tag}] 우클릭 메뉴 라벨 🚫 오늘 안/못 함')
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
print('FAILS',len(FAILS),FAILS)
