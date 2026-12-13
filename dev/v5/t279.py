# v13.145 시험 — 운동 기록 창(종류·시간·강도·종목·세트·타이머)·저장·달력·통계 (w231)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
with sync_playwright() as pw:
  for W,H,nm in ((390,800,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg)
    pg.evaluate("""()=>{let a=C.actions.find(x=>x.name==='운동');
      if(!a){a={id:'ex231',name:'운동',type:'good',area:'body',xp:30,gold:5,cond:6,opts:[{id:'str143',name:'💪 근력'},{id:'car143',name:'🏃 유산소'}]};C.actions.push(a)}
      const t=newTask({title:'운동',due:dateKey()});t.status=0;t.aid=a.id;t.rep={f:'x',n:2};saveTask(t);window.__ex=t.id;
      location.hash='home';render()}""")
    pg.wait_for_timeout(500)
    # 1) ○ → 운동 기록 창
    pg.evaluate("()=>{sheetCtx=null;completeTask(TASKS[window.__ex],{})}");pg.wait_for_timeout(400)
    ok(pg.evaluate("()=>!!document.querySelector('#sheetC .wk231')"),nm+' 운동 기록 창이 뜸')
    ok(pg.evaluate("()=>!/타이머로 하기<\\/button>/.test(document.querySelector('#sheetC').innerHTML.replace(/<small[^>]*>.*?<\\/small>/g,''))||!!document.querySelector('[data-w231=start]')"),nm+' 기본 타이머 단추 대신 새 타이머')
    # 2) 종류·종목·세트
    pg.click('[data-w231=ty][data-k=c]');pg.click('[data-w231=exn][data-n=스쿼트]');pg.wait_for_timeout(150)
    pg.click('[data-w231=addset]');pg.wait_for_timeout(150)
    pg.click('[data-w231=adj][data-k=w][data-d="2.5"]');pg.click('[data-w231=adj][data-k=r][data-d="1"]');pg.wait_for_timeout(150)
    pg.click('[data-w231=exn][data-n=러닝]');pg.wait_for_timeout(150)
    pg.click('[data-w231=adj][data-k=km][data-d="1"]');pg.wait_for_timeout(150)
    ok(pg.evaluate("()=>sheetCtx.wk.ex.length===2&&sheetCtx.wk.ex[0].s.length===1&&sheetCtx.wk.ex[1].km>0"),nm+' 종목·세트·거리 담김',pg.evaluate("()=>JSON.stringify(sheetCtx.wk)"))
    # 3) 타이머: 시작→세트 시작→끝→휴식→다음
    pg.click('[data-w231=start]');pg.wait_for_timeout(200)
    pg.click('[data-w231=exn][data-n=러닝]');pg.wait_for_timeout(100)   # 러닝 빼기(현재 종목 변경)
    pg.click('[data-w231=exn][data-n=스쿼트]') if False else None
    pg.click('[data-w231=exn][data-n=스쿼트]');pg.wait_for_timeout(100);pg.click('[data-w231=exn][data-n=스쿼트]');pg.wait_for_timeout(100)
    pg.click('[data-w231=setgo]');pg.wait_for_timeout(1300)
    pg.click('[data-w231=setend]');pg.wait_for_timeout(1200)
    pg.click('[data-w231=setgo]');pg.wait_for_timeout(300)
    pg.click('[data-w231=setend]');pg.wait_for_timeout(300)
    pg.click('[data-w231=end]');pg.wait_for_timeout(300)
    w=pg.evaluate("()=>sheetCtx.wk");print(w)
    ex=[x for x in w['ex'] if x['n']=='스쿼트'][0]
    ok(len(ex['s'])>=2 and any(s.get('d') for s in ex['s']) and any(s.get('rs') for s in ex['s']),nm+' 세트 시간·휴식 기록',ex)
    ok(w.get('dur',0)>=1 and w.get('st'),nm+' 총 시간·시작 시각',w.get('dur'))
    pg.screenshot(path=f'/tmp/t279-sheet-{nm}.png')
    # 4) 저장
    pg.click('[data-sheet=ok]');pg.wait_for_timeout(600)
    e=pg.evaluate("()=>{const d=curDay();return d.entries.find(x=>x.wk231)||null}")
    ok(bool(e) and e['wk231']['ex'] and e.get('dur'),nm+' 기록에 wk231·dur 저장',json.dumps(e,ensure_ascii=False)[:200] if e else '')
    # 5) 고치기
    pg.evaluate("(id)=>{sheetCtx=null;openDoneSheet({edit:{date:dateKey(),id}})}",e['id']);pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>!!document.querySelector('#sheetC .wk231')&&sheetCtx.wk.ex.length>0"),nm+' 고치기도 운동 창')
    pg.click('[data-w231=rpe][data-k="3"]');pg.click('[data-sheet=save]');pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>curDay().entries.find(x=>x.wk231).wk231.rpe===3"),nm+' 고친 강도 저장')
    # 6) 지난 날 기록 추가 + 몸 화면 달력·통계
    pg.evaluate("""()=>{const k=addDays(dateKey(),-3);const d=dayOf(k);d.entries=d.entries||[];
      d.entries.push({id:'old231',kind:'act',type:'good',aid:'ex231',name:'운동 · 💪 근력',xp:30,t:'19:00',wk231:{ty:['s'],dur:50,rpe:2,ex:[{n:'스쿼트',s:[{w:60,r:10,d:40,rs:80},{w:60,r:10,d:42,rs:90}]},{n:'벤치프레스',s:[{w:40,r:10}]}]}});
      d.entries.push({id:'leg231',kind:'act',type:'good',name:'운동',xp:30,note:'옛 메모'});
      location.hash='body';render()}""")
    pg.wait_for_timeout(900)
    ok(pg.evaluate("()=>!!document.getElementById('wk231')"),nm+' 몸 기록에 운동 칸')
    ok(pg.evaluate("()=>document.querySelectorAll('#wk231 .d231.has').length>=2"),nm+' 달력에 운동한 날 표시',pg.evaluate("()=>document.querySelectorAll('#wk231 .d231.has').length"))
    pg.evaluate("()=>document.getElementById('wk231').scrollIntoView()");pg.wait_for_timeout(200)
    pg.screenshot(path=f'/tmp/t279-panel-{nm}.png')
    pg.click('#wk231 [data-w231=mode][data-k=m]');pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>/이번 달/.test(document.getElementById('wk231').innerText)"),nm+' 월간 통계 전환')
    pg.evaluate("()=>document.querySelector('#wk231 .d231.has:not(.td)').click()");pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>/스쿼트/.test(document.getElementById('sheetC').innerText)"),nm+' 날짜 누르면 상세(종목)')
    pg.screenshot(path=f'/tmp/t279-day-{nm}.png')
    pg.evaluate("()=>document.querySelector('#sheetC [data-w231=ex]').click()");pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>/최근 기록/.test(document.getElementById('sheetC').innerText)"),nm+' 종목 누르면 진행')
    pg.screenshot(path=f'/tmp/t279-ex-{nm}.png')
    b.close()
print('ERRS',[e for e in errs if 'wk231' in e or 'w231' in e or 'PAGEERR' in e][:5])
print('FAILS',len(FAILS),FAILS)
