# v13.139 시험 — 관리 구역 편집(이름·이모지 바꾸기·지우기·새 구역, w229)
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
 const h=mk('집 청소',null,30);h.rep={f:'d',i:30,after:1};const g=mk('거실 청소',null,30);g.rep={f:'d',i:30,after:1};
 ['베개 빨래','행주 세탁'].forEach((n,i)=>mk(n,h,-i));['소파 먼지','러그 털기'].forEach((n,i)=>mk(n,g,-i));render()}"""
ID="(t)=>Object.values(TASKS).find(x=>x.title===t&&x.status===0)"
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg)
    J(pg,SET);pg.wait_for_timeout(500)
    J(pg,"careSheet76()");pg.wait_for_timeout(700)
    ok(J(pg,"()=>document.querySelectorAll('[data-z229e]').length")==2,f'{nm}: 구역마다 ✎ 단추')
    gid=J(pg,"()=>Object.values(TASKS).find(x=>x.title==='거실 청소').id")
    pg.click(f'[data-z229e="{gid}"]');pg.wait_for_timeout(400)
    ok(J(pg,"()=>!!document.querySelector('.e229')"),f'{nm}: 편집 창 열림')
    ok(J(pg,"()=>!!document.querySelector('[data-bx143][aria-expanded=true]')")==False,f'{nm}: ✎는 펼침을 안 건드림')
    pg.click('[data-e229e="🪴"]');pg.fill('#e229n','식물 방');pg.click('[data-e229s]');pg.wait_for_timeout(500)
    h=J(pg,"()=>{const t=Object.values(TASKS).find(x=>x.id==='%s');return [t.title,t.zi229]}"%gid)
    ok(h==['식물 방','🪴'],f'{nm}: 이름·이모지 저장',h)
    J(pg,"careSheet76()");pg.wait_for_timeout(600)
    ok('🪴' in J(pg,"()=>[...document.querySelectorAll('.bxi143')].map(x=>x.textContent).join('')"),f'{nm}: 머리줄에 🪴')
    # 지우기: 식물 방 → 집 청소로
    pg.click(f'[data-z229e="{gid}"]');pg.wait_for_timeout(400)
    pg.click('[data-e229del]');pg.wait_for_timeout(300)
    ok(J(pg,"()=>!!Object.values(TASKS).find(x=>x.title==='식물 방')"),f'{nm}: 첫 누름은 확인만')
    pg.click('[data-e229del]');pg.wait_for_timeout(600)
    st=J(pg,"()=>{const o={};Object.values(TASKS).filter(t=>t.status===0).forEach(t=>o[t.title]=t.parent&&TASKS[t.parent]?TASKS[t.parent].title:'');return o}")
    ok('식물 방' not in st,f'{nm}: 구역 지워짐')
    ok(st.get('소파 먼지')=='집 청소' and st.get('러그 털기')=='집 청소',f'{nm}: 안의 관리는 집 청소로',{k:st.get(k) for k in ['소파 먼지','러그 털기']})
    # 되돌리기
    pg.evaluate("()=>{const b=document.querySelector('#toast button');b&&b.click()}");pg.wait_for_timeout(500)
    st=J(pg,"()=>{const o={};Object.values(TASKS).filter(t=>t.status===0).forEach(t=>o[t.title]=t.parent&&TASKS[t.parent]?TASKS[t.parent].title:'');return o}")
    ok(st.get('소파 먼지')=='식물 방',f'{nm}: 되돌리기로 구역·소속 복구',st.get('소파 먼지'))
    # 새 구역 추가 (나누기 창)
    J(pg,"careSheet76()");pg.wait_for_timeout(600)
    pg.click('[data-z229]');pg.wait_for_timeout(400)
    pg.click('[data-z229nz]');pg.fill('#z229nn','현관');pg.fill('#z229ni','🚪');pg.click('[data-z229nza]');pg.wait_for_timeout(300)
    pid=J(pg,"()=>Object.values(TASKS).find(t=>t.title==='행주 세탁').id")
    pg.click(f'[data-z229p="{pid}|'+J(pg,"()=>S229key()")+'"]') if False else None
    key=J(pg,"()=>[...document.querySelectorAll('.z229 .zr')][0].querySelector('.zc button:last-child').dataset.z229p")
    pg.screenshot(path=f'/tmp/t272-{nm}-newzone.png')
    # 새 구역 칩은 줄마다 마지막 구역 칩(✕ 있으면 그 앞)
    cnt=J(pg,"()=>[...document.querySelectorAll('.z229 .leg span')].map(s=>s.textContent.trim())")
    ok(any('현관' in c for c in cnt),f'{nm}: 새 구역이 칩에 생김',cnt)
    ks=J(pg,"()=>[...document.querySelectorAll('.z229 .zr')].map(r=>r.dataset.z229r)")
    kid=J(pg,"()=>Object.values(TASKS).find(t=>t.title==='행주 세탁').id")
    pg.evaluate("(id)=>{const r=document.querySelector('[data-z229r=\"'+id+'\"]');const bs=[...r.querySelectorAll('.zc button')].filter(b=>b.title==='현관');bs[0].click()}",kid);pg.wait_for_timeout(200)
    pg.click('#z229go');pg.wait_for_timeout(700)
    st=J(pg,"()=>{const t=Object.values(TASKS).find(x=>x.title==='행주 세탁');const h=t.parent&&TASKS[t.parent];return h?[h.title,h.zi229]:null}")
    ok(st==['현관','🚪'],f'{nm}: 새 구역이 이모지와 함께 만들어짐',st)
    b.close()
errs2=[e for e in errs if 'favicon' not in e]
ok(not errs2,'콘솔 오류 없음',errs2[:3])
print('FAILS',len(FAILS),FAILS)
