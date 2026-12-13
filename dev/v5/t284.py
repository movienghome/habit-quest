# v13.150 시험 — 홈 오늘 칸 더 보기·📦 +n 없이 전부 · 끝냄 펼침 · 오늘 한 일 묶음(집 청소·루틴) 기본 접힘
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
SET="""()=>{const td=dateKey();
 for(let i=0;i<12;i++){const t=newTask({title:'할일'+i,list:'inbox'});t.due=td;saveTask(t)}
 const mk=(n)=>{const t=newTask({title:n,list:'inbox'});t.rep={f:'d',i:7,after:1};t.due=td;careOn77(t,0);saveTask(t);return t};
 const hd=mk('욕실 청소');for(let i=0;i<6;i++){const t=mk('욕실'+i);t.parent=hd.id;saveTask(t)}
 const d=newTask({title:'어제 끝낸 일',list:'inbox'});d.due=td;saveTask(d);completeTask(d,{});
 const r=C.routines.find(x=>x.id==='r-morning');const h=rtH62(r,true);h.due=td;h.rep={f:'d',i:1};saveTask(h);
 r.steps.forEach(s=>{const t=TASKS[s.tid];if(t){t.last=null;saveTask(t)}});r.steps.slice(0,4).forEach(s=>completeTask(TASKS[s.tid],{}));rtDone64(r);render()}"""
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg)
    J(pg,SET);pg.wait_for_timeout(600);closepops(pg)
    J(pg,"()=>{location.hash='home'}");pg.wait_for_timeout(600);J(pg,"render()");pg.wait_for_timeout(400)
    ok(J(pg,"()=>document.querySelectorAll('#htList [data-task]').length")>=12,f'{nm}: 오늘 칸 할 일 12개 전부 보임',J(pg,"()=>document.querySelectorAll('#htList [data-task]').length"))
    ok(not J(pg,"()=>!!document.querySelector('#htList [data-htmore]')"),f'{nm}: 오늘 칸 `n개 더 보기` 없음')
    ok(not J(pg,"()=>[...document.querySelectorAll('#homeGrid .care76 button')].some(x=>/\\+\\d+$/.test(x.textContent.trim()))"),f'{nm}: 관리 줄 `+n`·`📦 +n` 없음')
    ok(J(pg,"()=>{const d=document.querySelector('#htList details.hd144');return !!d&&!d.open}"),f'{nm}: ✓ 끝냄 기본 접힘(v13.151)')
    J(pg,"homeLog98()");pg.wait_for_timeout(300)
    g=J(pg,"()=>[...document.querySelectorAll('#homeLog .g174h')].map(b=>[b.getAttribute('aria-expanded'),b.parentElement.querySelector('.g174l').hidden])")
    ok(len(g)>0 and all(x[0]=='false' and x[1] for x in g),f'{nm}: 오늘 한 일 묶음 접힘',g)
    ok(J(pg,"()=>[...document.querySelectorAll('#homeLog .g174h')].some(b=>/루틴/.test(b.textContent))"),f'{nm}: 루틴은 한 줄 묶음')
    ok(J(pg,"()=>document.querySelectorAll('#homeLog > li:not(.g174w) .rt74').length")==0,f'{nm}: 루틴 단계 줄이 바깥에 안 남음')
    J(pg,"()=>document.querySelector('#homeLog .g174h').click()");pg.wait_for_timeout(200)
    ok(J(pg,"()=>!document.querySelector('#homeLog .g174l').hidden"),f'{nm}: 눌러서 펼침')
    pg.screenshot(path=f'/tmp/t284-{nm}.png')
    b.close()
print('FAILS',len(FAILS),FAILS)
