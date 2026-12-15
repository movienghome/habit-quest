# v13.156 시험 — 운동 기록 강화 1차: 1분 시간·강도 7단계·세부 종목 칩·종목 편집·세트별 휴식·워밍업·PR·끝난 뒤 메모 (w231)  (v13.178: 새 흐름 화면에 맞춰 V()로 이동 · 세트 편집은 계획 카드의 세트 표)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def V(pg,v,ty=None):
    pg.evaluate("([v,ty])=>{sheetCtx.v241=v;if(ty)sheetCtx.pty241=ty;sheetCtx.op241=null;__wk231.draw231()}",[v,ty]);pg.wait_for_timeout(100)
def OP(pg,n):
    pg.evaluate("(n)=>{sheetCtx.v241='plan';sheetCtx.op241=sheetCtx.wk.ex.findIndex(x=>x.n===n);__wk231.draw231()}",n);pg.wait_for_timeout(100)
with sync_playwright() as pw:
  for W,H,nm in ((390,800,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg)
    pg.evaluate("""()=>{let a=C.actions.find(x=>x.name==='운동');
      if(!a){a={id:'ex231',name:'운동',type:'good',area:'body',xp:30,gold:5,cond:6,opts:[{id:'str143',name:'💪 근력'},{id:'car143',name:'🏃 유산소'}]};C.actions.push(a)}
      // 지난 기록: 스쿼트 60×5 (PR 비교용), 옛 3단계 강도
      const k=addDays(dateKey(),-4);const d=dayOf(k);d.entries=d.entries||[];
      d.entries.push({id:'old291',kind:'act',type:'good',aid:'ex231',name:'운동',xp:30,t:'19:00',dur:40,wk231:{ty:['s'],dur:40,rpe:3,ex:[{n:'스쿼트',s:[{w:60,r:5}]}]}});
      const t=newTask({title:'운동',due:dateKey()});t.status=0;t.aid=a.id;t.rep={f:'x',n:3};saveTask(t);window.__ex=t.id;location.hash='home';render()}""")
    pg.wait_for_timeout(500)
    pg.evaluate("()=>{sheetCtx=null;completeTask(TASKS[window.__ex],{})}");pg.wait_for_timeout(400)
    # 1) 시간 1분 단위 (마무리 화면)
    V(pg,'fin')
    d0=pg.evaluate("()=>+document.getElementById('wk231dur').value")
    pg.click('[data-w231=dur][data-d="1"]');pg.wait_for_timeout(120)
    ok(pg.evaluate("()=>+document.getElementById('wk231dur').value")==d0+1,nm+' ＋ 누르면 1분씩',d0)
    pg.click('[data-w231=dur][data-d="10"]');pg.wait_for_timeout(120)
    ok(pg.evaluate("()=>+document.getElementById('wk231dur').value")==d0+11,nm+' +10 칩')
    pg.fill('#wk231dur','37');pg.dispatch_event('#wk231dur','change');pg.wait_for_timeout(120)
    ok(pg.evaluate("()=>sheetCtx.wk.dur")==37,nm+' 숫자 직접 입력 37분')
    # 2) 강도 7단계
    ok(pg.evaluate("()=>document.querySelectorAll('[data-w231=rpe]').length")==7,nm+' 강도 칸 7개')
    pg.click('[data-w231=rpe][data-k="6"]');pg.wait_for_timeout(120)
    ok(pg.evaluate("()=>sheetCtx.wk.r7")==6,nm+' 강도 6 고름')
    # 3) 세부 종목 칩: 근력만 켜면 근력 종목, 유산소 켜면 유산소 종목
    V(pg,'pick','s')
    t=pg.evaluate("()=>document.querySelector('#sheetC').innerText")
    ok('스쿼트' in t and '러닝' not in t,nm+' 근력만: 근력 종목 칩만',t[:0])
    V(pg,'pick','c')
    t=pg.evaluate("()=>document.querySelector('#sheetC').innerText")
    ok('러닝' in t and '걷기' in t,nm+' 유산소 켜면 유산소 종목 칩')
    # 4) 종목 편집: 추가·이름 바꾸기(기록 같이)·순서·삭제
    V(pg,'pick','s');pg.click('[data-w231=exed][data-k=s]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>/종목 편집/.test(document.querySelector('#sheetC').innerText)&&document.querySelectorAll('.exr231').length>=8"),nm+' 종목 편집 화면')
    pg.click('[data-w231=exadd]');pg.fill('#wk231en','핵스쿼트');pg.click('[data-w231=expart][data-k=하체]');pg.click('[data-w231=exaddok]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>C.wk231x&&C.wk231x.s.some(z=>z.n==='핵스쿼트'&&z.p==='하체')"),nm+' 종목 추가(부위)')
    pg.click('[data-w231=exedit][data-n=스쿼트]');pg.fill('#wk231en','바벨스쿼트');pg.click('[data-w231=exok][data-h="1"]');pg.wait_for_timeout(250)
    ok(pg.evaluate("()=>C.wk231x.s.some(z=>z.n==='바벨스쿼트')&&!C.wk231x.s.some(z=>z.n==='스쿼트')"),nm+' 이름 바꾸기')
    ok(pg.evaluate("()=>dayOf(addDays(dateKey(),-4)).entries.find(e=>e.id==='old291').wk231.ex[0].n")=='바벨스쿼트',nm+' 지난 기록 이름도 같이')
    pg.click('[data-w231=exdel][data-n=푸시업]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>!C.wk231x.s.some(z=>z.n==='푸시업')"),nm+' 종목 삭제(칩에서 빼기)')
    # 순서: 끌어서 (바벨스쿼트 맨 위 → 데드리프트 아래)
    r1=pg.evaluate("()=>{const a=document.querySelector('.exr231[data-rowid=바벨스쿼트] .hand').getBoundingClientRect(),b=document.querySelector('.exr231[data-rowid=데드리프트]').getBoundingClientRect();return [a.x+a.width/2,a.y+a.height/2,b.x+60,b.y+b.height*0.8]}")
    drag(pg,(r1[0],r1[1]),(r1[2],r1[3]))
    order=pg.evaluate("()=>C.wk231x.s.map(z=>z.n)")
    ok(order.index('바벨스쿼트')>order.index('데드리프트'),nm+' 끌어서 순서 바꿈',order[:4])
    pg.click('[data-w231=exback]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>!!document.getElementById('q241')&&sheetCtx.wk.dur===37"),nm+' 편집 뒤 기록 창 그대로(시간 유지)')
    # 5) 세트: 워밍업 + 세트별 휴식
    pg.click('[data-w231=exn][data-n=바벨스쿼트]');pg.wait_for_timeout(150)
    OP(pg,'바벨스쿼트')
    for i in range(3):
        pg.click('[data-w231=addset]');pg.wait_for_timeout(100)
    pg.click('[data-w231=wu2][data-si="0"]');pg.wait_for_timeout(100)
    pg.click('[data-w231=xrt][data-v="180"]');pg.wait_for_timeout(100)       # 종목 기본 180
    pg.click('[data-w231=rsx]');pg.wait_for_timeout(100)
    for i in range(3):pg.click('[data-w231=srt2][data-si="0"]');pg.wait_for_timeout(80)   # 180→300→30→60: 이 세트만 60초
    w=pg.evaluate("()=>sheetCtx.wk")
    sq=[x for x in w['ex'] if x['n']=='바벨스쿼트'][0]
    ok(sq['s'][0].get('u')==1 and sq['s'][0].get('rt')==60,nm+' 워밍업 + 이 세트만 60초',sq['s'][0])
    ok(sq.get('rt')==180 and pg.evaluate("()=>C.wk231x.s.find(z=>z.n==='바벨스쿼트').rt")==180,nm+' 이 종목 기본 180초(기억)')
    ok(pg.evaluate("()=>{const x=sheetCtx.wk.ex.find(y=>y.n==='바벨스쿼트');return [__wk231.restFor(x,0),__wk231.restFor(x,1)]}")==[60,180],nm+' 휴식 우선순위 세트>종목')
    # 무게 올려 PR(80×5), 워밍업은 빼고 셈
    pg.fill('[data-sv241=w][data-si="1"]','80');pg.fill('[data-sv241=w][data-si="0"]','45');pg.wait_for_timeout(100)   # 워밍업 45 (볼륨 제외)
    pg.screenshot(path=f'/tmp/t291-sheet-{nm}.png')
    # 6) 저장(메모는 기록 창에서 한 번만) → 알림 + PR
    V(pg,'fin');pg.fill('#sxNote','무릎 약간 뻐근');pg.click('[data-w231=wmood][data-k="4"]');pg.wait_for_timeout(100)
    pg.click('[data-sheet=ok]');pg.wait_for_timeout(900)
    ok(pg.evaluate("()=>$('sheet').hidden"),nm+' 끝난 뒤 두 번째 창 없음(메모 한 번만)')
    e=pg.evaluate("()=>curDay().entries.find(x=>x.wk231&&x.id!=='old291')")
    ok(e['wk231']['r7']==6 and e['wk231']['dur']==37 and e['note']=='무릎 약간 뻐근' and e['wk231']['mood']==4 and e['wk231'].get('pr'),nm+' 저장: 강도·시간·메모·컨디션·PR',json.dumps(e['wk231'].get('pr'),ensure_ascii=False))
    pg.screenshot(path=f'/tmp/t291-sum-{nm}.png')
    # 7) 몸 화면 달력 📝 + 날짜 상세에 메모
    pg.evaluate("()=>{location.hash='body';render()}");pg.wait_for_timeout(900)
    ok(pg.evaluate("()=>/📝/.test(document.querySelector('#wk231 .d231.td').innerText)"),nm+' 달력 날짜에 📝')
    pg.evaluate("()=>document.querySelector('#wk231 .d231.td').click()");pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>/무릎 약간 뻐근/.test(document.getElementById('sheetC').innerText)&&/강도 6\\/7/.test(document.getElementById('sheetC').innerText)"),nm+' 날짜 상세에 메모·강도 6/7')
    pg.screenshot(path=f'/tmp/t291-day-{nm}.png')
    # 8) 옛 3단계 기록은 읽을 때 변환(3→6)
    ok(pg.evaluate("()=>__wk231.r7(dayOf(addDays(dateKey(),-4)).entries.find(e=>e.id==='old291').wk231)")==6,nm+' 옛 강도 3 → 6')
    # 9) 새로고침해도 종목 목록 유지(설정 저장)
    ok(pg.evaluate("()=>normConfig(JSON.parse(JSON.stringify(C))).wk231x.s.some(z=>z.n==='핵스쿼트')"),nm+' 종목 목록 설정에 남음')
    b.close()
print('ERRS',[e for e in errs if 'PAGEERR' in e][:5])
print('FAILS',len(FAILS),FAILS)
