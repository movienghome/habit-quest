"""v13.212 시험 — 몸무게 그래프 폭이 나중에 정해져도 제 비율로 다시 그림 · 막대(회색)/7일 평균 구분 · 몸무게 기록 팝업에 7일 평균·주 목표 평균"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SEED="""()=>{const td=dateKey();for(let i=0;i<40;i++){const k=addDays(td,-i);dayOf(k).weight=+(72-i*0.05+((i*7)%5)*0.1).toFixed(1)}
  C.weight.goal=68;save('days');save('config');render()}"""
with sync_playwright() as pw:
    for (W,H,tag) in ((1400,900,'PC'),(390,800,'폰')):
        b,pg=run(pw,W,H)
        pg.evaluate(SEED);pg.evaluate("location.hash='body'");pg.wait_for_timeout(900)
        # 칸이 좁은 채(또는 숨은 채) 그려진 상황 흉내: 폭 고정 → 다시 그림 → 폭 풀기
        r=pg.evaluate("""async()=>{const el=document.getElementById('wChart');el.style.width='310px';el.dataset.cw192='0';renderBody();
          const a=el.querySelector('svg').viewBox.baseVal.width;el.style.width='';await new Promise(r=>setTimeout(r,700));
          const s=el.querySelector('svg'),vb=s.viewBox.baseVal,bb=s.getBoundingClientRect();
          return {a,vb:vb.width,cw:el.clientWidth,ratio:bb.height/bb.width,bh:bb.height}}""")
        ok(r['a']<=320 and abs(r['vb']-max(300,min(1100,r['cw'])))<=12,tag+' 폭이 정해지면 그 폭으로 다시 그림',r)
        ok(r['ratio']<0.8 and r['bh']<=300,tag+' 세로로 안 늘어남',r)
        s=pg.evaluate("""()=>{const el=document.getElementById('wChart');return {bars:el.querySelectorAll('rect[fill=\"var(--muted)\"]').length,line:el.querySelectorAll('path[stroke=\"var(--accent)\"]').length,leg:el.innerText}}""")
        ok(s['bars']>=20 and s['line']>=1 and '회색 막대' in s['leg'] and '굵은 선' in s['leg'],tag+' 막대(회색)·평균 선(굵게) 구분',{k:s[k] for k in('bars','line')})
        # 팝업
        pg.evaluate("window.weighPop257(71.0,dateKey())");pg.wait_for_timeout(200)
        t=pg.inner_text('#wp257')
        ok('7일 평균' in t and '이번 주 목표 평균' in t and ('어제 평균보다' in t),tag+' 팝업에 7일 평균·주 목표',t.replace('\n',' | '))
        pg.screenshot(path=f'/tmp/t336-{tag}.png')
        b.close()
    print('ERRS',[x for x in errs if 'PAGEERR' in x][:5])
print('FAILS',len(F),F)
