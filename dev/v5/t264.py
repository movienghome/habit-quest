# v13.130 시험 — 관리 창 구역 ＋가 여러 개 추가 창을 엶(w143 가로챔 고침) · 날짜 칸 첫 클릭에 달력(w224)
import os,json
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
exec(open('/home/claude/habit-quest/dev/v5/h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
J=lambda pg,x:pg.evaluate(x)
SEED="""(()=>{const td=midKey68();const mk=(n,o,par)=>{const t=newTask({title:n});if(par)t.parent=par;careOn77(t,14);t.due=addDays(td,o);saveTask(t);return t};
  const a=mk('집 청소',-9);const ka=[mk('베개 빨래',-5,a.id),mk('선풍기 청소',-3,a.id)];render();return {a:a.id,k:ka[0].id}})()"""
with sync_playwright() as pw:
  for W,H in ((1200,950),(390,860)):
    b,pg=run(pw,W,H);closepops(pg)
    ids=J(pg,SEED);pg.wait_for_timeout(400)
    J(pg,"C128().s='late';C128().f='all';C128().flat=0");J(pg,"careSheet76()");pg.wait_for_timeout(600)
    pg.click('#d128list .bx143 [data-b219]');pg.wait_for_timeout(400)
    ok(J(pg,"!!document.querySelector('.b219 #b219T')"),f'[{W}] 구역 ＋ → 여러 개 추가 창')
    pg.fill('#b219T','변기 7\n거울 14');pg.wait_for_timeout(200)
    pg.click('[data-b219go]');pg.wait_for_timeout(500)
    ok(J(pg,"Object.values(TASKS).filter(t=>t.parent==='%s'&&t.status===0).length===4"%ids['a']),f'[{W}] 2개 더해짐')
    # 날짜 칸
    J(pg,"window.__sp=0;HTMLInputElement.prototype.showPicker=function(){window.__sp++}")
    J(pg,"plSheet126('%s',{})"%ids['k']);pg.wait_for_timeout(400)
    ok(J(pg,"/^\\(.\\)$/.test((document.querySelector('[data-pl126dv]').nextElementSibling||{}).textContent||'')"),f'[{W}] 날짜 칸 옆 요일',J(pg,"(document.querySelector('[data-pl126dv]').nextElementSibling||{}).outerHTML"))
    pg.click('[data-pl126dv]');pg.wait_for_timeout(200)
    ok(J(pg,"window.__sp")>=1,f'[{W}] 날짜 칸을 한 번 누르면 달력 호출')
    ok(not J(pg,"window.__err||0"),f'[{W}] 오류 없음')
    b.close()
print('FAILS',len(FAILS),FAILS)
