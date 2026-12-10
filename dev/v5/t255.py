"""v13.119 — 🍅 기기 넘나들기 중복 막기(주인·서버 확인) + 기록 보기·편집(w218)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
with sync_playwright() as pw:
  for W,H in((1100,800),(390,780)):
    b,pg=run(pw,W,H)
    # 1) 일시정지·재개하면 이 기기가 주인
    pg.evaluate("(()=>{const k=pget88().kinds[0];pset88().log=[];pStart88(k,'work');PM88.dev='other';pAct88('pause')})()")
    ok(pg.evaluate("PM88.dev===DEV136&&!PM88.run"),f'[{W}] 일시정지하면 이 기기가 주인')
    pg.evaluate("pAct88('resume')");ok(pg.evaluate("PM88.dev===DEV136&&PM88.run"),f'[{W}] 재개해도 주인')
    # 2) 주인 아닌 기기 + 서버 확인 전 → 끝내지 않음
    pg.evaluate("(()=>{const k=pget88().kinds[0];pset88().log=[];const n=Date.now();PM88={kid:k.id,kind:k.name,phase:'work',dur:25*60000,acc:0,run:true,t0:n-30*60000,s0:n-30*60000,ds:[],dsOn:0,n:0,w5:0,jar:'',mt:'',dev:'other'};window.__ok=tOK64;tOK64=()=>false;WAIT213={id:'',t:0};LATE213={id:'',t:0}})()")
    pg.wait_for_timeout(8500)
    ok(pg.evaluate("C.pomo88.log.length===0&&!PM88.hold"),f'[{W}] 서버 확인 전엔 남의 타이머를 안 끝냄')
    pg.evaluate("tOK64=window.__ok");pg.wait_for_timeout(8500)
    ok(pg.evaluate("C.pomo88.log.filter(r=>r.f===1).length===1"),f'[{W}] 확인된 뒤엔 한 번만 기록',pg.evaluate("C.pomo88.log.length"))
    # 3) 이미 끝난(hold) 상태에서 재개 단추는 무시
    ok(pg.evaluate("(()=>{if(!PM88)return true;const h=PM88.hold;pAct88('resume');return PM88.hold===h})()"),f'[{W}] 끝난 타이머 재개 무시')
    # 4) 기록 보기·편집
    pg.evaluate("(()=>{PM88=null;const d=gk76();pset88().log=[{id:'e1',k:pget88().kinds[0].name,s:1500,f:1,m:0,d,a:'09:00',fw:1500},{id:'e2',k:pget88().kinds[0].name,s:1500,f:1,m:0,d:addDays(d,-1),a:'10:00',fw:1500}];pOpen88()})()");pg.wait_for_timeout(300)
    pg.evaluate("document.querySelector('#sheetC details.p88d').open=true")
    ok(pg.evaluate("!!document.querySelector('#sheetC [data-p218=open]')"),f'[{W}] 통계·기록 안 편집 단추')
    pg.evaluate("document.querySelector('#sheetC [data-p218=open]').click()");pg.wait_for_timeout(200)
    ok(pg.evaluate("document.querySelectorAll('#sheetC li[data-p218^=edit]').length===1"),f'[{W}] 오늘 1줄')
    pg.evaluate("document.querySelector('#sheetC [data-p218=prev]').click()");pg.wait_for_timeout(150)
    ok(pg.evaluate("document.querySelectorAll('#sheetC li[data-p218^=edit]').length===1&&document.querySelector('#sheetC li').textContent.includes('10:00')"),f'[{W}] 전날로 이동')
    pg.evaluate("document.querySelector('#sheetC li[data-p218^=edit]').click()");pg.wait_for_timeout(150)
    pg.evaluate("(()=>{const m=document.querySelector('#sheetC [data-p218f=m]');m.value=40;document.querySelector('#sheetC [data-p218=save]').click()})()");pg.wait_for_timeout(150)
    ok(pg.evaluate("C.pomo88.log.find(r=>r.id==='e2').s===2400"),f'[{W}] 시간 고치기')
    pg.evaluate("document.querySelector('#sheetC [data-p218=new]').click()");pg.wait_for_timeout(100)
    pg.evaluate("document.querySelector('#sheetC [data-p218=add]').click()");pg.wait_for_timeout(150)
    ok(pg.evaluate("C.pomo88.log.length===3"),f'[{W}] 빠뜨린 기록 추가')
    pg.evaluate("document.querySelector('#sheetC li[data-p218^=edit]').click()");pg.wait_for_timeout(100)
    pg.evaluate("document.querySelector('#sheetC [data-p218=del]').click()");pg.wait_for_timeout(150)
    ok(pg.evaluate("C.pomo88.log.length===2"),f'[{W}] 지우기')
    b.close()
print([e for e in errs if 'favicon' not in e][:5])
print('FAILS',len(FAILS),FAILS)
