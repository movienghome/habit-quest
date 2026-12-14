# v13.161 시험 — 홈 관리 칩(.c76c)도 오늘 한 건 ✓ 채움(전엔 ○ 그대로라 '오늘 했는데 계속 떠 있음')
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
exec(open('/home/claude/habit-quest/dev/v5/h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
J=lambda pg,x:pg.evaluate(x)
SET="""()=>{const td=midKey68();const t=newTask({title:'빨래',list:'inbox'});t.rep={f:'x',n:2};t.due=td;careOn77(t,0);saveTask(t);
 const u=newTask({title:'먼지 털기',list:'inbox'});u.rep={f:'d',i:7,after:1};u.due=td;careOn77(u,0);saveTask(u);
 const v=newTask({title:'가스레인지',list:'inbox'});v.rep={f:'d',i:7,after:1};v.due=td;careOn77(v,0);saveTask(v);
 const w=newTask({title:'창틀',list:'inbox'});w.rep={f:'d',i:7,after:1};w.due=addDays(td,-3);careOn77(w,0);saveTask(w);render()}"""
CH="""(n)=>{const c=[...document.querySelectorAll('#homeGrid .c76c')].find(x=>x.textContent.includes(n));return c?{cls:c.className,fill:!!c.querySelector('.tchk')&&c.classList.contains('dn207')}:null}"""
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg)
    J(pg,"()=>{{const c=cfg76();c.m165=1;c.fold=0}}");J(pg,SET);pg.wait_for_timeout(600)
    c=pg.evaluate(CH,'빨래');ok(c and not c['fill'],f'{nm}: 안 한 빨래 칩은 ○',c)
    pg.evaluate("()=>{const t=Object.values(TASKS).find(x=>x.title==='빨래');document.querySelector('#homeGrid .c76c [data-tdone=\"'+t.id+'\"]').click()}");pg.wait_for_timeout(800)
    c=pg.evaluate(CH,'빨래');ok(c and c['fill'],f'{nm}: 오늘 한 빨래 칩은 ✓ 채움(주 N회)',c)
    # 일반 반복(7일 뒤)을 오늘 끝냄 — 칩이 남더라도 ✓
    pg.evaluate("()=>{const t=Object.values(TASKS).find(x=>x.title==='먼지 털기');const e=document.querySelector('#homeGrid .c76c [data-tdone=\"'+t.id+'\"]');if(e)e.click()}");pg.wait_for_timeout(800)
    c=pg.evaluate(CH,'먼지');ok(c is None or c['fill'],f'{nm}: 오늘 끝낸 일반 관리 칩은 빠지거나 ✓',c)
    # 기록만 있고 t.last가 없는 경우(시간표 블록 완료 등)
    pg.evaluate("()=>{const t=Object.values(TASKS).find(x=>x.title==='가스레인지');t.last=null;const g=gk76();DAYS[g]=DAYS[g]||{entries:[]};DAYS[g].entries=DAYS[g].entries||[];DAYS[g].entries.push({tid:t.id,title:t.title,ts:Date.now()});render()}");pg.wait_for_timeout(600)
    c=pg.evaluate(CH,'가스레인지');ok(c is None or c['fill'],f'{nm}: 오늘 기록 있는 관리는 칩이 ○로 안 남음',c)
    c=pg.evaluate(CH,'창틀');ok(c and not c['fill'],f'{nm}: 안 한 때 지난 칩은 ○ 그대로',c)
    pg.screenshot(path=f'/tmp/t296-{nm}.png')
    # ✓ 칩을 누르면 오늘 기록 취소
    pg.evaluate("()=>{const t=Object.values(TASKS).find(x=>x.title==='빨래');const e=document.querySelector('#homeGrid .c76c.dn207 [data-tdone=\"'+t.id+'\"]');if(e)e.click()}");pg.wait_for_timeout(800)
    c=pg.evaluate(CH,'빨래');ok(c and not c['fill'],f'{nm}: ✓ 칩을 누르면 취소되어 ○',c)
    b.close()
errs2=[e for e in errs if 'favicon' not in e]
ok(not errs2,'콘솔 오류 없음',errs2[:3])
print('FAILS',len(FAILS),FAILS)
