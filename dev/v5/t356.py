# v13.229 시험 — 루틴 타이머 단계 기록 빠짐 안전망(w269) · 편집 화면 '오늘 함' 없앰
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
J=lambda pg,s:pg.evaluate(s)
SET="()=>{const h=Object.values(TASKS).find(t=>t.rid==='r-eos'&&t.status===0);h.rep={f:'d',i:1};h.due=dateKey();saveTask(h);location.hash='home';render()}"
ST="()=>C.routines.find(r=>r.id==='r-eos').steps.map(s=>stDone62(TASKS[s.tid]))"
ENT="()=>(DAYS[dateKey()].entries||[]).filter(e=>e.tid&&TASKS[e.tid]&&isStep62(TASKS[e.tid])).length"
def run_timer(pg,n):
    J(pg,"()=>startRun({routine:C.routines.find(r=>r.id==='r-eos')})");pg.wait_for_timeout(600)
    for i in range(n+1):
        if not J(pg,"()=>!!RUN"):break
        if J(pg,"()=>!!document.querySelector('#huntW')"):J(pg,"()=>{$('huntW').value='70.1'}")
        J(pg,"()=>huntDo('done')");pg.wait_for_timeout(500)
    pg.wait_for_timeout(800)
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    # 1) 평소: 3단계 모두 기록, 안전망이 겹쳐 기록하지 않음
    b,pg=run(pw,W,H);closepops(pg);J(pg,SET);pg.wait_for_timeout(700);closepops(pg)
    run_timer(pg,3)
    ok(all(J(pg,ST)),nm+' 평소: 단계 모두 오늘 함',J(pg,ST));ok(J(pg,ENT)==3,nm+' 평소: 단계 기록 3줄(겹침 없음)',J(pg,ENT))
    b.close()
    # 2) 기록이 빠지는 상황(두 단계 completeTask가 조용히 무시) → 안전망이 다시 기록
    b,pg=run(pw,W,H);closepops(pg);J(pg,SET);pg.wait_for_timeout(700);closepops(pg)
    J(pg,"""()=>{const r=C.routines.find(x=>x.id==='r-eos');window.__bad=[r.steps[0].tid,r.steps[2].tid];const p=completeTask;completeTask=function(t){if(window.__bad.includes(t.id))return;return p.apply(this,arguments)}}""")
    run_timer(pg,3)
    ok(all(J(pg,ST)),nm+' 빠진 단계도 오늘 함',J(pg,ST));ok(J(pg,ENT)==3,nm+' 빠진 단계 기록 되살림(3줄)',J(pg,ENT))
    ok(J(pg,"()=>JSON.parse(localStorage.getItem('hq-rtmiss269')||'[]').length")==2,nm+' 빠진 이유 2건 남김')
    # 3) 편집 화면 단계 줄엔 '오늘 함' 없음, 체크 창엔 있음
    h=J(pg,"()=>{const r=C.routines.find(x=>x.id==='r-eos');return r.steps.map((s,i)=>stRow62(r,s,i,{edit:true})).join('')}")
    ok('오늘 함' not in h and 'st62 ok' not in h,nm+' 편집 줄에 오늘 함 없음')
    h2=J(pg,"()=>{const r=C.routines.find(x=>x.id==='r-eos');return r.steps.map((s,i)=>stRow62(r,s,i,{})).join('')}")
    ok('오늘 함' in h2,nm+' 편집 아닌 줄(상세·루틴 창)은 그대로 오늘 함')
    b.close()
print('FAILS',len(FAILS),FAILS)
