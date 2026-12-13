# v13.152 시험 — 관리 창 구역 안 소제목이 정렬(이름순·목록별 등)과 상관없이 나옴, 찾는 중엔 접지 않음
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
exec(open('/home/claude/habit-quest/dev/v5/h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
SET="""(s)=>{const td=midKey68();C.care128={s,f:'all'};const mk=(title,parent,d)=>{const t=newTask({title,list:'inbox'});t.rep={f:'d',i:7,after:1};t.due=addDays(td,d);careOn77(t,0);if(parent)t.parent=parent.id;saveTask(t);return t};
 const h=mk('거실 청소',null,30);mk('베개',h,-8);mk('오늘것',h,0);mk('키보드',h,1);mk('옷장',h,3);render()}"""
INFO="()=>[...document.querySelectorAll('#sheetC .sh232,#sheetC .d128r[data-d128r]:not(.bx143) .d128t b')].map(x=>x.textContent.trim().replace(/\\s+/g,' '))"
with sync_playwright() as pw:
  for sort in ('due','name','list','short','late'):
    b,pg=run(pw,390,800);closepops(pg)
    pg.evaluate(SET,sort);pg.wait_for_timeout(400)
    pg.evaluate("careSheet76()");pg.wait_for_timeout(500)
    pg.evaluate("()=>document.querySelector('[data-bx143]').click()");pg.wait_for_timeout(300)
    n=pg.evaluate(INFO)
    ok(n[:4]==['⏳ 때 지남 1','베개','● 오늘 차례 1','오늘것'] and '○ 곧 · 나중 2 ▸' in n and '키보드' not in n,f'정렬 {sort}: 소제목+곧·나중 접힘',n)
    pg.evaluate("()=>{const i=document.getElementById('d128q');i.value='청소 아닌';i.dispatchEvent(new Event('input',{bubbles:true}))}")
    b.close()
print('FAILS',len(FAILS),FAILS)
