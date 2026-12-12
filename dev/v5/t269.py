# v13.135 시험 — 반복 주기가 있는 할 일은 주기 안에서 ⚠ 방치 경보가 안 뜸(w228)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
JS="""()=>{const y=addDays(gk76(),-1);
 const a=C.actions.find(x=>x.type==='good'&&!x.once);C.watches=(C.watches||[]).filter(w=>w.action!==a.id);C.watches.push({action:a.id,days:7});
 const mk=(title,rep,ago)=>{const t=newTask({title,aid:a.id});if(rep)t.rep=rep;t.due=midKey68();saveTask(t);
   const k=addDays(y,-(ago-1));DAYS[k]=DAYS[k]||{entries:[]};DAYS[k].entries=DAYS[k].entries||[];DAYS[k].entries.push({id:'e'+title,aid:a.id,tid:t.id,t:'10:00'});return t};
 const T={a:mk('t10-9',{f:'d',i:10},9),b:mk('t10-11',{f:'d',i:10},11),c:mk('tm-27',{f:'m',i:1},27),d:mk('tm-33',{f:'m',i:1},33),e:mk('t-none-9',null,9),f:mk('t7-8',{f:'d',i:7},8)};
 DSC69.clear();const m=al131(),r={};for(const k in T){const x=alOf131(TASKS[T[k].id],m);r[k]=x?{s:x.s,over:!!x.over}:null}
 r.tip=(()=>{const x=alOf131(TASKS[T.b.id],m);return x?alTip131(x):''})();return r}"""
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg)
    r=pg.evaluate(JS)
    ok(r['a'] is None,nm+' 10일마다 · 9일째 → 경보 없음',r['a'])
    ok(r['b'] and r['b']['over'],nm+' 10일마다 · 11일째 → ⚠',r['b'])
    ok(r['c'] is None,nm+' 매월 · 27일째 → 경보 없음',r['c'])
    ok(r['d'] and r['d']['over'],nm+' 매월 · 33일째 → ⚠',r['d'])
    ok(r['e'] and r['e']['s']==9,nm+' 반복 없음 · 9일째 → 그대로(카드 기준 7일 넘김)',r['e'])
    ok(r['f'] and r['f']['s']==8,nm+' 7일마다 · 8일째 → ⚠ (주기 지남)',r['f'])
    ok('반복 주기' in r['tip'],nm+' 말풍선에 이유',r['tip'])
    b.close()
print('FAILS',len(FAILS),FAILS)
