"""v13.72 — 몸 기록 1단계(w190): 끼니 칩(＋로 생김·여러 개 고르기·접힘) · day.food 횟수 맞추기 · 잠 줄 · 몸무게 줄(±0.1·결과 한 줄) · 기록하기 같은 칸"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ck(pg,sel):
  closepops(pg);pg.click(sel)
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SEED="""()=>{const k=dateKey(),y=addDays(k,-1),y2=addDays(k,-2);dayOf(y).weight=87.5;dayOf(y2).weight=87.9;dayOf(addDays(k,-3)).weight=88.2;
 dayOf(k).sl102={b:'00:20',w:'07:40',dr:0,ln:0};dayOf(y).sl102={b:'23:50',w:'07:20',dr:0,ln:0};
 C.ui.collapsed=Object.assign(C.ui.collapsed||{},{meal141:false});render()}"""
with sync_playwright() as pw:
  for W,H,tag in((390,844,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    pg.evaluate("()=>{location.hash='home'}");pg.wait_for_timeout(500);pg.evaluate(SEED);pg.wait_for_timeout(700)
    ok(pg.evaluate("()=>!!document.querySelector('#meal141 .c190')"),tag+' 홈 식사 칸이 새 마크업')
    ok(pg.evaluate("()=>document.querySelectorAll('#meal141 .m190.add').length")==5 and not pg.evaluate("()=>!!document.querySelector('#meal141 .ed190')"),tag+' 기록 전엔 ＋ 칩 다섯 개만(기록 칸 안 보임)')
    ok(pg.evaluate("()=>[...document.querySelectorAll('#meal141 .m190.add')].map(b=>b.textContent.trim()).join(',')")=='＋ 아침,＋ 점심,＋ 간식,＋ 저녁,＋ 야식',tag+' 순서 아침·점심·간식·저녁·야식')
    t=pg.evaluate("()=>document.querySelector('#meal141 .sl190').textContent")
    ok('00:20 → 07:40' in t and '7시간 20분' in t and '7일 평균' in t,tag+' 잠 줄',t)
    ck(pg,'#meal141 [data-m190a=l]');pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>!!document.querySelector('#meal141 .ed190')"),tag+' ＋ 점심 누르면 기록 칸')
    for x in('good','veg','pro'):ck(pg,f'#meal141 [data-m190t={x}]');pg.wait_for_timeout(120)
    ck(pg,'#meal141 [data-m190t=norm]');pg.wait_for_timeout(120)
    ok(pg.evaluate("()=>[...document.querySelectorAll('#meal141 .ed190 .on')].map(b=>b.dataset.m190t).sort().join()")=='norm,pro,veg',tag+' 좋음↔보통은 하나만, 나머지는 여러 개')
    ck(pg,'#meal141 [data-m190t=good]');pg.wait_for_timeout(100)
    ck(pg,'#meal141 [data-m190ok]');pg.wait_for_timeout(600)
    d=pg.evaluate("()=>{const d=today(),m=map190();return {n:(d.ml190||[]).length,g:(d.ml190||[])[0]&&d.ml190[0].g,veg:d.food[m.veg.id],pro:d.food[m.pro.id],good:d.food[m.good.id],ed:!!document.querySelector('#meal141 .ed190'),chip:(document.querySelector('#meal141 .m190.rec')||{}).textContent}}")
    ok(d['n']==1 and not d['ed'] and '점심' in (d['chip'] or ''),tag+' 완료하면 접히고 점심 칩',d)
    ok(d['veg']==1 and d['good']==1 and d['pro']>=1,tag+' day.food 횟수가 끼니에서 맞춰짐',d)
    # 저녁 과식+고탄수 → 나쁜 식사
    ck(pg,'#meal141 [data-m190a=d]');pg.wait_for_timeout(200);ck(pg,'#meal141 [data-m190t=over]');ck(pg,'#meal141 [data-m190t=carb]');ck(pg,'#meal141 [data-m190ok]');pg.wait_for_timeout(600)
    d=pg.evaluate("()=>{const d=today(),m=map190();return {bad:badMeals190(d),over:d.food[m.over.id],carb:d.food[m.carb.id],c:C.food.some(f=>f.id==='ml190c'),cls:document.querySelector('#meal141 .m190.rec.bad')?1:0}}")
    ok(d['bad']==1 and d['over']==1 and d['carb']==1 and d['c'] and d['cls'],tag+' 과식·고탄수 끼니 = 나쁜 식사 1 · 고탄수 항목 생김',d)
    # 고치기·지우기
    ck(pg,'#meal141 .m190.rec.bad');pg.wait_for_timeout(200);ck(pg,'#meal141 [data-m190t=carb]');ck(pg,'#meal141 [data-m190ok]');pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>{const d=today(),m=map190();return d.food[m.carb.id]}")==0,tag+' 다시 눌러 고치기(고탄수 빼기)')
    ck(pg,'#meal141 .m190.rec.bad');pg.wait_for_timeout(200);ck(pg,'#meal141 [data-m190x]');pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>{const d=today(),m=map190();return (d.ml190||[]).length===1&&d.food[m.over.id]===0}"),tag+' 끼니 지우기 → 횟수도 빠짐')
    ok(pg.evaluate("()=>[...document.querySelectorAll('#homeLog .ml190l')].length")==1,tag+' 오늘 한 일에 끼니 줄')
    # 몸무게
    v=pg.evaluate("()=>document.getElementById('w141i').value")
    ok(v=='87.5',tag+' 몸무게 칸에 어제 값',v)
    ck(pg,'#meal141 [data-w190=\"-1\"]');ck(pg,'#meal141 [data-w190=\"-1\"]');pg.wait_for_timeout(100)
    ok(pg.evaluate("()=>document.getElementById('w141i').value")=='87.3',tag+' −0.1 두 번 = 87.3')
    ck(pg,'#meal141 .wt190 .go');pg.wait_for_timeout(700)
    fb=pg.evaluate("()=>{const e=document.querySelector('#meal141 .fb190');return e?e.textContent:''}")
    ok(pg.evaluate("()=>today().weight")==87.3 and '어제보다' in fb and '▼ 0.2' in fb and '7일 평균' in fb,tag+' 기록 뒤 결과 한 줄',fb)
    ok(pg.evaluate("()=>document.querySelector('#meal141 .frow[hidden]')!==null"),tag+' 접힌 칸 요약용 숨은 줄')
    # 기록하기 탭 같은 칸
    pg.evaluate("()=>{location.hash='log'}");pg.wait_for_timeout(700)
    ok(pg.evaluate("()=>!!document.querySelector('#foodList .c190 .m190.rec')"),tag+' 기록하기 식사 칸도 같은 끼니 칩')
    # 접힌 홈 요약
    pg.evaluate("()=>{location.hash='home';C.ui.collapsed.meal141=true;render()}");pg.wait_for_timeout(600)
    s=pg.evaluate("()=>{const e=document.querySelector('[data-hid=meal141] .sm184');return e?e.textContent:''}")
    ok('점심' in s,tag+' 접힌 식사 칸 요약',s)
    if tag=='폰':
      pg.evaluate("()=>{C.ui.collapsed.meal141=false;render()}");pg.wait_for_timeout(400);ck(pg,'#meal141 [data-m190a=s]');pg.wait_for_timeout(300)
      pg.evaluate("()=>document.getElementById('meal141').scrollIntoView()");pg.screenshot(path='/tmp/t218.png')
    e=[x for x in errs if 'favicon' not in x];ok(not e,tag+' 오류 없음',e[:3]);b.close()
print('FAILS',len(F))
