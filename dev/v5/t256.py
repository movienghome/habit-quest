# v13.122 시험 — '완료 후 N일' 반복이 카드로 기록할 때도 끝낸 날부터 셈(habAuto·htid62)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H)
    r=pg.evaluate("""()=>{const a=C.actions.find(x=>x.type==='good'&&!(x.opts&&x.opts.length));const out={td:dateKey()};
      const mk=(ttl,rep,due)=>{const t=newTask({title:ttl,aid:a.id});t.rep=rep;t.due=due;t.hab=1;t.list=HAB_LIST;saveTask(t);return t};
      const rec=()=>{const e=actEntry(a,{});commit(()=>applyEntry(curDay(),e));return e};
      // 1) 완료 후 7일, 차례가 5일 밀려 있었음 → 오늘+7 (예전: 밀린 차례+7=오늘)
      const t1=mk('완료후',{f:'d',i:7,after:1},dateKey(-5));rec();out.after={due:t1.due,last:t1.last,cnt:t1.cnt};
      TASKS[t1.id].status=2;
      // 2) 보통 7일마다(완료 후 아님) — 그대로 밀린 차례 기준
      const t2=mk('보통',{f:'d',i:7},dateKey(-5));
      const e2=actEntry(a,{});commit(()=>applyEntry(curDay(),e2));out.plain={due:t2.due};
      // 3) 취소하면 원래 차례로
      return out}""")
    ok(r['after']['due']==pg.evaluate("()=>addDays(dateKey(),7)") ,nm+' 습관 연결 완료 후 7일: 끝낸 날 +7',r['after'])
    print(r)
    # 같은 카드의 다른 할 일로 적을 때(htid62 길)
    r2=pg.evaluate("""()=>{const a=C.actions.find(x=>x.type==='good'&&!(x.opts&&x.opts.length));
      Object.values(TASKS).forEach(t=>{if(t.hab&&t.aid===a.id)t.status=2});
      const h=newTask({title:'습관 완료후',aid:a.id});h.rep={f:'d',i:7,after:1};h.due=dateKey(-5);h.hab=1;h.list=HAB_LIST;saveTask(h);
      const s=newTask({title:'다른 할 일',aid:a.id});saveTask(s);
      completeTask(s,{direct:true});return {due:h.due,exp:addDays(dateKey(),7),cnt:h.cnt}}""")
    ok(r2['due']==r2['exp'],nm+' 같은 카드 다른 할 일로 끝내도 완료 후 7일',r2)
    b.close()
print('FAILS',len(FAILS),FAILS)
