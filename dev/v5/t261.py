# v13.128 시험 — 관리 창: 청소 구역 묶음 맨 위 + 그 밖의 관리 + 한 목록으로(w128)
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
  const a=mk('집 청소',-9),b=mk('욕실 청소',-1);const ka=[mk('베개 빨래',-5,a.id),mk('선풍기 청소',-3,a.id)],kb=[mk('배수구 정리',-2,b.id)];
  const ot=[mk('손톱깎기',-1),mk('수질 점검',3),mk('뒷머리 자르기',4)];render();return {a:a.id,b:b.id,ot:ot.map(t=>t.id),ka:ka.map(t=>t.id),kb:kb.map(t=>t.id)}})()"""
with sync_playwright() as pw:
  for W,H in ((1200,950),(390,860)):
    b,pg=run(pw,W,H);closepops(pg)
    ids=J(pg,SEED);pg.wait_for_timeout(400)
    J(pg,"C128().s='late';C128().f='all';C128().flat=0");J(pg,"careSheet76()");pg.wait_for_timeout(600)
    order=J(pg,"[...document.querySelectorAll('#d128list > *')].map(x=>x.classList.contains('z223')?'Z':x.classList.contains('bx143')?'B:'+x.dataset.bx143:x.classList.contains('tgh66')?'H':x.dataset.d128r?'R:'+x.dataset.d128r:'?')")
    zi=order.index('Z') if 'Z' in order else -1
    bi=[i for i,x in enumerate(order) if x.startswith('B:')];ri=[i for i,x in enumerate(order) if x.startswith('R:')]
    ok(zi==0 and len(bi)==2,f'[{W}] 구역 머리 2줄이 맨 위 칸에',order)
    ok(bi and ri and max(bi)<min(ri),f'[{W}] 일반 항목은 구역 머리 아래',order)
    ok(order[bi[0]]=='B:'+ids['a'],f'[{W}] 구역끼리는 더 오래 밀린 쪽(집 청소) 먼저')
    ok(J(pg,"!document.querySelector('#d128list .d128r[data-d128r=\"%s\"]')"%ids['ka'][0]),f'[{W}] 하위는 접힘')
    J(pg,"document.querySelector('#d128list [data-zf223]').click()");pg.wait_for_timeout(400)
    order=J(pg,"[...document.querySelectorAll('#d128list > *')].map(x=>x.classList.contains('z223')?'Z':x.classList.contains('bx143')?'B':x.dataset.d128r?'R:'+x.dataset.d128r:'H')")
    ok('B' not in order and sum(1 for x in order if x.startswith('R:'))==6,f'[{W}] 한 목록으로 → 머리 없이 항목 6개 한 줄로',order)
    ok(J(pg,"!!document.querySelector('#d128list .d128r[data-d128r=\"%s\"] small')&&/🚿 욕실 청소/.test(document.querySelector('#d128list .d128r[data-d128r=\"%s\"] small').textContent)"%(ids['kb'][0],ids['kb'][0])),f'[{W}] 줄마다 방 이모지·구역 이름(🚿)')
    rs=[x[2:] for x in order if x.startswith('R:')]
    ok(rs.index(ids['ka'][0])<rs.index(ids['kb'][0])<rs.index(ids['ot'][1]),f'[{W}] 밀린 순으로 구역·낱개가 섞여 정렬',rs)
    J(pg,"document.querySelector('#d128list [data-zf223]').click()");pg.wait_for_timeout(400)
    ok(J(pg,"!!document.querySelector('#d128list .z223 [data-zf223]')&&!!document.querySelector('#d128list .bx143')"),f'[{W}] 묶음으로 → 다시 묶임')
    J(pg,"C128().f='due'");J(pg,"deck128()");pg.wait_for_timeout(300)
    ok(J(pg,"!!document.querySelector('#d128list .z223')"),f'[{W}] 차례 거르기에서도 구역 칸 유지')
    pg.screenshot(path=f'/tmp/t261-{W}.png')
    ok(not J(pg,"window.__err||0"),f'[{W}] 오류 없음')
    b.close()
print('FAILS',len(FAILS),FAILS)
