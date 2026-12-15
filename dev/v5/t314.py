# v13.185 시험 — 같은 할 일의 뽀모도로가 시간 떨어져 있으면(오후 2 + 저녁 2) 시간표 ✓ 블록도 따로
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
TIMER="""(n)=>{const k=pget88().kinds.find(z=>z.name===n);pStart88(k,'work');PM88.t0=Date.now()-25*60000;PM88.s0=Date.now()-25*60000;pTick88(true);if(PM88)pStop88(false)}"""
def timer(pg,name):
    J(pg,"("+TIMER+")('"+name+"')");pg.wait_for_timeout(200)
def cal(pg):
    J(pg,"(()=>{ui.calSel=dateKey();ui.calAnchor=dateKey();C.ui.cal=C.ui.cal||{};C.ui.cal.mode='1day';save('config');location.hash='calendar';render()})()");pg.wait_for_timeout(1500)
    if not J(pg,'calShown()'):
        J(pg,"document.querySelector('#t84tt').click()");pg.wait_for_timeout(1200)
def go(pg,tag):
    J(pg,"""C.actions.push({id:'ck210',name:'시나리오 쓰기',type:'good',area:'make',cond:3,gold:2,xp:6,marble:'script:write'})""")
    J(pg,"""(()=>{const p=newTask({title:'시나리오'});p.due=dateKey();p.time='16:00';p.dur=60;p.aid='ck210';saveTask(p);window.__p=p.id;save('config')})()""")
    for i in range(4):timer(pg,'시나리오 집필')
    J(pg,"(()=>{const L=pget88('-').log.filter(x=>x.k==='시나리오 집필');['16:04','16:35','21:00','21:30'].forEach((h,i)=>L[i].a=h);const e=DAYS[dateKey()].entries.find(x=>x.tid===L[0].tid&&x.pm205);if(e){const n=clone(e);n.ct105='16:04';n.cdur205=55;replaceEntry(dateKey(),e,n)}save('config');render()})()")
    cal(pg)
    info=J(pg,"[...document.querySelectorAll('.blk.done')].map(b=>({t:b.innerText.replace(/\\s+/g,' ').trim(),id:b.dataset.ctask}))")
    sc=[b for b in info if '시나리오' in b['t']]
    ok(len(sc)==2,f'[{tag}] 시나리오 ✓ 블록 둘(오후·저녁)',sc)
    ok(sum('🍅 2' in b['t'] for b in sc)==2,f'[{tag}] 각 블록 칩 🍅 2',sc)
    ok(any(b['id'].startswith('pm210:') for b in sc),f'[{tag}] 저녁은 뽀모도로 기록 합성 블록')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:400])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    ok(not [x for x in errs if 'PAGEERR' in x],'페이지 오류 없음')
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
