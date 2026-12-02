"""v13.52 — 주 N회 할 일 ○ 같은 날 두 번 → 기록 한 줄만 · 지난 날도 · 되돌리면 다시 가능 · 다른 종류는 그대로"""
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    b,pg=run(pw)
    r=pg.evaluate("""()=>{const td=midKey68(),ws=weekStart(td);const mk=p=>{const t=newTask(p.t);Object.assign(t,p.p);saveTask(t);return t.id};
      const w=mk({t:{title:'주3시험'},p:{rep:{f:'x',n:3},due:addDays(ws,6),sl91:{[td]:'10:00'}}});
      const d=mk({t:{title:'매일시험'},p:{rep:{f:'d',i:1},due:td}});
      const n=id=>(DAYS[td].entries||[]).filter(e=>e.tid===id).length,o={};
      completeTask(TASKS[w],{direct:true});o.w1=n(w);completeTask(TASKS[w],{direct:true});o.w2=n(w);o.cnt=wkCnt91(TASKS[w],ws);
      const e=(DAYS[td].entries||[]).filter(x=>x.tid===w).pop();removeEntry(td,e.id);o.afterUndo=n(w);completeTask(TASKS[w],{direct:true});o.again=n(w);
      completeTask(TASKS[d],{direct:true});o.d1=n(d);
      const y=addDays(td,-1);didDay133(w,y);didDay133(w,y);o.past=((DAYS[y]&&DAYS[y].entries)||[]).filter(x=>x.tid===w).length;
      return o}""")
    ok(r['w1']==1 and r['w2']==1,'같은 날 ○ 두 번 → 기록 한 줄',r)
    ok(r['cnt']==1,'주 횟수 1',r)
    ok(r['afterUndo']==0 and r['again']==1,'되돌린 뒤엔 다시 적을 수 있음',r)
    ok(r['d1']==1,'주 N회 아닌 반복은 그대로',r)
    ok(r['past']==1,'지난 날도 한 번만',r)
    bad=[e for e in errs if 'favicon' not in e];ok(not bad,'오류 없음',bad[:3])
    b.close()
print('FAILS',len(F),F);sys.exit(1 if F else 0)
