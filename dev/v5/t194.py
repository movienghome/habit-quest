# v13.55: 생활이 '관리 상태'에서 옛 값(컨디션·진척)으로 되돌아가 있으면 홈을 그리기 전에 다시 'k' · 사용자가 칩으로 직접 고른 건 존중
from h61 import *
import json
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+(' · '+str(x) if x is not None else ''));(None if c else F.append(m))
def st(pg):
    return json.loads(pg.evaluate("""()=>{const el=$('areaBars');return JSON.stringify({k:akOf101('life'),bar:!!(el&&el.querySelector('.area.k148')),three:!!(el&&el.classList.contains('k3148')),
      chip:[...(el?el.querySelectorAll('.pc101'):[])].map(x=>x.dataset.aj67),u:C.akU148||null,h:C.heal148||null})}"""))
for W,H in((1400,900),(390,844)):
  with sync_playwright() as pw:
    b,pg=run(pw,W,H);pg.wait_for_timeout(500)
    pg.evaluate("location.hash='#home';render()");pg.wait_for_timeout(400)
    s=st(pg);ok(s['k']=='k' and s['bar'] and s['three'],'처음부터 생활 = 관리 막대(3칸 한 줄)',s);ok(s['h'] is None,'멀쩡하면 자가복구 기록 없음',s['h'])
    # ① 다른 기기가 'c'(컨디션)로 덮어쓴 경우 → 되돌림
    pg.evaluate("()=>{C.ak101=Object.assign({},C.ak101,{life:'c'});render()}");pg.wait_for_timeout(700)
    s=st(pg);ok(s['k']=='k' and s['bar'] and s['three'],"① 'c'로 덮인 생활 → 관리 막대로 되돌림",s);ok(s['h'] and s['h']['n']==1 and s['h']['was']=='c','① 되돌린 기록(was=c)',s['h'])
    ok('life' not in s['chip'],'① 진척 칩에도 안 생김',s['chip'])
    t=pg.evaluate("(document.getElementById('toast')||{}).innerText||''");ok('관리 상태' in t,'① 알림 안내',t[:40])
    # ② 'p'(진척)로 덮인 경우
    pg.evaluate("()=>{C.ak101=Object.assign({},C.ak101,{life:'p'});render()}");pg.wait_for_timeout(500)
    s=st(pg);ok(s['k']=='k' and s['bar'],"② 'p'로 덮인 생활 → 되돌림",s);ok(s['h']['n']==2,'② 횟수 2',s['h'])
    # ③ 키가 아예 없어진 경우(옛 기기가 ak101를 비움)
    pg.evaluate("()=>{const o=Object.assign({},C.ak101);delete o.life;C.ak101=o;render()}");pg.wait_for_timeout(500)
    s=st(pg);ok(s['k']=='k' and s['bar'],'③ 생활 키가 없어져도 되돌림',s)
    # ④ 사용자가 영역 종류 칩으로 직접 컨디션을 고르면 그대로 둠
    pg.evaluate("()=>{const b=document.createElement('button');b.dataset.ak101='life:c';b.type='button';b.style.display='none';document.body.appendChild(b);b.click();b.remove()}");pg.wait_for_timeout(700)
    s=st(pg);ok(s['k']=='c' and not s['bar'] and s['u'] and s['u']['life']=='c','④ 직접 고른 🔋 컨디션은 존중',s)
    n0=s['h']['n'];pg.evaluate("render()");pg.wait_for_timeout(400)
    s=st(pg);ok(s['k']=='c' and s['h']['n']==n0,'④ 다시 그려도 그대로(되돌림 횟수 안 늘어남)',s)
    # ⑤ 직접 고른 값(c)과 다른 값(p)으로 덮이면 → 되돌림
    pg.evaluate("()=>{C.ak101=Object.assign({},C.ak101,{life:'p'});render()}");pg.wait_for_timeout(500)
    s=st(pg);ok(s['k']=='k' and s['bar'],'⑤ 직접 고른 값이 아닌 것으로 덮이면 되돌림',s)
    # ⑥ 직접 🧺 관리를 고른 뒤에도 정상
    pg.evaluate("()=>{const b=document.createElement('button');b.dataset.ak101='life:k';b.type='button';b.style.display='none';document.body.appendChild(b);b.click();b.remove()}");pg.wait_for_timeout(500)
    s=st(pg);ok(s['k']=='k' and s['bar'],'⑥ 🧺 관리 칩 → 관리 막대',s)
    # ⑦ 몸·마음은 안 건드림
    r=json.loads(pg.evaluate("()=>JSON.stringify({b:akOf101('body'),m:akOf101('mind')})"));ok(r['b']=='c' and r['m']=='c','⑦ 몸·마음 컨디션 그대로',r)
    b.close()
print('FAILS',len(F),F)
