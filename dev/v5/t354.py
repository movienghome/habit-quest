# v13.227 시험 — 홈 오늘 한 일 줄 우클릭 = 카드 메뉴
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
def menu(pg):return J(pg,"(()=>{const m=document.querySelector('#m61');return m&&getComputedStyle(m).display!=='none'?m.innerText:''})()")
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(420,860,'폰')]:
        b,pg=run(pw,W,H)
        try:
            J(pg,"()=>{const a=C.actions.find(x=>x.type==='good');window.__an=a.name;applyEntry(curDay(),actEntry(a,{}));const a2=C.actions.filter(x=>x.type==='good')[1];window.__a2=a2.name;const t=newTask({title:'카드할일',aid:a2.id});saveTask(t);applyEntry(curDay(),{kind:'task',type:'good',name:'카드할일',tid:t.id,xp:5,gold:0,cond:0});const t2=newTask({title:'그냥할일'});saveTask(t2);completeTask(t2);applyEntry(curDay(),actEntry(a,{}));curDay().entries.push({id:'zfree',kind:'free',type:'good',name:'자유줄',t:'12:00'});save(dateKey());render()}")
            J(pg,"location.hash='home';render()");pg.wait_for_timeout(600)
            rows=J(pg,"[...document.querySelectorAll('#homeLog>li')].map(l=>l.innerText.replace(/\\s+/g,' ').slice(0,30))");print(rows)
            def rc(txt):
                pg.click(f'#homeLog>li:has-text("{txt}")',button='right',position={'x':40,'y':8});pg.wait_for_timeout(250)
                return menu(pg)
            m=rc(J(pg,"window.__an"));ok('고정' in m and '오늘 기록 취소' in m and '설명' in m and '편집 목록에서 보기' in m,tag+' 카드 기록 줄 → 카드 메뉴',m[:90])
            ok('다른 날 보기' not in m and '편집 화면' not in m,tag+' 옛 메뉴 아님')
            pg.keyboard.press('Escape');pg.mouse.click(5,5);pg.wait_for_timeout(150)
            m=rc('카드할일');ok('기록하기' in m and '설명·통계' in m,tag+' 카드 이은 할 일 줄 → 카드 메뉴',m[:60])
            pg.keyboard.press('Escape');pg.mouse.click(5,5);pg.wait_for_timeout(150)
            m=rc('그냥할일');ok(m!='' and '다른 날 보기' not in m,tag+' 카드 없는 할 일 줄 → 할 일 메뉴',m[:60])
            pg.keyboard.press('Escape');pg.mouse.click(5,5);pg.wait_for_timeout(150)
            m=rc('자유줄');ok('고치기' in m and '지우기' in m,tag+' 카드 없는 줄 → 고치기·지우기',m[:60])
            pg.keyboard.press('Escape');pg.mouse.click(5,5);pg.wait_for_timeout(150)
            pg.click('.hblock[data-hid="todaylog"] .ptitle',button='right',position={'x':20,'y':8});pg.wait_for_timeout(250)
            m=menu(pg);ok(m=='' or '다른 날 보기' not in m,tag+' 제목 줄은 옛 메뉴 안 뜸',m[:40])
        except Exception as ex:
            ok(False,tag+' 예외 '+str(ex)[:200])
        b.close()
print([e for e in errs if 'PAGEERR' in e][:3])
print('FAILS',len(FAILS),FAILS)
