# v13.184 시험 — 카드 기록이 관리·일퀘 반복 할 일도 같이 끝냄(되돌리면 다시 열림)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
with sync_playwright() as pw:
    b,pg=run(pw,390,844)
    try:
        pg.evaluate("""()=>{const td=dateKey();window.__td=td;
          const a={id:'zz1',name:'가계부 기록',type:'good',area:C.areas[0].id,xp:5};C.actions.push(a);
          const mk=(title,props)=>{const t=newTask({title,aid:a.id,list:'Lhabit',rep:{f:'d',i:1}});Object.assign(t,props);t.due=td;saveTask(t);return t};
          window.__t={q:mk('가계부 일퀘',{quest:1}),c:mk('가계부 기록',{care76:1})};
          const b={id:'zz2',name:'청소',type:'good',area:C.areas[0].id,xp:5};C.actions.push(b);
          for(const n of ['거실','방']){const t=newTask({title:n,aid:b.id,list:'Lhabit',rep:{f:'d',i:1}});t.care76=1;t.due=td;saveTask(t);}
        }""")
        # 이름 같은 관리 하나 + 일퀘 하나 → 둘 다 후보라 제목이 카드 이름과 같은 관리만
        pg.evaluate("doAction(C.actions.find(x=>x.id==='zz1'))");pg.wait_for_timeout(300)
        r=pg.evaluate("[__t.q.due===__td,__t.c.due,__t.c.last===__td]")
        ok(r[0] is True and r[1]!=pg.evaluate("__td") and r[2],'이름 같은 관리 할 일만 끝남(일퀘는 건드리지 않음)',r)
        pg.evaluate("(()=>{const d=DAYS[dateKey()];const e=d.entries.find(x=>x.aid==='zz1');removeEntry(dateKey(),e.id)})()");pg.wait_for_timeout(300)
        ok(pg.evaluate("__t.c.due===__td"),'기록을 지우면 관리가 다시 오늘 차례')
        # 후보가 하나(일퀘만)일 때
        pg.evaluate("deleteTask(__t.c.id)");pg.wait_for_timeout(200)
        pg.evaluate("doAction(C.actions.find(x=>x.id==='zz1'))");pg.wait_for_timeout(300)
        ok(pg.evaluate("__t.q.due!==__td"),'후보가 일퀘 하나면 그것이 끝남')
        # 모호함(같은 카드·이름 다른 관리 둘)은 건드리지 않음
        pg.evaluate("doAction(C.actions.find(x=>x.id==='zz2'))");pg.wait_for_timeout(300)
        ok(pg.evaluate("Object.values(TASKS).filter(t=>t.aid==='zz2'&&t.due===dateKey()).length")==2,'모호하면 아무것도 안 끝냄')
    except Exception as e:ok(False,'예외',repr(e)[:300])
    b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
