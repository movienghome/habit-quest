# v13.231 시험 — 홈 루틴 묶음 n단계 = 요약 줄 (n/m)의 n 이상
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
    J(pg,"()=>startRun({routine:C.routines.find(r=>r.id==='r-eos')})");pg.wait_for_timeout(600)
    for k in ('done','skip','done'):
        J(pg,f"()=>huntDo('{k}')");pg.wait_for_timeout(600)
    pg.wait_for_timeout(700);J(pg,"()=>{location.hash='home';render()}");pg.wait_for_timeout(700)
    ok('2단계' in J(pg,HEAD),nm+' 요약 (2/3) → 머리 2단계',J(pg,HEAD))
    # 요약 줄 숫자가 더 크면(기록 줄이 모자란 날) 머리가 따라감
    J(pg,"()=>{const d=DAYS[dateKey()];const e=d.entries.find(e=>e.kind==='routine');e.name='🌅 Eos · 해 뜰 때 나가기 (5/6)';location.hash='home';render()}");pg.wait_for_timeout(800)
    ok('5단계' in J(pg,HEAD),nm+' 요약 (5/6) → 머리 5단계',J(pg,HEAD))
    b.close()
print('FAILS',len(FAILS),FAILS)
