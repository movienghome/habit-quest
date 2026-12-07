# v13.104 시험 — 뽀모도로 ↔ 같은 이름 계획 처리·카드 매칭·구슬·시간표 ✓ 블록(작업일지)·집중 칩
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
        pg.get_by_role('button',name='시간표').first.click();pg.wait_for_timeout(1200)
def go(pg,tag):
    J(pg,"""C.actions.push({id:'ck210',name:'시나리오 쓰기',type:'good',area:'make',cond:3,gold:2,xp:6,marble:'script:write'})""")
    J(pg,"""(()=>{const r=newTask({title:'시나리오 쓰기'});r.rep={f:'x',n:5};r.list='Latelier';r.dur=120;saveTask(r);
      const p=newTask({title:'시나리오 쓰기'});p.due=dateKey();p.time='09:00';p.dur=180;p.aid='ck210';saveTask(p);window.__p=p.id;window.__r=r.id;
      save('config')})()""")
    ok(J(pg,"cardOf207('시나리오 집필')&&cardOf207('시나리오 집필').name")=='시나리오 쓰기',f'[{tag}] 시나리오 집필 → 시나리오 쓰기 카드 자동 찾음')
    ok(J(pg,"cardOf207('작업일지 쓰기').id")=='g17',f'[{tag}] 작업일지 쓰기 카드 그대로')
    ok(J(pg,"JSON.stringify(pJar88(pget88('-').kinds[1]))")=='{"jar":"script","mt":"journal"}',f'[{tag}] 작업일지 쓰기 → 시나리오 병 작업일지 구슬')
    cal(pg)
    pre=J(pg,"[...document.querySelectorAll('.blk:not(.done)')].filter(b=>/시나리오 쓰기/.test(b.innerText)).length")
    ok(pre>=1,f'[{tag}] 시험 전: 09:00 계획 블록이 시간표에 있음',pre)
    nj0=J(pg,"DAYS[dateKey()].entries.filter(e=>e.jar==='script').length")
    timer(pg,'시나리오 집필')
    ok(J(pg,"TASKS[window.__p].status")==2,f'[{tag}] 같은 이름 오늘 계획을 한 걸로 끝냄')
    ok(J(pg,"pget88('-').log.filter(x=>x.k==='시나리오 집필').pop().tid")==J(pg,"window.__p"),f'[{tag}] 뽀모도로 줄에 그 할 일 연결')
    timer(pg,'시나리오 집필')
    ok(J(pg,"pget88('-').log.filter(x=>x.k==='시나리오 집필').pop().tid")==J(pg,"window.__p"),f'[{tag}] 둘째 타임도 같은 할 일에 연결(끝낸 일이어도)')
    nj=J(pg,"DAYS[dateKey()].entries.filter(e=>e.jar==='script').length")-nj0
    ok(nj>=2 and nj<=3,f'[{tag}] 시나리오 병 구슬: 타임마다 1개(카드 구슬 겹침 없음)',nj)
    ok(J(pg,"DAYS[dateKey()].entries.filter(e=>e.aid==='ck210').length")==2,f'[{tag}] 시나리오 쓰기 카드 기록 2개(첫 타임은 끝냄 기록이 카드를 적음·둘째만 새로, 3개 아님)',J(pg,"DAYS[dateKey()].entries.filter(e=>e.aid==='ck210').length"))
    # 작업일지 2타임
    nw0=J(pg,"DAYS[dateKey()].entries.filter(e=>e.jar==='script'&&e.mt==='journal').length")
    timer(pg,'작업일지 쓰기');timer(pg,'작업일지 쓰기')
    ok(J(pg,"DAYS[dateKey()].entries.filter(e=>e.jar==='script'&&e.mt==='journal').length")-nw0==2,f'[{tag}] 작업일지 2타임 → 작업일지 구슬 2개',J(pg,"DAYS[dateKey()].entries.filter(e=>e.jar==='script'&&e.mt==='journal').length")-nw0)
    # 실제 시간 흐름처럼 시작 시각 고쳐 두기
    J(pg,"(()=>{const L=pget88('-').log;const w=L.filter(x=>x.k==='작업일지 쓰기');w[0].a='16:00';w[1].a='16:30';const s=L.filter(x=>x.k==='시나리오 집필');s[0].a='14:30';s[1].a='15:00';const e=DAYS[dateKey()].entries.find(x=>x.tid===window.__p);const n=clone(e);n.ct105='14:30';n.cdur205=55;replaceEntry(dateKey(),e,n);save('config');render()})()")
    cal(pg)
    info=J(pg,"(()=>{const bs=[...document.querySelectorAll('.blk.done')].map(b=>({t:b.innerText.replace(/\\s+/g,' ').trim(),id:b.dataset.ctask,drag:b.getAttribute('data-drag'),top:b.style.top,h:b.style.height}));const pl=[...document.querySelectorAll('.blk:not(.done)')].filter(b=>/시나리오 쓰기/.test(b.innerText)).length;return {bs,pl}})()")
    ok(info['pl']==0,f'[{tag}] 끝낸 뒤 09:00 계획 블록은 사라짐',info['pl'])
    sc=[b for b in info['bs'] if '시나리오 쓰기' in b['t']]
    ok(len(sc)==1 and '🍅 2' in sc[0]['t'] and '집중' in sc[0]['t'],f'[{tag}] 시나리오 ✓ 블록 하나 + 🍅 2 · 집중 칩',sc)
    wl=[b for b in info['bs'] if '작업일지' in b['t']]
    ok(len(wl)==1 and '🍅 2' in wl[0]['t'] and wl[0]['id'].startswith('pm210:') and wl[0]['drag'] is None,f'[{tag}] 작업일지 ✓ 블록(뽀모도로 기록으로 한 덩어리) + 🍅 2',wl)
    ok(J(pg,"(()=>{const c=document.querySelector('.blk.done .fr207');return !!c&&getComputedStyle(c).display==='inline-block'})()"),f'[{tag}] 집중 칩 inline-block(취소선 안 걸림)')
    # 합성 블록을 눌러도 오류 없음
    pg.evaluate("document.querySelector('.blk.done[data-ctask^=\"pm210:\"]').click()");pg.wait_for_timeout(400)
    pg.screenshot(path=f'/tmp/t244-{tag}.png')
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
