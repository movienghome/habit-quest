# v13.180 시험 — 오늘 한 일 줄에 보조 영역 덤(마음 +n) 표시 · 운동 쉬는 시간 직접(45초) · 맨몸 아닌 종목 기본 5kg (w183·w231)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s,a=None):return pg.evaluate(s,a) if a is not None else pg.evaluate(s)
def C_(pg,sel):J(pg,"(s)=>{const e=document.querySelector(s);if(!e)throw new Error('없음 '+s);e.click()}",sel);pg.wait_for_timeout(120)
with sync_playwright() as pw:
  for W,H,nm in ((390,800,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg)
    J(pg,"""()=>{let a=C.actions.find(x=>x.name==='운동');
      if(!a){a={id:'ex231',name:'운동',type:'good',area:'body',xp:10,gold:5,cond:10,opts:[{id:'str143',name:'💪 근력'},{id:'car143',name:'🏃 유산소'}]};C.actions.push(a)}
      a.area='body';a.cond=10;a.ar2s=[{a:'mind',p:30}];
      const t=newTask({title:'운동',due:dateKey()});t.status=0;t.aid=a.id;t.rep={f:'x',n:3};saveTask(t);window.__ex=t.id;location.hash='home';render()}""")
    pg.wait_for_timeout(400)
    J(pg,"()=>{sheetCtx=null;completeTask(TASKS[window.__ex],{})}");pg.wait_for_timeout(350)
    C_(pg,'[data-w231=exn][data-n=벤치프레스]')
    ok(J(pg,"()=>{const x=sheetCtx.wk.ex.find(x=>x.n==='벤치프레스');return x.s.length===3&&x.s.every(s=>s.w===5)}"),nm+' 맨몸 아닌 종목 처음 기본 5kg',J(pg,"()=>JSON.stringify(sheetCtx.wk.ex)"))
    J(pg,"()=>{sheetCtx.v241='plan';sheetCtx.op241=0;__wk231.draw231()}");pg.wait_for_timeout(120)
    C_(pg,'[data-w231=addset]')
    ok(J(pg,"()=>sheetCtx.wk.ex[0].s[3].w===5"),nm+' 세트 추가도 5kg')
    C_(pg,'[data-w231=rti]');pg.fill('[data-rti241]','45');pg.press('[data-rti241]','Enter');pg.wait_for_timeout(150)
    ok(J(pg,"()=>sheetCtx.wk.ex[0].rt===45&&C.wk231x.s.find(z=>z.n==='벤치프레스').rt===45&&/0:45/.test(document.querySelector('.rr241 .c231.on').innerText)"),nm+' 쉬는 시간 직접 45초(종목 기본으로 기억)')
    C_(pg,'[data-w231=rti]');pg.fill('[data-rti241]','40');C_(pg,'[data-w231=rtiok]')
    ok(J(pg,"()=>sheetCtx.wk.ex[0].rt===40"),nm+' 확인 단추로 40초')
    J(pg,"()=>{sheetCtx.v241='fin';__wk231.draw231()}");pg.wait_for_timeout(100)
    C_(pg,'[data-sheet=ok]');pg.wait_for_timeout(700)
    J(pg,"()=>{location.hash='log';render()}");pg.wait_for_timeout(600)
    t=J(pg,"()=>{const li=[...document.querySelectorAll('#log li')].find(l=>/운동/.test(l.innerText)&&/몸/.test(l.innerText));return li?li.innerText.replace(/\\s+/g,' '):''}")
    ok('마음 +3' in t,nm+' 오늘 한 일 줄에 마음 +3 덤 칩',t)
    # 다른 카드(시나리오 마음 덤)·옛 나눔 기록도
    J(pg,"""()=>{const d=curDay();d.entries.push({id:'sc307',kind:'act',type:'good',name:'시나리오 25분 집필',area:'art',cond:10,xp:25,t:'17:03',ar2s:[{a:'mind',p:50}]});
      if(!C.areas.some(a=>a.id==='art'))C.areas.push({id:'art',name:'작품'});
      d.entries.push({id:'old307',kind:'act',type:'good',name:'옛 나눔',area:'body',cond:10,ar2:'mind',r2:40,xp:5,t:'08:00'});render()}""");pg.wait_for_timeout(400)
    rows=J(pg,"()=>[...document.querySelectorAll('#log li')].map(l=>l.innerText.replace(/\\s+/g,' '))")
    sc=[r for r in rows if '시나리오 25분' in r];od=[r for r in rows if '옛 나눔' in r]
    ok(sc and '마음 +5' in sc[0],nm+' 시나리오 카드 마음 덤 칩',sc[:1])
    ok(od and '마음 +4' in od[0] and '몸 +6' in od[0],nm+' 옛 나눔 기록: 주 영역 나눈 뒤 값 + 보조 칩',od[:1])
    ok(J(pg,"()=>document.querySelectorAll('#log .d183').length")>=3,nm+' 덤은 작은 칩(.d183)')
    print('errs',errs[:4]);ok(not [x for x in errs if 'PAGEERR' in x],nm+' 페이지 오류 없음')
    errs.clear();b.close()
print('FAILS',len(FAILS),FAILS)
