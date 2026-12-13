# v13.141 시험 — 관리 구역 머리줄에 오늘 차례 칩(`오늘 n`)·왼쪽 막대, 없으면 `✓ 없음`·흐림 (w128 zoneH)
import os,json
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
exec(open('/home/claude/habit-quest/dev/v5/h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
J=lambda pg,x:pg.evaluate(x)
SEED="""(()=>{const td=midKey68();const mk=(n,p,d)=>{const t=newTask({title:n});if(p)t.parent=p.id;careOn77(t,14);t.due=addDays(td,d);saveTask(t);return t};
const A=mk('거실 청소',null,5);const B=mk('욕실 청소',null,5);window.__A=A.id;window.__B=B.id;
const a1=mk('베개 빨래',A,-1),a2=mk('먼지 닦기',A,3);const b1=mk('배수구',B,4);render();return 1})()"""
with sync_playwright() as pw:
  for W,H in ((1200,950),(390,860)):
    b,pg=run(pw,W,H);closepops(pg)
    J(pg,SEED);pg.wait_for_timeout(400)
    J(pg,"C128().s='due';C128().f='all';C128().flat=0");J(pg,"careSheet76()");pg.wait_for_timeout(600)
    r=J(pg,"""(()=>{const f=id=>{const e=document.querySelector('[data-bx143="'+id+'"]');return e?{cls:e.className,chip:(e.querySelector('.zc231')||{}).textContent}:null};return [f(window.__A),f(window.__B)]})()""")
    ok(r[0] is not None and r[1] is not None,f'[{W}] 구역 머리줄 둘 있음',r)
    if r[0] and r[1]:
        ok('zon231' in r[0]['cls'] and r[0]['chip'].strip()=='오늘 1',f'[{W}] 차례 있는 구역: 막대 클래스+`오늘 1`',r[0])
        ok('zoff231' in r[1]['cls'] and '없음' in r[1]['chip'],f'[{W}] 차례 없는 구역: `✓ 없음`·흐림',r[1])
    ok(not J(pg,"window.__err||0"),f'[{W}] 오류 없음')
    b.close()
print('FAILS',len(FAILS),FAILS)
