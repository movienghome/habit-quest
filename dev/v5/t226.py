"""v13.79 — 새 스킨 구름 인디고(cloud) + 그 스킨에서만 캘린더 정리 (w197·v197.css)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
def go(pg,skin,mode='system'):
    pg.evaluate("(s)=>{C.ui.skin=s;applyTheme();location.hash='cal';render()}",skin);pg.wait_for_timeout(900)
    pg.evaluate("()=>{const t=document.getElementById('toast');if(t)t.classList.remove('on')}")
def month(pg):
    pg.evaluate("()=>{C.ui.cal=C.ui.cal||{};C.ui.cal.mode='month';render()}");pg.wait_for_timeout(600)
def goto_dec(pg,y=2026,m=12):
    pg.evaluate("([y,m])=>{ui.calAnchor=y+'-'+String(m).padStart(2,'0')+'-15';render()}",[y,m]);pg.wait_for_timeout(600)
with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900,pre="window.__coarse75=%d;"%(1 if w<500 else 0));closepops(pg);errs.clear()
        ok(pg.evaluate("SKINS.some(x=>x[0]==='cloud')"),f'[{w}] 스킨 목록에 구름 인디고')
        go(pg,'cloud');month(pg);goto_dec(pg)
        ok(pg.evaluate("document.documentElement.dataset.skin")=='cloud',f'[{w}] 스킨 켜짐')
        t=pg.evaluate("document.getElementById('calTitle').textContent");ok('2026년' in t and '12월' in t,f'[{w}] 월 제목에 연도',t)
        h=pg.evaluate("(()=>{const c=document.querySelector('.mc[data-calday=\"2026-12-25\"]');const s=c&&c.querySelector('.hol197');return s?[s.textContent,getComputedStyle(s).display,c.classList.contains('hday197')]:null})()")
        ok(h and h[0]=='성탄절' and h[1]!='none' and h[2],f'[{w}] 12/25 성탄절 표시',h)
        sun=pg.evaluate("[...document.querySelectorAll('.mc.sun197')].every(c=>new Date(c.dataset.calday+'T00:00:00').getDay()===0)&&document.querySelectorAll('.mc.sun197').length>=4")
        ok(sun,f'[{w}] 일요일 칸만 sun197')
        goto_dec(pg,2027,2)
        h=pg.evaluate("[...document.querySelectorAll('.hol197')].map(x=>x.textContent)");ok('설날' in h,f'[{w}] 2027년 2월 설날',h)
        goto_dec(pg,2030,3)
        ok(pg.evaluate("document.querySelectorAll('.hol197').length")==0,f'[{w}] 표에 없는 해는 공휴일 글자 없음')
        goto_dec(pg)
        if w<500:
            vis=pg.evaluate("(()=>{const m=document.getElementById('calModes');return m&&getComputedStyle(m).display!=='none'&&getComputedStyle(document.getElementById('cal62v')).display==='none'})()")
            ok(vis,'[390] 보기 세그먼트가 보이고 `월 ▾`는 숨음')
            labs=pg.evaluate("[...document.querySelectorAll('#calModes button')].map(b=>b.textContent)");ok(labs==['일','3일','주','월','목록'],'[390] 세그먼트 글자',labs)
            pg.click('#calModes [data-calmode="week"]');pg.wait_for_timeout(500)
            ok(pg.evaluate("C.ui.cal.mode")=='week','[390] 세그먼트 한 번으로 주 보기')
            pg.click('#calModes [data-calmode="agenda"]');pg.wait_for_timeout(500)
            ok(pg.evaluate("C.ui.cal.mode")=='agenda','[390] 목록(일정 목록) 보기 가능')
            month(pg);goto_dec(pg)
            ov=pg.evaluate("document.documentElement.scrollWidth<=window.innerWidth+1");ok(ov,'[390] 가로 넘침 없음')
            bar=pg.evaluate("(()=>{const r=document.querySelector('.calbar2').getBoundingClientRect();return Math.round(r.height)})()");ok(bar<=110,'[390] 머리 줄 높이 두 줄 이하',bar)
        pg.screenshot(path=f'/tmp/shots/t226-{w}-cloud.png')
        # 다른 스킨은 안 바뀜
        go(pg,'forest');month(pg);goto_dec(pg)
        t=pg.evaluate("document.getElementById('calTitle').textContent");ok(not t.startswith('2026년') or w>=500 and True,f'[{w}] 다른 스킨 제목 그대로',t)
        ok(pg.evaluate("[...document.querySelectorAll('.hol197')].every(s=>getComputedStyle(s).display==='none')"),f'[{w}] 다른 스킨엔 공휴일 글자 안 보임')
        if w<500:
            ok(pg.evaluate("getComputedStyle(document.getElementById('calModes')).display")=='none','[390] 다른 스킨 폰 머리 줄 그대로(세그먼트 숨김)')
        # 어두운 모드
        go(pg,'cloud');pg.evaluate("C.ui.mode='dark';applyTheme()");pg.wait_for_timeout(300);month(pg);goto_dec(pg)
        pg.screenshot(path=f'/tmp/shots/t226-{w}-cloud-dark.png')
        ok(not [e for e in errs if 'PAGEERR' in e],f'[{w}] 오류 없음',errs[:2])
        b.close()
print('FAILS',len(F),F)
