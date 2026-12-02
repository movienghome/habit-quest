"""v13.42 — 12/2 사용자 요청: ① 자정 전에 잤는데 '늦게 잠'으로 보임 ② 홈 식사·몸무게 날짜 고르기 ③ 관리 ⋯ 지난 날 했어요
 S1 ▲ 자정 전 줄은 '잠든 시각 · 자정 전', ▼ 줄은 '늦게 잠' 그대로
 S2 홈 식사·몸무게 📅 칩 → 어제 고르면 식사 +·몸무게가 어제 기록으로, 오늘은 그대로, ui.off는 0으로 돌아옴, 홈 오늘 한 일도 어제로, 폰 폭 안
 S3 관리 ⋯ 메뉴에 '지난 날 했어요' → 어제 고르면 어제 기록 + 다음 차례가 어제부터 셈
"""
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    b,pg=run(pw)
    # S1
    pg.evaluate("""()=>{const k=gk76(),a=sleepCard73(),d=dayOf(k);d.sl102=d.sl102||{};d.sl102.b='23:30';sleepSync141(k);render();
      const bad=a.opts.find(o=>o.id==='s1');doAction(a,{direct:true,vid:bad.id});render()}""")
    pg.evaluate("location.hash='#home'");pg.wait_for_timeout(500)
    t=pg.evaluate("[...document.querySelectorAll('#homeLog li')].map(x=>x.innerText.replace(/\\n/g,' '))")
    ok(any('잠든 시각 · 자정 전' in x for x in t),'S1 ▲ 자정 전 → 잠든 시각',[x for x in t if '잠' in x][:3])
    ok(any('늦게 잠 · 1~2시' in x for x in t),'S1 ▼ 옵션은 늦게 잠 그대로')
    ok(not any('늦게 잠 · 자정 전' in x for x in t),'S1 늦게 잠 · 자정 전 없음')
    # S2
    st=pg.evaluate("""()=>{const y=addDays(dateKey(),-1);const f=(C.food||[]).find(x=>x.kind!=='check')||(C.food||[])[0];
      return JSON.stringify({id:f&&f.id,td:dateKey(),y,t0:((dayOf(dateKey()).food||{})[f.id]||0),y0:((dayOf(y).food||{})[f.id]||0)})}""")
    import json as J;st=J.loads(st)
    chip=pg.locator('[data-md159]');ok(chip.count()==1 and '오늘' in chip.inner_text(),'S2 칩 있음',chip.inner_text())
    chip.click();pg.wait_for_timeout(300)
    ok(pg.is_visible('#m61'),'S2 날짜 메뉴 열림')
    pg.locator('#m61 button[data-m61]').nth(1).click();pg.wait_for_timeout(500)   # 어제
    ok('어제' in pg.locator('[data-md159]').inner_text(),'S2 칩이 어제로',pg.locator('[data-md159]').inner_text())
    ok(pg.evaluate("ui.hl142")==1,'S2 홈 오늘 한 일 날짜도 어제',pg.evaluate("ui.hl142"))
    pg.locator(f'#meal141 [data-food="{st["id"]}"][data-d="1"]').first.click();pg.wait_for_timeout(500)
    r=pg.evaluate(f"""()=>({{t:((dayOf(dateKey()).food||{{}})['{st["id"]}']||0),y:((dayOf('{st["y"]}').food||{{}})['{st["id"]}']||0),off:ui.off}})""")
    ok(r['y']==st['y0']+1 and r['t']==st['t0'],'S2 식사는 어제 +1·오늘 그대로',r)
    ok(r['off']==0,'S2 ui.off 0으로 복귀',r['off'])
    pg.fill('#w141i','88.4');pg.locator('#w141f button[type=submit]').click();pg.wait_for_timeout(600)
    w=pg.evaluate(f"({{t:dayOf(dateKey()).weight||null,y:dayOf('{st['y']}').weight||null}})")
    ok(w['y']==88.4 and w['t'] is None,'S2 몸무게는 어제로',w)
    pg.evaluate("location.hash='#home'");pg.wait_for_timeout(300)
    lg=pg.evaluate("[...document.querySelectorAll('#homeLog li')].map(x=>x.innerText.replace(/\\n/g,' '))")
    ok(any('88.4' in x for x in lg),'S2 홈 오늘 한 일(어제)에 몸무게 줄이 보임',lg[:4])
    # 오늘로 되돌려서 기록하면 오늘로 들어감
    pg.locator('[data-md159]').click();pg.wait_for_timeout(250);pg.locator('#m61 button[data-m61]').nth(0).click();pg.wait_for_timeout(400)
    pg.locator(f'#meal141 [data-food="{st["id"]}"][data-d="1"]').first.click();pg.wait_for_timeout(400)
    t1=pg.evaluate(f"((dayOf(dateKey()).food||{{}})['{st['id']}']||0)");ok(t1==st['t0']+1,'S2 오늘로 고르면 오늘에 기록',t1)
    # 날짜 입력으로 3일 전
    pg.locator('[data-md159]').click();pg.wait_for_timeout(250)
    d3=pg.evaluate("addDays(dateKey(),-3)");pg.fill('#pd159',d3);pg.locator('#m61 .dm130 button').click();pg.wait_for_timeout(500)
    ok(d3[5:7].lstrip('0') in pg.locator('[data-md159]').inner_text(),'S2 날짜 입력으로 3일 전',pg.locator('[data-md159]').inner_text())
    # 폰 폭
    b2,p2=run(pw,W=390,H=800);p2.evaluate("location.hash='#home'");p2.wait_for_timeout(700);bb=p2.locator('[data-hid="meal141"] .ptitle').bounding_box();ok(bb and bb['x']+bb['width']<=392,'S2 폰 폭 안 '+str(bb))
    hh=p2.evaluate("(()=>{const t=document.querySelector('[data-hid=\"meal141\"] .ptitle');return t.getBoundingClientRect().height})()");ok(hh<60,'S2 제목 줄이 한 줄 높이',hh)
    p2.locator('[data-hid="meal141"]').scroll_into_view_if_needed();p2.locator('[data-hid="meal141"] .ptitle').screenshot(path='/tmp/t183.png')
    # 새로고침하면 오늘
    pg.reload();pg.wait_for_timeout(2000);ok('오늘' in pg.locator('[data-md159]').inner_text(),'S2 새로고침하면 오늘')
    # S3
    pg.evaluate("""()=>{const c=newTask({title:'빨래 시험'});careOn77(c,7);c.due=dateKey();saveTask(c);window.__c=c.id;render()}""")
    pg.evaluate("(()=>{const t=TASKS[window.__c];careMenu76(t,200,300)})()");pg.wait_for_timeout(300)
    mt=pg.inner_text('#m61');ok('지난 날 했어요' in mt,'S3 관리 메뉴에 지난 날 했어요',mt.replace('\n',' | ')[:160])
    pg.locator('#m61 button',has_text='지난 날 했어요').click();pg.wait_for_timeout(300)
    ok(pg.is_visible('#pd159'),'S3 날짜 메뉴')
    pg.locator('#m61 button[data-m61]').nth(0).click();pg.wait_for_timeout(600)   # 어제
    r=pg.evaluate("""()=>{const t=TASKS[window.__c],y=addDays(dateKey(),-1);return {last:t.last,due:t.due,y,n:((DAYS[y]||{}).entries||[]).filter(e=>e.tid===t.id).length,tn:((DAYS[dateKey()]||{}).entries||[]).filter(e=>e.tid===t.id).length}}""")
    ok(r['n']==1 and r['tn']==0 and r['last']==r['y'],'S3 어제 기록·오늘 없음',r)
    ok(r['due']==pg.evaluate("addDays(addDays(dateKey(),-1),7)"),'S3 다음 차례 = 어제 + 7일',r['due'])
    # 우클릭(taskMenu61) 길도
    pg.evaluate("(()=>{const t=TASKS[window.__c];taskMenu61(t,200,300)})()");pg.wait_for_timeout(300)
    ok('지난 날 했어요' in pg.inner_text('#m61'),'S3 taskMenu61(우클릭·꾹) 길에도 있음')
    # 일반 할 일 메뉴에는 없음
    pg.evaluate("(()=>{const t=newTask({title:'그냥 할 일'});saveTask(t);taskMenu61(t,200,300)})()");pg.wait_for_timeout(300)
    ok('지난 날 했어요' not in pg.inner_text('#m61'),'S3 관리 아닌 할 일 메뉴엔 없음')
    # 기록하기 화면: 날짜 칩 → 식사 + 도 그 날(기존 동작 유지)
    pg.evaluate("location.hash='#log'");pg.wait_for_timeout(500)
    pg.evaluate("ui.off=1");pg.evaluate("render()");pg.wait_for_timeout(300)
    fb=pg.locator(f'#foodList [data-food="{st["id"]}"][data-d="1"]').first
    if fb.count():
        y1=pg.evaluate(f"((dayOf(addDays(dateKey(),-1)).food||{{}})['{st['id']}']||0)");fb.click();pg.wait_for_timeout(400)
        y2=pg.evaluate(f"((dayOf(addDays(dateKey(),-1)).food||{{}})['{st['id']}']||0)");ok(y2==y1+1,'기록하기: 어제 칩 선택 중 식사 +는 어제로(기존 동작)',(y1,y2))
print('ERRS',[e for e in errs if 'vibrate' not in e][:4]);print('FAILS',len(F))
