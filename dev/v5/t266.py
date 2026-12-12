# v13.132 시험 — 끝낸 ✓ 블록 아래를 끌어 걸린 시간 조정(w224) + 시각·걸린 분 창(w105)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def cal(pg):
    J(pg,"(()=>{ui.calSel=dateKey();ui.calAnchor=dateKey();C.ui.cal=C.ui.cal||{};C.ui.cal.mode='1day';save('config');location.hash='calendar';render()})()");pg.wait_for_timeout(1500)
    if not J(pg,'calShown()'):
        pg.get_by_role('button',name='시간표').first.click();pg.wait_for_timeout(1200)
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg)
    J(pg,"""(()=>{const t=newTask({title:'끝낸일'});t.due=dateKey();t.time='10:00';t.dur=30;saveTask(t);window.__t=t.id;
      const u=newTask({title:'종일끝'});u.due=dateKey();saveTask(u);window.__u=u.id;completeTask(t,{direct:1});completeTask(u,{direct:1})})()""")
    cal(pg)
    ok(J(pg,"!!document.querySelector('.blk.done[data-ctask=\"'+window.__t+'\"] .rz')"),nm+' 끝낸 블록에 길이 손잡이')
    ok(J(pg,"!document.querySelector('.tgcol .blk.done[data-ctask=\"'+window.__u+'\"]')"),nm+' 종일 칸 끝낸 건 블록 아님')
    J(pg,"document.querySelector('.blk.done[data-ctask=\"'+window.__t+'\"]').scrollIntoView({block:'center'})");pg.wait_for_timeout(300)
    J(pg,"document.querySelectorAll('.toast,#snack,[data-snack]').forEach(x=>{const p=x.closest('.toast,#snack')||x;p.style.display='none'})")
    r=J(pg,"(()=>{const z=document.querySelector('.blk.done[data-ctask=\"'+window.__t+'\"] .rz').getBoundingClientRect();return [z.x+z.width/2,z.y+z.height/2]})()")
    pg.mouse.move(r[0],r[1]);pg.mouse.down();pg.mouse.move(r[0],r[1]+20,steps=4);pg.mouse.move(r[0],r[1]+72,steps=6);pg.mouse.up();pg.wait_for_timeout(500)
    d=J(pg,"(()=>{const k=dateKey();const e=DAYS[k].entries.find(x=>x.tid===window.__t);return e&&e.cdur205})()")
    ok(d and d>=90,nm+' 끌어서 걸린 시간 늘어남',d)
    bm=J(pg,"(document.querySelector('.blk.done[data-ctask=\"'+window.__t+'\"] .bm')||{}).textContent")
    ok(bm and bm.startswith('10:00–'),nm+' 블록에 10:00–끝 시각 표시',bm)
    # 시각·걸린 분 창으로 종일 칸 기록을 시간표에 놓기
    J(pg,"(()=>{const k=dateKey();ctSheet105(k,window.__u)})()");pg.wait_for_timeout(300)
    J(pg,"(()=>{$('ct105v').value='14:00';$('ct105m').value='45';document.querySelector('[data-ct105=save]').click()})()");pg.wait_for_timeout(600)
    ok(J(pg,"(()=>{const e=DAYS[dateKey()].entries.find(x=>x.tid===window.__u);return e&&e.ct105==='14:00'&&e.cdur205===45})()"),nm+' 창에서 14:00·45분 저장')
    ok(J(pg,"!!document.querySelector('.blk.done[data-ctask=\"'+window.__u+'\"] .rz')"),nm+' 옮긴 블록에도 손잡이')
    pg.screenshot(path=f'/tmp/t266-{nm}.png')
    b.close()
print('FAILS',len(FAILS),FAILS)
