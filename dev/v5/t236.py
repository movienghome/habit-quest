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
    J(pg,"pOpen88()");pg.wait_for_timeout(500)
    ok(J(pg,"!!document.querySelector('#sheetC .p207k')"),f'[{tag}] 시작 화면에 ⏱ 이 종류 시간 줄')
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
    J(pg,"PM88.t0=Date.now()-41*60000;pTick88(true)");pg.wait_for_timeout(200)
    ok(J(pg,"PM88.phase")=='break' and J(pg,"PM88.dur")==10*60000,f'[{tag}] 1타임 뒤 쉬기 10분(종류 값)')
    for i in range(3):
        J(pg,"pAct88('next')");J(pg,"PM88.t0=Date.now()-41*60000;pTick88(true)");pg.wait_for_timeout(200)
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
    pg.mouse.move(700,500);pg.wait_for_timeout(3600)
    ok(J(pg,"document.getElementById('pomoFl88').classList.contains('col')") and J(pg,"document.getElementById('pomoFl88').offsetWidth")<70,f'[{tag}] 잠깐 뒤 링만 남게 수납',J(pg,"document.getElementById('pomoFl88').offsetWidth"))
    pg.mouse.move(10,J(pg,"document.getElementById('pomoFl88').getBoundingClientRect().y")+15);pg.wait_for_timeout(300)
    ok(not J(pg,"document.getElementById('pomoFl88').classList.contains('col')"),f'[{tag}] 가져다 대면 펼침')
    pg.screenshot(path=f'/tmp/t236-{tag}.png')
    # 끝내면 사라짐
    J(pg,"pStop88(false)");pg.wait_for_timeout(700)
    ok(J(pg,"document.getElementById('pomoFl88').hidden"),f'[{tag}] 타이머 끝내면 플로팅 숨김')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
