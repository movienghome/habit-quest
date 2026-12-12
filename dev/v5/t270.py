# v13.136 시험 — 집 청소 방별 구역: 방 이모지·글자 정리 + 🗂 방별로 나누기(w229)
import os,json
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
exec(open('/home/claude/habit-quest/dev/v5/h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
J=lambda pg,x:pg.evaluate(x)
SET="""()=>{const td=midKey68();const mk=(title,parent,d)=>{const t=newTask({title,list:'inbox'});t.rep={f:'d',i:7,after:1};t.due=addDays(td,d);careOn77(t,0);if(parent)t.parent=parent.id;saveTask(t);return t};
 const h=mk('집 청소',null,30);h.rep={f:'d',i:30,after:1};
 ['베개 빨래','행주 세탁','냉장고 내부 정리&청소','소파 먼지','어항 환수','키보드 닦기'].forEach((n,i)=>mk(n,h,-i));
 mk('가계부 정리',null,0);render();return Object.values(TASKS).filter(t=>t.title==='집 청소').length}"""
STATE="()=>{const o={};Object.values(TASKS).filter(t=>t.status===0).forEach(t=>{o[t.title]=t.parent&&TASKS[t.parent]?TASKS[t.parent].title:''});return o}"
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg)
    J(pg,SET);pg.wait_for_timeout(500)
    J(pg,"careSheet76()");pg.wait_for_timeout(700)
    ok(J(pg,"()=>!!document.querySelector('[data-z229]')"),f'{nm}: 청소 구역 칸에 🗂 방별로 나누기 단추')
    txt=J(pg,"()=>document.getElementById('d128list').innerText")
    ok('🏠' in J(pg,"()=>document.querySelector('.bxi143')?.textContent||''"),f'{nm}: 집 청소 머리줄에 🏠',J(pg,"()=>document.querySelector('.bxi143')?.textContent"))
    J(pg,"()=>{document.querySelector('[data-bx143]').click()}");pg.wait_for_timeout(300)
    txt=J(pg,"()=>document.getElementById('d128list').innerText")
    ok('📦' not in txt,f'{nm}: 구역 안 줄에 📦 집 청소 글자 없음')
    pg.screenshot(path=f'/tmp/t270-{nm}-before.png')
    J(pg,"()=>document.querySelector('[data-z229]').click()");pg.wait_for_timeout(500)
    rows=J(pg,"()=>[...document.querySelectorAll('.z229 .zr')].map(r=>r.querySelector('.n').firstChild.textContent+'|'+[...r.querySelectorAll('button[aria-pressed=true]')].map(b=>b.textContent).join(','))")
    print(rows)
    ok(any(r.startswith('냉장고')and r.endswith('🍳') for r in rows),f'{nm}: 냉장고→🍳 제안')
    ok(any(r.startswith('어항')and r.endswith('🐠') for r in rows),f'{nm}: 어항→🐠 제안')
    ok(any(r.startswith('소파')and r.endswith('🛋') for r in rows),f'{nm}: 소파→🛋 제안')
    ok(any(r.startswith('베개')and r.endswith('🛏') for r in rows),f'{nm}: 베개→🛏 제안')
    pg.screenshot(path=f'/tmp/t270-{nm}-sheet.png')
    # 가계부는 구역 밖 → 제안 없음, 키보드는 제안 없음
    ok(any(r.startswith('키보드')and r.endswith('|') for r in rows),f'{nm}: 키보드는 제안 없음')
    # 키보드를 거실로 직접 지정
    pg.click('[data-z229p^="'+J(pg,"()=>Object.values(TASKS).find(t=>t.title==='키보드 닦기').id")+'|s1"]');pg.wait_for_timeout(200)
    pg.click('#z229go');pg.wait_for_timeout(700)
    st=J(pg,STATE)
    print(st)
    ok(st['냉장고 내부 정리&청소']=='주방 청소','주방 청소 구역 새로 만들어 이동' if nm=='PC' else f'{nm}: 주방 이동')
    ok(st['어항 환수']=='어항 관리' and st['소파 먼지']=='거실 청소' and st['키보드 닦기']=='거실 청소' and st['베개 빨래']=='작은방 청소',f'{nm}: 어항·거실·작은방 이동',st)
    ok(st['행주 세탁']=='주방 청소',f'{nm}: 행주→주방')
    ok(st['가계부 정리']=='',f'{nm}: 구역 밖은 그대로')
    pg.wait_for_timeout(400)
    J(pg,"careSheet76()");pg.wait_for_timeout(700)
    ico=J(pg,"()=>[...document.querySelectorAll('.bxi143')].map(x=>x.textContent).join('')")
    ok(all(c in ico for c in ['🛋','🛏','🍳','🐠']),f'{nm}: 구역 머리줄 이모지 방마다 다름',ico)
    pg.screenshot(path=f'/tmp/t270-{nm}-after.png')
    # 되돌리기
    pg.evaluate("()=>{const b=document.querySelector('#toast button');b&&b.click()}")
    b.close()
errs2=[e for e in errs if 'favicon' not in e]
ok(not errs2,'콘솔 오류 없음',errs2[:3])
print('FAILS',len(FAILS),FAILS)
