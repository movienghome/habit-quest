# v13.159 시험 — 🧽 관리 ⋯ 메뉴 정리(w233): 열기 맨 위 · 시간표에 놓기 바로 밑 · 건너뛰기→지난 날→날짜 변경 · 관리에서 빼기 맨 아래
import os,json
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
exec(open('/home/claude/habit-quest/dev/v5/h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
J=lambda pg,x:pg.evaluate(x)
SEED="""(()=>{const td=midKey68();const t=newTask({title:'베개 빨래'});careOn77(t,14);t.due=addDays(td,-2);saveTask(t);render();return t.id})()"""
DUMP="""()=>{const m=document.getElementById('m61');return m?[...m.children].filter(c=>!c.classList.contains('m61h')).map(c=>c.tagName==='HR'?'-':c.innerText.replace(/\\n/g,' ').trim()):null}"""
def heads(a):return [re.sub(r'\s.*','',x) if x!='-' else x for x in a]
import re
with sync_playwright() as pw:
  for W,H in ((1200,950),(390,860)):
    b,pg=run(pw,W,H);closepops(pg)
    id=J(pg,SEED);pg.wait_for_timeout(300);q=json.dumps(id)
    for via,call in (('관리 ⋯(careMenu76)',"careMenu76(TASKS[%s],100,100)"),('우클릭·꾹(taskMenu61)',"taskMenu61(TASKS[%s],100,100)")):
        J(pg,"closeMenu61()");J(pg,call%q);pg.wait_for_timeout(250)
        m=J(pg,DUMP);h=heads(m)
        ok(m and m[0].startswith('✎ 열기'),f'[{W}] {via} 맨 위가 ✎ 열기',m[:2] if m else m)
        ok(m and m[1].startswith('📅 시간표에 놓기'),f'[{W}] {via} 열기 바로 밑이 시간표에 놓기',m[:3] if m else m)
        ok(m and m[-1].startswith('🧽 관리에서 빼기'),f'[{W}] {via} 맨 아래가 관리에서 빼기')
        i1=[i for i,x in enumerate(m) if x.startswith('⏭')];i2=[i for i,x in enumerate(m) if x.startswith('⏪ 지난 날')];i3=[i for i,x in enumerate(m) if x.startswith('📆 이번 차례 날짜 변경')]
        ok(i1 and i2 and i3 and i1[0]<i2[0]<i3[0],f'[{W}] {via} 건너뛰기 → 지난 날 했어요 → 날짜 변경 순서',m)
        ok(not any('놓은 자리 빼기' in x for x in m),f'[{W}] {via} 놓은 자리가 없으면 빼기 줄 숨김')
        ok(not any('다른 날짜로 지정' in x for x in m),f'[{W}] {via} 옛 이름 없음')
        ok(sum(1 for x in m if '지난 날 했어요' in x)==1,f'[{W}] {via} 지난 날 했어요 한 번만')
        if via.startswith('관리'):ok(any('언제 했나' in x for x in m),f'[{W}] {via} 📊 통계 있음')
    # 놓은 자리가 있으면 빼기가 보임
    J(pg,"closeMenu61()");J(pg,"(id=>{const t=TASKS[id];t.due=dateKey();t.cs126={d:t.due,m:'10:00'};saveTask(t);render()})(%s)"%q)
    on=J(pg,"plOn126(TASKS[%s])"%q)
    J(pg,"careMenu76(TASKS[%s],100,100)"%q);pg.wait_for_timeout(250);m=J(pg,DUMP)
    ok(on and m[1].startswith('📅 놓은 자리 바꾸기') and m[2].startswith('✕ 놓은 자리 빼기'),f'[{W}] 놓은 자리가 있으면 `바꾸기`·`빼기`가 열기 밑에',m[:4])
    # 동작: 지난 날 했어요 / 열기
    J(pg,"window.__op=null;openTaskSheet=function(i){window.__op=i}")
    pg.locator('#m61 button',has_text='열기').first.click();pg.wait_for_timeout(300)
    ok(J(pg,"window.__op")==id,f'[{W}] 열기 누르면 그 할 일 상세가 열림',J(pg,"window.__op"))
    # 일반 할 일 메뉴는 그대로(열기 맨 위)
    t2=J(pg,"(()=>{const t=newTask({title:'우유 사기'});t.due=dateKey();saveTask(t);render();return t.id})()")
    J(pg,"taskMenu61(TASKS[%s],100,100)"%json.dumps(t2));pg.wait_for_timeout(250);m=J(pg,DUMP)
    ok(m[0].startswith('✎ 열기'),f'[{W}] 일반 할 일 메뉴는 그대로(열기 맨 위)')
    ok(not errs,f'[{W}] 콘솔 오류 없음',errs[:2]);b.close()
print('FAILS',len(FAILS),FAILS)
