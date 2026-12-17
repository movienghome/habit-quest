# v13.203 시험 — 시간표 종일 칸 끝낸 일퀘·습관 줄 합치기
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def go(pg,tag):
    J(pg,"""()=>{const mk=(n,q,h)=>{const t=newTask({title:n,rep:{f:'d',i:1}});t.hab=1;if(q)t.quest=1;t.due=dateKey();saveTask(t);return t};
      window.__ids=[mk('가계부 기록',1),mk('채소 한 번 먹기',1),mk('물 마시기',0),mk('스트레칭',0)].map(t=>t.id);
      const o=newTask({title:'수만 미팅',rep:{f:'d',i:1}});o.due=dateKey();saveTask(o);window.__o=o.id;
      const s=newTask({title:'혼자 일퀘',rep:{f:'d',i:1}});s.hab=1;s.quest=1;s.due=dateKey();saveTask(s);window.__s=s.id}""")
    J(pg,"""()=>{[...window.__ids,window.__o].forEach(id=>completeTask(TASKS[id]))}""")
    J(pg,"(()=>{ui.calSel=dateKey();ui.calAnchor=dateKey();C.ui.cal=C.ui.cal||{};C.ui.cal.mode='1day';save('config');location.hash='calendar';render()})()");pg.wait_for_timeout(1500)
    if not J(pg,'calShown()'):
        J(pg,"document.querySelector('#t84tt').click()");pg.wait_for_timeout(1200)
    r=J(pg,"""({g:[...document.querySelectorAll('.g256')].map(x=>x.textContent.trim()),dd:[...document.querySelectorAll('.dd84')].map(x=>x.textContent.trim()),m:C.ui.cal.mode})""")
    ok(len(r['g'])==2 and r['g'][0].startswith('✓ ☑ 일퀘 2') and r['g'][1].startswith('✓ 🔁 습관 2'),f'[{tag}] 일퀘 줄·습관 줄 하나씩',r)
    ok(not any('가계부' in x and not x.startswith('✓ ☑') for x in r['dd']) ,f'[{tag}] 낱개 일퀘 칩이 사라짐',r['dd'])
    J(pg,"""()=>{completeTask(TASKS[window.__s])}""");pg.wait_for_timeout(500)
    J(pg,"render()");pg.wait_for_timeout(600)
    r=J(pg,"""({g:[...document.querySelectorAll('.g256')].map(x=>x.textContent.trim()),dd:[...document.querySelectorAll('.dd84')].map(x=>x.textContent.trim())})""")
    ok(r['g'][0].startswith('✓ ☑ 일퀘 3'),f'[{tag}] 일퀘 3개로 늘어남',r['g'])
    ok(any('수만 미팅' in x for x in r['dd']),f'[{tag}] 일반 반복 일은 그대로',r['dd'])
    J(pg,"document.querySelector('.g256').click()");pg.wait_for_timeout(400)
    tx=J(pg,"(document.querySelector('#sheetC')||document.body).innerText")
    ok('끝낸 ☑ 일퀘' in tx and '가계부 기록' in tx and '혼자 일퀘' in tx,f'[{tag}] 누르면 목록 창',tx[:100].replace('\n',' '))
    J(pg,"document.querySelector('[data-o173]').click()");pg.wait_for_timeout(500)
    ok(J(pg,"!!document.querySelector('#sheetC .tpanel, #sheetC form')"),f'[{tag}] 이름 누르면 상세')
    pg.screenshot(path=f'/tmp/g256-{tag}.png')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
