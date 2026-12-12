# v13.133 시험 — 루틴 타이머를 기록 없이 그만둬도 끝낸 단계가 있으면 오늘 한 걸로(w226)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
SET="""()=>{const h=Object.values(TASKS).find(t=>t.rid==='r-eos'&&t.status===0);h.rep={f:'d',i:1};h.due=dateKey();h.time='06:30';saveTask(h);location.hash='home';render()}"""
HEAD="()=>{const h=Object.values(TASKS).find(t=>t.rid==='r-eos'&&t.status===0);return h?h.due:null}"
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    for seq,expect in ((['done','skip','quit'],True),(['skip','skip','quit'],False)):
      b,pg=run(pw,W,H);closepops(pg)
      pg.evaluate(SET);pg.wait_for_timeout(800);closepops(pg)
      pg.click('#htList [data-rt198]');pg.wait_for_timeout(600)
      for k in seq:
          if k=='quit':
              pg.evaluate("()=>{endRun()}")
          else:
              pg.evaluate("(k)=>{const b=document.querySelector('#hunt [data-hunt='+k+']');b&&b.click()}",k)
          pg.wait_for_timeout(700);closepops(pg)
      pg.wait_for_timeout(500)
      td=pg.evaluate("()=>dateKey()");due=pg.evaluate(HEAD)
      moved=due is not None and due>td
      ok(moved==expect,f'{nm} {seq}: 그만둔 뒤 루틴 {"넘어감" if expect else "오늘 그대로"}',due)
      ok(pg.evaluate("()=>!!document.querySelector('#htList [data-r198]')")==(not expect),f'{nm} {seq}: 홈 칩 {"사라짐" if expect else "남음"}')
      b.close()
    # 끝까지 완주는 그대로
    b,pg=run(pw,W,H);closepops(pg)
    pg.evaluate(SET);pg.wait_for_timeout(800);closepops(pg)
    pg.click('#htList [data-rt198]');pg.wait_for_timeout(600)
    for i in range(3):
        pg.evaluate("()=>{const b=document.querySelector('#hunt [data-hunt=done]');b&&b.click()}");pg.wait_for_timeout(600);closepops(pg)
    ok(pg.evaluate(HEAD)>pg.evaluate("()=>dateKey()"),nm+' 완주 정상')
    b.close()
print('FAILS',len(FAILS),FAILS)
