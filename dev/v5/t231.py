# v13.84 시험 — 돌아보기 통계 카드 6장 → 한 줄 띠(눌러 펼침·펼침 기억)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
J=lambda pg,x:pg.evaluate(x)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def st(pg):
    return J(pg,"""(()=>{const b=document.getElementById('review59');const s=b.querySelector('.sum202'),g=b.querySelector('.cmp59');
      const r=g?g.getBoundingClientRect():{height:0};
      return {strip:!!s,items:s?s.querySelectorAll('.it').length:0,txt:s?s.innerText.replace(/\\s+/g,' '):'',aria:s?s.getAttribute('aria-expanded'):null,label:s?s.getAttribute('aria-label'):'',
        gridShown:!!g&&g.offsetParent!==null&&r.height>0,cards:g?g.children.length:0,sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,
        sh:s?Math.round(s.getBoundingClientRect().height):0,others:[...b.querySelectorAll('.cmp59')].filter(x=>x!==g&&x.classList.contains('fold202')).length}})()""")
def body(pg,W):
    J(pg,"try{localStorage.removeItem('hq-rv202')}catch(e){}")
    J(pg,"location.hash='review';render();renderReview59()");pg.wait_for_timeout(1000)
    r=st(pg)
    ok(r['strip'] and r['items']==6,f'[{W}] 접힌 띠에 6칸',r['txt'])
    ok(not r['gridShown'] and r['cards']==6,f'[{W}] 기본은 카드 6장이 접힘')
    ok(r['aria']=='false' and '눌러서 펼치기' in r['label'],f'[{W}] aria-expanded=false·전체 설명 라벨',r['label'][:80])
    ok(r['sh']<=52,f'[{W}] 띠는 한 줄 높이',r['sh'])
    ok(r['sw']<=r['cw'],f'[{W}] 가로로 안 넘침',(r['sw'],r['cw']))
    ok(r['others']==0,f'[{W}] 다른 .cmp59(돌아온 횟수)는 안 접음')
    J(pg,"document.querySelector('.sum202').click()");pg.wait_for_timeout(300)
    r=st(pg)
    ok(r['gridShown'] and r['aria']=='true',f'[{W}] 띠를 누르면 카드 6장이 펼쳐짐')
    ok(J(pg,"localStorage.getItem('hq-rv202')")=='1',f'[{W}] 펼침 기억 저장')
    J(pg,"document.querySelector('[data-rv59=\"1\"]').click()");pg.wait_for_timeout(400)
    r=st(pg)
    ok(r['strip'] and r['gridShown'],f'[{W}] 전 주로 넘겨도 띠가 다시 생기고 펼침 유지',r['txt'])
    # (하네스가 새로고침마다 localStorage를 비우므로 새로고침 대신 다른 화면에 갔다 와서 다시 그림)
    J(pg,"location.hash='home';render()");pg.wait_for_timeout(600)
    J(pg,"location.hash='review';render();renderReview59()");pg.wait_for_timeout(900)
    r=st(pg)
    ok(r['strip'] and r['gridShown'],f'[{W}] 새로고침 뒤에도 펼쳐진 채')
    J(pg,"document.querySelector('.sum202').click()");pg.wait_for_timeout(300)
    r=st(pg)
    ok(not r['gridShown'] and J(pg,"localStorage.getItem('hq-rv202')")=='0',f'[{W}] 다시 누르면 접히고 기억도 접힘')
    # 지난주와 달라진 칸 → ↑ 표시(글자)
    J(pg,"""(()=>{ui.rv59=0;const k=dateKey();const d=DAYS[k]||(DAYS[k]={entries:[]});d.entries=d.entries||[];
      d.entries.push({id:'t231',kind:'act',type:'good',xp:25,gold:0,cond:0,name:'시험',pts:0});
      const b=document.getElementById('review59');b.innerHTML=reviewHTML59();deco202()})()""");pg.wait_for_timeout(300)
    r=st(pg)
    ok('↑' in r['txt'] and '지난주와 다른 것' in r['label'],f'[{W}] 달라진 칸에 ↑ 글자',r['txt'])
with sync_playwright() as pw:
    for W,H in [(1400,900),(390,844)]:
        b,pg=run(pw,W,H)
        try:body(pg,'PC' if W>500 else '폰')
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
