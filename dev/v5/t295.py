# v13.160 시험 — 운동은 어디서 기록하든 몸+마음(덤): 자동 연결·안전망·이전 기록 소급·되돌리기 (w234)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
with sync_playwright() as pw:
  for W,H,nm in ((390,800,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg)
    pg.wait_for_timeout(500)
    pg.evaluate("""()=>{const a=C.actions.find(x=>x.name==='운동');a.ar2s=[{a:'mind',p:30}];a.cond=8;
      const mk=(off,es)=>{const k=addDays(dateKey(),-off);const d=dayOf(k);d.entries=d.entries||[];es.forEach(e=>d.entries.push(e));return k};
      window.__k1=mk(3,[{id:'a1',kind:'act',type:'good',aid:a.id,name:'운동 · 💪 근력',area:'body',cond:8,xp:15,gold:3,t:'19:00'}]);
      window.__k2=mk(2,[{id:'b1',kind:'task',type:'good',tid:'zz',name:'운동',xp:10,gold:5,cond:0,t:'19:00'}]);
      window.__k3=mk(1,[{id:'c1',kind:'act',type:'good',aid:a.id,name:'운동',area:'body',cond:8,ar2s:[{a:'mind',p:50}],xp:15,t:'19:00'},{id:'d1',kind:'act',type:'bad',name:'운동 안 함',area:'body',cond:-5,xp:0},{id:'e1',kind:'act',type:'good',name:'독서',area:'mind',cond:5,xp:5}]);
      delete C.mig234;window.__m234=0;}""")
    ok(pg.evaluate("()=>typeof __w234==='object'"),nm+' w234 올라옴')
    pg.evaluate("()=>{try{window.__w234.run(true)}catch(e){console.error(e)}}");pg.wait_for_timeout(300)
    mind=lambda k:pg.evaluate("(k)=>{const d=DAYS[k];const r=spDay103(d);return r.entries.filter(e=>e.area==='mind'&&/운동/.test(e.name)).map(e=>e.cond)}",k)
    st=pg.evaluate("()=>JSON.stringify(C.mig234)")
    ok(pg.evaluate("()=>!!C.mig234&&C.mig234.n>=2")==True,nm+' 소급: 2건 이상 고침',st[:90])
    ok(mind(pg.evaluate("()=>__k1"))==[2],nm+' 이전 운동(카드 기록)에 마음 +2',mind(pg.evaluate("()=>__k1")))
    ok(pg.evaluate("()=>{const e=DAYS[__k2].entries[0];return e.area==='body'&&e.cond===8}"),nm+' 카드 없이 남은 운동 기록에 몸 점수 채움')
    ok(mind(pg.evaluate("()=>__k2"))==[2],nm+' 그 기록에도 마음 덤',mind(pg.evaluate("()=>__k2")))
    ok(mind(pg.evaluate("()=>__k3"))==[4],nm+' 이미 덤 있던 기록은 그대로(중복 없음)',mind(pg.evaluate("()=>__k3")))
    ok(pg.evaluate("()=>{const d=DAYS[__k3];return !d.entries[1].ar2s&&!d.entries[2].ar2s&&d.entries[1].cond===-5}"),nm+' 나쁜 기록·다른 카드는 손대지 않음')
    n1=pg.evaluate("()=>C.mig234.n")
    pg.evaluate("()=>{window.__w234.run(true)}");pg.wait_for_timeout(200)
    pg.evaluate("()=>{window.__w234.run(true)}")
    ok(pg.evaluate("()=>C.mig234.n")==n1,nm+' 다시 돌려도 중복 없음',n1)
    # 앞으로: 카드에 안 이어진 운동 할 일 기록 → 몸+마음
    pg.evaluate("""()=>{sheetCtx=null;const t=newTask({title:'운동',due:dateKey()});t.status=0;t.rep={f:'x',n:3};saveTask(t);window.__t=t.id;location.hash='home';render()}""");pg.wait_for_timeout(600)
    pg.evaluate("()=>completeTask(TASKS[__t],{})");pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>!!TASKS[__t].aid")==True,nm+' 운동 할 일이 운동 카드에 자동으로 이어짐')
    pg.evaluate("()=>{sheetCtx.v241='fin';__wk231.draw231()}");pg.wait_for_timeout(100)   # v13.178: 미리보기는 마무리 화면
    ok(pg.evaluate("()=>/마음/.test(document.getElementById('sxPrev').innerText)"),nm+' 기록 창 미리보기에 마음 덤')
    closepops(pg);pg.evaluate("()=>document.querySelector('[data-sheet=ok]').click()");pg.wait_for_timeout(900)
    ok(pg.evaluate("()=>{const e=curDay().entries.find(x=>x.tid===__t);return e&&e.area==='body'&&e.cond>0&&Array.isArray(e.ar2s)&&e.ar2s[0].a==='mind'}"),nm+' 새 기록에 몸 점수+마음 덤')
    # 안전망: 카드 없이 들어오는 이름 '운동' 기록
    pg.evaluate("""()=>{const d=curDay();const e={kind:'task',type:'good',tid:'qq',name:'운동',xp:10,gold:5,cond:0,id:'net1'};applyEntry(d,e);window.__net=e}""")
    ok(pg.evaluate("()=>__net.area==='body'&&__net.cond===8&&__net.ar2s&&__net.ar2s[0].a==='mind'")==True,nm+' 안전망: 카드 없이 들어와도 몸+마음')
    # 되돌리기
    pg.evaluate("()=>{location.hash='body';render()}");pg.wait_for_timeout(900)
    ok(pg.evaluate("()=>/되돌리기/.test(document.getElementById('wk231').innerText)"),nm+' 운동 칸에 되돌리기 줄')
    pg.evaluate("()=>window.undo234()");pg.wait_for_timeout(300)
    ok(mind(pg.evaluate("()=>__k1"))==[] and pg.evaluate("()=>{const e=DAYS[__k2].entries[0];return e.cond===0&&!e.area&&!e.ar2s&&!e.m234}"),nm+' 되돌리면 원래대로')
    ok(mind(pg.evaluate("()=>__k3"))==[4],nm+' 되돌려도 원래 덤은 그대로')
    pg.evaluate("()=>{window.__w234.run(true)}");pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>!!C.mig234.off&&C.mig234.n===0")==True,nm+' 되돌린 뒤엔 다시 안 함')
    b.close()
print('ERRS',[e for e in errs if 'PAGEERR' in e][:5])
print('FAILS',len(FAILS),FAILS)
