# v13.86 시험 — 홈 카드 합치기: 일퀘→오늘 칩 · 용기 칩 펼침 · 뽑기·유리병 숨김 이주 · 접는 칸 이어 붙임
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
J=lambda pg,x:pg.evaluate(x)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def go(pg,W):
    J(pg,"location.hash='#home'");pg.wait_for_timeout(1500)
    vis=J(pg,"[...document.querySelectorAll('#homeGrid .hblock')].filter(b=>b.offsetParent).map(b=>b.dataset.hid)")
    ok('quests' not in vis and 'today' in vis,f'[{W}] 오늘의 일퀘 칸은 숨고 오늘 칸은 보임',vis)
    ok('gacha' not in vis and ('jars' not in vis or W>500),f'[{W}] 뽑기·사냥·유리병은 홈에서 숨음(이주)',vis)
    ok(bool(J(pg,"C.mig204")),f'[{W}] C.mig204 기록')
    ok(J(pg,"!!document.querySelector('#qc204 [data-q204]')&&!!document.querySelector('#qc204 [data-v204]')"),f'[{W}] 오늘 칸에 일퀘·용기 칩')
    ok('🎁 일퀘' in J(pg,"document.querySelector('[data-q204]').innerText"),f'[{W}] 일퀘 칩 글자',J(pg,"document.querySelector('[data-q204]').innerText"))
    # 용기 칩 펼침 → 두 단추 → 접기
    pg.click('[data-v204]');pg.wait_for_timeout(250)
    ok(J(pg,"!!document.querySelector('.qv204 [data-vgo204=rec]')&&!!document.querySelector('.qv204 [data-vgo204=set]')"),f'[{W}] 용기 칩 누르면 펼쳐짐')
    pg.click('[data-v204]');pg.wait_for_timeout(250)
    ok(J(pg,"!document.querySelector('.qv204')"),f'[{W}] 다시 누르면 접힘')
    # 일퀘 칩 → 일퀘 창
    pg.click('[data-q204]');pg.wait_for_timeout(600)
    ok(J(pg,"!!document.querySelector('#m61,.sheet,.dp63,[class*=q63]')&&/일퀘/.test(document.body.innerText)"),f'[{W}] 일퀘 칩 누르면 일퀘 창')
    J(pg,"closeSheet&&closeSheet()");J(pg,"document.getElementById('m61')&&document.getElementById('m61').remove()")
    # 일퀘 숫자가 바뀌면(홈을 다시 그릴 때) 칩도 따라감
    J(pg,"document.getElementById('questCount').textContent='2 / 5';deco204()");pg.wait_for_timeout(200)
    ok(J(pg,"document.querySelector('[data-q204] .num').textContent")=='2/5',f'[{W}] 일퀘 숫자가 칩에 따라감')
    # 오늘 카드 접으면 일퀘 칸이 다시 보임
    J(pg,"document.querySelector('[data-collapse=today]').click()");pg.wait_for_timeout(500)
    vis=J(pg,"[...document.querySelectorAll('#homeGrid .hblock')].filter(b=>b.offsetParent).map(b=>b.dataset.hid)")
    ok('quests' in vis and not J(pg,"!!document.getElementById('qc204')"),f'[{W}] 오늘 접으면 일퀘 칸이 그대로 보임',vis)
    J(pg,"document.querySelector('[data-collapse=today]').click()");pg.wait_for_timeout(400)
    # 접는 칸 이어 붙임: 뽑기·유리병을 다시 켜면 식사와 한 덩어리
    J(pg,"for(const k of ['home','home1']){(C.ui[k]||[]).forEach(it=>{if(it[0]==='gacha'||it[0]==='jars')it[1]=1})};C.ui.collapsed.gacha=true;C.ui.collapsed.jars=true;C.ui.collapsed.meal141=true;applyHome()");pg.wait_for_timeout(500)
    if W>500:return
    cls=J(pg,"[...document.querySelectorAll('#homeGrid .gp204')].map(b=>b.dataset.hid+':'+b.className.replace(/hblock|collapsed|\\s+/g,' ').trim())")
    ok(len(cls)>=2 and any('gf204' in c for c in cls) and any('gl204' in c for c in cls),f'[{W}] 접는 칸 둘 이상이 이어 붙음',cls)
    ok(not [e for e in errs if 'PAGEERR' in e],f'[{W}] 오류 없음',[e for e in errs if 'PAGEERR' in e][:2])
with sync_playwright() as pw:
    for W,H in [(390,844),(1400,900)]:
        errs.clear()
        b,pg=run(pw,W=W,H=H);go(pg,W);b.close()
print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
