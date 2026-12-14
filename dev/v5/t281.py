# v13.147 시험 — 홈 오늘 칸·오늘 한 일 기본 펼침, 관리 창 '오늘 한 관리' 기본 펼침
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
exec(open('/home/claude/habit-quest/dev/v5/h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
J=lambda pg,x:pg.evaluate(x)
SET="""()=>{const td=midKey68();
 const mk=(n,o)=>{const t=newTask({title:n,list:'inbox'});t.rep={f:'d',i:7,after:1};t.due=td;careOn77(t,0);saveTask(t);return t};
 for(let i=0;i<9;i++)mk('관리'+i);
 const q=newTask({title:'채소 한 번 먹기',list:'inbox'});q.rep={f:'d',i:1};q.quest=1;q.due=td;saveTask(q);render()}"""
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg)
    J(pg,"()=>{{const c=cfg76();c.m165=1;c.fold=0}}");J(pg,SET);pg.wait_for_timeout(500)
    J(pg,"()=>{location.hash='home'}");pg.wait_for_timeout(600);J(pg,"render()");pg.wait_for_timeout(400)
    n=J(pg,"()=>document.querySelectorAll('#homeGrid .care76:not(.f230) .c76c').length")
    plus=J(pg,"()=>[...document.querySelectorAll('#homeGrid .care76 button')].some(x=>/^\\+\\d+$/.test(x.textContent.trim()))")
    ok(n>=9 and not plus,f'{nm}: 홈 오늘 🧽 관리 칩 줄 +n 없이 전부',[n,plus])
    ok(J(pg,"()=>!!document.querySelector('#homeGrid .care76 .c76h.f106[aria-expanded=\"true\"]')"),f'{nm}: 관리 줄 펴면 펼침(v13.165부터 기본은 접힘)')
    # 오늘 한 일 묶음: 같은 카드 관리 둘 끝냄
    J(pg,"""()=>{const id=(C.actions.find(x=>!(x.opts&&x.opts.length)&&!x.brave)||C.actions[0]).id;Object.values(TASKS).filter(t=>/^관리[0-2]$/.test(t.title)).forEach(t=>{t.aid=id;saveTask(t)});render()}""")
    for nme in ('관리0','관리1'):
      J(pg,"careSheet76()");pg.wait_for_timeout(500)
      pg.evaluate("(n)=>{const t=Object.values(TASKS).find(x=>x.title===n);document.querySelector('[data-d128r=\"'+t.id+'\"] .tchk').click()}",nme);pg.wait_for_timeout(500)
      J(pg,"closeSheet()")
    J(pg,"()=>{location.hash='home'}");pg.wait_for_timeout(500);J(pg,"homeLog98()");pg.wait_for_timeout(300)
    g=J(pg,"()=>[...document.querySelectorAll('#homeLog .g174h')].map(b=>[b.getAttribute('aria-expanded'),!b.parentElement.querySelector('.g174l').hidden])")
    ok(len(g)>0 and all(x[0]=='false' and not x[1] for x in g),f'{nm}: 오늘 한 일 묶음 기본 접힘(v13.150)',g)
    ok(J(pg,"()=>!document.querySelector('#homeLog .more98 button')||/접기/.test(document.querySelector('#homeLog .more98 button').textContent)"),f'{nm}: 오늘 한 일 전부 보임(더 보기 없음)')
    # 관리 창 오늘 한 관리
    J(pg,"careSheet76()");pg.wait_for_timeout(600)
    d=J(pg,"()=>{const d=document.querySelector('details.dn235');return d?d.open:null}")
    ok(d is True,f'{nm}: 관리 창 ✓ 오늘 한 관리 기본 펼침',d)
    pg.evaluate("()=>document.querySelector('details.dn235>summary').click()");pg.wait_for_timeout(300)
    J(pg,"closeSheet()");J(pg,"careSheet76()");pg.wait_for_timeout(500)
    ok(J(pg,"()=>document.querySelector('details.dn235').open===false"),f'{nm}: 접어 두면 다시 열어도 접힌 채(존중)')
    pg.screenshot(path=f'/tmp/t281-{nm}.png')
    b.close()
print('FAILS',len(FAILS),FAILS)
