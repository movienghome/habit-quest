# v13.233 시험 — 러닝 인터벌: 러닝/걷기로 끝 · 시간 제각각 목록(×N) · 한 번 더 (w231)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def segs(pg):return pg.evaluate("()=>sheetCtx.wk.ex.find(x=>x.n==='러닝').seg.map(g=>g.t+g.d)")
with sync_playwright() as pw:
  for W,H,nm in ((390,844,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg)
    pg.evaluate("""()=>{let a=C.actions.find(x=>x.name==='운동');
      if(!a){a={id:'ex231',name:'운동',type:'good',area:'body',xp:30,gold:5,cond:6,opts:[{id:'str143',name:'💪 근력'},{id:'car143',name:'🏃 유산소'}]};C.actions.push(a)}
      location.hash='home';render()}""");pg.wait_for_timeout(400)
    pg.evaluate("()=>{sheetCtx=null;doAction(C.actions.find(x=>x.name==='운동'))}");pg.wait_for_timeout(500)
    pg.evaluate("()=>{sheetCtx.v241='pick';sheetCtx.pty241='c';__wk231.draw231()}");pg.wait_for_timeout(100)
    pg.click('[data-w231=exn][data-n=러닝]');pg.wait_for_timeout(150)
    pg.evaluate("()=>{sheetCtx.v241='plan';sheetCtx.op241=sheetCtx.wk.ex.findIndex(x=>x.n==='러닝');__wk231.draw231()}");pg.wait_for_timeout(200)
    pg.click('[data-w231=sgon]');pg.wait_for_timeout(200)
    pg.evaluate("()=>{const x=sheetCtx.wk.ex.find(z=>z.n==='러닝');x.seg=[];__wk231.draw231()}");pg.wait_for_timeout(150)
    # 러닝으로 끝(기본): 3세트 = 달림3·걷기2
    pg.fill('[data-iv=r]','1:30');pg.fill('[data-iv=z]','2:00');pg.fill('[data-iv=n]','3');pg.click('[data-w231=sgmk]');pg.wait_for_timeout(200)
    ok(segs(pg)==['r90','k120','r90','k120','r90'],nm+' 러닝으로 끝',segs(pg))
    # 한 번 더
    pg.click('[data-w231=sgone]');pg.wait_for_timeout(200)
    ok(segs(pg)==['r90','k120','r90','k120','r90','k120','r90'],nm+' 러닝 한 번 더(걷기+러닝)',segs(pg))
    # 걷기로 끝
    pg.evaluate("()=>{sheetCtx.wk.ex.find(z=>z.n==='러닝').seg=[];__wk231.draw231()}");pg.wait_for_timeout(150)
    pg.click('[data-w231=sgend][data-k=z]');pg.wait_for_timeout(150)
    pg.click('[data-w231=sgmk]');pg.wait_for_timeout(200)
    ok(segs(pg)==['r90','k120','r90','k120','r90','k120'],nm+' 걷기로 끝',segs(pg))
    # 제각각 목록 ×N
    pg.evaluate("()=>{sheetCtx.wk.ex.find(z=>z.n==='러닝').seg=[];__wk231.draw231()}");pg.wait_for_timeout(150)
    pg.fill('[data-iv=l]','1:30 2:00 ×3 1:00 3분');pg.click('[data-w231=sgls]');pg.wait_for_timeout(250)
    ok(segs(pg)==['r90','k120','r90','k120','r90','k120','r60','k180'],nm+' 제각각 목록 ×3·분 표기',segs(pg))
    pg.screenshot(path=f'/tmp/t360-{nm}.png')
    b.close()
print('ERRS',[e for e in errs if 'PAGEERR' in e][:5])
print('FAILS',len(FAILS),FAILS)
