"""v13.73 — 몸 기록 3단계(w192): 📈 먹기·잠·움직임·몸무게 추세 칸 · 7/30/90 · ▲▼ · 조언 · 몸무게 목표 그 자리 · 옛 종합 기록 이름·숨김"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
def ck(pg,sel):
  closepops(pg);pg.click(sel)
SEED="""()=>{const k=dateKey();const ex=C.actions.find(a=>/운동/.test(a.name)&&a.type==='good');
 for(let i=0;i<70;i++){const d=dayOf(addDays(k,-i)),late=i<30;d.weight=+(90-(70-i)*0.03+(i%3)*0.2).toFixed(1);
  d.sl102=late?{b:(i%2?'00:40':'01:10'),w:'07:10',dr:0,ln:0}:{b:'23:20',w:'07:00',dr:0,ln:0};
  d.food=d.food||{};d.food.veg=late?1:2;if(late&&i%3===0)d.food.ml171b=1;
  if(i%3===0&&ex)d.entries=(d.entries||[]).concat([{id:'x'+i,kind:'act',type:'good',aid:ex.id,name:ex.name,xp:1,gold:0,cond:0,area:ex.area,t:'18:00'}])}
 C.weight.goal=85;location.hash='body';setTimeout(render,300)}"""
with sync_playwright() as pw:
  for W,H,tag in((390,844,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    pg.evaluate(SEED);pg.wait_for_timeout(1200)
    ok(pg.evaluate("()=>!!document.getElementById('tr192')"),tag+' 추세 칸 생김')
    ok(pg.evaluate("()=>{const a=document.getElementById('bg191'),b=document.getElementById('tr192');return !!a&&!!(a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING)&&!!(b.compareDocumentPosition(document.getElementById('wStats'))&Node.DOCUMENT_POSITION_FOLLOWING)}"),tag+' 목표판 밑 · 몸무게 추세 위')
    ok(pg.evaluate("()=>document.querySelectorAll('#tr192 .t192').length")==4,tag+' 먹기·잠·움직임·몸무게 네 줄')
    t=pg.evaluate("()=>document.getElementById('tr192').innerText")
    ok('잠든 시각 평균' in t and '일어난 시각' in t,tag+' 잠 줄에 평균 잠든·일어난 시각')
    ok('나빠지는 중' in t,tag+' 잠이 줄어든 것을 ▼ 나빠지는 중으로')
    ok(pg.evaluate("()=>document.querySelectorAll('#tr192 svg.sp192').length")==4,tag+' 줄마다 주간 막대')
    ok('요즘 흐름' in t,tag+' 조언 줄',t[t.find('요즘 흐름'):][:160] if '요즘 흐름' in t else None)
    ck(pg,'#tr192 [data-tr192="7"]');pg.wait_for_timeout(400)
    ok(pg.evaluate("()=>document.querySelector('#tr192 [data-tr192=\"7\"]').getAttribute('aria-pressed')")=='true',tag+' 7일 칩')
    ok(pg.evaluate("()=>{const o=document.getElementById('body67');return !o||(/날짜별/.test(o.querySelector('h2').textContent)&&o.querySelector('.bfs67.hid192')!==null)}"),tag+' 옛 종합 기록 → 날짜별, 카드 숨김')
    ok('85.0 kg' in pg.evaluate("()=>document.getElementById('wStats').innerText"),tag+' 몸무게 추세 목표 칸 = 85.0 kg ✎')
    ck(pg,'#wStats [data-wg192]');pg.wait_for_timeout(300);pg.fill('#wg192i','84.5');ck(pg,'[data-wg192s]');pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>C.weight.goal")==84.5,tag+' 목표 그 자리에서 바꾸기')
    if tag=='폰':
      pg.evaluate("()=>document.getElementById('tr192').scrollIntoView()");pg.wait_for_timeout(200);pg.screenshot(path='/tmp/t220.png',full_page=False)
    else:
      pg.evaluate("()=>document.getElementById('tr192').scrollIntoView()");pg.wait_for_timeout(200);pg.screenshot(path='/tmp/t220pc.png')
    er=[x for x in errs if 'favicon' not in x];ok(not er,tag+' 오류 없음',er[:3]);b.close()
print('FAILS',len(F))
