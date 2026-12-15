# v13.177 시험 — 뽀모도로 첫 타임 구슬 중복 방지 · 카드 🎁 보너스(하루 n타임·주 n일) · 편집 칸
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def go(pg,tag):
    J(pg,"""()=>{const t=newTask({title:'시나리오 쓰기'});t.rep={f:'x',n:5};t.list='Latelier';t.dur=180;t.aid='g9';saveTask(t);
      window.__run=()=>{const k=pget88().kinds.find(z=>z.name==='시나리오 집필');pStart88(k,'work');PM88.t0=Date.now()-25*60000;pTick88(true);if(PM88&&PM88.phase==='break'){pStop88(false)}}}""")
    pg.wait_for_timeout(2500)
    ok(J(pg,"!!(C.actions.find(a=>a.id==='g9').bn240)&&C.mig240===1"),f'[{tag}] 시나리오 25분 집필 카드에 추천 보너스가 한 번 달림')
    J(pg,"window.__run()");pg.wait_for_timeout(500)
    r=J(pg,"""()=>{const d=DAYS[dateKey()];return {marb:d.entries.filter(e=>e.jar).reduce((s,e)=>s+(+e.mn||1),0),P:(P.marbles.script||[]).length,bonus:d.entries.filter(e=>e.bk240).length}}""")
    ok(r['marb']==1 and r['P']==1,f'[{tag}] 첫 타임: 구슬은 1개(할 일 카드 구슬 안 붙음)',r)
    for i in range(3):
        J(pg,"window.__run()");pg.wait_for_timeout(500)
    r=J(pg,"""()=>{const d=DAYS[dateKey()];return {n:d.entries.filter(e=>e.bk240&&/pm4/.test(e.bk240)).length,P:(P.marbles.script||[]).length,xp:d.entries.filter(e=>e.bk240).map(e=>e.xp+'/'+e.gold)}}""")
    ok(r['n']==1 and r['P']==4,f'[{tag}] 4타임째에 하루 4타임 보너스 한 번 · 구슬 4개',r)
    J(pg,"window.__run()");pg.wait_for_timeout(400)
    ok(J(pg,"DAYS[dateKey()].entries.filter(e=>e.bk240&&/pm4/.test(e.bk240)).length")==1,f'[{tag}] 5타임째에 또 안 줌')
    J(pg,"window.__run()");pg.wait_for_timeout(400)
    ok(J(pg,"DAYS[dateKey()].entries.filter(e=>e.bk240&&/pm6/.test(e.bk240)).length")==1,f'[{tag}] 6타임째에 6타임 보너스')
    # 주 며칠: 어제·그저께 카드 기록을 흉내(같은 주 안)
    J(pg,"""()=>{const ws=weekStart(dateKey());window.__days=[0,1,2,3,4,5,6].map(i=>addDays(ws,i)).filter(k=>k!==dateKey());}""")
    r=J(pg,"""()=>{const ws=weekStart(dateKey());return DAYS[dateKey()].entries.filter(e=>e.bk240&&/wk/.test(e.bk240)).map(e=>e.bk240.split('|')[1])}""")
    ok(r==[] ,f'[{tag}] 오늘 하루만으로는 주 3일 보너스 안 줌',r)
    J(pg,"""()=>{const ks=window.__days.slice(0,2);ks.forEach(k=>{DAYS[k]=DAYS[k]||{date:k,entries:[]};DAYS[k].entries.push({id:'x'+k,kind:'act',type:'good',aid:'g9',name:'시나리오 25분 집필',xp:25,gold:0,cond:0})});
      commit(()=>{applyEntry(curDay(),actEntry(C.actions.find(a=>a.id==='g9'),{}))})}""");pg.wait_for_timeout(300)
    r=J(pg,"DAYS[dateKey()].entries.filter(e=>e.bk240&&/wk/.test(e.bk240)).map(e=>e.bk240.split('|')[1]).sort()")
    ok(r==['wk3'],f'[{tag}] 같은 주 3일째에 주 3일 보너스 한 번',r)
    J(pg,"commit(()=>{applyEntry(curDay(),actEntry(C.actions.find(a=>a.id==='g9'),{}))})");pg.wait_for_timeout(200)
    ok(J(pg,"DAYS[dateKey()].entries.filter(e=>e.bk240&&/wk3/.test(e.bk240)).length")==1,f'[{tag}] 또 기록해도 같은 주 보너스는 다시 안 줌')
    # 편집 칸
    J(pg,"openActionEditor('g9')");pg.wait_for_timeout(500)
    ok(J(pg,"!!document.querySelector('#sheetC details.bn240')"),f'[{tag}] 카드 편집에 🎁 보너스 접힘 칸')
    ok('4타임' in J(pg,"document.querySelector('#sheetC details.bn240 summary').innerText"),f'[{tag}] 요약에 규칙이 보임',J(pg,"document.querySelector('#sheetC details.bn240 summary').innerText"))
    J(pg,"document.querySelector('#sheetC details.bn240').open=true")
    J(pg,"(()=>{const i=document.querySelector('#sheetC [data-bn240=\"pm.0.n\"]');i.value='3';i.dispatchEvent(new Event('change',{bubbles:true}))})()")
    ok(J(pg,"C.actions.find(a=>a.id==='g9').bn240.pm[0].n")==3,f'[{tag}] 칸을 고치면 카드에 저장')
    J(pg,"document.querySelector('#sheetC [data-bn240off]').click()");pg.wait_for_timeout(200)
    ok(J(pg,"C.actions.find(a=>a.id==='g9').bn240")is None,f'[{tag}] 모두 끄기')
    pg.screenshot(path=f'/tmp/t305-{tag}.png')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
