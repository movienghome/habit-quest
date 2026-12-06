# v13.96 시험 — 뽀모도로 카드 같이 기록 + 딴짓 기록·집중률·시간표 칩·주간
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def go(pg,tag):
    J(pg,"""(()=>{window.__aid=cardOf207('작업일지 쓰기').id;const t=newTask({title:'시나리오 쓰기'});t.rep={f:'x',n:5};t.list='Latelier';t.dur=180;saveTask(t);save('config')})()""")
    ok(J(pg,"!!cardOf207('작업일지 쓰기')&&!!cardOf207('일기 쓰기')"),f'[{tag}] 같은 이름 카드 자동 찾음(작업일지 쓰기·일기 쓰기)')
    ok(J(pg,"cardOf207('시나리오 집필')")is None,f'[{tag}] 이름이 다른 종류는 카드 없음(시나리오 집필)')
    J(pg,"pOpen88()");pg.wait_for_timeout(400)
    J(pg,"sheetCtx.p88k='wl';pOpen88(true)");pg.wait_for_timeout(300)
    ok(J(pg,"!!document.querySelector('#sheetC .p207c')") and '작업일지 쓰기' in J(pg,"document.querySelector('#sheetC .p207c').innerText"),f'[{tag}] 시작 화면 🃏 같이 기록할 카드 줄(자동 · 작업일지 쓰기)')
    J(pg,"closeSheet()")
    # 작업일지 한 타임 → 카드 기록
    n0=J(pg,"DAYS[dateKey()].entries.filter(e=>e.aid===window.__aid).length")
    J(pg,"(()=>{const k=pget88().kinds.find(z=>z.name==='작업일지 쓰기');pStart88(k,'work');PM88.t0=Date.now()-25*60000;PM88.s0=Date.now()-25*60000;pTick88(true);if(PM88)pStop88(false)})()")
    ok(J(pg,"DAYS[dateKey()].entries.filter(e=>e.aid===window.__aid).length")==n0+1,f'[{tag}] 작업일지 한 타임 → 카드 1번 기록')
    # 연결 안 함이면 안 기록
    J(pg,"pset88().kinds.find(z=>z.name==='작업일지 쓰기').cid207='-';save('config')")
    J(pg,"(()=>{const k=pget88().kinds.find(z=>z.name==='작업일지 쓰기');pStart88(k,'work');PM88.t0=Date.now()-25*60000;PM88.s0=Date.now()-25*60000;pTick88(true);if(PM88)pStop88(false)})()")
    ok(J(pg,"DAYS[dateKey()].entries.filter(e=>e.aid===window.__aid).length")==n0+1,f'[{tag}] 연결 안 함이면 카드 안 기록')
    # 시나리오: 딴짓 포함 한 타임
    J(pg,"(()=>{const k=pget88().kinds.find(z=>z.name==='시나리오 집필');pStart88(k,'work');PM88.s0=Date.now()-30*60000;PM88.dsOn=null;PM88.ds=[{r:'📱 폰·쇼츠',a:Date.now()-20*60000,b:Date.now()-18*60000}];pSave88()})()")
    J(pg,"pOpen88()");pg.wait_for_timeout(400)
    ok(J(pg,"!!document.querySelector('#sheetC .p207d [data-p88=\"ds:open\"]')"),f'[{tag}] 도는 중 📵 딴짓했어요 버튼',J(pg,"({pm:PM88&&[PM88.phase,PM88.hold,PM88.run,PM88.kind],ps:PSTOP88,sh:$('sheet').hidden,ctx:sheetCtx&&Object.keys(sheetCtx),t:document.querySelector('#sheetC').innerText.slice(0,120)})"))
    J(pg,"document.querySelector('#sheetC [data-p88=\\\"ds:open\\\"]').click()");pg.wait_for_timeout(700)
    ok(J(pg,"document.querySelectorAll('#sheetC .p207r .chipbtn').length")==4,f'[{tag}] 이유 칩 4개')
    J(pg,"document.querySelector('#sheetC [data-p88=\\\"ds:💭 잡생각\\\"]').click()");pg.wait_for_timeout(700)
    ok(J(pg,"!!PM88.dsOn&&PM88.dsOn.r")=='💭 잡생각' and J(pg,"!!document.querySelector('#sheetC [data-p88=\"ds:end\"]')"),f'[{tag}] 이유를 고르면 딴짓 시작 · ↩ 다시 집중 단추')
    J(pg,"PM88.dsOn.a=Date.now()-60000;pTick88(true)")
    J(pg,"document.querySelector('#sheetC [data-p88=\\\"ds:end\\\"]').click()");pg.wait_for_timeout(700)
    ok(J(pg,"!PM88.dsOn&&PM88.ds.length")==2,f'[{tag}] 다시 집중 → 딴짓 구간 2개',J(pg,"PM88.ds.length"))
    J(pg,"PM88.t0=Date.now()-25*60000;pTick88(true)");pg.wait_for_timeout(400)
    r=J(pg,"(()=>{const L=pget88('-').log.filter(x=>x.k==='시나리오 집필');const x=L[L.length-1];return {fr:x.fr,ds:x.ds,pz:x.pz,rs:x.rs,s:x.s}})()")
    ok(r['fr'] is not None and 70<=r['fr']<=90 and r['ds']>=170 and r['pz']>=240,f'[{tag}] 집중률 = (25분−딴짓)/걸린 시간',r)
    ok(J(pg,"!!document.querySelector('#pomoPop88 .rc207')") and '집중률' in J(pg,"document.querySelector('#pomoPop88 .rc207').innerText"),f'[{tag}] 타임 끝 팝업에 집중률 카드',J(pg,"(document.querySelector('#pomoPop88 .rc207')||{innerText:''}).innerText"))
    J(pg,"pAct88('end')")
    J(pg,"pOpen88()");pg.wait_for_timeout(400)
    ok(J(pg,"!!document.querySelector('#sheetC .p207w')") and '이번 주 집중' in J(pg,"document.querySelector('#sheetC .p207w').innerText"),f'[{tag}] 오늘·이번 주 집중 요약',J(pg,"(document.querySelector('#sheetC .p207w')||{innerText:''}).innerText"))
    J(pg,"closeSheet()")
    # 시간표 칩
    J(pg,"(()=>{ui.calSel=dateKey();ui.calAnchor=dateKey();C.ui.cal=C.ui.cal||{};C.ui.cal.mode='1day';save('config');location.hash='calendar';render()})()");pg.wait_for_timeout(1500)
    if not J(pg,'calShown()'):
        pg.get_by_role('button',name='시간표').first.click();pg.wait_for_timeout(1200)
    chip=J(pg,"(()=>{const b=[...document.querySelectorAll('.blk.done')].find(x=>/시나리오 쓰기/.test(x.innerText));return b?{t:b.innerText.replace(/\\s+/g,' '),title:b.title}:null})()")
    ok(chip and '집중' in chip['t'] and '%' in chip['t'],f'[{tag}] 시간표 ✓ 블록에 집중 n% 칩',chip)
    pg.screenshot(path=f'/tmp/t238-{tag}.png')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
