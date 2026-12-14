# v13.140 시험 — 📅를 누르면 날짜 시트가 뜨자마자 달력(showPicker)이 바로 뜸 (w224)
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
with sync_playwright() as pw:
  for W,H in ((1200,950),(390,860)):
    b,pg=run(pw,W,H);closepops(pg)
    id=J(pg,SEED);pg.wait_for_timeout(400)
    J(pg,"window.__sp=0;HTMLInputElement.prototype.showPicker=function(){window.__sp++}")
    J(pg,"C128().s='late';C128().f='all';C128().flat=0");J(pg,"careSheet76()");pg.wait_for_timeout(600)
    sel='[data-pl126="%s"]'%id
    ok(J(pg,"!!document.querySelector('%s')"%sel),f'[{W}] 관리 줄 📅 있음')
    pg.click(sel);pg.wait_for_timeout(400)
    ok(J(pg,"!!document.querySelector('#sheetC .pc237')"),f'[{W}] 날짜 시트 열림 · 달력이 시트 안에 바로 보임(v13.166, 별도 달력 호출 없음)')
    ok(J(pg,"window.__sp")==1,f'[{W}] showPicker 안 씀(시험 준비 때 1번 불린 것만)',J(pg,"window.__sp"))
    pg.click('[data-pl126d]:nth-of-type(2)');pg.wait_for_timeout(400)
    ok(J(pg,"window.__sp")==1,f'[{W}] 내일 칩을 눌러 시트가 다시 그려져도 달력이 또 뜨지 않음',J(pg,"window.__sp"))
    ok(not J(pg,"window.__err||0"),f'[{W}] 오류 없음')
    b.close()
print('FAILS',len(FAILS),FAILS)
