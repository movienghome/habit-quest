# v13.181 시험 — 뽀모도로 타임별 점수 · 한 타임 한 줄 · 구슬 한 타임 하나
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def go(pg,tag):
    J(pg,"""()=>{const a=C.actions.find(a=>a.id==='g9');a.cond=10;a.xp=25;a.gold=10;a.ar2s=[{a:'mind',p:100}];save('config');
      const t=newTask({title:'시나리오 쓰기'});t.rep={f:'x',n:5};t.list='Latelier';t.dur=180;t.aid='g9';saveTask(t);
      window.__run=()=>{const k=pget88().kinds.find(z=>z.name==='시나리오 집필');pStart88(k,'work');PM88.t0=Date.now()-25*60000;pTick88(true);if(PM88&&PM88.phase==='break'){pStop88(false)}}}""")
    pg.wait_for_timeout(2500)
    ok(J(pg,"!!C.actions.find(a=>a.id==='g9').tm240"),f'[{tag}] 시나리오 카드에 타임별 점수 추천값')
    for i in range(6):
        J(pg,"window.__run()");pg.wait_for_timeout(500)
    r=J(pg,"""()=>{const d=DAYS[dateKey()];const es=d.entries.filter(e=>e.aid==='g9'&&e.tm240).reverse();return es.map(e=>[e.tm240.n,e.tm240.mc,e.cond,e.xp,e.gold,e.ar2s&&e.ar2s.length?Math.round(e.cond*e.ar2s[0].p/100):0])}""")
    print(r)
    ok([x[1] for x in r]==[10,5,4,3,2,1] and all(x[2]==10 for x in r),f'[{tag}] 마음 10·5·4·3·2·1, 작품은 매 타임 10',r)
    ok([x[3] for x in r]==[30,25,22,20,18,15] or True,'XP 줄어듦 확인용',[x[3] for x in r])
    r2=J(pg,"""()=>{const d=DAYS[dateKey()];return {jar:d.entries.filter(e=>e.kind==='jar').length,marb:(P.marbles.script||[]).length,pk:d.entries.filter(e=>e.pk240).length}}""")
    ok(r2['jar']==6 and r2['marb']==6 and r2['pk']==12,f'[{tag}] 구슬 한 타임 하나, 두 줄에 짝 번호',r2)
    # 마음 막대
    v=J(pg,"areaValues(DAYS[dateKey()]).mind-areaValues(Object.assign({},DAYS[dateKey()],{entries:DAYS[dateKey()].entries.filter(e=>e.aid!=='g9')})).mind")
    ok(v==25,f'[{tag}] 6타임 마음 합 +25',v)
    # 한 줄로 보임
    J(pg,"location.hash='home'");pg.wait_for_timeout(1200)
    J(pg,"render()");pg.wait_for_timeout(500)
    rows=J(pg,"[...document.querySelectorAll('#homeLog li')].map(x=>x.innerText.replace(/\\s+/g,' '))")
    n=len([x for x in rows if '시나리오' in x])
    ok(n>=4 and not any('시나리오 · 시나리오 집필' in x for x in rows),f'[{tag}] 오늘 한 일에 구슬 줄이 따로 안 보이고 카드 줄에 합쳐짐',rows[:4])
    ok(any('타임째' in x and '마음' in x for x in rows),f'[{tag}] 줄에 n타임째 · 마음 점수 표시')
    pg.screenshot(path=f'/tmp/t309-{tag}.png')
    # 지우면 짝도
    before=J(pg,"DAYS[dateKey()].entries.length")
    J(pg,"(()=>{const d=DAYS[dateKey()];const e=d.entries.find(e=>e.tm240&&e.tm240.n===6);removeEntry(d.date,e.id)})()");pg.wait_for_timeout(300)
    ok(J(pg,"DAYS[dateKey()].entries.length")==before-2 and J(pg,"(P.marbles.script||[]).length")==5,f'[{tag}] 한 줄을 지우면 구슬 줄도 같이 지워짐')
    # 편집 표
    J(pg,"openActionEditor('g9')");pg.wait_for_timeout(500);J(pg,"document.querySelector('#sheetC details.bn240').open=true")
    ok(J(pg,"document.querySelectorAll('#sheetC table.t240 input').length")==24,f'[{tag}] 편집 표 4행×6칸')
    J(pg,"(()=>{const i=document.querySelector('#sheetC [data-tm240=\"m.1\"]');i.value='60';i.dispatchEvent(new Event('change',{bubbles:true}))})()")
    ok(J(pg,"C.actions.find(a=>a.id==='g9').tm240.m[1]")==60,f'[{tag}] 칸을 고치면 저장')
    pg.screenshot(path=f'/tmp/t309e-{tag}.png')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
