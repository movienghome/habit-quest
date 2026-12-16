# v13.182 시험 — 카드 직접 기록도 타임별 점수 · 📓 작업일지로 구슬·통계 맞추기
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def go(pg,tag):
    J(pg,"""()=>{const a=C.actions.find(a=>a.id==='g9');a.cond=10;a.xp=25;a.gold=10;a.ar2s=[{a:'mind',p:100}];a.tm240=JSON.parse(JSON.stringify(TM240_DEF));save('config')}""");pg.wait_for_timeout(300)
    # 직접 기록: 1번 → 3번 (2~4타임째)
    J(pg,"commit(()=>{applyEntry(curDay(),actEntry(C.actions.find(a=>a.id==='g9'),{}))})")
    J(pg,"commit(()=>{applyEntry(curDay(),actEntry(C.actions.find(a=>a.id==='g9'),{n:3}))})")
    r=J(pg,"""()=>{const es=curDay().entries.filter(e=>e.aid==='g9').reverse();return es.map(e=>[e.tm240.f,e.tm240.n,e.tm240.mc,e.cond,e.mn||1])}""")
    ok(r[0][:3]==[1,1,10] and r[1][:3]==[2,4,12],f'[{tag}] 직접 기록 1번=마음 10 · 3번(2~4타임째)=5+4+3=12',r)
    ok(r[0][4]==1 and r[1][4]==3 and J(pg,"curDay().entries.filter(e=>e.jar==='script').reduce((s,e)=>s+(+e.mn||1),0)")==4,f'[{tag}] 구슬은 타임 수만큼(오늘 기록 기준, 12/15 보충 이주분 제외)',J(pg,"curDay().entries.filter(e=>e.jar==='script').reduce((s,e)=>s+(+e.mn||1),0)"))
    J(pg,"commit(()=>{applyEntry(curDay(),actEntry(C.actions.find(a=>a.id==='g9'),{n:2}))})")
    ok(J(pg,"curDay().entries.find(e=>e.aid==='g9').tm240.mc")==3,f'[{tag}] 그 다음 2번은 5·6타임째(마음 2+1=3)')
    # 작업일지 맞추기
    doc="26.12.08(화) 시놉시스 4\\n26.12.07(월) 노트 5\\n"
    t=J(pg,"parse242('26.12.08 4\\n26.12.07(월) 5\\n26.12.06(일) x 🍅🍅\\n 더 🍅\\n📆 (20) ✒ 🍅\\n26.12.05(토) 🍅')")
    ok(t=={'2026-12-08':4,'2026-12-07':5,'2026-12-06':3,'2026-12-05':1},f'[{tag}] 문서 읽기(숫자 줄·🍅 세기·머리줄 건너뜀)',t)
    J(pg,"pOpen88()");pg.wait_for_timeout(500);J(pg,"(()=>{const f=document.querySelector('#sheetC .p219s');if(f)f.open=true;const d=document.querySelector('#sheetC details.p88d');if(d)d.open=true})()")
    ok(J(pg,"!!document.querySelector('#sheetC [data-p242=open]')"),f'[{tag}] 통계·기록에 맞추기 단추')
    J(pg,"document.querySelector('#sheetC [data-p242=open]').click()");pg.wait_for_timeout(300)
    J(pg,"(()=>{const t=document.querySelector('#sheetC [data-p242t]');t.value='26.12.08 4\\n26.12.07 5\\n';t.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#sheetC [data-p242=scan]').click()})()");pg.wait_for_timeout(300)
    ok('채울 것: 집필 구슬 9' in J(pg,"document.querySelector('#sheetC').innerText.replace(/\\s+/g,' ')") ,f'[{tag}] 미리보기: 집필 구슬 9(4+5) 채울 것',J(pg,"document.querySelector('#sheetC').innerText.replace(/\\s+/g,' ').slice(-200)"))
    J(pg,"document.querySelector('#sheetC [data-p242=fill]').click()");pg.wait_for_timeout(500)
    r=J(pg,"""()=>{const c=(d)=>((DAYS[d]&&DAYS[d].entries)||[]);const m=d=>c(d).filter(e=>e.jar==='script'&&e.mt==='write').reduce((s,e)=>s+(+e.mn||1),0),j=d=>c(d).filter(e=>e.jar==='script'&&e.mt==='journal').length,l=d=>pset88().log.filter(r=>r.d===d&&r.f===1&&/시나리오/.test(r.k)).length;
      return {m:[m('2026-12-08'),m('2026-12-07')],l:[l('2026-12-08'),l('2026-12-07')],j:[j('2026-12-08'),j('2026-12-07')],xp:c('2026-12-08').reduce((s,e)=>s+(e.xp||0),0)}}""")
    ok(r['m']==[4,5] and r['l']==[4,5] and r['j']==[1,1] and r['xp']==0,f'[{tag}] 채우기: 구슬 4·5 · 통계 4·5 · 작업일지 구슬 1·1 · XP 0',r)
    J(pg,"document.querySelector('#sheetC [data-p242=scan]').click()");pg.wait_for_timeout(300)
    ok('채울 것: 집필 구슬 0 · 뽀모 통계 0 · 작업일지 구슬 0' in J(pg,"document.querySelector('#sheetC').innerText.replace(/\\s+/g,' ')"),f'[{tag}] 다시 보면 다 맞음')
    J(pg,"document.querySelector('#sheetC [data-p242=undo]').click()");pg.wait_for_timeout(500)
    r=J(pg,"""()=>{const c=(d)=>((DAYS[d]&&DAYS[d].entries)||[]);return {m:c('2026-12-08').filter(e=>e.jar==='script').length,l:pset88().log.filter(r=>r.d==='2026-12-08').length,mar:(P.marbles.script||[]).length}}""")
    ok(r['m']==0 and r['l']==0,f'[{tag}] 되돌리기',r)
    pg.screenshot(path=f'/tmp/t310-{tag}.png')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
