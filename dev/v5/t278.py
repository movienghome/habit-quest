# v13.144 시험 — 관리 창 '오늘 한 관리' 접힘·일퀘 먼저 · 빨래·운동 ⏱ 없음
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
 const q=newTask({title:'채소 한 번 먹기',list:'inbox'});q.rep={f:'d',i:1};q.quest=1;q.due=td;saveTask(q);
 const w=newTask({title:'운동',list:'inbox'});w.rep={f:'x',n:2};w.due=td;saveTask(w);
 const g=newTask({title:'책 읽기',list:'inbox'});g.rep={f:'x',n:3};g.due=td;saveTask(g);render()}"""
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg)
    J(pg,SET);pg.wait_for_timeout(500)
    J(pg,"careSheet76()");pg.wait_for_timeout(600)
    pg.evaluate("()=>{const t=Object.values(TASKS).find(x=>x.title==='먼지 털기');document.querySelector('[data-d128r=\"'+t.id+'\"] .tchk').click()}");pg.wait_for_timeout(600)
    J(pg,"careSheet76()");pg.wait_for_timeout(600)
    info=J(pg,"()=>{const d=document.querySelector('details.dn235');const q=[...document.querySelectorAll('#sheetC .c76g')].map(x=>x.textContent.trim().slice(0,8));return [!!d,d&&d.open,q]}")
    ok(info[0] and info[1] is True,f'{nm}: 오늘 한 관리 기본 펼침(v13.146)',info)
    q=info[2];iq=[i for i,x in enumerate(q) if x.startswith('☑')];idn=[i for i,x in enumerate(q) if x.startswith('✓')]
    ok(iq and idn and iq[0]<idn[0],f'{nm}: 일퀘가 먼저',q)
    pg.evaluate("()=>document.querySelector('details.dn235>summary').click()");pg.wait_for_timeout(300)
    ok(J(pg,"()=>document.querySelector('details.dn235').open===false"),f'{nm}: 눌러서 접음')
    pg.screenshot(path=f'/tmp/t278-{nm}.png')
    J(pg,"closeSheet()");J(pg,"()=>{location.hash='tasks'}");pg.wait_for_timeout(600);J(pg,"render()");pg.wait_for_timeout(400)
    r=J(pg,"()=>Object.fromEntries(['빨래','운동','책 읽기'].map(n=>{const t=Object.values(TASKS).find(x=>x.title===n&&x.rep&&x.rep.f==='x');return [n,taskRow(t).includes('data-trun')]}))")
    print(r)
    ok(r['빨래'] is False and r['운동'] is False,f'{nm}: 빨래·운동 ⏱ 없음',r)
    ok(r['책 읽기'] is True,f'{nm}: 다른 주 N회는 ⏱ 그대로',r)
    b.close()
print('FAILS',len(FAILS),FAILS)
