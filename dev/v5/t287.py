# v13.153 시험 — 구역 머리 알약 `오늘 n ⏳m 포함`(때 지난 것 합산) · 구역 밖 목록 모든 정렬에서 소제목 · 홈 칩 머리 숫자와 같음
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
exec(open('/home/claude/habit-quest/dev/v5/h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
SET="""(s)=>{const td=midKey68();C.care128={s,f:'all'};const mk=(title,parent,d)=>{const t=newTask({title,list:'inbox'});t.rep={f:'d',i:7,after:1};t.due=addDays(td,d);careOn77(t,0);if(parent)t.parent=parent.id;saveTask(t);return t};
 const h=mk('거실 청소',null,30);mk('베개',h,-8);mk('이불',h,-1);mk('오늘것',h,0);mk('키보드',h,1);
 mk('낱개늦',null,-3);mk('낱개오늘',null,0);mk('낱개나중',null,5);render()}"""
with sync_playwright() as pw:
  for sort in ('due','name'):
    b,pg=run(pw,390,800);closepops(pg)
    pg.evaluate(SET,sort);pg.wait_for_timeout(400)
    pg.evaluate("careSheet76()");pg.wait_for_timeout(500)
    z=pg.evaluate("()=>document.querySelector('[data-bx143] .zc231').textContent.trim().replace(/\\s+/g,' ')")
    ok(z=='오늘 3 ⏳2 포함',f'{sort}: 구역 알약(접힌 채) 합산',z)
    sh=pg.evaluate("()=>[...document.querySelectorAll('#sheetC .sh232')].map(x=>x.textContent.trim().replace(/\\s+/g,' '))")
    ok(any('때 지남 1' in x for x in sh) and any('오늘 차례 1' in x for x in sh) and any('곧 · 나중 1' in x for x in sh),f'{sort}: 구역 밖 소제목',sh)
    n=pg.evaluate("()=>document.querySelector('#sheetC h3').textContent")
    ok('차례 5개' in n,f'{sort}: 창 제목 합계(구역 3+낱개 2)',n)
    pg.screenshot(path=f'/tmp/t287-{sort}.png')
    b.close()
print('FAILS',len(FAILS),FAILS)
