# v13.102 시험 — 내일·다음 7일 목록에서 루틴·일퀘·관리를 묶음 안 한 줄 칩으로
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
SEED="""(()=>{const td=midKey68(),tm=addDays(td,1),d3=addDays(td,3);
 const hs=Object.values(TASKS).filter(t=>t.rid&&!t.rstep);hs.forEach((t,i)=>{if(i<2){t.due=i?tm:d3;t.time=i?'21:00':'18:00';saveTask(t)}});
 const q=newTask({title:'일퀘샘플'});q.quest=1;q.rep={f:'d',n:1};q.due=tm;saveTask(q);
 const c=newTask({title:'관리샘플'});c.care76=1;c.rep={f:'d',n:3};c.due=addDays(td,4);saveTask(c);
 const n=newTask({title:'일반샘플'});n.due=tm;saveTask(n);
 C.ui.tasks=C.ui.tasks||{};C.ui.tasks.sel='tomorrow';save('config');location.hash='tasks';render()})()"""
def go(pg,sel):
    pg.evaluate(f"C.ui.tasks.sel='{sel}';render()");pg.wait_for_timeout(600)
def info(pg):
    return pg.evaluate("""(()=>{const L=document.getElementById('tList');return {chips:[...L.querySelectorAll('.f209 .c76c')].map(e=>e.innerText.replace(/\\s+/g,' ').trim()),
      rtRows:[...L.querySelectorAll('.trow[data-task]')].filter(r=>TASKS[r.dataset.task]&&TASKS[r.dataset.task].rid).length,
      rows:[...L.querySelectorAll('.trow[data-task]')].map(r=>TASKS[r.dataset.task].title),
      over:document.documentElement.scrollWidth>innerWidth+1, labs:[...L.querySelectorAll('.f209 .q131h')].map(e=>e.innerText)}})()""")
with sync_playwright() as pw:
  for W,H in((1100,900),(390,800)):
    b,pg=run(pw,W,H);pg.evaluate(SEED);pg.wait_for_timeout(900)
    go(pg,'tomorrow');r=info(pg)
    ok(any('Eos' in c for c in r['chips']) and any('일퀘샘플' in c for c in r['chips']),f'[{W}] 내일: 루틴·일퀘가 칩',r['chips'])
    ok(r['rtRows']==0 and r['rows']==['일반샘플'],f'[{W}] 내일: 루틴 큰 줄 없음·일반 할 일은 그대로',r['rows'])
    ok(not any('관리샘플' in c for c in r['chips']),f'[{W}] 내일: 다른 날 관리는 안 섞임')
    ok(not r['over'],f'[{W}] 가로 넘침 없음')
    pg.click('.f209 [data-ctask]');pg.wait_for_timeout(500)
    ok(pg.evaluate("!!document.querySelector('#sheet.on,#sheetC,.sheet.on')&&document.body.innerText.length>0"),f'[{W}] 칩 누르면 열림')
    pg.keyboard.press('Escape');pg.evaluate("closeSheet&&closeSheet()");pg.wait_for_timeout(300)
    go(pg,'week');r=info(pg)
    ok(any('아침 루틴' in c and '수' in c for c in r['chips']) and any('관리샘플' in c for c in r['chips']),f'[{W}] 다음 7일: 루틴(요일·시각)·관리 칩',r['chips'])
    ok(r['rtRows']==0,f'[{W}] 다음 7일: 루틴 큰 줄 없음')
    go(pg,'today');ok(pg.evaluate("!document.querySelector('#tList .f209')"),f'[{W}] 오늘 화면엔 이 줄 없음(옛 칩 그대로)')
    ok(pg.evaluate("!!document.querySelector('#tList .q131')"),f'[{W}] 오늘 일퀘 줄 그대로')
    b.close()
print('FAILS',len(FAILS),FAILS,[e for e in errs if 'favicon' not in e][:3])
