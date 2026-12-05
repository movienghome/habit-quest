"""v13.72 — 식사 블록: 끼니 이모지만·📝 · 빈 시간 🍽 식사 → 바로 메뉴 창 · 아침/간식 그날만 · 자주 먹는 메뉴 · 모든 날 아침 끄기 한 번(mig188)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
SEED="""()=>{const c=ml80cfg();c.on=1;c.b.on=1;c.s.on=0;delete c.mig188;const td=midKey68();
 [['야채 / 두부조림','낫또'],['야채 / 콩나물무침','김치찌개'],['비빔밥','낫또 / 김']].forEach((h,i)=>{c.menu[addDays(td,-6+i)]={l:h[0],d:h[1]}});
 c.menu[addDays(td,1)]={b:'삶은 달걀 2개',l:'야채',d:'낫또'};save('config');mealEnsure80();location.hash='cal';render()}"""
with sync_playwright() as pw:
  for W,H,tag in((1400,900,'PC'),(390,800,'폰')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    pg.evaluate(SEED);pg.wait_for_timeout(500)
    r=pg.evaluate("()=>{const td=midKey68(),k1=addDays(td,1),k2=addDays(td,2);return {on:C.meal80.b.on,mig:C.meal80.mig188,b1:!!TASKS[id80(k1,'b')],b2:!!TASKS[id80(k2,'b')],t1:(TASKS[id80(k1,'l')]||{}).title}}")
    ok(r['on']==0 and r['mig']==1,tag+' 한 번: 모든 날 아침 꺼짐',r)
    ok(r['b1'] and not r['b2'],tag+' 메뉴 적은 날 아침은 남고 빈 날은 없음',r)
    ok(r['t1'].startswith('🥗 점심'),tag+' 점심 이모지 🥗',r['t1'])
    pg.evaluate("()=>{C.ui.cal.mode='week';save('config');render()}");pg.wait_for_timeout(600)
    bt=pg.evaluate("()=>{const k1=addDays(midKey68(),1);const el=document.querySelector(`[data-ctask='${id80(k1,'l')}']`);return el?[el.querySelector('.bt').textContent,getComputedStyle(el.querySelector('.ck58')||document.body).display,el.title]:null}")
    ok(bt and bt[0].strip()=='🥗 📝',tag+' 블록 글자 = 🥗 📝',bt)
    ok(bt and bt[1]=='none' and '야채' in bt[2],tag+' 목록 이모지 숨김·마우스 올리면 메뉴',bt)
    # 빈 시간 → 🍽 식사 → 바로 메뉴 창(가장 가까운 끼니)
    pg.evaluate("()=>calAddSheet(addDays(midKey68(),2),15*60+50,30)");pg.wait_for_timeout(400)
    ok(pg.is_visible('[data-ch188]'),tag+' 빈 시간 창에 🍽 식사 칩')
    pg.fill('#cal57Add','샌드위치');pg.wait_for_timeout(100);pg.click('[data-ch188]');pg.wait_for_timeout(400)
    s=pg.evaluate("()=>[sheetCtx.m188&&sheetCtx.m188.s,document.getElementById('m188in').value,document.querySelectorAll('#sheetC .pk190 [data-pki]').length]")
    ok(s[0]=='s' and s[1]=='샌드위치' and s[2]>=3,tag+' 바로 간식 창 · 적던 글자가 메뉴로 · 자주 먹는 칩',s)
    fav=pg.evaluate("()=>favs188(3)");ok(fav[0] in('야채','낫또'),tag+' 자주 먹는 순서(야채·낫또 먼저)',fav)
    pg.click('#sheetC [data-pkc=rc]');pg.click('#sheetC [data-pki="낫또"]');pg.wait_for_timeout(100)
    ok(pg.input_value('#m188in')=='샌드위치 / 낫또',tag+' 칩 누르면 / 로 이어 붙음')
    pg.click('#sheetC form[data-m188add] button[type=submit]');pg.wait_for_timeout(500)
    r=pg.evaluate("()=>{const k2=addDays(midKey68(),2),t=TASKS[id80(k2,'s')];return t?[t.time,t.dur,menuOf80(k2,'s'),C.meal80.dy[k2]&&C.meal80.dy[k2].s,C.meal80.s.on]:null}")
    ok(r and r[0]=='15:50' and r[2]=='샌드위치 / 낫또' and r[3]==1 and r[4]==0,tag+' 그날만 간식 추가(모든 날은 꺼진 채)',r)
    pg.evaluate("()=>{mealEnsure80();render()}");pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>!!TASKS[id80(addDays(midKey68(),2),'s')]"),tag+' 다시 그려도 그날 간식 남음')
    # 있는 점심 → 옮기기
    pg.evaluate("()=>calAddSheet(addDays(midKey68(),1),11*60,30)");pg.wait_for_timeout(300);pg.click('[data-ch188]');pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>sheetCtx.m188.s")=='l',tag+' 11시 → 점심')
    ok('옮겨요' in pg.inner_text('#sheetC'),tag+' 이미 있는 점심은 옮긴다고 안내')
    pg.click('#sheetC form[data-m188add] button[type=submit]');pg.wait_for_timeout(400)
    ok(pg.evaluate("()=>TASKS[id80(addDays(midKey68(),1),'l')].time")=='11:00',tag+' 점심이 11시로 옮겨짐')
    # 끼니 줄로 바꾸기
    pg.evaluate("()=>calAddSheet(addDays(midKey68(),3),8*60,30)");pg.wait_for_timeout(300);pg.click('[data-ch188]');pg.wait_for_timeout(300)
    pg.click('[data-m188s="d"]');pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>sheetCtx.m188.s")=='d',tag+' 끼니 줄에서 저녁으로 바꿈')
    pg.evaluate("()=>closeSheet()")
    # 식단표 ＋🥚
    pg.evaluate("()=>mealSheet80()");pg.wait_for_timeout(400)
    k3=pg.evaluate("()=>{const bs=document.querySelectorAll('[data-m188on$=\"|b\"]'),b=bs[bs.length-1];return b?b.dataset.m188on.split('|')[0]:midKey68()}")   # 12/5: 토요일엔 오늘 아침이 이미 켜져 있어 단추가 없음 → 가장 늦은 날의 단추를 고름(오늘 아침은 시각이 지나 블록을 안 만듦)
    if pg.evaluate(f"()=>!!document.querySelector('[data-m188on=\"{k3}|b\"]')"):
      pg.click(f'[data-m188on="{k3}|b"]');pg.wait_for_timeout(400)
      # 오늘 아침(시각이 지남)은 블록을 안 만들고 칸만 생김 — 다른 날만 블록까지 본다
      ok(pg.evaluate(f"()=>(k=>k===midKey68()||!!TASKS[id80(k,'b')])('{k3}')&&!!document.querySelector('#sheetC [data-m80=\"{k3}|b\"]')"),tag+' 식단표 ＋🥚 → 그날만 아침 칸·블록')
    else: ok(False,tag+' 식단표 ＋🥚 단추')
    w=pg.evaluate("()=>[document.getElementById('sheetC').scrollWidth<=document.getElementById('sheetC').clientWidth+2,document.documentElement.scrollWidth<=innerWidth+2]")
    ok(all(w),tag+' 식단표 가로 안 넘침',w)
    pg.evaluate("()=>closeSheet()")
    # 끼니 창에 자주 먹는 칩
    pg.evaluate("()=>openTaskSheet(id80(addDays(midKey68(),1),'d'))");pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>document.querySelectorAll('#sheetC .pk190 [data-pki]').length")>=3,tag+' 블록 눌러 연 끼니 창에도 자주 먹는 칩')
    e=[x for x in errs if 'favicon' not in x];ok(not e,tag+' 콘솔 오류 없음',e[:3])
    b.close()
print('FAILS',len(F))
