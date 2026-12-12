# v13.137 시험 — 🍰 충동 창 아낀 돈·나간 돈 칸(w227 stats227) · 요약이 달력 위 · 끝난 카드 돈 굵게 · ✓ 단추 아낄 돈
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
J=lambda pg,s:pg.evaluate(s)
SEED="""(()=>{C.ui.fx=false;const td=gk76();const D=DAYS[td]=DAYS[td]||{date:td,entries:[]};D.imp110=[
 {id:'a1',k:'f',n:'치킨',t:'20:00',s:'p',a:30000},{id:'a2',k:'f',n:'과자',t:'15:00',s:'g',gt:'15:10',a:3000},{id:'a3',k:'f',n:'젤리',t:'16:00',s:'g',gt:'16:10',a:2000},{id:'a4',k:'f',n:'떡볶이',t:'17:00',s:'g',gt:'17:10'},{id:'a5',k:'f',n:'피자',t:'21:00',s:'p'}];save(td);hold110('a1')})()"""
with sync_playwright() as pw:
  for W,H,nm in ((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg)
    J(pg,SEED);pg.wait_for_timeout(400)
    J(pg,"sheet110('f')");pg.wait_for_timeout(300)
    sv=J(pg,"document.querySelector('#imp110L .mo227 .mq227.sv').innerText")
    sp=J(pg,"document.querySelector('#imp110L .mo227 .mq227.sp').innerText")
    ok('아낀 돈' in sv and '3만 원' in sv and '참아서 1번' in sv,nm+' 아낀 돈 칸',sv)
    ok('나간 돈' in sp and '5,000원' in sp and '만 원 미만 2건' in sp and '금액 모름 1건' in sp,nm+' 나간 돈 칸',sp)
    ok('2.5만 원' in J(pg,"document.querySelector('#imp110L .df227').innerText"),nm+' 차이 한 줄')
    ok(J(pg,"getComputedStyle(document.querySelector('.mo227')).display")!='none' and J(pg,"getComputedStyle(document.querySelector('.kb227')).display")=='none',nm+' 요약 접혀도 돈 칸은 보임')
    ok(J(pg,"(()=>{const a=document.querySelector('#imp110L .st227s'),c=document.querySelector('#imp110L .cal169');return !!(a.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_FOLLOWING)})()"),nm+' 요약이 달력보다 위')
    ok('💸' in J(pg,"[...document.querySelectorAll('#imp110L .c224, #imp110L .c227')].map(e=>e.innerText).join('|')"),nm+' 끝난 카드에 💸 금액')
    ok(J(pg,"!!document.querySelector('#imp110L .mx227.sv')"),nm+' 참은 카드에 💰 아낌 굵게')
    J(pg,"IM227.st=1;redraw110()");pg.wait_for_timeout(200)
    ok('그때 상황' not in J(pg,"document.querySelector('.kb227').innerText"),nm+' 상황 기록 없으면 그때 상황 칸 없음')
    sw=J(pg,"document.getElementById('sheetC').scrollWidth-document.getElementById('sheetC').clientWidth")
    ok(sw<=1,nm+' 창이 가로로 넘치지 않음',sw)
    pg.screenshot(path=f'/tmp/t270-{nm}.png')
    ok(errs==[],nm+' 오류 없음',errs[:3]);errs.clear();b.close()
print('FAILS',len(FAILS),FAILS)
