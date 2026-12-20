# v13.230 시험 — 홈 `루틴 · n단계`가 ✓ 된 단계 수와 같음(단계 줄이 모자라도)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
J=lambda pg,s:pg.evaluate(s)
HEAD="()=>{const b=document.querySelector('#homeLog .g174h b');return b?b.parentElement.textContent:''}"
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg)
    J(pg,"()=>{const h=Object.values(TASKS).find(t=>t.rid==='r-eos'&&t.status===0);h.rep={f:'d',i:1};h.due=dateKey();saveTask(h)}")
    J(pg,"()=>{const r=C.routines.find(x=>x.id==='r-eos');completeTask(TASKS[r.steps[0].tid],{direct:true})}");pg.wait_for_timeout(500)
    J(pg,"()=>{location.hash='home';render()}");pg.wait_for_timeout(700)
    ok('1단계' in J(pg,HEAD),nm+' 한 단계만: 1단계',J(pg,HEAD))
    # 나머지 두 단계는 ✓만 되고 기록 줄은 없는 상태(몸무게·카드 직접 기록 등)
    J(pg,"()=>{const r=C.routines.find(x=>x.id==='r-eos');r.steps.slice(1).forEach(s=>{const t=TASKS[s.tid];t.last=dateKey();saveTask(t)});render()}");pg.wait_for_timeout(700)
    ok('3단계' in J(pg,HEAD),nm+' ✓ 3개면 3단계',J(pg,HEAD))
    b.close()
print('FAILS',len(FAILS),FAILS)
