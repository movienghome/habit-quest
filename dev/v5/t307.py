"""v13.179 — 식사 메뉴 중량 ×50g · 메뉴별 통계 중량"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SEED="""()=>{C.dayStart=0;const k=dateKey(),c=ml80cfg();c.on=1;c.l.t='00:01';c.l.m=1439;C.mc190=null;return k}"""
MK="""(m)=>{const k=dateKey(),c=ml80cfg();c.on=1;setMenu80(k,'d',m);let t=TASKS['ml80_'+k+'_d'];
 if(!t){t=newTask({title:title80('d',k),due:k,time:'18:30',dur:50});t.id='ml80_'+k+'_d';t.ml80=1;t.ms80='d';t.md80=k;t.mt80='18:30';t.dupok65=1;saveTask(t)}else{t.title=title80('d',k);saveTask(t)}
 delete (C.ms190||{})[k+'_d'];render();mealItem80(TASKS['ml80_'+k+'_d']);return k}"""
STAT="""()=>{const k=dateKey();for(let i=0;i<20;i++){const d=dayOf(addDays(k,-i));d.ml190=[{id:'a'+i,m:'d',t:'19:10',g:[],mn:i%2?'푸실리 ×50g / 두유':'푸실리 ×80g'}];if(i%3===0)d.ml190.push({id:'b'+i,m:'b',t:'08:00',g:[],mn:'푸실리'})}
 location.hash='body';setTimeout(render,300)}"""
MN="()=>menuOf80(dateKey(),'d')"
with sync_playwright() as pw:
  for W,H,tag in((390,844,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    ok(pg.evaluate("()=>[qb190('푸실리 ×50g'),qg190('푸실리 ×50g'),qn190('푸실리 ×50g'),qb190('라면 ×2'),qg190('라면 ×2'),qg190('쌀 ×12.5G')].join('|')")=='푸실리|50|1|라면|0|12.5',tag+' 파싱')
    pg.evaluate("()=>{location.hash='home'}");pg.wait_for_timeout(400);pg.evaluate(SEED)
    pg.evaluate(MK,'푸실리 / 두유');pg.wait_for_timeout(500)
    pg.click('#sheetC .pk190 .c[data-pkv="푸실리"] .nm');pg.wait_for_timeout(200)
    pg.click('#sheetC .pk190 [data-qu]');pg.wait_for_timeout(250)
    ok('푸실리 ×100g' in pg.evaluate(MN),tag+' 개→g 바꾸면 100g',pg.evaluate(MN))
    pg.click('#sheetC .pk190 [data-qm]');pg.wait_for_timeout(200)
    ok('푸실리 ×90g' in pg.evaluate(MN),tag+' − 10g',pg.evaluate(MN))
    pg.fill('#sheetC .pk190 [data-gi]','50');pg.keyboard.press('Enter');pg.wait_for_timeout(300)
    ok('푸실리 ×50g' in pg.evaluate(MN),tag+' 직접 입력 50g',pg.evaluate(MN))
    ok(pg.evaluate("()=>!!document.querySelector('#sheetC .pk190 .st190 [data-gi]')"),tag+' 입력 후에도 칸 열려 있음')
    pg.click('#sheetC .pk190 [data-qd]');pg.wait_for_timeout(200)
    ok('×50g' in pg.evaluate("()=>document.querySelector('#sheetC .pk190 .c .qx').innerText"),tag+' ✓ 후 칩 `푸실리 ×50g`')
    if os.environ.get('SHOT'):pg.screenshot(path=os.environ['SHOT']+'-chip-%s.png'%tag)
    pg.click('#sheetC .pk190 .c[data-pkv^="푸실리"] .nm');pg.wait_for_timeout(150)
    pg.click('#sheetC .pk190 [data-qu]');pg.wait_for_timeout(200)
    ok('푸실리 ×' not in pg.evaluate(MN) and '푸실리' in pg.evaluate(MN),tag+' g→개 바꾸면 글자 없음',pg.evaluate(MN))
    pg.click('#sheetC .pk190 [data-qp]');pg.wait_for_timeout(200)
    ok('푸실리 ×2' in pg.evaluate(MN),tag+' 개수 ＋ 그대로',pg.evaluate(MN))
    # 통계
    pg.keyboard.press('Escape');closepops(pg)
    pg.evaluate("()=>{location.hash='tasks'}");pg.wait_for_timeout(800)
    pg.evaluate(STAT);pg.wait_for_timeout(1200)
    t=pg.evaluate("()=>document.getElementById('mn238').innerText")
    ok('푸실리' in t and '푸실리 ×' not in t and '두유' in t,tag+' 이름은 중량 뺀 한 줄',t[:120])
    pg.click('#mn238 [data-mn238="푸실리"]');pg.wait_for_timeout(300)
    d=pg.evaluate("()=>(document.querySelector('#mn238 .dt238')||{}).innerText||''")
    ok('평균' in d and '주마다 먹은 양' in d,tag+' 중량 평균·주별 양',d[:200])
    if os.environ.get('SHOT'):pg.screenshot(path=os.environ['SHOT']+'-stat-%s.png'%tag)
    er=[x for x in errs if 'favicon' not in x];ok(not er,tag+' 오류 없음',er[:3]);b.close()
print('FAILS',len(F),F)
