# v13.148 시험 — 관리 창 상태 표시 안 B: 때 지남/오늘/곧·나중 소제목 + 체크 원 모양, 곧·나중 기본 접힘
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
exec(open('/home/claude/habit-quest/dev/v5/h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
J=lambda pg,x:pg.evaluate(x)
SET="""()=>{const td=midKey68();const mk=(title,parent,d)=>{const t=newTask({title,list:'inbox'});t.rep={f:'d',i:7,after:1};t.due=addDays(td,d);careOn77(t,0);if(parent)t.parent=parent.id;saveTask(t);return t};
 const h=mk('주방 청소',null,30);h.rep={f:'d',i:30,after:1};
 [-6,-3,0,0,2,5].forEach((d,i)=>mk('주방일'+i,h,d));
 [-2,0,3,9].forEach((d,i)=>mk('낱개'+i,null,d));render()}"""
INFO="""()=>{const sh=[...document.querySelectorAll('#sheetC .sh232')].map(x=>x.textContent.trim().replace(/\\s+/g,' '));
 const rows=[...document.querySelectorAll('#sheetC .d128r[data-d128r]')].map(x=>[x.querySelector('.d128t b').textContent,[...x.classList].find(c=>/^s232/.test(c))||'']);
 return {sh,rows}}"""
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg)
    J(pg,SET);pg.wait_for_timeout(500)
    J(pg,"careSheet76()");pg.wait_for_timeout(600)
    pg.evaluate("()=>document.querySelector('[data-bx143]').click()");pg.wait_for_timeout(400)
    i=J(pg,INFO);print(i)
    sh=i['sh']
    ok(any('⏳ 때 지남' in x for x in sh) and any('● 오늘 차례' in x for x in sh) and any('○ 곧 · 나중' in x for x in sh),f'{nm}: 세 소제목',sh)
    names=[r[0] for r in i['rows']]
    ok('주방일4' not in names and '주방일5' not in names and '낱개3' not in names and '낱개2' not in names,f'{nm}: 곧·나중 기본 접힘',names)
    ok('주방일0' in names and '주방일2' in names and '낱개0' in names and '낱개1' in names,f'{nm}: 때 지남·오늘은 보임')
    ok(dict(i['rows']).get('주방일0')=='s232l' and dict(i['rows']).get('주방일2')=='s232t',f'{nm}: 체크 원 상태 클래스',i['rows'])
    pg.screenshot(path=f'/tmp/t282-{nm}-접힘.png')
    pg.evaluate("()=>document.querySelector('#sheetC [data-so232]').click()");pg.wait_for_timeout(400)
    i=J(pg,INFO);names=[r[0] for r in i['rows']]
    ok('낱개3' in names and '주방일5' in names,f'{nm}: 소제목 눌러 펼침',names)
    pg.screenshot(path=f'/tmp/t282-{nm}-펼침.png')
    J(pg,"closeSheet()");J(pg,"careSheet76()");pg.wait_for_timeout(500)
    names=[r[0] for r in J(pg,INFO)['rows']]
    ok('낱개3' in names,f'{nm}: 펼침 기억')
    pg.evaluate("()=>document.querySelector('#sheetC [data-so232]').click()");pg.wait_for_timeout(300)
    ok('낱개3' not in [r[0] for r in J(pg,INFO)['rows']],f'{nm}: 다시 눌러 접음')
    b.close()
print('FAILS',len(FAILS),FAILS)
