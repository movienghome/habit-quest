# v13.155 시험 — 홈 `🧽 관리 n` 머리 숫자가 오늘 끝낸 건 빼고(관리 창 차례 n개와 같음), 칩 ✓ 채움은 그대로
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
exec(open('/home/claude/habit-quest/dev/v5/h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
SET="""()=>{const td=midKey68();const mk=(title,d)=>{const t=newTask({title,list:'inbox'});t.rep={f:'d',i:7,after:1};t.due=addDays(td,d);careOn77(t,0);return(saveTask(t),t)};
 mk('베개',-8);mk('오늘것',0);const w=mk('빨래',0);const g=gk76();DAYS[g]=DAYS[g]||{entries:[]};DAYS[g].entries=DAYS[g].entries||[];DAYS[g].entries.push({tid:w.id,title:w.title,ts:Date.now()});render()}"""
with sync_playwright() as pw:
  b,pg=run(pw,390,800);closepops(pg)
  pg.evaluate(SET);pg.wait_for_timeout(600)
  h=pg.evaluate("()=>[...document.querySelectorAll('#homeGrid .care76 .c76h')].map(x=>x.textContent.trim().replace(/\\s+/g,' '))")
  ok('🧽 관리 2' in h,'홈 머리 숫자 2(빨래 뺌)',h)
  pg.evaluate("careSheet76()");pg.wait_for_timeout(500)
  t=pg.evaluate("()=>document.querySelector('#sheetC h3').textContent")
  ok('차례 2개' in t,'창 제목 같은 숫자',t)
  b.close()
print('FAILS',len(FAILS),FAILS)
