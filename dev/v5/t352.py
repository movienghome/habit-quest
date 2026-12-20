# v13.225 시험 — 운동 두 번 기록 후 오늘 습관 ✓ 칩이 '가장 늦은 기록'을 지움 · 🗑 지운 기록 보관함 되돌리기 (w266)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
with sync_playwright() as pw:
  for W,H,nm in ((390,800,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg)
    pg.evaluate("""()=>{let a=C.actions.find(x=>x.name==='운동');
      if(!a){a={id:'ex231',name:'운동',type:'good',area:'body',xp:30,gold:5,cond:6,opts:[{id:'str143',name:'💪 근력'},{id:'car143',name:'🏃 유산소'}]};C.actions.push(a)}
      a.wd=[0,1,2,3,4,5,6];save('config');location.hash='tasks';render()}""")
    pg.wait_for_timeout(400)
    for i in range(2):
        pg.evaluate("()=>{sheetCtx=null;doAction(C.actions.find(x=>x.name==='운동'))}");pg.wait_for_timeout(500)
        pg.evaluate("()=>{sheetCtx.v241='pick';sheetCtx.pty241='c';__wk231.draw231()}");pg.wait_for_timeout(100)
        pg.click('[data-w231=exn][data-n=러닝]');pg.wait_for_timeout(150)
        if i==0:pg.evaluate("()=>{const x=sheetCtx.wk.ex.find(z=>z.n==='러닝');x.km=5;x.m=30;x.pc=360;x.seg=[{t:'k',d:1800,km:5,pc:360}]}")
        pg.evaluate("()=>{sheetCtx.v241='fin';sheetCtx.wk.dur=30;__wk231.draw231()}");pg.wait_for_timeout(100)
        pg.click('[data-sheet=ok]');pg.wait_for_timeout(900)
    es=pg.evaluate("()=>curDay().entries.filter(e=>e.wk231).map(e=>({id:e.id,km:e.wk231.ex[0].km||0}))")
    ok(len(es)==2,nm+' 운동 두 번 기록',es)
    paced=[e for e in es if e['km']==5][0];plain=[e for e in es if e['km']!=5][0]
    # 오늘 습관 ✓ 칩의 지우기 대상 = 가장 늦은(페이스 없는 둘째) 기록
    pg.evaluate("()=>{location.hash='tasks';render()}");pg.wait_for_timeout(500)
    rm=pg.evaluate("()=>{const b=[...document.querySelectorAll('.trow.hab [data-rm]')].find(x=>/운동/.test(x.closest('.trow').innerText));return b?b.dataset.rm:null}")
    ok(rm==plain['id'],nm+' ✓ 칩 = 늦게 한(페이스 없는) 기록',[rm,plain['id'],paced['id']])
    pg.evaluate("()=>{const b=[...document.querySelectorAll('.trow.hab [data-rm]')].find(x=>/운동/.test(x.closest('.trow').innerText));b&&b.click()}");pg.wait_for_timeout(500)
    left=pg.evaluate("()=>curDay().entries.filter(e=>e.wk231).map(e=>e.id)")
    ok(left==[paced['id']],nm+' 지운 뒤 페이스 있는 기록이 남음',left)
    ok(pg.evaluate("()=>/되돌리기/.test(document.getElementById('toast').innerText)"),nm+' 알림에 되돌리기')
    ok(pg.evaluate("()=>(C.trash266||[]).length")==1,nm+' 보관함에 1개')
    # 알림 되돌리기
    pg.evaluate("()=>document.querySelector('#toast .tbtn55').click()");pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>curDay().entries.filter(e=>e.wk231).length")==2,nm+' 되돌리기로 두 기록 모두')
    # 보관함 화면: 오늘 한 일 ×로 지움 → 더보기에서 되돌림
    pg.evaluate("()=>{location.hash='home';render()}");pg.wait_for_timeout(500)
    xp0=pg.evaluate("()=>P.xp")
    pg.evaluate("(id)=>document.querySelector(`#actLog [data-rm=\"${id}\"], [data-rm=\"${id}\"].x`).click()",paced['id']);pg.wait_for_timeout(500)
    ok(pg.evaluate("(id)=>!curDay().entries.some(e=>e.id===id)",paced['id']),nm+' × 로 지움')
    pg.evaluate("()=>{location.hash='more';render()}");pg.wait_for_timeout(600)
    ok(pg.evaluate("()=>/지운 기록 1/.test(document.getElementById('tr266').innerText)"),nm+' 더보기에 🗑 지운 기록 1')
    pg.click('[data-tr266open]');pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>/5km/.test(document.getElementById('sheetC').innerText)&&/6'00/.test(document.getElementById('sheetC').innerText)"),nm+' 목록에 거리·페이스',pg.evaluate("()=>document.getElementById('sheetC').innerText.slice(0,120)"))
    pg.screenshot(path=f'/tmp/t352-{nm}.png')
    pg.click('[data-tr266]');pg.wait_for_timeout(600)
    back=pg.evaluate("(id)=>{const e=curDay().entries.find(x=>x.id===id);return e&&e.wk231.ex[0].pc}",paced['id'])
    ok(back==360,nm+' 보관함에서 되돌림(페이스 360초 그대로)',back)
    b.close()
print('ERRS',[e for e in errs if 'PAGEERR' in e][:5])
print('FAILS',len(FAILS),FAILS)
