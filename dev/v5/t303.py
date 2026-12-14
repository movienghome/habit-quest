# v13.173 시험 — 할 일 내일은 관리 칩만, 다음 7일은 칩 없음 (t242 대체)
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
 const c2=newTask({title:'내일관리샘플'});c2.care76=1;c2.rep={f:'d',n:3};c2.due=tm;saveTask(c2);
 const rp=newTask({title:'오늘한반복'});rp.rep={f:'d',n:7};rp.last=td;rp.due=d3;saveTask(rp);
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
    ok(not any('Eos' in c or '아침' in c for c in r['chips']) and not any('일퀘샘플' in c for c in r['chips']),f'[{W}] 내일: 루틴·일퀘 칩 없음',r['chips'])
    ok(r['rtRows']==0 and r['rows']==['일반샘플'],f'[{W}] 내일: 루틴 큰 줄 없음·일반 할 일은 그대로',r['rows'])
    ok(pg.evaluate("(()=>{const b=document.querySelector('#tList .f209b .tc131b');const rows=[...document.querySelectorAll('#tList .trow')];return !!b&&/관리 1/.test(b.innerText)&&b.getAttribute('aria-expanded')==='false'&&!document.querySelector('#tList .f209')&&b.compareDocumentPosition(rows[rows.length-1])&2})()"),f'[{W}] 내일: 관리 칩은 목록 밑 `관리 1 ▸` 접힘')
    pg.click('#tList .f209b .tc131b');pg.wait_for_timeout(500)
    r2=info(pg);ok(any('내일관리샘플' in c for c in r2['chips']),f'[{W}] 내일: 눌러 펼치면 관리 칩',r2['chips'])
    pg.click('#tList .f209b .tc131b');pg.wait_for_timeout(300)
    ok(not r['over'],f'[{W}] 가로 넘침 없음')
    go(pg,'week');r=info(pg)
    ok(r['chips']==[] and r['labs']==[],f'[{W}] 다음 7일: 칩 줄 없음',r['chips'])
    ok(r['rtRows']==0,f'[{W}] 다음 7일: 루틴 큰 줄 없음')
    ok(any('일반샘플' in x for x in r['rows']),f'[{W}] 다음 7일: 일반 할 일은 그대로',r['rows'])
    ok(pg.evaluate("(()=>{const e=[...document.querySelectorAll('#tList .trow')].find(r=>/오늘한반복/.test(r.innerText));return !!e&&!e.querySelector('.c106ok')&&!e.classList.contains('dn207')&&!/오늘 함/.test(e.innerText)})()"),f'[{W}] 다음 7일: 오늘 한 반복의 다음 차례는 ✓·오늘 함 없이')
    go(pg,'today');ok(pg.evaluate("!document.querySelector('#tList .f209')"),f'[{W}] 오늘 화면엔 이 줄 없음(옛 칩 그대로)')
    ok(pg.evaluate("!!document.querySelector('#tList .q131')"),f'[{W}] 오늘 일퀘 줄 그대로')
    b.close()
print('FAILS',len(FAILS),FAILS,[e for e in errs if 'favicon' not in e][:3])
