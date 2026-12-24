# v13.242 폰 캘린더 머리줄 — 모든 스킨(13개)에서 한 줄(구름 인디고만 보기 단추 줄이 따로 둘째 줄), 가로 안 넘침, PC 머리줄 그대로
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+(' · '+str(x) if x is not None else ''));(None if c else F.append(m))
J=lambda pg,x:pg.evaluate(x)
M="""()=>{const bar=document.querySelector('#calPane .calbar2');const v=[...bar.children].filter(e=>e.offsetParent&&e.getBoundingClientRect().width>0&&e.tagName!=='SPAN'||e.id==='calModes'&&e.offsetParent);
 const r=e=>e.getBoundingClientRect();const tops=[...new Set(v.map(e=>Math.round(r(e).top+r(e).height/2)))];
 const rows=[];v.forEach(e=>{const c=r(e).top+r(e).height/2;let k=rows.find(x=>Math.abs(x.c-c)<10);if(!k)rows.push(k={c,ids:[]});k.ids.push(e.id||e.className.split(' ').pop()||e.textContent.trim())});
 const t=document.getElementById('calTitle');
 return {rows:rows.map(x=>x.ids.join(',')),n:rows.length,right:Math.round(Math.max(...v.map(e=>r(e).right))),sw:document.documentElement.scrollWidth,title:t.textContent,tw:Math.round(t.scrollWidth-t.clientWidth),
   deck:getComputedStyle(document.querySelector('.deck127b small')||document.body).display}}"""
for W,H in((390,844),(360,780)):
  with sync_playwright() as pw:
    b,pg=run(pw,W,H);pg.wait_for_timeout(500);closepops(pg)
    J(pg,"()=>{location.hash='#cal'}");pg.wait_for_timeout(700)
    for s in J(pg,"()=>SKINS.map(x=>x[0])"):
      for th in(('light','dark') if s in('forest','paper','cloud') else ('light',)):
        J(pg,f"()=>{{C.ui.skin='{s}';C.ui.theme='{th}';save('config');if(typeof applySkin==='function')applySkin();render()}}");pg.wait_for_timeout(350)
        r=J(pg,M);sk=J(pg,"()=>document.documentElement.dataset.skin")
        want=2 if s=='cloud' else 1
        ok(sk==s and r['n']==want and r['right']<=W and r['sw']<=W and r['tw']<=0,f'[{W}] {s}/{th} 머리줄 {want}줄·안 넘침·제목 안 잘림',r)
    e=[x for x in errs if not any(n in x for n in('favicon','Failed to load','net::ERR','gstatic','ServiceWorker'))]
    ok(not e,f'[{W}] 오류 없음',e[:2] or None);errs.clear();b.close()
with sync_playwright() as pw:
  b,pg=run(pw,1400,900);pg.wait_for_timeout(500);closepops(pg)
  J(pg,"()=>{C.ui.skin='forest';save('config');render();location.hash='#cal'}");pg.wait_for_timeout(700)
  r=J(pg,"()=>[document.body.classList.contains('cal62'),getComputedStyle(document.querySelector('.deck127b small')||document.body).display,Math.round(document.getElementById('calTitle').getBoundingClientRect().width)]")
  ok(r[0]==False and r[1]!='none',f'[PC] 폰 규칙 안 걸림(관리 글자 보임)',r);b.close()
print('FAILS',len(F),F)
