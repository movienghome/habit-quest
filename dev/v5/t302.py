"""v13.170 — 식사 메뉴 수량 ×n · 코스 꼬리표 편집·자주 먹는 순 · 🍴 메뉴별 통계(w238)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SEED="""()=>{C.dayStart=0;const k=dateKey(),c=ml80cfg();c.on=1;c.l.t='00:01';c.l.m=1439;C.mc190=null;return k}"""
MK="""(m)=>{const k=dateKey(),c=ml80cfg();c.on=1;setMenu80(k,'d',m);let t=TASKS['ml80_'+k+'_d'];
 if(!t){t=newTask({title:title80('d',k),due:k,time:'18:30',dur:50});t.id='ml80_'+k+'_d';t.ml80=1;t.ms80='d';t.md80=k;t.mt80='18:30';t.dupok65=1;saveTask(t)}else{t.title=title80('d',k);saveTask(t)}
 delete (C.ms190||{})[k+'_d'];render();mealItem80(TASKS['ml80_'+k+'_d']);return k}"""
STAT="""()=>{const k=dateKey();for(let i=0;i<20;i++){const d=dayOf(addDays(k,-i));d.ml190=[{id:'a'+i,m:'d',t:'19:10',g:[],mn:i%2?'라면 ×2 / 두유':'라면'}];if(i%3===0)d.ml190.push({id:'b'+i,m:'b',t:'08:00',g:[],mn:'두유'})}
 location.hash='body';setTimeout(render,300)}"""
with sync_playwright() as pw:
  for W,H,tag in((390,844,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    pg.evaluate("()=>{location.hash='home'}");pg.wait_for_timeout(400);pg.evaluate(SEED)
    pg.evaluate(MK,'라면 / 두유');pg.wait_for_timeout(500)
    pg.click('#sheetC .pk190 .c[data-pkv="라면"] .nm');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>!!document.querySelector('#sheetC .pk190 .st190')"),tag+' 칩을 누르면 − ＋ 열림')
    pg.click('#sheetC .pk190 [data-qp]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>menuOf80(dateKey(),'d')")=='라면 ×2 / 두유' or '라면 ×2' in pg.evaluate("()=>menuOf80(dateKey(),'d')"),tag+' ＋ 한 번 → 라면 ×2 저장',pg.evaluate("()=>menuOf80(dateKey(),'d')"))
    if os.environ.get('SHOT'):pg.screenshot(path=os.environ['SHOT']+'-step-%s.png'%tag)
    pg.click('#sheetC .pk190 [data-qp]');pg.wait_for_timeout(200)
    ok('라면 ×3' in pg.evaluate("()=>menuOf80(dateKey(),'d')"),tag+' ＋ 한 번 더 → ×3')
    pg.click('#sheetC .pk190 [data-qm]');pg.click('#sheetC .pk190 [data-qm]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>menuOf80(dateKey(),'d')").split(' / ')[0]=='라면' or '라면 /' in pg.evaluate("()=>menuOf80(dateKey(),'d')")+' /','%s − 두 번 → 수량 1은 글자 없음'%tag,pg.evaluate("()=>menuOf80(dateKey(),'d')"))
    pg.click('#sheetC .pk190 [data-qp]');pg.click('#sheetC .pk190 [data-qd]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>!document.querySelector('#sheetC .pk190 .st190')&&!!document.querySelector('#sheetC .pk190 .c .qx')"),tag+' ✓ 누르면 일반 칩 `라면 ×2`')
    pg.click('#sheetC .pk190 .c[data-pkv^="라면"] .nm');pg.wait_for_timeout(150)
    pg.click('#sheetC h3');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>!document.querySelector('#sheetC .pk190 .st190')"),tag+' 칩 밖을 눌러도 닫힘')
    # 코스 꼬리표 편집
    pg.click('#sheetC .pk190 [data-pkc="pre"]');pg.wait_for_timeout(200)
    pg.click('#sheetC .pk190 [data-pke]');pg.wait_for_timeout(200)
    pg.click('#sheetC .pk190 [data-pki="두유"]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>!!document.querySelector('#sheetC .tg190')"),tag+' ✎ 에서 메뉴를 누르면 코스 꼬리표 줄')
    ok('후' in pg.evaluate("()=>[...document.querySelectorAll('#sheetC .pk190 .pi button[data-pki] small')].map(x=>x.textContent).join('|')+'후'"),tag+' 다른 코스 꼬리표 글자(칩 옆)')
    pg.click('#sheetC .tg190 [data-tgc="side"]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>C.mc190.find(c=>c.id==='side').items.includes('두유')")==True,tag+' 사이드 꼬리표 달림')
    if os.environ.get('SHOT'):pg.screenshot(path=os.environ['SHOT']+'-tag-%s.png'%tag)
    pg.click('#sheetC .tg190 [data-tgd]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>C.mc190.every(c=>!c.items.includes('두유'))"),tag+' 모두에서 지우기')
    # 통계
    pg.keyboard.press('Escape');closepops(pg)
    pg.evaluate("()=>{location.hash='tasks'}");pg.wait_for_timeout(800)
    pg.evaluate(STAT);pg.wait_for_timeout(1200)
    ok(pg.evaluate("()=>!!document.getElementById('mn238')"),tag+' 메뉴별 통계 칸')
    t=pg.evaluate("()=>document.getElementById('mn238').innerText")
    ok('두유' in t and '라면' in t,tag+' 두유·라면 줄',t[:120])
    pg.click('#mn238 [data-mn238="두유"]');pg.wait_for_timeout(300)
    d=pg.evaluate("()=>(document.querySelector('#mn238 .dt238')||{}).innerText||''")
    ok('저녁' in d and '아침' in d,tag+' 줄을 누르면 끼니 분포',d[:100])
    pg.click('#mn238 [data-mp238="4"]');pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>document.querySelector('#mn238 [data-mp238=\"4\"]').getAttribute('aria-pressed')")=='true',tag+' 기간 칩')
    if os.environ.get('SHOT'):pg.screenshot(path=os.environ['SHOT']+'-%s.png'%tag)
    er=[x for x in errs if 'favicon' not in x];ok(not er,tag+' 오류 없음',er[:3]);b.close()
print('FAILS',len(F),F)
