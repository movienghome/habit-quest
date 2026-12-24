# v13.243 홈 공간 줄이기 B1·B2·B3·B6·C1 — 접힘 기본값·누르면 펼침/접힘·모든 스킨 같은 배치
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+(' · '+str(x) if x is not None else ''));(None if c else F.append(m))
J=lambda pg,x,a=None:pg.evaluate(x,a) if a is not None else pg.evaluate(x)
H="(h)=>{const e=document.querySelector('.hblock[data-hid='+h+']');return e&&e.offsetParent?Math.round(e.getBoundingClientRect().height):-1}"
SEED="""()=>{C.ui.fx=false;['운동 매일','설거지 매일','시나리오 쓰기 오늘 10시 2시간'].forEach(s=>addTaskFrom(s));
  render();location.hash='#log'}"""
for W,Hh in((390,844),(1400,900)):
  with sync_playwright() as pw:
    b,pg=run(pw,W,Hh);pg.wait_for_timeout(500);closepops(pg)
    J(pg,SEED);pg.wait_for_timeout(800)
    for i in (0,3,6,9):   # 기록 몇 개 → 업적·주간 보스 같은 자동 보너스 줄이 생김
      J(pg,"(i)=>{const el=[...document.querySelectorAll('.chk[data-act]')];el[i]&&el[i].click()}",i);pg.wait_for_timeout(400)
      if pg.is_visible('[data-sheet=ok]'):pg.click('[data-sheet=ok]');pg.wait_for_timeout(300)
      pg.keyboard.press('Escape');pg.wait_for_timeout(200);closepops(pg)
    J(pg,"()=>{location.hash='#home';scrollTo(0,0)}");pg.wait_for_timeout(700);closepops(pg)
    # B1
    r=J(pg,"()=>{const m=document.querySelector('#battleBox .minions');return [m?getComputedStyle(m).display:'-',document.getElementById('btLbl').textContent]}")
    ok(r[0]=='none' and r[1].endswith('▸ 펼치기'),f'[{W}] B1 쫄따구 줄 기본 접힘',r)
    pg.click('#btLbl');pg.wait_for_timeout(200)
    r2=J(pg,"()=>[getComputedStyle(document.querySelector('#battleBox .minions')).display,localStorage.getItem('hq-mo277')]")
    ok(r2[0]!='none' and r2[1]=='1',f'[{W}] B1 머리 누르면 펼침·기억',r2)
    J(pg,"()=>render()");pg.wait_for_timeout(200)
    ok(J(pg,"()=>getComputedStyle(document.querySelector('#battleBox .minions')).display")!='none',f'[{W}] B1 다시 그려도 펼친 채')
    pg.click('#btLbl');pg.wait_for_timeout(200)
    r=J(pg,"()=>{const l=document.getElementById('btLbl');return [Math.round(l.getBoundingClientRect().height),document.documentElement.scrollWidth]}")
    ok(r[0]<=26 and r[1]<=W,f'[{W}] B1 머리 글자 한 줄·가로 안 넘침',r)
    # B2
    if J(pg,"()=>!!document.querySelector('.hblock.tw184')"):
      ok(J(pg,H,'dopa')<80,f'[{W}] B2 지금 어때? 기본은 탭 줄만',J(pg,H,'dopa'))
      pg.click('.hblock[data-hid=dopa] [data-tab184="d"]');pg.wait_for_timeout(300)
      ok(J(pg,H,'dopa')>150,f'[{W}] B2 탭 누르면 펼침',J(pg,H,'dopa'))
      pg.click('.hblock[data-hid=dopa] [data-tab184="d"]');pg.wait_for_timeout(300)
      ok(J(pg,H,'dopa')<80,f'[{W}] B2 같은 탭 다시 누르면 접힘',J(pg,H,'dopa'))
    # B3
    if J(pg,"()=>!!document.querySelector('.hblock[data-hid=pin141] .i277')"):
      v=J(pg,"()=>getComputedStyle(document.getElementById('pin141')).display");ok(v=='none',f'[{W}] B3 빈 빠른 기록 설명 숨김',v)
      pg.click('.i277');pg.wait_for_timeout(200)
      ok(J(pg,"()=>getComputedStyle(document.getElementById('pin141')).display")!='none',f'[{W}] B3 ⓘ 누르면 설명')
    # C1
    r=J(pg,"()=>{const s=document.querySelector('#alerts>li.s277');const w=[...document.querySelectorAll('#alerts>li.warn:not(.s277)')];return [s?s.textContent:'',w.length,w.filter(x=>x.offsetParent).length]}")
    if r[1]>=2:
      ok('방치 경보' in r[0] and r[2]==0,f'[{W}] C1 경보 한 줄 요약·낱개 숨김',r)
      pg.click('#alerts>li.s277 .s277b');pg.wait_for_timeout(200)
      r=J(pg,"()=>[...document.querySelectorAll('#alerts>li.warn:not(.s277)')].filter(x=>x.offsetParent).length")
      ok(r>=2,f'[{W}] C1 누르면 펼침',r)
      J(pg,"()=>render()");pg.wait_for_timeout(200)
      ok(J(pg,"()=>[...document.querySelectorAll('#alerts>li.warn:not(.s277)')].filter(x=>x.offsetParent).length")>=2,f'[{W}] C1 다시 그려도 펼친 채')
    else: ok(False,f'[{W}] C1 시험 데이터에 경보 2개 이상',r)
    # B6
    r=J(pg,"()=>{const g=document.querySelector('#homeLog li.g277');return g?[g.textContent.replace(/\\s+/g,' ').trim(),g.querySelectorAll('.g174l>li').length,g.querySelector('.g174l').hidden]:null}")
    ok(r and '자동 보너스' in r[0] and r[1]>=2 and r[2],f'[{W}] B6 자동 보너스 한 줄로 묶임',r)
    if r:
      pg.click('#homeLog li.g277 .g174h');pg.wait_for_timeout(200)
      ok(J(pg,"()=>!document.querySelector('#homeLog li.g277 .g174l').hidden"),f'[{W}] B6 누르면 펼침')
      J(pg,"()=>render()");pg.wait_for_timeout(300)
      ok(J(pg,"()=>{const l=document.querySelector('#homeLog li.g277 .g174l');return l&&!l.hidden}"),f'[{W}] B6 다시 그려도 펼친 채')
    J(pg,"()=>{location.hash='#log'}");pg.wait_for_timeout(700)
    ok(J(pg,"()=>!!document.querySelector('#log li.g277')"),f'[{W}] B6 기록하기 오늘 한 일도 묶임')
    # 모든 스킨 같은 배치
    if True:   # v13.244: PC도 13개 스킨 같은 접힘
      J(pg,"()=>{location.hash='#home'}");pg.wait_for_timeout(600)
      hs={}
      for s in J(pg,"()=>SKINS.map(x=>x[0])"):
        J(pg,f"()=>{{C.ui.skin='{s}';save('config');if(typeof applySkin==='function')applySkin();render()}}");pg.wait_for_timeout(250)
        hs[s]=J(pg,"()=>['battle','dopa','pin141','alerts'].map(h=>{const e=document.querySelector('.hblock[data-hid='+h+']');return e&&e.offsetParent?(e.className.match(/b277|c277|e277/)||[''])[0]+(document.querySelector('#alerts>li.s277')?'s':''):'-'}).join(',')")
      ok(len(set(hs.values()))==1,f'[{W}] 13개 스킨 모두 같은 접힘',hs)
    e=[x for x in errs if not any(n in x for n in('favicon','Failed to load','net::ERR','gstatic','ServiceWorker'))]
    ok(not e,f'[{W}] 오류 없음',e[:2] or None);errs.clear();b.close()
print('FAILS',len(F),F)
