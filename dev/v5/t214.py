"""v13.68 — 12/4 밤 홈 정리(w184): 용기·경보 칩 · 지금 어때/하면 좋은 것 탭 · 빠른 기록 합치기 · 접힌 칸 요약 · 폰 배치 한 번(C.mig184)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
VIS="(id)=>{const e=document.querySelector('#homeGrid .hblock[data-hid='+id+']');return !!e&&e.offsetParent!==null}"
with sync_playwright() as pw:
  for W,H,tag in((390,844,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    pg.evaluate("()=>{location.hash='home';render()}");pg.wait_for_timeout(900)
    m=pg.evaluate("()=>({m:!!C.mig184,h1:(C.ui.home1||[]).map(x=>x[0]+(x[1]?'':'-')),col:C.ui.collapsed,h:(C.ui.home||[]).map(x=>x[0])})")
    ok(m['m'],tag+' 이주 C.mig184 한 번',m)
    ok([x for x in m['h1'] if x in('profile','battle','quests','today','dopa','pin141','todaylog','meal141','gacha','jars')][:6]==['profile','battle','quests','today','dopa','pin141'],tag+' 폰 배치 순서 앞쪽',m['h1'])
    ok('tip-' in m['h1'],tag+' 폰 배치에서 팁 숨김')
    ok(all(m['col'].get(k) for k in('meal141','gacha','jars')),tag+' 식사·뽑기·유리병 접힘')
    if tag=='폰':
      order=pg.evaluate("()=>[...document.querySelectorAll('#homeGrid>.hblock')].filter(e=>e.offsetParent).map(e=>e.dataset.hid)")
      ok('quests' not in order and 'gacha' not in order and 'jars' not in order and order.index('today')<order.index('dopa')<order.index('pin141')<order.index('todaylog')<order.index('meal141'),tag+' 화면 순서(v13.83: 일퀘는 오늘 칩으로 합침 · 뽑기·유리병 숨김)',order)
    # ① 용기 칩
    ok(not pg.evaluate(VIS,'brave'),tag+' ① 용기 큰 띠 숨김')
    ok(pg.evaluate("()=>!!document.querySelector('.hblock[data-hid=battle] .ptitle .bv184')"),tag+' ① 전투 제목 옆 ⚡ 용기 칩')
    pg.click('.bv184');pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>location.hash")=='#log',tag+' ① 칩 누르면 기록하기 용기 칸으로(옛 띠와 같은 goBrave)')
    pg.evaluate("()=>{location.hash='home';render()}");pg.wait_for_timeout(700)
    # ② 경보
    al=pg.evaluate("()=>document.getElementById('alerts').textContent")
    if '특별한 경보가 없어요' in al:
      ok(not pg.evaluate(VIS,'alerts') and pg.evaluate("()=>!!document.querySelector('.bc184 .ok184')"),tag+' ② 빈 경보판 → ✓ 경보 없음 칩')
    pg.evaluate("()=>{document.getElementById('alerts').innerHTML='<li class=\"warn\"><span class=\"ic\">⚠</span><span>시험 경보</span></li>';deco184()}")
    ok(pg.evaluate(VIS,'alerts') and not pg.evaluate("()=>!!document.querySelector('.bc184 .ok184')"),tag+' ② 경보가 있으면 칸이 보이고 칩 없음')
    pg.evaluate("()=>render()");pg.wait_for_timeout(400)
    # ③ 탭
    ok(pg.evaluate(VIS,'dopa') and not pg.evaluate(VIS,'sugg'),tag+' ③ 처음엔 지금 어때? 탭')
    pg.click('.hblock[data-hid=dopa] [data-tab184=s]');pg.wait_for_timeout(300)
    ok(not pg.evaluate(VIS,'dopa') and pg.evaluate(VIS,'sugg'),tag+' ③ 하면 좋은 것 탭으로 바뀜')
    ok(pg.evaluate("()=>document.querySelector('.hblock[data-hid=sugg] [data-tab184=s]').getAttribute('aria-selected')")=='true',tag+' ③ 고른 탭 표시')
    pg.evaluate("()=>render()");pg.wait_for_timeout(400)
    ok(pg.evaluate(VIS,'sugg'),tag+' ③ 다시 그려도 탭 유지')
    pg.click('.hblock[data-hid=sugg] [data-tab184=d]');pg.wait_for_timeout(300)
    ok(pg.evaluate(VIS,'dopa'),tag+' ③ 되돌아옴')
    ok(pg.evaluate("()=>document.querySelectorAll('.hblock[data-hid=dopa] .tb184').length")==1,tag+' ③ 탭 줄 하나뿐')
    # ④ 빠른 기록 합치기
    ok(not pg.evaluate(VIS,'quick'),tag+' ④ 빠른 기록·할 일 칸 숨김')
    ok(pg.evaluate("()=>!!document.querySelector('.hblock[data-hid=pin141] #qk184 #quickForm')"),tag+' ④ 📌 빠른 기록 안 ✎ 직접 적기에 입력 줄')
    pg.click('#qk184 > summary');pg.wait_for_timeout(200)
    n0=pg.evaluate("()=>today().entries.length")
    pg.fill('#qName','시험 직접 기록 213');pg.press('#qName','Enter');pg.wait_for_timeout(700);closepops(pg)
    n1=pg.evaluate("()=>today().entries.length")
    ok(n1==n0+1,tag+' ④ 옮긴 입력 줄로 기록됨',(n0,n1))
    pg.evaluate("()=>render()");pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>document.querySelectorAll('#quickForm').length==1&&document.querySelectorAll('#qk184').length==1"),tag+' ④ 다시 그려도 하나뿐')
    # ⑤ 요약
    s=pg.evaluate("()=>[...document.querySelectorAll('.sm184')].map(x=>x.closest('.hblock').dataset.hid+':'+x.textContent)")
    ok(len(s)>=3 and all(len(x.split(':',1)[1])>0 for x in s),tag+' ⑤ 접힌 칸 요약',s)
    pg.click('.hblock[data-hid=meal141] .ptitle h2');pg.wait_for_timeout(400)
    ok(pg.evaluate("()=>!document.querySelector('.hblock[data-hid=meal141]').classList.contains('collapsed')&&!document.querySelector('.hblock[data-hid=meal141] .sm184')"),tag+' ⑤ 제목 누르면 펼침·요약 사라짐')
    pg.click('.hblock[data-hid=meal141] .colbtn');pg.wait_for_timeout(300)
    # 홈 배치 편집
    pg.evaluate("()=>homeEditOn(true)");pg.wait_for_timeout(400)
    ok(pg.evaluate("()=>document.querySelectorAll('#homeGrid .x184').length")==0,tag+' 홈 배치 편집 중엔 칸이 다 보임')
    pg.evaluate("()=>homeEditOn(false)");pg.wait_for_timeout(400)
    # 숨긴 칸은 합치지 않음
    pg.evaluate("()=>{const a=(homeTwo()?C.ui.home:C.ui.home1);a.find(x=>x[0]==='pin141')[1]=0;save('config');applyHome()}");pg.wait_for_timeout(300)
    ok(pg.evaluate(VIS,'quick') and pg.evaluate("()=>!!document.querySelector('.hblock[data-hid=quick] #quickForm')"),tag+' ④ 📌 칸을 숨기면 입력 줄이 제자리로')
    # 다시 불러도 이주 안 함
    pg.evaluate("()=>{C.ui.home1=[['jars',1,'L'],...C.ui.home1.filter(x=>x[0]!=='jars')];render()}");pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>C.ui.home1[0][0]")=='jars',tag+' 이주는 한 번뿐(사용자 배치 존중)')
    ok(pg.evaluate("()=>document.documentElement.scrollWidth<=innerWidth+2"),tag+' 가로로 안 넘침')
    e=[x for x in errs if 'favicon' not in x];ok(not e,tag+' 콘솔 오류 없음',e[:3])
    b.close()
print('FAILS',len(F),F)
