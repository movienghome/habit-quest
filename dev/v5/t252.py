"""v13.115 — 🍅 뽀모도로 중복 의심 점검·정리(w215): 같은 타이머·겹침·오래 멈춤 · 정리 · 되돌리기"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
SEED="""(()=>{const d=gk76(),g=pget88(),K=g.kinds[0].name;C.pomo88=C.pomo88||{};C.pomo88.log=[];
 const L=[
  {id:'r1',k:K,s:1500,f:1,m:1,d,a:'09:00',fw:1560},                 // 진짜
  {id:'g1',k:K,s:1500,f:1,m:1,d,a:'13:00',fw:15960},                // 같은 타이머를 늦게 또 끝냄(시작 08:59)
  {id:'r2',k:K,s:1500,f:1,m:0,d,a:'10:00',fw:1500},                 // 진짜 둘째
  {id:'o1',k:K,s:1500,f:1,m:0,d,a:'10:05',fw:1500},                 // 겹침
  {id:'p1',k:K,s:1500,f:1,m:0,d,a:'15:00',fw:1500+95*60},           // 오래 멈춤
  {id:'n1',k:K,s:1500,f:1,m:0,d,a:'17:00',fw:1500}];                // 멀쩡
 L.forEach(r=>C.pomo88.log.push(r));
 const mk=(a,note,xp)=>commit(()=>{applyEntry(curDay(),{kind:'jar',type:'good',jar:'jx',mt:'t1',name:'j · t',note,xp,gold:0,st:a,dur:25})});
 mk('09:00','🍅 '+K+' 25분',10);mk('13:00','🍅 '+K+' 25분',10);
 return K})()"""
with sync_playwright() as pw:
  for W,H,tag in((1100,800,'pc'),(390,780,'ph')):
    b,pg=run(pw,W,H)
    pg.evaluate(SEED);xp0=pg.evaluate("P.xp");n0=pg.evaluate("curDay().entries.length")
    sc=pg.evaluate("scan214().items.map(x=>x.r.id+':'+x.kind+':'+x.ents.length)")
    ok(sorted(sc)==['g1:A:1','o1:B:0','p1:C:0'],f'[{W}] 의심 3건(같은 타이머·겹침·오래 멈춤)',sc)
    # 창에서 열기
    pg.evaluate("pOpen88()");pg.wait_for_timeout(300)
    pg.evaluate("document.querySelector('#sheetC details.p88d').open=true")
    ok(pg.evaluate("!!document.querySelector('#sheetC [data-p214=open]')"),f'[{W}] 🍅 창에 점검 단추')
    pg.evaluate("document.querySelector('#sheetC [data-p214=open]').click()");pg.wait_for_timeout(300)
    ok(pg.evaluate("document.querySelectorAll('#sheetC [data-p214c]').length===3"),f'[{W}] 점검 창에 3줄')
    ok(pg.evaluate("[...document.querySelectorAll('#sheetC [data-p214c]')].filter(i=>i.checked).length===2"),f'[{W}] 같은 타이머·겹침만 미리 선택')
    pg.evaluate("document.querySelector('#sheetC [data-p214c=p1]').click()");pg.wait_for_timeout(100)
    ok(pg.evaluate("document.querySelector('#sheetC .f214').textContent.includes('선택한 3타임')"),f'[{W}] 체크하면 아래 숫자 바뀜')
    pg.evaluate("document.querySelector('#sheetC [data-p214c=p1]').click()");pg.wait_for_timeout(100)
    # 정리
    pg.evaluate("document.querySelector('#sheetC [data-p214=run]').click()");pg.wait_for_timeout(400)
    ids=pg.evaluate("C.pomo88.log.map(r=>r.id).join(',')")
    ok(ids=='r1,r2,p1,n1',f'[{W}] 두 줄만 지움',ids)
    ok(pg.evaluate("P.xp")==xp0-12,f'[{W}] 중복 구슬 XP만 빠짐',pg.evaluate("P.xp")-xp0)
    ok(pg.evaluate("curDay().entries.filter(e=>e.kind==='jar'&&e.st==='13:00').length===0&&curDay().entries.filter(e=>e.kind==='jar'&&e.st==='09:00').length===1"),f'[{W}] 진짜 구슬 기록은 남음')
    ok(pg.evaluate("C.pomo88.fix214.length===1&&C.pomo88.fix214[0].rows.length===2"),f'[{W}] 백업 남김')
    ok(pg.evaluate("scan214().items.map(x=>x.r.id).join()==='p1'"),f'[{W}] 다시 점검하면 오래 멈춘 것만')
    # 되돌리기
    pg.evaluate("undo214()");pg.wait_for_timeout(400)
    ok(pg.evaluate("C.pomo88.log.length")==6 and pg.evaluate("P.xp")==xp0,f'[{W}] 되돌리면 XP·줄 복구',pg.evaluate("[C.pomo88.log.length,P.xp,(C.pomo88.fix214||[]).length]"))
    ok(pg.evaluate("curDay().entries.length")==n0,f'[{W}] 구슬 기록 복구',pg.evaluate("curDay().entries.length")-n0)
    b.close()
print([e for e in errs if 'favicon' not in e][:5])
print('FAILS',len(FAILS),FAILS)
