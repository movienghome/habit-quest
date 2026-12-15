# v13.158 시험 (v13.178: 새 흐름 화면에 맞춰 V()로 화면 이동) — 운동 기록 3차: 숫자 직접 입력·총 시간 자동·러닝 N·걷기 칸 줄임·구간 드래그·오늘 러닝 요약·날짜 상세 펼침·통계 바로가기·카드 연결 안내(마음 덤)
exec(open('h61.py').read())
URL=os.environ.get('HQURL',URL)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra) if extra!='' else ''))
    if not c:FAILS.append(msg)
def V(pg,v,ty=None):
    pg.evaluate("([v,ty])=>{sheetCtx.v241=v;if(ty)sheetCtx.pty241=ty;sheetCtx.op241=null;__wk231.draw231()}",[v,ty]);pg.wait_for_timeout(100)
def OP(pg,n):
    pg.evaluate("(n)=>{sheetCtx.v241='plan';sheetCtx.op241=sheetCtx.wk.ex.findIndex(x=>x.n===n);__wk231.draw231()}",n);pg.wait_for_timeout(100)
with sync_playwright() as pw:
  for W,H,nm in ((390,800,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg)
    pg.evaluate("""()=>{let a=C.actions.find(x=>x.name==='운동');a.ar2s=[{a:'mind',p:30}];a.opts=a.opts||[];
      const t=newTask({title:'운동',due:dateKey()});t.status=0;t.rep={f:'x',n:3};saveTask(t);window.__ex=t.id;   // 카드에 안 이어진 운동 할 일
      location.hash='home';render()}""")
    pg.wait_for_timeout(500)
    pg.evaluate("()=>{sheetCtx=null;completeTask(TASKS[window.__ex],{})}");pg.wait_for_timeout(400)
    # 카드 연결 안내 + 마음 덤
    ok(pg.evaluate("()=>!document.querySelector('.hint231')&&!!sheetCtx.a")==True,nm+' 이어지지 않은 운동 할 일도 카드에 자동 연결(v13.159)')
    V(pg,'fin')
    ok(pg.evaluate("()=>/마음/.test(document.getElementById('sxPrev').innerText)"),nm+' 미리보기에 마음 덤',pg.evaluate("()=>document.getElementById('sxPrev').innerText.replace(/\\n/g,' ')"))
    # 무게 직접 입력
    V(pg,'pick','s')
    pg.click('[data-w231=exn][data-n=벤치프레스]');pg.wait_for_timeout(100);OP(pg,'벤치프레스')
    pg.fill('[data-sv241=w][data-si="0"]','72.5');pg.fill('[data-sv241=r][data-si="0"]','7');pg.wait_for_timeout(100)
    ok(pg.evaluate("()=>{const s=sheetCtx.wk.ex.find(x=>x.n==='벤치프레스').s[0];return s.w===72.5&&s.r===7}"),nm+' 무게·횟수 키보드로 직접 입력')
    ok(pg.evaluate("()=>/72\\.5×7/.test(document.querySelector('.pc241.op .nm241 small').innerText)"),nm+' 카드 한 줄 요약에 바로 반영')
    # 러닝 구간: 인터벌
    V(pg,'pick','c');pg.click('[data-w231=exn][data-n=러닝]');OP(pg,'러닝');pg.click('[data-w231=sgon]');pg.wait_for_timeout(100)
    pg.fill('[data-iv=n]','3');pg.dispatch_event('[data-iv=n]','change');pg.click('[data-w231=sgmk]');pg.wait_for_timeout(200)
    labs=pg.evaluate("()=>[...document.querySelectorAll('.sg231:not(.hd) .k231')].map(e=>e.innerText.trim())")
    ok(labs==['🏃 러닝 1','🚶 걷기','🏃 러닝 2','🚶 걷기','🏃 러닝 3'],nm+' 러닝 1·2·3 번호 표기',labs)
    ok(pg.evaluate("()=>document.querySelectorAll('.sg231.lite input[data-sg=km]').length")==0 and pg.evaluate("()=>document.querySelectorAll('.sg231.run input[data-sg=km]').length")==3,nm+' 걷기 줄엔 거리·페이스·심박 칸 없음')
    # 총 시간 자동: 4:00 러닝 ×3 + 2:00 걷기 ×2 = 16분
    dur=pg.evaluate("()=>+sheetCtx.wk.dur")
    ok(dur==16 and pg.evaluate("()=>!sheetCtx.wk.dm"),nm+' 총 운동 시간이 구간 합으로 자동',dur)
    # 달림에 거리 → 맨 위 요약
    pg.fill('[data-sg=km][data-i="0"]','0.35');pg.dispatch_event('[data-sg=km][data-i="0"]','change');pg.wait_for_timeout(150)
    ok(pg.evaluate("()=>/0\\.35km/.test(document.getElementById('rsum231').innerText)&&/러닝 3회/.test(document.getElementById('rsum231').innerText)"),nm+' 맨 위 오늘 러닝 요약 갱신',pg.evaluate("()=>document.getElementById('rsum231').innerText.replace(/\\n/g,' ')"))
    ok(pg.evaluate("()=>{const r=document.getElementById('rsum231').getBoundingClientRect(),h=document.querySelector('.vc241').getBoundingClientRect();return r.top<h.top+200}"),nm+' 요약이 종류 칩 근처 위쪽')
    # 직접 시간 고치면 자동 해제 → ↻ 로 되돌림
    V(pg,'fin');pg.click('[data-w231=dur][data-d="5"]');pg.wait_for_timeout(100)
    ok(pg.evaluate("()=>sheetCtx.wk.dm===1&&!!document.querySelector('[data-w231=durauto]')"),nm+' 직접 고치면 ↻ 구간 합으로 표시')
    pg.click('[data-w231=durauto]');pg.wait_for_timeout(100)
    ok(pg.evaluate("()=>+document.getElementById('wk231dur').value")==16,nm+' ↻ 누르면 구간 합 16분')
    # 드래그: 러닝 3을 맨 위로
    OP(pg,'러닝')
    ids=pg.evaluate("()=>sheetCtx.wk.ex.find(x=>x.n==='러닝').seg.map(g=>g.t)")
    pg.evaluate("()=>{const x=sheetCtx.wk.ex.find(x=>x.n==='러닝');x.seg[4].km=0.9;x.seg[0].km=0.1;__wk231.draw231()}");pg.wait_for_timeout(150)
    r1=pg.evaluate("()=>{const rows=document.querySelectorAll('.sgl231 .sg231');const a=rows[4].querySelector('.sgh231').getBoundingClientRect(),b=rows[0].getBoundingClientRect();return [a.x+a.width/2,a.y+a.height/2,b.x+60,b.y+2]}")
    pg.evaluate("()=>document.querySelectorAll('.sgl231 .sg231')[0].scrollIntoView({block:'center'})");pg.wait_for_timeout(150)
    r1=pg.evaluate("()=>{const rows=document.querySelectorAll('.sgl231 .sg231');const a=rows[4].querySelector('.sgh231').getBoundingClientRect(),b=rows[0].getBoundingClientRect();return [a.x+a.width/2,a.y+a.height/2,b.x+60,b.y+2]}")
    drag(pg,(r1[0],r1[1]),(r1[2],r1[3]))
    seg=pg.evaluate("()=>sheetCtx.wk.ex.find(x=>x.n==='러닝').seg.map(g=>g.km)")
    ok(seg[0]==0.9,nm+' 구간 드래그로 순서 바꿈',seg)
    V(pg,'fin');pg.fill('#sxNote','왼쪽 정강이 뻐근');pg.click('[data-sheet=ok]');pg.wait_for_timeout(900)
    # 날짜 상세: 고치기 없이 펼쳐 보임 + 점수에 마음 덤
    pg.evaluate("()=>{location.hash='body';render()}");pg.wait_for_timeout(900)
    pg.evaluate("()=>document.querySelector('#wk231 .d231.td').click()");pg.wait_for_timeout(300)
    t=pg.evaluate("()=>document.getElementById('sheetC').innerText")
    ok('러닝 1' in t and '러닝 3' in t and '걷기' in t,nm+' 날짜 상세에 구간이 펼쳐져 있음')
    ok('72.5×7' in t and '왼쪽 정강이' in t,nm+' 날짜 상세에 세트·메모')
    ok('마음' in t and '덤' in t,nm+' 날짜 상세 점수에 마음 덤')
    pg.screenshot(path=f'/tmp/t293-day-{nm}.png')
    # 통계 바로가기
    pg.evaluate("()=>{closeSheet();location.hash='home';render()}");pg.wait_for_timeout(300)
    pg.evaluate("()=>{sheetCtx=null;const t=newTask({title:'운동',due:dateKey()});t.status=0;t.aid=C.actions.find(x=>x.name==='운동').id;t.rep={f:'x',n:3};saveTask(t);completeTask(t,{})}");pg.wait_for_timeout(400)
    V(pg,'fin');d0=pg.evaluate("()=>+document.getElementById('wk231dur').value")
    pg.click('[data-w231=dur][data-d="10"]');pg.fill('#sxNote','임시 메모');pg.click('[data-w231=stats]');pg.wait_for_timeout(900)
    ok(pg.evaluate("()=>curView()==='body'&&!!document.getElementById('wk231')"),nm+' 📊 누르면 몸 기록 운동 통계로')
    pg.evaluate("()=>{sheetCtx=null;const t=Object.values(TASKS).find(x=>x.title==='운동'&&x.status===0);completeTask(t,{})}");pg.wait_for_timeout(400)
    ok(pg.evaluate("()=>sheetCtx&&sheetCtx.note==='임시 메모'&&sheetCtx.wk.dur==="+str(d0+10)+""),nm+' 다시 열면 쓰던 내용 이어짐',pg.evaluate("()=>sheetCtx&&sheetCtx.wk&&sheetCtx.wk.dur"))
    b.close()
print('ERRS',[e for e in errs if 'PAGEERR' in e][:5])
print('FAILS',len(FAILS),FAILS)
