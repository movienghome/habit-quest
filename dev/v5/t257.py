"""v13.123 — 🍅 전체 화면 서클+구석 병(w212) · 뽀모도로 창 새 모양(w219)"""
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
    pg.evaluate("(()=>{const k=pget88().kinds[0];pset88().log=[];const d=gk76();for(let i=0;i<3;i++)pset88().log.push({id:'x'+i,k:k.name,s:1500,f:1,m:0,d,a:'09:'+(10+i*30),fw:1500})})()")
    pg.evaluate("pOpen88()");pg.wait_for_timeout(400)
    ok(pg.evaluate("!!document.querySelector('#sheetC .p219r')&&/25:00/.test(document.querySelector('#sheetC .p219r').innerText)"),f'[{W}] 시작 화면 서클에 집중 시간')
    ok(pg.evaluate("document.querySelector('#sheetC .p219s').open===false&&!!document.querySelector('#sheetC .p219s .p88jar')"),f'[{W}] 구슬·할 일·카드는 접힘')
    ok(pg.evaluate("document.querySelector('.p88start').getBoundingClientRect().top<document.querySelector('#sheetC .p219t').getBoundingClientRect().top"),f'[{W}] 시작 단추가 탭 위')
    pg.evaluate("document.querySelector('#sheetC [data-p219=\"tab:week\"]').click()")
    ok(pg.evaluate("!document.querySelector('#sheetC .p219p[data-tab=week]').hidden&&document.querySelector('#sheetC .p219p[data-tab=today]').hidden"),f'[{W}] 이번 주 탭')
    pg.evaluate("document.querySelector('#sheetC [data-p219=\"tab:rec\"]').click()");pg.wait_for_timeout(200)
    ok(pg.evaluate("document.querySelectorAll('#sheetC .p219rec li[data-p218^=edit]').length===3"),f'[{W}] 기록 탭에 오늘 3줄(바로 고칠 수 있음)')
    pg.evaluate("document.querySelector('#sheetC .p219rec li[data-p218^=edit]').click()");pg.wait_for_timeout(150)
    ok(pg.evaluate("!!document.querySelector('#sheetC .p219rec [data-p218f=m]')"),f'[{W}] 기록 탭 안에서 고치기 폼')
    pg.evaluate("pStart88(pget88().kinds[0],'work')");pg.wait_for_timeout(700);pg.evaluate("pOpen88(true)");pg.wait_for_timeout(300)
    ok(pg.evaluate("!!document.querySelector('#sheetC .p219r #p88time')"),f'[{W}] 도는 중: 서클 안 남은 시간')
    pg.evaluate("PM88.t0=Date.now()-5*60000");pg.wait_for_timeout(900)
    ok(pg.evaluate("+document.querySelector('#sheetC .p219r .fg').style.strokeDashoffset<653.5*0.85"),f'[{W}] 서클 줄이 시간 따라 참',pg.evaluate("document.querySelector('#sheetC .p219r .fg').style.strokeDashoffset"))
    # 전체 화면
    pg.evaluate("fs209Open()");pg.wait_for_timeout(700)
    ok(pg.evaluate("!!document.querySelector('#pfs209 .pfs-ring .pfs-time')&&!document.querySelector('#pfs209 .pfs-bar')"),f'[{W}] 전체 화면 서클·숨은 가는 줄 없음')
    ok(pg.evaluate("document.querySelectorAll('#pfs209 .pfs-dots i').length>=3&&document.querySelectorAll('#pfs209 .pfs-dots i.on').length===3"),f'[{W}] 오늘 타임 점 3개 채움')
    ok(pg.evaluate("(()=>{const r=document.querySelector('#pfs209 .pfs-jar').getBoundingClientRect();return r.width<60})()")or pg.evaluate("!document.querySelector('#pfs209 .pfs-jar').innerHTML"),f'[{W}] 병은 구석에 작게(병이 없으면 안 보임)')
    b.close()
print([e for e in errs if 'favicon' not in e][:5])
print('FAILS',len(FAILS),FAILS)
