# v13.220 시험 — 시간표 블록 길이 끌기: 끄는 중 높이가 포인터를 연속으로 따라감(15분 칸 점프 없음), 놓으면 15분 칸
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
exec(open('/home/claude/habit-quest/dev/v5/h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
J=lambda pg,x:pg.evaluate(x)
with sync_playwright() as pw:
    b,pg=run(pw,W=1300,H=900);closepops(pg)
    J(pg,"""(()=>{const td=midKey68();const id='t347x';TASKS[id]={id,title:'길이 시험',status:0,due:td,time:'10:00',dur:60,list:'Linbox',created:Date.now()};saveTask(TASKS[id]);location.hash='calendar';render()})()""")
    pg.wait_for_timeout(600)
    J(pg,"(()=>{ui.calView='1day';ui.calAnchor=midKey68();renderCal()})()");pg.wait_for_timeout(500)
    H=lambda:J(pg,"document.querySelector('.blk[data-ctask=\"t347x\"]').getBoundingClientRect().height")
    h0=H();r=J(pg,"(()=>{const b=document.querySelector('.blk[data-ctask=\"t347x\"] .rz').getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2}})()")
    pg.mouse.move(r['x'],r['y']);pg.mouse.down()
    hs=[]
    for d in [3,7,11,14,18,23]:
        pg.mouse.move(r['x'],r['y']+d);pg.wait_for_timeout(60);hs.append(round(H()-h0,1))
    print('높이 변화',hs)
    ok(len(set(hs))==len(hs) and all(abs(hs[i]-d)<=1.5 for i,d in enumerate([3,7,11,14,18,23])),'끄는 중 높이가 포인터를 1:1로 따라감(점프 없음)',hs)
    ok('분' in J(pg,"document.querySelector('.blk[data-ctask=\"t347x\"] .bm').textContent") or '시간' in J(pg,"document.querySelector('.blk[data-ctask=\"t347x\"] .bm').textContent"),'글자는 시간 표시')
    pg.mouse.up();pg.wait_for_timeout(400)
    ok(J(pg,"TASKS.t347x.dur")==90,'놓으면 15분 칸으로 맞춤(60→+23px≈29분→90)',J(pg,"TASKS.t347x.dur"))
print('ERRS',[x for x in errs if 'PAGEERR' in x][:3])
print('FAILS',len(FAILS),FAILS)
