# v13.149 시험 — 관리 창 구역 안 '놓음' 줄은 곧·나중 접힘에 숨지 않음
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
exec(open('/home/claude/habit-quest/dev/v5/h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
SET="""()=>{const td=midKey68();const mk=(title,parent,d)=>{const t=newTask({title,list:'inbox'});t.rep={f:'d',i:7,after:1};t.due=addDays(td,d);careOn77(t,0);if(parent)t.parent=parent.id;saveTask(t);return t};
 const h=mk('거실 청소',null,30);mk('베개',h,-8);mk('오늘것',h,0);const x=mk('이불',h,1);x.cs126={d:x.due,m:'',pd:x.due};saveTask(x);mk('키보드',h,1);mk('옷장',h,3);render()}"""
INFO="()=>[...document.querySelectorAll('#sheetC .d128r[data-d128r]')].map(x=>x.querySelector('.d128t b').textContent)"
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg)
    pg.evaluate(SET);pg.wait_for_timeout(500)
    pg.evaluate("careSheet76()");pg.wait_for_timeout(600)
    pg.evaluate("()=>document.querySelector('[data-bx143]').click()");pg.wait_for_timeout(400)
    n=pg.evaluate(INFO)
    ok('이불' not in n and '키보드' not in n and '옷장' not in n and '베개' in n and '오늘것' in n,f'{nm}: 내일 놓음·곧·나중은 접힘, 베개·오늘것은 보임',n)
    b.close()
print('FAILS',len(FAILS),FAILS)
