"""v13.190 — 몸 영역 상세: 합계가 0 아래면 풀이 줄(.fl190)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900);closepops(pg);errs.clear()
        pg.evaluate("""()=>{C.ak101=Object.assign({},C.ak101,{body:'c',mind:'c'});C.f5mig148=1;
          if(!C.areas.some(a=>a.id==='mind'))C.areas.push({id:'mind',name:'마음'});C.f6from175=gk76();delete C.f6off175;save('config');
          const d=today();d.sl102={b:'03:00',w:'06:00',dr:1,ln:1};
          [['술A',-30],['취침',-24],['폰',-26],['샤워',5],['낮잠',3]].forEach(([n,c])=>applyEntry(d,{kind:'act',type:c>0?'good':'bad',name:n,cond:c,xp:1,area:'body'}));
          location.hash='home';render()}""");pg.wait_for_timeout(600)
        t=pg.evaluate("()=>{const x=infoFor('area:body');const e=document.createElement('div');e.innerHTML=x.b;const f=e.querySelector('.fl190');return {f:f?f.textContent.replace(/\\s+/g,' '):null,av:areaValues(today()).body}}")
        ok(t['av']==0,f'[{w}] 몸 0',t['av'])
        ok(t['f'] and '−' in t['f'] and '0 아래' in t['f'],f'[{w}] 0 아래 풀이 줄',t['f'])
        pg.evaluate("""()=>{const d=today();[['덧1',40]].forEach(([n,c])=>applyEntry(d,{kind:'act',type:'good',name:n,cond:c,xp:1,area:'body'}))}""")
        t=pg.evaluate("()=>{const x=infoFor('area:body');const e=document.createElement('div');e.innerHTML=x.b;return {f:!!e.querySelector('.fl190'),av:areaValues(today()).body}}")
        ok(t['av']>0 and not t['f'],f'[{w}] 0 위로 오르면 풀이 줄 없음',t)
        ok(not [e for e in errs if 'PAGEERR' in e],f'[{w}] 오류 없음',errs[:2]);b.close()
print('FAILS',len(F),F)
