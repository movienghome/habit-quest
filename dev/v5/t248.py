# v13.111 시험 — 기기 사본(hq-snap)에만 있는 낡은 할 일(다른 기기에서 지움)이 서버 확인 뒤 사라지는지
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
with sync_playwright() as pw:
    b,pg=run(pw,1100,800)
    pg.wait_for_timeout(2500)
    print(pg.evaluate('[mode,ready]'));pg.evaluate('snapSave()');pg.wait_for_timeout(2200)
    KEY=pg.evaluate('SNAPK')
    snap=pg.evaluate("localStorage.getItem(SNAPK)")
    n0=pg.evaluate("Object.values(TASKS).filter(t=>t.status===0).length")
    ST=dict(json.loads(dump(pg)))
    b.close()
    ok(bool(snap),'기기 사본이 저장됨')
    S=json.loads(snap)
    S['T']['ghost111']={'id':'ghost111','title':'유령 할 일','status':0,'due':'2026-11-23','list':'inbox'}
    pre="localStorage.setItem("+json.dumps(KEY)+","+json.dumps(json.dumps(S))+");"
    b,pg=run(pw,1100,800,pre=pre,store=ST)
    pg.wait_for_timeout(1500)
    ok(pg.evaluate("!TASKS['ghost111']"),'유령 할 일이 지워짐')
    ok(pg.evaluate("(window.GHOST111||[]).length===1"),'유령 기록 1개',pg.evaluate("window.GHOST111"))
    n1=pg.evaluate("Object.values(TASKS).filter(t=>t.status===0).length")
    ok(n1==n0,'진짜 할 일 수는 그대로',(n0,n1))
    b.close()
print('FAILS',len(FAILS),FAILS)
