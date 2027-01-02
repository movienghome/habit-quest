"""v13.261 — 할 일 상세: Shift+Enter로 열면 메모에 커서, Tab → 체크리스트 입력"""
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
  for vp in [(390,844),(1280,900)]:
    b,pg=run(pw,W=vp[0],H=vp[1])
    tag='폰' if vp[0]<600 else 'PC'
    pg.evaluate("()=>{location.hash='tasks'}");pg.wait_for_timeout(700)
    sel='form.tadd input:visible'
    ok(pg.locator(sel).count()>0,tag+' 추가 칸 있음')
    pg.locator(sel).first.click();pg.keyboard.type('어항 레이아웃385');pg.keyboard.press('Shift+Enter');pg.wait_for_timeout(600)
    ok(pg.evaluate("()=>!!document.getElementById('tsTitle')"),tag+' 상세 열림')
    ok(pg.evaluate("()=>document.activeElement&&document.activeElement.id")=='lv168',tag+' 커서가 메모',pg.evaluate("()=>document.activeElement&&(document.activeElement.id||document.activeElement.tagName)"))
    pg.keyboard.type('메모입니다');pg.keyboard.press('Tab');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>document.activeElement&&document.activeElement.id")=='tsSubNew',tag+' Tab → 체크리스트 입력')
    pg.keyboard.type('첫 항목');pg.keyboard.press('Enter');pg.wait_for_timeout(300)
    r=pg.evaluate("()=>{const t=Object.values(TASKS).find(x=>x.title==='어항 레이아웃385');return {note:t&&t.note,subs:t&&(t.subs||[]).map(s=>s.t),f:document.activeElement.id}}")
    ok(r['note']=='메모입니다' and r['subs']==['첫 항목'],tag+' 메모·항목 저장',r)
    ok(r['f']=='tsSubNew',tag+' Enter 뒤에도 입력칸에 커서',r)
    pg.keyboard.press('Escape');pg.wait_for_timeout(300)
    pg.evaluate("()=>{closeSheet&&closeSheet()}");pg.wait_for_timeout(300)
    pg.locator(sel).first.click();pg.keyboard.press('Shift+Enter');pg.wait_for_timeout(700)
    ok(pg.evaluate("()=>document.activeElement&&document.activeElement.id")=='tsTitle',tag+' 제목 없이 Shift+Enter는 제목 선택 그대로')
    bad=[e for e in errs if 'favicon' not in e];ok(not bad,tag+' 오류 없음',bad[:3])
    b.close()
print('FAILS',len(F),F)
