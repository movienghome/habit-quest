# v13.188 시험 — 새벽 기록 순서(하루 경계 앞 시각은 맨 끝) · 일퀘 줄 합치기 · 옛 뽀모도로 짝 한 줄
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
TIMER="""(n)=>{const k=pget88().kinds.find(z=>z.name===n);pStart88(k,'work');PM88.t0=Date.now()-25*60000;PM88.s0=Date.now()-25*60000;pTick88(true);if(PM88)pStop88(false)}"""
def go(pg,tag):
    J(pg,"("+TIMER+")('시나리오 집필')");pg.wait_for_timeout(300)
    J(pg,"location.hash='home';render()");pg.wait_for_timeout(700)
    h=J(pg,"homeLog.innerText.replace(/\\s+/g,' ')")
    ok('시나리오 25분 집필 · 일퀘' in h,f'[{tag}] 카드 줄에 · 일퀘 표시',h[:200])
    ok('일퀘: 시나리오 25분 집필' not in h,f'[{tag}] 일퀘 따로 줄 없음')
    ok(J(pg,"curDay().entries.some(e=>e.kind==='quest'&&/시나리오 25분/.test(e.name))"),f'[{tag}] 일퀘 기록 자체는 그대로 있음')
    # 옛 뽀모도로(짝표 없음) 두 줄 → 한 줄
    J(pg,"""(()=>{const d=curDay();d.entries.forEach(e=>{delete e.pk240});save(d.date);render()})()""");pg.wait_for_timeout(500)
    h2=J(pg,"homeLog.querySelectorAll('li').length")
    nm=J(pg,"[...homeLog.querySelectorAll('li')].filter(l=>/시나리오 25분 집필/.test(l.innerText)).length")
    ok(nm==1,f'[{tag}] 짝표 없는 옛 기록도 시나리오 줄 한 줄',nm)
    # 새벽 순서
    J(pg,"""(()=>{C.dayStart=5;const d=curDay();d.entries=[];
      const mk=(t,n)=>({id:uid(),kind:'act',type:'good',name:n,t,xp:1,gold:0,cond:0});
      d.entries.unshift(mk('23:00','밤일'));d.entries.unshift(mk('09:00','아침일'));d.entries.unshift(mk('01:10','새벽일'));d.entries.unshift(mk('02:30','더새벽'));
      save(d.date);render();})()""");pg.wait_for_timeout(500)
    names=J(pg,"[...homeLog.querySelectorAll('li')].map(l=>l.innerText.replace(/\\s+/g,' '))")
    order=[x for x in ['밤일','아침일','새벽일','더새벽'] for n in names if x in n]
    pos=[next(i for i,n in enumerate(names) if x in n) for x in ['더새벽','새벽일','밤일','아침일']]
    ok(pos==sorted(pos),f'[{tag}] 홈: 최근 위쪽 — 더새벽(02:30)>새벽(01:10)>밤>아침',names)
    J(pg,"location.hash='log';render()");pg.wait_for_timeout(500)
    J(pg,"(()=>{const d=curDay();d.entries.sort((a,b)=>tk68(b).localeCompare(tk68(a)));})()")
    ok(J(pg,"['01:10','23:00'].map(t=>tk68({t}))")==['25:10','23:00'],f'[{tag}] tk68 새벽은 +24')
def quick(pg,tag):
    J(pg,"(()=>{C.dayStart=5;const d=curDay();d.entries=[];C.pin133=[];const a=C.actions.find(a=>a.type==='good'&&!a.doneAt&&a.id!=='g9'&&!(a.opts&&a.opts.length)&&!/운동/.test(a.name));window.__qa=a.id;pinToggle133(a.id);save('config');location.hash='home';render()})()");pg.wait_for_timeout(700)
    sel="#pin141 [data-p141='"+J(pg,'window.__qa')+"']"
    pg.click(sel);pg.wait_for_timeout(500)
    ok(J(pg,"curDay().entries.some(e=>e.aid===window.__qa)"),f'[{tag}] 칩 눌러 기록됨')
    pg.click(sel,button='right');pg.wait_for_timeout(400)
    mt=J(pg,"(document.querySelector('#m61')||{innerText:''}).innerText.replace(/\\s+/g,' ')")
    ok('ℹ 설명·통계' in mt and '✎ 편집' in mt and '오늘 기록 취소' in mt,f'[{tag}] 우클릭 메뉴: 통계·편집·오늘 기록 취소',mt[:160])
    ok(not J(pg,"!!document.querySelector('#sheetC.open,.sheet.open')&&/카드 편집/.test(document.body.innerText)"),f'[{tag}] 편집 창이 바로 뜨지 않음')
    pg.click("#m61 button:has-text('오늘 기록 취소')");pg.wait_for_timeout(600)
    ok(not J(pg,"curDay().entries.some(e=>e.aid===window.__qa)"),f'[{tag}] 취소하면 오늘 기록이 지워짐')
    ok('✓' not in J(pg,"document.querySelector(\"#pin141 [data-p141='\"+window.__qa+\"']\").innerText"),f'[{tag}] 칩이 다시 ○')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag);quick(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:400])
        b.close()
print('ERRS',[x for x in errs if 'PAGEERR' in x][:3])
print('FAILS',len(FAILS),FAILS)
