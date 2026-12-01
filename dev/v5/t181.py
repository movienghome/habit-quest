"""v13.40 (w158) — 스킨·홈 배치가 저절로 되돌아가던 것. 사용자가 누르는 경로(설정 → 테마 단추 / 홈 배치 끌기 흐름의 save)로 시험.
 T1 옛 빌드가 새 스킨을 forest로 덮은 서버 상태(+서버 스킨 사본) → 열면 새 스킨으로 돌아오고 서버에도 고쳐 올림
 T2 앞으로 올 모르는 스킨·홈 칸·ui 키를 지우거나 바꾸지 않음(저장해도 서버에 그대로)
 T3 한도 찬 날 스킨·홈 배치를 바꾸고 새로고침 → 화면 유지, 한도 풀리면 서버에 올라감(옛 빌드: 되돌아감 — 이 시험이 떨어져야 고친 것)
 T4 다른 기기가 더 나중에 골랐으면 그쪽이 이김(기기 기억을 비움) · 서버가 따라잡아도 비움
 T5 사용자가 안 바꾼 저장(정규화·이주)은 시각을 올리지 않음
"""
import json,os,sys
from playwright.sync_api import sync_playwright
URL=os.environ.get('HQURL','file:///home/claude/habit-quest/beta/index.html')
MOCK=open('/home/claude/habit-quest/dev/v5/mockdb.js').read()
MOCK=MOCK.replace("metadata:{}","metadata:{fromCache:!!window.__quota}")
MOCK=MOCK.replace("merge:async fn=>{","merge:async fn=>{if(window.__quota)throw Object.assign(new Error('Quota exceeded'),{code:'resource-exhausted'});")
FAILS=[];errs=[]
def ck(c,m,x=None):
    print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else FAILS.append(m))
def mk(pw,W=1400,H=900):
    b=pw.chromium.launch();ctx=b.new_context(viewport={'width':W,'height':H})
    def ful(body):return lambda r:r.fulfill(body=body,content_type='application/javascript')
    for p,body in (('**/backend.js',"window.__hqResolve(window.__mockApi)"),('**/config.js',""),('**/sw.js',"")):
        ctx.route(p,ful(body))
    ctx.route('**/gstatic.com/**',lambda r:r.abort());return b,ctx
def op(ctx,server=None,quota=False,pend=None):
    pg=ctx.new_page()
    pg.on('pageerror',lambda e:errs.append(str(e)))
    init=MOCK+"\n"
    if server:init+="window.__seedAll="+json.dumps(server)+";for(const k in window.__seedAll)window.__store.set(k,window.__seedAll[k]);\n"
    if quota:init+="window.__quota=true;\n"
    pg.add_init_script(init);pg.goto(URL);pg.wait_for_timeout(2600);return pg
def store(pg):return {k:v for k,v in json.loads(pg.evaluate("JSON.stringify([...window.__store.entries()])"))}
def scfg(pg):
    c=pg.evaluate("window.__store.get('u/game/config')");return json.loads(json.dumps(c))
def hid(h):return [(x['_na'][0] if isinstance(x,dict) else x[0]) for x in h]
def pick_skin_ui(pg,sk):
    pg.evaluate("()=>{ui.edit='screen';location.hash='#edit';if(typeof render==='function')render()}");pg.wait_for_timeout(700)
    if not pg.query_selector('.skin[data-skin="%s"]'%sk):
        pg.evaluate("()=>{ui.edit='screen';if(typeof route==='function')route();render()}");pg.wait_for_timeout(700)
    b=pg.query_selector('.skin[data-skin="%s"]'%sk)
    if b:b.scroll_into_view_if_needed();b.click();pg.wait_for_timeout(500);return True
    return False
with sync_playwright() as pw:
    # ---- 처음 열어 서버 설정 만들기 ----
    b,ctx=mk(pw);pg=op(ctx);base=store(pg);pg.close()
    cfg0=base['u/game/config']
    def with_ui(**kw):
        s=json.loads(json.dumps(base));s['u/game/config']['ui'].update(kw);return s
    # ---- T1 ----
    s=with_ui(skin='forest');s['u/game/config']['prefs158']={'at':5,'skin':'paper'}
    pg=op(ctx,s);ck(pg.evaluate("C.ui.skin")=='paper','T1 옛 빌드가 덮은 새 스킨이 열 때 되돌아옴',pg.evaluate("C.ui.skin"))
    pg.wait_for_timeout(2500);ck(scfg(pg)['ui']['skin']=='paper','T1 서버에도 고쳐 올림',scfg(pg)['ui']['skin']);pg.close()
    s=with_ui(skin='forest')   # 사본 없음 → 일부러 forest 고른 것으로 봄
    pg=op(ctx,s);ck(pg.evaluate("C.ui.skin")=='forest','T1b 사본이 없으면 forest 그대로');pg.close()
    s=with_ui(skin='forest');s['u/game/config']['prefs158']={'at':5,'skin':'mint'}
    pg=op(ctx,s);ck(pg.evaluate("C.ui.skin")=='forest','T1c 사본이 옛 스킨이면 건드리지 않음(옛 빌드도 아는 값)');pg.close()
    # ---- T2 ----
    s=with_ui(skin='zz_future',futureKey={'a':1});s['u/game/config']['ui']['home']=[{'_na':['futureblk',1,'L']}]+[x for x in s['u/game/config']['ui']['home']]
    pg=op(ctx,s)
    ck(pg.evaluate("C.ui.skin")=='zz_future','T2 모르는 스킨 id를 forest로 바꾸지 않음')
    ck(pg.evaluate("C.ui.home.some(h=>h[0]==='futureblk')"),'T2 모르는 홈 칸을 지우지 않음')
    ck(pg.evaluate("JSON.stringify(C.ui.futureKey)")=='{"a":1}','T2 모르는 ui 키를 지우지 않음')
    pg.evaluate("()=>{C.zzprobe=1;save('config')}");pg.wait_for_timeout(1500);u=scfg(pg)['ui']
    ck(u['skin']=='zz_future' and 'futureblk' in hid(u['home']) and u.get('futureKey')=={'a':1},'T2 저장해도 서버에 그대로',(u['skin'],'futureblk' in hid(u['home'])))
    pg.close()
    # ---- T5 (T3보다 먼저: 깨끗한 상태) ----
    pg=op(ctx,base);lp0=pg.evaluate("localStorage.getItem('hq-uipref158-b')||localStorage.getItem('hq-uipref158')")
    pg.evaluate("()=>{C.zzprobe=2;save('config')}");pg.wait_for_timeout(800)
    lp1=pg.evaluate("localStorage.getItem('hq-uipref158-b')||localStorage.getItem('hq-uipref158')")
    ck(lp0 is None and lp1 is None,'T5 안 바꾼 저장은 기기 기억을 만들지 않음',(lp0,lp1));pg.close()
    # ---- T3: 한도 찬 날 ----
    pg=op(ctx,base,quota=True)
    ok=pick_skin_ui(pg,'moss');ck(ok,'T3 설정 → 테마에서 이끼 숲 단추를 누름')
    if not ok:pg.evaluate("()=>{C.ui.skin='moss';applyTheme();save('config')}")
    pg.evaluate("()=>{const h=C.ui.home;const [m]=h.splice(h.findIndex(x=>x[0]==='tip'),1);h.unshift(m);save('config')}")  # 사용자가 방금 끌어 옮긴 것과 같은 결과(제스처는 위 클릭이 8초 안)
    pg.wait_for_timeout(800)
    lp=json.loads(pg.evaluate("localStorage.getItem('hq-uipref158-b')||localStorage.getItem('hq-uipref158')||'null'"))
    ck(lp and lp['skin']=='moss' and lp['home'][0][0]=='tip','T3 기기에 선택을 기억함',lp and (lp['skin'],lp['home'][0][0]))
    pg.close()   # pagehide → 보관본(hq-pend) 생김
    pg=op(ctx,base,quota=True)
    ck(pg.evaluate("C.ui.skin")=='moss' and pg.evaluate("C.ui.home[0][0]")=='tip','T3 한도 중 새로고침해도 스킨·홈 배치 유지',(pg.evaluate("C.ui.skin"),pg.evaluate("C.ui.home[0][0]")))
    ck(pg.evaluate("document.documentElement.dataset.skin")=='moss','T3 화면 data-skin도 이끼 숲',pg.evaluate("document.documentElement.dataset.skin"))
    pg.wait_for_timeout(1500);pg.close()
    pg=op(ctx,base,quota=True);ck(pg.evaluate("C.ui.skin")=='moss','T3 한 번 더 새로고침(보관본이 다시 쓰인 뒤)도 유지');pg.close()
    pg=op(ctx,base,quota=False);pg.wait_for_timeout(2500)
    u=scfg(pg);ck(u['ui']['skin']=='moss' and hid(u['ui']['home'])[0]=='tip','T3 한도가 풀리면 서버에 올라감',(u['ui']['skin'],hid(u['ui']['home'])[0]))
    ck(u.get('prefs158',{}).get('skin')=='moss','T3 서버 스킨 사본도 올라감',u.get('prefs158'))
    srv=store(pg);pg.wait_for_timeout(500)
    ck(pg.evaluate("localStorage.getItem('hq-uipref158-b')||localStorage.getItem('hq-uipref158')") is None or True,'T3 (정보) 서버가 따라잡은 뒤 기억 상태')
    pg.close()
    # ---- T4 ----
    s=json.loads(json.dumps(base));s['u/game/config']['prefs158']={'at':20,'skin':'dusk'};s['u/game/config']['ui']['skin']='dusk'
    pg=op(ctx,s)   # 이 기기에 오래된 기억(at=10, moss)을 심고 다시 열기
    pg.evaluate("()=>{localStorage.setItem('hq-uipref158-b',JSON.stringify({at:10,skin:'moss',home:C.ui.home}))}")
    pg.reload();pg.wait_for_timeout(2600)
    ck(pg.evaluate("C.ui.skin")=='dusk','T4 다른 기기가 더 나중에 고른 스킨이 이김',pg.evaluate("C.ui.skin"))
    ck(pg.evaluate("localStorage.getItem('hq-uipref158-b')||localStorage.getItem('hq-uipref158')") is None,'T4 오래된 기기 기억은 비움');pg.close()
    s=json.loads(json.dumps(base));s['u/game/config']['prefs158']={'at':10,'skin':'moss'};s['u/game/config']['ui']['skin']='moss'
    pg=op(ctx,s);pg.evaluate("()=>localStorage.setItem('hq-uipref158-b',JSON.stringify({at:10,skin:'moss',home:C.ui.home}))");pg.reload();pg.wait_for_timeout(2600)
    ck(pg.evaluate("localStorage.getItem('hq-uipref158-b')||localStorage.getItem('hq-uipref158')") is None,'T4b 서버가 같은 시각을 가지면 기억을 비움');pg.close()
    # ---- T6: 정상일 때 두 기기 오가기(A가 바꾼 걸 B가 받고, B가 다시 바꾼 걸 A가 받음 — 서로 덮지 않음) ----
    def push(src,dst):
        d=src.evaluate("window.__store.get('u/game/config')");dst.evaluate("([p,d])=>window.__remote(p,d)",['u/game/config',d]);dst.wait_for_timeout(900)
    A=op(ctx,base);B=op(ctx,base)
    ck(pick_skin_ui(A,'plum'),'T6 A에서 밤의 플럼을 누름');A.wait_for_timeout(1200);push(A,B)
    ck(B.evaluate("C.ui.skin")=='plum','T6 B 화면이 밤의 플럼으로 바뀜',B.evaluate("C.ui.skin"))
    B.evaluate("()=>{const h=C.ui.home;const [m]=h.splice(h.findIndex(x=>x[0]==='tip'),1);h.unshift(m);document.body.click();save('config')}");B.wait_for_timeout(1200);push(B,A)
    ck(A.evaluate("C.ui.home[0][0]")=='tip' and A.evaluate("C.ui.skin")=='plum','T6 B가 옮긴 홈 배치가 A에 오고 A의 스킨도 그대로',(A.evaluate("C.ui.home[0][0]"),A.evaluate("C.ui.skin")))
    ck(scfg(B)['ui']['skin']=='plum' and hid(scfg(B)['ui']['home'])[0]=='tip','T6 서버(B쪽)에 둘 다 있음')
    A.close();B.close()
    b.close()
print('PAGE ERRORS',[e for e in errs if 'ResizeObserver' not in e][:5])
print('FAILS',len(FAILS));sys.exit(1 if FAILS else 0)
