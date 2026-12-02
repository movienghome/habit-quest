"""v13.41 — 저장 보관본(hq-pend) 구멍(v5z.js): 한도 중 바꾼 설정·진행이 새로고침·재시도·닫기를 거쳐도 안 사라지고, 한도가 풀리면 올라감(스킨·홈 배치가 아닌 보통 설정으로 확인).
 S1 한도 중 바꾸고 닫기 → 새로고침 두 번(한도 그대로)도 화면 유지 → 한도 풀리면 서버에 올라가고 보관본이 비워짐
 S2 그 사이 다른 기기가 다른 값을 서버에 바꿔 놨어도 둘 다 남음(합치기)
 S3 진행(골드)은 한 번만 더해짐(두 번 더해지지 않음)
 S4 서버 기준을 받기 전에 닫아도 설정 전체를 보관본으로 쓰지 않음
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
def mk(pw):
    b=pw.chromium.launch();ctx=b.new_context(viewport={'width':1400,'height':900})
    def ful(body):return lambda r:r.fulfill(body=body,content_type='application/javascript')
    for p,body in (('**/backend.js',"window.__hqResolve(window.__mockApi)"),('**/config.js',""),('**/sw.js',"")):ctx.route(p,ful(body))
    ctx.route('**/gstatic.com/**',lambda r:r.abort());return b,ctx
def op(ctx,server=None,quota=False,wait=2800):
    pg=ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
    init=MOCK+"\n"
    if server:init+="window.__seedAll="+json.dumps(server)+";for(const k in window.__seedAll)window.__store.set(k,window.__seedAll[k]);\n"
    if quota:init+="window.__quota=true;\n"
    pg.add_init_script(init);pg.goto(URL);pg.wait_for_timeout(wait);return pg
def store(pg):return {k:v for k,v in json.loads(pg.evaluate("JSON.stringify([...window.__store.entries()])"))}
def pend(pg):return pg.evaluate("localStorage.getItem('hq-pend-b')||localStorage.getItem('hq-pend')")
with sync_playwright() as pw:
    b,ctx=mk(pw);pg=op(ctx);base=store(pg);g0=pg.evaluate("P.gold");pg.close()
    print('시작 골드',g0)
    # S1·S2·S3: 한도 중 설정 하나 + 골드 +7
    pg=op(ctx,base,quota=True,wait=3000)
    pg.evaluate("()=>{C.zzNote141='mine';save('config');P.gold=(+P.gold||0)+7;save('progress')}");pg.wait_for_timeout(500);pg.close()
    ck(pend(op(ctx,base,quota=True,wait=800)) is not None,'S1 닫으면 보관본이 이 기기에 생김')
    for i in (1,2):
        pg=op(ctx,base,quota=True,wait=3500)
        ck(pg.evaluate("C.zzNote141")=='mine','S1 한도 중 새로고침 %d번째도 설정 유지'%i,pg.evaluate("C.zzNote141"))
        ck(pg.evaluate("P.gold")==g0+7,'S3 한도 중 새로고침 %d번째도 골드 유지(두 번 더해지지 않음)'%i,pg.evaluate("P.gold"))
        pg.wait_for_timeout(1500);pg.close()
    srv=json.loads(json.dumps(base));srv['u/game/config']['zzOther141']='srv'   # 다른 기기가 그 사이 다른 설정을 바꿈
    pg=op(ctx,srv,quota=False,wait=6000)
    u=pg.evaluate("window.__store.get('u/game/config')");pr=pg.evaluate("window.__store.get('u/game/progress')")
    ck(u.get('zzNote141')=='mine','S1 한도가 풀리면 서버에 올라감',u.get('zzNote141'))
    ck(u.get('zzOther141')=='srv','S2 다른 기기가 바꾼 값도 그대로(서로 안 덮음)',u.get('zzOther141'))
    ck(pr.get('gold')==g0+7,'S3 서버 골드는 한 번만 더해짐',(pr.get('gold'),g0+7))
    ck(pg.evaluate("C.zzNote141")=='mine' and pg.evaluate("C.zzOther141")=='srv','S2 화면에도 둘 다',(pg.evaluate("C.zzNote141"),pg.evaluate("C.zzOther141")))
    ck(pend(pg) is None,'S1 올라간 뒤 보관본이 비워짐',pend(pg));pg.close()
    # S4: 서버 기준을 받기 전에 닫으면(한도 중 캐시만 오는 상태에서 아주 일찍) 설정 전체를 보관본으로 쓰지 않음
    pg=op(ctx,base,quota=True,wait=50);pg.evaluate("()=>{try{dirty.add('config')}catch(e){}}");pg.close()
    pn=pend(op(ctx,base,quota=True,wait=100));ck(pn is None or 'ui' not in json.loads(pn).get('config',{}).get('m',{}) ,'S4 기준 없이 설정 전체를 보관하지 않음',(pn or '')[:80])
    b.close()
print('PAGE ERRORS',[e for e in errs if 'ResizeObserver' not in e][:5])
print('FAILS',len(FAILS));sys.exit(1 if FAILS else 0)
