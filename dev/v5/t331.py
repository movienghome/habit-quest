"""v13.204 — Eos 루틴 몸무게 단계 어제 대비 팝업(w257)"""
import os,sys
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
FAILS=[]
def ok(c,m,x=None):
    print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''))
    if not c:FAILS.append(m)
def run1(pw,W,H,tag,prev,val,exp):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    J=lambda s:pg.evaluate(s)
    if prev is not None:
        J(f"""(()=>{{const k=addDays(dateKey(),{prev[0]});DAYS[k]=DAYS[k]||normDay(k,{{}});DAYS[k].weight={prev[1]}}})()""")
    J("(()=>{const r=C.routines.find(x=>x.id==='r-eos');if(!r.steps.some(s=>s.aid==='@weigh'))r.steps.unshift({id:uid(),min:1,aid:'@weigh'});if(typeof sync62==='function')sync62(r)})()")
    J("startRun({routine:C.routines.find(x=>x.id==='r-eos')})");pg.wait_for_timeout(700)
    g=0;seen=None
    while J("!!RUN") and g<20:
        g+=1
        if pg.locator('#huntW').count():
            pg.fill('#huntW',str(val));pg.click('#hunt [data-hunt="done"]');pg.wait_for_timeout(400)
            seen=J("(document.getElementById('wp257')||{}).innerText||null");continue
        pg.click('#hunt [data-hunt="done"]');pg.wait_for_timeout(500)
    ok((seen is None) if exp is None else (seen is not None and exp in seen),f'[{tag}] 팝업 {exp}',seen)
    b.close()
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        run1(pw,W,H,tag,(-1,71.0),71.6,'어제보다 0.6kg 늘었어요')
        run1(pw,W,H,tag,(-1,71.0),70.4,'0.6kg 줄었어요')
        run1(pw,W,H,tag,(-3,71.0),71.0,'같아요')
        run1(pw,W,H,tag,None,71.0,None)
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
