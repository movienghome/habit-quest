"""v13.260 — 홈 내일 보기에서 주 N회 🚫 안/못 함 → 목록에서 사라짐"""
exec(open('h61.py').read())
import os
URL=os.environ.get('HQURL',URL)
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
  for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
    globals()['URL']=URL.split('#')[0]+'#home'
    b,pg=run(pw,W,H)
    try:
      pg.evaluate("""()=>{const t=newTask({title:'편집강의383'});t.rep={f:'x',n:3};t.list='Lpersonal';t.due=addDays(dateKey(),1);saveTask(t);window.__id=t.id;
        const u=newTask({title:'그냥할일383'});u.due=addDays(dateKey(),1);saveTask(u);window.__u=u.id;render();ui.hDay223=addDays(dateKey(),1);renderHomeV5()}""")
      pg.wait_for_timeout(400)
      sel='#htList .trow[data-task="%s"]'
      ok(pg.evaluate("(s)=>!!document.querySelector(s)",sel%pg.evaluate("window.__id")),tag+' 내일 목록에 뜸')
      pg.locator(sel%pg.evaluate("window.__id")).click(button='right');pg.wait_for_timeout(300)
      txt=pg.evaluate("document.body.innerText")
      ok('안/못 함' in txt and '오늘 안/못 함' not in txt,tag+' 메뉴가 보고 있는 날짜 안/못 함',[l for l in txt.split('\n') if '안/못' in l][:2])
      pg.get_by_text('안/못 함').last.click()
      pg.wait_for_timeout(400)
      ok(not pg.evaluate("(s)=>!!document.querySelector(s)",sel%pg.evaluate("window.__id")),tag+' 누르면 내일 목록에서 사라짐')
      ok(pg.evaluate("(s)=>!!document.querySelector(s)",sel%pg.evaluate("window.__u")),tag+' 다른 할 일은 그대로')
      ok(pg.evaluate("()=>{const t=TASKS[window.__id];return (t.skip61||[]).includes(addDays(dateKey(),1))&&!(t.skull)}"),tag+' skip61에 내일·☠ 없음')
      pg.evaluate("document.querySelector('#toast button')&&document.querySelector('#toast button').click()");pg.wait_for_timeout(300)
      ok(pg.evaluate("(s)=>!!document.querySelector(s)",sel%pg.evaluate("window.__id")),tag+' 되돌리기 → 다시 뜸')
    except Exception as e:ok(False,'예외',repr(e)[:300])
    b.close()
print('FAILS',len(F),F)
