# v13.154 시험 — 다른 날로 놓은 관리는 오늘 차례 소제목·알약·창 제목에서 빠지고 곧·나중(접힘), 오늘로 놓은 건 오늘 차례
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
exec(open('/home/claude/habit-quest/dev/v5/h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
SET="""(s)=>{const td=midKey68();C.care128={s,f:'all'};const mk=(title,parent,d)=>{const t=newTask({title,list:'inbox'});t.rep={f:'d',i:7,after:1};t.due=addDays(td,d);careOn77(t,0);if(parent)t.parent=parent.id;saveTask(t);return t};
 const h=mk('거실 청소',null,30);mk('베개',h,-8);mk('오늘것',h,0);
 const x=mk('내일놓음',h,1);x.cs126={d:x.due,m:'',pd:x.due};saveTask(x);
 const y=mk('오늘놓음',h,0);y.cs126={d:y.due,m:'',pd:addDays(td,-1)};saveTask(y);render()}"""
with sync_playwright() as pw:
  for sort in ('due','name'):
    b,pg=run(pw,390,800);closepops(pg)
    pg.evaluate(SET,sort);pg.wait_for_timeout(400)
    pg.evaluate("careSheet76()");pg.wait_for_timeout(500)
    z=pg.evaluate("()=>document.querySelector('[data-bx143] .zc231').textContent.trim().replace(/\\s+/g,' ')")
    ok(z=='오늘 3 ⏳1 포함',f'{sort}: 알약에 내일 놓은 것 빠짐',z)
    pg.evaluate("()=>document.querySelector('[data-bx143]').click()");pg.wait_for_timeout(300)
    info=pg.evaluate("()=>[...document.querySelectorAll('#sheetC .sh232,#sheetC .d128r[data-d128r]:not(.bx143) .d128t b')].map(x=>x.textContent.trim().replace(/\\s+/g,' '))")
    ok('● 오늘 차례 2' in info and '○ 곧 · 나중 1 ▸' in info and '내일놓음' not in info and '오늘놓음' in info,f'{sort}: 소제목',info)
    b.close()
print('FAILS',len(FAILS),FAILS)
