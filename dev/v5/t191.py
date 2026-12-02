"""v13.52 — 관리 기록 순서 문제: ① 같은 날 ○ 두 번 → 한 줄 ② 더 나중 기록이 있는데 앞 날 '했어요' → due 안 당겨짐 ③ 순서 없이 되돌려도 남은 기록 기준으로 due·last"""
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    b,pg=run(pw)
    r=pg.evaluate("""()=>{const td=midKey68(),o={};const mk=n=>{const t=newTask({title:'관리시험'+n});careOn77(t,n);t.due=td;saveTask(t);return t.id};
      const n=(id,d)=>((DAYS[d]&&DAYS[d].entries)||[]).filter(e=>e.tid===id).length;
      let a=mk(3);completeTask(TASKS[a],{direct:true});completeTask(TASKS[a],{direct:true});o.same=n(a,td);
      a=mk(3);completeTask(TASKS[a],{direct:true});o.dueAfter=TASKS[a].due;didDay133(a,addDays(td,-2));o.dueKeep=TASKS[a].due;o.lastKeep=TASKS[a].last;o.past=n(a,addDays(td,-2));
      a=mk(3);didDay133(a,addDays(td,-2));completeTask(TASKS[a],{direct:true});
      const e=DAYS[addDays(td,-2)].entries.find(x=>x.tid===a);removeEntry(addDays(td,-2),e.id);
      o.undoLast=TASKS[a].last;o.undoDue=TASKS[a].due;o.td=td;o.exp=addDays(td,3);return o}""")
    ok(r['same']==1,'관리 같은 날 ○ 두 번 → 기록 한 줄',r)
    ok(r['past']==1 and r['dueKeep']==r['dueAfter'] and r['lastKeep']==r['td'],'오늘 한 뒤 그저께 했어요 → 다음 차례·last 그대로',r)
    ok(r['undoLast']==r['td'] and r['undoDue']==r['exp'],'그저께 기록만 되돌려도 오늘 기준 유지',r)
    bad=[e for e in errs if 'favicon' not in e];ok(not bad,'오류 없음',bad[:3])
    b.close()
print('FAILS',len(F),F);sys.exit(1 if F else 0)
