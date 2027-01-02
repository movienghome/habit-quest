"""v13.262 — 홈 오늘·내일 칸 📦 묶음 ▾ 펼치기"""
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
with sync_playwright() as pw:
  for vp in [(390,844),(1280,900)]:
    b,pg=run(pw);pg.set_viewport_size({'width':vp[0],'height':vp[1]});tag='폰' if vp[0]<600 else 'PC'
    pid=pg.evaluate("""async()=>{const tm=addDays(dateKey(),1);
      const mk=(n,o)=>{const id='y'+Math.random().toString(36).slice(2,7);TASKS[id]=Object.assign({id,title:n,name:n,status:0,list:'Linbox',due:tm},o);return TASKS[id]};
      const p=mk('묶음머리384',{});['가','나','다','라'].forEach(n=>mk('하위'+n,{parent:p.id,due:n==='라'?addDays(dateKey(),6):tm}));
      location.hash='home';render();HDAY223&&0;ui.hDay223=tm;renderHomeV5();await new Promise(r=>setTimeout(r,500));return p.id}""")
    q="()=>({kids:document.querySelectorAll('#htList .tkids .trow').length,top:[...document.querySelectorAll('#htList > .trow[data-task]')].length,shut:tShut63(TASKS['%s'])})"%pid
    r=pg.evaluate(q);ok(r['kids']==4 and r['top']==1,tag+' 내일 칸: 펼침이면 묶인 4개가 머리 밑',r)
    box=pg.locator('#htList [data-x56fold="%s"]'%pid).bounding_box()
    pg.mouse.click(box['x']+box['width']/2,box['y']+box['height']/2);pg.wait_for_timeout(500)
    r=pg.evaluate(q);ok(r['kids']==0 and r['shut'],tag+' ▾ 누르면 접힘',r)
    box=pg.locator('#htList [data-x56fold="%s"]'%pid).bounding_box()
    pg.mouse.click(box['x']+box['width']/2,box['y']+box['height']/2);pg.wait_for_timeout(500)
    r=pg.evaluate(q);ok(r['kids']==4,tag+' 다시 누르면 펼침',r)
    pg.evaluate("""()=>{const p=TASKS['%s'];p.due=dateKey();Object.values(TASKS).filter(k=>k.parent===p.id).forEach(k=>k.due=dateKey());ui.hDay223=null;renderHomeV5()}"""%pid)
    pg.wait_for_timeout(300);r=pg.evaluate(q);ok(r['kids']==4 and r['top']==1,tag+' 오늘 칸도 같음',r)
    bad=[e for e in errs if 'favicon' not in e];ok(not bad,tag+' 오류 없음',bad[:3])
    b.close()
print('FAILS',len(F),F)
