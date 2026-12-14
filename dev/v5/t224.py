"""v13.76 — 몸 기록 다듬기: 주 목표 칸(이번 주 kg 바로 고치기) · 🎯 단추 자리·돌아보기 맨 위 · 몸무게 결과 줄 나눔 · 끼니 메뉴 고치기→캘린더 블록 메뉴·✓ · 메뉴 고르기(식전·메인·사이드·식후·찾기·✎)"""
import os
os.environ.setdefault('HQURL','file:///home/claude/habit-quest/beta/index.html')
from h61 import *
F=[]
def ok(c,m,x=None):print(('PASS ' if c else 'FAIL ')+m+((' · '+str(x)) if x is not None else ''));(None if c else F.append(m))
def ck(pg,sel):
  closepops(pg);pg.click(sel)
SEED="""()=>{C.dayStart=0;const k=dateKey(),s=wkStart190(k);for(let i=1;i<=7;i++)dayOf(addDays(s,-i)).weight=88.6;dayOf(addDays(k,-1)).weight=88.3;
 C.meal80=C.meal80||{};const c=ml80cfg();c.on=1;c.l.t='00:01';c.l.m=1439;setMenu80(k,'l','삶은 달걀 2개');
 if(!TASKS['ml80_'+k+'_l']){const t=newTask({title:title80('l',k),due:k,time:'12:30',dur:40});t.id='ml80_'+k+'_l';t.ml80=1;t.ms80='l';t.md80=k;t.mt80='12:30';t.dupok65=1;saveTask(t)}
 C.ui.collapsed=Object.assign(C.ui.collapsed||{},{meal141:false});render();return !!TASKS['ml80_'+k+'_l']}"""
with sync_playwright() as pw:
  for W,H,tag in((390,844,'폰'),(1400,900,'PC')):
    b,pg=run(pw,W,H);closepops(pg);errs.clear()
    pg.evaluate("()=>{location.hash='home'}");pg.wait_for_timeout(500);blk=pg.evaluate(SEED);pg.wait_for_timeout(700)
    ok(blk,tag+' 오늘 점심 식사 블록 있음')
    ok(pg.evaluate("()=>!!document.querySelector('[data-hid=meal141] .ptitle [data-rv190]')"),tag+' 맨 위 줄에 📈 돌아보기')
    ok(pg.evaluate("()=>!!document.querySelector('#meal141 .wt190 [data-bg191e]')"),tag+' 몸무게 줄 옆 🎯 목표 단추')
    # 몸무게 결과 줄
    pg.fill('#w141i','88.1');ck(pg,'#meal141 .wt190 .go');pg.wait_for_timeout(700)
    L=pg.evaluate("()=>[...document.querySelectorAll('#meal141 .fb190 .l')].map(e=>e.textContent)")
    ok(L[:3]==['어제보다','7일 평균','이번 주 평균'],tag+' 결과 줄이 항목별로 나뉨',L)
    t=pg.evaluate("()=>document.querySelector('#meal141 .fb190').innerText")
    ok('목표 88.3 이하' in t or '목표 88.1 이하' in t,tag+' 이번 주 목표 kg 보임',t)
    # 이번 주 목표 바로 고치기
    ck(pg,'#meal141 .wt190 [data-bg191e]');pg.wait_for_timeout(400)
    ok(pg.evaluate("()=>/~/.test(document.querySelector('.wk191t').textContent)"),tag+' 목표 창 맨 위에 이번 주 기간')
    pg.fill('[data-bg191w]','87.5');ck(pg,'[data-bg191s]');pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>{const s=wkStart190(dateKey());return (DAYS[s].wg190||{}).t}")==87.5,tag+' 이번 주 주 평균 목표 87.5로 바로 바뀜')
    ok('87.5' in pg.evaluate("()=>document.querySelector('#meal141 .wt190 [data-bg191e]').textContent"),tag+' 단추에 주 목표 kg')
    # 끼니 메뉴
    ck(pg,'#meal141 [data-m190a=l]');pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>document.getElementById('mn190i').value")=='삶은 달걀 2개',tag+' 계획한 메뉴가 미리 채워짐')
    ok(pg.evaluate("()=>[...document.querySelectorAll('#meal141 .pk190 .sn')].map(b=>b.textContent).slice(0,4).join()").startswith('메인'),tag+' 메뉴 칸은 메인부터(나머지는 접힘)')
    ok(pg.evaluate("()=>[...document.querySelectorAll('#meal141 .pk190 .fold190 button')].map(b=>b.textContent.trim()).join()")=='＋ 식전,＋ 사이드,＋ 식후',tag+' 접힌 식전·사이드·식후 칩')
    ck(pg,'#meal141 .pk190 [data-pkc=main]');pg.wait_for_timeout(150);ck(pg,'#meal141 .pk190 [data-pki="잡곡밥"]');pg.wait_for_timeout(150)
    ok(pg.evaluate("()=>document.getElementById('mn190i').value")=='잡곡밥 / 삶은 달걀 2개',tag+' 칩 눌러 메뉴에 더함(구역 순서)')
    pg.fill('#meal141 .pk190 [data-pkq]','두부');pg.wait_for_timeout(250)
    ok(pg.evaluate("()=>[...document.querySelectorAll('#meal141 .pk190 [data-pki],#meal141 .pk190 [data-pkn]')].map(b=>b.dataset.pki||b.dataset.pkn).includes('두부조림')"),tag+' 찾기: 두부 → 두부조림')
    pg.fill('#meal141 .pk190 [data-pkq]','미역국');pg.wait_for_timeout(250);ck(pg,'#meal141 .pk190 [data-pka]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>C.mc190.find(c=>c.id==='main').items.includes('미역국')&&/미역국/.test(document.getElementById('mn190i').value)"),tag+' 새 메뉴 ＋ → 칸에 저장·메뉴에 더함')
    ck(pg,'#meal141 [data-m190t=good]');ck(pg,'#meal141 [data-m190ok]');pg.wait_for_timeout(600)
    r=pg.evaluate("()=>{const k=dateKey(),t=TASKS['ml80_'+k+'_l'];return {st:t.status,menu:menuOf80(k,'l'),mn:today().ml190[0].mn}}")
    ok(r['st']==2 and '잡곡밥' in r['menu'] and '미역국' in r['mn'],tag+' 기록 → 식사 블록 메뉴 바뀌고 ✓ 먹었어요',r)
    ck(pg,'#meal141 .m190.rec');pg.wait_for_timeout(200);ck(pg,'#meal141 [data-m190x]');pg.wait_for_timeout(500)
    ok(pg.evaluate("()=>TASKS['ml80_'+dateKey()+'_l'].status")==0,tag+' 끼니 지우면 블록 ✓ 되돌림')
    # ✎ 정리: 옮기기
    ck(pg,'#meal141 [data-m190a=d]');pg.wait_for_timeout(200);ck(pg,'#meal141 .pk190 [data-pkc=main]');ck(pg,'#meal141 .pk190 [data-pke]');ck(pg,'#meal141 .pk190 [data-pki="잡곡밥"]');pg.wait_for_timeout(200);ck(pg,'#meal141 .pk190 [data-tgc=main]');pg.wait_for_timeout(200)
    ok(pg.evaluate("()=>!C.mc190.find(c=>c.id==='main').items.includes('잡곡밥')"),tag+' ✎ 정리로 메인 목록에서 빼기(v13.171: 메뉴 누르면 꼬리표 줄 → 메인 끄기)')
    ck(pg,'#meal141 [data-m190c]');pg.wait_for_timeout(200)
    # 캘린더 끼니 창도 같은 고르기
    pg.evaluate("()=>mealItem80(TASKS['ml80_'+dateKey()+'_l'])");pg.wait_for_timeout(400)
    ok(pg.evaluate("()=>!!document.querySelector('#sheetC .pk190[data-pk190=m80mi]')&&!document.querySelector('#sheetC .m188f')"),tag+' 캘린더 끼니 창도 메뉴 칸 고르기')
    ck(pg,'#sheetC .pk190 [data-pkc=pre]');ck(pg,'#sheetC .pk190 [data-pki="두유"]');pg.wait_for_timeout(300)
    ok(pg.evaluate("()=>menuOf80(dateKey(),'l').includes('두유')"),tag+' 캘린더 창에서 고르면 식단표에 저장')
    if tag=='폰':
      pg.evaluate("()=>closeSheet()");pg.wait_for_timeout(200);ck(pg,'#meal141 [data-m190a=d]');pg.wait_for_timeout(300);pg.evaluate("()=>document.getElementById('meal141').scrollIntoView()");pg.screenshot(path='/tmp/t224.png')
    # 몸무게 추세 그래프
    pg.evaluate("()=>{closeSheet();const t=dateKey();for(let i=0;i<120;i++){if(i%3==2)continue;dayOf(addDays(t,-i)).weight=Math.round((89.5-0.012*(120-i)*1+Math.sin(i)*0.4)*10)/10}C.weight.goal=84;location.hash='body';render()}");pg.wait_for_timeout(700)
    ok(pg.evaluate("()=>!!document.querySelector('#wChart svg .ht162')&&document.querySelectorAll('#wChart [data-wr192]').length===4"),tag+' 새 그래프 + 기간 4칸')
    ck(pg,'#wChart [data-wr192="90"]');pg.wait_for_timeout(400)
    ok(pg.evaluate("()=>document.querySelectorAll('#wChart .ht162').length>=90"),tag+' 90일로 바뀜')
    pg.locator('#wChart').locator('xpath=..').screenshot(path='/tmp/t224g-'+tag+'.png')
    # 먹은 시각으로 블록 이동 + 체크한 뒤에도 끌어 옮김(그날만)
    if tag=='PC':
      pg.evaluate("()=>{location.hash='calendar'}");pg.wait_for_timeout(400)
      pg.evaluate("()=>{const k=dateKey();const t=TASKS['ml80_'+k+'_l'];t.status=0;delete t.d190;saveTask(t);calSync190(k,'l','밥',true,'13:10');render()}");pg.wait_for_timeout(600)
      ok(pg.evaluate("()=>{const t=TASKS['ml80_'+dateKey()+'_l'];return t.time==='13:10'&&t.status===2&&t.mt80!=='13:10'}"),tag+' 식사 기록하면 블록이 먹은 시각으로 옮겨짐(평소 시각 그대로)')
      r=pg.evaluate("()=>{const e=document.querySelector('#calPane [data-drag=\"done105:ml80_'+dateKey()+'_l\"]');if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}")
      ok(bool(r),tag+' 체크한 식사 블록을 끌 수 있음')
      if r:
        pg.mouse.move(r[0],r[1]);pg.mouse.down();pg.wait_for_timeout(700);pg.mouse.move(r[0],r[1]+30,steps=5);pg.mouse.move(r[0],r[1]+80,steps=8);pg.wait_for_timeout(200);pg.mouse.up();pg.wait_for_timeout(600)
        ok(pg.evaluate("()=>{const t=TASKS['ml80_'+dateKey()+'_l'];return /^\\d\\d:\\d\\d$/.test(t.time)&&t.time!=='13:10'&&t.status===2&&t.mt80!==t.time}"),tag+' 끌면 그날 끼니 시각만 바뀜')
    er=[x for x in errs if 'favicon' not in x];ok(not er,tag+' 오류 없음',er[:3]);b.close()
print('FAILS',len(F))
