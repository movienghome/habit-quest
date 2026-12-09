# v13.112 시험 — 🍅 여러 기기 중복 기록 막기(w213) + 알림 설정 칸
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
STALE="""(()=>{const k=pget88().kinds[0];const now=Date.now();
 PM88={kid:k.id,kind:k.name,phase:'work',dur:25*60000,acc:0,run:true,t0:now-30*60000,s0:now-30*60000,ds:[],dsOn:0,n:0,w5:0,jar:'',mt:'',dev:'other'};PSTOP88=0;WAIT213={id:'',t:0};LATE213={id:'',t:0};
 C.pomo88=C.pomo88||{};C.pomo88.log=[];return k.name})()"""
with sync_playwright() as pw:
  for W,H,tag in((1100,800,'pc'),(390,780,'ph')):
    b,pg=run(pw,W,H)
    # 1) 오래 닫혀 있던 기기: 끝난 지 오래된 타이머는 바로 끝내지 않고 기다림 → 6초 뒤 한 번만
    pg.evaluate(STALE);pg.wait_for_timeout(1500)
    ok(pg.evaluate("C.pomo88.log.length===0&&!PM88.hold&&PM88.phase==='work'"),f'[{W}] 늦게 깬 기기는 바로 끝내지 않음')
    pg.wait_for_timeout(6500)
    ok(pg.evaluate("C.pomo88.log.filter(r=>r.f===1).length===1"),f'[{W}] 기다린 뒤 한 번 기록',pg.evaluate("C.pomo88.log.length"))
    # 2) 다른 기기가 같은 타임을 이미 기록했으면 기록·쉬기 시작 안 함
    pg.evaluate(STALE)
    pg.evaluate("(()=>{C.pomo88.log.push({id:pCid213(),k:PM88.kind,s:1500,f:1,m:0,d:gk76()})})()")
    pg.wait_for_timeout(8000)
    ok(pg.evaluate("C.pomo88.log.length===1"),f'[{W}] 이미 기록된 타임은 또 안 적음')
    ok(pg.evaluate("!PM88||(PM88.phase==='work'&&!PM88.hold)"),f'[{W}] 자동 쉬기 안 시작',pg.evaluate("PM88&&PM88.phase"))
    # 3) 같은 번호 두 번 → 한 줄
    pg.evaluate("PM88=null;C.pomo88.log=[];pLog88({id:'pcX',k:'a',s:60,f:1,m:0});pLog88({id:'pcX',k:'a',s:60,f:1,m:0})")
    ok(pg.evaluate("C.pomo88.log.length===1"),f'[{W}] 같은 id 두 번 → 한 줄')
    # 4) 제때 끝나는 타이머는 지연 없음
    pg.evaluate("(()=>{const k=pget88().kinds[0];C.pomo88.log=[];pStart88(k,'work');PM88.t0=Date.now()-PM88.dur+300;PM88.s0=PM88.t0})()")
    pg.wait_for_timeout(1500)
    ok(pg.evaluate("C.pomo88.log.length===1"),f'[{W}] 제때 끝은 바로 기록')
    # 5) 알림 설정 칸
    pg.evaluate("PM88=null;pOpen88()");pg.wait_for_timeout(400)
    pg.evaluate("document.querySelector('.p88d:last-of-type, details.p88d:nth-of-type(2)')&&0")
    ok(pg.evaluate("!!document.querySelector('#sheetC .n213')"),f'[{W}] ⚙ 알림 안내 칸')
    ok(pg.evaluate("notify213('t','b')===false||true")  ,f'[{W}] notify213 오류 없음')
    b.close()
print([e for e in errs if 'favicon' not in e][:5])
print('FAILS',len(FAILS),FAILS)
