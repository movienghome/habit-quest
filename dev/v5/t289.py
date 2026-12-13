# v13.154 시험 — 오늘 끝낸 관리는 구역 안 목록·구역 알약·창 제목에서 빠지고 ✓ 오늘 한 관리에만 있음
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
exec(open('/home/claude/habit-quest/dev/v5/h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
SET="""()=>{const td=midKey68();const mk=(title,parent,d)=>{const t=newTask({title,list:'inbox'});t.rep={f:'d',i:7,after:1};t.due=addDays(td,d);careOn77(t,0);if(parent)t.parent=parent.id;saveTask(t);return t};
 const h=mk('거실 청소',null,30);mk('베개',h,-8);mk('오늘것',h,0);const w=mk('빨래',h,0);const z=mk('끝난구역',null,30);const zz=mk('끝난하위',z,0);
 const g=gk76();DAYS[g]=DAYS[g]||{entries:[]};DAYS[g].entries=DAYS[g].entries||[];[w,zz].forEach(t=>DAYS[g].entries.push({tid:t.id,title:t.title,ts:Date.now()}));
 mk('낱개끝',null,0);const n=Object.values(TASKS).find(t=>t.title==='낱개끝');DAYS[g].entries.push({tid:n.id,title:n.title,ts:Date.now()});render()}"""
with sync_playwright() as pw:
  b,pg=run(pw,390,800);closepops(pg)
  pg.evaluate(SET);pg.wait_for_timeout(400)
  pg.evaluate("careSheet76()");pg.wait_for_timeout(500)
  heads=pg.evaluate("()=>[...document.querySelectorAll('#sheetC [data-bx143]')].map(x=>x.querySelector('.d128t b').textContent.trim().replace(/\\s+/g,' '))")
  ok(any(h.startswith('거실 청소 오늘 2') for h in heads) and any('끝난구역' in h and '✓ 없음' in h for h in heads),'구역 알약에서 오늘 끝낸 것 뺌 · 다 끝난 구역도 머리는 남음',heads)
  pg.evaluate("()=>document.querySelector('[data-bx143]').click()");pg.wait_for_timeout(300)
  rows=pg.evaluate("()=>[...document.querySelectorAll('#sheetC #d128list .d128r[data-d128r]:not(.bx143) .d128t b')].map(x=>x.textContent.trim())")
  ok('빨래' not in rows and '낱개끝' not in rows and '베개' in rows and '오늘것' in rows,'구역 안·밖 목록에서 오늘 끝낸 것 빠짐',rows)
  dn=pg.evaluate("()=>(document.querySelector('#sheetC .dn235')||{}).textContent||''")
  ok('빨래' in dn and '낱개끝' in dn,'✓ 오늘 한 관리에 있음',dn[:120])
  t=pg.evaluate("()=>document.querySelector('#sheetC h3').textContent")
  ok('차례 2개' in t,'창 제목 합계',t)
  pg.screenshot(path='/tmp/t289.png')
  b.close()
print('FAILS',len(FAILS),FAILS)
