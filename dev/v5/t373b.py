# v13.246 기념일 — 13개 스킨 × 폰·PC: 기념일 패널·캘린더 🎂 칩·홈 한 줄이 넘치거나 깨지지 않는지
exec(open('h61.py').read())
FAILS=[]
def ok(c,m,x=''):
    print(('PASS ' if c else 'FAIL ')+m+(' · '+str(x) if x!='' else ''))
    if not c:FAILS.append(m)
J=lambda pg,s:pg.evaluate(s)
with sync_playwright() as pw:
  for W,H,tag in((1400,900,'PC'),(390,844,'폰')):
    b,pg=run(pw,W,H)
    tid=J(pg,"(()=>{const t=newTask({title:'엄마 생신'});t.ann=1;t.ar280={mode:'lunar',m:3,d:15,leap:1,lp:1,by:1962,once:0};t.due=midKey68();saveTask(t);t.due=lun280.next(t,midKey68());saveTask(t);return t.id})()")
    skins=J(pg,"SKINS.map(x=>x[0])");bad=[]
    for s in skins:
        J(pg,f"(()=>{{C.ui.skin='{s}';C.ui.theme='light';save('config');if(typeof applySkin==='function')applySkin();render()}})()")
        J(pg,f"openTaskSheet('{tid}')");pg.wait_for_timeout(300)
        J(pg,"(()=>{ui.tsPanel='when';document.querySelectorAll('#sheetC .tpanel').forEach(p=>p.hidden=p.dataset.p!=='when')})()");pg.wait_for_timeout(100)
        r=J(pg,"""()=>{const a=document.querySelector('#sheetC .a280');if(!a)return {no:1};const R=a.getBoundingClientRect(),S=document.getElementById('sheetC').getBoundingClientRect();
          return {w:R.width,over:a.scrollWidth>a.clientWidth+1,sw:document.documentElement.scrollWidth,iw:innerWidth,right:R.right<=S.right+1,res:!!a.querySelector('.a2res'),xp:!!document.querySelector('#sheetC .sh .chip.up')&&getComputedStyle(document.querySelector('#sheetC .sh .chip.up')).display!=='none'}}""")
        if r.get('no') or r['over'] or r['sw']>r['iw']+1 or not r['right'] or r['xp']:bad.append((s,r))
        J(pg,"closeSheet&&closeSheet()");pg.wait_for_timeout(100)
    ok(not bad,f'[{tag}] 스킨 {len(skins)}개 기념일 패널 안 넘침·XP 칩 숨김',bad[:2])
    bad=[]
    for s in skins:
        J(pg,f"(()=>{{C.ui.skin='{s}';save('config');if(typeof applySkin==='function')applySkin();ui.calAnchor=TASKS['{tid}'].due;ui.calSel=TASKS['{tid}'].due;C.ui.cal.mode='month';location.hash='cal';render()}})()");pg.wait_for_timeout(350)
        r=J(pg,"""()=>{const c=document.querySelector('.cchip.ann280');if(!c)return {no:1};const R=c.getBoundingClientRect();return {vis:R.width>20&&R.height>8,bg:getComputedStyle(c).backgroundColor,sw:document.documentElement.scrollWidth,iw:innerWidth}}""")
        if r.get('no') or not r['vis'] or r['sw']>r['iw']+1:bad.append((s,r))
    ok(not bad,f'[{tag}] 스킨 {len(skins)}개 캘린더 🎂 칩 보임',bad[:2])
    b.close()
print('FAILS',len(FAILS),FAILS)
