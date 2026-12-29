"""v13.256 — 간식 칸 메뉴 고르기: 비어 있으면 식전 구역이 기본으로 열림(다른 끼니는 그대로)"""
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
    b,pg=run(pw)
    r=pg.evaluate("""()=>{const o={};const td=midKey68();
      const draw=(s,v)=>{sheetCtx={m188:{k:td,s}};const h=picker190('m188in',v||'');const d=document.createElement('div');d.innerHTML=h;return d};
      let d=draw('s');o.snack=[!!d.querySelector('.sec190.open[data-pks="pre"]'),!!d.querySelector('.pi [data-pki="두유"]')];
      d=draw('l');o.lunch=!!d.querySelector('.sec190.open');
      d=draw('d2','');o.other=!!d.querySelector('.sec190.open');
      d=draw('s','두유');o.filled=!!d.querySelector('.sec190.open[data-pks="pre"]');
      return o}""")
    ok(r['snack'][0] and r['snack'][1],'간식(빈 칸) → 식전 구역 열림+식전 메뉴 칩',r['snack'])
    ok(not r['lunch'],'점심은 그대로(접힘)',r['lunch'])
    ok(not r['other'],'다른 끼니도 그대로',r['other'])
    ok(not r['filled'],'이미 메뉴가 있는 간식은 그대로 접힘',r['filled'])
    bad=[e for e in errs if 'favicon' not in e];ok(not bad,'오류 없음',bad[:3])
    b.close()
print('FAILS',len(F),F)
