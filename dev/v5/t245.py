# v13.105 시험 — 열 때 스냅샷마다 다시 그리던 것: 모아서 적게 그리고, 화면 값은 같고, 열린 뒤 바뀐 기록은 바로 반영
import json,os
from playwright.sync_api import sync_playwright
MOCK=open('/home/claude/habit-quest/dev/v5/mockdb.js').read()
STAG=open('/home/claude/habit-quest/dev/v5/stag_mock.js').read()
URL=os.environ.get('HQURL','http://localhost:8765/beta/index.html')
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
COUNT="""window.__rn=[];document.addEventListener('DOMContentLoaded',()=>{const e=document.getElementById('hudHpV');if(e)new MutationObserver(l=>window.__rn.push(Math.round(performance.now()))).observe(e,{childList:true,characterData:true,subtree:true})});"""
def mk(pw,store,stag):
    b=pw.chromium.launch(**({'executable_path':os.environ['HQCHROME']} if os.environ.get('HQCHROME') else {}))
    ctx=b.new_context(viewport={'width':390,'height':800})
    init=MOCK+"\n"+(STAG if stag else '')+"\n"
    if store:init+="window.__seedAll="+json.dumps(store)+";for(const k in window.__seedAll)window.__store.set(k,window.__seedAll[k]);\n"
    init+="try{localStorage.clear()}catch(e){}\n"+COUNT
    ctx.add_init_script(init)
    ctx.route('**/backend.js',lambda r:r.fulfill(body="window.__hqResolve(window.__mockApi)",content_type='application/javascript'))
    ctx.route('**/config.js',lambda r:r.fulfill(body="",content_type='application/javascript'))
    ctx.route('**/sw.js',lambda r:r.fulfill(body="",content_type='application/javascript'))
    ctx.route('**/gstatic.com/**',lambda r:r.abort())
    pg=ctx.new_page();pg.on('pageerror',lambda e:FAILS.append('PAGEERR '+str(e)))
    pg.goto(URL);return b,pg
with sync_playwright() as pw:
    b,pg=mk(pw,None,False);pg.wait_for_timeout(3500)
    st=dict(json.loads(pg.evaluate("JSON.stringify([...window.__store.entries()])")));b.close()
    b,pg=mk(pw,st,False);pg.wait_for_timeout(4500)
    base=pg.evaluate("[document.getElementById('hudHpV').textContent,document.getElementById('hudXpV').textContent,document.getElementById('hudGold').textContent,Object.keys(TASKS).length]")
    n0=len(pg.evaluate('__rn'));b.close()
    b,pg=mk(pw,st,True);pg.wait_for_timeout(5500)
    got=pg.evaluate("[document.getElementById('hudHpV').textContent,document.getElementById('hudXpV').textContent,document.getElementById('hudGold').textContent,Object.keys(TASKS).length]")
    rn=pg.evaluate('__rn');ok(got==base,'기기 사본→서버 확인 순서로 와도 화면 값이 같음',[got,base])
    ok(len(rn)<=4,'열 때 그림 횟수가 적음(옛 6번 → 4번 이하)',rn)
    ok(n0<=3,'기기 사본·서버가 한꺼번에 와도 그림 3번 이하',n0)
    # 열린 뒤 다른 기기에서 바뀐 할 일은 곧바로 화면 기록에 반영
    tid=next(k for k in st if '/tasks/' in k and not st[k].get('rid'))
    pg.wait_for_timeout(9000)   # 모으는 구간(7초) 지난 뒤
    before=len(pg.evaluate('__rn'))
    pg.evaluate("(id)=>{const t=JSON.parse(JSON.stringify(window.__store.get('u/tasks/'+id)));t.title='바뀐제목243';window.__remote('u/tasks/'+id,t)}",tid.split('/')[-1])
    pg.wait_for_timeout(900)
    ok(pg.evaluate("(id)=>TASKS[id]&&TASKS[id].title",tid.split('/')[-1])=='바뀐제목243','열린 뒤 다른 기기 변경이 기록에 들어옴')
    ok(len(pg.evaluate('__rn'))>before,'열린 뒤 바뀐 기록은 다시 그림')
    # 사용자가 직접 한 동작(탭 이동)은 바로 그려짐
    pg.evaluate("location.hash='tasks'");pg.wait_for_timeout(500)
    ok(pg.evaluate("document.querySelector('[data-view=tasks]')&&!document.querySelector('[data-view=tasks]').hidden"),'탭 이동 바로 됨')
    b.close()
print('FAILS',len(FAILS),FAILS)
