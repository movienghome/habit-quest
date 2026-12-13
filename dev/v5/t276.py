# v13.142 시험 — 오늘 한 주 N회 할 일의 ○가 관리 창에서도 ✓로 채워짐(w207 dn207 확장)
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
 const u=newTask({title:'먼지 털기',list:'inbox'});u.rep={f:'d',i:7,after:1};u.due=td;careOn77(u,0);saveTask(u);render()}"""
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg)
    J(pg,SET);pg.wait_for_timeout(500)
    J(pg,"careSheet76()");pg.wait_for_timeout(700)
    row="()=>{const t=Object.values(TASKS).find(x=>x.title==='빨래');const r=document.querySelector('[data-d128r=\"'+t.id+'\"]');return r?r.className:null}"
    c=J(pg,row);ok(c is not None and 'dn207' not in c,f'{nm}: 안 한 날은 ○ 그대로',c)
    pg.evaluate("()=>{const t=Object.values(TASKS).find(x=>x.title==='빨래');document.querySelector('[data-d128r=\"'+t.id+'\"] .tchk').click()}");pg.wait_for_timeout(700)
    info=J(pg,"()=>{const t=Object.values(TASKS).find(x=>x.title==='빨래');return [t.status,t.last,gk76(),!!document.querySelector('#d128win,.d128')]}")
    ok(info[1]==info[2],f'{nm}: 누르면 오늘 기록됨',info)
    J(pg,"()=>{renderCare128&&0}") if False else None
    J(pg,"careSheet76()");pg.wait_for_timeout(700)
    c=J(pg,row);ok(c is not None and 'dn207' in c,f'{nm}: 오늘 한 빨래 ○가 ✓로 채워짐',c)
    pg.screenshot(path=f'/tmp/t276-{nm}.png')
    # 누르면 오늘 기록 취소
    pg.evaluate("()=>{const t=Object.values(TASKS).find(x=>x.title==='빨래');document.querySelector('[data-d128r=\"'+t.id+'\"] .tchk').click()}");pg.wait_for_timeout(600)
    J(pg,"careSheet76()");pg.wait_for_timeout(600)
    c=J(pg,row);ok(c is not None and 'dn207' not in c,f'{nm}: 누르면 기록 취소 → ○ 복귀',c)
    b.close()
errs2=[e for e in errs if 'favicon' not in e]
ok(not errs2,'콘솔 오류 없음',errs2[:3])
print('FAILS',len(FAILS),FAILS)
