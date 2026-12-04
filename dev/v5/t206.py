"""v13.63 — 나쁜 날 '가 + 나'(w176 badDay·skip176·연쇄 건너뜀) · 용기 점수는 영역 막대로만(w175 parts175·HP 설정 창)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    for w in (1400,390):
        b,pg=run(pw,w,900);closepops(pg);errs.clear()
        pg.evaluate("""()=>{C.ak101=Object.assign({},C.ak101,{body:'c',mind:'c',life:'k'});C.f5mig148=1;
          if(!C.areas.some(a=>a.id==='mind'))C.areas.push({id:'mind',name:'마음'});if(!C.areas.some(a=>a.id==='life'))C.areas.push({id:'life',name:'생활'});
          C.f6from175=gk76();delete C.f6off175;C.bd176from=addDays(gk76(),-30);delete C.bd176off;C.bd176thr=10;save('config');
          window.__set=(k,es)=>{DAYS[k]=Object.assign(DAYS[k]||{date:k},{date:k,entries:es.map(([t,c])=>({kind:'act',type:t,name:t,cond:c,xp:0,area:'mind'}))})};
          window.__bad=k=>badDay(k)}""")
        T=lambda es:pg.evaluate("(es)=>{const k=addDays(gk76(),-9);__set(k,es);return [badDay(k),skip176(k)]}",es)
        ok(T([['bad',-3],['good',10]])==[False,True],f'[{w}] 작은 ▼(−3) + 좋은 +10 → 흠 있는 날(나쁜 날 아님)')
        ok(T([['bad',-12],['good',30]])==[True,False],f'[{w}] ▼ 합 −12(기준 10 이상)면 순변화 플러스여도 나쁜 날')
        ok(T([['bad',-5],['good',1]])==[True,False],f'[{w}] 순변화 마이너스면 나쁜 날')
        ok(T([['bad',0]])==[True,False],f'[{w}] 컨디션 점수 없는 ▼는 옛 규칙대로 나쁜 날')
        ok(T([['good',5]])==[False,False],f'[{w}] ▼ 없는 날은 나쁜 날도 흠 있는 날도 아님')
        # 연쇄: -1 흠 있는 날은 건너뛰고 -2·-3 나쁜 날 → 연쇄 2
        r=pg.evaluate("""()=>{const t=gk76();__set(addDays(t,-1),[['bad',-3],['good',10]]);__set(addDays(t,-2),[['bad',-12]]);__set(addDays(t,-3),[['bad',-12]]);__set(addDays(t,-4),[['good',3]]);
          const a=C.actions.find(x=>x.type==='bad')||{id:'zz',type:'bad',name:'z',cond:3};return badMult(a,t).chain}""")
        ok(r==2,f'[{w}] 흠 있는 날은 연쇄를 끊지도 늘리지도 않음(연쇄 2)',r)
        # 시작일 앞선 날은 옛 규칙
        pg.evaluate("()=>{C.bd176from=addDays(gk76(),1);save('config')}")
        ok(T([['bad',-3],['good',10]])==[True,False],f'[{w}] 시작일 앞선 날은 옛 규칙(▼ 하나라도 나쁜 날)')
        pg.evaluate("()=>{C.bd176from=addDays(gk76(),-30);C.bd176off=1;save('config')}")
        ok(T([['bad',-3],['good',10]])==[True,False],f'[{w}] 되돌리기(bd176off)면 옛 규칙')
        pg.evaluate("()=>{delete C.bd176off;save('config')}")
        # 용기: 컨디션 영역 밖에 적힌 용기 컨디션은 HP에 안 들어감
        r=pg.evaluate("""()=>{const d=today();applyEntry(d,{kind:'act',type:'good',name:'시작 시험',cond:0,xp:1,area:'mind'});const h0=overallOf(d);
          applyEntry(d,{kind:'act',type:'good',name:'용기 시험',brave:'m',cond:20,xp:2,area:'life'});const h1=overallOf(d);return [h0,h1]}""")
        ok(r[0]==r[1],f'[{w}] 새 규칙: 생활 영역에 적힌 용기 컨디션은 HP에 안 들어감',r)
        r=pg.evaluate("""()=>{const d=today();const h0=overallOf(d);
          applyEntry(d,{kind:'act',type:'good',name:'마음 용기',brave:'m',cond:20,xp:2,area:'mind'});return [h0,overallOf(d)]}""")
        ok(r[1]>r[0],f'[{w}] 마음 영역에 적힌 용기는 마음 막대로 HP에 들어감',r)
        # HP 설정 창
        h=pg.evaluate("""()=>{C.actions.push({id:'bv_t',name:'용기 카드 시험',type:'good',area:'life',xp:3,gold:1,cond:6,brave:'m',opts:[]});return akPanel101()}""")
        ok('data-f176' in h and 'data-bv101' not in h and '용기 카드 시험' in h,f'[{w}] HP 설정 창: 나쁜 날 기준 칸 · 용기 통로 단추 없음 · 안 들어가는 용기 카드 목록')
        ok(not [e for e in errs if 'PAGEERR' in e],f'[{w}] 오류 없음',errs[:2]);b.close()
print('FAILS',len(F),F)
