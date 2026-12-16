"""v13.192 — 잠 카드 점수 정리(w248) · 몸 영역 창 행동/용기 나눔 · ⚔ 용기 기록 보기"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900);closepops(pg);errs.clear()
        r=pg.evaluate("""()=>{C.ak101=Object.assign({},C.ak101,{body:'c',mind:'c'});C.f5mig148=1;
          if(!C.areas.some(a=>a.id==='mind'))C.areas.push({id:'mind',name:'마음'});C.f6from175=gk76();delete C.f6off175;
          const cl=C.actions.find(a=>a.id==='b2');cl.bt151=1;cl.type='bad';cl.opts=[{id:'s0',name:'1~2시',tp:'bad',cond:50},{id:'s1',name:'2~3시',tp:'bad',cond:30}];
          C.actions=C.actions.filter(a=>!/술|음주/.test(a.name||''));C.actions.push({id:'dr1',name:'술 마심',type:'bad',area:'body',cond:10,gold:0,xp:0});
          delete C.mig248;save('config');
          const ok=run248();const o=cl.opts.map(x=>x.cond);const d=C.actions.find(a=>a.id==='dr1').cond;
          return {ok,o,d,again:run248()}}""")
        ok(r['ok'] and r['o']==[10,6],f'[{w}] 취침 ▼ ×0.2',r)
        ok(r['d']==20 and r['again']==False,f'[{w}] 술 카드 20 · 두 번 안 함',r)
        pg.evaluate("""()=>{const d=today();applyEntry(d,{kind:'act',type:'good',name:'샤워',cond:5,xp:1,area:'body'});
          applyEntry(d,{kind:'courage',type:'good',name:'용기 A',cond:6,xp:5,area:'body',pts:1});
          applyEntry(d,{kind:'act',type:'bad',name:'폰',cond:-10,xp:0,area:'body'});location.hash='home';render()}""");pg.wait_for_timeout(500)
        t=pg.evaluate("()=>{const x=infoFor('area:body');const e=document.createElement('div');e.innerHTML=x.b;return e.textContent.replace(/\\s+/g,' ')+'|'+!!e.querySelector('[data-brv248]')}")
        ok('행동' in t and '⚔ 용기' in t and t.endswith('true'),f'[{w}] 영역 창 행동/용기 나눔+보기 단추',t[:160])
        bl=pg.evaluate("()=>{const x=infoFor('brave');const e=document.createElement('div');e.innerHTML=x.b;return {t:e.querySelector('.bl248')?e.querySelector('.bl248').textContent.replace(/\\s+/g,' '):null,n:e.querySelectorAll('.lt248').length}}")
        ok(bl['t'] and '용기 A' in bl['t'] and bl['n']>=1,f'[{w}] ⚡ 용기 창에 기록 목록',bl)
        pg.evaluate("()=>openInfo('brave')");pg.wait_for_timeout(300)
        ok(pg.evaluate("()=>!!document.querySelector('.bl248')"),f'[{w}] 열린 창에 목록')
        ok(not [e for e in errs if 'PAGEERR' in e],f'[{w}] 오류 없음',errs[:2]);b.close()
print('FAILS',len(F),F)
