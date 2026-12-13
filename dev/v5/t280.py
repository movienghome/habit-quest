# v13.146 시험 — 🧽 '얼마마다?' 주기 메뉴(w232): 시작일·끝낸 뒤 N일 칩·요일/간격/날짜/주 N회 + 상세 끝낸 뒤 프리셋 6개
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
OPEN="""(id=>{const t=TASKS[id];if(!window.__keep){t.rep={f:'d',i:14,after:1};t.due=addDays(midKey68(),-2)}window.__got=null;window.__due0=t.due;cycleMenu77(t,100,100,n=>{window.__got=n;t.rep=(n&&typeof n==='object')?clone(n):{f:'d',i:n};saveTask(t)});return !!document.querySelector('#m61 .c232')})(%s)"""
def M(pg,a):pg.click('#m61 [data-m232="%s"]'%a);pg.wait_for_timeout(120)
with sync_playwright() as pw:
  for W,H in ((1200,950),(390,860)):
    b,pg=run(pw,W,H);closepops(pg)
    id=J(pg,SEED);pg.wait_for_timeout(400);q=json.dumps(id)
    ok(J(pg,OPEN%q),f'[{W}] 메뉴가 새 모양(.c232)으로 뜸')
    ok(J(pg,"['af:3','af:7','af:14','af:15','af:21','af:30','af:1'].every(a=>!!document.querySelector('#m61 [data-m232=\"'+a+'\"]'))"),f'[{W}] 끝낸 뒤 칩 매일·3·7·14·15·21·30')
    ok(not J(pg,"/자세히 정하기/.test(document.getElementById('m61').textContent)"),f'[{W}] 옛 `자세히 정하기` 글자 없음')
    ok(J(pg,"/3주/.test(document.getElementById('m61').textContent)==false"),f'[{W}] 요일 안 골랐으면 간격 줄 없음(3주 글자 없음)')
    M(pg,'af:21')
    ok(J(pg,"JSON.stringify(window.__got)")=='{"f":"d","i":21,"after":1}',f'[{W}] 21일 칩 → 끝낸 뒤 21일',J(pg,"JSON.stringify(window.__got)"))
    ok(J(pg,"TASKS[%s].due===window.__due0"%q),f'[{W}] 시작일을 안 만지면 첫 차례 그대로')
    ok(J(pg,"!document.querySelector('#m61 .c232')"),f'[{W}] 적용하면 메뉴 닫힘')
    # 요일 → 격주
    J(pg,OPEN%q);M(pg,'wd:3')
    ok(J(pg,"!!document.querySelector('#m61 [data-m232=\"gap:격주\"]')")and J(pg,"!!document.querySelector('#m61 [data-m232=\"gap:3주\"]')"),f'[{W}] 요일을 누르면 간격 칩(매주·격주·3주·매달)이 뜸')
    ok(J(pg,"document.querySelector('#m61 [data-m232=\"gap:3주\"]').textContent")=='3주',f'[{W}] `3주`로 짧게')
    M(pg,'gap:격주');M(pg,'go')
    g=J(pg,"JSON.stringify(window.__got)")
    ok(g=='{"f":"w","i":2,"wd":[3]}',f'[{W}] 수요일 격주',g)
    ok(J(pg,"(()=>{const d=TASKS[%s].due;return dowOf(d)===3&&d>=midKey68()})()"%q),f'[{W}] 첫 차례는 오늘 이후 첫 수요일',J(pg,"TASKS[%s].due"%q))
    # 요일 둘 → 매달 꺼짐
    J(pg,OPEN%q);M(pg,'wd:1');M(pg,'wd:4')
    ok(J(pg,"document.querySelector('#m61 [data-m232=\"gap:매달\"]').disabled"),f'[{W}] 요일 둘 이상이면 매달 꺼짐')
    M(pg,'wset:1,2,3,4,5');M(pg,'gap:매주');M(pg,'go')
    ok(J(pg,"JSON.stringify(window.__got)")=='{"f":"w","i":1,"wd":[1,2,3,4,5]}',f'[{W}] 평일 단축 → 매주 월~금',J(pg,"JSON.stringify(window.__got)"))
    # 매달 둘째 일요일 + 시작일 다음 월요일
    J(pg,OPEN%q);M(pg,'wd:0');M(pg,'gap:매달');M(pg,'nth:2')
    ok(J(pg,"/매월 둘째 일요일/.test(document.getElementById('m61').textContent)"),f'[{W}] 요약 `매월 둘째 일요일`',J(pg,"document.querySelector('#m61 .sm232').textContent"))
    M(pg,'go')
    ok(J(pg,"JSON.stringify(window.__got)")=='{"f":"m","i":1,"nth":[2,0]}',f'[{W}] 매달 둘째 일요일 rep',J(pg,"JSON.stringify(window.__got)"))
    ok(J(pg,"(()=>{const d=TASKS[%s].due;return dowOf(d)===0&&Math.ceil(+d.slice(8)/7)===2&&d>=midKey68()})()"%q),f'[{W}] 첫 차례가 둘째 일요일',J(pg,"TASKS[%s].due"%q))
    J(pg,OPEN%q);nm=J(pg,"nextMon232x=(()=>{const td=midKey68();let c=addDays(td,1);while(dowOf(c)!==1)c=addDays(c,1);return c})()")
    pg.click('#m61 [data-m232="st:%s"]'%nm);pg.wait_for_timeout(120);M(pg,'wd:3');M(pg,'go')
    ok(J(pg,"TASKS[%s].due"%q)==addd(nm,2) if False else J(pg,"TASKS[%s].due===addDays('%s',2)"%(q,nm)),f'[{W}] 시작일 다음 월요일 + 수요일 → 그 주 수요일',J(pg,"TASKS[%s].due"%q))
    # 날짜 탭
    J(pg,OPEN%q);M(pg,'mode:md');M(pg,'go')
    r=J(pg,"window.__got")
    ok(r and r['f']=='m' and r['i']==1 and len(r['md'])==1,f'[{W}] 날짜 탭 기본 매월 N일',r)
    J(pg,OPEN%q);M(pg,'mode:md');M(pg,'last');M(pg,'mm:2');M(pg,'go')
    ok(J(pg,"JSON.stringify(window.__got)")=='{"f":"m","i":2,"md":[-1]}',f'[{W}] 2개월마다 말일',J(pg,"JSON.stringify(window.__got)"))
    # 주 N회
    J(pg,OPEN%q);M(pg,'mode:n');M(pg,'n:3');M(pg,'go')
    ok(J(pg,"JSON.stringify(window.__got)")=='{"f":"x","n":3}',f'[{W}] 주 3회',J(pg,"JSON.stringify(window.__got)"))
    # 매일 / 직접 숫자
    J(pg,OPEN%q);M(pg,'af:1')
    ok(J(pg,"window.__got")==1,f'[{W}] 매일 칩 → 1(매일)')
    J(pg,OPEN%q);M(pg,'an+');M(pg,'an+');M(pg,'afN')
    ok(J(pg,"JSON.stringify(window.__got)")=='{"f":"d","i":16,"after":1}',f'[{W}] ± 칸 14(지금 값)→16 적용',J(pg,"JSON.stringify(window.__got)"))
    # 관리 ⋯ → 주기 바꾸기 길
    J(pg,"careMenu76(TASKS[%s],120,120)"%q);pg.wait_for_timeout(150)
    J(pg,"[...document.querySelectorAll('#m61 button')].find(b=>/주기 바꾸기/.test(b.textContent)).click()");pg.wait_for_timeout(200)
    ok(J(pg,"!!document.querySelector('#m61 .c232')"),f'[{W}] 관리 ⋯ → 주기 바꾸기에서 새 메뉴')
    M(pg,'af:7')
    ok(J(pg,"JSON.stringify(TASKS[%s].rep)"%q)=='{"f":"d","i":7,"after":1}',f'[{W}] 그 길로 7일 적용',J(pg,"JSON.stringify(TASKS[%s].rep)"%q))
    # 상세 끝낸 뒤 프리셋 6개
    J(pg,"openTaskSheet(%s)"%q);pg.wait_for_timeout(500)
    J(pg,"(()=>{const b=document.querySelector('[data-c221=\"rep\"]');if(b)b.click()})()");pg.wait_for_timeout(300)
    ok(J(pg,"[...document.querySelectorAll('[data-c221^=\"n=\"]')].map(b=>b.dataset.c221).join()")=='n=3,n=7,n=14,n=15,n=21,n=30',f'[{W}] 상세 끝낸 뒤 프리셋 3·7·14·15·21·30',J(pg,"[...document.querySelectorAll('[data-c221^=\"n=\"]')].map(b=>b.dataset.c221).join()"))
    ok(not J(pg,"window.__err||0"),f'[{W}] 오류 없음')
    b.close()
print('FAILS',len(FAILS),FAILS)
