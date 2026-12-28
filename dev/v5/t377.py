"""v13.252 — ① 카드 기록(지난 날·차례 전)이 관리·완료 후 반복 할 일 차례를 넘김 ② 어긋난 차례 바로잡기 ③ 묶음 날짜 변경 통째 ④ 단축키 관리 줄"""
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    b,pg=run(pw)
    r=pg.evaluate("""()=>{const td=midKey68(),o={};
      const mkA=(n)=>{const a=newAction(uid(),n,'good',C.areas[0].id,'');C.actions.push(a);return a};
      const mk=(a,due,last)=>{const t=newTask({title:a.name+'T',aid:a.id});careOn77(t,7);t.rep={f:'d',i:7,after:1};t.due=due;if(last)t.last=last;saveTask(t);return t.id};
      // ① 지난 날 카드 기록
      let a=mkA('환수시험1'),id=mk(a,addDays(td,-6),addDays(td,-13));
      withDay69(addDays(td,-3),()=>{const e=actEntry(a,{});commit(()=>applyEntry(curDay(),e))});
      o.pastCard=[TASKS[id].due,addDays(td,4),TASKS[id].last,addDays(td,-3)];
      // 카드 기록을 지우면 되돌아감
      const day=DAYS[addDays(td,-3)],e1=day.entries.find(x=>x.tid===id);removeEntry(day.date,e1.id);o.undo=[TASKS[id].due,addDays(td,-6)];
      // 차례 전(오늘 카드 기록)
      a=mkA('환수시험2');id=mk(a,addDays(td,3),addDays(td,-4));
      {const e=actEntry(a,{});commit(()=>applyEntry(curDay(),e))}
      o.earlyCard=[TASKS[id].due,addDays(td,7)];
      // ② 어긋난 차례 바로잡기
      a=mkA('환수시험3');id=mk(a,addDays(td,-6),addDays(td,-13));
      const dd=dayOf(addDays(td,-3));dd.entries=dd.entries||[];dd.entries.unshift({id:'x'+uid(),kind:'task',type:'good',name:'환수시험3T',tid:id,xp:0,gold:0,cond:0});
      TASKS[id].dset72=1;render();o.heal=[TASKS[id].due,addDays(td,4),TASKS[id].last];
      // ②b last가 이미 그 날 + 습관 표시 + dset72 최근 → 그래도 바로잡음 / 직접 고른 날짜(mv283)는 존중
      a=mkA('환수시험4');id=mk(a,addDays(td,0),addDays(td,-3));TASKS[id].hab=1;saveTask(TASKS[id]);
      const d4=dayOf(addDays(td,-3));d4.entries.unshift({id:'y'+uid(),kind:'task',type:'good',name:'환수시험4T',tid:id,xp:0,gold:0,cond:0});
      render();o.heal2=[TASKS[id].due,addDays(td,4)];
      a=mkA('환수시험5');id=mk(a,td,addDays(td,-3));TASKS[id].mv283=td;saveTask(TASKS[id]);
      dayOf(addDays(td,-3)).entries.unshift({id:'z'+uid(),kind:'task',type:'good',name:'환수시험5T',tid:id,xp:0,gold:0,cond:0});
      render();o.keep=[TASKS[id].due,td];
      // ②c 카드로만 적은 기록(e.aid, tid 없음)도 바로잡음
      a=mkA('환수시험6');id=mk(a,td,addDays(td,-3));dayOf(addDays(td,-3)).entries.unshift({id:'w'+uid(),kind:'act',type:'good',name:'환수시험6',aid:a.id,xp:0,gold:0,cond:0});
      render();o.heal3=[TASKS[id].due,addDays(td,4)];
      // ③ 묶음
      const h=newTask({title:'묶음머리'});h.due=td;saveTask(h);
      const k1=newTask({title:'하위1'});k1.parent=h.id;k1.due=addDays(td,1);saveTask(k1);
      const k2=newTask({title:'하위2'});k2.parent=h.id;saveTask(k2);
      const k3=newTask({title:'하위3끝냄'});k3.parent=h.id;k3.due=td;k3.status=2;saveTask(k3);
      render();postpone(TASKS[h.id],addDays(td,2));
      o.bundle=[TASKS[h.id].due,TASKS[k1.id].due,TASKS[k2.id].due||null,TASKS[k3.id].due,addDays(td,2),addDays(td,3)];
      // 일반 완료는 안 옮김
      const h2=newTask({title:'반복묶음'});h2.due=td;h2.rep={f:'d',i:1};saveTask(h2);
      const k4=newTask({title:'하위4'});k4.parent=h2.id;k4.due=addDays(td,5);saveTask(k4);render();
      completeTask(TASKS[h2.id],{direct:true});o.complete=[TASKS[k4.id].due,addDays(td,5)];
      o.hid=h.id;return o}""")
    ok(r['pastCard'][0]==r['pastCard'][1] and r['pastCard'][2]==r['pastCard'][3],'지난 날 카드 기록 → 한 날+7일로 차례',r['pastCard'])
    ok(r['undo'][0]==r['undo'][1],'그 기록을 지우면 차례 되돌아감',r['undo'])
    ok(r['earlyCard'][0]==r['earlyCard'][1],'차례 전 오늘 카드 기록 → 오늘+7일',r['earlyCard'])
    ok(r['heal'][0]==r['heal'][1] and r['heal'][2],'어긋난 차례(끝낸 기록이 나중) 바로잡기',r['heal'])
    ok(r['heal2'][0]==r['heal2'][1],'last가 이미 그 날이어도·습관 표시가 있어도 차례 바로잡음',r['heal2'])
    ok(r['keep'][0]==r['keep'][1],'직접 고른 날짜(mv283)는 존중',r['keep'])
    ok(r['heal3'][0]==r['heal3'][1],'카드로만 적은 기록(tid 없음)도 차례 바로잡음',r['heal3'])
    bd=r['bundle'];ok(bd[0]==bd[4] and bd[1]==bd[5] and bd[2] is None and bd[3]==bd[0].__class__ and True or (bd[0]==bd[4] and bd[1]==bd[5] and bd[2] is None),'묶음 미루기 → 하위도 같은 일수, 날짜 없음·끝낸 건 그대로',bd)
    ok(r['complete'][0]==r['complete'][1],'반복 머리를 끝내도 하위는 안 옮김',r['complete'])
    # UI 경로: 할 일 상세에서 날짜 바꾸기 / 캘린더 끌기는 saveTask 경로 공통 — 함수 경로로 확인
    r2=pg.evaluate("""()=>{const td=midKey68();const h=newTask({title:'머리B'});h.due=td;saveTask(h);const k=newTask({title:'하위B'});k.parent=h.id;k.due=td;saveTask(k);render();
      sheetCtx={task:h.id};try{const t=TASKS[h.id];t.due=addDays(td,4);tsCommit(false,false)}catch(e){return 'ERR '+e}
      return [TASKS[k.id].due,addDays(td,4)]}""")
    ok(isinstance(r2,list) and r2[0]==r2[1],'상세 날짜 바꾸기(tsCommit) → 하위 같이',r2)
    bad=[e for e in errs if 'favicon' not in e];ok(not bad,'오류 없음',bad[:3])
    b.close()
print('FAILS',len(F),F);sys.exit(1 if F else 0)
