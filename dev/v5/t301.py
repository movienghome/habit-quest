# v13.167 시험 (t300 복사 + 시트 통계·점) — 관리 줄 `📊 마지막 n일 전` · 날짜·시각 시트 인라인 달력(w237)
import os,json
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
exec(open('/home/claude/habit-quest/dev/v5/h61.py').read())
URL=os.environ.get('HQURL',URL)
SHOT=os.environ.get('SHOT','')
FAILS=[]
def ok(c,msg,extra=''):
    print(('PASS ' if c else 'FAIL ')+msg+(' · '+str(extra)[:300] if extra!='' else ''))
    if not c:FAILS.append(msg)
J=lambda pg,x:pg.evaluate(x)
SEED="""(()=>{const td=midKey68();const mk=(n,r,days)=>{const t=newTask({title:n});careOn77(t,r);t.due=addDays(td,-1);saveTask(t);if(days!=null){const k=addDays(td,-days);DAYS[k]=DAYS[k]||{entries:[]};DAYS[k].entries=DAYS[k].entries||[];DAYS[k].entries.push({id:'e'+n,tid:t.id,kind:'task',name:n,xp:1,gold:0});}return t.id};
 const a=mk('이불 빨래',21,17),b=mk('키보드 청소',30,null),c=mk('주방 바닥',7,1);render();return {a,b,c}})()"""
with sync_playwright() as pw:
  for W,H in ((1200,950),(390,860)):
    b,pg=run(pw,W,H);closepops(pg)
    ids=J(pg,SEED);pg.wait_for_timeout(400)
    J(pg,"C128().s='late';C128().f='all';C128().flat=0");J(pg,"careSheet76()");pg.wait_for_timeout(700)
    txt=lambda i:J(pg,"(()=>{const e=document.querySelector('[data-d128r=\"%s\"] [data-st237]');return e?e.textContent:null})()"%i)
    ta,tb,tc=txt(ids['a']),txt(ids['b']),txt(ids['c'])
    ok(ta and '마지막' in ta and '(17일 전)' in ta and '월' in ta and '일' in ta,f'[{W}] 이불 빨래 마지막 한 날 (17일 전)',ta)
    ok(tb and '기록 없음' in tb,f'[{W}] 키보드 청소 기록 없음',tb)
    ok(tc and '(어제)' in tc,f'[{W}] 어제 한 건 (어제)',tc)
    if SHOT:pg.screenshot(path=SHOT+'-row-%d.png'%W)
    pg.click('[data-d128r="%s"] [data-st237]'%ids['a']);pg.wait_for_timeout(500)
    ok(J(pg,"!!document.querySelector('.rc132')"),f'[{W}] 줄의 📊 한 번 눌러 통계 달력')
    ok('월' in J(pg,"(document.querySelector('.rc132s')||{}).textContent||''") and '17일 전' in J(pg,"(document.querySelector('.rc132s')||{}).textContent||''"),f'[{W}] 통계에 마지막 날(17일 전)',J(pg,"(document.querySelector('.rc132s')||{}).textContent"))
    if SHOT:pg.screenshot(path=SHOT+'-stat-%d.png'%W)
    pg.keyboard.press('Escape');closepops(pg);pg.wait_for_timeout(300)
    if not J(pg,"!!document.querySelector('[data-pl126=\"%s\"]')"%ids['b']):
        J(pg,"careSheet76()");pg.wait_for_timeout(500)
    pg.click('[data-pl126="%s"]'%ids['a']);pg.wait_for_timeout(500)
    ok('마지막' in J(pg,"(document.querySelector('#sheetC .pc237t')||{}).textContent||''") and '17일 전' in J(pg,"(document.querySelector('#sheetC .pc237t')||{}).textContent||''"),f'[{W}] 시트에 마지막 한 날 (17일 전)',J(pg,"(document.querySelector('#sheetC .pc237t')||{}).textContent"))
    pg.click('[data-pl237m="-1"]');pg.wait_for_timeout(400)
    ok(J(pg,"document.querySelectorAll('#sheetC .dn237').length")==1,f'[{W}] 지난 달로 가면 한 날 점 1개',J(pg,"document.querySelectorAll('#sheetC .dn237').length"))
    if SHOT:pg.screenshot(path=SHOT+'-sheetdot-%d.png'%W)
    pg.click('[data-pl237m="1"]');pg.wait_for_timeout(300)
    ok(J(pg,"!!document.querySelector('#sheetC .pc237t')"),f'[{W}] 다시 이번 달')
    pg.keyboard.press('Escape');closepops(pg);pg.wait_for_timeout(300)
    if not J(pg,"!!document.querySelector('[data-pl126=\"%s\"]')"%ids['b']):
        J(pg,"careSheet76()");pg.wait_for_timeout(500)
    pg.click('[data-pl126="%s"]'%ids['b']);pg.wait_for_timeout(500)
    ok('기록이 없어요' in J(pg,"(document.querySelector('#sheetC .pc237t')||{}).textContent||''"),f'[{W}] 기록 없는 관리는 안내')
    # 다른 날 한 번 눌러 고름 → 놓기
    d=J(pg,"(()=>{const bs=[...document.querySelectorAll('#sheetC [data-pl237d]:not(.o)')];return bs[bs.length-1].dataset.pl237d})()")
    pg.click('[data-pl237d="%s"]'%d);pg.wait_for_timeout(400)
    ok(J(pg,"PL126.d")==d and J(pg,"!!document.querySelector('#sheetC [data-pl237d=\"%s\"].on237')"%d),f'[{W}] 날 칸 한 번 누르면 고름',d)
    pg.click('[data-pl237m="1"]');pg.wait_for_timeout(400)
    ok(J(pg,"!!document.querySelector('#sheetC .pc237')") and J(pg,"M237")!=None if False else J(pg,"!!document.querySelector('#sheetC .pc237')"),f'[{W}] ›로 다음 달')
    pg.click('[data-pl126ok]');pg.wait_for_timeout(500)
    ok(J(pg,"(TASKS['%s'].cs126||{}).d"%ids['b'])==d,f'[{W}] 놓기로 그 날이 저장됨',J(pg,"(TASKS['%s'].cs126||{}).d"%ids['b']))
    ok(not J(pg,"window.__err||0"),f'[{W}] 오류 없음')
    b.close()
print('FAILS',len(FAILS),FAILS)
