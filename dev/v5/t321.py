# v13.193 시험 — 첫 타임 기록 모양 통일 · 기록 창 점수 설명
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def go(pg,tag):
    J(pg,"""()=>{const a=C.actions.find(a=>a.id==='g9');a.cond=10;a.xp=25;a.gold=10;a.ar2s=[{a:'mind',p:50}];a.tm240=JSON.parse(JSON.stringify(TM240_DEF));save('config');
      const t=newTask({title:'시나리오'});t.rep={f:'x',n:5};t.list='Latelier';t.dur=180;t.aid='g9';saveTask(t);window.__tid=t.id;
      window.__run=()=>{go137(TASKS[window.__tid]);PM88.t0=Date.now()-25*60000;pTick88(true);if(PM88&&PM88.phase==='break'){pStop88(false)}}}""")
    pg.wait_for_timeout(1500)
    for i in range(3):
        J(pg,"window.__run()");pg.wait_for_timeout(600)
    r=J(pg,"""()=>{const d=DAYS[dateKey()];return d.entries.filter(e=>e.kind==='act'&&e.tm240).map(e=>({n:e.tm240.n,note:e.note||'',dur:e.dur||0,st:e.st||'',h:logRow(d.date,e)}))}""")
    ok(len(r)==3 and all(x['note'].startswith('🍅') and x['dur']==25 and x['st'] for x in r),f'[{tag}] 1~3타임 모두 🍅 메모·25분·시작 시각',[(x['n'],x['note'],x['dur']) for x in r])
    ok(all('🍅' in x['h'] and '⏱25분' in x['h'] for x in r),f'[{tag}] 세 줄 모두 🍅·⏱ 표시')
    # 옛 기록 흉내: 1타임 줄에서 note·dur·st 제거 → 이주
    J(pg,"""()=>{const d=DAYS[dateKey()];const e=d.entries.find(e=>e.tm240&&e.tm240.n===1);const nn=clone(e);delete nn.note;delete nn.dur;delete nn.st;replaceEntry(d.date,e,nn);C.mig249=0}""")
    J(pg,"render()");pg.wait_for_timeout(600)
    e1=J(pg,"(()=>{const e=DAYS[dateKey()].entries.find(e=>e.tm240&&e.tm240.n===1);return {note:e.note,dur:e.dur,st:e.st,bk:(C.mig249bk||[]).length}})()")
    ok(e1['note'] and e1['dur']==25 and e1['bk']==1,f'[{tag}] 옛 1타임 줄을 한 번짜리로 맞춤',e1)
    # 기록 창
    J(pg,"(()=>{const d=DAYS[dateKey()];const e=d.entries.find(e=>e.tm240&&e.tm240.n===2);openDoneSheet({edit:{date:d.date,id:e.id}})})()");pg.wait_for_timeout(500)
    tx=J(pg,"(document.querySelector('.ex249')||{}).innerText||''")
    print(tx)
    ok('2타임째' in tx and '× 작품 비율' in tx and '타임 비율 50%' in tx and 'XP' in tx and '골드' in tx,f'[{tag}] 기록 창에 점수 설명(비율 풀이)')
    ok(J(pg,"document.querySelectorAll('.ex249t td.on').length")==4,f'[{tag}] 비율표에서 이 타임 칸 강조')
    pg.screenshot(path=f'/tmp/t321-{tag}.png')
    J(pg,"closeSheet()")
    # 구슬 아닌 일반 기록도 설명
    J(pg,"(()=>{const d=DAYS[dateKey()];const e=d.entries.find(e=>e.kind==='quest')||d.entries.find(e=>e.kind==='jar');if(e)openDoneSheet({edit:{date:d.date,id:e.id}})})()");pg.wait_for_timeout(300)
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
