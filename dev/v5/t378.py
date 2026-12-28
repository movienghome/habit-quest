"""v13.253 — 관리 🙆 아직 안 해도 됨: 절반 미루기·되돌리기·3번 쌓이면 주기 제안·메뉴 줄"""
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    b,pg=run(pw)
    r=pg.evaluate("""()=>{const td=midKey68(),o={};const t=newTask({title:'어항시험'});careOn77(t,10);t.due=td;saveTask(t);
      okYet283(t);o.one=[t.due,addDays(td,5),t.ok283.length];
      okYet283(t);okYet283(t);o.three=[t.ok283.length,t.rep.i,document.getElementById('toast').innerText.includes('늘릴까요')];
      const u=newTask({title:'주간시험'});careOn77(u,7);u.due=td;saveTask(u);
      careMenu76(u,50,50);o.menu=!!document.querySelector('#m61')&&document.querySelector('#m61').innerText.includes('아직 안 해도 됨');o.order=document.querySelector('#m61').innerText.indexOf('이번 차례 건너뛰기')<document.querySelector('#m61').innerText.indexOf('아직 안 해도 됨');return o}""")
    ok(r['one'][0]==r['one'][1] and r['one'][2]==1,'주기 10일 → 5일 미루고 1번째',r['one'])
    ok(r['three'][0]==0 and r['three'][2],'3번 쌓이면 주기 늘리기 제안(받기 전엔 주기 그대로)',r['three'])
    ok(r['menu'] and r['order'],'관리 ⋯ 메뉴에 줄 있음(건너뛰기 다음)',r)
    bad=[e for e in errs if 'favicon' not in e];ok(not bad,'오류 없음',bad[:3])
    b.close()
print('FAILS',len(F),F);sys.exit(1 if F else 0)
