# v13.95 시험 — 시나리오 쓰기 블록 우클릭 메뉴 첫 화면 `🤝 하그둘 꼬리표 달기/끄기` · 카드 ⋯ 꼬리표 단추(날 고르기)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
J=lambda pg,x:pg.evaluate(x)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
SEED="""(()=>{const td=midKey68();
  const s=newTask({title:'시나리오 쓰기'});s.rep={f:'x',n:5};s.dur=30;s.due=addDays(weekStart(td),6);
  s.sl91={};s.sl91[addDays(td,-1)]='14:00';s.sl91[td]='15:00';s.sl91[addDays(td,1)]='14:00';saveTask(s);
  window.__sid=s.id;C.ui.cal=C.ui.cal||{};C.ui.cal.mode='week';save('config');location.hash='calendar';render();return s.id})()"""
VIS="[...document.querySelectorAll('#m61 > button')].filter(b=>b.offsetParent).map(b=>b.textContent.replace(/\\s+/g,' ').trim())"
def blocks(pg,txt):
    return J(pg,"[...document.querySelectorAll('.blk[data-ctask]')].filter(e=>e.innerText.includes('%s')).map(e=>{const r=e.getBoundingClientRect();return [Math.round(r.x+r.width/2),Math.round(r.y+10),srcDate91(e)]})"%txt)
def go(pg,W):
    J(pg,SEED);pg.wait_for_timeout(1200)
    if W<500:J(pg,"location.hash='cal'");pg.wait_for_timeout(1000)
    J(pg,"(document.querySelector('[data-calmode=\"week\"]')||{click(){}}).click()");pg.wait_for_timeout(700)
    bl=[b for b in blocks(pg,'시나리오') if b[2]]
    ok(len(bl)>=2,f'[{W}] 시나리오 블록',bl)
    x,y,k=bl[0]
    pg.mouse.click(x,y,button='right');pg.wait_for_timeout(400)
    v=J(pg,VIS)
    i=[n for n,t in enumerate(v) if '하그둘 꼬리표 달기' in t]
    ok(len(i)==1 and not any('끄기' in t for t in v),f'[{W}] 블록 메뉴 첫 화면에 하그둘 꼬리표 달기',v)
    ok(i and any('안/못 함' in t for t in v[:i[0]]) and any('묶음에 넣기' in t for t in v[i[0]:]),f'[{W}] 안/못 함·미루기 묶음 안(묶음에 넣기 앞)')
    ok(any(t.startswith('📅') and '날짜 변경' in t for t in v) and v.index([t for t in v if '날짜 변경' in t][0])==v.index([t for t in v if '묶음에 넣기' in t][0])-1,f'[{W}] 날짜 변경이 묶음에 넣기 바로 위(둘째 단 맨 위)',v)
    ok(any(t=='📄 복사' for t in v) and not any('복사해서' in t for t in v),f'[{W}] 복사 이름 줄임')
    J(pg,"document.querySelector('#m61 [data-sub198=more]').click()");pg.wait_for_timeout(150)
    v2=J(pg,VIS)
    ok(not any('오늘로' in t or '반복 그만두기' in t for t in v2) and J(pg,"(()=>{const r=document.querySelector('#m61 .ch208');return !!r&&!!r.offsetParent&&/일퀘/.test(r.innerText)&&/관리/.test(r.innerText)&&/루틴/.test(r.innerText)})()"),f'[{W}] 더 보기엔 오늘로·반복 그만두기 없고 칩 한 줄',v2)
    J(pg,"[...document.querySelectorAll('#m61 .chip208')].find(b=>/루틴/.test(b.textContent)).click()");pg.wait_for_timeout(150)
    v3=J(pg,VIS)
    ok(any('루틴에 넣기' in t for t in v3) and any('이 할 일을 루틴으로' in t for t in v3),f'[{W}] 루틴 칩을 누르면 두 줄 펼침',v3)
    J(pg,"[...document.querySelectorAll('#m61 > button')].find(b=>/하그둘 꼬리표 달기/.test(b.textContent)).click()");pg.wait_for_timeout(700)
    r=J(pg,"JSON.stringify(Object.values(TASKS).filter(t=>t.hg119).map(t=>[t.title,t.list===fixId122(),t.due,t.time]))")
    ok(json.loads(r)==[['하나 그리고 둘',True,k,'14:00' if k!=J(pg,'midKey68()') else '15:00']] or (len(json.loads(r))==1 and json.loads(r)[0][:3]==['하나 그리고 둘',True,k]),f'[{W}] 그 날만 하나 그리고 둘(Fixed)로 바뀜',r)
    ok(J(pg,"Object.keys(TASKS[__sid].sl91||{}).length")==2,f'[{W}] 시나리오 쓰기 다른 날 자리는 그대로')
    ok(J(pg,"[...document.querySelectorAll('.blk[data-ctask]')].some(e=>e.innerText.includes('하나 그리고 둘'))"),f'[{W}] 캘린더에 "하나 그리고 둘"로 보임')
    hb=blocks(pg,'하나 그리고')
    pg.mouse.click(hb[0][0],hb[0][1],button='right');pg.wait_for_timeout(400)
    v=J(pg,VIS)
    ok(any('하그둘 꼬리표 끄기' in t for t in v[:4]) and not any('달기' in t for t in v),f'[{W}] 하나 그리고 둘 블록 메뉴 첫 화면에 꼬리표 끄기',v)
    pg.screenshot(path=f'/tmp/t237-{W}.png')
    J(pg,"[...document.querySelectorAll('#m61 > button')].find(b=>/하그둘 꼬리표 끄기/.test(b.textContent)).click()");pg.wait_for_timeout(700)
    ok(J(pg,"Object.values(TASKS).filter(t=>t.hg119).length")==0 and J(pg,"Object.keys(TASKS[__sid].sl91||{}).length")==3,f'[{W}] 끄기 → 시나리오 쓰기 날로 복귀')
    # 카드 ⋯ : 켜짐 깃발이 있어도 '끄기'가 아니라 날 고르기
    J(pg,"TASKS[__sid].hg99=1;closeSheet();openTaskSheet(__sid)");pg.wait_for_timeout(700)
    J(pg,"document.querySelector('[data-m78=more]').click()");pg.wait_for_timeout(300)
    t=J(pg,"document.getElementById('m61').innerText")
    ok('하그둘 꼬리표 달기' in t and '꼬리표 끄기' not in t and '꼬리표 켜기' not in t,f'[{W}] 카드 ⋯ 메뉴는 꼬리표 달기(날 고르기)만',t.replace('\n',' | ')[:120])
    J(pg,"[...document.querySelectorAll('#m61 > button')].find(b=>/하그둘 꼬리표 달기/.test(b.textContent)).click()");pg.wait_for_timeout(600)
    ok('하그둘 만남 날 정하기' in J(pg,"document.getElementById('sheetC').innerText"),f'[{W}] 눌러서 날 고르는 창이 뜸')
with sync_playwright() as pw:
    for W,H in [(1400,900),(390,844)]:
        b,pg=run(pw,W,H)
        try:go(pg,W)
        except Exception as e:ok(False,'예외',repr(e)[:300])
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
