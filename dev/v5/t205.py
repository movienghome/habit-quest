"""v13.62 — HP = 몸·마음 막대 평균(w175) · 설명 창 계산식 · 지난 날은 옛 규칙 · 카드 편집 🔋 칸 가림"""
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
          C.f6from175=gk76();delete C.f6off175;save('config');
          const d=today();applyEntry(d,{kind:'act',type:'good',name:'몸 시험',cond:26,xp:1,area:'body'});applyEntry(d,{kind:'act',type:'good',name:'마음 시험',cond:30,xp:1,area:'mind'});
          location.hash='home';render()}""");pg.wait_for_timeout(900)
        r=pg.evaluate("()=>{const d=today(),av=areaValues(d),cs=C.areas.filter(a=>akOf101(a.id)==='c');return {hp:overallOf(d),body:av.body,mind:av.mind,n:cs.length,names:cs.map(a=>a.id)}}")
        mx=max(r['body'],r['mind']);avg=round((r['body']+r['mind'])/2) if r['n']==2 else None
        ok(r['hp']<=mx and (avg is None or abs(r['hp']-avg)<=1),f'[{w}] 새 규칙: HP가 막대 평균이고 어느 막대보다 높지 않음',r)
        pg.evaluate("()=>{C.f6off175=1;save('config');render()}");pg.wait_for_timeout(500)
        old=pg.evaluate("()=>overallOf(today())")
        ok(old>=r['hp'],f'[{w}] 되돌리기(f6off175)면 옛 합 규칙(HP가 같거나 더 높음)',[old,r['hp']])
        pg.evaluate("()=>{delete C.f6off175;save('config');render()}");pg.wait_for_timeout(500)
        # 지난 날은 옛 규칙
        pg.evaluate("()=>{C.f6from175=addDays(gk76(),1);save('config')}")
        o2=pg.evaluate("()=>overallOf(today())");ok(o2==old,f'[{w}] 시작일보다 앞선 날은 옛 규칙',[o2,old])
        pg.evaluate("()=>{C.f6from175=gk76();save('config');render()}");pg.wait_for_timeout(500)
        # 설명 창 계산식
        pg.evaluate("()=>{openInfo('hp')}");pg.wait_for_timeout(600)
        eq=pg.evaluate("()=>{const e=document.querySelector('#pop .eq146,#sheet .eq146,.eq146');return e?e.textContent.replace(/\\s+/g,' '):null}")
        ok(eq and '÷' in eq and '＝' in eq and 'HP' in eq,f'[{w}] HP 창 계산식이 `몸 ＋ 마음 ÷ 2 ＝ HP`',eq)
        pg.evaluate("()=>{try{closeInfo()}catch(e){}}")
        # 카드 편집 🔋 칸
        pg.evaluate("""()=>{const mk=(n,area)=>{const a={id:uid(),name:n,type:'good',area,xp:3,gold:1,cond:4,opts:[]};C.actions.push(a);return a.id};window.__a={life:mk('생활 시험','life'),body:mk('몸 카드 시험','body')};save('config');location.hash='edit';render()}""");pg.wait_for_timeout(500)
        for key,vis in (('life',False),('body',True)):
            pg.evaluate(f"()=>openActionEditor(__a.{key})");pg.wait_for_timeout(500)
            shown=pg.evaluate("()=>{const i=document.querySelector('#sheetC input[data-ae=\"cond\"]');return i?(i.closest('label').style.display!=='none'):null}")
            ok(shown==vis,f'[{w}] {key} 카드 편집: 🔋 칸 {"보임" if vis else "가려짐"}',shown)
            pg.evaluate("()=>closeSheet()");pg.wait_for_timeout(300)
        ok(not [e for e in errs if 'PAGEERR' in e],f'[{w}] 오류 없음',errs[:2]);b.close()
print('FAILS',len(F),F)
