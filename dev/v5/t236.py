# v13.93 시험 — 뽀모도로 1단계: 종류별 시간·긴 휴식·5분 전 알림·하루 목표·플로팅(끌기·가장자리 수납)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def go(pg,tag):
    # 기본값은 그대로
    ok(J(pg,"(()=>{const g=pget88('-');return g.w===25&&g.b===5&&g.lb===15&&g.ev===4&&!g.warn&&g.goal===0})()"),f'[{tag}] 기본 25·5·긴 15·4타임마다·알림 꺼짐·목표 없음')
    # 시작 화면 종류별 칸
    J(pg,"pOpen88()");pg.wait_for_timeout(500);J(pg,"(()=>{const f=document.querySelector('#sheetC .p219s');if(f)f.open=true})()")
    ok(J(pg,"!!document.querySelector('#sheetC .p207k')"),f'[{tag}] 시작 화면에 ⏱ 이 종류 시간 줄')
    row=J(pg,"(()=>{const r=document.querySelector('#sheetC .p207k');const L=[...r.querySelectorAll('label')];return {t:r.innerText.replace(/\\s+/g,' '),w:r.getBoundingClientRect().width,lh:L[0].getBoundingClientRect().height,rw:r.scrollWidth}})()")
    ok('기본' not in row['t'] and '이 종류' not in row['t'] and '집중' in row['t'] and '긴 휴식' in row['t'] and row['lh']<44 and row['rw']<=row['w']+1,f'[{tag}] 시간 줄: 기본·라벨 없이 집중/쉬기/긴 휴식 한 줄',row)
    pg.screenshot(path=f'/tmp/t236-row-{tag}.png')
    pg.select_option('#sheetC [data-p207^="w:"]','40');pg.wait_for_timeout(300)
    pg.select_option('#sheetC [data-p207^="b:"]','10');pg.wait_for_timeout(300)
    pg.select_option('#sheetC [data-p207^="lb:"]','30');pg.wait_for_timeout(300)
    r=J(pg,"(()=>{const k=C.pomo88.kinds[0],g=pget88(k.id),d=pget88('-');return {k:[k.w,k.b,k.lb],g:[g.w,g.b,g.lb],d:[d.w,d.b,d.lb],c:[C.pomo88.w,C.pomo88.b]}})()")
    ok(r['k']==[40,10,30] and r['g']==[40,10,30] and r['d']==[25,5,15] and r['c']==[25,5],f'[{tag}] 종류 값이 저장되고 기본값은 안 변함',r)
    ok('40분' in J(pg,"document.querySelector('#sheetC .p88start')?document.querySelector('#sheetC').innerText:''") ,f'[{tag}] 안내 글이 40분')
    # 두 번째 종류는 기본 그대로
    ok(J(pg,"pget88(C.pomo88.kinds[1].id).w")==25,f'[{tag}] 다른 종류는 기본 25분')
    # 시작 → 40분 타이머, 완료 → 긴 휴식은 4타임째만
    J(pg,"(()=>{pStart88(C.pomo88.kinds[0],'work')})()")
    ok(J(pg,"PM88.dur")==40*60000,f'[{tag}] 시작하면 40분')
    # 5분 전 알림
    J(pg,"C.pomo88.warn=true;PM88.t0=Date.now()-36*60000+0;pTick88(true)")
    ok(J(pg,"PM88.w5")==1,f'[{tag}] 5분 남으면 알림 한 번(w5)')
    J(pg,"C.pomo88.warn=false;PM88.w5=0;PM88.t0=Date.now()-36*60000;pTick88(true)")
    ok(J(pg,"PM88.w5")==0,f'[{tag}] 알림 꺼 두면 안 울림')
    J(pg,"PM88.t0=Date.now()-40*60000-500;pTick88(true)");pg.wait_for_timeout(200)
    ok(J(pg,"PM88.phase")=='break' and J(pg,"PM88.dur")==10*60000,f'[{tag}] 1타임 뒤 쉬기 10분(종류 값)')
    for i in range(3):
        J(pg,"pAct88('next')");J(pg,"PM88.t0=Date.now()-40*60000-500;pTick88(true)");pg.wait_for_timeout(200)
    ok(J(pg,"PM88.n")==4 and J(pg,"PM88.phase")=='break' and J(pg,"PM88.dur")==30*60000 and J(pg,"PM88.long")==1,f'[{tag}] 4타임째 뒤는 긴 휴식 30분',J(pg,"[PM88.n,PM88.phase,PM88.dur,PM88.long]"))
    # 하루 목표
    J(pg,"pStop88(false);C.pomo88.goal=3;save('config')")
    J(pg,"pOpen88()");pg.wait_for_timeout(400)
    ok('/3' in J(pg,"(document.querySelector('#sheetC .p207g')||{innerText:''}).innerText"),f'[{tag}] 목표 줄 n/3',J(pg,"(document.querySelector('#sheetC .p207g')||{innerText:''}).innerText"))
    J(pg,"closeSheet()")
    # 플로팅
    J(pg,"localStorage.removeItem('hq_pfl88')");
    J(pg,"(()=>{const k=C.pomo88.kinds[1];pStart88(k,'work')})()")
    ok(J(pg,"!document.getElementById('pomoFl88')||document.getElementById('pomoFl88').hidden"),f'[{tag}] 플로팅은 기본 꺼짐')
    J(pg,"(()=>{const st=JSON.parse(localStorage.getItem('hq_pfl88')||'{}');st.on=1;localStorage.setItem('hq_pfl88',JSON.stringify(st));FL207=null})()");pg.wait_for_timeout(600)
    ok(J(pg,"!!PM88"),f'[{tag}] 새로고침 뒤에도 타이머 유지')
    J(pg,"pTick88(true)");pg.wait_for_timeout(300)
    fl=J(pg,"(()=>{const e=document.getElementById('pomoFl88');if(!e||e.hidden)return null;const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,t:e.querySelector('.fl88m').textContent}})()")
    ok(fl and ':' in fl['t'],f'[{tag}] 플로팅 알약이 뜨고 남은 시간 표시',fl)
    # 끌어서 왼쪽 가장자리에 놓기 → 붙음 → 수납
    x,y=fl['x']+fl['w']/2,fl['y']+10
    pg.mouse.move(x,y);pg.mouse.down();pg.mouse.move(x-50,y+30,steps=4);pg.mouse.move(8,y+40,steps=6);pg.mouse.up();pg.wait_for_timeout(300)
    st=J(pg,"JSON.parse(localStorage.getItem('hq_pfl88'))")
    ok(st['e']=='l' and J(pg,"document.getElementById('pomoFl88').getBoundingClientRect().x")==0,f'[{tag}] 왼쪽 가장자리에 놓으면 붙음',st)
    pg.mouse.move(700,500);pg.wait_for_timeout(4600)
    ok(J(pg,"document.getElementById('pomoFl88').classList.contains('col')") and J(pg,"document.getElementById('pomoFl88').offsetWidth")<=32 and J(pg,"document.getElementById('pomoFl88').getBoundingClientRect().x")==0,f'[{tag}] 4초 뒤 얇은 손잡이로 수납(끝에 딱 붙음)',J(pg,"document.getElementById('pomoFl88').offsetWidth"))
    yy=J(pg,"document.getElementById('pomoFl88').getBoundingClientRect().y")+30
    pg.mouse.move(14,yy);pg.wait_for_timeout(500)
    ok(J(pg,"document.getElementById('pomoFl88').classList.contains('col')"),f'[{tag}] 가져다 대기만 해서는 안 펼침')
    run0=J(pg,"PM88.run")
    pg.mouse.down();pg.mouse.up();pg.wait_for_timeout(300)
    ok(not J(pg,"document.getElementById('pomoFl88').classList.contains('col')") and J(pg,"PM88.run")==run0,f'[{tag}] 눌러서 펼침 · 일시정지는 안 눌림')
    J(pg,"(()=>{const st=JSON.parse(localStorage.getItem('hq_pfl88'));st.e='l';st.c=1;st.y=200;localStorage.setItem('hq_pfl88',JSON.stringify(st));FL207=null;flPlace207(document.getElementById('pomoFl88'))})()");pg.wait_for_timeout(200)
    yy=J(pg,"document.getElementById('pomoFl88').getBoundingClientRect().y")+30
    pg.mouse.move(14,yy);pg.mouse.down();pg.mouse.move(80,yy,steps=5);pg.mouse.move(160,yy+10,steps=5);pg.mouse.up();pg.wait_for_timeout(800)
    ok(J(pg,"PM88.run")==run0 and J(pg,"document.getElementById('pomoFl88').getBoundingClientRect().x")>30,f'[{tag}] 스와이프로 꺼내 옮겨도 일시정지 안 눌림')
    pg.click('#pomoFl88 [data-fl207="exp"]');pg.wait_for_timeout(300)
    ok(J(pg,"!document.querySelector('#pomoFl88 .fl88e').hidden") and J(pg,"document.querySelector('#pomoFl88 .s-t').textContent")!='',f'[{tag}] ▾ 펼치면 오늘·이번 주 집중',J(pg,"document.querySelector('#pomoFl88 .fl88e').innerText"))
    pg.click('#pomoFl88 [data-fl207="menu"]');pg.wait_for_timeout(300)
    ok(J(pg,"document.querySelectorAll('#pomoFl88 .fl88mn button').length")>=4,f'[{tag}] ⋯ 메뉴 항목',J(pg,"document.querySelector('#pomoFl88 .fl88mn').innerText"))
    pg.click('#pomoFl88 [data-fl207="warn"]');pg.wait_for_timeout(300)
    ok(J(pg,"C.pomo88.warn")==True,f'[{tag}] 메뉴에서 5분 전 알림 켜기')
    pg.screenshot(path=f'/tmp/t236-{tag}.png')
    J(pg,"if(PM88)pStop88(false)")
    r=J(pg,"""(()=>{const t=newTask({title:'시나리오 쓰기'});t.rep={f:'x',n:5};t.list='Latelier';t.dur=180;saveTask(t);const k=dateKey(),d=DAYS[k];
      ['19:27','19:57','20:25'].forEach(tm=>d.entries.unshift({id:'x'+tm,kind:'jar',type:'good',name:'병',note:'🍅 시나리오 집필 25분',xp:20,gold:0,t:tm}));completeTask(t,{direct:1});
      const r=retro207();const e=DAYS[k].entries.find(x=>x.tid===t.id);const js=DAYS[k].entries.filter(x=>x.kind==='jar'&&x.note&&x.st).map(x=>x.st).sort();
      return {r,ct:e&&e.ct105,c:e&&e.cdur205,js}})()""")
    ok(r['r']['nj']>=3 and r['js'][-3:]==['19:02','19:32','20:00'] and r['ct']=='19:02' and r['c']==83,f'[{tag}] 소급: 3타임 시작 19:02·19:32·20:00 · ✓ 블록 19:02부터 83분',r)
    # 끝내면 사라짐
    J(pg,"if(PM88)pStop88(false)");pg.wait_for_timeout(700)
    ok(J(pg,"document.getElementById('pomoFl88').hidden"),f'[{tag}] 타이머 끝내면 플로팅 숨김')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x or 'fl88' in x or 'Stats' in x or 'TypeError' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
