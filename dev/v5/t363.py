# t363 (v13.236): 루틴 입구 통일 — 카드 건너뛰기 하나 · 그만 창 이름 · 목록 줄 프리셋 칩 팝오버
exec(open('h61.py').read())
J=lambda pg,x:pg.evaluate(x)
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
def nt(pg):J(pg,"(()=>{const t=document.getElementById('toast');if(t){t.classList.remove('on');t.style.pointerEvents=''}})()")
with sync_playwright() as pw:
  for W,H in [(1200,800),(390,800)]:
    b,pg=run(pw,W=W,H=H);closepops(pg);nt(pg)
    J(pg,"""(()=>{const r=rtNew61('테스트 아침',[{name:'산책',min:10},{name:'명상',min:5},{name:'세수',min:2}]);setRt60(r,[0,1,2,3,4,5,6]);syncDailies(C);save('config');render();window.__rid=r.id})()""")
    pg.wait_for_timeout(700);nt(pg)
    J(pg,"(()=>{const r=C.routines.find(x=>x.id===window.__rid);sync62(r);ensure117(r);r.ps117.push({id:'w',ic:'🚗',n:'출근',s:r.ps117[0].s.slice(1)});r.ps117.push({id:'z',ic:'🎬',n:'일/일정',s:[],z119:1});save('config');render()})()");pg.wait_for_timeout(500);nt(pg)
    J(pg,"openRt61(window.__rid)");pg.wait_for_timeout(500);nt(pg)
    ok(J(pg,"document.querySelectorAll('#sheetC [data-sk108],#sheetC [data-sk105]').length")==1,f'[{W}] 카드 건너뛰기 단추 하나')
    ok(J(pg,"document.querySelector('#sheetC [data-sk108]').textContent.trim()")=='⏭ 오늘 건너뛰기',f'[{W}] 이름')
    J(pg,"closeSheet()");pg.wait_for_timeout(300)
    J(pg,"startRun({routine:C.routines.find(x=>x.id===window.__rid)})");pg.wait_for_timeout(700)
    pg.click('#hunt button:has-text("그만")');pg.wait_for_timeout(400)
    ok(J(pg,"(document.querySelector('#hunt .q62 [data-sk108]')||{}).textContent")=='⏭ 오늘 건너뛰기',f'[{W}] 그만 창 이름')
    J(pg,"endRun(true)");pg.wait_for_timeout(300)
    J(pg,"location.hash='tasks';C.ui.tasks.sel='all';render()");pg.wait_for_timeout(600);nt(pg)
    sel='[data-pc117^="'+J(pg,'window.__rid')+'"]'
    el=pg.locator(sel).first;el.scroll_into_view_if_needed();el.click();pg.wait_for_timeout(400)
    ok(J(pg,"!!document.querySelector('.pop273')") and J(pg,"!document.querySelector('#sheetC .sit117')"),f'[{W}] 칩 팝오버(시트 아님)')
    ok(J(pg,"document.querySelectorAll('.pop273 [data-pk117]').length")==3,f'[{W}] 칩 3개')
    ok(J(pg,"(()=>{const b=document.querySelector('.pop273').getBoundingClientRect();return b.left>=0&&b.right<=innerWidth&&b.top>=0&&b.bottom<=innerHeight})()"),f'[{W}] 화면 안')
    pg.screenshot(path=f'/tmp/shots/t363-{W}.png')
    pg.locator('.pop273 [data-pk117$="|w"]').click();pg.wait_for_timeout(500)
    ok(J(pg,"!document.querySelector('.pop273')"),f'[{W}] 고르면 닫힘')
    ok(J(pg,"pset117(C.routines.find(x=>x.id===window.__rid),gk76()).id")=='w',f'[{W}] 출근으로 바뀜')
    ok(not [e for e in errs if 'PAGEERR' in e],f'[{W}] 오류 없음',errs[:2])
print('FAILS',len(FAILS),FAILS)
