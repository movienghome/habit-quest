# v13.80 시험 — 주 N회 자리 안/못 함·미루기(누른 블록의 날) · 오늘 루틴 한 줄 칩 · 캘린더 추가 기본 Fixed
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
J=lambda pg,x:pg.evaluate(x)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
SEED="""(()=>{const td=midKey68();
  const s=newTask({title:'시나리오쓰기'});s.rep={f:'x',n:5};s.dur=180;s.due=addDays(weekStart(td),6);
  s.sl91={};s.sl91[addDays(td,-1)]='14:00';s.sl91[td]='15:00';s.sl91[addDays(td,1)]='14:00';saveTask(s);
  window.__sid=s.id;C.ui.cal=C.ui.cal||{};C.ui.cal.mode='week';save('config');location.hash='calendar';render();return s.id})()"""
def blocks(pg):
    return J(pg,"[...document.querySelectorAll('.blk[data-ctask]')].filter(e=>e.innerText.includes('시나리오')).map(e=>{const r=e.getBoundingClientRect();const q=srcDate91(e);return [Math.round(r.x+r.width/2),Math.round(r.y+10),q]})")
def sl(pg):return J(pg,"JSON.stringify(TASKS[__sid].sl91||{})")
def run_slots(pg,W):
    J(pg,SEED);pg.wait_for_timeout(1200)
    J(pg,"document.querySelector('[data-calmode=\"week\"]').click()");pg.wait_for_timeout(700)
    td=J(pg,"midKey68()");yd=J(pg,"addDays(midKey68(),-1)");tm=J(pg,"addDays(midKey68(),1)")
    bl={b[2]:b for b in blocks(pg) if b[2]}
    ok(len(bl)>=2,f'[{W}] 시나리오 블록이 시간표에 있음',list(bl))
    # 내일(또는 보이는 마지막) 블록 → 우클릭 → 안/못 함: 누른 날만 사라짐
    key=td if td in bl else list(bl)[-1]
    x,y=bl[key][0],bl[key][1]
    pg.mouse.click(x,y,button='right');pg.wait_for_timeout(400)
    txt=J(pg,"document.getElementById('m61')?document.getElementById('m61').innerText:''")
    ok('안/못 함' in txt and '오늘은 건너뛰기' not in txt,f'[{W}] 메뉴가 누른 블록 날짜의 안/못 함으로',txt.replace('\n',' | ')[:160])
    vis=J(pg,"[...document.querySelectorAll('#m61 > button')].filter(b=>b.offsetParent).map(b=>b.textContent.replace(/\\s+/g,' ').trim())")
    ok(any('묶음에 넣기' in v for v in vis) and any('복사해서 새로' in v for v in vis) and not any('끝내기' in v for v in vis) and any('막힐 때' in v for v in vis) and any('더 보기' in v for v in vis) and len(vis)<=10,f'[{W}] 메뉴 정리: 끝내기 없음·묶음·복사 첫 화면·막힐 때·더 보기',vis)
    pg.click('#m61 [data-sub198="stuck"]');pg.wait_for_timeout(200)
    ok(J(pg,"[...document.querySelectorAll('#m61 [data-g198=\"stuck\"]')].every(b=>b.offsetParent)&&document.querySelectorAll('#m61 [data-g198=\"stuck\"]').length>=2"),f'[{W}] 막힐 때를 누르면 안 항목이 펼쳐짐')
    pg.click('#m61 [data-sub198="more"]');pg.wait_for_timeout(200)
    ok(J(pg,"[...document.querySelectorAll('#m61 [data-g198=\"more\"]')].some(b=>/루틴|일퀘|관리/.test(b.textContent)&&b.offsetParent)"),f'[{W}] 더 보기에 일퀘·관리·루틴 항목')
    pg.click('#m61 >> text=안/못 함');pg.wait_for_timeout(600)
    s=json.loads(sl(pg))
    ok(key not in s and yd in s and tm in s,f'[{W}] 누른 날({key}) 자리만 사라지고 다른 날 자리는 그대로',s)
    ok(not J(pg,"TASKS[__sid].skull"),f'[{W}] ☠ 안 셈')
    # 되돌리기
    pg.evaluate("document.querySelector('#toast button').click()");pg.wait_for_timeout(500)
    ok(key in json.loads(sl(pg)),f'[{W}] 알림 되돌리기로 자리 복구',sl(pg))
    # 미루기: 누른 날 자리를 다른 날로 옮김
    bl={b[2]:b for b in blocks(pg) if b[2]}
    x,y=bl[key][0],bl[key][1]
    pg.mouse.click(x,y,button='right');pg.wait_for_timeout(400)
    ok('자리 미루기' in J(pg,"document.getElementById('m61').innerText"),f'[{W}] 미루기 항목 이름')
    pg.click('#m61 >> text=자리 미루기');pg.wait_for_timeout(500)
    J(pg,"(()=>{const i=document.getElementById('dm130');i.value=addDays(midKey68(),3);document.querySelector('#m61 .dm130 [data-m61]').click()})()");pg.wait_for_timeout(600)
    d3=J(pg,"addDays(midKey68(),3)");s=json.loads(sl(pg))
    ok(key not in s and s.get(d3)=='15:00' and yd in s,f'[{W}] 미루면 그 날 자리가 고른 날로(시각 그대로)',s)
    # 날 창 단추
    J(pg,"daySheet120(__sid,addDays(midKey68(),-1))");pg.wait_for_timeout(500)
    ok(J(pg,"!!document.querySelector('[data-d120=\"rm\"]')&&/안\\/못 함/.test(document.querySelector('[data-d120=\"rm\"]').textContent)&&!!document.querySelector('[data-mv198]')"),f'[{W}] 날 창에 안/못 함·미루기 단추')
    pg.click('[data-d120="rm"]');pg.wait_for_timeout(500)
    ok(yd not in json.loads(sl(pg)),f'[{W}] 날 창 안/못 함으로 그 날 자리 사라짐')
def run_rt(pg,W):
    J(pg,"""(()=>{const td=midKey68();Object.values(TASKS).filter(t=>t.rid&&!t.rstep).forEach((t,i)=>{if(i<2){t.due=td;t.time=i?'21:00':'18:00';saveTask(t)}});
      const o=newTask({title:'구직 공고 확인'});o.due=td;saveTask(o);location.hash='tasks';render()})()""");pg.wait_for_timeout(1200)
    r=J(pg,"""(()=>({chips:[...document.querySelectorAll('#tList .r198 .c76c')].length,rows:[...document.querySelectorAll('#tList .trow[data-task]')].filter(r=>TASKS[r.dataset.task]&&TASKS[r.dataset.task].rid).length,
      lbl:(document.querySelector('#tList .r198')||{}).innerText||'',normal:[...document.querySelectorAll('#tList .trow[data-task]')].map(r=>r.innerText.slice(0,10))}))()""")
    ok(r['chips']==2 and r['rows']==0,f'[{W}] 할 일 오늘: 루틴이 줄에서 빠지고 칩 2개',r)
    ok(len(r['normal'])>=1,f'[{W}] 일반 할 일 줄은 남음',r['normal'])
    J(pg,"location.hash='home'");pg.wait_for_timeout(1000)
    r=J(pg,"""(()=>({chips:[...document.querySelectorAll('#htList .r198 .c76c')].length,rows:[...document.querySelectorAll('#htList .trow[data-task]')].filter(r=>TASKS[r.dataset.task]&&TASKS[r.dataset.task].rid).length}))()""")
    ok(r['chips']==2 and r['rows']==0,f'[{W}] 홈 오늘 칸도 루틴 칩',r)
    J(pg,"document.querySelector('#htList [data-ctask]')&&document.querySelector('#htList .r198 [data-ctask]').click()");pg.wait_for_timeout(600)
    ok(J(pg,"!$('sheet').hidden"),f'[{W}] 칩 이름을 누르면 할 일 상세가 열림')
    J(pg,"closeSheet()")
    J(pg,"document.querySelector('#htList .r198 [data-rt198]').click()");pg.wait_for_timeout(700)
    ok(J(pg,"!!(window.RUN||document.getElementById('hunt')&&!document.getElementById('hunt').hidden)"),f'[{W}] ○를 누르면 루틴 시작')
def run_fx(pg,W):
    J(pg,"""(()=>{window.__fx=fixId122();C.ui.cal=C.ui.cal||{};C.ui.cal.mode='week';location.hash='calendar';render();})()""");pg.wait_for_timeout(900)
    J(pg,"calAddDay(midKey68())");pg.wait_for_timeout(700)
    J(pg,"""(()=>{const i=document.getElementById('cal58Add');i.value='치과';calAdd132(false)})()""");pg.wait_for_timeout(500)
    r=J(pg,"(()=>{const t=Object.values(TASKS).find(x=>x.title==='치과');return t&&t.list})()")
    ok(r==J(pg,"__fx"),f'[{W}] 캘린더에서 추가하면 Fixed 목록',r)
    J(pg,"calAddDay(midKey68())");pg.wait_for_timeout(500)
    J(pg,"""(()=>{const i=document.getElementById('cal58Add');i.value='메모 ^기본함';calAdd132(false)})()""");pg.wait_for_timeout(500)
    r=J(pg,"(()=>{const t=Object.values(TASKS).find(x=>x.title==='메모');return t&&t.list})()")
    ok(r!=J(pg,"__fx"),f'[{W}] ^목록을 적으면 그 목록이 우선',r)
    J(pg,"(()=>{const t=addTaskFrom('홈에서 추가');window.__ht=t.list})()")
    ok(J(pg,"__ht")!=J(pg,"__fx"),f'[{W}] 홈·할 일 화면 추가는 그대로 기본 목록',J(pg,"__ht"))
with sync_playwright() as pw:
    for W,H in [(1400,900),(390,844)]:
        for fn in ([run_slots,run_rt,run_fx] if W>500 else [run_rt,run_fx]):
            b,pg=run(pw,W,H)
            try:fn(pg,'PC' if W>500 else '폰')
            except Exception as e:ok(False,f'{fn.__name__} 예외',repr(e)[:300])
            b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
    print('FAILS',len(FAILS),FAILS)
sys.exit(1 if FAILS else 0)
