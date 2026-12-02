"""v13.54 — N2 할 일을 🧽 관리로 끌어 놓기: ① 반복 있는 것 바로 ② 반복 없는 것 주기 메뉴 ③ 여러 개 ④ 이미 관리는 안 받음 ⑤ 폰 크기(칩)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
def mk(pg,title,rep=None):
    return pg.evaluate("""([t,rep])=>{const a=addTaskFrom(t);if(rep){a.rep=rep;}a.due=midKey68();saveTask(a);return a.id}""",[title,rep])
def row_drag(pg,id,sel):
    pg.evaluate("document.querySelector('[data-tsel=all]').click()");pg.wait_for_timeout(300)
    a=pg.evaluate(f"(()=>{{const e=document.querySelector('#tList .trow[data-task=\"{id}\"]');if(!e)return null;e.scrollIntoView({{block:'center'}});const r=e.getBoundingClientRect();return [r.left+40,r.top+r.height/2]}})()")
    b=pg.evaluate(f"(()=>{{const e=document.querySelector('{sel}');if(!e)return null;const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}})()")
    if not a or not b:return False
    drag(pg,tuple(a),tuple(b),steps=14);return True
def toastTxt(pg):return pg.evaluate("(document.getElementById('toast')||{}).innerText||''")
with sync_playwright() as pw:
    b,pg=run(pw,1400,900);closepops(pg)
    pg.evaluate("location.hash='tasks';render()");pg.wait_for_timeout(600)
    A=mk(pg,'시험청소A',{'f':'d','i':5});B=mk(pg,'시험할일B');
    pg.evaluate("render()");pg.wait_for_timeout(400)
    ok(pg.evaluate("!!document.querySelector('[data-tsel=care]')"),'🧽 관리 목록이 왼쪽에 있음')
    # ① 반복 있는 것
    ok(row_drag(pg,A,'[data-tsel=care]'),'① 끌기 동작 수행')
    pg.wait_for_timeout(500)
    r=pg.evaluate(f"({{c:!!TASKS['{A}'].care76,rep:TASKS['{A}'].rep}})")
    ok(r['c'] and r['rep']['i']==5,'① 반복 있는 할 일 → 바로 관리(주기 그대로)',r)
    ok('관리' in toastTxt(pg),'① 알림에 관리로 옮김 안내',toastTxt(pg)[:50])
    # ② 반복 없는 것 → 주기 메뉴
    ok(row_drag(pg,B,'[data-tsel=care]'),'② 끌기 동작 수행')
    pg.wait_for_timeout(500)
    menu=pg.evaluate("(()=>{const m=document.getElementById('m61');return m&&!m.hidden?m.innerText:''})()")
    ok('얼마마다' in menu or '며칠마다' in menu,'② 반복 없으면 주기 메뉴가 그 자리에서 뜸',menu[:40].replace('\n',' / '))
    pg.evaluate("[...document.querySelectorAll('#m61 button')].find(b=>/^[●○] 7일마다/.test(b.textContent.trim())).click()");pg.wait_for_timeout(400)
    r=pg.evaluate(f"({{c:!!TASKS['{B}'].care76,rep:TASKS['{B}'].rep}})")
    ok(r['c'] and r['rep'] and r['rep']['i']==7,'② 고른 주기로 관리가 됨',r)
    # ④ 이미 관리 → 하이라이트·변화 없음
    before=pg.evaluate(f"JSON.stringify(TASKS['{A}'].rep)+TASKS['{A}'].due")
    pg.evaluate(f"bulkDrop('{A}',{{type:'tosmart',k:'care'}})");pg.wait_for_timeout(300)
    ok(pg.evaluate(f"JSON.stringify(TASKS['{A}'].rep)+TASKS['{A}'].due")==before and '이미' in toastTxt(pg),'④ 이미 관리는 그대로 + 안내',toastTxt(pg)[:40])
    # ③ 여러 개(반복 있는 것 + 없는 것) — 직접 호출(체크 모드 흐름은 msel을 씀)
    C1=mk(pg,'시험C',{'f':'d','i':3});D1=mk(pg,'시험D');E1=mk(pg,'시험E')
    pg.evaluate(f"ui.msel=new Set(['{C1}','{D1}','{E1}']);bulkDrop('{C1}',{{type:'tosmart',k:'care'}})");pg.wait_for_timeout(400)
    pg.evaluate("[...document.querySelectorAll('#m61 button')].find(b=>/^[●○] 14일마다/.test(b.textContent.trim())).click()");pg.wait_for_timeout(400)
    r=pg.evaluate(f"['{C1}','{D1}','{E1}'].map(i=>[!!TASKS[i].care76,TASKS[i].rep&&TASKS[i].rep.i])")
    ok(r==[[True,3],[True,14],[True,14]],'③ 여러 개: 반복 있던 건 그대로·없던 건 고른 주기',r)
    pg.evaluate("[...document.querySelectorAll('#toast button')].find(b=>b.textContent.includes('되돌리기')).click()");pg.wait_for_timeout(400)
    r=pg.evaluate(f"['{C1}','{D1}','{E1}'].map(i=>[!!TASKS[i].care76,TASKS[i].rep&&TASKS[i].rep.i||null])")
    ok(r==[[False,3],[False,None],[False,None]],'③ 되돌리기로 모두 원래대로',r)
    pg.evaluate("ui.msel=new Set()")
    # 끌 때 하이라이트
    pg.evaluate("render()");pg.wait_for_timeout(300)
    F0=mk(pg,'시험F');pg.evaluate("render()");pg.wait_for_timeout(300)
    pg.evaluate("document.querySelector('[data-tsel=all]').click()");pg.wait_for_timeout(300)
    a=pg.evaluate(f"(()=>{{const e=document.querySelector('#tList .trow[data-task=\"{F0}\"]');e.scrollIntoView({{block:'center'}});const r=e.getBoundingClientRect();return [r.left+40,r.top+r.height/2]}})()")
    t=pg.evaluate("(()=>{const r=document.querySelector('[data-tsel=care]').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()")
    pg.mouse.move(*a);pg.mouse.down();pg.mouse.move(a[0]+8,a[1]+8,steps=3);pg.mouse.move(*t,steps=12);pg.wait_for_timeout(150)
    hi=pg.evaluate("!!document.querySelector('[data-tsel=care].drop-hi')")
    ok(hi,'끌어서 🧽 관리 위에 오면 강조(테두리)')
    pg.mouse.up();pg.wait_for_timeout(400)
    pg.evaluate("[...document.querySelectorAll('#m61 button')].find(b=>/^[●○] 매일/.test(b.textContent.trim()))?.click()");pg.wait_for_timeout(300)
    bad=[e for e in errs if 'favicon' not in e];ok(not bad,'오류 없음',bad[:3])
    b.close()
print('FAILS',len(F),F);sys.exit(1 if F else 0)
