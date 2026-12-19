# v13.217 시험 — 🍅 알람 소리 크기·audioSession·화면 전체 깜빡임(w264)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def J(pg,s):return pg.evaluate(s)
PRE="""window.__as=[];try{const o={_t:'auto'};Object.defineProperty(o,'type',{get(){return this._t},set(v){if(['auto','playback','transient','transient-solo','ambient','play-and-record'].includes(v)){this._t=v;window.__as.push(v)}}});Object.defineProperty(navigator,'audioSession',{value:o,configurable:true})}catch(e){}"""
def go(pg,tag):
    ok(J(pg,"SNDV209.m>=1.5&&SNDV209.xl>SNDV209.l&&SNDV209.l>SNDV209.m&&SNDV209.m>SNDV209.s"),f'[{tag}] 소리 크기 단계가 올라감·xl 있음')
    ok(J(pg,"typeof flash264==='function'&&cut264()"),f'[{tag}] 함수·음악 끊기 기본 켬')
    # 소리: 중단된 컨텍스트면 resume을 부름
    J(pg,"""()=>{pAudioUnlock88();window.__res=0;const r=AC88.resume.bind(AC88);Object.defineProperty(AC88,'state',{get(){return 'interrupted'},configurable:true});AC88.resume=function(){window.__res++;return r()}}""")
    ok(J(pg,"snd209('work',true)===1"),f'[{tag}] 소리 내기 성공')
    ok(J(pg,"window.__res>=1"),f'[{tag}] interrupted 상태에서 resume 호출',J(pg,"window.__res"))
    ok(J(pg,"window.__as.includes('transient-solo')"),f'[{tag}] 울릴 때 audioSession transient-solo',J(pg,"window.__as"))
    # 알람: 화면 깜빡임
    J(pg,"alStart254('work',true)");pg.wait_for_timeout(900)
    ok(J(pg,"!!document.getElementById('alf264')&&document.getElementById('alf264').innerText.includes('알람 끄기')"),f'[{tag}] 알람 중 전체 화면 표시')
    pg.mouse.click(60,300);pg.wait_for_timeout(900)
    ok(J(pg,"!document.getElementById('alf264')&&!ALM254"),f'[{tag}] 눌러서 멈추면 화면 표시도 사라짐')
    pg.wait_for_timeout(7500)
    ok(J(pg,"window.__as[window.__as.length-1]==='auto'"),f'[{tag}] 끝난 뒤 audioSession auto로 복귀',J(pg,"window.__as"))
    # 끄면 섞기(ambient)
    J(pg,"pset88().cut264=0;window.__as.length=0");J(pg,"snd209('work',true)")
    ok(J(pg,"window.__as[0]==='ambient'"),f'[{tag}] 음악 끊기 끄면 ambient',J(pg,"window.__as"))
    # 설정 창에 새 칸
    J(pg,"pset88().cut264=1;pOpen88()");pg.wait_for_timeout(500)
    ok(J(pg,"!!document.querySelector('[data-a264=\"cut\"]')&&!!document.querySelector('[data-s209=\"vol\"] option[value=\"xl\"]')"),f'[{tag}] 설정 칸: 음악 끊기·아주 크게')
    J(pg,"document.querySelector('[data-a264=\"cut\"]').click()");pg.wait_for_timeout(200)
    ok(J(pg,"C.pomo88.cut264===0"),f'[{tag}] 체크 해제 저장')
with sync_playwright() as pw:
    for W,H,tag in [(1400,900,'PC'),(390,844,'폰')]:
        b,pg=run(pw,W,H,pre=PRE)
        try:go(pg,tag)
        except Exception as e:ok(False,'예외',repr(e)[:400])
        b.close()
print('ERRS',[x for x in errs if 'PAGEERR' in x][:3])
print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
