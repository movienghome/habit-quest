# v13.157 시험 — 운동 기록 강화 2차: 러닝 구간·프로그램(런데이)·인터벌 만들기·워치 랩 붙여넣기·루틴 저장 (w231)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
LAPS="""5:00 0.40 12'30 98
3:00 0.46 6'31 148
1:30 0.12 12'30 128
3:00 0.45 6'40 152
5:00 0.38 13'10 105"""
def V(pg,v,ty=None,src=None):
    pg.evaluate("([v,ty,src])=>{sheetCtx.v241=v;if(ty)sheetCtx.pty241=ty;if(src)sheetCtx.src241=src;sheetCtx.op241=null;__wk231.draw231()}",[v,ty,src]);pg.wait_for_timeout(100)
def OP(pg,n):
    pg.evaluate("(n)=>{sheetCtx.v241='plan';sheetCtx.op241=sheetCtx.wk.ex.findIndex(x=>x.n===n);__wk231.draw231()}",n);pg.wait_for_timeout(100)
with sync_playwright() as pw:
  for W,H,nm in ((390,800,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg)
    pg.evaluate("""()=>{let a=C.actions.find(x=>x.name==='운동');
      if(!a){a={id:'ex231',name:'운동',type:'good',area:'body',xp:30,gold:5,cond:6,opts:[{id:'str143',name:'💪 근력'},{id:'car143',name:'🏃 유산소'}]};C.actions.push(a)}
      const t=newTask({title:'운동',due:dateKey()});t.status=0;t.aid=a.id;t.rep={f:'x',n:3};saveTask(t);window.__ex=t.id;location.hash='home';render()}""")
    pg.wait_for_timeout(500)
    pg.evaluate("()=>{sheetCtx=null;completeTask(TASKS[window.__ex],{})}");pg.wait_for_timeout(400)
    V(pg,'pick','c')
    pg.click('[data-w231=exn][data-n=러닝]');pg.wait_for_timeout(150);OP(pg,'러닝')
    ok(pg.evaluate("()=>!!document.querySelector('[data-w231=sgon]')"),nm+' 러닝에 `구간으로 기록` 단추')
    pg.click('[data-w231=sgon]');pg.wait_for_timeout(150)
    # 붙여넣기
    pg.click('[data-w231=sgpaste]');pg.fill('#wk231paste',LAPS);pg.click('[data-w231=sgpok]');pg.wait_for_timeout(200)
    x=pg.evaluate("()=>sheetCtx.wk.ex.find(e=>e.n==='러닝')")
    ok(len(x['seg'])==5 and x['seg'][0]['t']=='w' and x['seg'][4]['t']=='c',nm+' 랩 5줄 → 웜업…쿨다운',[g['t'] for g in x['seg']])
    ok(x['seg'][2]['t']=='k' and x['seg'][1]['t']=='r',nm+' 느린 구간은 걷기로 짐작',[g['t'] for g in x['seg']])
    ok(x['seg'][1]['hr']==148 and abs(x['km']-1.81)<0.02 and x['m']==18,nm+' 구간 합이 km·분에 맞춰짐',(x['km'],x['m']))
    ok(pg.evaluate("()=>/오늘 러닝/.test(document.getElementById('rsum231').innerText)&&/17분|17:30/.test(document.getElementById('rsum231').innerText.replace('18분','17분'))"),nm+' 맨 위 오늘 러닝 요약',pg.evaluate("()=>document.getElementById('rsum231').innerText"))
    # 구간 칸 직접 고치기: 달림1 거리 0.50 → 페이스 자동
    pg.fill('[data-sg=km][data-i="1"]','0.50');pg.dispatch_event('[data-sg=km][data-i="1"]','change');pg.wait_for_timeout(150)
    ok(pg.evaluate("()=>sheetCtx.wk.ex.find(e=>e.n==='러닝').seg[1].km")==0.5,nm+' 거리 직접 고침')
    pg.fill('[data-sg=pc][data-i="1"]',"6'00");pg.dispatch_event('[data-sg=pc][data-i="1"]','change');pg.wait_for_timeout(150)
    ok(pg.evaluate("()=>sheetCtx.wk.ex.find(e=>e.n==='러닝').seg[1].pc")==360,nm+' 페이스 직접 적기(6′00″)')
    # 종류 바꾸기
    pg.click('[data-w231=sgty][data-i="2"]');pg.wait_for_timeout(100)
    ok(pg.evaluate("()=>sheetCtx.wk.ex.find(e=>e.n==='러닝').seg[2].t")=='c',nm+' 구간 종류 눌러 바꿈(걷기→쿨다운)')
    pg.click('[data-w231=sgty][data-i="2"]');pg.click('[data-w231=sgty][data-i="2"]');pg.click('[data-w231=sgty][data-i="2"]');pg.wait_for_timeout(100)
    # 프로그램 저장
    pg.click('[data-w231=pgnew]');pg.fill('#wk231pn','런데이 초보 30분');pg.click('[data-w231=pgsave]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>C.wk231p&&C.wk231p[0].n==='런데이 초보 30분'&&C.wk231p[0].segs.length===5")==True,nm+' 프로그램 틀 저장(시간·종류만)')
    ok(pg.evaluate("()=>sheetCtx.wk.ex.find(e=>e.n==='러닝').pg.n")=='런데이 초보 30분',nm+' 이 러닝에 프로그램 이름·회차')
    # 인터벌 만들기
    pg.click('[data-w231=pgfree]');pg.evaluate("()=>{sheetCtx.wk.ex.find(e=>e.n==='러닝').seg=[]}");pg.fill('[data-iv=n]','3');pg.dispatch_event('[data-iv=n]','change');pg.click('[data-w231=sgmk]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>sheetCtx.wk.ex.find(e=>e.n==='러닝').seg.map(g=>g.t).join('')")=='rkrkr',nm+' 인터벌 3세트 → 달림·쉼 반복(끝 쉼 없음)')
    # 워치 전체값
    pg.click('[data-w231=sgwt]');pg.fill('[data-wt=km]','3.46');pg.dispatch_event('[data-wt=km]','change');pg.fill('[data-wt=pc]',"8'40");pg.dispatch_event('[data-wt=pc]','change');pg.wait_for_timeout(150)
    ok(pg.evaluate("()=>{const w=sheetCtx.wk.ex.find(e=>e.n==='러닝').wt;return w&&w.km===3.46&&w.pc===520}"),nm+' 워치 전체값(거리·평균 페이스)')
    # 구간 되돌려 저장 — 붙여넣기 다시
    pg.click('[data-w231=sgpaste]');pg.fill('#wk231paste',LAPS);pg.click('[data-w231=sgpok]');pg.wait_for_timeout(150)
    V(pg,'pick','s');pg.click('[data-w231=exn][data-n=스쿼트]');pg.wait_for_timeout(100);V(pg,'plan')
    # 루틴 저장
    pg.click('[data-w231=rtnew]');pg.fill('#wk231rn','하체+러닝');pg.click('[data-w231=rtsave]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>C.wk231r&&C.wk231r[0].n==='하체+러닝'&&C.wk231r[0].ex.length===2")==True,nm+' 루틴 저장')
    pg.screenshot(path=f'/tmp/t292-run-{nm}.png')
    V(pg,'fin');pg.click('[data-sheet=ok]');pg.wait_for_timeout(1200)
    e=pg.evaluate("()=>curDay().entries.find(x=>x.wk231)")
    rn=[z for z in e['wk231']['ex'] if z['n']=='러닝'][0]
    ok(len(rn['seg'])==5 and rn['km']>1.7 and rn.get('wt',{}).get('km')==3.46,nm+' 저장된 기록에 구간·워치값',len(rn['seg']))
    pg.wait_for_timeout(300)
    # 몸 화면 달력 → 날짜 상세에 평균 페이스
    pg.evaluate("()=>{location.hash='body';render()}");pg.wait_for_timeout(900)
    pg.evaluate("()=>document.querySelector('#wk231 .d231.td').click()");pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>/평균 \\d+′\\d+″/.test(document.getElementById('sheetC').innerText)"),nm+' 날짜 상세에 러닝 평균 페이스')
    pg.screenshot(path=f'/tmp/t292-day-{nm}.png')
    # 새 기록: 루틴 불러오기 + 프로그램 복사(회차 +1)
    pg.evaluate("()=>{closeSheet();sheetCtx=null;const t=newTask({title:'운동',due:dateKey()});t.status=0;t.aid='ex231';t.rep={f:'x',n:3};saveTask(t);completeTask(t,{})}");pg.wait_for_timeout(400)
    V(pg,'pick',None,'rt')
    ok(pg.evaluate("()=>!!document.querySelector('[data-w231=rtload]')"),nm+' 새 기록 창 → 📋 내 루틴 탭')
    pg.click('[data-w231=rtload]');pg.wait_for_timeout(200)
    w=pg.evaluate("()=>sheetCtx.wk")
    ok([z['n'] for z in w['ex']]==['러닝','스쿼트'] or sorted(z['n'] for z in w['ex'])==['러닝','스쿼트'],nm+' 루틴 불러오기(종목·세트)',[z['n'] for z in w['ex']])
    r=[z for z in w['ex'] if z['n']=='러닝'][0]
    ok(len(r['seg'])==5 and all(g['km']==0 for g in r['seg']),nm+' 구간은 시간·종류만 복사(거리·페이스 비움)')
    b.close()
print('ERRS',[e for e in errs if 'PAGEERR' in e][:5])
print('FAILS',len(FAILS),FAILS)
