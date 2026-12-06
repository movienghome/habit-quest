# v13.91 시험 — 뽀모도로로 한 일이 시간표에 실제 한 시간(✓ 블록·실제 줄)으로 남음
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def go(pg,tag):
    pg.evaluate("""()=>{const t=newTask({title:'시나리오 쓰기'});t.rep={f:'x',n:5};t.list='Latelier';t.dur=180;saveTask(t);window.__t=t.id;
      window.__run=(back)=>{const k=pget88().kinds.find(z=>z.name==='시나리오 집필');pStart88(k,'work');PM88.t0=Date.now()-25*60000;pTick88(true);
        if(PM88&&PM88.phase==='break'){pStop88(false)}}}""")
    pg.evaluate("window.__run()");pg.wait_for_timeout(300)
    r=pg.evaluate("""()=>{const d=DAYS[dateKey()],t=TASKS[window.__t];const e=d.entries.find(e=>e.tid===t.id);const j=d.entries.find(e=>e.kind==='jar');
      return {e:e&&{ct:e.ct105,c:e.cdur205,pm:e.pm205},j:j&&{st:j.st,dur:j.dur},a:pget88().log.slice(-1)[0].a,last:t.last}}""")
    ok(r['e'] and r['e']['ct'] and r['e']['c']==25 and r['e']['pm']==1,f'[{tag}] 첫 타임: 할 일 기록에 시작 시각·25분',r)
    ok(r['j'] and r['j']['st'] and r['j']['dur']==25 and r['a'],f'[{tag}] 구슬 기록에 st·dur · 뽀모도로 줄에 a',r)
    # 이어서 두 타임 더 (바로 이어짐 → 한 블록으로 늘어남): 시작 시각을 과거로 맞춰 흉내
    pg.evaluate("""()=>{const d=DAYS[dateKey()],e=d.entries.find(e=>e.tid===window.__t);const now=new Date();
      const hm=x=>('0'+x.getHours()).slice(-2)+':'+('0'+x.getMinutes()).slice(-2);
      // 첫 타임을 40분 전에 끝난 걸로 돌려 놓음(요일 경계 방지: 오늘 안에서만)
      const end=new Date(now.getTime()-30*60000),st=new Date(end.getTime()-25*60000);const n=clone(e);n.ct105=hm(st);n.pe205=hm(end);replaceEntry(dateKey(),e,n)}""")
    pg.evaluate("window.__run()");pg.wait_for_timeout(300)
    r2=pg.evaluate("""()=>{const d=DAYS[dateKey()],e=d.entries.find(e=>e.tid===window.__t);return {c:e.cdur205,n:d.entries.filter(x=>x.tid===window.__t).length}}""")
    ok(r2['c']>=50 and r2['n']==1,f'[{tag}] 두 번째 타임이 이어지면 같은 ✓ 블록이 늘고 할 일 기록은 한 줄',r2)
    pg.wait_for_timeout(2500);pg.evaluate("()=>{ui.calSel=dateKey();ui.calAnchor=dateKey();C.ui.cal=C.ui.cal||{};C.ui.cal.mode='1day';save('config');location.hash='calendar';render()}");pg.wait_for_timeout(1500)
    if not pg.evaluate('()=>calShown()'):
        pg.get_by_role('button',name='시간표').first.click();pg.wait_for_timeout(1200)
    b=pg.evaluate("""()=>{const x=[...document.querySelectorAll('.blk.done')].find(b=>/시나리오 쓰기/.test(b.innerText));return x?{h:parseFloat(x.style.height),t:parseFloat(x.style.top)}:null}""")
    ok(b is not None,f'[{tag}] 시간표에 ✓ 시나리오 쓰기 블록이 시각 자리에 뜸',b)
    ad=pg.evaluate("()=>[...document.querySelectorAll('.tgall .dd84')].filter(x=>/시나리오 쓰기/.test(x.innerText)).length")
    ok(ad==0,f'[{tag}] 종일 칸 ✓ 칩은 더 안 뜸',ad)
    pg.evaluate("location.hash='home'");pg.wait_for_timeout(1500)
    hm=pg.evaluate("()=>{const r=[...document.querySelectorAll('#homeGrid .trow[data-task]')].find(x=>/시나리오 쓰기/.test(x.innerText));return r?!!r.querySelector('.c106ok'):null}")
    ok(hm is True,f'[{tag}] 홈 오늘 카드 시나리오 쓰기 줄에 ✓ 오늘 함',hm)
    pg.screenshot(path=f'/tmp/t234-{tag}.png')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
